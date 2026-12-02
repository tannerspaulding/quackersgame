
/* ---------- Save codes (Nov 30) ----------
   A short code like DUCK-7KQ2-MOON brings a player's ducks back on another phone, tablet or computer. No account, email or name.
   - Settings > Save code: "Make my save code" asks the server for a code and sends this device's save with it.
     After that, the server's copy is kept fresh: a few seconds after progress changes, the newest save goes up again.
   - The sheet shows the code big, a QR code (a link to quackersgame.com/?save=CODE) and Share / Copy buttons.
   - "I have a code" (same sheet, or opening a ?save= link) fetches the saved copy and MIXES it with this device's ducks,
     so nothing is ever lost: every duck from both, the higher points and stars, every shop item. The device then uses the
     code's player id, so the leaderboard spot follows the player.
   - After finishing a world, players without a code get a one-time nudge on the home screen.
   Server side: POST /v1/save {pid, save} -> {ok, code}; GET /v1/save?code= -> {ok, save, pid, name}; /v1/forget deletes the save. */
const SCK="quackers-savecode", SCW="quackers-savenudge";
const scGet=k=>{ try{ return localStorage.getItem(k)||""; }catch(e){ return ""; } };
const scSet=(k,v)=>{ try{ v?localStorage.setItem(k,v):localStorage.removeItem(k); }catch(e){} };
const myCode=()=>scGet(SCK);
const SAVEIC=`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="5" y="9" width="22" height="16" rx="4" fill="#FFE066" stroke="#173A5E" stroke-width="3"/><path d="M10 9V7a6 6 0 0 1 12 0v2" fill="none" stroke="#173A5E" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="17" r="2.6" fill="#173A5E"/></svg>`;
/* What a save holds: the same thing this device keeps in its own storage. */
function saveBlob(){ save(); try{ return JSON.parse(localStorage.getItem(KEY)||"{}"); }catch(e){ return {}; } }
const scNorm=s=>String(s||"").toUpperCase().replace(/^.*[?&]SAVE=/,"").replace(/[^A-Z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24);
const scLink=c=>`https://quackersgame.com/?save=${encodeURIComponent(c)}`;
function scQR(text){ if(typeof qrcode!=="function") return "";
  try{ const q=qrcode(0,"M"); q.addData(text); q.make(); const n=q.getModuleCount(); let d="";
    for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d+=`M${c} ${r}h1v1h-1z`;
    return `<svg class="scqr" viewBox="-4 -4 ${n+8} ${n+8}" role="img" aria-label="QR code for your save code" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${n+8}" height="${n+8}" fill="#fff"/><path d="${d}" fill="#173A5E"/></svg>`; }catch(e){ return ""; } }

/* Mix a saved copy into this device's progress. Never takes anything away. */
function mergeSave(b){ if(!b||typeof b!=="object") return;
  const uni=(a,x)=>[...new Set([...(a||[]),...(Array.isArray(x)?x:[])])];
  const num=v=>typeof v==="number"&&isFinite(v)?v:0;
  (Array.isArray(b.found)?b.found:[]).forEach(id=>{ if(typeof id==="string") S.found.add(id); });
  S.tokens=uni(S.tokens,b.tokens); S.own=uni(S.own,b.own);
  S.unlocked=Math.max(S.unlocked|0,num(b.unlocked),1); S.pts=Math.max(S.pts|0,num(b.pts)); S.best=Math.max(S.best|0,num(b.best));
  S.spark=Math.max(S.spark|0,num(b.spark)); S.buddy=Math.max(S.buddy|0,num(b.buddy));
  if(!S.hat&&typeof b.hat==="string") S.hat=b.hat; if(!S.color&&typeof b.color==="string") S.color=b.color;
  if(b.flags&&typeof b.flags==="object") for(const [w,f] of Object.entries(b.flags)){ if(!f||typeof f!=="object") continue;
    const mine=S.flags[w]||(S.flags[w]={});
    for(const [k,v] of Object.entries(f)){ const m=mine[k];
      if(m===undefined||m===null||m===false||m===0||m==="") mine[k]=v;
      else if(typeof m==="number"&&typeof v==="number") mine[k]=Math.max(m,v);
      else if(Array.isArray(m)&&Array.isArray(v)) mine[k]=uni(m,v); } }
  if(b.mg&&typeof b.mg==="object") for(const [g,x] of Object.entries(b.mg)){ if(!x||typeof x!=="object") continue;
    const mine=S.mg[g]||(S.mg[g]={lvl:1,stars:{}}); mine.lvl=Math.max(mine.lvl|0,num(x.lvl)); mine.stars=mine.stars||{};
    if(x.stars&&typeof x.stars==="object") for(const [l,s] of Object.entries(x.stars)) mine.stars[l]=Math.max(mine.stars[l]|0,num(s)); }
  if(b.dd&&typeof b.dd==="object"){ const d=S.dd&&typeof S.dd==="object"?S.dd:(S.dd={}); /* Duck of the Day album: keep every stamp from both */
    d.g=[...new Set([...(Array.isArray(d.g)?d.g:[]),...(Array.isArray(b.dd.g)?b.dd.g.filter(x=>typeof x==="string"):[])])];
    if(typeof b.dd.got==="string"&&b.dd.got>(d.got||"")) d.got=b.dd.got; }
  if(b.sh&&typeof b.sh==="object"){ const h=S.sh&&typeof S.sh==="object"?S.sh:(S.sh={}); /* the secret Shadowscape Duck: claimed on either device = claimed */
    if(b.sh.got) h.got=1; if(b.sh.pop) h.pop=1; }
  if(b.last&&typeof b.last==="object") S.last=Object.assign({},b.last,S.last||{});
  syncUnlock(); /* ducks that came home can open later worlds right away */
  save();
}

/* Keep the server's copy fresh once a code exists (a few seconds after progress changes; failures just wait for the next change). */
let scT=null, scSig="";
const scProg=()=>[S.found.size,S.tokens.length,S.own.length,S.unlocked,S.pts,S.spark,S.buddy,S.hat,S.color,JSON.stringify(S.dd&&S.dd.g),S.sh&&S.sh.got?1:0,JSON.stringify(S.mg),JSON.stringify(S.flags)].join("|");
function scPush(){ if(!myCode()||!window.QStats) return; const s=scProg(); if(s===scSig) return;
  QStats.saveCode(saveBlob()).then(r=>{ if(r&&r.ok){ scSig=s; if(r.code&&r.code!==myCode()) scSet(SCK,r.code); } }).catch(()=>{}); }
{ const save2=save; save=function(){ save2(); if(myCode()){ clearTimeout(scT); scT=setTimeout(scPush,8000); } }; }
document.addEventListener("visibilitychange",()=>{ if(document.visibilityState==="hidden"&&myCode()){ clearTimeout(scT); scPush(); } });

function openSaveCode(prefill){
  const c=myCode();
  openSheet(`<div class="sc">
   ${c?`<div class="sccard"><small>Your save code</small><b class="sccode" id="scCode">${lbEsc(c)}</b>${scQR(scLink(c))}
     <p class="scsay"><b>Screenshot this!</b> It brings your ducks back on any device.</p>
     <div class="frbtns"><button type="button" class="go" id="scShare">Share</button><button type="button" class="go ghost" id="scCopy">Copy code</button></div></div>`
   :`<div class="sccard"><div class="lbhello">${SAVEIC}<div><b>Never lose your ducks</b><small>Get a code that brings them back on any phone, tablet or computer.</small></div></div>
     <button type="button" class="go" id="scMake">Make my save code</button></div>`}
   <form class="lbcard" id="scForm" autocomplete="off" novalidate>
    <b>I have a code</b>
    <div class="lbfield"><input id="scIn" aria-label="Save code" maxlength="40" placeholder="DUCK-7KQ2-MOON" spellcheck="false" autocapitalize="characters" value="${lbEsc(prefill||"")}" aria-describedby="scMsg"></div>
    <div class="lbmsg" id="scMsg" role="status" hidden></div>
    <button class="go" type="submit" id="scGo">Bring my ducks back</button>
   </form></div>`,"Save code");
  const say=(ok,t)=>{ const m=$("scMsg"); if(!m) return; m.hidden=false; m.className="lbmsg "+(ok?"yes":"no"); m.textContent=t; };
  if($("scMake")) $("scMake").addEventListener("click",async()=>{ const b=$("scMake"); b.disabled=true; b.textContent="Making your code...";
    const r=window.QStats?await QStats.saveCode(saveBlob()):{ok:false};
    if(!$("scMake")) return;
    if(!r||!r.ok||!r.code){ b.disabled=false; b.textContent="Make my save code"; say(false,(r&&r.msg)||"Can't reach the game server right now. Try again soon."); return; }
    scSet(SCK,r.code); scSig=scProg(); quack(); openSaveCode(); });
  if($("scShare")) $("scShare").addEventListener("click",async()=>{ const data={title:"My Quackers save code",text:`My Quackers save code is ${c}`,url:scLink(c)};
    try{ if(navigator.share){ await navigator.share(data); return; } }catch(e){ if(e&&e.name==="AbortError") return; }
    try{ await navigator.clipboard.writeText(c); toast("Code copied!"); }catch(e){ toast("Screenshot your code to keep it!"); } });
  if($("scCopy")) $("scCopy").addEventListener("click",async()=>{ try{ await navigator.clipboard.writeText(c); toast("Code copied!"); blip(); }catch(e){ toast("Screenshot your code to keep it!"); } });
  $("scForm").addEventListener("submit",async e=>{ e.preventDefault(); const code=scNorm($("scIn").value);
    if(code.length<8){ say(false,"Type your whole code, like DUCK-7KQ2-MOON."); blip(); return; }
    if(code===myCode()){ say(true,"That's this device's code. Your ducks are already here!"); return; }
    if(!window.QStats){ say(false,"Can't reach the game server right now. Try again soon."); return; }
    const btn=$("scGo"); btn.disabled=true; btn.textContent="Finding your ducks...";
    const r=await QStats.restore(code);
    if(!$("scForm")) return; btn.disabled=false; btn.textContent="Bring my ducks back";
    if(!r||!r.ok||!r.save){ say(false,(r&&r.msg)||"We couldn't find that code. Check each letter and try again."); blip(); return; }
    const before=S.found.size; mergeSave(r.save);
    if(r.pid){ QStats.usePid(r.pid); scSet(SCK,code); scSig=scProg(); }
    if(typeof r.name==="string"&&r.name) try{ localStorage.setItem(LBK,r.name); }catch(err){}
    closeSheet(); goHome(); fanfare();
    const got=S.found.size-before; toast(got>0?`Welcome back! ${got} duck${got===1?"":"s"} came home.`:"Welcome back! Your ducks are all here.",3200);
  });
}

/* Open a ?save=CODE link (from the QR code): fill the code in and let the player tap to bring the ducks back. */
(()=>{ let code=""; try{ const u=new URL(location.href); code=scNorm(u.searchParams.get("save")||"");
    if(u.searchParams.has("save")){ u.searchParams.delete("save"); history.replaceState(history.state,"",u.pathname+(u.search||"")+u.hash); } }catch(e){}
  if(code) setTimeout(()=>openSaveCode(code),900); })();

/* After finishing a world: one nudge on the home screen for players who don't have a code yet. */
/* Watch the home screen itself (some buttons call the first goHome directly, so wrapping it would miss them). */
let scHT=0; try{ new MutationObserver(()=>{ clearTimeout(scHT); scHT=setTimeout(()=>{ try{ if(S.screen==="home") scNudge(); }catch(e){} },50); }).observe($("scrHome"),{childList:true}); }catch(e){}
function scNudge(){ if(myCode()||!window.QStats||$("homePop")) return;
  const done=WORLDS.filter(w=>wFound(w)>=wTotal(w)), seen=+scGet(SCW)||0; if(!done.length||done.length<=seen) return;
  const w=done[done.length-1];
  setTimeout(()=>{ if(S.screen!=="home"||$("homePop")) return; /* another note is up: try again next time home opens */
    scSet(SCW,String(done.length));
    const el=document.createElement("button"); el.type="button"; el.id="homePop"; el.className="homepop";
    el.innerHTML=`${SAVEIC}<span><b>You finished ${lbEsc(w.name)}!</b><small>Get a save code so you never lose your ducks. Tap here.</small></span>`;
    el.addEventListener("click",()=>{ el.remove(); openSaveCode(); });
    document.body.appendChild(el); requestAnimationFrame(()=>el.classList.add("on"));
    setTimeout(()=>{ el.classList.remove("on"); setTimeout(()=>el.remove(),400); },7000); },1200); }
