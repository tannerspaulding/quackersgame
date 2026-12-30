/* ---------- Bomber Birds: a mini game (Dec 30) ----------
   Corny the chickadee vs. the sneaky snakes in sneakers.
   Snakes run along two paths under the trees. Every tree has a big red button: press it and the egg bomb in that tree's
   nest drops. The egg takes half a second to land, so press a little before the snake gets there. SPLAT!
   Corny is the helper: he flies a new egg to one empty nest at a time, so a wasted egg means waiting for him.
   Every level the snakes run faster. From level 3 some are Zippy (quicker), from level 5 some wear an acorn cap (two eggs).
   Winning a level earns Pond Points like every mini game, plus a battle mystery egg (see battle.js).
   Nobody gets hurt: a splatted snake just gets egg on its head and runs home dizzy.
   Guesses for Mitchell to check (all easy to change below): the round time, the goals, the speeds, the kinds of snake
   and what Corny says.
   Saved like the other mini games: levels and stars in S.mg.bomber, unopened eggs in S.flags.bomber.e. */
const BOMB_ID="bomber", BOMB_TIME=30;
const BOMB_GOAL=[12,13,14,15,16,17,18,19,20,22];
const bombGoal=L=>BOMB_GOAL[L-1]||22;
const bombSpeed=L=>15+(L-1)*1.9;                              /* how fast snakes run, in % of the screen per second */
const bombFall=.5;                                            /* seconds an egg takes to land */
const bombRefill=L=>.8;                           /* seconds Corny needs to bring one egg */
const bombEvery=L=>Math.max(.72,1.3-(L-1)*.065);              /* seconds between snakes */
const bombZip=L=>L<3?0:Math.min(.35,.14+(L-3)*.035);          /* chance of a Zippy snake */
const bombCap=L=>L<5?0:Math.min(.36,.16+(L-5)*.04);           /* chance of an acorn cap */
const BOMB_X=[18,48,78], BOMB_ROW=[{top:13,path:49.5},{top:54.5,path:91.5}]; /* where the trees and paths are, in % of the field */

/* ---- Corny: a round little chickadee with a black cap and bib, white cheeks, flying goggles and a red scarf ---- */
function toyCorny(fly){ const K="#252836", wing=fly?`<g class="cwing"><path d="M-6 0 Q-22 -10 -30 -34 Q-10 -30 6 -6 Z" fill="${G("#7f8ea6")}" ${O2}/><path d="M-24 -27 Q-14 -18 -6 -8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".8"/></g>`
    :`<path d="M-18 2 Q-8 -8 6 2 Q2 17 -12 16 Q-22 12 -18 2 Z" fill="${G("#7f8ea6")}" ${O2}/><path d="M-14 7 Q-6 3 2 6 M-13 12 Q-6 9 -1 11" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/>`;
  return `<path d="M-20 6 L-42 0 L-40 9 L-20 14 Z" fill="${G("#66748c")}" ${O2}/>
  ${fly?`<path d="M-4 24 l-4 5 M6 24 l-2 6" stroke="#4a5568" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M-5 23 V29 M6 23 V29 M-10 30 H0 M1 30 H11" stroke="#4a5568" stroke-width="2.4" stroke-linecap="round"/>`}
  <ellipse cx="0" cy="6" rx="24" ry="19" fill="${G("#f3e3c8")}" ${O}/><ellipse cx="4" cy="12" rx="14" ry="10" fill="#fffaf0" opacity=".8"/>
  <circle cx="13" cy="-13" r="17" fill="${G("#ffffff")}" ${O}/>
  <path d="M-4 -13 Q-4 -31 13 -31 Q28 -31 30 -17 Q18 -21 8 -17 Q0 -14 -4 -13 Z" fill="${G(K)}" ${O2}/>
  <path d="M8 2 Q14 -7 28 -7 Q28 0 21 4 Q14 7 8 2 Z" fill="${G(K)}" ${O2}/>
  <path d="M29 -14 L40 -10 L29 -7 Z" fill="${G("#3a3f52")}" ${O2}/>
  <path d="M-3 -21 Q12 -30 30 -21" fill="none" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="-18" r="7.4" fill="#d6f1ff" stroke="#c98a2e" stroke-width="2.6"/><circle cx="21.4" cy="-17.4" r="3.6" fill="#1a1a1a"/><circle cx="22.8" cy="-19" r="1.3" fill="#fff"/>
  <ellipse cx="13" cy="-7" rx="3.4" ry="2" fill="#ff8fb1" opacity=".7"/>
  <path d="M-4 0 Q10 10 24 3 L23 9 Q10 16 -6 6 Z" fill="${G("#e8423a")}" ${O2}/><path class="cscarf" d="M-4 3 Q-18 -2 -28 6 Q-20 6 -24 13 Q-12 8 -4 8 Z" fill="${G("#e8423a")}" ${O2}/>
  ${wing}`; }

/* ---- The egg bomb: a stripy egg with a fuse ---- */
function eggBomb(lit){ return `<path d="M2 -19 Q4 -27 11 -27" fill="none" stroke="#8a5a33" stroke-width="2.8" stroke-linecap="round"/>${lit?`<g class="bfuse">${spark(13,-28,.75,"#ffb627")}</g>`:`<circle cx="12" cy="-27" r="2" fill="#ffb627"/>`}
  <path d="M0 -19 C10 -19 15 -5 15 5 C15 15 8 20 0 20 C-8 20 -15 15 -15 5 C-15 -5 -10 -19 0 -19 Z" fill="${G("#fff4dc")}" ${O}/>
  <path d="M-13.6 -3 L-8 -8 L-3 -2 L3 -8 L8 -2 L13.6 -5 L14.8 3 L9 7 L3 1 L-3 7 L-8 1 L-15 6 Z" fill="${G("#e8423a")}" ${O2}/><ellipse cx="-6" cy="-10" rx="3" ry="4.4" fill="#fff" opacity=".75" transform="rotate(22 -6 -10)"/>`; }
const eggSplat=()=>`<path d="M0 -26 L6 -14 L20 -20 L16 -7 L32 -4 L18 4 L26 15 L10 12 L4 24 L-4 13 L-18 20 L-15 7 L-32 6 L-19 -3 L-28 -14 L-12 -12 Z" fill="#fffdf4" stroke="${INK}" stroke-opacity=".35" stroke-width="1.8" stroke-linejoin="round"/><circle r="9.5" fill="${G("#ffb627")}"/><ellipse cx="-3" cy="-3" rx="3" ry="2" fill="#fff6c9"/>`;
const friedEgg=()=>`<path d="M-22 2 Q-24 -7 -12 -7 Q-4 -12 6 -8 Q20 -9 22 1 Q20 9 8 7 Q-2 11 -10 7 Q-20 8 -22 2 Z" fill="#fffdf4" stroke="${INK}" stroke-opacity=".28" stroke-width="1.5"/><ellipse cx="0" cy="-1" rx="7.6" ry="5" fill="${G("#ffb627")}"/>`;

/* ---- The snakes, running in sneakers. They face right. ---- */
const SNAKES={plain:{c:"#7fc94e",d:"#4f9a2f",s:"#e8423a"},zip:{c:"#4fb8e8",d:"#2a7fc0",s:"#ffcb2f"},cap:{c:"#c39bea",d:"#8a5fc4",s:"#3fb86a"}};
function toySnake(kind="plain",o={}){ const k=SNAKES[kind], b="M-54 4 Q-43 -15 -30 0 T-6 0 T17 -2 Q27 -8 34 -17";
  const shoe=(x,y,cl)=>`<g class="${cl}"><path d="M${x} ${y} V${y+10}" stroke="${k.d}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x-5} ${y+7} H${x+2} Q${x+4} ${y+11} ${x+9} ${y+11.5} V${y+16} H${x-5} Z" fill="${G(k.s)}" ${O2}/><path d="M${x-5.5} ${y+16} H${x+9.5}" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></g>`;
  return `${shoe(-34,4,"bsh1")}${shoe(-8,5,"bsh2")}${shoe(12,4,"bsh1")}
  <path d="M-65 -9 Q-62 6 -52 5" fill="none" stroke="${INK}" stroke-opacity=".34" stroke-width="9" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${INK}" stroke-opacity=".34" stroke-width="17.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M-65 -9 Q-62 6 -52 5" fill="none" stroke="${k.c}" stroke-width="6.6" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${k.c}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="${b}" fill="none" stroke="${k.d}" stroke-width="7" stroke-linecap="round" stroke-dasharray=".1 13.5"/><path d="${b}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="3.2" stroke-linecap="round" transform="translate(-1 -4)"/>
  ${o.hit?"":`<path class="btong" d="M52 -17 H60 M60 -17 l4 -3 M60 -17 l4 3" stroke="#e8423a" stroke-width="2.2" stroke-linecap="round"/>`}
  <ellipse cx="40" cy="-20" rx="15.5" ry="12.5" fill="${G(k.c)}" ${O}/><ellipse cx="35" cy="-28" rx="5" ry="2.4" fill="#fff" opacity=".6" transform="rotate(-24 35 -28)"/><circle cx="53" cy="-21" r="1" fill="${INK}" opacity=".6"/>
  ${o.hit?`<g fill="none" stroke="#1a1a1a" stroke-width="1.8"><circle cx="44" cy="-24" r="5.4" fill="#fff"/><path d="M44 -24 q2.4 -2 3 .6 q-.4 3.4 -4 2.6 q-3.4 -2 -1.4 -5"/></g><path d="M41 -13 q3 -3 5 0 t5 0" fill="none" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round"/>`
   :`<ellipse cx="44" cy="-24" rx="4.8" ry="5.6" fill="#fff" ${O2}/><ellipse cx="45.4" cy="-23.6" rx="2.6" ry="3.6" fill="#1a1a1a"/><circle cx="46.4" cy="-25" r="1.1" fill="#fff"/><path d="M38 -31 L48 -29" stroke="${k.d}" stroke-width="2.4" stroke-linecap="round"/><path d="M42 -13 Q48 -10 53 -15" fill="none" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round"/>`}
  ${kind==="zip"?`<path d="M27 -28 Q39 -35 53 -27 L52.5 -31 Q39 -39 27.5 -32 Z" fill="${G("#ff9f43")}" ${O2}/><path d="M28 -30 l-9 -5 M28 -29 l-10 1" stroke="#ff9f43" stroke-width="3.4" stroke-linecap="round"/>`:""}
  ${kind==="cap"&&!o.bare?acornCap():""}
  ${o.hit?`<g transform="translate(37 -34) scale(.8)">${friedEgg()}</g><g class="bdiz">${spark(22,-42,.5)}${spark(38,-49,.6)}${spark(54,-43,.5)}</g>`:""}`; }
const acornCap=()=>`<path d="M22 -26 Q24 -44 40 -44 Q56 -44 57 -26 Q40 -20 22 -26 Z" fill="${G("#a0672f")}" ${O}/><path d="M27 -31 q13 -7 26 0 M30 -37 q10 -5 20 0" fill="none" stroke="#6e4423" stroke-width="1.8" stroke-dasharray="2.6 2.6"/><path d="M40 -44 q-1 -6 4 -8" fill="none" stroke="#6e4423" stroke-width="3.4" stroke-linecap="round"/>`;

/* ---- Trees, nests and buttons ---- */
const BOMB_LEAF=[["#5cb948","#3f9d3a"],["#6cc452","#48a83e"],["#4fae52","#358f44"]];
const bombCrown=i=>{ const [a,b]=BOMB_LEAF[i%3]; return `<path d="M-46 14 A20 20 0 0 1 -42 -20 A24 24 0 0 1 -6 -38 A26 26 0 0 1 36 -28 A21 21 0 0 1 48 12 Q30 24 0 20 Q-30 24 -46 14 Z" fill="${LG(a,b)}" ${O}/>${[[-26,-14],[4,-24],[28,-8],[-8,2],[-34,4],[22,8]].map(([x,y])=>`<path d="M${x-7} ${y} q3.5 -7 7 0 q3.5 -7 7 0" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width="2.4" stroke-linecap="round"/>`).join("")}`; };
const bombBranch=()=>`<path d="M-24 6 Q0 8 30 -4" fill="none" stroke="#7a4e2c" stroke-width="7" stroke-linecap="round"/><path d="M-20 4 Q0 6 26 -4" fill="none" stroke="#b98350" stroke-width="2.4" stroke-linecap="round"/>`;
const nestBack=()=>`<ellipse cx="0" cy="0" rx="22" ry="7" fill="#6e4423"/>`;
const nestFront=()=>`<path d="M-23 -1 Q0 9 23 -1 Q21 15 0 16 Q-21 15 -23 -1 Z" fill="${G("#b98350")}" ${O2}/><path d="M-18 4 L10 9 M-8 12 L17 4 M-14 9 L2 5" stroke="#6e4423" stroke-width="1.7" stroke-linecap="round" opacity=".6"/>`;
const bombButton=()=>`<circle r="25" cy="3" fill="#8a2a1a" opacity=".45"/><circle r="25" fill="${G("#ffd23f")}" ${O}/><circle r="19.5" fill="#8f1f1a"/><g class="bcap"><circle r="18" cy="-3" fill="${G("#f0443a")}" ${O2}/><ellipse cx="-6" cy="-10" rx="6" ry="3.4" fill="#fff" opacity=".6" transform="rotate(-24 -6 -10)"/><g transform="translate(0 -1) scale(.5)"><path d="M0 -19 C10 -19 15 -5 15 5 C15 15 8 20 0 20 C-8 20 -15 15 -15 5 C-15 -5 -10 -19 0 -19 Z" fill="#fff4dc"/></g></g>`;

/* ---- The game ---- */
MINI.push({id:BOMB_ID,n:"Bomber Birds",star:"Corny",a:()=>toyCorny(),win:"bob",eggs:"bomber",
 d:"Drop egg bombs on the snakes. Win battle mystery eggs!",
 how:"Sneaky snakes in sneakers are running through Corny's woods! Press the button on a tree to drop its egg bomb. Eggs take a moment to land, so press just before a snake runs under the nest.",
 goal:L=>`Splat ${bombGoal(L)} snakes${L===3?". Zippy snakes are quicker!":L>=5?". Acorn caps take two eggs!":""}`,
 faster:"The snakes run",
 starRule:`Get 1 star to open the next level and win a battle mystery egg. Beat level ${LV} to win Corny!`,
 rules:L=>[["-30 -30 60 60",bombButton(),"Press a tree's button just before a snake runs under its nest. The egg bomb drops. Splat!"],
  ["-46 -40 92 76",toyCorny(true),"Corny brings a new egg to one empty nest at a time, so don't waste them."],
  ["-70 -56 140 80",toySnake("cap"),"From level 5, snakes in acorn caps take two eggs."],
  ["-24 -28 48 58",battleEgg(0),"Finish a level to win a battle mystery egg. A battle duck hatches!"]],
 art(){ const r=seeded(21); let far="",mid="";
  for(let x=-10;x<420;x+=26){ const h=60+r()*40; far+=`<path d="M${x} 150 V${(150-h).toFixed(0)}" stroke="#6fae8a" stroke-width="7"/><circle cx="${x}" cy="${(146-h).toFixed(0)}" r="${(20+r()*9).toFixed(0)}" fill="#8fcf9e"/>`; }
  for(let i=0;i<80;i++){ const x=r()*400, y=150+r()*150; mid+=i%3?`<path d="M${(x-5).toFixed(0)} ${y.toFixed(0)} q2.5 -9 4 0 q2 -11 4 0 q2.5 -8 4 0" fill="none" stroke="#3f9a35" stroke-width="2" stroke-linecap="round" opacity=".7"/>`:`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="2.6" fill="${["#fff","#ffe066","#ffb3d1"][i%9/3|0]}"/>`; }
  return `<rect x="-300" y="-300" width="1000" height="900" fill="${LG("#bfeaff","#e9f9e6")}"/><g ${N}>${far}</g><rect x="-300" y="122" width="1000" height="500" fill="${LG("#8fd46b","#58ab42")}"/><g ${N}>${mid}</g>`; },
 setup(L){ Object.assign(R,{left:BOMB_TIME,spawn:.5,snakes:[],eggs:[],queue:[],nests:[],run2:0,talk:4+Math.random()*3,best:0});
  $("scrEgg").classList.add("bombs"); $("fieldArt").setAttribute("preserveAspectRatio","xMidYMid slice");
  const put=(cls,html,tag="div")=>{ const e=document.createElement(tag); e.className="mob "+cls; e.innerHTML=html; field.appendChild(e); return e; };
  BOMB_ROW.forEach((row,r)=>{ const p=put("bpath r"+r,""); p.style.top=row.path+"%"; });
  BOMB_ROW.forEach((row,r)=>BOMB_X.forEach((x,c)=>{ const i=r*3+c, z="r"+r;
    const tr=put("btrunk "+z,""), br=put("bbranch "+z,sv("-32 -12 68 26",bombBranch())), nb=put("bnest "+z,sv("-26 -12 52 32",nestBack())), eg=put("begg "+z,sv("-18 -32 36 54",eggBomb(false))), nf=put("bnest "+z,sv("-26 -12 52 32",nestFront())), cr=put("bcrown "+z,sv("-66 -42 132 66",bombCrown(i)));
    const b=document.createElement("button"); b.type="button"; b.className="mob bbtn"; b.innerHTML=sv("-30 -30 60 60",bombButton()); b.setAttribute("aria-label",`${["Top","Bottom"][r]} path, ${["left","middle","right"][c]} tree: drop the egg`); field.appendChild(b);
    const n={i,r,c,x,full:true,tr,br,nb,nf,cr,eg,b,last:0};
    b.addEventListener("pointerdown",e=>{ e.preventDefault(); dropEgg(n); }); b.addEventListener("click",e=>{ if(e.detail===0) dropEgg(n); }); /* keyboard presses; finger and mouse presses already counted on pointerdown */
    R.nests.push(n); }));
  R.corny=put("bcorny",sv("-46 -40 92 76",toyCorny(true))); R.cx=50; R.cy=7; R.job=null;
  battleEgg(0); toySnake("zip"); toySnake("cap"); /* so the How to play pictures have their colors ready */
  bombFit(); place2(R.corny,R.cx,R.cy); flush(); },
 hud(){ hud(`<svg width="24" height="16" viewBox="-62 -40 128 66" aria-hidden="true">${toySnake("plain")}</svg>${R.score}`,`Goal ${bombGoal(R.L)}`); },
 tick(dt){ const L=R.L, fit=R.fit;
  /* Corny: fly to the first empty nest in line, drop off an egg, next. */
  if(!R.job&&R.queue.length){ const n=R.queue.shift(); R.job={n,t:0,fx:R.cx,fy:R.cy}; R.corny.classList.toggle("left",nestX(n)<R.cx-1); R.corny.classList.add("carry"); }
  if(R.job){ const j=R.job; j.t+=dt/bombRefill(L); const k=Math.min(1,j.t), e=k*k*(3-2*k), tx=nestX(j.n), ty=nestY(j.n)-fit.u*.2/fit.H*100;
    R.cx=j.fx+(tx-j.fx)*e; R.cy=j.fy+(ty-j.fy)*e-Math.sin(k*Math.PI)*4;
    if(k>=1){ j.n.full=true; j.n.eg.classList.remove("gone"); j.n.b.classList.remove("off"); R.job=null; if(!R.queue.length) R.corny.classList.remove("carry"); tone(760,980,.06,"triangle",.05); } }
  else { const t=performance.now()/1000, hx=(fit.W>fit.H?32:50)+Math.sin(t*.9)*(fit.W>fit.H?10:16), hy=9.5+Math.sin(t*2.1)*1.2; R.corny.classList.toggle("left",Math.cos(t*.9)<0); R.cx+=(hx-R.cx)*Math.min(1,dt*2.2); R.cy+=(hy-R.cy)*Math.min(1,dt*2.2); }
  place2(R.corny,R.cx,R.cy);
  R.talk-=dt; if(R.talk<=0){ R.talk=6+Math.random()*4; bombSay(["Chick-a-dee-dee-dee!","Egg coming up!","Here they come!","Watch the path!"]); }
  R.spawn-=dt; if(R.spawn<=0){ R.spawn=this.spawn()?bombEvery(L)*(.8+Math.random()*.4):.15; }
  for(const s of R.snakes){ s.x+=s.dir*s.sp*(s.out?2.4:1)*dt; if(s.x<-24||s.x>124){ s.gone=true; s.b.remove(); } else place2(s.b,s.x,BOMB_ROW[s.r].path); }
  for(const e of R.eggs){ e.t+=dt/bombFall; const k=Math.min(1,e.t); place2(e.b,e.x,e.y0+(BOMB_ROW[e.n.r].path-e.y0)*k*k); if(k>=1){ e.gone=true; e.b.remove(); bombLand(e); } }
  R.snakes=R.snakes.filter(s=>!s.gone); R.eggs=R.eggs.filter(e=>!e.gone);
  /* On levels 1 and 2 a button glows when it's the right moment to press. */
  if(L<=2) for(const n of R.nests) n.b.classList.toggle("now",n.full&&R.snakes.some(s=>!s.out&&s.r===n.r&&Math.abs(s.x+s.dir*s.sp*bombFall-nestX(n))<fit.hit*.7)); },
 spawn(){ const L=R.L, r=Math.random()<.5?0:1, dir=L>=6?(Math.random()<.5?1:-1):r?1:-1, x=dir>0?-16:116;
  const clear=q=>R.snakes.every(s=>s.r!==q||s.out||Math.abs(s.x-(s.dir>0?-16:116))>30);
  const row=clear(r)?r:clear(1-r)?1-r:-1; if(row<0) return false; const d=L>=6?dir:row?1:-1;
  const z=Math.random(), kind=z<bombZip(L)?"zip":z<bombZip(L)+bombCap(L)?"cap":"plain";
  const s={x:d>0?-16:116,r:row,dir:d,kind,hp:kind==="cap"?2:1,sp:bombSpeed(L)*(kind==="zip"?1.4:kind==="cap"?.86:1)*(.92+Math.random()*.16)};
  s.b=document.createElement("div"); s.b.className=`mob bsnake r${row}${d<0?" left":""}`; s.b.innerHTML=sv("-70 -58 140 82",toySnake(kind)); field.appendChild(s.b); place2(s.b,s.x,BOMB_ROW[row].path); R.snakes.push(s); flush(); return true; },
 stars(){ return starsFor(R.score,bombGoal(R.L)); },
 result(s){ return `You and Corny splatted ${R.score} snake${R.score===1?"":"s"}.${s<3?` Splat ${bombGoal(R.L)} for 3 stars.`:""}`; },
 stop(){ $("fieldArt").removeAttribute("preserveAspectRatio"); $("scrEgg").classList.remove("bombs"); },
 reward:"He'll keep an eye on the woods from now on."});
MG_BY[BOMB_ID]=MINI[MINI.length-1];

/* Sizes: everything is measured in u, a tree's width, so the woods fill an upright phone, a phone on its side and a laptop. */
function bombFit(){ const r=field.getBoundingClientRect(), W=r.width||390, H=r.height||844, u=Math.min(W*.32,H*.3);
  R.fit={W,H,u,hit:.35*u/W*100}; field.style.setProperty("--u",u.toFixed(1)+"px");
  for(const n of R.nests){ const row=BOMB_ROW[n.r], pc=v=>v*u/H*100, nx=nestX(n), tx=n.x-.24*u/W*100, ny=nestY(n);
    place2(n.cr,n.x,row.top+pc(.26)); place2(n.br,n.x+.04*u/W*100,ny+pc(.02)); place2(n.nb,nx,ny); place2(n.nf,nx,ny); place2(n.eg,nx,ny-pc(.13));
    n.tr.style.left=tx+"%"; n.tr.style.top=(row.top+pc(.3))+"%"; n.tr.style.height=(row.path-row.top-pc(.4))+"%";
    const a=row.top+pc(.52), b=row.path-pc(.16); place2(n.b,tx,a+(b-a)*.5); } }
const nestX=n=>n.x+.25*R.fit.u/R.fit.W*100, nestY=n=>BOMB_ROW[n.r].top+.72*R.fit.u/R.fit.H*100;
addEventListener("resize",()=>{ if(R.g&&R.g.id===BOMB_ID&&S.screen==="egg"&&R.nests&&field.querySelector(".bbtn")) bombFit(); });
function bombSay(list){ floatText(Math.max(24,Math.min(76,R.cx)),R.cy+6,list[Math.floor(Math.random()*list.length)]); }

/* Press a button: the egg drops if the nest is full. If not, Corny is still on his way. */
function dropEgg(n){ if(!R.run||!$("eCover").hidden) return; const now=performance.now(); if(now-n.last<90) return; n.last=now;
  n.b.classList.remove("press"); void n.b.offsetWidth; n.b.classList.add("press");
  if(!n.full){ tone(180,150,.07,"triangle",.07); return; }
  n.full=false; n.eg.classList.add("gone"); n.b.classList.add("off"); n.b.classList.remove("now"); R.queue.push(n);
  const b=document.createElement("div"); b.className="mob begg fall2"; b.innerHTML=sv("-18 -32 36 54",eggBomb(true)); field.appendChild(b); const y0=nestY(n); place2(b,nestX(n),y0);
  R.eggs.push({n,x:nestX(n),y0,t:0,b}); tone(980,320,bombFall,"sine",.07); flush(); }
/* The egg lands: every snake under it gets splatted. */
function bombLand(e){ const y=BOMB_ROW[e.n.r].path, hit=R.snakes.filter(s=>!s.out&&s.r===e.n.r&&Math.abs(s.x-e.x)<R.fit.hit);
  const fx=(cls,vb,art,ms)=>{ const d=document.createElement("div"); d.className=`mob ${cls} r${e.n.r}`; d.innerHTML=sv(vb,art); field.appendChild(d); place2(d,e.x,y); setTimeout(()=>d.remove(),ms); };
  if(!hit.length){ fx("bfried","-26 -14 52 26",friedEgg(),1500); tone(220,120,.09,"triangle",.09); return; }
  fx("bsplat","-36 -30 72 58",eggSplat(),420); tone(260,90,.12,"square",.06); let n=0;
  for(const s of hit){ s.hp--; const sv0=(h,b)=>{ s.b.innerHTML=sv("-70 -58 140 82",toySnake(s.kind,{hit:h,bare:b})); };
    if(s.hp>0){ sv0(false,true); s.sp*=1.12; const c=document.createElement("div"); c.className="mob bacorn"; c.innerHTML=sv("18 -56 44 36",acornCap()); field.appendChild(c); place2(c,s.x,y-6); setTimeout(()=>c.remove(),620); tone(900,600,.06,"triangle",.09); floatText(s.x,y-9,"Bonk!"); continue; }
    s.out=true; n++; sv0(true,true); s.b.classList.add("out"); }
  if(n){ R.score+=n; pop(); flush();
    if(n>1){ floatText(e.x,y-10,n===2?"Double splat!":"Mega splat!"); } else if(R.score%3===1) floatText(e.x,y-10,["Splat!","Ker-splat!","Sssorry!","Eggy!","Yolk's on you!"][Math.floor(Math.random()*5)]); }
  flush(); }
