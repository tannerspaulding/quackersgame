/* ---------- Testers: unreleased worlds for signed-in testers only ----------
   Logins are made in the admin area of the stats page, which gives each tester a private sign-in link.
   The game has no sign-in screen, button or menu: only opening that link signs a device in, and any other
   address (or a wrong link) does nothing at all. Unreleased worlds are never in this file or the public repo: the game Worker hands them only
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
function openTester(){
  if(!tOn()) return;
  const m=tMeta();
  openSheet(`<div class="menu setmenu testmenu">
      <p class="note">Signed in as a tester${m.name?`: <b>${tEsc(m.name)}</b>`:""}. This device's plays are left out of the stats.</p>
      <p class="note small">${TEST.length?`Test worlds here: ${TEST.map(w=>tEsc(w.name)).join(", ")}.`:m.hide?"Test worlds are hidden.":"There are no test worlds right now."}</p>
      <button type="button" class="mbtn" id="tShow">${m.hide?"Show test worlds":"Hide test worlds"}</button>
      <button type="button" class="mbtn reset" id="tOut">Sign out of testing</button>
      <div class="lbmsg" id="tMsg" role="status" hidden></div></div>`,"Tester");
    $("tShow").addEventListener("click",async()=>{ const hide=!tMeta().hide; tSet(TMETA,JSON.stringify(Object.assign(tMeta(),{hide})));
      if(hide){ dropTestWorlds(); tRefresh(); openTester(); } else { await loadTestWorlds(); openTester(); } });
    $("tOut").addEventListener("click",async()=>{ const b=$("tOut"); b.disabled=true; await tReq("/v1/test/logout",{}); tForget(); tRefresh(); closeSheet(); toast("Signed out of testing."); });
}
const tEsc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* Settings shows a Tester row only on a signed-in device. Nothing about testing shows anywhere else. */
function testerRow(){ return tOn()?`<button type="button" class="mbtn tester" id="sTester">${TESTICON}<span>Tester: ${tEsc(tMeta().name||"signed in")}</span></button>`:""; }
function bindTesterRow(){ const b=$("sTester"); if(b) b.addEventListener("click",openTester); }
const TESTICON=`<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7.5 15h9"/></svg>`;
/* Only a tester's own link (#t= and their code) signs a device in. It is taken off the address at once.
   Anything else, or a wrong code, shows nothing, so a player who stumbles on it learns nothing. */
async function tHash(){
  const m=/^#t=([a-z0-9-]{8,12})$/i.exec(location.hash); if(!m) return;
  try{ history.replaceState(null,"",location.pathname+location.search); }catch(e){}
  const code=m[1].toLowerCase().replace(/[^a-z0-9]/g,""); if(code.length!==8||tOn()) return;
  const j=await tReq("/v1/test/login",{code}); if(!j.ok||!j.token) return;
  tSet(TKEY,j.token); tSet(TMETA,JSON.stringify({name:j.name||""}));
  await loadTestWorlds();
  toast(`Hi ${j.name||"tester"}! ${TEST.length?`${TEST.length} test world${TEST.length===1?" is":"s are"} on the home screen.`:"There are no test worlds right now."}`,3000);
}
addEventListener("hashchange",tHash);
tHash();
loadTestWorlds();
