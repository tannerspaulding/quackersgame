/* ---------- Duck of the Day (Nov 30) ----------
   Every day one visiting duck hides in a world you have already opened. It sits in a spot where you found a duck
   before, so the hint "where you found the Leaf Duck" makes sense. Catch it for +10 Pond Points and a stamp in the
   Duck of the Day album. Today's visitor is the same duck for everyone (good for "today's duck is..." posts);
   where it hides is different for each player. Missing a day costs nothing: no streaks, no countdowns.
   Saved as S.dd = {d: day it was set up, s: spot duck id, got: day it was caught, g: album keys}.
   Test another day with ?dotd=2026-12-25. */
const DOTD=[
  {k:"beach",name:"Beach Day Duck",c:{body:"#ffe066",wing:"#f2c230",beak:"#ff8a3d"},acc:"shades"},
  {k:"fancy",name:"Fancy Hat Duck",c:{body:"#b48cff",wing:"#8e6ad8",beak:"#ffcb2f"},acc:"tophat"},
  {k:"snow",name:"Snow Day Duck",c:{body:"#cdefff",wing:"#9fd4f2",beak:"#ff8a3d"},acc:"earmuff"},
  {k:"tutu",name:"Twirly Duck",c:{body:"#ffd1e6",wing:"#ff9ec7",beak:"#ff8a3d"},acc:"tutu"},
  {k:"race",name:"Race Car Duck",c:{body:"#ff5c5c",wing:"#d8344f",beak:"#ffcb2f"},acc:"checker"},
  {k:"bowtie",name:"Bow Tie Duck",c:{body:"#ffffff",wing:"#dfe8f2",beak:"#ff8a3d"},acc:"bowtie"},
  {k:"brainy",name:"Brainy Duck",c:{body:"#8fd38f",wing:"#5eae5e",beak:"#ffb03a"},acc:"specs"},
  {k:"cadet",name:"Space Cadet Duck",c:{body:"#c9d3df",wing:"#9aa8b8",beak:"#ff8a3d"},acc:"antenna"},
  {k:"dj",name:"DJ Duck",c:{body:"#3a3f58",wing:"#24283d",beak:"#ffcb2f"},acc:"headphones"},
  {k:"party",name:"Party Duck",c:{rainbow:true,beak:"#ff8a3d"},acc:"spot"},
  {k:"candy",name:"Candy Duck",c:{body:"#ffb36b",wing:"#f08a3a",beak:"#ff6f3d"},acc:"lollipop"},
  {k:"pancake",name:"Pancake Duck",c:{body:"#f5d7a1",wing:"#d9b06a",beak:"#ff8a3d"},acc:"chef"},
  {k:"seadog",name:"Sea Dog Duck",c:{body:"#5fc9c2",wing:"#2fa39b",beak:"#ffcb2f"},acc:"pirate"},
  {k:"bow",name:"Pink Bow Duck",c:{body:"#ff9ec7",wing:"#f57ab0",beak:"#ff8a3d"},acc:"bow"}];
const DOTD_PTS=10;
const ddDate=(()=>{ try{ const q=new URLSearchParams(location.search).get("dotd"); if(/^\d{4}-\d\d-\d\d$/.test(q||"")) return q; }catch(e){}
  const n=new Date(); return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`; });
const ddNum=day=>{ const [y,m,d]=day.split("-").map(Number); return Math.floor(Date.UTC(y,m-1,d)/864e5); };
const ddKind=day=>DOTD[((ddNum(day)*5)%DOTD.length+DOTD.length)%DOTD.length]; /* same visitor for everyone today */
function ddState(){ if(!S.dd||typeof S.dd!=="object") S.dd={}; if(!Array.isArray(S.dd.g)) S.dd.g=[]; return S.dd; }
/* Top Ducks: each Duck of the Day album stamp counts once (read only). */
BOARD_EXTRA.push(()=>{ const g=(S.dd&&Array.isArray(S.dd.g))?S.dd.g:[]; return DOTD.filter(k=>g.includes(k.k)).length; });
/* Which ducks an area's drawing puts on screen right now (found or not). */
let ddCap=null;
function ddDrawn(w,areaId){ const a=w.areas[areaId]; if(!a||!a.draw) return []; ddCap=[];
  const keep=S.world; try{ S.world=w.id; a.draw(S.flags[w.id]||{}); }catch(e){} S.world=keep; const got=ddCap; ddCap=null; return got; }
/* A spot is a duck you already found, in an open world, that its area really draws. */
function ddPick(day,avoid){
  const cand=[]; WORLDS.filter(w=>w.n<=S.unlocked).forEach(w=>wDucks(w).forEach(d=>{ if(S.found.has(d.id)&&!d.helper&&!d.special&&w.areas[d.area]) cand.push(d); }));
  if(!cand.length) return "";
  let r=seeded(ddNum(day)%9973+7), list=cand.slice();
  for(let i=list.length-1;i>0;i--){ const j=Math.floor(r()*(i+1)); [list[i],list[j]]=[list[j],list[i]]; }
  if(list.length>1&&avoid) list.sort((a,b)=>(a.id===avoid)-(b.id===avoid));
  const seen={};
  for(const d of list){ const k=d.world+" "+d.area; if(!seen[k]) seen[k]=ddDrawn(W[d.world],d.area); if(seen[k].includes(d.id)) return d.id; }
  return ""; }
/* Today's Duck of the Day, or null before the first duck is found. */
function ddToday(){ const st=ddState(), day=ddDate();
  if(st.d!==day||!st.s||!DUCK[st.s]||!S.found.has(st.s)){ const s=ddPick(day,st.s); if(!s) return null;
    if(st.d!==day) st.got=""; st.d=day; st.s=s; save(); }
  const spot=DUCK[st.s], w=W[spot.world];
  return {day, kind:ddKind(day), spot, w, area:w.areas[spot.area], caught:st.got===day}; }
const ddArt=k=>toyDuck(k.c,k.acc);
/* Draw the visitor where the spot duck used to sit. */
{ const place0=place;
  place=function(id,x,y,s,o={}){ if(ddCap) ddCap.push(id);
    else if(!THUMB&&S.screen==="world"&&S.found.has(id)){ const t=ddToday();
      if(t&&!t.caught&&t.spot.id===id) return `<g class="duck dotd" data-daily="1" tabindex="0" role="button" aria-label="Something hiding" transform="translate(${x} ${y}) scale(${o.flip?-s:s} ${o.upside?-s:s})">
        <circle cx="2" cy="-4" r="34" fill="transparent"/>${o.noShadow?"":shadow()}<g class="bob">${ddArt(t.kind)}</g></g>`; }
    return place0(id,x,y,s,o); }; }
function catchDaily(g){ const t=ddToday(); if(!t||t.caught) return; const st=ddState();
  const b=g.getBoundingClientRect(); burst(stage,b.left+b.width/2,b.top+b.height/2);
  st.got=t.day; const fresh=!st.g.includes(t.kind.k); if(fresh) st.g.push(t.kind.k);
  S.pts+=DOTD_PTS; save(); quack(); setTimeout(fanfare,250); g.style.pointerEvents="none";
  toast(`You found the Duck of the Day: ${t.kind.name}! +${DOTD_PTS} Pond Points.${fresh?` New stamp in your album (${st.g.length} of ${DOTD.length}).`:""} Another duck visits tomorrow.`,3600);
  setTimeout(rerender,430); }
{ const catch0=catchDuck; catchDuck=function(g){ if(g&&g.dataset&&g.dataset.daily){ catchDaily(g); return; } return catch0(g); }; }
/* A friendly nudge when you walk into the right world. */
{ const enter0=enterWorld; enterWorld=function(id){ const r=enter0(id); const t=ddToday();
    if(t&&!t.caught&&t.w.id===id) setTimeout(()=>{ if(S.world===id&&S.screen==="world") toast(`The Duck of the Day is visiting! Look in ${t.area.name}, where you found the ${t.spot.name}.`,3400); },holHere()?6400:2900);
    return r; }; }
/* Album: every visitor you've caught. The ones you haven't met yet are a question mark. */
function openDaily(){ const t=ddToday(), st=ddState(); if(!t) return;
  openSheet(`<div class="dd">
   <div class="lbhello"><svg viewBox="-46 -58 92 90" aria-hidden="true">${ddArt(t.kind)}</svg><div><b>${t.caught?`You found the ${t.kind.name}!`:`Today: ${t.kind.name}`}</b>
     <small>${t.caught?"A different duck comes to visit tomorrow. Come back any day you like.":`It's hiding in ${t.w.name}, in ${t.area.name}, where you found the ${t.spot.name}.`}</small></div></div>
   ${t.caught?"":`<button type="button" class="go" id="ddGo">Go to ${t.w.name}</button>`}
   <h4 class="ibh">Duck of the Day album: ${st.g.length} of ${DOTD.length}</h4>
   <div class="ddalbum">${DOTD.map(k=>{ const got=st.g.includes(k.k);
     return `<span class="ddslot${got?" got":""}" role="img" aria-label="${got?k.name:"Not found yet"}">${got?sv("-46 -58 92 90",ddArt(k)):`<i aria-hidden="true">?</i>`}<small>${got?k.name.replace(/ Duck$/,""):"???"}</small></span>`; }).join("")}</div>
   <small class="ibnote">Each visitor gives ${DOTD_PTS} Pond Points. Missed a day? No problem. Visitors come back around.</small></div>`,"Duck of the Day");
  const go=$("ddGo"); if(go) go.addEventListener("click",()=>{ closeSheet(); enterWorld(t.w.id); }); }
function ddCard(){ const t=ddToday(); if(!t) return null;
  const el=document.createElement("button"); el.type="button"; el.id="hDaily"; el.className="xcard dotdcard"+(t.caught?" caught":"");
  el.setAttribute("aria-label",t.caught?`Duck of the Day: you found the ${t.kind.name}. Open your album.`:`Duck of the Day: ${t.kind.name} is hiding in ${t.w.name}. Tap to go.`);
  el.innerHTML=`<svg viewBox="-46 -58 92 90" aria-hidden="true"><g class="${t.caught?"":"bob"}">${ddArt(t.kind)}</g></svg>
    <span><b>Duck of the Day</b><small>${t.caught?`You found the ${t.kind.name}! See your album.`:`The ${t.kind.name} is hiding in ${t.w.name}.`}</small></span>
    <em class="ddbadge">${t.caught?CHECK:`+${DOTD_PTS}`}</em>`;
  el.addEventListener("click",()=>{ if(t.caught) openDaily(); else { blip(); enterWorld(t.w.id); } });
  return el; }
{ const home0=goHome; goHome=function(){ const r=home0(); const c=ddCard(), at=$("scrHome").querySelector(".wtitle");
    if(c&&at){ at.parentNode.insertBefore(c,at); flush(); } return r; }; }
