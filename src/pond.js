/* ---------- The Duck Pond (Dec 1) ----------
   Your home base. Every duck you have found swims around a pond on the home screen.
   - Home screen: a small pond card (above Worlds) with a few of your ducks swimming. Tap it to visit the pond.
   - The pond fills the screen. Tap a duck to hear its quack and see its name.
   - Spend Pond Points on decorations: lily pads, a dock, a fountain and a duck house. Bought once, they stay.
   - Two pieces of Wheezy's land (Dec 29): a purple floating island above the water with a hammock between two trees, and
     Wheezy's throne on the bank. Ducks use both: they hop up, chill for a while and hop back in (see "seats" in makePond).
   - Big collections take turns: about 12 to 14 ducks swim at once (it depends on the screen), and every few seconds
     one dives under and a different duck pops up, so every duck you own gets its turn.
   Saved in S.own as pd_* ids, so save codes and old saves keep working with no change.
   Hook for later (shiny ducks, night ducks): push a function onto POND_EXTRA that returns more ducks for the pond,
   like ()=>[{key:"shiny_normal",name:"Shiny Normal Duck",tier:"Shiny",art:()=>shinyArt("normal")}].
   - Your first battle duck (battle.js) makes the pond bigger: a Battle Cove opens in the back, where battle ducks pull out silly
     weapons. L.cove holds its shape. Without a battle duck there's no cove and the pond stays as it was. */
const POND_EXTRA=[];
/* Shiny ducks you caught swim too, sparkles and all (read straight from the save, so nothing new is written). */
if(typeof shinyArt==="function") POND_EXTRA.push(()=>WORLDS.flatMap(w=>{ const f=(S.flags&&S.flags[w.id])||{}; return (Array.isArray(f._sh)?f._sh:[]).filter(id=>DUCK[id]&&DUCK[id].world===w.id)
  .map(id=>({key:"sh_"+id,name:"Shiny "+DUCK[id].name,tier:"Shiny",art:()=>shinyArt(DUCK[id],true)})); }));
const DECOR=[
 {id:"pd_lily",name:"Lily pads",cost:40,say:"Lily pads float in your pond!"},
 {id:"pd_dock",name:"Dock",cost:100,say:"Your ducks have a dock to hang out on!"},
 {id:"pd_fountain",name:"Fountain",cost:150,say:"Splash! A fountain in the middle of your pond!"},
 {id:"pd_house",name:"Duck house",cost:200,say:"Your ducks have a cozy duck house!"},
 {id:"pd_throne",name:"Wheezy's throne",cost:250,say:"Wheezy's throne! Who will sit in it first?",...WZSHOP},
 {id:"pd_island",name:"Floating island",cost:300,say:"A piece of Wheezy's land floats over your pond!",...WZSHOP}];
const hasDecor=id=>S.own.includes(id);
const pHash=s=>{ let h=7; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h; };

/* Everyone who lives in your pond: every duck you found in the worlds (plus holiday and quest ducks), shop ducks,
   Error Code Duck, and your own duck in its hat. */
function pondRoster(){
  const out=[], seen=new Set(), add=e=>{ if(e&&e.key&&!seen.has(e.key)){ seen.add(e.key); out.push(e); } };
  add({key:"you",name:"Your duck",tier:"You",art:()=>youDuck()});
  for(const id of S.found){ const d=DUCK[id]; if(!d||d.militia) continue; /* the 94 void ducks stay on Wheezy's island */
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
/* A round lily pad with a notch, seen from a little above. flip turns it around, flower adds a pink flower. */
function lilyAt(x,y,s,flower,flip){ const a=.32, ex=(22*Math.cos(a)).toFixed(1), ey=(13*Math.sin(a)).toFixed(1);
  const veins=[70,125,180,235,290].map(d=>{ const r=d*Math.PI/180; return `<path d="M0 0 L${(15*Math.cos(r)).toFixed(1)} ${(9*Math.sin(r)).toFixed(1)}" stroke="#2f8f3e" stroke-width="1.3" stroke-linecap="round" opacity=".45"/>`; }).join("");
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip?-s:s} ${s})" ${N}><ellipse cx="1" cy="3.5" rx="23" ry="13" fill="#173a5e" opacity=".13"/>
    <path d="M0 0 L${ex} ${-ey} A22 13 0 1 0 ${ex} ${ey} Z" fill="${G("#57c463")}" stroke="#2f8f3e" stroke-width="1.6" stroke-linejoin="round"/>${veins}<ellipse cx="-8" cy="-5" rx="7" ry="2.6" fill="#fff" opacity=".22"/>
    ${flower?`<g transform="translate(-7 -3) scale(${flip?-1:1} 1)"><ellipse cx="0" cy="3" rx="8" ry="3" fill="#173a5e" opacity=".12"/>${[0,72,144,216,288].map(d=>`<ellipse cx="0" cy="-5.5" rx="3.4" ry="6" fill="#ffb3d1" stroke="#e0709b" stroke-width=".8" transform="rotate(${d})"/>`).join("")}<circle r="2.8" fill="#ffe066" stroke="#e0a800" stroke-width=".6"/></g>`:""}</g>`; }
/* Where each decoration sits. The drawings and the ducks (who swim around them) both use these. */
function dockGeo(L){ const {x0,y0,x1,y1}=L, s=L.small?.55:1, y=lerp(y0,y1,L.small?.52:.6), len=(x1-x0)*(L.small?.36:.38), d=32*s, face=8*s, sx=x0-14*s;
  return {s,y,len,d,face,sx,ex:sx+len,front:y+d+face}; }
function fountGeo(L){ return {cx:(L.x0+L.x1)/2, cy:lerp(L.y0,L.y1,L.small?.5:.44), s:L.small?.5:1}; }
function houseGeo(L){ const s=L.small?.36:((L.h0||L.H)<520?.86:1); return {s,x:L.x1-(L.small?30:74*s),y:L.y0+(L.small?3:2)}; }
/* The floating island hangs over the water on the left (over the middle in the tiny home card). x,y is the middle of its grassy top. */
const ISL={rx:92,ry:20,deep:62};
function islandGeo(L){ const {x0,y0,x1,small,solo}=L, ww=x1-x0;
  if(solo) return {s:.66,x:(x0+x1)/2,y:y0+30};
  if(small) return {s:.46,x:x0+ww*.71,y:y0+25};
  const s=(L.h0||L.H)<520?.86:1; return {s,x:Math.max(x0+97*s,x0+ww*.2),y:y0+((L.h0||L.H)<520?10:20)}; }
/* Wheezy's throne stands on a purple stone step on the right bank. x,y is the middle of its foot. */
function throneGeo(L){ const {x0,y0,x1,y1,small,solo}=L;
  if(solo) return {s:.84,x:(x0+x1)/2,y:y1-12};
  const s=small?.46:((L.h0||L.H)<520?.86:1); return {s,x:x1-32*s,y:lerp(y0,y1,small?.84:.64)}; }
function lilySpots(L){ const {x0,y0,x1,y1,small}=L, out=[];
  const spots=small?[[.12,.2,.55,1,0],[.86,.4,.5,0,1],[.58,.84,.48,1,1]]:[[.1,.3,1,1,0],[.86,.3,.85,0,1],[.18,.88,.9,0,0],[.8,.76,1,1,1],[.5,.94,.8,1,0],[.42,.14,.7,0,1]];
  spots.forEach(([fx,fy,sc,f,fl],i)=>{ const x=lerp(x0+24,x1-24,fx), y=lerp(y0+16,y1-16,fy); out.push({x,y,sc,f,fl});
    if(!small&&i%2===0) out.push({x:x+(fl?-30:30)*sc,y:y+10*sc,sc:sc*.55,f:0,fl:!fl}); });
  return out; }
/* A wooden dock that starts on the left bank and sticks out over the water. */
function dockArt(L){ const {s,y,len,d,face,sx,ex}=dockGeo(L);
  let posts=""; [.42,.72,.97].forEach(t=>{ const px=sx+len*t-(t>.9?5*s:0);
    posts+=`<ellipse cx="${px.toFixed(1)}" cy="${(y+d+face+11*s).toFixed(1)}" rx="${(8*s).toFixed(1)}" ry="${(2.6*s).toFixed(1)}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><rect x="${(px-3.5*s).toFixed(1)}" y="${(y+d+face-3).toFixed(1)}" width="${(7*s).toFixed(1)}" height="${(14*s).toFixed(1)}" rx="2" fill="${G("#7a4e2c")}" ${O2}/>`; });
  let seams=""; for(let x=sx+11*s;x<ex-4*s;x+=11*s) seams+=`<path d="M${x.toFixed(1)} ${(y+2).toFixed(1)} V${(y+d-2).toFixed(1)}" stroke="#7a4e2c" stroke-width="1.3" opacity=".45"/>`;
  const post=(py)=>`<rect x="${(ex-9*s).toFixed(1)}" y="${(py-6*s).toFixed(1)}" width="${(7*s).toFixed(1)}" height="${(11*s).toFixed(1)}" rx="${(2.5*s).toFixed(1)}" fill="${G("#7a4e2c")}" ${O2}/>`;
  return `<g ${N}>${posts}<rect x="${sx.toFixed(1)}" y="${(y+d+face-1).toFixed(1)}" width="${(len+3).toFixed(1)}" height="${(5*s).toFixed(1)}" fill="#173a5e" opacity=".16"/>
    <rect x="${sx.toFixed(1)}" y="${(y+d-2).toFixed(1)}" width="${len.toFixed(1)}" height="${(face+2).toFixed(1)}" rx="2" fill="#8a5a33" ${O2}/>
    <rect x="${sx.toFixed(1)}" y="${y.toFixed(1)}" width="${len.toFixed(1)}" height="${d.toFixed(1)}" rx="${(3*s).toFixed(1)}" fill="${G("#d29a5f")}" ${O}/>${seams}${post(y+3*s)}${post(y+d-6*s)}</g>`; }
function fountainArt(L){ const {cx,cy,s}=fountGeo(L);
  return `<g transform="translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${s})" ${N}><ellipse cx="0" cy="10" rx="54" ry="15" fill="#fff" opacity=".35"/><ellipse cx="0" cy="4" rx="44" ry="13" fill="${G("#c9d3df")}" ${O}/><ellipse cx="0" cy="0" rx="36" ry="9" fill="${G("#6fc3ff")}" ${O2}/>
    <rect x="-6" y="-34" width="12" height="34" rx="4" fill="${G("#c9d3df")}" ${O2}/><ellipse cx="0" cy="-34" rx="18" ry="6" fill="${G("#dfe6ee")}" ${O2}/>
    <g class="pspray">${[-1,0,1].map(k=>`<path d="M0 -38 Q${k*16} ${k?-64:-74} ${k*28} -30" fill="none" stroke="#bfe8ff" stroke-width="${k?3:4}" stroke-linecap="round"/>`).join("")}<circle cx="0" cy="-74" r="4" fill="#e6f7ff"/></g></g>`; }
/* The duck house sits on the grass at the top right, with its QUACK sign up in the roof and a ramp down into the water. */
function houseArt(L){ const {s,x,y}=houseGeo(L);
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})" ${N}><ellipse cx="2" cy="1" rx="40" ry="6" fill="#173a5e" opacity=".16"/>
    <path d="M-9 -1 L9 -1 L-6 38 L-24 38 Z" fill="${G("#d29a5f")}" ${O2}/>${[.3,.55,.8].map(t=>`<path d="M${(-9-15*t).toFixed(1)} ${(-1+39*t).toFixed(1)} h18" stroke="#7a4e2c" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`).join("")}<ellipse cx="-15" cy="40" rx="13" ry="3.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>
    <rect x="-33" y="-4" width="66" height="6" rx="2" fill="${G("#8a5a33")}" ${O2}/>
    <rect x="-30" y="-40" width="60" height="37" rx="4" fill="${G("#ffcb2f")}" ${O}/><path d="M-11 -3 V-17 A11 11 0 0 1 11 -17 V-3 Z" fill="#5a3a22"/>
    <path d="M-39 -37 L0 -70 L39 -37 Z" fill="${G("#d8344f")}" ${O}/><rect x="-18" y="-56" width="36" height="12" rx="2.5" fill="#fff3c4" stroke="${INK}" stroke-opacity=".35" stroke-width="1.2"/>
    <text x="0" y="-46.8" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8.6" fill="#5a3a22">QUACK</text></g>`; }
/* One tree of Wheezy's land with a bare trunk, so there's room to tie a hammock to it. */
const islTree=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M-7 0 Q-2 -16 -5 -44 H5 Q3 -16 8 0 Q0 4 -7 0 Z" fill="${G("#5a4376")}" ${WZE}/>${[[-15,-52,13],[14,-53,13],[0,-63,16],[0,-48,12]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${G(c)}" ${WZE}/>`).join("")}<circle cx="-8" cy="-58" r="2" fill="#efe6ff"/><circle cx="10" cy="-60" r="1.7" fill="#efe6ff"/><circle cx="2" cy="-48" r="1.7" fill="#efe6ff"/></g>`;
/* The island in two parts, so a duck can lie in between: everything behind it, then the front of the hammock. */
function islandBack(){ return `${wzIsle(0,0,ISL.rx,ISL.ry,ISL.deep,["#4f3fb8","#7f6df2","#9d8eff"],4)}<g ${N}>${islTree(-60,2,"#8a6cf0")}${islTree(60,2,"#a57be0")}
   <g class="pham"><path d="M-55 -33 Q0 6 55 -33 L52 -36 Q0 -8 -52 -36 Z" fill="#5b3fae"/></g>${wzGrass(-78,7,.6)}${wzGrass(80,6,.6)}${wzGrass(-30,16,.6)}${wzShroom(-44,16,.24)}</g>`; }
function islandFront(){ const st=[-34,-20,-6,8,22,36].map(x=>{ const y=t=>(1-t)*(1-t)*-34+2*t*(1-t)*1+t*t*-34, t=(x+55)/110; return `<path d="M${x} ${(y(t)+2).toFixed(1)} Q${x+1} ${(y(t)+9).toFixed(1)} ${x*.92} ${(y(t)+17-Math.abs(x)*.12).toFixed(1)}" fill="none" stroke="#efe6ff" stroke-width="3.6" stroke-linecap="round"/>`; }).join("");
  return `<g ${N}><g class="pham"><path d="M-55 -34 Q0 2 55 -34 Q32 5 0 5 Q-32 5 -55 -34 Z" fill="${G("#a45cff")}" ${WZE}/>${st}<path d="M-55 -34 Q0 2 55 -34" fill="none" stroke="#efe6ff" stroke-width="2.4" stroke-linecap="round"/></g>
   <path d="M-62 -36 L-54 -33 M62 -36 L54 -33" stroke="#e8dcc0" stroke-width="3" stroke-linecap="round"/><path d="M-64 -39 h9 M55 -39 h9 M-64 -35 h9 M55 -35 h9" stroke="#e8dcc0" stroke-width="2.4" stroke-linecap="round"/>
   <g class="pzz" display="none">${[[24,-46,9],[32,-55,11],[41,-66,13]].map(([x,y,f],i)=>`<text class="pz${i}" x="${x}" y="${y}" font-family="Grandstander,sans-serif" font-weight="900" font-size="${f}" fill="#fff" stroke="#3a2a80" stroke-width="2.6" paint-order="stroke">z</text>`).join("")}</g></g>`; }
/* Wheezy's throne: black stone with silver bolts, a purple cushion and two duck-tail wings on its back. */
function throneBack(){ const wing=f=>`<path transform="scale(${f} 1)" d="M20 -44 Q40 -48 45 -78 Q36 -72 32 -66 Q33 -76 29 -84 Q24 -70 16 -66 Z" fill="${G("#34305a")}" ${WZRIM}/>`;
  return `<g ${N}><path d="M-46 4 Q-48 -8 -28 -9 H42 Q62 -8 60 4 Q58 20 40 20 H-26 Q-44 18 -46 4 Z" fill="${G("#4f3fb8")}" ${WZE}/><path d="M-44 0 Q-44 -8 -28 -8.6 H42 Q60 -8 60 0 Q58 8 42 8 H-28 Q-43 8 -44 0 Z" fill="${G("#8f7df5")}" ${WZE}/>
   ${wing(1)}${wing(-1)}<path d="M-25 -4 L-27 -62 Q-26 -84 0 -90 Q26 -84 27 -62 L25 -4 Z" fill="${G("#23212f")}" ${WZRIM}/><path d="M-18 -22 L-19 -60 Q-18 -76 0 -81 Q18 -76 19 -60 L18 -22 Z" fill="${G("#6a4fd0")}" ${WZE}/>${[[-9,-60],[9,-60],[0,-50],[-10,-40],[10,-40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#3a2a80"/>`).join("")}
   <circle cy="-90" r="13" fill="${WZK}" stroke="#dfe6f5" stroke-width="2.4"/>${wzBolt(0,-90,.62,6,"wzsh wzd1")}
   <rect x="-26" y="-30" width="52" height="22" rx="5" fill="${G("#23212f")}" ${WZRIM}/><ellipse cy="-29" rx="22" ry="7" fill="${G("#a45cff")}" ${WZE}/></g>`; }
function throneFront(){ const arm=f=>`<g transform="scale(${f} 1)"><path d="M21 -2 V-36 Q21 -43 28 -43 Q36 -43 36 -36 V-2 Q28 3 21 -2 Z" fill="${G("#23212f")}" ${WZRIM}/><circle cx="28.5" cy="-41" r="6.4" fill="${WZSIL()}" ${WZE}/></g>`;
  return `<g ${N}><path d="M-24 -24 Q0 -14 24 -24 V-3 Q0 2 -24 -3 Z" fill="${G("#2b2940")}" ${WZRIM}/>${wzBolt(0,-10.5,.46,10)}${arm(1)}${arm(-1)}${wzBolt(28.5,-20,.4,6)}${wzBolt(-28.5,-20,.4,6)}</g>`; }
function reedsAt(x,y,s,flip){ return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${flip?-s:s} ${s})" ${N}>${[[-8,52],[0,64],[9,46]].map(([dx,h])=>`<path d="M${dx} 0 Q${dx-3} ${-h/2} ${dx+2} ${-h}" stroke="#3f9d3a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("")}<rect x="-2" y="-58" width="6" height="16" rx="3" fill="#8a5a33" transform="rotate(4)"/></g>`; }

/* The still parts: grass, water and the decorations you bought. Ducks swim on top. */
function pondBack(L,props){ const {W,H,x0,y0,x1,y1,small}=L, ww=x1-x0, wh=y1-y0, r=Math.min(ww,wh)*(small?.32:.2);
  let s=`<rect width="${W}" height="${H}" fill="${G("#8fd46b")}"/>`;
  if(L.cove) s+=coveLand(L);
  if(!small){ if(!L.cove) s+=`<rect width="${W}" height="${(y0*.62).toFixed(1)}" fill="#bfe6ff"/>`;
    const rr=seeded(7); if(!L.cove) for(let x=-10;x<W+20;x+=34) s+=`<circle cx="${x}" cy="${(y0*.62).toFixed(1)}" r="${(20+rr()*10).toFixed(1)}" fill="${G("#5fbf45")}" ${O2}/>`;
    if(!L.cove) s+=`<rect y="${(y0*.62).toFixed(1)}" width="${W}" height="${(H-y0*.62).toFixed(1)}" fill="${G("#8fd46b")}"/>`;
    const rf=seeded(3); for(let i=0;i<10;i++) s+=`<circle cx="${(rf()*W).toFixed(0)}" cy="${(y0*.7+rf()*(y0*.25)).toFixed(0)}" r="3" fill="${["#fff","#ffe066","#ffb3d1"][i%3]}" ${N}/>`; }
  if(L.cove) s+=coveWater(L,r); else s+=`<rect x="${x0-6}" y="${y0-4}" width="${ww+12}" height="${wh+10}" rx="${(r+6).toFixed(1)}" fill="#d9c08f" ${O}/>`;
  if(!L.cove) s+=`<rect x="${x0}" y="${y0}" width="${ww}" height="${wh}" rx="${r.toFixed(1)}" fill="${G("#4fb3ff")}" ${O}/>`;
  s+=`<rect x="${x0+10}" y="${y0+8}" width="${ww-20}" height="${(wh*.4).toFixed(1)}" rx="${(r*.8).toFixed(1)}" fill="#fff" opacity=".12" ${N}/>`;
  const rw=seeded(11); for(let i=0;i<(small?4:9);i++){ const x=lerp(x0+30,x1-60,rw()), y=lerp(y0+30,y1-20,rw()); s+=`<path class="pwave" d="M${x.toFixed(0)} ${y.toFixed(0)} q8 -5 16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round" ${N}/>`; }
  if(!small){ s+=reedsAt(x0+6,y1+2,.9)+reedsAt(x1-4,y1+4,.8,true); }
  if(hasDecor("pd_lily")) lilySpots(L).forEach(p=>{ s+=lilyAt(p.x,p.y,p.sc,p.f,p.fl); });
  if(hasDecor("pd_island")){ const g=islandGeo(L); s+=`<ellipse cx="${g.x.toFixed(1)}" cy="${(g.y+(ISL.deep+26)*g.s).toFixed(1)}" rx="${(62*g.s).toFixed(1)}" ry="${(11*g.s).toFixed(1)}" fill="#2a1a7a" opacity=".22" ${N}/>`; }
  /* Things that stand up out of the water go in with the ducks (props), so a duck behind them swims behind them. */
  const put=(y,html,k)=>{ if(props) props.push({y,html,k}); else s+=html; };
  const at=(g,h)=>`<g transform="translate(${g.x.toFixed(1)} ${g.y.toFixed(1)}) scale(${g.s})">${h}</g>`;
  if(hasDecor("pd_house")) put(houseGeo(L).y+1,houseArt(L));
  if(hasDecor("pd_dock")) put(dockGeo(L).front,dockArt(L));
  if(hasDecor("pd_fountain")){ const f=fountGeo(L); put(f.cy+12*f.s,fountainArt(L)); }
  const guest=(g,x,y,sc,f)=>L.solo?at({x:g.x+x*g.s,y:g.y+y*g.s,s:g.s*sc},`<g transform="scale(${f} 1)">${toyDuck(YEL)}</g>`):""; /* the picture on the Buy card shows a duck using it */
  if(hasDecor("pd_throne")){ const g=throneGeo(L); put(g.y,at(g,throneBack())+guest(g,0,-41,.62,-1)); put(g.y+.2,at(g,throneFront())); }
  if(hasDecor("pd_island")){ const g=islandGeo(L), y=g.y+ISL.ry*g.s; put(y,at(g,islandBack())+guest(g,-2,-24,.6,1),"isl"); put(y+.2,at(g,islandFront()),"isl"); }
  return s; }
/* The places ducks can't swim into, padded for a duck's size (sc). Ellipses have e:1. */
function pondBlocks(L,sc){ const B=[], px=34*sc;
  if(hasDecor("pd_dock")){ const g=dockGeo(L); B.push({x0:-99,x1:g.ex+px,y0:g.y-16*sc,y1:g.front+10*g.s}); }
  if(hasDecor("pd_fountain")){ const f=fountGeo(L); B.push({e:1,x:f.cx,y:f.cy+4*f.s,rx:50*f.s+px,ry:16*f.s+14*sc}); }
  if(hasDecor("pd_house")){ const h=houseGeo(L); B.push({x0:h.x-28*h.s-px,x1:h.x+12*h.s+px,y0:-99,y1:h.y+44*h.s+14*sc}); }
  if(hasDecor("pd_island")){ const g=islandGeo(L), k=g.s; B.push({x0:g.x-ISL.rx*k-px*.7,x1:g.x+ISL.rx*k+px*.7,y0:-99,y1:g.y+(ISL.deep*.5)*k+30*sc},{x0:g.x-ISL.rx*.55*k-px*.6,x1:g.x+ISL.rx*.55*k+px*.6,y0:-99,y1:g.y+(ISL.deep+8)*k+34*sc}); }
  if(hasDecor("pd_throne")){ const g=throneGeo(L); B.push({x0:g.x-46*g.s-px,x1:9999,y0:g.y-46*g.s,y1:g.y+20*g.s+30*sc}); }
  if(hasDecor("pd_lily")) lilySpots(L).forEach(p=>B.push({e:1,x:p.x,y:p.y,rx:24*p.sc+px*.8,ry:13*p.sc+12*sc}));
  return B; }
function inBlock(B,x,y){ return B.some(b=>b.e?((x-b.x)/b.rx)**2+((y-b.y)/b.ry)**2<1:x>b.x0&&x<b.x1&&y>b.y0&&y<b.y1); }

/* ---------- Swimming ---------- */
/* A Pond runs ducks around one SVG. It stops by itself when the SVG leaves the page. */
function makePond(svg,L,opt={}){
  const {x0,y0,x1,y1}=L, scale=opt.scale||.62, roster=pondRoster(), max=Math.min(roster.length,opt.max||12);
  const area={a:x0+38*scale,b:x1-38*scale,c:y0+52*scale,d:y1-18*scale}, B=pondBlocks(L,scale);
  const rnd=()=>({x:lerp(area.a,area.b,Math.random()),y:lerp(area.c,area.d,Math.random())});
  /* A free spot of water, away from the dock, fountain, duck house and lily pads. */
  const pick=()=>{ for(let i=0;i<60;i++){ const p=rnd(); if(!inBlock(B,p.x,p.y)) return p; } return rnd(); };
  const clear=(a,b)=>{ const n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/6); for(let i=1;i<=n;i++) if(inBlock(B,lerp(a.x,b.x,i/n),lerp(a.y,b.y,i/n))) return false; return true; };
  /* Where to swim next: a free spot it can reach in a straight line without bumping into anything. */
  const next=d=>{ for(let i=0;i<30;i++){ const p=pick(); if(clear(d,p)) return p; } return {x:d.x,y:d.y}; };
  const back=svg.querySelector(".pback"), layer=svg.querySelector(".pducks"), top=svg.querySelector(".ptop");
  const props=(L.props||[]).map(pr=>{ const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("class","pprop"); g.innerHTML=pr.html; layer.appendChild(g); return {y:pr.y,el:g,k:pr.k}; });
  /* Who swims first: your newest ducks, then the rest in a shuffled line that takes turns. */
  const rest=roster.slice(); for(let i=rest.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [rest[i],rest[j]]=[rest[j],rest[i]]; }
  const newest=roster.slice(-4).reverse(), line=newest.concat(rest.filter(e=>!newest.includes(e)));
  if(hasDecor("pd_throne")) line.sort((a,b)=>(b.key==="you")-(a.key==="you")); /* your own duck comes along, to try the throne */
  const P={roster,swim:[],queue:line.slice(max),stopped:false,svg};
  function sizeAt(y){ return scale*(.84+.28*(Math.max(area.c,Math.min(area.d,y))-area.c)/Math.max(1,area.d-area.c)); }
  function add(e,rise){ const p=pick(), k=document.createElementNS("http://www.w3.org/2000/svg","g");
    k.setAttribute("class","pduck"); k.dataset.k=e.key;
    if(opt.tap){ k.setAttribute("tabindex","0"); k.setAttribute("role","button"); k.setAttribute("aria-label",e.name); }
    k.innerHTML=`<g class="pflip"><circle cx="0" cy="-8" r="36" fill="transparent"/><ellipse class="pshade" cx="-2" cy="14" rx="34" ry="6" fill="#173a5e" opacity=".14"/><g clip-path="url(#pclip)"><g class="pdive${rise?" down":""}"><g class="bob" style="animation-delay:-${(Math.random()*2.6).toFixed(2)}s"${e.opacity?` opacity="${e.opacity}"`:""}>${e.art()}</g></g></g><path class="pripple" d="M-30 14 q8 -4 16 0 t16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/></g>`;
    layer.appendChild(k);
    const d={e,el:k,x:p.x,y:p.y,v:(12+Math.random()*12)*(L.small?.7:1),face:Math.random()<.5?-1:1,wait:Math.random()*2};
    d.t=next(d); P.swim.push(d); place(d); if(rise) requestAnimationFrame(()=>requestAnimationFrame(()=>{ const dv=k.querySelector(".pdive"); if(dv) dv.classList.remove("down"); })); return d; }
  function place(d,lift=0){ const s=d.ps||sizeAt(d.y); d.el.setAttribute("transform",`translate(${d.x.toFixed(1)} ${(d.y-lift).toFixed(1)})`); d.el.firstChild.setAttribute("transform",`scale(${(d.face*s).toFixed(3)} ${s.toFixed(3)})${d.rot?` rotate(${d.rot.toFixed(1)})`:""}`);
    /* Words on a t-shirt turn back around when the duck faces left. */
    if(d.shown!==d.face){ d.shown=d.face; d.el.querySelectorAll(".teeprint").forEach(t=>t.setAttribute("transform",`scale(${d.face} 1)`)); } }
  /* Ducks lower on the screen are drawn in front. Only touch the page when the order really changed: moving a duck
     restarts its animations, and on iPhones that made tapped ducks blink in and out. */
  function sortAll(){ const want=P.swim.map(d=>({y:d.sy!=null?d.sy:d.y,el:d.el})).concat(props).sort((a,b)=>a.y-b.y).map(o=>o.el), kids=layer.children;
    if(kids.length===want.length&&want.every((el,i)=>kids[i]===el)) return;
    want.forEach((el,i)=>{ if(layer.children[i]!==el) layer.insertBefore(el,layer.children[i]||null); }); }
  line.slice(0,max).forEach(e=>add(e,false)); sortAll(); flush();
  /* Now and then a duck swims to the dock, hops up, sits a moment and hops back in. */
  const dock=hasDecor("pd_dock")?dockGeo(L):null;
  function jump(d,tx,ty,then,o={}){ d.mode="jump"; d.j={fx:d.x,fy:d.y,tx,ty,t:0,then,...o}; if(tx!==d.x) d.face=tx>d.x?1:-1; }
  function hopUp(){ const t0={x:lerp(dock.sx+dock.len*.4,dock.ex-14*dock.s,Math.random()),y:dock.front+10*dock.s+16*scale+2};
    const can=P.swim.filter(d=>!d.held&&!d.mode).sort((a,b)=>Math.hypot(a.x-t0.x,a.y-t0.y)-Math.hypot(b.x-t0.x,b.y-t0.y));
    for(const d of can){ const t=t0;
      if(inBlock(B,t.x,t.y)||!clear(d,t)) continue; d.mode="go"; d.wait=0; d.t=t; d.sy=null; return; } }
  function onArrive(d){ if(d.mode==="go"&&d.via){ d.t=d.via; d.via=null; return true; }
    if(d.mode==="go"&&d.seat){ const s=d.seat, q=s.at(); if(s.path){ d.mode="path"; d.path=s.path.slice(); d.from=sizeAt(d.y); return true; } /* the Battle Cove: swim up the channel */
      d.el.classList.add("ondock"); d.sy=s.air;
      jump(d,q.x,q.y,()=>settle(d,s),{high:s.high,to:s}); return true; }
    if(d.mode==="go"){ d.el.classList.add("ondock"); d.sy=dock.front+.5;
      jump(d,d.x,dock.y+dock.d*.66,()=>{ d.mode="sit"; d.sit=3+Math.random()*3; }); return true; }
    return false; }
  /* Seats on the floating island and the throne. A duck swims to the "off" spot, hops up, stays a while and hops back in.
     x,y,r say where it sits right now (the island bobs and the hammock swings), lay is its place in the drawing order. */
  const seats=[]; let clock=Math.random()*6, push=0;
  const bobY=()=>L.small||reduce?0:Math.sin(clock*1.1)*3.2, swing=()=>reduce?0:Math.sin(clock*1.7)*(3+push*11);
  if(hasDecor("pd_island")){ const g=islandGeo(L), k=g.s, y=g.y+ISL.ry*k, px=34*scale;
    const off=[{x:g.x+ISL.rx*k+px,y:g.y+ISL.deep*.75*k+20*scale},{x:g.x,y:g.y+(ISL.deep+14)*k+36*scale},{x:g.x-ISL.rx*k-px,y:g.y+ISL.deep*.75*k+20*scale}];
    seats.push({id:"hammock",off,size:.6*k,lay:y+.1,air:y+.3,face:1,stay:[11,8],rest:3,high:26*k,at(){ const a=(swing()*Math.PI)/180, h=12; return {x:g.x-2*k-Math.sin(a)*h*k,y:g.y+bobY()+(-36+Math.cos(a)*h)*k,r:-10+swing()}; }},
     {id:"grass",off,size:.56*k,lay:y+.3,air:y+.3,face:-1,stay:[7,5],rest:9,high:26*k,at:()=>({x:g.x+50*k,y:g.y+bobY()+2*k,r:0})}); }
  if(hasDecor("pd_throne")){ const g=throneGeo(L), k=g.s;
    seats.push({id:"throne",off:[{x:g.x-46*k-34*scale-3,y:g.y+4*k},{x:g.x-46*k-34*scale-3,y:g.y+30*k},{x:g.x-30*k,y:g.y+20*k+30*scale+3}],size:.62*k,lay:g.y+.1,air:g.y+.3,face:-1,stay:[8,6],rest:3,high:24*k,at:()=>({x:g.x,y:g.y-41*k,r:0})}); }
  const isl=props.filter(p=>p.k==="isl").map(p=>p.el), hams=isl.flatMap(e=>[...e.querySelectorAll(".pham")]), zz=isl.map(e=>e.querySelector(".pzz")).find(Boolean);
  const moveIsland=()=>{ const y=bobY().toFixed(2), a=swing().toFixed(2); isl.forEach(e=>e.setAttribute("transform",`translate(0 ${y})`)); hams.forEach(e=>e.setAttribute("transform",`rotate(${a} 0 -36)`)); };
  const inSeat=(d,s)=>{ const q=s.at(); d.x=q.x; d.y=q.y; d.rot=q.r; d.ps=s.size; d.face=s.face; place(d); };
  function settle(d,s){ d.mode="seat"; d.sy=s.lay; d.sit=s.stay[0]+Math.random()*s.stay[1]; inSeat(d,s); if(s.id==="hammock"&&zz) zz.removeAttribute("display"); }
  function leaveSeat(d){ const s=d.seat; if(s.path){ d.mode="path"; d.out=true; d.rot=0; d.path=s.path.slice(0,-1).reverse(); return; } const to=s.off.find(o=>!inBlock(B,o.x,o.y))||s.off[0]; d.sy=s.air; d.rot=0; if(s.id==="hammock"&&zz) zz.setAttribute("display","none");
    jump(d,to.x,to.y,()=>{ d.el.classList.remove("ondock"); d.sy=null; d.ps=0; d.seat=null; s.who=null; s.wait=s.rest+Math.random()*4; d.t=next(d); place(d); },{high:s.high,from:s.size}); }
  /* Keep at least one duck swimming (unless you only have one). */
  const roomUp=()=>P.swim.length===1?!P.swim[0].seat:P.swim.filter(d=>!d.seat).length>1;
  /* Somebody nearby who can swim straight to the hop-up spot, or else somebody who can get there with one turn. */
  function callUp(s){ const can=P.swim.filter(d=>!d.held&&!d.mode&&!d.seat&&(!s.only||s.only(d.e))); if(!can.length||!roomUp()) return false;
    const any=a=>a[Math.floor(Math.random()*a.length)], send=(d,t,via)=>{ d.seat=s; s.who=d; d.mode="go"; d.wait=0; d.t={x:t.x,y:t.y}; d.via=via||null; return true; };
    const spots=s.off.filter(o=>!inBlock(B,o.x,o.y)&&o.x>=area.a-6&&o.x<=area.b+6&&o.y<=area.d);
    for(const o of spots){ const d=any(can.filter(c=>clear(c,o)).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y)).slice(0,4)); if(d) return send(d,o); }
    for(let i=0;i<12;i++){ const o=any(spots), m=o&&pick(); if(!m||!clear(m,o)) continue; const d=any(can.filter(c=>clear(c,m))); if(d) return send(d,m,o); }
    return false; }
  /* When you open the pond, somebody is already up there: your own duck gets the throne. */
  seats.slice().reverse().forEach(s=>{ s.wait=s.rest+Math.random()*3; if(s.id==="grass"||!roomUp()) return;
    const free=P.swim.filter(d=>!d.seat), d=(s.id==="throne"&&free.find(x=>x.e.key==="you"))||free.find(x=>x.e.key!=="you")||free[0]; if(!d) return;
    d.seat=s; s.who=d; d.wait=0; d.el.classList.add("ondock"); settle(d,s); });
  /* The Battle Cove, only in the big pond and only once you have a battle duck. */
  const nBattle=roster.filter(e=>e.battle).length, battle=opt.tap&&nBattle&&L.cove?pondBattle({L,svg,layer,props,area,scale,seats,P,callUp,settle}):null; P.battle=battle;
  if(isl.length) moveIsland(); sortAll(); flush();
  let last=performance.now(), sortT=0, swapT=opt.swap||6.5, hopT=dock?4+Math.random()*4:0;
  function step(now){ if(P.stopped) return; if(!svg.isConnected||(opt.alive&&!opt.alive())){ P.stopped=true; return; }
    const dt=Math.min(.05,(now-last)/1000); last=now;
    if(!document.hidden&&!reduce){
      clock+=dt; push=Math.max(0,push-dt*.45); if(isl.length) moveIsland();
      if(battle) battle.tick(dt,clock);
      seats.forEach(s=>{ if(!s.who&&!s.path&&(s.wait-=dt)<=0) s.wait=callUp(s)?0:1.2; });
      for(const d of P.swim){
        if(d.mode==="jump"){ const j=d.j; j.t=Math.min(1,j.t+dt/(j.high?.95:.55));
          if(j.to){ const q=j.to.at(); j.tx=q.x; j.ty=q.y; d.rot=q.r*j.t; d.ps=lerp(sizeAt(j.fy),j.to.size,j.t); } else if(j.from) d.ps=lerp(j.from,sizeAt(j.ty),j.t);
          d.x=lerp(j.fx,j.tx,j.t); d.y=lerp(j.fy,j.ty,j.t); place(d,(j.high||28*scale)*4*j.t*(1-j.t)); if(j.t>=1){ d.mode=null; j.then&&j.then(); } continue; }
        if(d.hop!=null&&!d.el.classList.contains("ondock")){ d.hop=Math.min(1,d.hop+dt/.45); place(d,22*sizeAt(d.y)*Math.sin(Math.PI*d.hop)); if(d.hop>=1) d.hop=null; }
        /* Up or down the channel to the Battle Cove. Fighters look a little bigger there, so you can see the battle. */
        if(d.mode==="path"){ const s=d.seat, t=d.path[0], dx=t.x-d.x, dy=t.y-d.y, dist=Math.hypot(dx,dy), m=Math.min(dist,(d.out?46:58)*dt); if(dist>.01){ d.x+=dx/dist*m; d.y+=dy/dist*m; } if(Math.abs(dx)>4) d.face=dx>0?1:-1;
          const a=s.path[0].y, b=s.path[s.path.length-1].y; d.ps=lerp(sizeAt(a),s.size,Math.max(0,Math.min(1,(a-d.y)/(a-b)))); place(d);
          if(dist-m<1.5){ d.path.shift(); if(!d.path.length){ if(d.out){ d.out=false; d.mode=null; d.ps=0; d.seat=null; d.sy=null; s.who=null; d.t=next(d); } else settle(d,s); } } continue; }
        if(d.mode==="seat"){ inSeat(d,d.seat); if((!d.held||d.seat.path)&&(d.sit-=dt)<=0) leaveSeat(d); continue; }
        if(d.mode==="sit"){ if(d.held) continue; d.sit-=dt; if(d.sit<=0) jump(d,d.x,dock.front+10*dock.s+16*scale+2,()=>{ d.el.classList.remove("ondock"); d.sy=null; d.mode=null; d.t=next(d); try{ pop(); }catch(e){} }); continue; }
        if(d.held) continue;
        if(d.wait>0){ d.wait-=dt; continue; }
        const dx=d.t.x-d.x, dy=d.t.y-d.y, dist=Math.hypot(dx,dy);
        if(dist<3){ if(onArrive(d)) continue; d.t=next(d); d.wait=Math.random()<.4?1+Math.random()*2.5:0; continue; }
        const m=Math.min(dist,d.v*(d.mode==="go"?1.8:1)*dt), nx=d.x+dx/dist*m, ny=d.y+dy/dist*m;
        if(d.mode!=="go"&&inBlock(B,nx,ny)&&!inBlock(B,d.x,d.y)){ d.t=next(d); continue; }
        d.x=nx; d.y=ny; if(Math.abs(dx)>2) d.face=dx>0?1:-1; place(d); }
      sortT-=dt; if(sortT<=0){ sortT=.3; sortAll(); }
      if(dock){ hopT-=dt; if(hopT<=0){ hopT=10+Math.random()*8; if(!P.swim.some(d=>d.mode&&!d.seat)) hopUp(); } }
      if(P.queue.length){ swapT-=dt; if(swapT<=0){ swapT=opt.swap||6.5; swap(); } } }
    requestAnimationFrame(step); }
  /* One duck dives under, the next one in line pops up somewhere else. */
  function swap(){ let can=P.swim.filter(d=>!d.held&&!d.mode&&d.e.key!=="you"), at=0; if(!can.length) return;
    /* Keep up to four battle ducks swimming, so the Battle Cove always has somebody to call. A battle duck only swaps with another one. */
    if(nBattle){ const next=P.queue.findIndex(e=>e.battle), now=P.swim.filter(d=>d.e.battle).length;
      if(now<Math.min(4,nBattle)&&next>=0){ at=next; can=can.filter(d=>!d.e.battle); }
      else if(next>=0&&can.some(d=>d.e.battle)&&Math.random()<.4){ at=next; can=can.filter(d=>d.e.battle); }
      else { can=can.filter(d=>!d.e.battle); at=Math.max(0,P.queue.findIndex(e=>!e.battle)); if(P.queue[at].battle) return; }
      if(!can.length) return; }
    const d=can[Math.floor(Math.random()*can.length)], dv=d.el.querySelector(".pdive"); d.held=true; if(dv) dv.classList.add("down");
    setTimeout(()=>{ if(P.stopped) return; d.el.remove(); P.swim.splice(P.swim.indexOf(d),1); P.queue.push(d.e); add(P.queue.splice(at,1)[0],true); sortAll(); flush(); },650); }
  requestAnimationFrame(step);
  if(opt.tap) svg.addEventListener("click",ev=>{ const k=ev.target.closest(".pduck"); if(k) tapDuck(P,k,top); });
  if(opt.tap) svg.addEventListener("keydown",ev=>{ if((ev.key==="Enter"||ev.key===" ")&&ev.target.closest(".pduck")){ ev.preventDefault(); tapDuck(P,ev.target.closest(".pduck"),top); } });
  P.blocks=B; P.seats=seats; P.rock=()=>{ push=1; }; P.hopNow=()=>{ if(dock) hopUp(); }; return P; }

/* Tap a duck: it quacks, hops and shows its name. */
function tapDuck(P,k,top){ const d=P.swim.find(x=>x.el===k); if(!d) return;
  pondQuack(d.e); d.held=true; d.wait=0; clearTimeout(d.ht); d.ht=setTimeout(()=>{ d.held=false; },1400);
  /* The hop is done by the swim loop (see step), not a CSS animation, so it plays once and can never get stuck. */
  if(!d.mode) d.hop=0; else if(d.mode==="seat"&&d.seat.id==="hammock") P.rock(); /* tap a duck in the hammock and it swings */
  top.querySelectorAll(`[data-for="${d.e.key}"]`).forEach(n=>n.remove());
  const s=parseFloat(k.firstChild.getAttribute("transform").split(" ")[1])||.6, y=d.y-64*s, x=Math.max(70,Math.min(P.svg.viewBox.baseVal.width-70,d.x));
  const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("class","pname"); g.dataset.for=d.e.key; g.setAttribute("pointer-events","none");
  const tierTxt=d.e.tier==="You"?"That's you!":d.e.sub||d.e.tier;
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
  /* With a battle duck you see a bit more: the same pond, plus the Battle Cove (E tall) behind it. */
  const cove=typeof battleGot==="function"&&battleGot().length>0, port=h>=w, E=!cove?0:port?128:108, base=port?400:460, all=port?440:425+E;
  const W=port?(cove?all:base):Math.round((cove?all:base)*w/h), H=port?Math.round(W*h/w)-E:(cove?all-E:base), L=pondLayout(W,H,false);
  if(cove){ L.h0=port?Math.round(base*h/w):base; L.cove=coveGeo(L,E); }
  svg.setAttribute("viewBox",`0 ${-E} ${W} ${H+E}`); svg.setAttribute("preserveAspectRatio","xMidYMid slice");
  svg.innerHTML=pondFrame(); svg.querySelector(".pback").innerHTML=pondBack(L,(L.props=[]));
  const wArea=(L.x1-L.x0)*(L.y1-L.y0), max=Math.max(8,Math.min(port?12:14,Math.round(wArea/15000)));
  pondNow=makePond(svg,L,{tap:true,max,scale:port?.62:.66,alive:()=>!!$("pondScr")});
  const n=pondNow.roster.length, sw=Math.min(n,max);
  $("pondCount").innerHTML=`<span><b>${n} duck${n===1?"":"s"}</b> live here</span>${n>sw?`<small>${sw} swim at a time. They take turns!</small>`:`<small>Tap a duck to hear it quack.</small>`}`;
  flush(); }
let pmT;
function pondSay(t){ const m=$("pondMsg"); if(!m) return; m.textContent=t; m.classList.add("on"); clearTimeout(pmT); pmT=setTimeout(()=>m.classList.remove("on"),Math.max(2200,1400+t.length*45)); }
function decorArt(i){ const L=pondLayout(160,110,true); L.x0=8; L.x1=152; L.y0=24; L.y1=104; L.solo=true;
  const keep=S.own; S.own=[i.id]; const back=pondBack(L); S.own=keep; return back; }
function pondPanel(msg){ const p=$("pondPanel"); if(!p) return;
  p.innerHTML=`<div class="pdhead"><b>Decorate your pond</b><button class="x" type="button" id="pdX" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3 L13 13 M13 3 L3 13" stroke="#173A5E" stroke-width="3" stroke-linecap="round"/></svg></button></div>
   <p class="pdpts">${PP}<b>${S.pts}</b> Pond Points <small>Earn more in mini games.</small></p>${msg?`<p class="shopmsg">${msg}</p>`:""}
   <div class="pdgrid">${DECOR.filter(i=>shopLive(i)||hasDecor(i.id)).map(i=>{ const got=hasDecor(i.id), ok=S.pts>=i.cost;
     return `<div class="sitem${got?" got":""}">${shopNew(i)?`<span class="snew">New!</span>`:""}<svg viewBox="0 0 160 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${decorArt(i)}</svg><b>${i.name}</b><button type="button" class="sbuy" data-decor="${i.id}"${got||!ok?" disabled":""}>${got?"In your pond":`${PP}${i.cost} ${ok?"Buy":"Need more"}`}</button></div>`; }).join("")}</div>
   <button type="button" class="go ghost small" id="pdGames">Play mini games</button>`;
  p.hidden=false; flush();
  $("pdX").addEventListener("click",()=>{ p.hidden=true; $("pondDeco").focus({preventScroll:true}); });
  $("pdGames").addEventListener("click",()=>{ closePond(); openGames(); });
  p.querySelectorAll("[data-decor]").forEach(b=>b.addEventListener("click",()=>buyDecor(b.dataset.decor)));
  if(!msg) $("pdX").focus({preventScroll:true}); }
function buyDecor(id){ const i=DECOR.find(x=>x.id===id); if(!i||hasDecor(id)||!shopLive(i)) return;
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
  svg.querySelector(".pback").innerHTML=pondBack(L,(L.props=[]));
  if(homePond) homePond.stopped=true;
  homePond=makePond(svg,L,{max:6,scale:.4,swap:5,alive:()=>S.screen==="home"&&!$("pondScr")}); flush(); }
/* Watch the home screen like the Add to Home Screen card does, so the pond comes back every time home is drawn. */
try{ new MutationObserver(()=>{ try{ if(S.screen==="home") pondCard(); }catch(e){} }).observe($("scrHome"),{childList:true}); pondCard(); }catch(e){}
