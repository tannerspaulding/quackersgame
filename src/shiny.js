/* ---------- Shiny ducks (Dec 1) ----------
   Once every duck in a world is found, a rare sparkly version of one of its ducks can show up there.
   It sits where you found the plain one, in new colors with twinkles around it. Catch it for +SHINY_PTS Pond Points
   and a spot in the shiny row of that world's Duck Log.
   - The first shiny in a finished world is always there, so you learn they exist.
   - After that, a finished world has a shiny on about 1 day in SHINY_ODDS. It stays until midnight.
   - One shiny a day per world at most, and never in the same spot as the Duck of the Day.
   Saved inside the world's flags, so save codes, Start over and Delete my data already cover it:
   flags[world]._sh = shiny ducks caught, _shd = day last rolled, _shx = today's shiny ("" for none), _shc = day caught.
   Test with ?shiny=always (a shiny every day) and ?dotd=2026-12-25 (pretend it's another day). */
const SHINY_ODDS=4, SHINY_PTS=20;
const SHINY_ALWAYS=(()=>{ try{ return new URLSearchParams(location.search).get("shiny")==="always"; }catch(e){ return false; } })();
const shF=()=>{ if(!GR.has("shinyf")){ GR.set("shinyf",`<filter id="shinyf" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix type="hueRotate" values="165"/><feColorMatrix type="saturate" values="1.25"/></filter>`); dirty=true; } return "url(#shinyf)"; };
const shState=wid=>{ const f=S.flags[wid]||(S.flags[wid]={}); if(!Array.isArray(f._sh)) f._sh=[]; return f; };
/* Ducks that can come back shiny: a world's own ducks (not its helper, special or holiday duck). */
const shinyPool=w=>regDucks(w).filter(d=>w.areas[d.area]);
const shinyGot=wid=>shState(wid)._sh.filter(id=>DUCK[id]&&DUCK[id].world===wid);
/* Top Ducks: each shiny duck counts once (read only, so counting never changes the save). */
BOARD_EXTRA.push(()=>new Set(WORLDS.flatMap(w=>{ const f=(S.flags&&S.flags[w.id])||{}; return (Array.isArray(f._sh)?f._sh:[]).filter(id=>DUCK[id]&&DUCK[id].world===w.id); })).size);
const shinyAll=()=>WORLDS.reduce((n,w)=>n+shinyGot(w.id).length,0);
const shinyOpen=w=>w.n<=S.unlocked&&wTotal(w)>0&&wFound(w)>=wTotal(w);
/* Today's shiny in world w, or null. Rolled once a day and kept. */
function shinyToday(w){ if(!w||!shinyOpen(w)) return null;
  const f=shState(w.id), day=ddDate();
  if(f._shd!==day){ f._shd=day; f._shx="";
    const first=!f._sh.length, r=seeded(ddNum(day)%9973*31+w.n*17+3); r();
    if(SHINY_ALWAYS||first||r()<1/SHINY_ODDS){
      const dd=ddToday(), avoid=dd&&!dd.caught?dd.spot.id:"";
      const drawn=new Set(); Object.keys(w.areas).forEach(a=>ddDrawn(w,a).forEach(id=>drawn.add(id)));
      const here=S.screen==="world"&&S.world===w.id?S.area:"";
      let cand=shinyPool(w).filter(d=>!f._sh.includes(d.id)&&d.id!==avoid&&drawn.has(d.id));
      if(cand.some(d=>d.area!==here)) cand=cand.filter(d=>d.area!==here); /* not right where you just found the last duck */
      if(cand.length) f._shx=cand[Math.floor(r()*cand.length)].id; }
    save(); }
  if(!f._shx||f._shc===day||f._sh.includes(f._shx)||!DUCK[f._shx]) return null;
  return DUCK[f._shx]; }
/* The sparkly look: the duck's colors turned around the color wheel, a soft glow and twinkles. */
function shinyArt(d,still){ const art=d.art?d.art():toyDuck(d.c,d.acc);
  return `<g class="shglow"><circle cx="0" cy="2" r="36" fill="#fff6a8" opacity=".45"/></g><g filter="${shF()}">${art}</g>
    <g class="shtw${still?" still":""}">${spark(-32,-30,1.35)}${spark(36,-26,1.1,"#ffffff")}${spark(30,24,.95)}${spark(-38,16,.8,"#ffffff")}</g>`; }
{ const place0=place;
  place=function(id,x,y,s,o={}){
    if(!ddCap&&!THUMB&&S.screen==="world"&&S.found.has(id)){ const w=W[S.world], d=shinyToday(w);
      if(d&&d.id===id) return `<g class="duck shiny" data-shiny="${id}" tabindex="0" role="button" aria-label="Something sparkly hiding" transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${o.upside?-s:s})">
        <circle cx="2" cy="-4" r="34" fill="transparent"/>${o.noShadow?"":shadow()}<g class="bob">${shinyArt(d)}</g></g>`; }
    return place0(id,x,y,s,o); }; }
const twinkle=()=>[1046,1318,1568,2093].forEach((f,i)=>tone(f,f*1.02,.16,"sine",.11,i*.07));
function catchShiny(g){ const w=W[S.world], d=shinyToday(w); if(!d||g.dataset.shiny!==d.id) return;
  const f=shState(w.id), b=g.getBoundingClientRect(); burst(stage,b.left+b.width/2,b.top+b.height/2);
  f._sh.push(d.id); f._shc=ddDate(); S.pts+=SHINY_PTS; save(); quack(); setTimeout(twinkle,240); g.style.pointerEvents="none";
  const n=shinyGot(w.id).length, t=shinyPool(w).length;
  toast(`Whoa, a Shiny ${d.name}! +${SHINY_PTS} Pond Points. ${n<t?`Shiny row: ${n} of ${t}. Another shiny might sparkle here another day.`:`That's every shiny duck in ${w.name}!`}`,4200);
  setTimeout(rerender,430); }
{ const catch0=catchDuck; catchDuck=function(g){ if(g&&g.dataset&&g.dataset.shiny){ catchShiny(g); return; } return catch0(g); }; }
/* A heads-up when you walk into a world with a shiny today, after any holiday or Duck of the Day note. */
{ const enter0=enterWorld; enterWorld=function(id){ const r=enter0(id), d=shinyToday(W[id]);
    if(d){ const dd=ddToday(), wait=2900+(holHere()?3500:0)+(dd&&!dd.caught&&dd.w.id===id?3500:0);
      setTimeout(()=>{ if(S.world===id&&S.screen==="world"&&shinyToday(W[id])) toast(`Something sparkly is hiding in ${W[id].name} today!`,3200); },wait); }
    return r; }; }
/* The light bulb: once every duck here is found, it points at today's shiny. */
function shinyHint(){ const w=W[S.world], d=shinyToday(w), h=holHere();
  if(!d||wDucks(w).some(x=>!S.found.has(x.id))||spHere()||holLive(h)) return false;
  if(d.area===S.area){ toast("Something sparkly is right here! Look where a duck used to hide.",2800); return true; }
  toast(`Psst... something sparkly is in the ${w.areas[d.area].name}.`,2800);
  const arr=stage.querySelector(`.e-${dirTo(d.area)}`)||stage.querySelector(".edge");
  if(arr){ arr.classList.add("lookhere"); setTimeout(()=>arr.classList.remove("lookhere"),2600); } return true; }
{ const hint0=hint; $("tabHint").removeEventListener("click",hint0); hint=function(){ closeSheet(); if(shinyHint()) return; return hint0(); }; $("tabHint").addEventListener("click",()=>hint()); }
/* Duck Log: a shiny row under the ducks. */
function shinyRow(w){ const pool=shinyPool(w); if(!pool.length) return "";
  if(!shinyOpen(w)) return `<h4 class="shhead">${SHSTAR}Shiny ducks</h4><p class="note shnote">Find every duck in ${w.name} and rare shiny ducks start to sparkle here.</p>`;
  const got=shinyGot(w.id), d=shinyToday(w), todayGot=shState(w.id)._shc===ddDate();
  return `<h4 class="shhead">${SHSTAR}Shiny ducks: ${got.length} of ${pool.length}</h4>
   <p class="note shnote">${got.length>=pool.length?`You found every shiny duck in ${w.name}!`:d?"A shiny duck is sparkling here today. Go find it!":todayGot?"You found today's shiny! Another one might sparkle here another day.":"No shiny here today. Check back another day!"}</p>
   <div class="cards shcards">${pool.map(x=>got.includes(x.id)?`<div class="card shcard"><svg viewBox="-42 -50 86 82" aria-hidden="true">${shinyArt(x,true)}</svg><span class="tier t-Shiny">Shiny</span><b>${x.name}</b></div>`
     :`<div class="card miss"><svg viewBox="-42 -50 86 82" aria-hidden="true"><g opacity=".3">${x.art?x.art():toyDuck(x.c,x.acc)}</g>${spark(32,-30,.9,"#ffffff")}</svg><span class="tier t-Shiny">Shiny</span><small>${x.name}: not found yet</small></div>`).join("")}</div>`; }
const SHSTAR=`<svg width="20" height="20" viewBox="-11 -11 22 22" aria-hidden="true">${spark(0,0,1.15)}</svg>`;
{ const log0=openLog; $("countPill").removeEventListener("click",log0);
  openLog=function(){ const r=log0(), w=W[S.world], c=$("sheet").querySelector(".cards");
    if(w&&c){ c.insertAdjacentHTML("afterend",shinyRow(w)); flush(); } return r; };
  $("countPill").addEventListener("click",()=>openLog()); }
/* Home: a finished world with a shiny out today gets a twinkle on its picture. */
{ const home0=goHome; goHome=function(){ const r=home0();
    $("scrHome").querySelectorAll(".wtile.finished[data-world]").forEach(b=>{ const w=W[b.dataset.world], d=shinyToday(w), th=b.querySelector(".thumb");
      if(d&&th){ th.insertAdjacentHTML("beforeend",`<span class="shtag" aria-hidden="true"><svg width="22" height="22" viewBox="-11 -11 22 22">${spark(0,0,1.2)}</svg>Shiny!</span>`); b.setAttribute("aria-label",b.getAttribute("aria-label")+". Something sparkly is hiding here today!"); } });
    flush(); return r; }; }
shF(); flush();
