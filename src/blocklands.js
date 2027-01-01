/* ---------- Blocklands: a secret mini game (Jan 1) ----------
   Something at Quackers Academy is square. Find it and the whole school turns into blocks, and you fall in.
   Inside, it's a race: look around, walk around and tap the block ducks before the clock runs out. Level 10 is the Block Duck.

   Two ways in (Tanner and Mitchell are picking one). Turn either one off here:
     block = the odd block: a square block in the Playground. Tap it 3 times.
     duck  = the pixel duck: a blocky duck hiding in the Lunchroom. Catch it, and it leaves a block door behind. */
const BL_WAYS={block:true,duck:true};
const BLOCKS_ID="blocks", BL3D="blocklands/three.min.js"; /* the 3D engine (three.js). It only loads when someone is on the way in, and it comes from our own site. */

/* The levels. ducks = how many to catch, time = seconds, rooms = where they hide (leave it out for the whole school), from = where you start,
   walk = how many waddle around, hop = how many jump to a new spot when they get bored, sky = 0 day, 1 late afternoon, 2 sunset.
   Guesses for Mitchell to check: all of these numbers. */
const BL_LEVELS=[
 {ducks:4,time:60,rooms:["Playground"],from:"yard"},
 {ducks:5,time:60,rooms:["Front Hall","Classroom"],from:"hall"},
 {ducks:6,time:70,rooms:["Front Hall","Library","Lunchroom"],from:"hall"},
 {ducks:6,time:70,rooms:["Front Hall","Classroom","Playground"],from:"hall",walk:3},
 {ducks:7,time:75,rooms:["Library","Front Hall","Lunchroom","Classroom"],from:"hall",walk:3},
 {ducks:7,time:75,from:"yard",walk:4},
 {ducks:8,time:80,from:"hall",walk:4,hop:1,sky:1},
 {ducks:8,time:75,from:"yard",walk:5,hop:2,sky:1},
 {ducks:9,time:80,from:"hall",walk:6,hop:3,sky:1},
 {ducks:6,time:90,from:"yard",walk:4,hop:1,sky:2,boss:true}];
const BL_BOSSAT=3;   /* level 10: the Block Duck shows up after this many ducks */
const blLevel=L=>BL_LEVELS[L-1]||BL_LEVELS[9], blGoal=L=>blLevel(L).ducks+(blLevel(L).boss?1:0);
const blF=()=>S.flags.blocks&&typeof S.flags.blocks==="object"?S.flags.blocks:(S.flags.blocks={});
const blocksOpen=()=>!!(S.flags.blocks&&(S.flags.blocks.in||S.flags.blocks.pix))||starWon(MG_BY[BLOCKS_ID]);

/* ---------- The art ---------- */
const toyBlockDuck=()=>`<g transform="translate(-2 11)">${isoBoxes(BLOCKDUCK,62)}</g>`;
const yellowBlockDuck=()=>`<g transform="translate(-2 6)">${isoBoxes(blockDuck(),66)}</g>`;
/* The Pixel Duck: one letter is one square, like the 8-bit Goose. */
const PIXDUCK=["....KKKK....","...KYYYYK...","...KYYEYKKK.","...KYYYYOOOK","K..KYYYYKKK.","KKKYYYYYK...","KYYYDDDYYK..","KYYDDDDYYK..",".KYYYYYYK...","..KKKKKK...."];
const PIXCOL={K:"#173A5E",Y:"#FFCB2F",D:"#F0A500",O:"#FF8A3D",E:"#173A5E"};
const pixDuck=(px=6)=>pixelArt(PIXDUCK,PIXCOL,px);
/* The odd block. h = how many times it has been tapped: it cracks open a bit more each time. */
function oddBlock(h){ const q=(pts,c)=>`<path d="M${pts} Z" fill="${c}"/>`, dots=[];
  /* three faces of a cube, each 4 by 4 little squares */
  const pal=["#8a6be0","#9a7cf0","#7a5bd0","#a98dff"], r=seeded(7);
  const face=(o,a,b,dim)=>{ for(let i=0;i<4;i++) for(let j=0;j<4;j++){ const p=(u,v)=>`${(o[0]+a[0]*u+b[0]*v).toFixed(1)} ${(o[1]+a[1]*u+b[1]*v).toFixed(1)}`, lit=h>0&&r()<h*.2;
    dots.push(q([p(i,j),p(i+1.05,j),p(i+1.05,j+1.05),p(i,j+1.05)].join(" L"),lit?(dim<1?"#3fc4e0":"#9ff3ff"):bdDarker(pal[Math.floor(r()*4)],dim))); } };
  face([0,-15],[4.33,2.5],[-4.33,2.5],1); face([-17.3,-5],[4.33,2.5],[0,5],.82); face([0,5],[4.33,-2.5],[0,5],.66);
  return `<g shape-rendering="crispEdges">${dots.join("")}</g><path d="M0 -15 L17.3 -5 V15 L0 25 L-17.3 15 V-5 Z M-17.3 -5 L0 5 L17.3 -5 M0 5 V25" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linejoin="miter"/>`; }
/* The doorway the Pixel Duck leaves behind: a frame of blocks around a piece of block sky. */
function blockDoor(){ const c=["#8a6be0","#9a7cf0","#7a5bd0"], r=seeded(11), b=(x,y)=>`<rect x="${x}" y="${y}" width="8.3" height="8.3" fill="${c[Math.floor(r()*3)]}"/>`; let f="";
  for(let i=0;i<5;i++) f+=b(-20+i*8,-42); for(let i=0;i<5;i++) f+=b(-20,-34+i*8)+b(12,-34+i*8);
  return `<g shape-rendering="crispEdges"><rect x="-12" y="-34" width="24" height="40" fill="#9fd6ff"/><rect x="-12" y="-10" width="24" height="16" fill="#78c94f"/><rect x="-8" y="-28" width="12" height="4" fill="#fff"/><rect x="0" y="-18" width="8" height="8" fill="#e2574c"/>${f}<rect x="-20" y="-42" width="40" height="48" fill="none" stroke="${INK}" stroke-width="1.6"/></g>`; }

/* ---------- The two ways in, drawn into the Academy (school.js) ---------- */
let blTaps=0;
const blOddBlock=(x,y,s)=>!BL_WAYS.block||THUMB?"":act("blodd",blF().in?"A square block. It leads to Blocklands.":"A very square block",`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="16" rx="20" ry="8" fill="#173a5e" opacity=".18"/><g class="blodd t${blTaps}">${oddBlock(blF().in?3:blTaps)}</g><circle cy="4" r="26" fill="transparent"/></g>`);
const blPixel=(x,y,s)=>!BL_WAYS.duck||THUMB?"":blF().pix?act("bldoor","A door made of blocks",`<g transform="translate(${x} ${y}) scale(${s})"><g class="bldoor">${blockDoor()}</g></g>`)
  :act("blpix","Something blocky",`<g transform="translate(${x} ${y-9}) scale(${s})"><g class="blpix">${pixDuck(3)}</g><circle r="26" fill="transparent"/></g>`);
/* What a tap on them does. */
const blTap={
 blodd(a){ blLoad().catch(()=>{}); /* start fetching the 3D engine on the first tap, so the fall is quick */
  if(blF().in){ openBlocks(a); return; }
  blTaps++; tone(220+blTaps*90,300+blTaps*120,.09,"square",.07);
  if(blTaps>=3){ blTaps=0; openBlocks(a); return; }
  toast(blTaps===1?"Huh. That block is very... square.":"Crackle! It's shaking. One more tap?",2200); rerender(); },
 blpix(a){ blLoad().catch(()=>{}); const b=a.getBoundingClientRect(); burst(stage,b.left+b.width/2,b.top+b.height/2); blF().pix=1; save(); quack();
  toast("You found the Pixel Duck! Hey, it left a door behind...",3200); rerender(); renderHud(false); },
 bldoor(a){ openBlocks(a); }};

/* ---------- Getting the 3D engine, then the world ---------- */
const BL={w:null,wait:null,busy:false};
function blLoad(){ if(window.THREE) return Promise.resolve(); if(BL.wait) return BL.wait;
  return BL.wait=new Promise((ok,no)=>{ const s=document.createElement("script"), bad=()=>{ clearTimeout(t); s.remove(); BL.wait=null; no(new Error("load")); }, t=setTimeout(bad,20000);
    s.src=BL3D; s.onload=()=>{ clearTimeout(t); if(window.THREE) ok(); else bad(); }; s.onerror=bad; document.head.appendChild(s); }); }
/* Makes the 3D world. Throws "3d" when this phone or computer can't draw it. */
function blMake(){ if(BL.w) return BL.w;
  const c=document.createElement("canvas"); c.className="blcanvas"; c.setAttribute("aria-label","A block school to walk around");
  try{ BL.w=blockWorld(window.THREE,c); }catch(e){ throw new Error("3d"); }
  BL.c=c; blWireCanvas(c);
  c.addEventListener("webglcontextlost",e=>{ e.preventDefault(); if(BL.w&&BL.c===c) blSorry("The blocks fell asleep! Tap the way in to wake them up."); });
  return BL.w; }
function blDrop(){ const w=BL.w; if(!w) return; BL.w=null; if(BL.c) BL.c.remove(); BL.c=null; cancelAnimationFrame(BL.raf); try{ w.dispose(); }catch(e){} }
/* Something went wrong: back to the school with a friendly note. */
function blSorry(msg){ BL.busy=false; const m=$("blMosaic"); if(m) m.remove(); if(S.screen==="egg") leaveEgg(); blDrop(); if(S.screen==="world"){ $("intro").classList.add("off"); toast(msg,3600); } else if(S.screen==="home"&&typeof homeToast==="function"&&$("hGames")) homeToast($("hGames"),msg); }
const BL_NO3D="This device can't show the block world, sorry! Everything else still works.", BL_NOLOAD="The block world didn't load. Check your internet and try again!";

/* Falling in: the school turns into squares from the spot you tapped, then the squares drop away and you fall out of the sky. */
function openBlocks(from){ if(BL.busy) return; BL.busy=true;
  const first=S.screen==="world"&&!reduce, at=from&&from.getBoundingClientRect?from.getBoundingClientRect():null;
  const turned=first?blMosaic(at?at.left+at.width/2:innerWidth/2,at?at.top+at.height/2:innerHeight/2):Promise.resolve(null);
  Promise.all([blLoad(),turned]).then(([,mosaic])=>{ blMake(); blF().in=1; save();
    blOpen(BLOCKS_ID); const c=$("eCover"); if(!mosaic){ BL.busy=false; return; }
    /* hide the cards until the landing */
    c.hidden=true; const w=BL.w, t0=performance.now(), long=1500; mosaic.drop();
    const fly=now=>{ if(S.screen!=="egg"||BL.w!==w){ BL.busy=false; return; } const f=Math.min(1,(now-t0)/long); w.fall(f); w.draw(.016,reduce);
      if(f<1){ BL.raf=requestAnimationFrame(fly); return; } BL.busy=false; tone(160,90,.16,"square",.08); tone(520,780,.1,"square",.05,.12); setTimeout(()=>{ if(S.screen==="egg"&&R.g&&R.g.id===BLOCKS_ID&&!R.run) c.hidden=false; },450); };
    BL.raf=requestAnimationFrame(fly); })
  .catch(e=>blSorry(e&&e.message==="load"?BL_NOLOAD:BL_NO3D)); }
/* Every road into the game goes through the loader. */
const blOpen=openMini; openMini=function(id){ if(id===BLOCKS_ID&&!BL.w){ openBlocks(null); return; } return blOpen(id); };

const BL_PAL={playground:y=>y<.44?["#8fd3ff","#a9e0ff","#c9ecff"]:y<.58?["#8fd16a","#78c94f","#6fbf4a"]:["#f0d68c","#f3d9a8","#e8c98e"],lunch:y=>y<.5?["#fff3d6","#ffe9b8","#ff9a3d"]:["#ffffff","#7fc4ff","#c9d6e6"]};
function blMosaic(x,y){ return new Promise(done=>{ const c=document.createElement("canvas"), W=innerWidth, H=innerHeight, dpr=Math.min(2,devicePixelRatio||1), s=Math.max(26,Math.min(W,H)/11), g=c.getContext("2d");
  c.id="blMosaic"; c.width=W*dpr; c.height=H*dpr; document.body.appendChild(c); g.scale(dpr,dpr);
  const pal=BL_PAL[S.area]||BL_PAL.playground, cells=[], far=Math.hypot(Math.max(x,W-x),Math.max(y,H-y));
  for(let j=0;j*s<H;j++) for(let i=0;i*s<W;i++){ const cx=(i+.5)*s, cy=(j+.5)*s, p=pal(cy/H); cells.push({x:i*s,y:j*s,c:p[Math.floor(Math.random()*p.length)],at:Math.hypot(cx-x,cy-y)/far*850+Math.random()*120,off:Math.random()*350+(1-cy/H)*250}); }
  [330,415,523,659,784].forEach((f,i)=>tone(f,f,.07,"square",.05,i*.17));
  const t0=performance.now(); let dropT=0, told=false;
  const block=(q,z,dy)=>{ const w=(s+.6)*z, o=(s-w)/2; g.fillStyle=q.c; g.fillRect(q.x+o,q.y+o+dy,w,w); g.fillStyle="rgba(255,255,255,.35)"; g.fillRect(q.x+o,q.y+o+dy,w,w*.12); g.fillStyle="rgba(23,58,94,.16)"; g.fillRect(q.x+o,q.y+o+dy+w*.88,w,w*.12); };
  const tick=now=>{ if(!c.isConnected) return; const t=now-t0; g.clearRect(0,0,W,H);
    if(!dropT) for(const q of cells){ const k=Math.min(1,Math.max(0,(t-q.at)/170)); if(k>0) block(q,k<1?k*(1.25-.25*k):1,0); }
    else { let any=false; for(const q of cells){ const u=Math.max(0,now-dropT-q.off)/1000, dy=u*u*2600; if(q.y+dy<H){ any=true; block(q,1,dy); } } if(!any){ c.remove(); return; } }
    if(!told&&t>1150){ told=true; done({drop(){ dropT=performance.now(); }}); }
    requestAnimationFrame(tick); };
  requestAnimationFrame(tick); }); }

/* ---------- Moving, looking and tapping ---------- */
const blK={}, blLive=()=>S.screen==="egg"&&R.run&&R.g&&R.g.id===BLOCKS_ID&&$("eCover").hidden&&!!BL.w;
const blFree=()=>{ for(const k in blK) blK[k]=false; BL.fingers&&BL.fingers.clear(); };
const BLKEYS={ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",ArrowRight:"right",KeyQ:"left",KeyE:"right",KeyA:"sl",KeyD:"sr",Space:"jump",KeyR:"lu",PageUp:"lu",KeyF:"ld",PageDown:"ld"};
document.addEventListener("keydown",e=>{ const a=BLKEYS[e.code]; if(!a||!blLive()||e.metaKey||e.ctrlKey||e.altKey) return; blK[a]=true; e.preventDefault(); });
document.addEventListener("keyup",e=>{ const a=BLKEYS[e.code]; if(a) blK[a]=false; });
addEventListener("blur",blFree);
addEventListener("resize",()=>{ if(BL.w&&S.screen==="egg") blFit(); });
/* One finger on the world: if it moves more than a wiggle it's a look around, if it lifts without moving it's a tap.
   So a drag never catches a duck and a tap never turns the view. Each finger is followed on its own, so you can walk with one thumb and tap with the other. */
const BL_WIGGLE=12;
function blWireCanvas(c){ const F=BL.fingers=new Map(); let looker=null;
  const spot=e=>{ const r=c.getBoundingClientRect(); return [e.clientX-r.left,e.clientY-r.top]; };
  c.addEventListener("pointerdown",e=>{ if(!blLive()||(e.pointerType==="mouse"&&e.button)) return; e.preventDefault(); const [x,y]=spot(e); F.set(e.pointerId,{x0:x,y0:y,x,y,drag:false,d:BL.w.duckAt(x,y)}); try{ c.setPointerCapture(e.pointerId); }catch(_){} });
  c.addEventListener("pointermove",e=>{ const f=F.get(e.pointerId); if(!f) return; const [x,y]=spot(e);
    if(!f.drag){ if(Math.hypot(x-f.x0,y-f.y0)<=BL_WIGGLE) return; f.drag=true; f.x=x; f.y=y; if(looker===null||!F.has(looker)) looker=e.pointerId; return; }
    if(looker===e.pointerId&&blLive()){ const s=e.pointerType==="mouse"?.0042:.0065; BL.w.look((x-f.x)*s,(y-f.y)*s); } f.x=x; f.y=y; });
  const up=e=>{ const f=F.get(e.pointerId); if(!f) return; F.delete(e.pointerId); if(looker===e.pointerId) looker=null;
    if(e.type!=="pointerup"||f.drag||!blLive()) return; const [x,y]=spot(e), d=f.d&&!f.d.got?f.d:BL.w.duckAt(x,y);
    if(d) blCatch(d); else if(BL.w.hamsterAt(x,y)) blSay("The Class Hamster says squeak!"); };
  c.addEventListener("pointerup",up); c.addEventListener("pointercancel",up); c.addEventListener("contextmenu",e=>e.preventDefault()); }
/* The buttons. A thumb can slide from one arrow to the next without lifting. */
function blPad(el){ const held=new Map(), on=(id,b)=>{ const was=held.get(id); if(was===b) return; if(was){ blK[was.dataset.k]=false; was.classList.remove("on"); } if(b){ blK[b.dataset.k]=true; b.classList.add("on"); held.set(id,b); } else held.delete(id); };
  const under=e=>{ const q=document.elementFromPoint(e.clientX,e.clientY); const b=q&&q.closest&&q.closest("[data-k]"); return b&&el.contains(b)?b:null; };
  el.addEventListener("pointerdown",e=>{ const b=e.target.closest("[data-k]"); if(!b) return; e.preventDefault(); try{ el.setPointerCapture(e.pointerId); }catch(_){} on(e.pointerId,b); });
  el.addEventListener("pointermove",e=>{ if(held.has(e.pointerId)){ const b=under(e); if(b) on(e.pointerId,b); } });
  ["pointerup","pointercancel","lostpointercapture"].forEach(n=>el.addEventListener(n,e=>on(e.pointerId,null)));
  el.addEventListener("contextmenu",e=>e.preventDefault());
  /* a keyboard or switch press on a button moves you one little step */
  el.addEventListener("click",e=>{ const b=e.target.closest("[data-k]"); if(!b||e.detail) return; blK[b.dataset.k]=true; setTimeout(()=>{ blK[b.dataset.k]=false; },160); }); }
function blFit(){ const r=field.getBoundingClientRect(); BL.w.size(r.width||innerWidth,r.height||innerHeight); BL.w.draw(0,reduce); }
function blSay(t,big){ const m=BL.msg; if(!m) return; m.textContent=t; m.classList.toggle("big",!!big); m.classList.add("on"); clearTimeout(BL.mt); BL.mt=setTimeout(()=>m.classList.remove("on"),big?2600:1700); }

const BLARR={up:"M7 19 L15 10 L23 19",down:"M7 11 L15 20 L23 11",left:"M19 7 L10 15 L19 23",right:"M11 7 L20 15 L11 23"};
const blBtn=(k,d,label,cls="")=>`<button type="button" class="blk ${cls}" data-k="${k}" aria-label="${label}"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="${BLARR[d]}"/></svg></button>`;
function blUI(){ const u=document.createElement("div"); u.className="mob blui";
  u.innerHTML=`<div class="blguide" hidden><svg viewBox="0 0 30 30" aria-hidden="true"><circle cx="15" cy="15" r="14" fill="#FFCB2F"/><path d="M15 6 L22 17 H17.5 V24 H12.5 V17 H8 Z" fill="#173A5E"/></svg><span><b></b><small></small></span></div>
   <div class="blsay" role="status" aria-live="polite"></div>
   <div class="blpad" role="group" aria-label="Walk">${blBtn("up","up","Walk forward","u")}${blBtn("sl","left","Step left","l")}${blBtn("sr","right","Step right","r")}${blBtn("down","down","Walk back","d")}</div>
   <button type="button" class="blhint">Hint</button>
   <div class="blpad look" role="group" aria-label="Look and jump">${blBtn("lu","up","Look up","u sm")}${blBtn("left","left","Turn left","l sm")}${blBtn("ld","down","Look down","m sm")}${blBtn("right","right","Turn right","r sm")}<button type="button" class="blk bljump" data-k="jump">Jump</button></div>
   <div class="blkeys">Arrow keys walk and turn. Space jumps. Drag to look. Click a duck to catch it.</div>`;
  field.appendChild(u); u.querySelectorAll(".blpad").forEach(blPad); BL.msg=u.querySelector(".blsay"); BL.guide=u.querySelector(".blguide");
  const h=u.querySelector(".blhint"); h.addEventListener("click",()=>{ if(blLive()){ R.hintT=6; blip(); } }); }

/* ---------- The game ---------- */
const blPick=(a,n)=>{ const b=a.slice(); for(let i=b.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [b[i],b[j]]=[b[j],b[i]]; } return b.slice(0,n); };
function blCatch(d){ if(!blLive()||d.got) return;
  if(d.boss&&d.hops<BL_BOSS.length-1){ d.hops++; quack(); tone(300,900,.18,"square",.06); BL.w.moveDuck(d,blBossSpot(d.hops)); blSay(d.hops===1?"It hopped away! Catch it 2 more times.":"Boing! One more time!",true); R.hintT=Math.max(R.hintT,2.5); return; }
  BL.w.caught(d); R.score++; quack(); if(d.boss){ R.boss=2; fanfare(); blSay("You caught the Block Duck!",true); }
  else { const left=blGoal(R.L)-R.score; blSay(d.spot.n?`${d.spot.n}! ${left?`${left} to go`:"That's all of them!"}`:left?`Got one! ${left} to go`:"That's all of them!"); }
  if(BL.w.ducks.every(x=>x.got)&&(!blLevel(R.L).boss||R.boss===2)) R.clear=1.1;
  flush(); }
const blBossSpot=i=>({at:BL_BOSS[i],face:0,room:i===2?"Front Hall":"Playground",h:["At the top of the slide tower!","It hopped into the sand!","It's in the Front Hall!"][i],d:BLOCKDUCK});
function blBossComes(){ R.boss=1; const s=blBossSpot(0); s.face=-Math.PI/2*-1; const d=BL.w.addDuck(s,{boss:true,size:2,hops:0}); d.base=s.at.slice(); tone(200,110,.5,"square",.09); tone(160,90,.5,"sawtooth",.06,.35); blSay("QUAAACK! The Block Duck is on the slide tower!",true); R.hintT=4; }
MINI.push({id:BLOCKS_ID,n:"Blocklands",star:"The Block Duck",secret:true,open:blocksOpen,a:()=>toyBlockDuck(),win:"bob",
 d:"Race around the block school and catch every duck.",
 hint:`Beat level ${LV} of Blocklands`,
 how:"The whole school turned into blocks! Look around, walk around and tap the ducks before time runs out. They hide behind things, on top of things and even inside things.",
 goal:L=>{ const v=blLevel(L); return v.boss?`Catch ${v.ducks} ducks. Then the Block Duck shows up, and it's hoppy!`:`Catch ${v.ducks} ducks in ${v.time} seconds${L===4?". Some of them waddle now!":L===7?". Watch out for a hopper!":""}`; },
 faster:"The clock runs",
 rules:L=>[["-34 -42 74 66",yellowBlockDuck(),"Tap a duck to catch it. You can catch any duck you can see, even far away."],
  ["-20 -20 40 40",`<path d="M-15 0 H15 M-15 0 l6 -6 M-15 0 l6 6 M15 0 l-6 -6 M15 0 l-6 6" fill="none" stroke="#173A5E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,"Drag to look around. Use the arrows to walk and the yellow button to jump."],
  ["-16 -16 32 32",STARI,"Catch every duck for 3 stars. Stuck? Tap Hint and an arrow points to one."]],
 art:()=>"",
 setup(L){ const w=BL.w, v=blLevel(L); if(!w) return; $("scrEgg").classList.add("blocks"); if(!BL.c.isConnected) field.insertBefore(BL.c,field.firstChild);
  blFree(); Object.assign(R,{left:v.time,hintT:0,boss:0,clear:0,hopT:7,low:0}); w.clearDucks(); w.setSky(v.sky||0); w.place(BL_SPAWN[v.from]); w.fall(1);
  const ok=BSPOTS.filter(s=>!v.rooms||v.rooms.includes(s.room)), start=BL_SPAWN[v.from];
  /* spread them out: one from every room first, then any */
  const byRoom=blPick([...new Set(ok.map(s=>s.room))],9).map(r=>blPick(ok.filter(s=>s.room===r),1)[0]), list=byRoom.concat(blPick(ok.filter(s=>!byRoom.includes(s)),99)).slice(0,v.ducks);
  let walk=v.walk|0, hop=v.hop|0; blPick(list,99).forEach(s=>{ const d=w.addDuck(s,{walk:!!s.step&&walk>0}); if(s.step&&walk>0) walk--; else if(hop>0&&!s.swing){ hop--; d.hopper=true; } });
  blUI(); blFit(); flush(); },
 hud(){ const t=Math.max(0,Math.ceil(R.left)); hud(`<svg width="22" height="20" viewBox="-34 -42 74 66" aria-hidden="true">${yellowBlockDuck()}</svg>${R.score}/${blGoal(R.L)}`,BL.w?BL.w.roomHere():""); $("eTime").textContent=`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`; $("eTime").classList.toggle("bllow",R.run&&t<=10); },
 tick(dt){ const w=BL.w; if(!w){ R.over=true; return; } w.watchSpeed(performance.now()-(BL.last||0)); BL.last=performance.now();
  if(R.clear>0){ R.clear-=dt; R.left+=dt; if(R.clear<=0) R.over=true; w.draw(dt,reduce); return; }
  const near=w.step(dt,blK); if(near) blCatch(near);
  const v=blLevel(R.L); if(v.boss&&!R.boss&&R.score>=BL_BOSSAT) blBossComes();
  /* hoppers get bored and pop over to another free spot */
  if(v.hop){ R.hopT-=dt; if(R.hopT<=0){ R.hopT=8+Math.random()*3; const d=w.ducks.find(x=>x.hopper&&!x.got), used=new Set(w.ducks.map(x=>x.spot)), free=BSPOTS.filter(s=>!used.has(s)&&!s.swing); if(d&&free.length){ w.moveDuck(d,blPick(free,1)[0]); tone(500,900,.1,"square",.04); blSay("Boing! A duck hopped somewhere else."); } } }
  if(R.left<=5&&R.left>0&&Math.ceil(R.left)!==R.low){ R.low=Math.ceil(R.left); tone(660,660,.06,"square",.06); }
  /* the arrow: always on for levels 1 and 2, then only after a tap on Hint */
  R.hintT=Math.max(0,R.hintT-dt); const show=R.L<=2||R.hintT>0, g=BL.guide; let best=null, bw=null;
  if(show) for(const d of w.ducks){ if(d.got) continue; const q=w.way(d); if(!best||(d.boss&&!best.boss)||(!best.boss&&q.far<bw.far)){ best=d; bw=q; } }
  g.hidden=!best; if(best){ g.querySelector("path").setAttribute("transform",`rotate(${bw.turn.toFixed(0)} 15 15)`); const b=best.spot.h, s=`${best.spot.room}, ${bw.far<2?"right here":`${Math.round(bw.far)} blocks away`}${bw.up?", up high":""}`, [B,M]=[g.querySelector("b"),g.querySelector("small")]; if(B.textContent!==b) B.textContent=b; if(M.textContent!==s) M.textContent=s; }
  w.draw(dt,reduce); },
 stars(){ const v=blLevel(R.L); if(v.boss) return R.boss!==2?0:R.score>=blGoal(R.L)?3:R.score>=blGoal(R.L)-1?2:1; return starsFor(R.score,blGoal(R.L)); },
 result(s){ const n=R.score-(R.boss===2?1:0), v=blLevel(R.L), c=`You caught ${n} block duck${n===1?"":"s"}`; if(v.boss) return R.boss===2?`${c} and the Block Duck!`:`${c}, but the Block Duck got away. Try again!`; return `${c}.${s<3?` Catch all ${v.ducks} for 3 stars.`:" Every single one!"}`; },
 lose:()=>"Time's up!",
 stop(){ blFree(); $("eTime").classList.remove("bllow"); if(S.screen!=="egg"||(R.g&&R.g.id!==BLOCKS_ID)){ $("scrEgg").classList.remove("blocks"); blDrop(); } },
 reward:"It might just stay square forever."});
MG_BY[BLOCKS_ID]=MINI[MINI.length-1];

/* ---------- The Pixel Duck is a special duck once you've found it (a secret: no empty card gives it away) ---------- */
const pixGot=()=>!!(S.flags.blocks&&S.flags.blocks.pix);
{ const count0=specCount; specCount=function(){ const c=count0(); if(pixGot()){ c[0]++; c[1]++; } return c; }; }
{ const special0=openSpecial; openSpecial=function(){ const r=special0(), cards=$("sheet").querySelector(".cards");
    if(cards&&pixGot()) cards.insertAdjacentHTML("beforeend",`<div class="card"><svg viewBox="-42 -38 84 76" aria-hidden="true"><g class="bob">${pixDuck(6)}</g></svg><span class="tier t-Secret">Secret</span><b>Pixel Duck</b></div>`);
    return r; }; }
