/* ---------- The Duck Pond (Dec 1) ----------
   Your home base. Every duck you have found swims around a pond on the home screen.
   - Home screen: a small pond card (above Worlds) with a few of your ducks swimming. Tap it to visit the pond.
   - The pond fills the screen. Tap a duck to hear its quack and see its name.
   - Spend Pond Points on decorations: lily pads, a dock, a fountain and a duck house. Bought once, they stay.
   - Big collections take turns: about 12 to 14 ducks swim at once (it depends on the screen), and every few seconds
     one dives under and a different duck pops up, so every duck you own gets its turn.
   Saved in S.own as pd_* ids, so save codes and old saves keep working with no change.
   Hook for later (shiny ducks, night ducks): push a function onto POND_EXTRA that returns more ducks for the pond,
   like ()=>[{key:"shiny_normal",name:"Shiny Normal Duck",tier:"Shiny",art:()=>shinyArt("normal")}]. */
const POND_EXTRA=[];
const DECOR=[
 {id:"pd_lily",name:"Lily pads",cost:40,say:"Lily pads float in your pond!"},
 {id:"pd_dock",name:"Dock",cost:100,say:"Your ducks have a dock to hang out on!"},
 {id:"pd_fountain",name:"Fountain",cost:150,say:"Splash! A fountain in the middle of your pond!"},
 {id:"pd_house",name:"Duck house",cost:200,say:"Your ducks have a cozy duck house!"}];
const hasDecor=id=>S.own.includes(id);
const pHash=s=>{ let h=7; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h; };

/* Everyone who lives in your pond: every duck you found in the worlds (plus holiday and quest ducks), shop ducks,
   Error Code Duck, and your own duck in its hat. */
function pondRoster(){
  const out=[], seen=new Set(), add=e=>{ if(e&&e.key&&!seen.has(e.key)){ seen.add(e.key); out.push(e); } };
  add({key:"you",name:"Your duck",tier:"You",art:()=>youDuck()});
  for(const id of S.found){ const d=DUCK[id]; if(!d) continue;
    add({key:id,name:d.name,tier:d.tier||"Special",opacity:d.opacity,art:()=>d.art?d.art():toyDuck(d.c,d.acc)}); }
  SHOP.filter(i=>i.kind==="duck"&&own(i.id)).forEach(i=>add({key:i.id,name:i.name,tier:"Shop",art:()=>shopArt(i)}));
  if(S.buddy&&typeof buddyArt==="function") add({key:"buddy",name:BUDDY.name,tier:"Special",art:()=>buddyArt()});
  POND_EXTRA.forEach(f=>{ try{ (f()||[]).forEach(add); }catch(e){} });
  return out; }

/* Each duck has its own quack: the pitch comes from its name, and rarer ducks get fancier quacks. */
function pondQuack(e){ const h=pHash(e.key), b=430+(h%8)*32, t=e.tier;
  const q=(f,w=0,v=.22,d=.16)=>tone(f,f*.48,d,"sawtooth",v,w);
  if(t==="Sneaky"){ q(b*.9,0,.14,.12); q(b*.85,.15,.12,.1); return; }
  if(t==="Tricky"){ q(b); q(b*1.08,.17,.2,.13); q(b*1.16,.32,.2,.13); return; }
  q(b); q(b*.94,.2,.18);
  if(t==="Rare") tone(b*2.2,b*2.6,.12,"sine",.12,.4);
  if(t==="Legendary"||t==="Holiday"||t==="Special"||t==="Shop"||t==="Shiny") [1.5,1.9,2.25].forEach((m,i)=>tone(b*m,b*m*1.01,.16,"triangle",.11,.4+i*.1)); }

/* ---------- Drawing the pond ---------- */
/* L is the pond's layout in SVG units: W x H, and the water (x0 y0 x1 y1). */
function pondLayout(W,H,small){ const top=small?20:Math.max(64,H*.11), bot=small?12:Math.max(26,H*.04), side=small?12:16;
  return {W,H,x0:side,y0:top,x1:W-side,y1:H-bot,small}; }
const lerp=(a,b,t)=>a+(b-a)*t;
function lilyAt(x,y,s,flower){ return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" ${N}><path d="M0 0 L22 -4 A24 13 0 1 1 20 6 Z" fill="${G("#4fbf5a")}" ${O2}/><path d="M0 0 L-14 -6 M0 0 L-10 7 M0 0 L8 9" stroke="#2f8f3e" stroke-width="1.6" opacity=".6"/>${flower?`<g transform="translate(-6 -4)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-6" rx="3.6" ry="6.5" fill="#ffb3d1" stroke="${INK}" stroke-opacity=".3" transform="rotate(${a})"/>`).join("")}<circle r="3" fill="#ffe066"/></g>`:""}</g>`; }
function dockArt(L){ const {x0,y0,x1,y1}=L, wh=y1-y0, y=y0+wh*.62, len=(x1-x0)*.34, s=L.small?.55:1, h=26*s;
  let planks=""; for(let x=0;x<len;x+=13*s) planks+=`<rect x="${(x0-6+x).toFixed(1)}" y="${y.toFixed(1)}" width="${(12*s).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${G(x/13%2<1?"#c98d55":"#b97b45")}" ${O2}/>`;
  const post=px=>`<rect x="${(px-3*s).toFixed(1)}" y="${(y+h-4).toFixed(1)}" width="${(6*s).toFixed(1)}" height="${(16*s).toFixed(1)}" rx="2" fill="${G("#8a5a33")}" ${O2}/>`;
  return `<g ${N}>${post(x0+len*.35)}${post(x0+len-6)}<rect x="${x0-8}" y="${(y+h-2).toFixed(1)}" width="${(len+6).toFixed(1)}" height="${(5*s).toFixed(1)}" fill="#173a5e" opacity=".15"/>${planks}<rect x="${x0-6}" y="${(y+h*.42).toFixed(1)}" width="${len.toFixed(1)}" height="${(2*s).toFixed(1)}" fill="#8a5a33" opacity=".35"/></g>`; }
function fountainArt(L){ const cx=(L.x0+L.x1)/2, cy=lerp(L.y0,L.y1,L.small?.5:.44), s=L.small?.5:1;
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s})" ${N}><ellipse cx="0" cy="10" rx="54" ry="15" fill="#fff" opacity=".35"/><ellipse cx="0" cy="4" rx="44" ry="13" fill="${G("#c9d3df")}" ${O}/><ellipse cx="0" cy="0" rx="36" ry="9" fill="${G("#6fc3ff")}" ${O2}/>
    <rect x="-6" y="-34" width="12" height="34" rx="4" fill="${G("#c9d3df")}" ${O2}/><ellipse cx="0" cy="-34" rx="18" ry="6" fill="${G("#dfe6ee")}" ${O2}/>
    <g class="pspray">${[-1,0,1].map(k=>`<path d="M0 -38 Q${k*16} ${k?-64:-74} ${k*28} -30" fill="none" stroke="#bfe8ff" stroke-width="${k?3:4}" stroke-linecap="round"/>`).join("")}<circle cx="0" cy="-74" r="4" fill="#e6f7ff"/></g></g>`; }
function houseArt(L){ const s=L.small?.5:1, x=L.x1-(L.small?40:66), y=L.y0+(L.small?4:8);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" ${N}><path d="M-34 6 L-46 40 H6" fill="none" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/>${[0,1,2,3].map(i=>`<path d="M${-40+i*10} ${12+i*7.5} h8" stroke="#5a3a22" stroke-width="2.4" stroke-linecap="round"/>`).join("")}
    <rect x="-24" y="-6" width="5" height="18" fill="${G("#8a5a33")}" ${O2}/><rect x="19" y="-6" width="5" height="18" fill="${G("#8a5a33")}" ${O2}/>
    <rect x="-30" y="-40" width="60" height="38" rx="4" fill="${G("#ffcb2f")}" ${O}/><path d="M-38 -38 L0 -66 L38 -38 Z" fill="${G("#d8344f")}" ${O}/><path d="M-12 -2 V-20 A12 12 0 0 1 12 -20 V-2 Z" fill="#5a3a22"/><circle cx="0" cy="-50" r="5" fill="#fff3c4" stroke="${INK}" stroke-opacity=".3"/>
    <text x="0" y="-26" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9" fill="#5a3a22" opacity=".8">QUACK</text></g>`; }
function reedsAt(x,y,s,flip){ return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip?-s:s} ${s})" ${N}>${[[-8,52],[0,64],[9,46]].map(([dx,h])=>`<path d="M${dx} 0 Q${dx-3} ${-h/2} ${dx+2} ${-h}" stroke="#3f9d3a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("")}<rect x="-2" y="-58" width="6" height="16" rx="3" fill="#8a5a33" transform="rotate(4)"/></g>`; }

/* The still parts: grass, water and the decorations you bought. Ducks swim on top. */
function pondBack(L){ const {W,H,x0,y0,x1,y1,small}=L, ww=x1-x0, wh=y1-y0, r=Math.min(ww,wh)*(small?.32:.2);
  let s=`<rect width="${W}" height="${H}" fill="${G("#8fd46b")}"/>`;
  if(!small){ s+=`<rect width="${W}" height="${(y0*.62).toFixed(1)}" fill="#bfe6ff"/>`;
    const rr=seeded(7); for(let x=-10;x<W+20;x+=34) s+=`<circle cx="${x}" cy="${(y0*.62).toFixed(1)}" r="${(20+rr()*10).toFixed(1)}" fill="${G("#5fbf45")}" ${O2}/>`;
    s+=`<rect y="${(y0*.62).toFixed(1)}" width="${W}" height="${(H-y0*.62).toFixed(1)}" fill="${G("#8fd46b")}"/>`;
    const rf=seeded(3); for(let i=0;i<10;i++) s+=`<circle cx="${(rf()*W).toFixed(0)}" cy="${(y0*.7+rf()*(y0*.25)).toFixed(0)}" r="3" fill="${["#fff","#ffe066","#ffb3d1"][i%3]}" ${N}/>`; }
  s+=`<rect x="${x0-6}" y="${y0-4}" width="${ww+12}" height="${wh+10}" rx="${(r+6).toFixed(1)}" fill="#d9c08f" ${O}/>`;
  s+=`<rect x="${x0}" y="${y0}" width="${ww}" height="${wh}" rx="${r.toFixed(1)}" fill="${G("#4fb3ff")}" ${O}/>`;
  s+=`<rect x="${x0+10}" y="${y0+8}" width="${ww-20}" height="${(wh*.4).toFixed(1)}" rx="${(r*.8).toFixed(1)}" fill="#fff" opacity=".12" ${N}/>`;
  const rw=seeded(11); for(let i=0;i<(small?4:9);i++){ const x=lerp(x0+30,x1-60,rw()), y=lerp(y0+30,y1-20,rw()); s+=`<path class="pwave" d="M${x.toFixed(0)} ${y.toFixed(0)} q8 -5 16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round" ${N}/>`; }
  if(!small){ s+=reedsAt(x0+6,y1+2,.9)+reedsAt(x1-4,y1+4,.8,true); }
  if(hasDecor("pd_lily")){ const spots=small?[[.08,.55,.5,1],[.9,.45,.45,0],[.6,.8,.42,1]]:[[.1,.3,.9,1],[.86,.22,.75,0],[.2,.86,.8,0],[.78,.74,.95,1],[.52,.94,.7,1],[.45,.12,.6,0]];
    spots.forEach(([fx,fy,sc,f])=>{ s+=lilyAt(lerp(x0+20,x1-20,fx),lerp(y0+14,y1-14,fy),sc,f); }); }
  if(hasDecor("pd_dock")) s+=dockArt(L);
  if(hasDecor("pd_fountain")) s+=fountainArt(L);
  if(hasDecor("pd_house")) s+=houseArt(L);
  return s; }

/* ---------- Swimming ---------- */
/* A Pond runs ducks around one SVG. It stops by itself when the SVG leaves the page. */
function makePond(svg,L,opt={}){
  const {x0,y0,x1,y1}=L, scale=opt.scale||.62, roster=pondRoster(), max=Math.min(roster.length,opt.max||12);
  const area={a:x0+38*scale,b:x1-38*scale,c:y0+52*scale,d:y1-18*scale};
  const pick=()=>({x:lerp(area.a,area.b,Math.random()),y:lerp(area.c,area.d,Math.random())});
  const back=svg.querySelector(".pback"), layer=svg.querySelector(".pducks"), top=svg.querySelector(".ptop");
  /* Who swims first: your newest ducks, then the rest in a shuffled line that takes turns. */
  const rest=roster.slice(); for(let i=rest.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [rest[i],rest[j]]=[rest[j],rest[i]]; }
  const newest=roster.slice(-4).reverse(), line=newest.concat(rest.filter(e=>!newest.includes(e)));
  const P={roster,swim:[],queue:line.slice(max),stopped:false,svg};
  function sizeAt(y){ return scale*(.84+.28*(y-area.c)/Math.max(1,area.d-area.c)); }
  function add(e,rise){ const p=pick(), k=document.createElementNS("http://www.w3.org/2000/svg","g");
    k.setAttribute("class","pduck"); k.dataset.k=e.key;
    if(opt.tap){ k.setAttribute("tabindex","0"); k.setAttribute("role","button"); k.setAttribute("aria-label",e.name); }
    k.innerHTML=`<g class="pflip"><circle cx="0" cy="-8" r="36" fill="transparent"/><ellipse cx="-2" cy="14" rx="34" ry="6" fill="#173a5e" opacity=".14"/><g clip-path="url(#pclip)"><g class="pdive${rise?" down":""}"><g class="bob" style="animation-delay:-${(Math.random()*2.6).toFixed(2)}s"${e.opacity?` opacity="${e.opacity}"`:""}>${e.art()}</g></g></g><path d="M-30 14 q8 -4 16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/></g>`;
    layer.appendChild(k);
    const d={e,el:k,x:p.x,y:p.y,t:pick(),v:(12+Math.random()*12)*(L.small?.7:1),face:Math.random()<.5?-1:1,wait:Math.random()*2};
    P.swim.push(d); place(d); if(rise) requestAnimationFrame(()=>requestAnimationFrame(()=>{ const dv=k.querySelector(".pdive"); if(dv) dv.classList.remove("down"); })); return d; }
  function place(d){ const s=sizeAt(d.y); d.el.setAttribute("transform",`translate(${d.x.toFixed(1)} ${d.y.toFixed(1)})`); d.el.firstChild.setAttribute("transform",`scale(${(d.face*s).toFixed(3)} ${s.toFixed(3)})`); }
  line.slice(0,max).forEach(e=>add(e,false)); flush();
  let last=performance.now(), sortT=0, swapT=opt.swap||6.5;
  function step(now){ if(P.stopped) return; if(!svg.isConnected||(opt.alive&&!opt.alive())){ P.stopped=true; return; }
    const dt=Math.min(.05,(now-last)/1000); last=now;
    if(!document.hidden&&!reduce){
      for(const d of P.swim){ if(d.held) continue;
        if(d.wait>0){ d.wait-=dt; continue; }
        const dx=d.t.x-d.x, dy=d.t.y-d.y, dist=Math.hypot(dx,dy);
        if(dist<3){ d.t=pick(); d.wait=Math.random()<.4?1+Math.random()*2.5:0; continue; }
        const m=Math.min(dist,d.v*dt); d.x+=dx/dist*m; d.y+=dy/dist*m*.8;
        if(Math.abs(dx)>2) d.face=dx>0?1:-1; place(d); }
      sortT-=dt; if(sortT<=0){ sortT=.5; P.swim.slice().sort((a,b)=>a.y-b.y).forEach(d=>layer.appendChild(d.el)); }
      if(P.queue.length){ swapT-=dt; if(swapT<=0){ swapT=opt.swap||6.5; swap(); } } }
    requestAnimationFrame(step); }
  /* One duck dives under, the next one in line pops up somewhere else. */
  function swap(){ const can=P.swim.filter(d=>!d.held&&d.e.key!=="you"); if(!can.length) return;
    const d=can[Math.floor(Math.random()*can.length)], dv=d.el.querySelector(".pdive"); d.held=true; if(dv) dv.classList.add("down");
    setTimeout(()=>{ if(P.stopped) return; d.el.remove(); P.swim.splice(P.swim.indexOf(d),1); P.queue.push(d.e); add(P.queue.shift(),true); flush(); },650); }
  if(reduce){ /* no swimming: spread them out where they are */ }
  requestAnimationFrame(step);
  if(opt.tap) svg.addEventListener("click",ev=>{ const k=ev.target.closest(".pduck"); if(k) tapDuck(P,k,top); });
  if(opt.tap) svg.addEventListener("keydown",ev=>{ if((ev.key==="Enter"||ev.key===" ")&&ev.target.closest(".pduck")){ ev.preventDefault(); tapDuck(P,ev.target.closest(".pduck"),top); } });
  return P; }

/* Tap a duck: it quacks, hops and shows its name. */
function tapDuck(P,k,top){ const d=P.swim.find(x=>x.el===k); if(!d) return;
  pondQuack(d.e); d.held=true; d.wait=0; clearTimeout(d.ht); d.ht=setTimeout(()=>{ d.held=false; },1400);
  const dv=k.querySelector(".pdive"); if(dv){ dv.classList.remove("hop"); void dv.getBoundingClientRect(); dv.classList.add("hop"); }
  top.querySelectorAll(`[data-for="${d.e.key}"]`).forEach(n=>n.remove());
  const s=parseFloat(k.firstChild.getAttribute("transform").split(" ")[1])||.6, y=d.y-64*s, x=Math.max(70,Math.min(P.svg.viewBox.baseVal.width-70,d.x));
  const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("class","pname"); g.dataset.for=d.e.key; g.setAttribute("pointer-events","none");
  const tierTxt=d.e.tier==="You"?"That's you!":d.e.tier;
  g.innerHTML=`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="17" fill="#fff" stroke="${INK}" stroke-width="4.4" paint-order="stroke" stroke-linejoin="round">${d.e.name}</text><text x="${x.toFixed(1)}" y="${(y+15).toFixed(1)}" text-anchor="middle" font-family="Andika,sans-serif" font-weight="700" font-size="11.5" fill="${INK}" stroke="#fff" stroke-width="3.4" paint-order="stroke" stroke-linejoin="round">${tierTxt}</text>${d.e.tier==="Legendary"||d.e.tier==="Shiny"?spark(x-12-d.e.name.length*4.4,y-6,.8)+spark(x+12+d.e.name.length*4.4,y-10,.6):""}`;
  top.appendChild(g); setTimeout(()=>g.remove(),1800); }

/* ---------- The pond screen ---------- */
let pondNow=null;
function pondFrame(){ return `<defs><clipPath id="pclip" clipPathUnits="userSpaceOnUse"><rect x="-90" y="-140" width="180" height="154"/></clipPath></defs><g class="pback"></g><g class="pducks"></g><g class="ptop"></g>`; }
function openPond(msg){
  closeSheet(); closePond(true);
  const el=document.createElement("div"); el.id="pondScr"; el.className="pondscr"; el.setAttribute("role","dialog"); el.setAttribute("aria-modal","true"); el.setAttribute("aria-label","Your Duck Pond");
  el.innerHTML=`<div class="ptopbar"><button class="round" type="button" id="pondBack" aria-label="Back home"><svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 11 L11 4 L19 11 V19 H13 V14 H9 V19 H3 Z" fill="#fff" stroke="#173A5E" stroke-width="2.4" stroke-linejoin="round"/></svg></button><h2>Duck Pond</h2><span class="ppill" id="pondPts">${PP}${S.pts}</span></div>
   <div class="pstage" id="pondStage"><svg id="pondSvg" role="group" aria-label="Your ducks swimming">${pondFrame()}</svg><div class="pmsg" id="pondMsg" role="status" aria-live="polite"></div></div>
   <div class="pbar"><div class="pcount" id="pondCount"></div><button type="button" class="go" id="pondDeco">Decorate</button></div>
   <div class="pdeco" id="pondPanel" hidden></div>`;
  document.body.appendChild(el); document.documentElement.style.overflow="hidden"; document.body.classList.add("inpond");
  $("pondBack").addEventListener("click",()=>closePond());
  $("pondDeco").addEventListener("click",()=>pondPanel());
  drawPond(); if(msg) pondSay(msg);
  $("pondBack").focus({preventScroll:true}); }
function drawPond(){ const st=$("pondStage"), svg=$("pondSvg"); if(!st||!svg) return;
  if(pondNow) pondNow.stopped=true;
  const r=st.getBoundingClientRect(), w=Math.max(200,r.width||390), h=Math.max(200,r.height||600);
  const port=h>=w, W=port?400:Math.round(460*w/h), H=port?Math.round(400*h/w):460, L=pondLayout(W,H,false);
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`); svg.setAttribute("preserveAspectRatio","xMidYMid slice");
  svg.innerHTML=pondFrame(); svg.querySelector(".pback").innerHTML=pondBack(L);
  const wArea=(L.x1-L.x0)*(L.y1-L.y0), max=Math.max(8,Math.min(port?12:14,Math.round(wArea/15000)));
  pondNow=makePond(svg,L,{tap:true,max,scale:port?.62:.66,alive:()=>!!$("pondScr")});
  const n=pondNow.roster.length, sw=Math.min(n,max);
  $("pondCount").innerHTML=`<span><b>${n} duck${n===1?"":"s"}</b> live here</span>${n>sw?`<small>${sw} swim at a time. They take turns!</small>`:`<small>Tap a duck to hear it quack.</small>`}`;
  flush(); }
let pmT;
function pondSay(t){ const m=$("pondMsg"); if(!m) return; m.textContent=t; m.classList.add("on"); clearTimeout(pmT); pmT=setTimeout(()=>m.classList.remove("on"),Math.max(2200,1400+t.length*45)); }
function decorArt(i){ const L=pondLayout(160,110,true); L.x0=8; L.x1=152; L.y0=24; L.y1=104;
  const keep=S.own; S.own=[i.id]; const back=pondBack(L); S.own=keep; return back; }
function pondPanel(msg){ const p=$("pondPanel"); if(!p) return;
  p.innerHTML=`<div class="pdhead"><b>Decorate your pond</b><button class="x" type="button" id="pdX" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3 L13 13 M13 3 L3 13" stroke="#173A5E" stroke-width="3" stroke-linecap="round"/></svg></button></div>
   <p class="pdpts">${PP}<b>${S.pts}</b> Pond Points <small>Earn more in mini games.</small></p>${msg?`<p class="shopmsg">${msg}</p>`:""}
   <div class="pdgrid">${DECOR.map(i=>{ const got=hasDecor(i.id), ok=S.pts>=i.cost;
     return `<div class="sitem${got?" got":""}"><svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${decorArt(i)}</svg><b>${i.name}</b><button type="button" class="sbuy" data-decor="${i.id}"${got||!ok?" disabled":""}>${got?"In your pond":`${PP}${i.cost} ${ok?"Buy":"Need more"}`}</button></div>`; }).join("")}</div>
   <button type="button" class="go ghost small" id="pdGames">Play mini games</button>`;
  p.hidden=false; flush();
  $("pdX").addEventListener("click",()=>{ p.hidden=true; $("pondDeco").focus({preventScroll:true}); });
  $("pdGames").addEventListener("click",()=>{ closePond(); openGames(); });
  p.querySelectorAll("[data-decor]").forEach(b=>b.addEventListener("click",()=>buyDecor(b.dataset.decor)));
  if(!msg) $("pdX").focus({preventScroll:true}); }
function buyDecor(id){ const i=DECOR.find(x=>x.id===id); if(!i||hasDecor(id)) return;
  if(S.pts<i.cost){ blip(); pondPanel(`You need ${i.cost-S.pts} more Pond Points for that.`); return; }
  S.pts-=i.cost; S.own.push(id); save(); fanfare();
  try{ QStats.event("buy",{item:id,name:i.name,cost:i.cost}); QStats.changed(); }catch(e){}
  $("pondPanel").hidden=true; $("pondPts").innerHTML=`${PP}${S.pts}`; drawPond(); pondSay(i.say); }
function closePond(quiet){ const el=$("pondScr"); if(pondNow) pondNow.stopped=true; pondNow=null; if(!el) return;
  el.remove(); document.documentElement.style.overflow=""; document.body.classList.remove("inpond");
  if(!quiet&&S.screen==="home"){ goHome(); const c=$("pondCard"); if(c) c.focus({preventScroll:true}); } }
document.addEventListener("keydown",e=>{ if(e.key!=="Escape"||!$("pondScr")) return; const p=$("pondPanel"); if(p&&!p.hidden) p.hidden=true; else closePond(); });
let pondRT; addEventListener("resize",()=>{ clearTimeout(pondRT); pondRT=setTimeout(()=>{ if($("pondScr")) drawPond(); },200); });

/* ---------- The pond card on the home screen ---------- */
let homePond=null;
function pondCard(){ const home=$("scrHome"); if(!home||$("pondCard")) return; const at=home.querySelector(".wtitle"); if(!at) return;
  const n=pondRoster().length, ndec=DECOR.filter(i=>hasDecor(i.id)).length;
  const el=document.createElement("button"); el.type="button"; el.id="pondCard"; el.className="pondcard";
  el.setAttribute("aria-label",`Your Duck Pond: ${n} duck${n===1?"":"s"}. Tap to visit.`);
  el.innerHTML=`<svg viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${pondFrame()}</svg>
   <span class="pcrow"><span class="pctxt"><b>Duck Pond</b><small>${n} duck${n===1?"":"s"} swimming${ndec?"":". Decorate with Pond Points!"}</small></span><span class="pcgo">Visit</span></span>`;
  at.before(el); el.addEventListener("click",()=>{ pop(); openPond(); });
  const svg=el.querySelector("svg"), L=pondLayout(400,130,true);
  svg.querySelector(".pback").innerHTML=pondBack(L);
  if(homePond) homePond.stopped=true;
  homePond=makePond(svg,L,{max:6,scale:.4,swap:5,alive:()=>S.screen==="home"&&!$("pondScr")}); flush(); }
/* Watch the home screen like the Add to Home Screen card does, so the pond comes back every time home is drawn. */
try{ new MutationObserver(()=>{ try{ if(S.screen==="home") pondCard(); }catch(e){} }).observe($("scrHome"),{childList:true}); pondCard(); }catch(e){}
