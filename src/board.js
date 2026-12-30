
/* ---------- Leaderboard + anonymous play stats (QStats from quackers-stats.js, QName from name-check.js) ---------- */
const LBK="quackers-lbname", LBTOP=25;
const gameDucks=()=>[...S.found].filter(id=>DUCK[id]&&!DUCK[id].special);
/* Top Ducks score: every duck counts once. World ducks (helpers and holiday ducks too), special ducks (mini game stars, shop ducks,
   Error Code Duck, the 8-bit Goose, world quest ducks like the Fruit Duck, the shadow duck), night ducks, and whatever later
   parts add to BOARD_EXTRA: shiny ducks (shiny.js), Pest Control egg ducks (pest.js), Duck of the Day album stamps (daily.js).
   Night ducks stay out of world totals, unlocks and helper tokens, so nobody has to wait for dark to open a world. */
const BOARD_EXTRA=[];
const nightGot=()=>NIGHT_DUCKS.filter(d=>S.found.has(d.id)).length;
const boardDucks=()=>gameDucks().length+specCount()[0]+nightGot()+BOARD_EXTRA.reduce((n,f)=>{ try{ return n+(f()||0); }catch(e){ return n; } },0);
const worldsDone=()=>WORLDS.filter(w=>wFound(w)>=wTotal(w)).length;
function bestLevels(){ const o={}; MINI.forEach(m=>{ const st=S.mg[m.id]; let b=0; if(st) for(const [l,s] of Object.entries(st.stars||{})) if(s>0) b=Math.max(b,+l); o[m.id]=b; }); return o; }
if(window.QStats){
  QStats.snap=()=>({ducks:boardDucks(),worlds:worldsDone(),world_max:S.unlocked,points:S.pts,games:bestLevels(),
    /* The server keeps up to 300 duck ids per player, so Wheezy's 94 void ducks only count in "ducks". Wheezy himself goes in the list. */
    found:gameDucks().filter(id=>!DUCK[id].militia).concat(S.found.has("wz_wheezy")?["wz_wheezy"]:[]).map(id=>[id,DUCK[id].name,DUCK[id].world])});
  /* Only ping when progress actually changes, not on every save (moving between areas saves too). */
  let sig="";
  const progSig=()=>[S.found.size,boardDucks(),S.unlocked,S.pts,JSON.stringify(bestLevels())].join("|");
  const save0=save; save=function(){ save0(); try{ const s=progSig(); if(s!==sig){ sig=s; QStats.changed(); } }catch(e){} };
  sig=progSig();
  const where=(w,s)=>{ try{ QStats.screen(w,s); }catch(e){} };
  const show0=show; show=function(id,dir){ const r=show0(id,dir); where(S.world,id); return r; };
  const home0=goHome; goHome=function(){ const r=home0(); where("","home"); return r; };
  const shop0=openShop; openShop=function(m){ const r=shop0(m); where(S.screen==="world"?S.world:"","shop"); return r; };
  const map0=openMap; openMap=function(){ const r=map0(); where(S.world,"map"); return r; };
  const log0=openLog; openLog=function(){ const r=log0(); where(S.world,"log"); return r; };
  const games0=openGames; openGames=function(){ const r=games0(); where("","games"); return r; };
  const spec0=openSpecial; openSpecial=function(){ const r=spec0(); where("","special"); return r; };
  const mini0=openMini; openMini=function(id){ const r=mini0(id); where("","game:"+id); return r; };
  const end0=endMini; endMini=function(){ const g=R.g, L=R.L; let s=0; try{ s=g.stars(); }catch(e){} const p0=S.pts;
    const r=end0(); try{ QStats.event("try",{g:g.id,l:L,win:s>0}); if(S.pts>p0) QStats.event("earn",{src:g.id,n:S.pts-p0}); QStats.changed(); }catch(e){} return r; };
  const buy0=buy; buy=function(id){ const p0=S.pts, i=SHOP.find(x=>x.id===id); const r=buy0(id);
    try{ if(i&&S.pts<p0) QStats.event("buy",{item:id,name:i.name||id,cost:p0-S.pts}); }catch(e){} return r; };
}

const TROPHY=`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M18 8h28v14a14 14 0 0 1-28 0z" fill="#FFD84D" stroke="#173A5E" stroke-width="3" stroke-linejoin="round"/><path d="M18 12H9a9 9 0 0 0 10 11M46 12h9a9 9 0 0 1-10 11" fill="none" stroke="#173A5E" stroke-width="3" stroke-linecap="round"/><path d="M28 35h8l2 10H26z" fill="#F0A500" stroke="#173A5E" stroke-width="3" stroke-linejoin="round"/><rect x="18" y="45" width="28" height="9" rx="3" fill="#2387D9" stroke="#173A5E" stroke-width="3"/></svg>`;
const DICE=`<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="4" width="24" height="24" rx="6" fill="#fff" stroke="#173A5E" stroke-width="3"/><circle cx="11" cy="11" r="2.4" fill="#173A5E"/><circle cx="21" cy="21" r="2.4" fill="#173A5E"/><circle cx="16" cy="16" r="2.4" fill="#173A5E"/><circle cx="21" cy="11" r="2.4" fill="#173A5E"/><circle cx="11" cy="21" r="2.4" fill="#173A5E"/></svg>`;
const lbEsc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lbDuck=(crown)=>`<svg viewBox="-44 -54 88 86" aria-hidden="true">${toyDuck(YEL,crown?"crown":"")}</svg>`;
const PENCIL=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 L5 15 L16 4 L20 8 L9 19 Z" fill="#FFCB2F" stroke="#173A5E" stroke-width="2.2" stroke-linejoin="round"/><path d="M14 6 L18 10" stroke="#173A5E" stroke-width="2.2"/><path d="M4 20 L5 15 L9 19 Z" fill="#fff" stroke="#173A5E" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const lbYou=nm=>nm?`<span>You're playing as <b>${lbEsc(nm)}</b></span>${PENCIL}`:`<span>Put your name on the board</span>${PENCIL}`;
const lbEdit=`<button type="button" class="lbedit" aria-label="Change your name">${PENCIL}</button>`;
/* Under each podium name: worlds finished, so a tie makes sense. All worlds done = Duck Master. */
const lbWorlds=p=>typeof p.worlds!=="number"?"":p.worlds>=WORLDS.length?`<span class="wd master">👑 Duck Master</span>`:`<span class="wd">${p.worlds} world${p.worlds===1?"":"s"}</span>`;
function myName(){ try{ return localStorage.getItem(LBK)||""; }catch(e){ return ""; } }
function openBoard(toNameNow){
  const mine=gameDucks().length, nm=myName();
  openSheet(`<div class="lb">
   <div class="lbhello">${TROPHY}<div><b>Top Duck Finders</b><small>Most ducks found wins, and every duck counts: special, shiny, night, egg and Duck of the Day ducks too. Ties go to whoever finished more worlds.</small></div></div>
   ${mine?`<button type="button" class="lbyou" id="lbYou">${lbYou(nm)}</button>`:""}
   <div id="lbBoard" class="lbload">Loading the board...</div>
   <form class="lbcard" id="lbForm" autocomplete="off" novalidate>
    <b id="lbTitle">${nm?"Your board name":"Put your name on the board"}</b>
    <small>${nm?"We picked a duck name for you. Change it to any fun nickname you like.":"Pick a fun nickname."} Don't use your real name, school or anything about where you live.</small>
    <div class="lbfield"><input id="lbName" name="lbName" aria-label="Leaderboard name" maxlength="14" placeholder="Captain Quack" spellcheck="false" value="${lbEsc(nm)}" aria-describedby="lbMsg">
     <button class="lbdice" type="button" id="lbDice" aria-label="Roll a new duck name">${DICE}<small aria-hidden="true">Roll a name</small></button></div>
    <div class="lbcount" id="lbCount">${nm.length} / 14</div>
    <div class="lbmsg" id="lbMsg" role="status" hidden></div>
    <button class="go" type="submit" id="lbSave">${nm?"Change my name":"Save my name"}</button>
   </form></div>`,"Leaderboard");
  const say=(ok,t)=>{ const m=$("lbMsg"); if(!m) return; m.hidden=false; m.className="lbmsg "+(ok?"yes":"no"); m.textContent=t; };
  if(!mine) say(false,"Find a duck first, then add your name.");
  /* The name box sits below the whole board, so your name strip and the pencil on your own spot jump down to it. */
  const toName=()=>{ const i=$("lbName"); if(!i) return; $("lbForm").scrollIntoView({behavior:reduce?"auto":"smooth",block:"center"}); setTimeout(()=>{ i.focus({preventScroll:true}); i.select(); },reduce?0:350); };
  if($("lbYou")) $("lbYou").addEventListener("click",toName);
  $("lbBoard").addEventListener("click",e=>{ if(e.target.closest(".lbedit")) toName(); });
  if(toNameNow) setTimeout(toName,150); /* from Settings > My board name */
  $("lbName").addEventListener("input",()=>{ $("lbCount").textContent=`${$("lbName").value.length} / 14`; $("lbMsg").hidden=true; });
  $("lbDice").addEventListener("click",()=>{ if(!window.QName) return; $("lbName").value=QName.suggest(); $("lbName").dispatchEvent(new Event("input")); blip(); });
  $("lbForm").addEventListener("submit",async e=>{ e.preventDefault();
    if(!gameDucks().length){ say(false,"Find a duck first, then add your name."); blip(); return; }
    if(!window.QStats){ say(false,"Can't reach the leaderboard right now. Try again soon."); return; }
    const btn=$("lbSave"); btn.disabled=true;
    let r; try{ r=await QStats.setName($("lbName").value); }catch(err){ r={ok:false,msg:"Can't reach the leaderboard right now. Try again soon."}; }
    if(!$("lbForm")) return; btn.disabled=false;
    if(!r||!r.ok){ say(false,(r&&r.msg)||"That name didn't work. Try another!"); const i=$("lbName"); i.classList.remove("shake"); void i.offsetWidth; i.classList.add("shake"); blip(); return; }
    try{ localStorage.setItem(LBK,r.name); }catch(err){}
    $("lbTitle").textContent="Your board name"; $("lbSave").textContent="Change my name"; if($("lbYou")) $("lbYou").innerHTML=lbYou(r.name); quack();
    const b=await loadBoard(); const me=b&&b.mine;
    say(true,`You're on the board as ${r.name}!${me&&me.rank?` You're number ${me.rank}.`:""} Find more ducks to climb.`);
  });
  loadBoard();
}
async function loadBoard(){
  const el=$("lbBoard"); if(!el) return null;
  const b=window.QStats?await QStats.board():{ok:false};
  if(!$("lbBoard")) return null;
  if(!b||!b.ok){ el.className="lbload"; el.textContent="Can't reach the leaderboard right now. Try again soon."; return null; }
  const rows=b.rows||[], mine=rows.find(r=>r.me)||b.me||null;
  if(!rows.length){ el.className="lbload"; el.textContent="Nobody is on the board yet. Be the first!"; return {mine}; }
  const top=rows.slice(0,3), order=[[top[1],"p2",2],[top[0],"p1",1],[top[2],"p3",3]];
  const row=(p)=>`<li class="lbrow${p.me?" me":""}"><span class="n">${p.rank}</span>${lbDuck(false)}<b>${lbEsc(p.name)}${p.me?` <i>(you)</i>${lbEdit}`:""}${p.worlds>=WORLDS.length?` <i class="lbmaster" title="Duck Master">👑</i>`:""}</b><span class="ct">${p.ducks}<small>ducks</small></span></li>`;
  const shown=rows.slice(0,LBTOP), inList=shown.some(r=>r.me);
  const list=shown.slice(3).map(row).join("");
  const pin=inList?"":mine?row(mine):`<li class="lbrow me"><span class="n">?</span>${lbDuck(false)}<b>Your spot</b><span class="ct">${boardDucks()}<small>ducks</small></span></li>`;
  el.className="";
  el.innerHTML=`<div class="podium">${order.map(([p,c,n])=>p?`<div class="step ${c}">${lbDuck(n===1)}<span class="who">${lbEsc(p.name)}${p.me?` (you)${lbEdit}`:""}</span><span class="dk">${p.ducks} ducks</span>${lbWorlds(p)}<div class="block">${n}</div></div>`:`<div class="step ${c}"></div>`).join("")}<div class="pbase"></div></div>${list?`<ol class="lblist lbscroll" start="4" tabindex="0" aria-label="Top ${LBTOP}">${list}</ol>`:""}${pin?`<ol class="lblist lbpin" aria-label="Your place">${pin}</ol>`:""}`;
  return {mine};
}
/* Every player gets a random duck name on the board after their first duck, so nobody has to open Top Ducks to show up.
   Only from the real site (or a preview's pretend server), only with stats sharing on, and the server keeps every name unique. */
let anBusy=false, anAt=0;
const lbLive=()=>!!window.QPREVIEW||/(^|\.)quackersgame\.com$/.test(location.hostname);
async function autoName(){
  if(!lbLive()||myName()||anBusy||!window.QStats||!window.QName||!gameDucks().length) return;
  if(QStats.sharing&&!QStats.sharing()) return;
  if(Date.now()-anAt<60000) return; anBusy=true; anAt=Date.now();
  try{ for(let i=0;i<3;i++){ const r=await QStats.setName(QName.suggest());
      if(r&&r.ok){ try{ localStorage.setItem(LBK,r.name); }catch(e){} break; }
      if(!r||r.why!=="taken") break; } }catch(e){}
  anBusy=false; }
if(window.QStats){ const save1=save; save=function(){ save1(); if(!myName()) setTimeout(autoName,5000); }; setTimeout(autoName,6000); }
/* Stats only go out from the real site, so previews and tests never send anything. */
if(window.QStats&&/(^|\.)quackersgame\.com$/.test(location.hostname)) try{ QStats.start(); }catch(e){}
