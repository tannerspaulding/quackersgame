/* ---------- Testers: unreleased worlds for signed-in testers only ----------
   Logins are made in the admin area of the stats page. A tester opens quackersgame.com/#tester and types
   their code. Unreleased worlds are never in this file or the public repo: the game Worker hands them only
   to a signed-in tester, and they live in this device's memory until the page closes. While a device is
   signed in as a tester, its plays are left out of the stats. */
const TAPI="https://quackers-api.tannerspaulding81.workers.dev", TKEY="quackers-tester-v1", TMETA="quackers-tester-meta";
const tGet=k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } };
const tSet=(k,v)=>{ try{ v==null?localStorage.removeItem(k):localStorage.setItem(k,v); }catch(e){} };
const tMeta=()=>{ try{ return JSON.parse(tGet(TMETA)||"{}")||{}; }catch(e){ return {}; } };
const tOn=()=>!!tGet(TKEY);
const TEST=[];
async function tReq(path,body){
  const tok=tGet(TKEY), ctl=typeof AbortController!=="undefined"?new AbortController():null, tm=ctl?setTimeout(()=>ctl.abort(),8000):null;
  try{ const r=await fetch(TAPI+path,Object.assign({method:body?"POST":"GET",headers:Object.assign({"Content-Type":"application/json"},tok?{Authorization:"Bearer "+tok}:{})},body?{body:JSON.stringify(body)}:{},ctl?{signal:ctl.signal}:{}));
    const j=await r.json().catch(()=>({ok:false})); j.status=r.status; return j; }
  catch(e){ return {ok:false,offline:true}; } finally{ if(tm) clearTimeout(tm); }
}
/* Add the worlds the server sent. A world that has since been released (its id is already in the game) is skipped. */
function addTestWorlds(src){
  dropTestWorlds(true); if(!src) return 0;
  let list; try{ list=(0,eval)("("+src+")"); }catch(e){ console.error("Test worlds:",e); toast("A test world has a mistake in it, so it didn't load.",3000); return 0; }
  if(!Array.isArray(list)) list=[list];
  for(const w of list){ if(!w||!w.id||!w.areas||!w.start||W[w.id]) continue;
    w.n=WORLDS.length+1; w.test=true; WORLDS.push(w); W[w.id]=w; TEST.push(w);
    (w.ducks||[]).forEach(d=>{ d.world=w.id; DUCK[d.id]=d; }); }
  return TEST.length;
}
function dropTestWorlds(quiet){
  if(!TEST.length) return;
  for(const w of TEST){ const i=WORLDS.indexOf(w); if(i>=0) WORLDS.splice(i,1); delete W[w.id]; (w.ducks||[]).forEach(d=>{ if(DUCK[d.id]===d) delete DUCK[d.id]; }); }
  const was=TEST.map(w=>w.id); TEST.length=0;
  if(!quiet&&S.screen==="world"&&was.includes(S.world)) goHome();
}
const tRefresh=()=>{ if(S.screen==="home") goHome(); };
async function loadTestWorlds(){
  if(!tOn()) return;
  const j=await tReq("/v1/test/worlds");
  if(j.status===401){ tForget(); toast("Your tester sign-in has ended.",2600); tRefresh(); return; }
  if(!j.ok) return;
  tSet(TMETA,JSON.stringify(Object.assign(tMeta(),{name:j.name})));
  if(tMeta().hide){ dropTestWorlds(); tRefresh(); return; }
  addTestWorlds(j.src||""); tRefresh();
}
function tForget(){ tSet(TKEY,null); tSet(TMETA,null); dropTestWorlds(); }
const tCode=s=>String(s||"").toLowerCase().replace(/[^a-z0-9]/g,"");
function openTester(){
  if(tOn()){ const m=tMeta();
    openSheet(`<div class="menu setmenu testmenu">
      <p class="note">Signed in as a tester${m.name?`: <b>${tEsc(m.name)}</b>`:""}. This device's plays are left out of the stats.</p>
      <p class="note small">${TEST.length?`Test worlds here: ${TEST.map(w=>tEsc(w.name)).join(", ")}.`:m.hide?"Test worlds are hidden.":"There are no test worlds right now."}</p>
      <button type="button" class="mbtn" id="tShow">${m.hide?"Show test worlds":"Hide test worlds"}</button>
      <button type="button" class="mbtn reset" id="tOut">Sign out of testing</button>
      <div class="lbmsg" id="tMsg" role="status" hidden></div></div>`,"Tester");
    $("tShow").addEventListener("click",async()=>{ const hide=!tMeta().hide; tSet(TMETA,JSON.stringify(Object.assign(tMeta(),{hide})));
      if(hide){ dropTestWorlds(); tRefresh(); openTester(); } else { await loadTestWorlds(); openTester(); } });
    $("tOut").addEventListener("click",async()=>{ const b=$("tOut"); b.disabled=true; await tReq("/v1/test/logout",{}); tForget(); tRefresh(); closeSheet(); toast("Signed out of testing."); });
    return; }
  openSheet(`<form class="lbcard" id="tForm" autocomplete="off" novalidate>
    <b>Tester sign-in</b>
    <small>Type the tester code from the grown-up who made your login.</small>
    <div class="lbfield"><input id="tIn" name="tIn" aria-label="Tester code" maxlength="12" placeholder="abcd-efgh" spellcheck="false" autocapitalize="off" autocorrect="off" aria-describedby="tMsg"></div>
    <div class="lbmsg" id="tMsg" role="status" hidden></div>
    <button class="go" type="submit" id="tGo">Sign in</button></form>`,"Tester");
  const say=(t,ok)=>{ const m=$("tMsg"); m.hidden=!t; m.textContent=t||""; m.className="lbmsg"+(t?ok?" yes":" no":""); };
  $("tForm").addEventListener("submit",async e=>{ e.preventDefault(); const code=tCode($("tIn").value);
    if(code.length!==8){ say("Tester codes are 8 letters and numbers."); return; }
    const b=$("tGo"); b.disabled=true; say("Checking…",true);
    const j=await tReq("/v1/test/login",{code}); b.disabled=false;
    if(!j.ok||!j.token){ say(j.offline?"Can't reach the game server. Try again in a minute.":j.msg||"That code didn't work."); return; }
    tSet(TKEY,j.token); tSet(TMETA,JSON.stringify({name:j.name||""})); $("tIn").value="";
    await loadTestWorlds(); closeSheet(); toast(`Hi ${j.name||"tester"}! ${TEST.length?`${TEST.length} test world${TEST.length===1?" is":"s are"} on the home screen.`:"There are no test worlds right now."}`,3000); });
  setTimeout(()=>{ const i=$("tIn"); if(i) i.focus(); },60);
}
const tEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Settings shows a Tester row only on a signed-in device. Nothing about testing shows anywhere else. */
function testerRow(){ return tOn()?`<button type="button" class="mbtn tester" id="sTester">${TESTICON}<span>Tester: ${tEsc(tMeta().name||"signed in")}</span></button>`:""; }
function bindTesterRow(){ const b=$("sTester"); if(b) b.addEventListener("click",openTester); }
const TESTICON=`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/></svg>`;
function tHash(){ if(location.hash==="#tester"){ try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){} openTester(); } }
addEventListener("hashchange",tHash);
tHash();
loadTestWorlds();
