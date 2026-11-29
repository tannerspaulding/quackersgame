/* ---------- Wild Goose Chase: Mitchell's secret mini game ----------
   Get Error Code Duck (the friend-link duck) and a glitchy "broken world" button shows up on the worlds page.
   Tap it to play. You're the 8-bit Goose. Error Code Ducks march on the main computer console:
   tap them before they reach it. Every level gets glitchier. At level 10 the whole game "crashes"
   with a pretend error screen, closes you out, and the 8-bit Goose escapes into your Special ducks.
   Guesses for Mitchell to check: the glitches each level, 3 console hits, goal 12 + level, crash after
   about 18 seconds of level 10. */

/* The 8-bit Goose is drawn from a pixel map: each letter is one square.
   K = outline, W = white, G = gray wing, O = orange, E = eye, . = empty. Change a letter to change the goose! */
const GOOSE_PIX=[
 "..........KKKK....",
 ".........KWWWWK...",
 ".........KWWEWKKK.",
 ".........KWWWWOOOK",
 ".........KWWWWKKK.",
 "..........KWWK....",
 "..........KWWK....",
 "..........KWWK....",
 "..KK......KWWK....",
 ".KWWKKKKKKWWWWK...",
 ".KWWWWWWWWWWWWK...",
 "..KWGGGGGWWWWWK...",
 "..KWWGGGGGWWWWK...",
 "...KWWWWWWWWWK....",
 "....KKKKKKKKK.....",
 ".....KO...KO......",
 ".....OO...OO......"];
const GOOSE_COL={K:"#173A5E",W:"#F4F7FB",G:"#BFCBD9",O:"#FF9F43",E:"#173A5E"};
function pixelArt(rows,col,px){ const w=rows[0].length, h=rows.length, ox=-w*px/2, oy=-h*px/2;
  let out=""; rows.forEach((r,y)=>[...r].forEach((c,x)=>{ if(col[c]) out+=`<rect x="${ox+x*px}" y="${oy+y*px}" width="${px+.3}" height="${px+.3}" fill="${col[c]}"/>`; }));
  return `<g shape-rendering="crispEdges">${out}</g>`; }
const gooseArt=()=>pixelArt(GOOSE_PIX,GOOSE_COL,4);

/* The main computer console. Its face gets more worried as it takes hits, and the 3 lights on the base are its health. */
function consoleArt(hp){
  const I="#173A5E", face=hp>=3?`<rect x="-14" y="-30" width="6" height="6" fill="#7CFFB2"/><rect x="8" y="-30" width="6" height="6" fill="#7CFFB2"/><path d="M-14 -16 H-10 V-12 H10 V-16 H14 V-8 H-14 Z" fill="#7CFFB2"/>`
    :hp===2?`<rect x="-14" y="-30" width="6" height="6" fill="#FFE066"/><rect x="8" y="-30" width="6" height="6" fill="#FFE066"/><rect x="-8" y="-14" width="16" height="5" fill="#FFE066"/>`
    :`<path d="M-16 -32 L-8 -24 M-8 -32 L-16 -24 M8 -32 L16 -24 M16 -32 L8 -24" stroke="#FF6B6B" stroke-width="3"/><path d="M-12 -10 H-8 V-14 H8 V-10 H12 V-6 H-12 Z" fill="#FF6B6B"/>`;
  return `<g shape-rendering="crispEdges">
   <rect x="-44" y="-56" width="88" height="70" fill="#D9DEE6" stroke="${I}" stroke-width="3.4"/>
   <rect x="-36" y="-48" width="72" height="54" fill="#10243F" stroke="${I}" stroke-width="2.6"/>
   <rect x="-36" y="-48" width="72" height="5" fill="#1E3A63"/>${face}
   <rect x="-14" y="14" width="28" height="10" fill="#BFC7D3" stroke="${I}" stroke-width="2.6"/>
   <rect x="-40" y="24" width="80" height="14" fill="#D9DEE6" stroke="${I}" stroke-width="3"/>
   ${[0,1,2].map(i=>`<rect x="${-30+i*12}" y="28" width="8" height="6" fill="${i<hp?"#3FD46B":"#56606E"}" stroke="${I}" stroke-width="1.4"/>`).join("")}
   <rect x="8" y="28" width="24" height="6" fill="#9AA6B5" stroke="${I}" stroke-width="1.4"/></g>`; }

const GOOSE_ID="goose", gooseGoal=L=>12+L;
const gooseOpen=()=>!!S.buddy||starWon(MG_BY[GOOSE_ID]);
const GSPOT={x:50,y:56};   /* where the console sits, in percent of the play field */
const scramble=t=>t.replace(/[a-z]/gi,c=>Math.random()<.35?"#@%&?!01"[Math.floor(Math.random()*8)]:c);

/* Each level adds a new glitch. Level 1 is clean. */
const GLITCHES=[[],["scan"],["scan","hop"],["scan","hop","split"],["scan","hop","split","blink"],
 ["hop","split","blink","tear","hud"],["hop","split","blink","tear","hud","flip"],["split","blink","tear","hud","flip","blocks","lag"],
 ["split","blink","tear","hud","flip","blocks","lag","title"],["scan","hop","split","blink","tear","hud","flip","blocks","lag","title"]];
const glitchGap=(L,el)=>L>=10?Math.max(.7,2.2-el*.09):Math.max(1.3,6.5-(L-2)*.6);

MINI.push({id:GOOSE_ID,n:"Wild Goose Chase",star:"The 8-bit Goose",secret:true,a:()=>gooseArt(),win:"bob",
 d:"Stop the Error Code Ducks before they reach the main console.",
 hint:"Something glitchy is hiding on the worlds page...",
 how:"Error Code Ducks are marching on the main computer! You're the 8-bit Goose. Tap a duck and the goose zaps it before it reaches the console. Careful: the game gets glitchier every level.",
 goal:L=>L>=LV?"Pr0tect the c0ns0le... s0mething feels wr0ng":L>=8?scramble(`Zap ${gooseGoal(L)} Error Code Ducks`):`Zap ${gooseGoal(L)} Error Code Ducks`,
 faster:"The ducks march",
 starRule:`Get 1 star to open the next level. Something strange happens at level ${LV}...`,
 rules:L=>[["-40 -38 80 74",gooseArt(),"Tap an Error Code Duck. The 8-bit Goose flies over and zaps it."],["-48 -60 96 102",consoleArt(3),"Don't let the ducks reach the console. Three hits and it crashes."],["-16 -16 32 32",STARI,`Zap ${gooseGoal(Math.min(L,LV-1))} ducks for 3 stars.`]],
 art(){ const I="#173A5E";
  return `<defs><linearGradient id="gcBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1646"/><stop offset=".55" stop-color="#2B2070"/><stop offset="1" stop-color="#13103A"/></linearGradient></defs>
  <rect x="-10" y="-10" width="420" height="320" fill="url(#gcBg)"/>
  <g stroke="#4FE0FF" stroke-opacity=".22" stroke-width="1.5">${Array.from({length:9},(_,i)=>`<path d="M${200+(i-4)*22} 150 L${200+(i-4)*120} 310"/>`).join("")}${[160,176,198,228,268].map(y=>`<path d="M-10 ${y} H410"/>`).join("")}</g>
  <g fill="none" stroke="#B48CFF" stroke-opacity=".28" stroke-width="3">
   <path d="M20 40 H90 V90 H130"/><path d="M380 30 H320 V70 H280"/><path d="M30 120 H70 V100"/><path d="M370 120 H330 V96"/></g>
  <g fill="#B48CFF" opacity=".5">${[[130,90],[280,70],[70,100],[330,96],[90,40],[320,30]].map(([x,y])=>`<rect x="${x-4}" y="${y-4}" width="8" height="8"/>`).join("")}</g>
  <g opacity=".35">${[[40,200,"#FF6FA6"],[350,220,"#4FE0FF"],[90,270,"#FFE066"],[310,276,"#7CFFB2"],[180,30,"#4FE0FF"],[240,48,"#FF6FA6"]].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="10" height="10" fill="${c}"/>`).join("")}</g>
  <ellipse cx="200" cy="206" rx="70" ry="14" fill="#4FE0FF" opacity=".16"/>
  <rect x="150" y="196" width="100" height="6" fill="${I}" opacity=".4"/>`; },
 setup(L){ Object.assign(R,{left:30,spawn:.8,ducks:[],hp:3,gt:glitchGap(L,0),lag:0,hudG:0,melt:0,clear:0,crashed:false});
  $("scrEgg").classList.add("goosey");
  R.con=document.createElement("div"); R.con.className="mob gcon"; R.con.innerHTML=sv("-48 -60 96 102",consoleArt(3)); field.appendChild(R.con); place2(R.con,GSPOT.x,GSPOT.y);
  R.goose=document.createElement("div"); R.goose.className="mob ggoose"; R.goose.innerHTML=sv("-40 -38 80 74",gooseArt()); field.appendChild(R.goose); R.gx=36; R.gy=66; place2(R.goose,R.gx,R.gy);
  const tz=document.createElement("div"); tz.className="mob gtap"; tz.setAttribute("aria-hidden","true"); field.appendChild(tz);
  tz.addEventListener("pointerdown",e=>{ if(!R.run) return; const r=field.getBoundingClientRect(); let x=(e.clientX-r.left)/r.width*100; if(field.classList.contains("g-flip")) x=100-x; gooseTo(x,(e.clientY-r.top)/r.height*100); });
  flush(); },
 hud(){ const t=`Zapped ${R.score}/${gooseGoal(Math.min(R.L,LV-1))}`;
  hud(`<span class="gleds" aria-label="Console health ${R.hp} of 3">${"■".repeat(Math.max(0,R.hp))}<s>${"■".repeat(3-Math.max(0,R.hp))}</s></span>`,R.hudG>0?scramble(t):t); },
 tick(dt){ const L=R.L, el=30-R.left, fin=L>=LV;
  if(R.hudG>0) R.hudG-=dt;
  /* Level 10's meltdown: everything shakes for a moment, then the game "crashes". */
  if(R.melt>0){ R.melt-=dt; for(const d of R.ducks) if(!d.gone&&Math.random()<.3) place2(d.b,d.x+(Math.random()-.5)*4,d.y+(Math.random()-.5)*4);
    if(R.melt<=0){ R.crashed=true; R.over=true; } return; }
  /* Beat the level: every Error Code Duck left zaps away, then the level ends. */
  if(R.clear>0){ R.clear-=dt; R.left=Math.max(R.left,.01); if(R.clear<=0) R.over=true; return; }
  if(!fin&&(R.score>=gooseGoal(L)||(R.left<=0&&R.hp>0&&starsFor(R.score,gooseGoal(L))>0))){ gooseClear(); return; }
  if(fin&&(el>=18||R.score>=14)){ R.melt=1.8; field.classList.add("g-melt"); glitchSound(); tone(200,60,1.2,"square",.07); return; }
  R.gt-=dt; if(R.gt<=0){ const pool=GLITCHES[L-1]; if(pool.length) doGlitch(pool[Math.floor(Math.random()*pool.length)]); R.gt=glitchGap(L,el)*(0.8+Math.random()*.4); }
  R.spawn-=dt;
  if(R.spawn<=0){ this.spawn(); if(L>=5&&Math.random()<.12+(L-5)*.05) this.spawn(); R.spawn=Math.max(.55,1.5-(L-1)*.09-el*.015)*(0.8+Math.random()*.4); }
  if(R.lag>0){ R.lag-=dt; return; }
  for(const d of R.ducks){ if(d.gone) continue;
    const dx=GSPOT.x-d.x, dy=GSPOT.y-d.y, dist=Math.hypot(dx,dy);
    if(dist<9){ d.gone=true; d.b.remove(); consoleHit(); if(R.hp<=0){ R.over=true; break; } continue; }
    d.x+=dx/dist*d.sp*dt; d.y+=dy/dist*d.sp*dt; place2(d.b,d.x,d.y); }
  R.ducks=R.ducks.filter(d=>!d.gone); },
 spawn(){ const side=Math.floor(Math.random()*3), el=30-R.left;
  const d={x:side===0?-6:side===1?106:12+Math.random()*76,y:side===2?108:22+Math.random()*70,sp:7+(R.L-1)*.9+el*.2};
  d.b=mob("gduck","-46 -48 92 80",errorDuck(),"Error Code Duck, tap to zap it",()=>zapDuck(d));
  d.b.querySelector("svg").style.transform=d.x>GSPOT.x?"scaleX(-1)":""; place2(d.b,d.x,d.y); R.ducks.push(d); },
 stars(){ if(R.crashed) return 3; if(R.hp<=0) return 0; return starsFor(R.score,gooseGoal(R.L)); },
 result(s){ return R.hp<=0?`The Error Code Ducks got to the console. You zapped ${R.score} first. Try again!`:`You zapped ${R.score} Error Code Duck${R.score===1?"":"s"}.${s<3?` Zap ${gooseGoal(R.L)} for 3 stars.`:""}`; },
 stop(){ ["g-scan","g-split","g-tear","g-flip","g-melt","g-blink"].forEach(c=>field.classList.remove(c)); $("scrEgg").classList.remove("goosey","g-off"); clearTimeout(R.titleT); },
 crash:gooseCrash, lose(){ return R.hp<=0?"Console crashed!":""; }});
MG_BY[GOOSE_ID]=MINI[MINI.length-1];

/* The goose flies to wherever you tap. */
function gooseTo(x,y){ x=Math.max(6,Math.min(94,x)); y=Math.max(16,Math.min(92,y));
  R.goose.querySelector("svg").style.transform=x<R.gx?"scaleX(-1)":""; R.gx=x; R.gy=y; place2(R.goose,x,y); }
function zapDuck(d){ if(!R.run||d.gone||R.melt>0||R.clear>0) return; d.gone=true; R.score++;
  gooseTo(d.x+(d.x<R.gx?6:-6),d.y); tone(880,1760,.06,"square",.07); tone(330,220,.1,"square",.06,.05);
  d.b.classList.add("zap"); setTimeout(()=>d.b.remove(),360); if(R.score%3===0) floatText(d.x,d.y-6,"HONK!"); }
function gooseClear(){ R.clear=reduce?.8:1.3; R.left=Math.max(R.left,.01);
  R.ducks.forEach((d,i)=>{ if(d.gone) return; d.gone=true; setTimeout(()=>{ d.b.classList.add("zap"); setTimeout(()=>d.b.remove(),360); tone(700+i*90,1400+i*90,.06,"square",.05); },i*70); });
  R.ducks=[]; floatText(GSPOT.x,GSPOT.y-22,"ALL CLEAR!"); tone(523,523,.1,"square",.07); tone(784,784,.18,"square",.07,.12); }
function consoleHit(){ if(R.L>=LV){ R.hp=Math.max(1,R.hp-1); doGlitch("split"); } else R.hp--;
  R.con.innerHTML=sv("-48 -60 96 102",consoleArt(Math.max(0,R.hp))); R.con.classList.remove("hit"); void R.con.offsetWidth; R.con.classList.add("hit");
  glitchSound(); floatText(GSPOT.x,GSPOT.y-18,"ERROR!"); flush(); }
const glitchSound=()=>{ tone(140,70,.16,"sawtooth",.06); tone(900,300,.08,"square",.04,.06); };
/* One glitch. Each lasts under a second, never flashes the whole screen, and calms down when motion is reduced. */
function doGlitch(k){ const flash=(c,ms)=>{ field.classList.add(c); setTimeout(()=>field.classList.remove(c),ms); };
  if(Math.random()<.5) glitchSound();
  if(k==="scan") flash("g-scan",800);
  else if(k==="split") flash("g-split",reduce?300:650);
  else if(k==="tear"&&!reduce) flash("g-tear",500);
  else if(k==="blink") flash("g-blink",700);
  else if(k==="flip"&&!reduce) flash("g-flip",2200);
  else if(k==="hud") R.hudG=.9;
  else if(k==="lag") R.lag=.5;
  else if(k==="hop"){ const live=R.ducks.filter(d=>!d.gone); const d=live[Math.floor(Math.random()*live.length)];
    if(d){ d.x=Math.max(4,Math.min(96,d.x+(Math.random()<.5?-10:10))); d.y=Math.max(18,Math.min(96,d.y+(Math.random()-.5)*10)); place2(d.b,d.x,d.y); } }
  else if(k==="blocks"){ const cols=["#FF6FA6","#4FE0FF","#FFE066","#7CFFB2","#B48CFF"];
    for(let i=0;i<6;i++){ const b=document.createElement("div"); b.className="mob gblock"; b.style.cssText=`width:${4+Math.random()*10}%;height:${3+Math.random()*7}%;background:${cols[i%5]}`; place2(b,Math.random()*100,15+Math.random()*80); field.appendChild(b); setTimeout(()=>b.remove(),900); } }
  else if(k==="title"){ $("title").textContent=scramble("Wild Goose Chase"); clearTimeout(R.titleT); R.titleT=setTimeout(()=>{ if(S.screen==="egg") $("title").textContent="Wild Goose Chase"; },700); } }

/* Level 10: a pretend error screen, then the game closes you out and the 8-bit Goose escapes into your Special ducks.
   It uses the game's own colors and says plainly that it's part of Quackers, so nobody thinks something really broke. */
function gooseCrash({pts,wonNow}){ const c=$("eCover"); field.classList.remove("g-melt");
  c.className="cover gcrash"; c.innerHTML=`<div class="gcbox" role="alert">
   <svg class="gcgoose" viewBox="-40 -38 80 74" aria-hidden="true">${gooseArt()}</svg>
   <p class="gcbig">WILD_GOOSE_CHASE.EXE<br>honked too hard and has to close.</p>
   <p>ERROR CODE: 0xG00SE &middot; TOO MANY DUCKS</p>
   <p>Something got out of the game...</p>
   <div class="gcbar" aria-hidden="true"><i></i></div><p class="gcsmall">Closing Wild Goose Chase</p>
   <p class="gcsafe">This is part of the Quackers game. Your ducks and points are safe!</p></div>`;
  c.hidden=false;
  [520,440,360,280,200].forEach((f,i)=>tone(f,f*.9,.18,"square",.07,i*.2));
  setTimeout(()=>{ $("scrEgg").classList.add("g-off"); tone(1200,80,.5,"sine",.06); },3600);
  setTimeout(()=>{ c.className="cover"; $("scrEgg").classList.remove("g-off"); goHome(); gooseReward(pts,wonNow); },reduce?3900:4200); }
function gooseReward(pts,wonNow){
  openSheet(`<div class="greward"><svg viewBox="-40 -38 80 74" aria-hidden="true"><g class="bob">${gooseArt()}</g></svg>
   <p class="big">${wonNow?"The 8-bit Goose escaped!":"The goose crashed it again!"}</p>
   <p>${wonNow?"It broke out of Wild Goose Chase and joined your Special ducks.":"The 8-bit Goose is already in your Special ducks. Honk!"}</p>
   ${pts?`<span class="ppill big">${PP}+${pts}</span>`:""}</div>`,wonNow?"Secret duck!":"Wild Goose Chase");
  if(wonNow) fanfare(); }

/* The glitchy button on the worlds page. It only shows once you have Error Code Duck. */
function gooseThumb(){ const st=[]; for(let i=0;i<46;i++){ const x=(i*53)%118, y=(i*29)%70; st.push(`<rect x="${141+x}" y="${71+y}" width="${4+i%3*3}" height="3" fill="${["#fff","#9fb6d8","#4FE0FF","#FF6FA6"][i%4]}" opacity="${.35+(i%5)*.12}"/>`); }
  return `<rect width="400" height="300" fill="#1B1646"/>
   <g stroke="#4FE0FF" stroke-opacity=".25" stroke-width="2">${Array.from({length:9},(_,i)=>`<path d="M${200+(i-4)*24} 200 L${200+(i-4)*110} 300"/>`).join("")}<path d="M0 214 H400 M0 236 H400 M0 266 H400"/></g>
   <g shape-rendering="crispEdges"><g transform="translate(-6 0)" opacity=".55"><rect x="126" y="56" width="148" height="104" fill="none" stroke="#FF3D7F" stroke-width="8"/></g>
   <g transform="translate(6 0)" opacity=".55"><rect x="126" y="56" width="148" height="104" fill="none" stroke="#2EE6FF" stroke-width="8"/></g>
   <rect x="126" y="56" width="148" height="104" fill="#0B1A33" stroke="#D9DEE6" stroke-width="8"/>${st.join("")}
   <rect x="182" y="160" width="36" height="16" fill="#BFC7D3"/><rect x="150" y="176" width="100" height="14" fill="#D9DEE6"/>
   <text x="200" y="124" text-anchor="middle" font-family="ui-monospace,Menlo,monospace" font-weight="900" font-size="34" fill="#FFE066">?!?</text>
   ${[[40,40,"#FF6FA6"],[330,60,"#4FE0FF"],[60,180,"#FFE066"],[350,170,"#7CFFB2"],[300,30,"#B48CFF"],[90,110,"#4FE0FF"],[20,250,"#FF6FA6"],[370,250,"#FFE066"]].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="16" height="16" fill="${c}" opacity=".7"/>`).join("")}
   <rect x="0" y="132" width="400" height="10" fill="#FF6FA6" opacity=".35"/><rect x="0" y="84" width="400" height="5" fill="#4FE0FF" opacity=".35"/></g>`; }
function gooseTile(){ if(!S.buddy) return "";
  return `<button type="button" class="wcard wtile glitchy" id="hGoose" aria-label="A glitchy broken world. Something is hiding here."><span class="thumb">${sv("0 0 400 300",gooseThumb(),'preserveAspectRatio="xMidYMid slice" style="pointer-events:none"')}<span class="tag gtag">ERR0R</span></span>
   <span class="meta"><b class="gname" data-t="W1ld G00se Ch@se">W1ld G00se Ch@se</b><small>${starWon(MG_BY[GOOSE_ID])?"The 8-bit Goose escaped from here":"Something broke in here..."}</small></span></button>`; }
function wireGooseTile(){ const b=$("hGoose"); if(!b) return;
  b.addEventListener("click",()=>{ glitchSound(); openMini(GOOSE_ID); }); }
