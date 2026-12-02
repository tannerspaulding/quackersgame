/* ---------- The secret Shadowscape Duck (Dec 1) ----------
   Mitchell's idea: a purple portal peeks out, half hidden, in the Top ducks (leaderboard) sheet. Tap it and you land on a
   strange purple and blue sky island. Only one thing sits in the middle: the Shadowscape Duck, pitch black with a pure white
   eye and tattered light purple robes, with ducks floating all around him. Tap him to claim him. Back on the home screen a
   small pop-up shows that you claimed him (one time only), and he joins your Special ducks.
   Saved as S.sh = {got: claimed, pop: the home pop-up was shown}. Save codes carry it.
   The whole island is one SVG picture (nothing see-through is stacked on top of it), so iPhone has nothing to flash.
   Test: ?shadow=1 opens the island right away. */
const SHNAME="Shadowscape Duck";
function shadowState(){ if(!S.sh||typeof S.sh!=="object") S.sh={}; return S.sh; }
const shGot=()=>!!shadowState().got;
const SHBLK="#07070b", SHRIM=`stroke="#8f7bff" stroke-opacity=".7" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"`;
/* Same shape as every Quackers duck, but pitch black, with one pure white eye and a torn robe. */
function shadowDuck(){
  const robe="#cdb8f5", fold=`stroke="#7a5fc0" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"`;
  return `<path d="M-20 0 Q-36 -10 -32 -22 Q-24 -12 -12 -10 Z" fill="${SHBLK}" ${SHRIM}/>
  <ellipse cx="-2" cy="6" rx="25" ry="17" fill="${SHBLK}" ${SHRIM}/>
  <path d="M-6 -12 Q-20 -10 -27 1 L-31 11 L-26 13 L-30 22 L-23 19 L-21 28 L-15 21 L-11 29 L-6 22 L-1 28 L4 21 L9 28 L13 20 L19 25 L20 15 L25 13 Q24 1 15 -6 Q6 -14 -6 -12 Z" fill="${G(robe)}" ${fold}/>
  <path d="M-17 -2 Q-19 8 -18 17 M-6 -6 Q-9 6 -7 19 M6 -4 Q8 6 7 18" fill="none" stroke="#9a82dc" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M-13 9 L-10 5 L-8 11 Z M11 8 L15 6 L14 12 Z" fill="${SHBLK}"/>
  <path d="M-2 12 h7 v6 h-7 Z" fill="#b39ae8" stroke="#7a5fc0" stroke-width="1"/><path d="M-1 14 h5 M-1 16.4 h5" stroke="#7a5fc0" stroke-width=".8" stroke-dasharray="1.2 1.2"/>
  <ellipse cx="-8" cy="25" rx="6" ry="3.4" fill="#14141c" ${SHRIM}/><ellipse cx="7" cy="25" rx="6" ry="3.4" fill="#14141c" ${SHRIM}/>
  <path d="M-8 -9 Q-14 -17 -6 -24 Q-2 -12 8 -8 Q16 -4 26 -6 Q22 2 12 1 Q0 0 -8 -9 Z" fill="${G(robe)}" ${fold}/>
  <circle cx="12" cy="-17" r="15.5" fill="${SHBLK}" ${SHRIM}/>
  <path d="M0 -27 Q6 -33 15 -32" fill="none" stroke="#b9a6ff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M25 -17 Q37 -17 38 -12 Q37 -7 25 -8 Q23 -12.5 25 -17 Z" fill="#14141c" ${SHRIM}/>
  <ellipse cx="17" cy="-21" rx="4.6" ry="5.4" fill="#fff"/>
  <path d="M-4 -3 Q4 2 14 0 Q22 -1 24 -5 L22 3 L18 1 L15 6 L11 2 L7 7 L3 2 L-1 5 Z" fill="${G(robe)}" ${fold}/>`; }
const shadowArt=()=>sv("-44 -56 88 90",shadowDuck());

/* ---------- The portal in the Top ducks sheet: tucked behind the name card, so only the top of it peeks out ---------- */
const SHPORTAL=`<svg viewBox="-40 -40 80 80" aria-hidden="true"><defs><radialGradient id="shpg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#150a3a"/><stop offset=".45" stop-color="#4a1fa8"/><stop offset=".8" stop-color="#a45cff"/><stop offset="1" stop-color="#e3c4ff"/></radialGradient></defs>
  <circle r="37" fill="#c79bff" opacity=".35"/><circle r="33" fill="url(#shpg)" stroke="#5a2bbd" stroke-width="2.5"/>
  <g class="shswirl" fill="none" stroke-linecap="round"><path d="M0 0 Q14 -6 12 -20 Q8 -30 -6 -28" stroke="#e9d4ff" stroke-width="3"/><path d="M0 0 Q-14 6 -12 20 Q-8 30 6 28" stroke="#e9d4ff" stroke-width="3"/>
   <path d="M0 0 Q6 14 20 12 Q30 8 28 -6" stroke="#b98bff" stroke-width="2.4"/><path d="M0 0 Q-6 -14 -20 -12 Q-30 -8 -28 6" stroke="#b98bff" stroke-width="2.4"/></g>
  <circle r="5" fill="#0a0520"/><circle cx="-18" cy="-22" r="1.8" fill="#fff"/><circle cx="21" cy="-17" r="1.3" fill="#fff"/><circle cx="-25" cy="-8" r="1.1" fill="#fff"/></svg>`;
{ const board0=openBoard; openBoard=function(toNameNow){ const r=board0(toNameNow);
    const f=$("lbForm"); if(f&&!$("shPortal")){ const b=document.createElement("button"); b.type="button"; b.id="shPortal"; b.className="shport";
      b.setAttribute("aria-label","A strange purple portal"); b.innerHTML=SHPORTAL; f.parentNode.insertBefore(b,f);
      b.addEventListener("click",()=>{ tone(180,720,.5,"sine",.14); tone(240,960,.45,"triangle",.07,.08); closeSheet(); openShadow(); }); }
    return r; }; }

/* ---------- The sky island ---------- */
const shEl=document.createElement("div"); shEl.id="scrShadow"; shEl.hidden=true; $("app").appendChild(shEl);
{ const screen0=setScreen; setScreen=function(name){ const r=screen0(name); shEl.hidden=name!=="shadow";
    if(name==="shadow"){ $("app").classList.add("playing"); document.documentElement.style.overflow="hidden"; } else shEl.innerHTML="";
    return r; }; }
const SHFLOAT=[{body:"#ffd84d",wing:"#f0a500",beak:"#ff8a3d"},{body:"#c9b3ff",wing:"#a58be8",beak:"#ffcb2f"},{body:"#9fdcff",wing:"#6fbdf0",beak:"#ff8a3d"},{body:"#ffffff",wing:"#dfe8f2",beak:"#ff8a3d"},{body:"#ffb8dc",wing:"#f58cc0",beak:"#ffcb2f"},{body:"#a8f0d8",wing:"#6fd0b0",beak:"#ff8a3d"}];
const SHFAR=[{body:"#8f86d9",wing:"#6f66bd",beak:"#b9a6ff"},{body:"#6fa8e0",wing:"#4f86c4",beak:"#a9d4ff"},{body:"#a57be0",wing:"#8459c4",beak:"#d2b8ff"}];
function shScene(){
  const vw=Math.max(1,shEl.clientWidth||innerWidth), vh=Math.max(1,shEl.clientHeight||innerHeight);
  const W=vw<vh?300:Math.round(300*vw/vh), H=vw<vh?Math.round(300*vh/vw):300, cx=W/2, cy=Math.round(H*(vw<vh?.5:.47));
  const r=seeded(77), f=n=>n.toFixed(1);
  let stars=""; for(let i=0;i<Math.round(W*H/1500);i++) stars+=`<circle cx="${f(r()*W)}" cy="${f(r()*H*.8)}" r="${f(r()*1.1+.4)}" fill="#fff" opacity="${f(r()*.6+.3)}"/>`;
  /* Floating ducks: small faraway ones can drift anywhere but right behind him; the big near ones stay clear of the island. */
  const spots=[], far=[], near=[];
  const free=(x,y,gap)=>spots.every(p=>Math.hypot(p[0]-x,p[1]-y)>gap+p[2]);
  for(let i=0;i<500&&far.length<14;i++){ const x=14+r()*(W-28), y=18+r()*(H-36);
    if(Math.abs(x-cx)<58&&Math.abs(y-(cy-22))<62) continue; if(x<62&&y<64) continue; if(!free(x,y,26)) continue; spots.push([x,y,0]); far.push([x,y]); }
  for(let i=0;i<900&&near.length<9;i++){ const x=26+r()*(W-52), y=34+r()*(H-120);
    if(Math.abs(x-cx)<150&&y>cy-125&&y<cy+150) continue; if(x<74&&y<74) continue; if(!free(x,y,44)) continue; spots.push([x,y,10]); near.push([x,y]); }
  const duck=(p,i,big)=>{ const s=big?.6+r()*.26:.26+r()*.16, flip=p[0]>cx?-1:1, tilt=(r()*24-12).toFixed(0), c=big?SHFLOAT[i%SHFLOAT.length]:SHFAR[i%SHFAR.length];
    return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${tilt}) scale(${f(s*flip)} ${f(s)})"${big?"":' opacity=".72"'}><g class="shfloat" style="animation-duration:${f(3.2+r()*3)}s;animation-delay:-${f(r()*5)}s">
      <ellipse cx="0" cy="33" rx="20" ry="4" fill="#d9c4ff" opacity=".35"/>${toyDuck(c)}</g></g>`; };
  const rock=(x,y,s)=>`<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><g class="shfloat" style="animation-duration:${f(5+r()*3)}s;animation-delay:-${f(r()*5)}s"><path d="M-22 0 L-14 14 L-4 30 L6 16 L22 0 Z" fill="url(#shrock)"/><ellipse cx="0" cy="0" rx="23" ry="6" fill="#7f6df2"/><ellipse cx="-3" cy="-1.5" rx="14" ry="2.6" fill="#a99bff" opacity=".7"/></g></g>`;
  const iy=cy+18; /* the island's top */
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A strange purple and blue sky island">
   <defs><linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140c3d"/><stop offset=".34" stop-color="#3b2390"/><stop offset=".62" stop-color="#6a46c8"/><stop offset=".84" stop-color="#3f86d8"/><stop offset="1" stop-color="#7fe0ea"/></linearGradient>
    <linearGradient id="shrock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a46b0"/><stop offset="1" stop-color="#1f1650"/></linearGradient>
    <radialGradient id="shglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f1e6ff" stop-opacity=".85"/><stop offset=".5" stop-color="#b995ff" stop-opacity=".35"/><stop offset="1" stop-color="#b995ff" stop-opacity="0"/></radialGradient>
    <radialGradient id="shmoon" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#f4eaff"/><stop offset="1" stop-color="#9f8cf0"/></radialGradient></defs>
   <rect width="${W}" height="${H}" fill="url(#shsky)"/>
   <g ${N}>${stars}
    <g transform="translate(${f(W*.8)} ${f(Math.max(48,H*.12))})"><circle r="44" fill="#c9b3ff" opacity=".16"/><circle r="27" fill="url(#shmoon)"/><ellipse rx="42" ry="8" fill="none" stroke="#8fe6f2" stroke-width="2.4" opacity=".8" transform="rotate(-18)"/><circle cx="-9" cy="-6" r="5" fill="#b9a6f5" opacity=".6"/><circle cx="8" cy="9" r="3.4" fill="#b9a6f5" opacity=".6"/></g>
    <path d="M${f(-10)} ${f(H*.3)} Q${f(W*.3)} ${f(H*.22)} ${f(W*.62)} ${f(H*.31)} T${f(W+10)} ${f(H*.25)}" fill="none" stroke="#7fe0ea" stroke-opacity=".16" stroke-width="16" stroke-linecap="round"/>
    <path d="M${f(-10)} ${f(H*.71)} Q${f(W*.35)} ${f(H*.78)} ${f(W*.7)} ${f(H*.7)} T${f(W+10)} ${f(H*.76)}" fill="none" stroke="#e3c4ff" stroke-opacity=".13" stroke-width="20" stroke-linecap="round"/>
    ${[[.08,.93,70],[.36,.98,96],[.68,.95,84],[.96,.99,74]].map(c=>`<ellipse cx="${f(W*c[0])}" cy="${f(H*c[1])}" rx="${c[2]}" ry="${f(c[2]*.3)}" fill="#cfeaff" opacity=".3"/>`).join("")}
    ${far.map((p,i)=>duck(p,i,false)).join("")}
    ${rock(cx-128,cy+92,.5)}${rock(cx+124,cy+124,.62)}${rock(cx+96,cy-112,.36)}</g>
   <g ${N}><g class="shfloat slow">
    <path d="M${cx-116} ${iy} L${cx-98} ${iy+34} L${cx-84} ${iy+26} L${cx-66} ${iy+72} L${cx-48} ${iy+54} L${cx-26} ${iy+112} L${cx-8} ${iy+86} L${cx+6} ${iy+140} L${cx+24} ${iy+92} L${cx+42} ${iy+104} L${cx+60} ${iy+56} L${cx+78} ${iy+66} L${cx+96} ${iy+28} L${cx+116} ${iy} Z" fill="url(#shrock)" stroke="#170f40" stroke-opacity=".5" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M${cx-66} ${iy+72} L${cx-58} ${iy+18} M${cx-26} ${iy+112} L${cx-14} ${iy+22} M${cx+6} ${iy+140} L${cx+10} ${iy+26} M${cx+42} ${iy+104} L${cx+38} ${iy+20} M${cx+78} ${iy+66} L${cx+70} ${iy+16}" stroke="#8f7bff" stroke-opacity=".28" stroke-width="1.4" fill="none"/>
    ${[[-54,46,1],[30,62,1.25],[-8,96,.9],[70,34,.8]].map(c=>`<g transform="translate(${cx+c[0]} ${iy+c[1]}) scale(${c[2]})"><path d="M0 -9 L5 0 L0 11 L-5 0 Z" fill="#8ff3ff" stroke="#e8fdff" stroke-width="1"/><circle r="11" fill="#8ff3ff" opacity=".2"/></g>`).join("")}
    <ellipse cx="${cx}" cy="${iy}" rx="118" ry="23" fill="#4f3fb8"/><ellipse cx="${cx}" cy="${iy-4}" rx="116" ry="20" fill="#7f6df2"/><ellipse cx="${cx-8}" cy="${iy-8}" rx="84" ry="11" fill="#9d8eff" opacity=".7"/>
    ${[-104,-78,-40,-6,34,66,98].map((x,i)=>`<path d="M${cx+x} ${iy+10+(Math.abs(x)<50?8:2)} q3 ${12+i%3*5} -2 ${20+i%3*6}" stroke="#7f6df2" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")}
    <ellipse cx="${cx}" cy="${iy-36}" rx="92" ry="74" fill="url(#shglow)"/>
   </g></g>
   <g class="shfloat slow"><g class="shduck${shGot()?" got":""}" id="shDuck" tabindex="0" role="button" aria-label="${shGot()?`The ${SHNAME}. You claimed him!`:"A mysterious duck. Tap to claim him."}" transform="translate(${cx-4} ${iy-45}) scale(1.75)">
    <circle cx="2" cy="-6" r="40" fill="transparent"/><ellipse cx="0" cy="25" rx="24" ry="4.5" fill="#1a1050" opacity=".45"/><g class="shhop">${shadowDuck()}</g></g></g>
   <g ${N}>${near.map((p,i)=>duck(p,i,true)).join("")}</g>
  </svg>`; }
function shCap(){ const got=shGot(), c=shEl.querySelector(".shcap"); if(!c) return;
  c.innerHTML=got?`<b>You claimed the ${SHNAME}!</b><small>He's with your special ducks now.</small><button type="button" class="go" id="shHome">Back home</button>`
    :`<b>A secret island...</b><small>Tap the duck in the middle to claim him.</small>`;
  const h=$("shHome"); if(h) h.addEventListener("click",()=>goHome()); }
function shDraw(){ const old=shEl.querySelector(":scope>svg"), tmp=document.createElement("div"); tmp.innerHTML=shScene(); const svg=tmp.firstElementChild;
  if(old) old.replaceWith(svg); else shEl.insertBefore(svg,shEl.firstChild); flush();
  const d=$("shDuck"); d.addEventListener("click",shClaim); d.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); shClaim(); } }); }
function openShadow(){ setScreen("shadow");
  shEl.innerHTML=`<button class="hbtn shback" type="button" id="shBack" aria-label="Back home"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M3 11 L11 4 L19 11 V19 H13 V14 H9 V19 H3 Z" fill="#FFCB2F" stroke="#173A5E" stroke-width="2.4" stroke-linejoin="round"/></svg></button><div class="shcap" role="status" aria-live="polite"></div>`;
  shDraw(); shCap(); $("shBack").addEventListener("click",()=>goHome()); }
function shClaim(){ const d=$("shDuck"); if(!d) return;
  if(shGot()){ d.classList.remove("hop"); void d.getBoundingClientRect(); d.classList.add("hop"); tone(300,240,.16,"sawtooth",.16); return; }
  shadowState().got=1; save();
  const b=d.getBoundingClientRect(); burst(shEl,b.left+b.width/2,b.top+b.height/2);
  tone(300,200,.2,"sawtooth",.2); setTimeout(fanfare,220);
  d.classList.add("got","hop"); d.setAttribute("aria-label",`The ${SHNAME}. You claimed him!`); shCap(); }
let shRT=0; addEventListener("resize",()=>{ if(S.screen!=="shadow") return; clearTimeout(shRT); shRT=setTimeout(()=>{ if(S.screen==="shadow") shDraw(); },150); });

/* ---------- He counts as a special duck once claimed (a secret: no empty card gives him away before that) ---------- */
{ const count0=specCount; specCount=function(){ const c=count0(); if(shGot()){ c[0]++; c[1]++; } return c; }; }
{ const special0=openSpecial; openSpecial=function(){ const r=special0(); const cards=$("sheet").querySelector(".cards");
    if(cards&&shGot()){ cards.insertAdjacentHTML("beforeend",`<div class="card"><svg viewBox="-44 -56 88 90" aria-hidden="true">${shadowDuck()}</svg><span class="tier t-Secret">Secret</span><b>${SHNAME}</b></div>`); flush(); }
    return r; }; }

/* ---------- Home: one small pop-up after you claim him ---------- */
function shPop(tries=0){ const st=shadowState(); if(!st.got||st.pop) return;
  setTimeout(()=>{ const s=shadowState(); if(S.screen!=="home"||!s.got||s.pop) return;
    if($("homePop")){ if(tries<3) shPop(tries+1); return; } /* another note is up: wait for it to leave */
    s.pop=1; save();
    const el=document.createElement("button"); el.type="button"; el.id="homePop"; el.className="homepop shpop";
    el.innerHTML=`${shadowArt()}<span><b>You claimed the ${SHNAME}!</b><small>A secret duck. He's with your special ducks.</small></span>`;
    el.addEventListener("click",()=>{ el.remove(); openSpecial(); });
    document.body.appendChild(el); flush(); requestAnimationFrame(()=>el.classList.add("on"));
    setTimeout(()=>{ el.classList.remove("on"); setTimeout(()=>el.remove(),400); },7000); },tries?3500:900); }
{ const home0=goHome; goHome=function(){ const r=home0(); shPop(); return r; }; }
try{ if(new URLSearchParams(location.search).get("shadow")==="1") setTimeout(openShadow,400); }catch(e){}
