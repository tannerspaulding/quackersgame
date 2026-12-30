/* ---------- Pest Control: Mitchell's mini game (Dec 1) ----------
   Chuckin' McDuckin' (half chicken, half duck) vs. Cricket and his crickets.
   Crickets scurry around the garden. Tap one and Chuckin' chucks a corn kernel that bonks it away.
   Every level they run faster. From level 5, some crickets wear armor and need two taps.
   The reward is the mystery duck egg: it hatches one of 12 egg ducks, picked by pure luck.
   Art is based on Mitchell's drawing: the jagged comb, pointed beak and wattle, zigzag feathers,
   swoopy duck tail and three-toed feet; the crickets have a split shell, spots, long antennae and spiky legs.
   Guesses for Mitchell to check (all easy to change below):
   - A round is 30 seconds. Bonk PEST_GOAL crickets for 3 stars. Crickets that aren't bonked in time hop away.
   - Armor: none before level 5, then about 1 in 4 crickets, up to about half at level 10.
   - Eggs: 1 egg every time you finish a level with at least 1 star, plus 1 bonus egg the first time you get 3 stars on a level.
   - Odds: Common 60%, Rare 30%, Super rare 10%. A duck you already have gives +5 Pond Points instead.
   - Egg ducks have their own row in Special ducks and swim in the Duck Pond. Like night ducks, they don't
     count on the leaderboard or toward opening worlds, so luck never decides who's on top.
   Saved with nothing new to worry about: hatched ducks go in S.own as eg_* ids, unopened eggs in S.flags.pest.e,
   so old saves, save codes, Start over and Delete my data all already cover it. */
const PEST_ID="pest", PEST_TIME=30;
const PEST_GOAL=[10,11,12,13,14,15,16,17,18,20];
const pestGoal=L=>PEST_GOAL[L-1]||20;
const pestArmor=L=>L<5?0:Math.min(.55,.25+(L-5)*.06);       /* chance a new cricket wears armor */
const pestSpeed=L=>15+(L-1)*2.8;                             /* how fast crickets run, in % of the screen per second */
const pestMax=L=>Math.min(8,3+Math.floor(L/2));             /* most crickets out at once */
const pestLife=L=>Math.max(3.2,6.2-(L-1)*.3);               /* seconds before a cricket hops away */
const PCH={x:50,y:86};    /* where Chuckin' stands, in % of the field */
const PBURROW={x:84,y:27}; /* Cricket's log, where crickets come from */

/* ---- Chuckin' McDuckin' ----
   Top half chicken (white with the red comb and wattle), bottom half duck (yellow with a duck tail), split by Mitchell's zigzag. */
function toyChuckin(){ const Y="#ffcb2f", Leg="#ff9f43";
  return `<path d="M-14 22 Q-36 22 -46 4 Q-48 -2 -44 -6 Q-38 8 -24 10 Q-18 12 -12 12 Z" fill="${G("#f5b400")}" ${O}/>
  <path d="M-20 18 Q-34 16 -42 4" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M-6 26 V38 M8 26 V38" stroke="${Leg}" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M-6 38 L-12 42 M-6 38 L-6 43 M-6 38 L-1 42 M8 38 L2 42 M8 38 L8 43 M8 38 L13 42" stroke="${Leg}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M-22 0 C-26 -18 -16 -38 4 -38 C22 -38 30 -24 28 -10 C27 8 18 28 -2 28 C-14 28 -20 18 -22 0 Z" fill="${G(Y)}" ${O}/>
  <path d="M-22 0 C-26 -18 -16 -38 4 -38 C22 -38 30 -24 28 -10 L21 -1 L15 -12 L8 1 L1 -11 L-6 2 L-12 -9 Z" fill="${G("#ffffff")}" ${O2}/>
  <path d="M-12 8 Q4 2 16 10 Q10 24 -4 22 Q-14 18 -12 8 Z" fill="${G("#f0a500")}" ${O2}/>
  <path d="M-8 14 Q2 12 10 16" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-width="1.4" stroke-linecap="round"/>
  <ellipse cx="-6" cy="-24" rx="6" ry="2.4" fill="#fff" opacity=".7" transform="rotate(-30 -6 -24)"/>
  <path d="M-9 -35 Q-15 -40 -10 -44 Q-9 -50 -3 -47 Q0 -53 5 -48 Q11 -50 11 -44 Q15 -40 10 -36 Z" fill="${G("#e8423a")}" ${O2}/>
  <ellipse cx="12" cy="-24" rx="3.4" ry="4.2" fill="#1a1a1a"/><circle cx="13.2" cy="-25.6" r="1.5" fill="#fff"/>
  <ellipse cx="19" cy="-15" rx="3.4" ry="2" fill="#ff8fb1" opacity=".7"/>
  <path d="M24 -27 L38 -23 L25 -18 Z" fill="${G("#ff9f43")}" ${O2}/>
  <path d="M25 -18 Q29 -11 25 -8 Q22 -12 23 -18 Z" fill="${G("#e8423a")}" ${O2}/>`; }
/* Chuckin' winding up to chuck: his wing goes up. */
function toyChuckinThrow(){ return toyChuckin()+`<path d="M8 -4 Q20 -18 30 -14 Q24 -4 12 2 Z" fill="${G("#ffffff")}" ${O2}/>`; }

/* ---- The crickets ----
   From Mitchell's drawing: a round shell split down the middle, a few spots, long antennae and thin spiky legs.
   They face right; armor is a shiny metal helmet over the shell. */
function toyCricket(armor,col="#7aa83a"){ const L=`stroke="#3d5220" stroke-width="2.2" stroke-linecap="round" fill="none"`;
  return `<path d="M-6 6 L-12 16 L-16 18 M2 8 L0 18 L-2 20 M8 6 L14 15 L18 16" ${L}/>
  <path d="M-8 -6 L-14 -14 L-18 -14 M0 -8 L0 -17 L-2 -19 M8 -6 L13 -14 L17 -14" ${L}/>
  <path d="M-10 4 Q-22 -2 -26 8 L-20 10" ${L}/><path d="M-10 -4 Q-22 -12 -26 -4 L-20 -2" ${L}/>
  <path d="M18 -4 Q28 -20 40 -22 M18 2 Q30 -6 42 -2" stroke="#3d5220" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  <ellipse cx="-2" cy="0" rx="17" ry="12" fill="${G(armor?"#b7c3d4":col)}" ${armor?`stroke="#4a5668" stroke-width="2.4"`:O2}/>
  ${armor?`<path d="M-17 0 Q-2 -15 15 -2" fill="none" stroke="#e9eef5" stroke-width="2" opacity=".8"/><circle cx="-10" cy="-6" r="1.4" fill="#6f7c8e"/><circle cx="-2" cy="-9" r="1.4" fill="#6f7c8e"/><circle cx="6" cy="-7" r="1.4" fill="#6f7c8e"/><circle cx="-10" cy="6" r="1.4" fill="#6f7c8e"/><circle cx="-2" cy="9" r="1.4" fill="#6f7c8e"/><circle cx="6" cy="7" r="1.4" fill="#6f7c8e"/>`
    :`<circle cx="-8" cy="-6" r="2" fill="#3d5220" opacity=".55"/><circle cx="-4" cy="6" r="1.6" fill="#3d5220" opacity=".55"/>`}
  <path d="M-19 0 H14" stroke="#2f3f18" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="17" cy="0" r="7" fill="${G(armor?"#9aa8ba":"#5f8a2a")}" ${O2}/>
  <circle cx="19" cy="-3" r="1.5" fill="#1a1a1a"/><circle cx="19" cy="3" r="1.5" fill="#1a1a1a"/><circle cx="14" cy="-2" r="1" fill="#2f3f18" opacity=".6"/>`; }
/* Cricket himself: the big cricket boss, with a little bowler hat and a grumpy grin. He watches from his log. */
function toyCricketBoss(){ const L=`stroke="#3a2a52" stroke-width="2.6" stroke-linecap="round" fill="none"`;
  return `<path d="M-10 14 L-16 26 L-20 28 M2 16 L2 28 L0 30 M12 14 L18 24 L22 25" ${L}/>
  <path d="M-14 10 Q-30 4 -34 16 L-28 18" ${L}/>
  <ellipse cx="0" cy="6" rx="22" ry="15" fill="${G("#7a5bb0")}" ${O2}/>
  <path d="M-22 6 H20" stroke="#3a2a52" stroke-width="2" stroke-linecap="round"/>
  <circle cx="-10" cy="-1" r="2.4" fill="#3a2a52" opacity=".5"/><circle cx="-4" cy="12" r="2" fill="#3a2a52" opacity=".5"/><circle cx="8" cy="0" r="2" fill="#3a2a52" opacity=".5"/>
  <circle cx="18" cy="-8" r="12" fill="${G("#8c6cc4")}" ${O2}/>
  <path d="M20 -18 Q24 -38 36 -42 M26 -14 Q38 -28 46 -26" stroke="#3a2a52" stroke-width="2" stroke-linecap="round" fill="none"/>
  <ellipse cx="14" cy="-20" rx="11" ry="2.6" fill="${G("#2b2f3a")}" ${O2}/><path d="M7 -20 Q7 -30 14 -30 Q21 -30 21 -20 Z" fill="${G("#2b2f3a")}" ${O2}/><path d="M7 -22 H21" stroke="#e8423a" stroke-width="2"/>
  <path d="M15 -12 L21 -10 M25 -12 L29 -10" stroke="#1a1a1a" stroke-width="2" stroke-linecap="round"/>
  <circle cx="19" cy="-8" r="2" fill="#1a1a1a"/><circle cx="27" cy="-8" r="2" fill="#1a1a1a"/>
  <path d="M18 -1 Q24 3 29 -2" fill="none" stroke="#1a1a1a" stroke-width="1.8" stroke-linecap="round"/>`; }
const cornKernel=()=>`<path d="M0 -6 Q6 -5 5 1 Q3 7 0 7 Q-3 7 -5 1 Q-6 -5 0 -6 Z" fill="${G("#ffd23f")}" stroke="${INK}" stroke-opacity=".4" stroke-width="1.2"/><ellipse cx="-1.5" cy="-2" rx="1.6" ry="2.4" fill="#fff6c9" opacity=".8"/>`;

/* ---- The mystery duck egg and its 12 ducks ---- */
function mysteryEgg(cr=0,s=1){ const cracks=[``,`<path d="M-6 -6 L-2 -1 L-6 3" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
  `<path d="M-16 4 L-10 -2 L-5 4 L0 -3 L6 3 L11 -2 L16 4" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`];
  return `<g transform="scale(${s})"><path d="M0 -26 C14 -26 21 -6 21 8 C21 22 11 28 0 28 C-11 28 -21 22 -21 8 C-21 -6 -14 -26 0 -26 Z" fill="${G("#fff4dc")}" ${O}/>
   <circle cx="-9" cy="12" r="3" fill="#ffb8dc"/><circle cx="10" cy="16" r="2.4" fill="#8fd0ff"/><circle cx="8" cy="-12" r="2.6" fill="#b8ec8e"/><circle cx="-11" cy="-4" r="2" fill="#ffe066"/><circle cx="13" cy="2" r="1.8" fill="#ffb8dc"/>
   <text x="0" y="12" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="20" fill="${INK}" opacity=".75">?</text>
   <ellipse cx="-8" cy="-14" rx="4" ry="6" fill="#fff" opacity=".7" transform="rotate(20 -8 -14)"/>${cr>=1?cracks[1]:""}${cr>=2?cracks[2]:""}</g>`; }
Object.assign(ACC,{
 pc_shell:()=>`<path d="M-3 -26 Q12 -46 27 -26 L23 -29 L20 -24 L16 -30 L12 -24 L8 -30 L4 -24 L0 -29 Z" fill="${G("#fff4dc")}" ${O2}/><circle cx="7" cy="-36" r="1.6" fill="#ffb8dc"/><circle cx="16" cy="-38" r="1.4" fill="#8fd0ff"/>`,
 pc_hard:()=>`<path d="M-3 -27 Q12 -48 27 -27 Z" fill="${G("#ffd23f")}" ${O2}/><rect x="-6" y="-29" width="36" height="4" rx="2" fill="${G("#f0a500")}" ${O2}/><path d="M12 -44 V-29" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>`,
 pc_comb:()=>`<path d="M2 -29 L0 -40 L7 -36 L11 -45 L16 -36 L23 -40 L21 -29 Z" fill="${G("#e8423a")}" ${O2}/><path d="M26 -8 Q30 -1 26 2 Q23 -2 24 -8 Z" fill="${G("#e8423a")}" ${O2}/>`,
 pc_speck:()=>[[-14,4],[-4,14],[6,8],[-10,-4],[14,-24],[4,-12],[-20,-2],[10,16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#8a5a33" opacity=".55"/>`).join(""),
 pc_yolk:()=>`<circle cx="-4" cy="8" r="9" fill="${G("#ffb627")}" ${O2}/><ellipse cx="-7" cy="5" rx="3" ry="2" fill="#fff6c9" opacity=".8"/>`,
 pc_dots:()=>[[-14,2],[-2,14],[10,6],[-18,12],[2,-2],[14,-26],[6,-14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffffff" opacity=".85"/>`).join(""),
 pc_scram:()=>`<path d="M-2 -30 q2 -8 6 -2 q2 -8 6 0 q4 -7 6 2" fill="none" stroke="${INK}" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/><path d="M-22 -2 l-6 -3 M-24 6 l-7 0 M-20 14 l-6 4" stroke="${INK}" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/><ellipse cx="2" cy="10" rx="8" ry="5" fill="#fff6c9" opacity=".8"/>`,
 pc_fluff:()=>`<path d="M6 -31 q-2 -8 4 -6 q0 -8 6 -3 q4 -6 6 2" fill="${G("#fff2a8")}" ${O2}/>`+[[-18,0],[-8,-6],[0,16],[-16,14]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#fffbe0" opacity=".55"/>`).join(""),
 pc_net:()=>`<path d="M-18 10 L-34 -22" stroke="#a0703f" stroke-width="3" stroke-linecap="round"/><ellipse cx="-36" cy="-30" rx="9" ry="7" fill="#ffffff" fill-opacity=".5" stroke="${INK}" stroke-width="1.6"/><path d="M-43 -30 H-29 M-36 -36 V-24" stroke="${INK}" stroke-opacity=".3" stroke-width="1"/>`,
 pc_pan:()=>ACC.chef()+`<g transform="translate(-30 10) rotate(-20)"><ellipse cx="0" cy="0" rx="10" ry="4" fill="${G("#4a4f5a")}" ${O2}/><ellipse cx="0" cy="-1" rx="5" ry="2" fill="#ffd23f"/><path d="M10 0 H22" stroke="#4a4f5a" stroke-width="3" stroke-linecap="round"/></g>`,
 pc_cosmic:()=>`<ellipse cx="12" cy="-34" rx="16" ry="4" fill="none" stroke="#ffd23f" stroke-width="2.4" opacity=".9"/>`+spark(-30,-24,.8,"#fff6c9")+spark(34,-36,.6,"#ffd23f")+spark(-24,16,.5,"#fff6c9")+[[-10,2],[4,12],[-16,10],[8,-2]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#fff"/>`).join(""),
 pc_golden:()=>spark(-30,-24,.9,"#fff6c9")+spark(36,-34,.7,"#fff6c9")+spark(-26,18,.6,"#ffffff")+`<ellipse cx="-12" cy="-2" rx="7" ry="2.6" fill="#fff" opacity=".6" transform="rotate(-18 -12 -2)"/>`});
const EGGTIER=["","Common","Rare","Super rare"], EGGW=[0,10,7.5,5]; /* odds: 6 x 10 + 4 x 7.5 + 2 x 5 = 100 */
const EGGDUCKS=[
 {id:"eg_speckle",name:"Speckled Duck",t:1,c:{body:"#e9d3a8",wing:"#cfb27c",beak:"#ff8a3d"},acc:"pc_speck"},
 {id:"eg_shell",name:"Shell Hat Duck",t:1,c:{body:"#ffd84a",wing:"#f0a500",beak:"#ff8a3d"},acc:"pc_shell"},
 {id:"eg_sunny",name:"Sunny Side Duck",t:1,c:{body:"#ffffff",wing:"#e8eef5",beak:"#ff8a3d"},acc:"pc_yolk"},
 {id:"eg_hardhat",name:"Hard Hat Duck",t:1,c:{body:"#8fd0ff",wing:"#4fb3ff",beak:"#ff8a3d"},acc:"pc_hard"},
 {id:"eg_scrambled",name:"Scrambled Duck",t:1,c:{body:"#ffe680",wing:"#ffd23f",beak:"#ff8a3d"},acc:"pc_scram"},
 {id:"eg_polka",name:"Polka Dot Duck",t:1,c:{body:"#ff9ec7",wing:"#ff6fa6",beak:"#ff8a3d"},acc:"pc_dots"},
 {id:"eg_chick",name:"Chick-Duck",t:2,c:{body:"#fff2a8",wing:"#ffe066",beak:"#ff9f43"},acc:"pc_fluff"},
 {id:"eg_rooster",name:"Rooster Duck",t:2,c:{body:"#ffffff",wing:"#e0e6ee",beak:"#ffcb2f"},acc:"pc_comb"},
 {id:"eg_bugnet",name:"Bug Net Duck",t:2,c:{body:"#8fe07a",wing:"#5fbf45",beak:"#ff8a3d"},acc:"pc_net"},
 {id:"eg_omelet",name:"Omelet Duck",t:2,c:{body:"#ffcb2f",wing:"#f0a500",beak:"#ff8a3d"},acc:"pc_pan"},
 {id:"eg_golden",name:"Golden Egg Duck",t:3,c:{body:"#ffd23f",wing:"#e0a400",beak:"#ff8a3d"},acc:"pc_golden"},
 {id:"eg_cosmic",name:"Cosmic Yolk Duck",t:3,c:{body:"#3b2a6b",wing:"#5a45a0",beak:"#ffcb2f"},acc:"pc_cosmic"}];
const EGG_BY=Object.fromEntries(EGGDUCKS.map(d=>[d.id,d]));
const eggArt=d=>toyDuck(d.c,d.acc);
/* Kinds of eggs. Each kind has its own ducks and its own pile of unopened eggs (S.flags[kind].e). Pest Control's kind is "pest";
   Bomber Birds adds "bomber" (battle.js). A mini game that gives eggs says which kind with eggs:"...". */
const EGGK={pest:{id:"pest",ducks:EGGDUCKS,art:mysteryEgg,one:"mystery duck egg",title:"Mystery egg ducks",duck:"egg duck",ducksT:"Egg ducks",win:"Win mystery duck eggs in Pest Control.",miss:"Hatch from a mystery egg",
  shell:["#fff4dc","#ffb8dc","#8fd0ff","#b8ec8e"],joins:()=>"It joins your Special ducks and swims in your Duck Pond."}};
const eggF=(k=EGGK.pest)=>{ const f=S.flags[k.id]&&typeof S.flags[k.id]==="object"?S.flags[k.id]:(S.flags[k.id]={}); f.e=Math.max(0,f.e|0); return f; };
const eggCount=k=>eggF(k).e;
const eggGot=(k=EGGK.pest)=>k.ducks.filter(d=>S.own.includes(d.id));
const eggKind=()=>EGGK[(R.g&&R.g.eggs)||"pest"];
BOARD_EXTRA.push(()=>eggGot().length); /* Top Ducks: each egg duck counts once */
const eggIcon2=(s=1,k=EGGK.pest)=>`<svg width="${18*s}" height="${22*s}" viewBox="-23 -28 46 58" aria-hidden="true">${k.art(0)}</svg>`;
function rollEggDuck(k=EGGK.pest){ const tot=k.ducks.reduce((n,d)=>n+EGGW[d.t],0); let r=Math.random()*tot;
  for(const d of k.ducks){ r-=EGGW[d.t]; if(r<0) return d; } return k.ducks[0]; }

/* ---- The game ---- */
MINI.push({id:PEST_ID,n:"Pest Control",star:"Chuckin' McDuckin'",a:()=>toyChuckin(),win:"bob",eggs:"pest",
 d:"Bonk Cricket's crickets with corn. Win mystery duck eggs!",
 how:"Cricket sent his crickets to take over the garden! Tap a cricket and Chuckin' McDuckin' chucks a corn kernel to bonk it away. They get faster every level, and from level 5 some wear armor.",
 goal:L=>`Bonk ${pestGoal(L)} crickets${L>=5?". Armored ones need two taps!":""}`,
 faster:"The crickets run",
 starRule:`Get 1 star to open the next level and win a mystery duck egg. Beat level ${LV} to win Chuckin' McDuckin'!`,
 rules:L=>[["-50 -54 96 100",toyChuckin(),"Tap a cricket. Chuckin' chucks corn and bonks it away."],
  ["-30 -26 74 50",toyCricket(true),"From level 5, armored crickets need two taps: one to knock off the armor, one to bonk."],
  ["-24 -28 48 58",mysteryEgg(0),"Finish a level to win a mystery duck egg. Each one hatches a surprise duck."]],
 art(){ return `<rect x="-10" y="-10" width="420" height="80" fill="${LG("#9fdcff","#dff3ff")}"/>${cloud(200,30,.7)}${cloud(330,22,.5)}
  <path d="M-10 64 H410 V310 H-10 Z" fill="${LG("#a8e07e","#5fb244")}"/>
  <g ${N}>${Array.from({length:16},(_,i)=>`<rect x="${-6+i*27}" y="40" width="12" height="34" rx="4" fill="${G("#f3dcb4")}" ${O2}/>`).join("")}<rect x="-10" y="50" width="420" height="7" rx="3" fill="${G("#f3dcb4")}" ${O2}/></g>
  <g ${N} opacity=".18">${Array.from({length:10},(_,i)=>`<rect x="${-10+i*44}" y="74" width="22" height="236" fill="#ffffff"/>`).join("")}</g>
  <g ${N}>${[[150,110],[250,140],[170,200],[230,250],[130,270],[270,96],[200,160],[120,170],[280,210],[60,120],[340,150],[40,230],[360,260]].map(([x,y],i)=>
    i%3===0?`<g transform="translate(${x} ${y})"><circle r="4" fill="#fff"/><circle cx="6" r="4" fill="#fff"/><circle cx="3" cy="-5" r="4" fill="#fff"/><circle cx="3" cy="-1" r="2.6" fill="#ffd23f"/></g>`
    :i%3===1?`<path d="M${x-6} ${y} q3 -10 4 0 q2 -12 4 0 q3 -9 4 0" fill="none" stroke="#3f9a35" stroke-width="2" stroke-linecap="round"/>`
    :`<g transform="translate(${x} ${y})"><circle cx="-3" r="3.6" fill="#7fd04e"/><circle cx="3" r="3.6" fill="#7fd04e"/><circle cy="-4" r="3.6" fill="#7fd04e"/></g>`).join("")}
  <g transform="translate(200 262)"><ellipse cx="0" cy="8" rx="46" ry="12" fill="${G("#c89260")}" ${O}/><ellipse cx="0" cy="4" rx="38" ry="8" fill="#e7c08a"/>
   ${[[-20,2],[-8,6],[6,3],[18,6],[-2,0],[12,0]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.7)">${cornKernel()}</g>`).join("")}</g></g>`; },
 setup(L){ Object.assign(R,{left:PEST_TIME,spawn:.6,bugs:[],ch:0,talk:3+Math.random()*3});
  $("scrEgg").classList.add("pesty"); $("fieldArt").setAttribute("preserveAspectRatio","xMidYMid slice"); /* fill an upright phone, like Wild Goose Chase */
  R.boss=document.createElement("div"); R.boss.className="mob pboss"; R.boss.innerHTML=sv("-40 -50 96 84",`<ellipse cx="2" cy="30" rx="40" ry="10" fill="#7a4523" opacity=".25"/><g transform="translate(0 20)"><rect x="-38" y="-4" width="76" height="22" rx="11" fill="${G("#a0703f")}" ${O}/><ellipse cx="-38" cy="7" rx="8" ry="11" fill="${G("#c89260")}" ${O2}/><ellipse cx="-38" cy="7" rx="4" ry="6" fill="#5e3418"/></g><g class="bob">${toyCricketBoss()}</g>`);
  field.appendChild(R.boss); place2(R.boss,PBURROW.x,PBURROW.y);
  R.chk=document.createElement("div"); R.chk.className="mob pchuck"; R.chk.innerHTML=sv("-50 -54 96 100",`<g class="bob">${toyChuckin()}</g>`); field.appendChild(R.chk); place2(R.chk,PCH.x,PCH.y);
  flush(); },
 hud(){ hud(`<svg width="22" height="16" viewBox="-28 -22 72 44" aria-hidden="true">${toyCricket(false)}</svg>${R.score}`,`Goal ${pestGoal(R.L)}`); },
 tick(dt){ const L=R.L, ar=pestAR(), el=PEST_TIME-R.left;
  if(R.ch>0){ R.ch-=dt; if(R.ch<=0) R.chk.innerHTML=sv("-50 -54 96 100",`<g class="bob">${toyChuckin()}</g>`); }
  R.talk-=dt; if(R.talk<=0){ R.talk=5+Math.random()*4; floatText(PBURROW.x,PBURROW.y-12,["Chirp chirp!","Get that corn!","Go, crickets!","Hop to it!"][Math.floor(Math.random()*4)]); }
  R.spawn-=dt;
  if(R.spawn<=0){ if(R.bugs.filter(b=>!b.gone).length<pestMax(L)) this.spawn(); R.spawn=Math.max(.45,1.15-(L-1)*.06-el*.006)*(0.8+Math.random()*.4); }
  for(const c of R.bugs){ if(c.gone) continue;
    c.life-=dt; c.turn-=dt;
    if(c.hop>0) c.hop-=dt;
    if(c.life<=0&&!c.leave){ c.leave=true; c.a=c.x<50?Math.PI:0; c.b.classList.add("leave"); }
    if(!c.leave&&c.turn<=0){ c.turn=.5+Math.random()*.9; c.a+=(Math.random()-.5)*2.2; if(Math.random()<.25+L*.03){ c.hop=.28; c.b.classList.remove("hopping"); void c.b.offsetWidth; c.b.classList.add("hopping"); } }
    const v=c.sp*(c.hop>0?2.1:1)*(c.leave?1.5:1);
    c.x+=Math.cos(c.a)*v*dt; c.y+=Math.sin(c.a)*v*dt/ar;
    if(!c.leave){
      if(c.x<6){ c.x=6; c.a=Math.PI-c.a; } else if(c.x>94){ c.x=94; c.a=Math.PI-c.a; }
      if(c.y<22){ c.y=22; c.a=-c.a; } else if(c.y>90){ c.y=90; c.a=-c.a; } }
    else if(c.x<-10||c.x>110){ c.gone=true; c.b.remove(); continue; }
    c.b.querySelector("svg").style.transform=Math.cos(c.a)<0?"scaleX(-1)":"";
    place2(c.b,c.x,c.y); }
  R.bugs=R.bugs.filter(c=>!c.gone); },
 spawn(){ const L=R.L, armor=Math.random()<pestArmor(L);
  const c={x:PBURROW.x-4,y:PBURROW.y+6,a:Math.PI*(.55+Math.random()*.6),sp:pestSpeed(L)*(0.85+Math.random()*.3),turn:.4,hop:0,life:pestLife(L)*(0.85+Math.random()*.3),armor,leave:false,gone:false,last:0};
  const b=document.createElement("button"); b.type="button"; b.className="mob pbug"+(armor?" armored":""); b.setAttribute("aria-label",armor?"Armored cricket, tap twice":"Cricket, tap to bonk it");
  b.innerHTML=sv("-30 -26 74 50",toyCricket(armor));
  b.addEventListener("pointerdown",e=>{ e.preventDefault(); bonkBug(c); });
  b.addEventListener("click",e=>{ if(e.detail===0) bonkBug(c); }); /* keyboard taps; finger and mouse taps already counted on pointerdown */
  field.appendChild(b); c.b=b; place2(b,c.x,c.y); R.bugs.push(c); flush(); },
 stars(){ return starsFor(R.score,pestGoal(R.L)); },
 result(s){ return `Chuckin' bonked ${R.score} cricket${R.score===1?"":"s"}.${s<3?` Bonk ${pestGoal(R.L)} for 3 stars.`:""}`; },
 stop(){ $("fieldArt").removeAttribute("preserveAspectRatio"); $("scrEgg").classList.remove("pesty"); },
 reward:"He can't wait to chuck corn at more crickets."});
MG_BY[PEST_ID]=MINI[MINI.length-1];

function pestAR(){ const r=field.getBoundingClientRect(); return r.width>0&&r.height>0?r.height/r.width:.75; }
/* Chuckin' chucks a corn kernel at the cricket you tapped. */
function chuckAt(x,y){ R.chk.innerHTML=sv("-50 -54 96 100",toyChuckinThrow()); R.ch=.25;
  R.chk.style.transform=`translate(-50%,-50%)${x<PCH.x?" scaleX(-1)":""}`;
  const k=document.createElement("div"); k.className="mob pkern"; k.innerHTML=sv("-8 -8 16 16",cornKernel()); field.appendChild(k); place2(k,PCH.x+(x<PCH.x?-4:4),PCH.y-8);
  void k.offsetWidth; place2(k,x,y); setTimeout(()=>k.remove(),reduce?60:180); tone(500,900,.06,"triangle",.08); }
function bonkBug(c){ if(!R.run||c.gone||c.out) return;
  const now=performance.now(); if(now-c.last<70) return; c.last=now; /* one tap only counts once */
  chuckAt(c.x,c.y);
  if(c.armor){ c.armor=false; c.b.classList.remove("armored"); c.b.setAttribute("aria-label","Cricket, armor off! Tap to bonk it");
    c.b.innerHTML=sv("-30 -26 74 50",toyCricket(false)); c.b.querySelector("svg").style.transform=Math.cos(c.a)<0?"scaleX(-1)":"";
    const bits=document.createElement("div"); bits.className="mob parmor"; bits.innerHTML=sv("-20 -14 40 28",`<path d="M-17 0 Q-2 -15 15 -2 L12 2 Q-2 -9 -14 4 Z" fill="${G("#b7c3d4")}" ${O2}/>`); field.appendChild(bits); place2(bits,c.x,c.y); setTimeout(()=>bits.remove(),600);
    tone(1200,900,.05,"square",.06); tone(1500,1100,.06,"square",.05,.05); floatText(c.x,c.y-8,"Clank!"); c.turn=0; c.hop=.3; flush(); return; }
  c.out=true; R.score++; pop(); c.gone=true;
  c.b.classList.add("bonked"); c.b.style.pointerEvents="none"; place2(c.b,c.x+(c.x<50?-30:30),c.y-30); setTimeout(()=>c.b.remove(),520);
  if(R.score%4===0) floatText(c.x,c.y-8,["Bonk!","Boing!","Bye bugs!","Chuck it!"][Math.floor(Math.random()*4)]); }

/* ---- Eggs from playing ----
   Wraps the shared end-of-round card for games that give eggs: works out the eggs before the card is drawn, then adds an egg line and a Hatch button. */
{ const end0=endMini; endMini=function(){ const g=R.g;
    if(!g||!EGGK[g.eggs]) return end0();
    const k=EGGK[g.eggs], L=R.L, s=g.stars(), old=mgOf(g.id).stars[L]|0;
    const n=s>0?1+(s===3&&old<3?1:0):0;
    if(n){ eggF(k).e+=n; }
    end0();
    if(n){ const row=$("eCover").querySelector(".row");
      if(row){ row.insertAdjacentHTML("beforebegin",`<div class="pegg"><svg viewBox="-24 -28 48 58" aria-hidden="true"><g class="pwob">${k.art(0)}</g></svg><b>+${n} ${k.one}${n>1?"s":""}!</b>${n>1?`<small>Bonus egg for your first 3 stars on this level.</small>`:""}</div>`);
        row.insertAdjacentHTML("afterbegin",`<button class="go pgo" id="eHatch" type="button">Hatch ${eggCount(k)>1?`(${eggCount(k)})`:"it"}!</button>`);
        $("eHatch").addEventListener("click",()=>openHatch(k)); } flush(); }
    else save(); }; }
/* The level list gets an Eggs button too, so eggs can be hatched any time. */
{ const pick0=levelPick; levelPick=function(){ const r=pick0(); if(R.g&&EGGK[R.g.eggs]){ const k=EGGK[R.g.eggs], row=$("eCover").querySelector(".row");
      if(row){ row.insertAdjacentHTML("beforeend",`<button class="go ghost" id="eEggsBtn" type="button">Eggs${eggCount(k)?` (${eggCount(k)})`:""}</button>`); $("eEggsBtn").addEventListener("click",()=>openEggDucks(k)); } }
    return r; }; }

/* ---- Hatching ----
   Tap the egg three times: it wobbles, cracks, cracks more, then out pops a duck. The egg is only used up when it hatches. */
function openHatch(k=EGGK.pest){ const e=eggCount(k);
  if(!e){ openEggDucks(k); return; }
  let taps=0; const One=k.one[0].toUpperCase()+k.one.slice(1);
  openSheet(`<div class="phatch"><p class="phsay" id="phSay">You have ${e} ${k.one}${e>1?"s":""}. Tap the egg to hatch it!</p>
    <button type="button" class="phegg" id="phEgg" aria-label="${One}. Tap to crack it."><svg viewBox="-34 -40 68 76" aria-hidden="true"><g class="pwob" id="phArt">${k.art(0)}</g></svg></button>
    <div id="phOut"></div></div>`,One);
  $("phEgg").addEventListener("click",()=>{ if(taps>=3) return; taps++;
    const art=$("phArt"); if(taps<3){ art.innerHTML=k.art(taps); art.classList.remove("pshake"); void art.getBoundingClientRect(); art.classList.add("pshake"); tone(300+taps*140,200+taps*140,.08,"triangle",.1); $("phSay").textContent=taps===1?"It's moving! Tap again!":"Almost! One more tap!"; flush(); return; }
    hatchNow(k); }); }
function hatchNow(k=EGGK.pest){ const f=eggF(k); if(f.e<=0){ openEggDucks(k); return; }
  const d=rollEggDuck(k), isNew=!S.own.includes(d.id), sh=k.shell;
  f.e--; if(isNew) S.own.push(d.id); else S.pts+=5; save();
  if(isNew){ fanfare(); if(d.t===3) setTimeout(()=>[1046,1318,1568,2093].forEach((x,i)=>tone(x,x*1.02,.16,"sine",.11,i*.07)),520); } else { quack(); }
  const left=f.e;
  $("phEgg").outerHTML=`<div class="phpop t${d.t}"><svg viewBox="-46 -56 92 92" aria-hidden="true"><g class="phduck"><g class="bob">${eggArt(d)}</g></g><g transform="translate(0 26)"><path d="M-26 0 L-20 -7 L-13 0 L-6 -8 L1 0 L8 -8 L15 0 L21 -7 L27 0 Q26 14 0 15 Q-26 14 -26 0 Z" fill="${G(sh[0])}" ${O}/><circle cx="-12" cy="7" r="2.4" fill="${sh[1]}"/><circle cx="12" cy="8" r="2" fill="${sh[2]}"/><circle cx="2" cy="10" r="1.8" fill="${sh[3]}"/></g></svg></div>`;
  $("phSay").innerHTML=isNew?`<b>${d.t===3?"WOW! ":""}It's ${d.noThe?"":"the "}${d.name}!</b>`:`<b>Another ${d.name}!</b>`;
  $("phOut").innerHTML=`<span class="tier pt${d.t}">${EGGTIER[d.t]}</span>
    <p>${isNew?`New ${k.duck}! ${k.joins(d)} ${k.ducksT}: ${eggGot(k).length} of ${k.ducks.length}.`:`You already have this one, so it gives you ${PP}+5 Pond Points instead.`}</p>
    <span class="row">${left?`<button class="go" type="button" id="phAgain">Hatch another (${left})</button>`:""}<button class="go${left?" ghost":""}" type="button" id="phAll">${k.ducksT}</button>${k.pond?`<button class="go ghost" type="button" id="phPond">See the pond</button>`:""}</span>`;
  flush();
  if(left) $("phAgain").addEventListener("click",()=>openHatch(k));
  $("phAll").addEventListener("click",()=>openEggDucks(k));
  if(k.pond) $("phPond").addEventListener("click",()=>openPond());
  refreshEggCover(); }
/* Keep the Hatch button on the game's card up to date after hatching from the sheet. */
function refreshEggCover(){ const n=eggCount(eggKind()), b=$("eHatch"); if(b){ if(n) b.textContent=`Hatch${n>1?` (${n})`:" it"}!`; else b.remove(); }
  const e=$("eEggsBtn"); if(e) e.textContent=`Eggs${n?` (${n})`:""}`; }

/* ---- The egg duck collections ---- */
function eggCards(k=EGGK.pest){ return k.ducks.map(d=>{ const got=S.own.includes(d.id);
  return got?`<div class="card"><svg viewBox="-42 -50 86 82" aria-hidden="true">${eggArt(d)}</svg><span class="tier pt${d.t}">${EGGTIER[d.t]}</span><b>${d.name}</b>${d.w?`<small>${d.w}</small>`:""}</div>`
   :`<div class="card miss"><svg viewBox="-42 -50 86 82" aria-hidden="true"><g opacity=".3">${toyDuck(GHOST)}</g><text x="2" y="4" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="22" fill="${INK}" opacity=".55">?</text></svg><span class="tier pt${d.t}">${EGGTIER[d.t]}</span><small>${k.miss}</small></div>`; }).join(""); }
function eggSection(k=EGGK.pest){ const e=eggCount(k), n=eggGot(k).length;
  return `<h4 class="shhead pehead">${eggIcon2(1,k)}${k.title}: ${n} of ${k.ducks.length}</h4>
   <p class="note">${e?`You have ${e} egg${e>1?"s":""} to hatch.`:k.win} Every egg is pure luck: Common 60%, Rare 30%, Super rare 10%.</p>
   ${e?`<button type="button" class="go small pgo" data-hatch="${k.id}">Hatch an egg (${e})</button>`:""}
   <div class="cards">${eggCards(k)}</div>`; }
function openEggDucks(k=EGGK.pest){ openSheet(`<div class="pcoll">${eggSection(k)}</div>`,k.title); wireHatch(); refreshEggCover(); }
function wireHatch(){ $("sheet").querySelectorAll("[data-hatch]").forEach(b=>b.addEventListener("click",()=>openHatch(EGGK[b.dataset.hatch]))); }
/* Special ducks: an egg duck row at the bottom. It has its own count, so the Special ducks total and the leaderboard stay the same. */
{ const spec0=openSpecial; openSpecial=function(){ const r=spec0(), c=$("sheet").querySelector(".cards");
    if(c) Object.values(EGGK).reverse().forEach(k=>{ const m=MINI.find(x=>x.eggs===k.id); if(m&&(eggGot(k).length||eggCount(k)||starWon(m)||mgOf(m.id).lvl>1)){ c.insertAdjacentHTML("afterend",eggSection(k)); } }); wireHatch(); flush();
    return r; }; }
/* The Duck Pond: hatched egg ducks swim too. */
if(typeof POND_EXTRA!=="undefined") POND_EXTRA.push(()=>eggGot().map(d=>({key:d.id,name:d.name,tier:d.t===3?"Shiny":d.t===2?"Rare":"Egg",art:()=>eggArt(d)})));
