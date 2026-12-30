/* ---------- Battle mystery eggs, battle ducks and the Battle Cove in the Duck Pond (Dec 30) ----------
   Win battle mystery eggs in Bomber Birds. Each one hatches one of 12 battle ducks, with the same odds as the other mystery eggs.
   Battle ducks live in the Duck Pond. In most of the pond they just swim. Your first one makes the pond bigger: a little bay,
   the Battle Cove, opens in the back. Two battle ducks at a time swim up there, pull out their silly weapons and battle.
   Everything they carry is soft or silly (pool noodles, pillows, a feather). Nobody gets hurt: the duck that loses gets
   soaked, laughs and swims off. Battles are only for fun, so they don't give or take Pond Points.
   With only one battle duck, it practices on a floating barrel.
   A pond with no battle ducks is exactly the same as before: no cove, nothing moved.
   Names, weapons and outfits are guesses for Mitchell to check. To change one, edit BATTLEDUCKS.
   Saved with nothing new to worry about: ducks go in S.own as bd_* ids, unopened eggs in S.flags.bomber.e. */

/* The egg: dark red with a gold zigzag, a chin strap helmet and a question mark. */
function battleEgg(cr=0){ const cracks=["",`<path d="M-9 10 L-4 15 L-9 20" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,`<path d="M-19 14 L-12 8 L-6 14 L0 7 L6 13 L12 8 L19 14" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`];
  return `<path d="M0 -26 C14 -26 21 -6 21 8 C21 22 11 28 0 28 C-11 28 -21 22 -21 8 C-21 -6 -14 -26 0 -26 Z" fill="${G("#c93a4a")}" ${O}/>
   <path d="M-20.5 2 L-14 -4 L-7 3 L0 -4 L7 3 L14 -4 L20.5 2 L21 9 L14 3 L7 10 L0 3 L-7 10 L-14 3 L-21 9 Z" fill="${G("#ffcb2f")}" ${O2}/>
   <path d="M-18 -8 Q-15 -31 0 -31 Q15 -31 18 -8 Q0 -14 -18 -8 Z" fill="${G("#9aa8ba")}" ${O2}/><path d="M-19 -8 Q0 -15 19 -8" fill="none" stroke="#5b6b80" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="-32" r="3" fill="${G("#ffcb2f")}" ${O2}/><ellipse cx="-7" cy="-22" rx="3" ry="4.6" fill="#fff" opacity=".6" transform="rotate(24 -7 -22)"/>
   <text x="0" y="24" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="16" fill="#fff"${cr>1?' opacity="0"':""}>?</text>${cr>=1?cracks[1]:""}${cr>=2?cracks[2]:""}`; }

/* What each duck pulls out. Drawn pointing right from the duck's wing at 0,0.
   how: "swing" ducks lunge in and bop, "shoot" ducks stay back and fire. bit: what flies off when it lands. */
const BWEAP={
 noodle:{n:"pool noodle",how:"swing",bit:"drop",art:()=>`<path d="M-4 0 Q18 -7 32 0 T58 -4" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="12" stroke-linecap="round"/><path d="M-4 0 Q18 -7 32 0 T58 -4" fill="none" stroke="#ff6fa6" stroke-width="9.6" stroke-linecap="round"/><path d="M0 -3 Q18 -9 32 -3" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.4" stroke-linecap="round"/><circle cx="58" cy="-4" r="2" fill="#b83a72"/>`},
 pillow:{n:"fluffy pillow",how:"swing",bit:"feather",art:()=>`<path d="M8 -15 Q24 -10 42 -16 Q38 0 43 15 Q25 10 8 15 Q12 0 8 -15 Z" fill="${G("#ffffff")}" ${O}/><path d="M14 -9 Q25 -6 36 -10 M14 9 Q25 6 36 9" fill="none" stroke="#8fd0ff" stroke-width="2.6" stroke-linecap="round"/>`},
 squirt:{n:"giant squirter",how:"shoot",bit:"drop",art:()=>`<rect x="-6" y="0" width="9" height="13" rx="3" fill="${G("#ff9f43")}" ${O2}/><rect x="-10" y="-9" width="36" height="12" rx="5" fill="${G("#3fb86a")}" ${O}/><rect x="-6" y="-19" width="20" height="11" rx="5" fill="#8fd9ff" ${O2}/><path d="M-3 -14 q7 -3 14 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="25" y="-7" width="13" height="7" rx="2.5" fill="${G("#ffcb2f")}" ${O2}/>`},
 plunger:{n:"trusty plunger",how:"swing",bit:"drop",art:()=>`<rect x="-6" y="-3" width="40" height="6" rx="3" fill="${G("#d29a5f")}" ${O2}/><path d="M33 -5 Q38 -15 46 -15 V15 Q38 15 33 5 Z" fill="${G("#e8423a")}" ${O}/><path d="M46 -16 V16" stroke="#a82a24" stroke-width="4" stroke-linecap="round"/>`},
 baguette:{n:"stale baguette",how:"swing",bit:"crumb",art:()=>`<path d="M-4 -5 Q24 -13 52 -5 Q58 0 52 5 Q24 11 -4 5 Q-9 0 -4 -5 Z" fill="${G("#dfa050")}" ${O}/>${[6,18,30,42].map(x=>`<path d="M${x} -7 l5 9" stroke="#fff0cf" stroke-width="3.4" stroke-linecap="round"/>`).join("")}`},
 banana:{n:"boomerang banana",how:"shoot",bit:"banana",art:()=>`<path d="M-2 4 Q14 12 28 -2 Q34 -9 32 -16 L28 -17 Q26 -7 16 -3 Q6 0 -3 -2 Z" fill="${G("#ffd23f")}" ${O}/><path d="M28 -17 l1 -5 h3 l0 6 Z" fill="#7a5a2a"/><path d="M4 3 Q16 5 25 -5" fill="none" stroke="#c99a10" stroke-width="1.6" stroke-linecap="round"/>`},
 bubble:{n:"bubble axe",how:"swing",bit:"bubble",art:()=>`<rect x="-6" y="-2.6" width="44" height="5.4" rx="2.6" fill="${G("#8e7bd0")}" ${O2}/>${[[36,-13,11],[36,12,10],[46,0,8],[26,-18,5],[27,17,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#c9f0ff" fill-opacity=".85" stroke="#6fb8e8" stroke-width="1.8"/><circle cx="${x-r*.35}" cy="${y-r*.4}" r="${r*.24}" fill="#fff"/>`).join("")}`},
 feather:{n:"tickle feather",how:"swing",bit:"feather",art:()=>`<path d="M4 0 Q22 -17 58 -9 Q46 9 22 9 Q12 8 4 0 Z" fill="${G("#b48cff")}" ${O}/><path d="M-6 0 Q20 -2 54 -8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><path d="M20 -2 l-3 -7 M30 -3 l-2 -8 M40 -5 l-1 -7 M22 -1 l4 7 M32 -3 l5 7" stroke="#8a5fd0" stroke-width="1.6" stroke-linecap="round"/>`},
 sling:{n:"water balloon sling",how:"shoot",bit:"balloon",art:()=>`<path d="M-2 10 L6 -2 M6 -2 Q4 -14 14 -18 M6 -2 Q18 -1 24 -10" fill="none" stroke="#6e4423" stroke-width="8" stroke-linecap="round"/><path d="M-2 10 L6 -2 M6 -2 Q4 -14 14 -18 M6 -2 Q18 -1 24 -10" fill="none" stroke="#b98350" stroke-width="5" stroke-linecap="round"/><g class="bammo">${balloonBit(1.2,24,-22)}</g>`},
 noodles:{n:"spaghetti lasso",how:"swing",bit:"noodle",art:()=>`<path d="M-4 2 Q12 10 22 -2 M22 -2 C22 -20 58 -20 58 -4 C58 11 26 12 22 -2" fill="none" stroke="#b8862a" stroke-width="7" stroke-linecap="round"/><path d="M-4 2 Q12 10 22 -2 M22 -2 C22 -20 58 -20 58 -4 C58 11 26 12 22 -2" fill="none" stroke="#ffe08a" stroke-width="4.4" stroke-linecap="round"/><circle cx="23" cy="-1" r="6.4" fill="${G("#9a4a2a")}" ${O2}/><path d="M18 -3 q5 -4 10 0" stroke="#e8423a" stroke-width="3" fill="none" stroke-linecap="round"/>`},
 confetti:{n:"confetti cannon",how:"shoot",bit:"confetti",art:()=>`<path d="M-8 -6 L34 -15 V15 L-8 6 Z" fill="${G("#ffcb2f")}" ${O}/><path d="M4 -8.6 V8.6 M18 -11.6 V11.6" stroke="#e8423a" stroke-width="5"/><ellipse cx="34" cy="0" rx="5.4" ry="15.4" fill="#7a2a5a" ${O2}/><circle cx="35" cy="-6" r="2.2" fill="#8fd0ff"/><circle cx="34" cy="2" r="2.2" fill="#7fd04e"/><circle cx="36" cy="8" r="2" fill="#ff9ec7"/>`},
 glove:{n:"springy glove",how:"swing",bit:"star",art:()=>`<path d="M-4 0 L2 -7 L8 7 L14 -7 L20 7 L26 -7 L31 0" fill="none" stroke="#5b6b80" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><path d="M30 -8 Q30 -16 42 -16 Q58 -15 57 0 Q57 14 42 14 Q31 14 31 6 Z" fill="${G("#e8423a")}" ${O}/><path d="M36 -13 Q44 -22 50 -14 Q50 -7 42 -6" fill="${G("#e8423a")}" ${O2}/><rect x="27" y="-8" width="7" height="16" rx="3" fill="#fff" ${O2}/>`}};
function balloonBit(s=1,x=0,y=0){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -8 Q8 -8 8 1 Q7 9 0 9 Q-7 9 -8 1 Q-8 -8 0 -8 Z" fill="${G("#4fb3ff")}" ${O2}/><path d="M-2 -8 L2 -8 L1 -11 H-1 Z" fill="#2387d9"/><ellipse cx="-3" cy="-2" rx="1.8" ry="3" fill="#fff" opacity=".75"/></g>`; }
/* Little things that fly in a battle */
const BBIT={drop:()=>`<path d="M0 -8 Q7 1 0 6 Q-7 1 0 -8 Z" fill="#8fd9ff" stroke="#2f8fd6" stroke-width="1.4"/>`,
 feather:()=>`<path d="M-8 3 Q0 -7 9 -4 Q4 5 -8 3 Z" fill="#fff" stroke="${INK}" stroke-opacity=".35" stroke-width="1.2"/>`,
 crumb:()=>`<path d="M-4 -3 L3 -4 L5 2 L-2 4 Z" fill="#dfa050" stroke="#a8702a" stroke-width="1.2"/>`,
 banana:()=>`<path d="M-9 -3 Q0 8 9 -5 L6 -8 Q0 0 -8 -6 Z" fill="#ffd23f" stroke="#a87f10" stroke-width="1.4"/>`,
 bubble:()=>`<circle r="6" fill="#d9f5ff" fill-opacity=".8" stroke="#6fb8e8" stroke-width="1.6"/><circle cx="-2" cy="-2" r="1.5" fill="#fff"/>`,
 balloon:()=>balloonBit(.9),
 noodle:()=>`<path d="M-8 0 q4 -6 8 0 t8 0" fill="none" stroke="#e0b04a" stroke-width="3.4" stroke-linecap="round"/>`,
 confetti:i=>`<rect x="-4" y="-3" width="8" height="6" rx="1" fill="${["#ff6fa6","#8fd0ff","#7fd04e","#ffcb2f","#b48cff"][i%5]}" transform="rotate(${i*37})"/>`,
 star:()=>spark(0,0,.8)};

/* ---- Outfits ---- */
Object.assign(ACC,{
 bd_knight:()=>`<path d="M-4 -20 Q-4 -40 12 -40 Q28 -40 29 -22 L23 -27 H6 L4 -8 Q-4 -10 -4 -20 Z" fill="${G("#b7c3d4")}" ${O2}/><path d="M6 -28 H27" stroke="#5b6b80" stroke-width="2.6" stroke-linecap="round"/><path d="M12 -40 Q4 -56 -12 -48 Q-2 -46 4 -36 Z" fill="${G("#e8423a")}" ${O2}/>`,
 bd_sleep:()=>`<path d="M-3 -26 Q0 -44 16 -42 Q-4 -56 -22 -38 Q-10 -40 -4 -26 Z" fill="${G("#8f86d9")}" ${O2}/><circle cx="-23" cy="-37" r="4.6" fill="#fff" ${O2}/><ellipse cx="11" cy="-29" rx="16" ry="4.4" fill="#fff" ${O2}/><circle cx="2" cy="-42" r="1.6" fill="#ffe066"/><circle cx="-8" cy="-43" r="1.4" fill="#ffe066"/>`,
 bd_cap:()=>`<path d="M-4 -26 Q-2 -42 13 -42 Q27 -41 28 -27 Z" fill="${G("#3fb86a")}" ${O2}/><path d="M20 -29 Q38 -32 44 -25 Q32 -23 20 -25 Z" fill="${G("#2f8f50")}" ${O2}/><circle cx="12" cy="-42" r="2.2" fill="#ffcb2f"/><path d="M8 -36 Q12 -40 15 -34 Q12 -29 8 -33 Z" fill="#8fd9ff"/>`,
 bd_wrench:()=>`<path d="M-4 -26 Q-4 -40 12 -41 Q28 -40 28 -26 Q12 -31 -4 -26 Z" fill="${G("#4f8fff")}" ${O2}/><path d="M22 -29 Q34 -31 38 -26 Q30 -24 22 -26 Z" fill="${G("#2f6ad8")}" ${O2}/><circle cx="13" cy="-35" r="4" fill="#fff" ${O2}/><path d="M11.6 -32.6 V-37.4 H13.6 a1.4 1.4 0 0 1 0 3 H11.6" fill="none" stroke="#2f6ad8" stroke-width="1.5" stroke-linejoin="round"/><path d="M27 -9 Q33 -5 38 -9 Q34 -2 28 -4 Z" fill="${G("#5a3a22")}"/>`,
 bd_musk:()=>`<path d="M-14 -27 Q4 -38 14 -34 Q30 -36 40 -28 Q14 -22 -14 -27 Z" fill="${G("#7a4bc0")}" ${O2}/><path d="M0 -32 Q2 -45 13 -45 Q25 -45 26 -32 Q12 -36 0 -32 Z" fill="${G("#7a4bc0")}" ${O2}/><path d="M4 -34 Q-10 -56 -26 -44 Q-12 -44 -4 -32 Z" fill="${G("#ffffff")}" ${O2}/><path d="M1 -34 Q13 -38 26 -33" fill="none" stroke="#ffcb2f" stroke-width="2.6"/>`,
 bd_ninja:()=>`<path d="M-4 -28 Q11 -34 28 -27 L28 -20 Q11 -27 -4 -20 Z" fill="${G("#e8423a")}" ${O2}/><path d="M-3 -25 L-19 -33 L-16 -25 L-24 -20 L-3 -21 Z" fill="${G("#e8423a")}" ${O2}/>`,
 bd_viking:()=>`<path d="M-4 -25 Q-3 -43 12 -43 Q27 -43 28 -25 Q12 -30 -4 -25 Z" fill="${G("#9aa8ba")}" ${O2}/><path d="M-1 -33 Q-14 -34 -14 -49 Q-6 -42 2 -40 Z M25 -33 Q38 -34 38 -49 Q30 -42 22 -40 Z" fill="${G("#fff4dc")}" ${O2}/><path d="M12 -43 V-28" stroke="#5b6b80" stroke-width="3"/><path d="M-4 -25 Q12 -31 28 -25" fill="none" stroke="#c98a2e" stroke-width="3.4" stroke-linecap="round"/>`,
 bd_glad:()=>`<path d="M-4 -18 Q-6 -41 12 -41 Q28 -41 28 -26 H8 V-10 Q-2 -10 -4 -18 Z" fill="${G("#e0a526")}" ${O2}/><path d="M-10 -26 Q-10 -53 12 -53 Q30 -53 32 -38 Q24 -43 12 -42 Q-2 -42 -4 -26 Z" fill="${G("#8e5bd0")}" ${O2}/><path d="M-4 -36 L-9 -40 M4 -42 L2 -50 M14 -42 L16 -51 M23 -41 L28 -47" stroke="#5e3a9a" stroke-width="1.8" stroke-linecap="round"/>`,
 bd_scout:()=>`<ellipse cx="12" cy="-29" rx="25" ry="5" fill="${G("#c9a06a")}" ${O2}/><path d="M0 -30 Q2 -45 12 -45 Q22 -45 25 -30 Q12 -27 0 -30 Z" fill="${G("#d8b27c")}" ${O2}/><path d="M0 -31 Q12 -27 25 -31" fill="none" stroke="#3f8f50" stroke-width="3.4"/><path d="M-4 -3 Q10 6 22 -1 L14 11 Z" fill="${G("#ff6f61")}" ${O2}/>`,
 bd_cow:()=>`<path d="M-18 -30 Q-14 -38 -6 -30 Q12 -24 30 -30 Q38 -38 42 -31 Q30 -21 12 -22 Q-8 -21 -18 -30 Z" fill="${G("#a0672f")}" ${O2}/><path d="M-2 -29 Q-2 -48 7 -46 Q12 -42 17 -46 Q26 -48 26 -29 Q12 -24 -2 -29 Z" fill="${G("#a0672f")}" ${O2}/><path d="M-2 -31 Q12 -26 26 -31" fill="none" stroke="#ffe08a" stroke-width="3"/><circle cx="12" cy="-29" r="3" fill="#e8423a"/>`,
 bd_general:()=>`<path d="M-16 -28 Q-10 -50 12 -50 Q34 -50 40 -28 Q26 -37 12 -34 Q-2 -37 -16 -28 Z" fill="${G("#d63f86")}" ${O2}/><path d="M-15 -29 Q-9 -49 12 -49 Q33 -49 39 -29" fill="none" stroke="#ffcb2f" stroke-width="2.8"/><circle cx="12" cy="-41" r="4.6" fill="${G("#ffcb2f")}" ${O2}/><path d="M-22 4 l-6 -4 M-24 8 l-7 0" stroke="#ffcb2f" stroke-width="2.6" stroke-linecap="round"/>`+[[-24,-40,"#8fd0ff"],[44,-44,"#7fd04e"],[-6,-56,"#ffcb2f"],[30,-57,"#b48cff"]].map(([x,y,c],i)=>`<rect x="${x-2.6}" y="${y-2}" width="5.2" height="4" rx="1" fill="${c}" transform="rotate(${i*40+20} ${x} ${y})"/>`).join(""),
 bd_boxer:()=>`<path d="M-3 -30 Q12 -36 27 -30 L27 -25 Q12 -31 -3 -25 Z" fill="${G("#4fe0ff")}" ${O2}/><path d="M12 -34 V-45" stroke="#5b6b80" stroke-width="2.8"/><circle cx="12" cy="-47" r="4.4" fill="${G("#ffcb2f")}" ${O2}/><circle cx="-4" cy="-16" r="4.4" fill="${G("#9aa8ba")}" ${O2}/><circle cx="-4" cy="-16" r="1.6" fill="#5b6b80"/>`});
COAT.plates=()=>`<path d="M-40 8 H40 M-12 -12 V30 M10 -12 V30 M-10 -14 H40 M12 -40 V-24" fill="none" stroke="#5b6b80" stroke-width="1.8" opacity=".75"/>${[[-20,3],[-20,13],[-7,13],[5,18],[15,12],[2,-10],[2,-28],[22,-30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.7" fill="#5b6b80"/>`).join("")}`;

const BATTLEDUCKS=[
 {id:"bd_noodle",name:"Sir Noodle",noThe:1,t:1,c:{body:"#ffd84a",wing:"#f0a500",beak:"#ff8a3d"},acc:"bd_knight",wp:"noodle"},
 {id:"bd_pillow",name:"Pillow Fighter Duck",t:1,c:{body:"#cfe6ff",wing:"#9fc8f5",beak:"#ff8a3d"},acc:"bd_sleep",wp:"pillow"},
 {id:"bd_squirt",name:"Squirt Ranger Duck",t:1,c:{body:"#b8ec8e",wing:"#7fd04e",beak:"#ff8a3d"},acc:"bd_cap",wp:"squirt"},
 {id:"bd_plunger",name:"Captain Plunger",noThe:1,t:1,c:{body:"#ffb38a",wing:"#ff8f5c",beak:"#ffcb2f"},acc:"bd_wrench",wp:"plunger"},
 {id:"bd_baguette",name:"Baguette Musketeer",t:1,c:{body:"#ffffff",wing:"#e0e6ee",beak:"#ff8a3d"},acc:"bd_musk",wp:"baguette"},
 {id:"bd_banana",name:"Banana Ninja Duck",t:1,c:{body:"#4a5568",wing:"#66748c",beak:"#ffcb2f"},acc:"bd_ninja",wp:"banana"},
 {id:"bd_bubble",name:"Bubble Viking Duck",t:2,c:{body:"#8fe0e8",wing:"#5fc0cf",beak:"#ff8a3d"},acc:"bd_viking",wp:"bubble"},
 {id:"bd_tickle",name:"Tickle Gladiator Duck",t:2,c:{body:"#e9c79a",wing:"#d0a468",beak:"#ff8a3d"},acc:"bd_glad",wp:"feather"},
 {id:"bd_sling",name:"Splash Scout Duck",t:2,c:{body:"#9fd8ff",wing:"#6fbdf0",beak:"#ff8a3d"},acc:"bd_scout",wp:"sling"},
 {id:"bd_spag",name:"Spaghetti Cowduck",t:2,c:{body:"#ff8f7f",wing:"#e8604f",beak:"#ffcb2f"},acc:"bd_cow",wp:"noodles"},
 {id:"bd_confetti",name:"General Confetti",noThe:1,t:3,c:{rainbow:true,wing:"#ffffff",beak:"#ff8a3d"},acc:"bd_general",wp:"confetti"},
 {id:"bd_robo",name:"Boxy the Robo Boxer",noThe:1,t:3,c:{body:"#c9d3df",wing:"#9aa8ba",beak:"#ffcb2f",coat:"plates"},acc:"bd_boxer",wp:"glove"}];
BATTLEDUCKS.forEach(d=>{ d.w=BWEAP[d.wp].n[0].toUpperCase()+BWEAP[d.wp].n.slice(1); });
const BATTLE_BY=Object.fromEntries(BATTLEDUCKS.map(d=>[d.id,d]));
/* The weapon sits in its own group so the pond can hide it, pull it out and swing it. */
const BWPOS="translate(25 8)", BWREST=-34;
const battleArt=d=>toyDuck(d.c,d.acc,`<g class="bwpn" transform="${BWPOS} rotate(${BWREST})">${BWEAP[d.wp].art()}</g><path class="bwpn" d="M10 0 Q24 -2 29 6 Q26 13 14 11 Q8 7 10 0 Z" fill="${G(d.c.wing||"#ffffff")}" ${O2}/>`);
EGGK.bomber={id:"bomber",ducks:BATTLEDUCKS,art:battleEgg,one:"battle mystery egg",title:"Battle ducks",duck:"battle duck",ducksT:"Battle ducks",win:"Win battle mystery eggs in Bomber Birds.",miss:"Hatch from a battle mystery egg",pond:true,
  shell:["#c93a4a","#ffcb2f","#ffcb2f","#ffcb2f"],joins:d=>`It joins your Special ducks and swims in your Duck Pond. In the Battle Cove, it pulls out its ${BWEAP[d.wp].n}!`};
const battleGot=()=>eggGot(EGGK.bomber);
BOARD_EXTRA.push(()=>battleGot().length); /* Top Ducks: each battle duck counts once, like egg ducks */
/* Newest last, so the ones you just hatched swim first. */
POND_EXTRA.push(()=>S.own.filter(id=>BATTLE_BY[id]).map(id=>{ const d=BATTLE_BY[id]; return {key:d.id,name:d.name,tier:d.t===3?"Shiny":d.t===2?"Rare":"Egg",sub:"Battle duck: "+BWEAP[d.wp].n,battle:d,art:()=>battleArt(d)}; }));

/* ---------- The Battle Cove ----------
   A little bay behind the pond, joined to it by a channel between the floating island and the duck house, so it never sits on
   a decoration. E is how much taller the picture gets. Everything in the cove has a y below 0; the pond itself keeps its own numbers. */
function coveGeo(L,E){ const g=islandGeo(L), h=houseGeo(L), sky=L.W>700?26:32, a=g.x+ISL.rx*g.s+52, b=h.x-28*h.s-54, nx=a<b?Math.max(a,Math.min(b,L.W/2)):(a+b)/2;
  const hw=Math.min(170,L.W/2-36), cx=Math.max(20+hw,Math.min(L.W-20-hw,L.W/2)), y0=-E+sky+10, y1=2;
  return {E,sky,nx,nw:34,cx,x0:cx-hw,x1:cx+hw,y0,y1,fy:lerp(y0,y1,.66)}; }
/* Sky, hills and grass, moved up behind the cove, and a string of flags over the back bank. */
function coveLand(L){ const c=L.cove, W=L.W, top=-c.E, hy=top+c.sky; let s=`<rect y="${top}" width="${W}" height="${c.sky+10}" fill="#bfe6ff"/>`;
  const rr=seeded(7); for(let x=-10;x<W+20;x+=34) s+=`<circle cx="${x}" cy="${hy}" r="${(18+rr()*9).toFixed(1)}" fill="${G("#5fbf45")}" ${O2}/>`;
  s+=`<rect y="${hy}" width="${W}" height="${L.H+c.E}" fill="${G("#8fd46b")}"/>`;
  const rf=seeded(5); for(let i=0;i<14;i++){ const x=rf()*W, y=lerp(hy+6,L.y0-8,rf()); s+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3" fill="${["#fff","#ffe066","#ffb3d1"][i%3]}" ${N}/>`; }
  return s; }
/* The pond and the cove are one shape with one outline, so the water runs right through. */
function coveWater(L,r){ const {x0,y0,x1,y1}=L, c=L.cove, q=14, k=Math.min(40,(c.y1-c.y0)*.46), a=c.nx-c.nw, b=c.nx+c.nw, f=n=>n.toFixed(1);
  const d=`M${f(x0+r)} ${y0} H${f(a-q)} Q${f(a)} ${y0} ${f(a)} ${f(y0-q)} V${c.y1+q} Q${f(a)} ${c.y1} ${f(a-q)} ${c.y1} H${f(c.x0+k)} Q${f(c.x0)} ${c.y1} ${f(c.x0)} ${f(c.y1-k)} V${f(c.y0+k)} Q${f(c.x0)} ${c.y0} ${f(c.x0+k)} ${c.y0} H${f(c.x1-k)} Q${f(c.x1)} ${c.y0} ${f(c.x1)} ${f(c.y0+k)} V${f(c.y1-k)} Q${f(c.x1)} ${c.y1} ${f(c.x1-k)} ${c.y1} H${f(b+q)} Q${f(b)} ${c.y1} ${f(b)} ${c.y1+q} V${f(y0-q)} Q${f(b)} ${y0} ${f(b+q)} ${y0} H${f(x1-r)} A${f(r)} ${f(r)} 0 0 1 ${x1} ${f(y0+r)} V${f(y1-r)} A${f(r)} ${f(r)} 0 0 1 ${f(x1-r)} ${y1} H${f(x0+r)} A${f(r)} ${f(r)} 0 0 1 ${x0} ${f(y1-r)} V${f(y0+r)} A${f(r)} ${f(r)} 0 0 1 ${f(x0+r)} ${y0} Z`;
  let s=`<path d="${d}" fill="#d9c08f" stroke="${INK}" stroke-opacity=".3" stroke-width="14" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#d9c08f" stroke-width="11.5" stroke-linejoin="round"/><path d="${d}" fill="${G("#4fb3ff")}" ${O}/>`;
  s+=`<ellipse cx="${f(c.cx)}" cy="${f(c.fy+14)}" rx="${f((c.x1-c.x0)*.4)}" ry="17" fill="#fff" opacity=".16" ${N}/>`;
  for(const [x,y] of [[c.x0+30,c.y0+20],[c.x1-66,c.y0+24],[c.nx-16,34]]) s+=`<path class="pwave" d="M${f(x)} ${f(y)} q8 -5 16 0 t16 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round" ${N}/>`;
  /* Two posts, a string of flags and the sign */
  const pl=c.x0+8, pr=c.x1-8, ty=-c.E+13, sag=t=>ty+16*4*t*(1-t), post=x=>`<path d="M${f(x)} ${f(c.y0+3)} V${f(ty-3)}" stroke="#7a4e2c" stroke-width="5" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(ty-5)}" r="4.4" fill="${G("#ffcb2f")}" ${O2}/>`;
  s+=`<g ${N}>${post(pl)}${post(pr)}<path d="M${f(pl)} ${f(ty)} Q${f((pl+pr)/2)} ${f(ty+32)} ${f(pr)} ${f(ty)}" fill="none" stroke="#fff3d6" stroke-width="2.4"/>`;
  const n=Math.max(8,Math.round((pr-pl)/24)); for(let i=0;i<n;i++){ const t=(i+.5)/n, x=lerp(pl,pr,t), y=sag(t); if(Math.abs(x-c.cx)<62) continue; s+=`<path d="M${f(x-7)} ${f(y)} H${f(x+7)} L${f(x)} ${f(y+14)} Z" fill="${["#e8423a","#ffcb2f","#4f8fff","#ffffff"][i%4]}" ${O2}/>`; }
  return s+`<g transform="translate(${f(c.cx)} ${f(ty+17)})"><rect x="-59" y="-12" width="118" height="23" rx="6" fill="${G("#d29a5f")}" ${O}/><text y="5" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="14.5" fill="#fff" stroke="#5a3a22" stroke-width="3.4" paint-order="stroke" stroke-linejoin="round">BATTLE COVE</text></g></g>`; }
const barrelArt=()=>`<ellipse cy="13" rx="26" ry="5" fill="#173a5e" opacity=".14"/><path d="M-17 -34 H17 Q23 -10 17 13 H-17 Q-23 -10 -17 -34 Z" fill="${G("#c98a4f")}" ${O}/><path d="M-19 -24 H19 M-19 3 H19" stroke="#6b7a90" stroke-width="4"/><circle cy="-10" r="11" fill="#fff" ${O2}/><circle cy="-10" r="7.4" fill="#e8423a"/><circle cy="-10" r="3.4" fill="#fff"/><path d="M-28 13 q7 -4 14 0 t14 0 t14 0 t14 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>`;

/* Called by makePond in the big pond when you have a battle duck. c holds what it needs from there. Returns the battle, its two places and a tick. */
function pondBattle(c){ const {L,svg,area,scale,seats,P}=c, V=L.cove, mine=P.roster.filter(e=>e.battle).length, top=svg.querySelector(".ptop");
  const r={x:V.cx,y:V.fy,rx:104,ry:34,k:1.05,ly:V.y1+30,st:"rest",t:0,bits:[]}, rings=[r];
  { const mk=y=>{ const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.setAttribute("class","pprop"); g.setAttribute("transform",`translate(${r.x.toFixed(1)} ${r.y.toFixed(1)})`); c.props.push({y,el:g}); c.layer.appendChild(g); return g; };
    r.barrel=mk(r.y+.2); r.barrel.setAttribute("display","none"); r.barrel.innerHTML=`<g transform="translate(${(r.rx*.5).toFixed(1)} 4) scale(${(.72*r.k).toFixed(2)})"><g class="bbar">${barrelArt()}</g></g>`;
    r.fx=document.createElementNS("http://www.w3.org/2000/svg","g"); r.fx.setAttribute("pointer-events","none"); r.fx.setAttribute("class","bfx"); top.appendChild(r.fx);
    /* The way in: the foot of the channel, up through it, then left or right to the fighting spot. */
    const foot=area.c+6, seat=s=>({id:"cove",only:e=>!!e.battle,off:[[0,0],[s*14,2],[-s*14,2],[0,22],[s*20,40]].map(([x,y])=>({x:V.nx+x,y:foot+y})),path:[{x:V.nx+s*7,y:foot-4},{x:V.nx+s*7,y:V.y1-14},{x:r.x+s*r.rx*.52,y:r.y+2}],size:.74*r.k,lay:r.y+(s>0?.1:.15),face:-s,stay:[1e9,0],rest:1e9,wait:1e9,mv:{x:0,y:0,r:0},at(){ const m=this.mv; return {x:r.x+s*r.rx*.52+m.x*-s,y:r.y+2+m.y,r:m.r}; }});
    r.L=seat(-1); r.R=seat(1); seats.push(r.L,r.R); }
  const rand=a=>a[Math.floor(Math.random()*a.length)], on=s=>s.who&&s.who.mode==="seat"&&s.who.seat===s;
  const arm=(s,v)=>{ if(s.who) s.who.el.classList.toggle("armed",v); }, wep=(s,a,k=1)=>{ const g=s.who&&s.who.el.querySelector("g.bwpn"); if(g) g.setAttribute("transform",`${BWPOS} rotate(${(BWREST+a).toFixed(1)}) scale(${Math.max(.01,k).toFixed(2)})`); };
  const say=(r,t,dx=0,big)=>{ const g=document.createElementNS("http://www.w3.org/2000/svg","g"), x=Math.max(74,Math.min(L.W-74,r.x+dx)); g.setAttribute("class",big?"bsay big":"bsay"); g.innerHTML=t.split("|").map((w,i,a)=>`<text x="${x.toFixed(1)}" y="${(big?r.ly+i*17:r.y-r.ry-22*r.k).toFixed(1)}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="${big?17:14}" fill="#fff" stroke="${INK}" stroke-width="4.2" paint-order="stroke" stroke-linejoin="round">${w}</text>`).join(""); r.fx.appendChild(g); setTimeout(()=>g.remove(),big?1900:1100); };
  /* Bits fly out of a hit, or across the ring from a shooter. */
  const bit=(r,kind,x,y,vx,vy,life,i=0,grav=150)=>{ if(r.bits.length>26) return; const g=document.createElementNS("http://www.w3.org/2000/svg","g"); g.innerHTML=(BBIT[kind]||BBIT.drop)(i); r.fx.appendChild(g); r.bits.push({g,x,y,vx,vy,t:0,life,grav,rot:Math.random()*360,vr:(Math.random()-.5)*500}); };
  const mid=(r,s)=>{ const q=s.at(); return {x:q.x,y:q.y-14*r.k}; };
  const hit=(r,from,to)=>{ const w=BWEAP[from.who.e.battle.wp], p=to?mid(r,to):{x:r.x+r.rx*.5,y:r.y-10}, d=from===r.L?1:-1; for(let i=0;i<5;i++) bit(r,w.bit,p.x,p.y,d*(20+Math.random()*60),-40-Math.random()*70,.7+Math.random()*.3,i); for(let i=0;i<4;i++) bit(r,"drop",p.x+(Math.random()-.5)*20,r.y+4,(Math.random()-.5)*90,-60-Math.random()*60,.6,i);
    if(to){ to.hurt=.34; } else { const b=r.barrel.querySelector(".bbar"); b.classList.remove("rock"); void b.getBoundingClientRect(); b.classList.add("rock"); }
    if(Math.random()<.45) say(r,rand(["Bop!","Splash!","Boing!","Splat!","Tee hee!","Quack!"]),(p.x-r.x)*1.1); };
  const fightOver=r=>{ const w=r.solo?r.L:rand([r.L,r.R]), l=r.solo?null:w===r.L?r.R:r.L; r.win=w; r.lose=l; r.st="win"; r.t=2.6;
    say(r,r.solo?"Great practice!":`${w.who.e.name}|wins!`,0,true); const p=mid(r,l||w); for(let i=0;i<9;i++) bit(r,"drop",p.x+(Math.random()-.5)*26,r.y,(Math.random()-.5)*130,-90-Math.random()*70,.9,i); for(let i=0;i<4;i++) bit(r,"star",mid(r,w).x,mid(r,w).y-16,(Math.random()-.5)*110,-70-Math.random()*50,1,i); };
  const begin=r=>{ r.st="draw"; r.t=.8; [r.L,r.R].forEach(s=>{ if(on(s)){ arm(s,true); wep(s,-70,.01); } }); say(r,r.solo?`${r.L.who.e.name}|is practicing`:`${r.L.who.e.name}|vs. ${r.R.who.e.name}`,0,true); };
  function tick(dt,clock){ for(const r of rings){
    const seatsR=[r.L,r.R];
    for(const s of seatsR){ const m=s.mv; m.y=Math.sin(clock*2.4+(s===r.L?0:2))*1.4; m.x=0; m.r=0; if(s.hurt>0){ s.hurt-=dt; m.x=-9*r.k*Math.sin(Math.PI*Math.max(0,s.hurt)/.34); m.r=(s===r.L?1:1)*-14*Math.sin(Math.PI*Math.max(0,s.hurt)/.34); } }
    r.t-=dt;
    if(r.st==="rest"&&r.t<=0&&!r.L.who&&!r.R.who){ r.solo=false; r.tries=0; if(c.callUp(r.L)){ r.st="gather"; r.t=22; r.ask=1.2; } else r.t=1.5; }
    else if(r.st==="gather"){
      if(!r.L.who){ r.st="rest"; r.t=1; } /* it swam off */
      else { if(!r.R.who&&(r.ask-=dt)<=0){ r.ask=1.2; if(!c.callUp(r.R)&&++r.tries>=(mine>1?7:1)) r.solo=true; }
        if(on(r.L)&&on(r.R)){ r.solo=false; r.barrel.setAttribute("display","none"); begin(r); }
        else if(on(r.L)&&!r.R.who&&(r.solo||r.t<=0)){ r.solo=true; r.barrel.removeAttribute("display"); begin(r); }
        else if(r.t<-20){ seatsR.forEach(s=>{ if(on(s)) s.who.sit=0; }); r.st="rest"; r.t=6; } } }
    else if(r.st==="draw"){ const k=Math.min(1,1-r.t/.8), e=1-Math.pow(1-k,3); seatsR.forEach(s=>{ if(on(s)){ wep(s,-70*(1-e),e*(1+.25*Math.sin(Math.PI*k))); s.mv.y-=6*Math.sin(Math.PI*k); } }); if(r.t<=0){ r.st="fight"; r.left=r.solo?4:6+Math.floor(Math.random()*3); r.turn=null; r.t=.3; } }
    else if(r.st==="fight"){
      if(!r.turn){ if(r.t<=0){ if(!on(r.L)||(!r.solo&&!on(r.R))){ r.st="away"; r.t=.5; continue; }
          if(r.left--<=0){ fightOver(r); continue; } const s=r.solo?r.L:r.prev===r.L?(Math.random()<.8?r.R:r.L):(Math.random()<.8?r.L:r.R); r.prev=s; r.turn={s,t:0,done:false,how:BWEAP[s.who.e.battle.wp].how}; } }
      if(r.turn){ const q=r.turn, s=q.s, o=s===r.L?r.R:r.L; q.t+=dt; const T=q.t; if(!on(s)){ r.turn=null; r.t=.2; continue; }
        if(q.how==="swing"){ /* wind up, lunge in and bop, slide back */
          const wind=Math.min(1,T/.35), go=Math.max(0,Math.min(1,(T-.35)/.16)), bk=Math.max(0,Math.min(1,(T-.6)/.4));
          s.mv.x+=(-5*wind*(1-go)+r.rx*.36*go*(1-bk)); wep(s,(-52*wind*(1-go)+62*go)*(1-bk)); s.mv.r+=(-8*wind*(1-go)+12*go)*(1-bk);
          if(!q.done&&T>=.5){ q.done=true; hit(r,s,r.solo?null:o); } if(T>=1.05){ wep(s,0); r.turn=null; r.t=.18+Math.random()*.3; } }
        else { /* aim, fire, and it flies across the ring */
          const aim=Math.min(1,T/.3); wep(s,30*aim*(T<.95?1:Math.max(0,1-(T-.95)/.2))); if(T>.34&&T<.6) s.mv.x-=4*Math.sin((T-.34)/.26*Math.PI);
          if(!q.shot&&T>=.36){ q.shot=true; const a=s.at(), d=s===r.L?1:-1, w=BWEAP[s.who.e.battle.wp], nn=w.bit==="drop"||w.bit==="confetti"?6:1, dist=r.rx*1.04-30*r.k; for(let i=0;i<nn;i++) bit(r,w.bit,a.x+d*30*r.k,a.y-12*r.k,d*dist/.34*(1-i*.05),-26-Math.random()*14,.36,i,170); }
          if(!q.done&&T>=.68){ q.done=true; hit(r,s,r.solo?null:o); } if(T>=1.2){ wep(s,0); r.turn=null; r.t=.18+Math.random()*.3; } } } }
    else if(r.st==="win"){ const T=2.6-r.t, w=r.win, l=r.lose; if(on(w)){ w.mv.y-=Math.abs(Math.sin(T*6))*9*Math.max(0,1-T/2); wep(w,-34+Math.sin(T*10)*10); }
      if(l&&on(l)){ const k=Math.min(1,T/.3)*(T>1.9?Math.max(0,1-(T-1.9)/.4):1); l.mv.r+=-26*k; l.mv.y+=5*k; wep(l,70*k); if(!r.gg&&T>1.1){ r.gg=1; say(r,"Good game!",l===r.L?-r.rx*.5:r.rx*.5); } }
      if(r.t<=0){ r.st="away"; r.t=.5; r.gg=0; } }
    else if(r.st==="away"){ const k=Math.max(0,r.t/.5); seatsR.forEach(s=>{ if(on(s)) wep(s,-60*(1-k),k); }); if(r.t<=0){ seatsR.forEach(s=>{ if(s.who){ arm(s,false); if(on(s)) s.who.sit=0; } s.hurt=0; }); r.barrel.setAttribute("display","none"); r.st="rest"; r.t=1.5+Math.random()*2; } }
    for(const b of r.bits){ b.t+=dt; b.vy+=b.grav*dt; b.x+=b.vx*dt; b.y+=b.vy*dt; b.rot+=b.vr*dt; if(b.t>=b.life){ b.g.remove(); b.dead=true; } else { b.g.setAttribute("transform",`translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.rot.toFixed(0)}) scale(${(r.k*.9).toFixed(2)})`); if(b.t>b.life*.7) b.g.setAttribute("opacity",((b.life-b.t)/(b.life*.3)).toFixed(2)); } }
    if(r.bits.some(b=>b.dead)) r.bits=r.bits.filter(b=>!b.dead); } }
  /* When you open the pond, two ducks are already in the cove. */
  const free=P.swim.filter(d=>!d.seat&&d.e.battle), r0=rings[0]; const sit=(s,d)=>{ d.seat=s; s.who=d; d.wait=0; c.settle(d,s); };
  if(free.length){ sit(r0.L,free[0]); if(free[1]) sit(r0.R,free[1]); else { r0.solo=true; r0.barrel.removeAttribute("display"); } r0.st="gather"; r0.t=10; r0.ask=1.2; r0.tries=0;
    if(reduce){ [r0.L,r0.R].forEach(s=>arm(s,true)); } } /* less motion: they stand ready, weapons out, and nothing moves */
  return {rings,tick}; }
