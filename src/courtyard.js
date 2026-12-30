/* ---------- The Courtyard: the field-day space between Quackers Academy and Badgers Get Sporty ----------
   Mitchell's first connected worlds. A locked gate sits at the far end of the school playground and at the far side
   of the soccer field. It opens once both worlds have every duck in their Duck Log (helper included), worked out from
   the ducks you have found, so nothing new is saved. Inside are mash-up ducks, each made from two or more ducks of the
   two worlds. They count toward your total and Duck Master, never toward opening the next world.
   The Courtyard is not a world tile: you walk in through either gate, and walking out the other side takes you into the
   other world. */
const CY_PAIR=["school","sports"];
/* Shared by every connected pair of worlds (the Courtyard here, Honk Honk Highway in highway.js). The place between them is a
   "bridge": it names its two worlds in pair and says its lines in words. */
function cyBeat(id){ const w=typeof W!=="undefined"&&W[id]; return !!w&&wFound(w)>=wTotal(w); }
const brOpen=b=>b.pair.every(cyBeat);
const brOf=wid=>BRIDGES.find(b=>b.pair.includes(wid));
function cyOpen(){ return brOpen(COURTYARD); }
const cyOther=id=>brOf(id).pair.find(x=>x!==id);
/* The locked gate's line, from either side. */
function cyLocked(id){ return brOf(id).words.locked(W[id],W[cyOther(id)]); }
/* A line for the every-duck-found card of either world. */
function cyLine(w){ const b=w&&brOf(w.id); if(!b) return "";
  return brOpen(b)?b.words.open(W[b.pair[0]],W[b.pair[1]]):b.words.wait(W[cyOther(w.id)]); }

Object.assign(ACC,{
  cyspin:()=>`<path d="M-26 -4 L-30 -26" stroke="${INK}" stroke-opacity=".35" stroke-width="3.4" stroke-linecap="round"/><g transform="translate(-30 -32)"><ellipse rx="16" ry="5" fill="${G("#ffd25c")}" ${O2}/><ellipse rx="12" ry="3.4" fill="#ffb347"/><circle cx="-5" cy="-.6" r="1.8" fill="#e0483a"/><circle cx="4" cy=".6" r="1.8" fill="#e0483a"/><circle cx="9" cy="-1" r="1.4" fill="#e0483a"/></g><path d="M-48 -38 q4 -6 10 -6 M-12 -26 q-4 6 -10 6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".9"/>`,
  cychamp:()=>`<path d="M2 -6 L-2 14 M20 -4 L24 14" stroke="#2f6fd6" stroke-width="3"/><g transform="translate(11 16)"><circle r="7" fill="${G("#ffd45c")}" ${O2}/><text y="3.4" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9" fill="#a8713f">1</text></g>`
});
/* The Hambadger Champion: hamster ears and cheeks, a badger stripe, a gold medal, and a trophy held up high. */
function toyChampion(){
  return `<circle cx="1" cy="-34" r="6.4" fill="${G("#e8a868")}" ${O2}/><circle cx="1" cy="-34" r="3.2" fill="#ffb3c7"/><circle cx="25" cy="-32" r="6.4" fill="${G("#e8a868")}" ${O2}/><circle cx="25" cy="-32" r="3.2" fill="#ffb3c7"/>
  ${toyDuck({body:"#d9b088",wing:"#8a8f9e",beak:"#ff8a3d"},"cychamp")}
  <path d="M6 -32 Q12 -34 16 -32 L17 -14 Q12 -10 7 -14 Z" fill="#ffffff" opacity=".9"/>
  <ellipse cx="22" cy="-9" rx="7" ry="5.4" fill="${G("#fff1dc")}" ${O2}/>
  <circle cx="17" cy="-21" r="4.4" fill="#1a1a1a"/><circle cx="18.4" cy="-23" r="1.6" fill="#fff"/>
  <g transform="translate(-34 -22) rotate(-14)"><rect x="-8" y="16" width="16" height="6" rx="1.4" fill="${G("#a8713f")}" ${O2}/><path d="M-3 16 V10 H3 V16 Z" fill="${G("#e0a800")}" ${O2}/><path d="M-10 -8 Q-10 10 0 10 Q10 10 10 -8 Z" fill="${G("#ffd45c")}" ${O2}/><path d="M-10 -5 q-7 1 -3 9 M10 -5 q7 1 3 9" fill="none" stroke="#e0a800" stroke-width="2.2"/></g>
  ${crownAt(12,-37)}${spark(-50,-36,.5,"#fff6a8")}${spark(42,-40,.45,"#fff6a8")}`;
}
toyChampion=soften(toyChampion);

/* The gate on each side. Locked: a padlock and chain, with shapes you can't quite make out on the other side.
   Open: the padlock is gone and the gate stands open; the first time you see it open, it swings open. */
function cyGate(wid,side){
  const x=side==="right"?346:2, open=!THUMB&&cyOpen(), cx=x+26;
  const peek=`<g opacity="${open?.9:.35}"><path d="M${x+10} 196 V150 M${x+42} 196 V150 M${x+10} 166 H${x+42}" stroke="${open?"#ffffff":"#5a7a6a"}" stroke-width="3"/><rect x="${x+16}" y="176" width="20" height="20" fill="${open?"#ffcb2f":"#5a7a6a"}"/><circle cx="${x+26}" cy="140" r="7" fill="${open?"#ff5c8a":"#5a7a6a"}"/></g>`;
  const pillars=`<rect x="${x-2}" y="96" width="10" height="110" rx="2" fill="${G("#c45a3c")}" ${O2}/><rect x="${x+44}" y="96" width="10" height="110" rx="2" fill="${G("#c45a3c")}" ${O2}/><rect x="${x-4}" y="90" width="14" height="8" rx="2" fill="${G("#e0785a")}" ${O2}/><rect x="${x+42}" y="90" width="14" height="8" rx="2" fill="${G("#e0785a")}" ${O2}/>`;
  const leaf=(lx,dir)=>`<g><rect x="${lx}" y="112" width="18" height="90" fill="none"/>${[0,6,12,18].map(d=>`<path d="M${lx+d} 112 V202" stroke="#3b4a6a" stroke-width="2.4"/>`).join("")}<path d="M${lx} 116 H${lx+18} M${lx} 158 H${lx+18} M${lx} 198 H${lx+18}" stroke="#3b4a6a" stroke-width="3"/></g>`;
  const back=`<rect x="${x+8}" y="104" width="36" height="98" fill="${open?LG("#c9f2a6","#8fd16a"):"#1f3a2a"}" opacity="${open?1:.55}"/>`;
  const swing=open&&!(S.flags[wid]||{})._cyswing;
  if(swing&&!reduce) setTimeout(()=>{ (S.flags[wid]=S.flags[wid]||{})._cyswing=1; save(); },60);
  const anim=(from,to,ox)=>swing&&!reduce?`<animateTransform attributeName="transform" type="scale" values="${from};${to}" dur="1.1s" begin=".5s" fill="freeze" additive="sum"/>`:"";
  const leaves=open
    ?`<g transform="translate(${x+8} 0)"><g transform="scale(${swing&&!reduce?1:.28} 1)">${anim("1 1",".28 1")}${leaf(0)}</g></g><g transform="translate(${x+44} 0)"><g transform="scale(${swing&&!reduce?-1:-.28} 1)">${anim("1 1",".28 1")}${leaf(0)}</g></g>`
    :`${leaf(x+8)}${leaf(x+26)}`;
  const lock=open?"":`<g><path d="M${cx-14} 150 Q${cx} 160 ${cx+14} 150" fill="none" stroke="#8a94a8" stroke-width="3" stroke-dasharray="4 2"/><rect x="${cx-8}" y="152" width="16" height="14" rx="3" fill="${G("#ffcb2f")}" ${O2}/><path d="M${cx-5} 152 V147 Q${cx} 140 ${cx+5} 147 V152" fill="none" stroke="#8a94a8" stroke-width="2.6"/><circle cx="${cx}" cy="159" r="1.8" fill="${INK}"/></g>`;
  const sign=`<g transform="translate(${cx} 82)"><rect x="-30" y="-10" width="60" height="18" rx="4" fill="${G("#fff6d8")}" ${O2}/><text y="3.4" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8.6" fill="#2f4a8a">${open?"COURTYARD":"? ? ?"}</text></g>`;
  const art=`<g><rect x="${x-6}" y="70" width="64" height="136" fill="transparent"/>${back}${peek}${leaves}${pillars}${lock}${sign}</g>`;
  return open?door("courtyard:yard","Go through the gate to the Courtyard",art):act("cygate","A locked gate",art);
}

const COURTYARD={id:"courtyard",name:"The Courtyard",start:"yard",courtyard:true,pair:CY_PAIR,
 words:{locked:(me,other)=>`This gate is locked! Beat ${me.name} and its connecting world, ${other.name}, to open it.`,
  open:(a,b)=>`A new area has appeared! The Courtyard now connects ${a.name} and ${b.name}. Head to the gate to explore it.`,
  wait:o=>`Something is waiting behind the gate. Beat ${o.name} too to open it!`,
  logDone:"Every Courtyard duck found!",logOpen:n=>`The gate is open. ${n} Courtyard duck${n===1?" is":"s are"} still hiding.`,
  logLocked:(a,b)=>`Behind the locked gate. Beat ${a.name} and ${b.name} to open it.`},
 ducks:[
  {id:"cy_pizzadunk",name:"Pizza Dunk Duck",tier:"Sneaky",area:"yard",c:{body:"#ffb36b",wing:"#a583ee",beak:"#ffd23f"},acc:"spjersey spband cyspin",hint:"Spinning a pizza by the four-square court"},
  {id:"cy_bookguard",name:"Bookworm Lifeguard Duck",tier:"Tricky",area:"yard",c:{body:"#c9e6ff",wing:"#ffe0a0",beak:"#ff8a3d"},acc:"spvisor scround scread",hint:"Reading on top of the tall lookout chair"},
  {id:"cy_splash",name:"Science Splash Duck",tier:"Tricky",area:"yard",c:{body:"#9fe0b0",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"spcap sccoat scgoggle spdrops",hint:"Behind the bubbling water balloon volcano"},
  {id:"cy_hallref",name:"Hall Ref Duck",tier:"Rare",area:"yard",c:{body:"#ffffff",wing:"#dfe6ef",beak:"#ff8a3d"},acc:"spref scsash",hint:"Blowing a whistle at the hopscotch line"},
  {id:"cy_champ",name:"Hambadger Champion Duck",tier:"Legendary",area:"yard",art:()=>toyChampion(),hint:"Find the other four Courtyard ducks, then look on the winner's podium"}],
 hide:{cy_pizzadunk:"cybin",cy_hallref:"cychalk"},
 areas:{
 yard:{name:"The Courtyard",pos:[0,0],bg:["#8fd3ff","#8fd16a"],exits:{left:"school:playground",right:"sports:soccer"},doors:{"school:playground":"left","sports:soccer":"right"},draw:F=>`
  <g ${N}>${cloud(40,-80,.6)+cloud(260,-160,.7)+spPennants(-40,-40,12,40,["#ff5c5c","#ffcb2f","#2f6fd6","#3fb86a"])}${[[70,360],[320,380],[200,450],[110,520],[300,540]].map(([x,y])=>wTuft(x,y)).join("")}${flower(150,400,"#ff8fb1")}${flower(260,470,"#ffffff")}</g>
  ${wSky("#8fd3ff","#e2f6ff")}${sun(352,46)}${cloud(90,40,.45)}${cloud(270,56,.4)}
  ${spPennants(-7,14,10,42,["#ff5c5c","#ffcb2f","#2f6fd6","#3fb86a"])}
  <g ${N}><rect x="150" y="26" width="100" height="22" rx="6" fill="${G("#fff6d8")}" ${O2}/><text x="200" y="41.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="12" letter-spacing=".6" fill="#ff5c5c">FIELD DAY!</text></g>
  ${wGround(198,"#a8e07a","#8fd16a")}
  <g ${N}><path d="M58 288 L76 214 H112 L130 288 Z" fill="none"/>${[[64,262,"1"],[94,262,"2"],[72,238,"3"],[98,238,"4"],[80,216,"5"]].map(([x,y,t])=>`<rect x="${x}" y="${y}" width="${t==="5"?24:26}" height="${t==="5"?20:22}" fill="none" stroke="#ffffff" stroke-width="2.6" opacity=".9"/><text x="${x+12}" y="${y+16}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" fill="#ffffff" opacity=".9">${t}</text>`).join("")}
   <path d="M60 288 H124" stroke="#ff8fb8" stroke-width="3" stroke-linecap="round"/></g>
  <g ${N}><path d="M140 290 L156 236 H232 L246 290 Z" fill="#ffffff" fill-opacity=".18" stroke="#ffffff" stroke-width="2.6"/><path d="M148 263 H239 M194 236 L193 290" stroke="#ffffff" stroke-width="2.6"/><text x="170" y="256" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" fill="#ffffff">A</text><text x="212" y="256" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" fill="#ffffff">B</text>${spBall(214,276,8,"#ff5c5c")}</g>
  ${F.cybin?place("cy_pizzadunk",154,214,.34):""}
  ${act("cybin","A bin of bouncy balls",F.cybin?`<g ${N}><rect x="164" y="214" width="34" height="22" rx="3" fill="${G("#2f6fd6")}" ${O}/>${spBall(130,250,7,"#ff5c5c")}${spBall(256,240,7,"#3fb86a")}${spBall(118,226,7,"#ffcb2f")}</g>`:`<g><rect x="140" y="182" width="64" height="56" fill="transparent"/><rect x="146" y="206" width="52" height="30" rx="3" fill="${G("#2f6fd6")}" ${O}/>${spBall(156,202,8,"#ff5c5c")}${spBall(172,198,8,"#3fb86a")}${spBall(188,202,8,"#ffcb2f")}${spBall(164,190,8,"#ff8fb8")}${spBall(182,188,8,"#ff5c5c")}<path d="M150 216 H194" stroke="#ffffff" stroke-width="2" opacity=".6"/></g>`)}
  <g ${N}><path d="M84 200 L100 84 M128 200 L112 84" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><path d="M84 200 L100 84 M128 200 L112 84" stroke="${INK}" stroke-opacity=".25" stroke-width="1"/><path d="M92 160 H120 M96 124 H116" stroke="#ffffff" stroke-width="4"/><rect x="94" y="80" width="26" height="7" rx="3" fill="${G("#e0483a")}" ${O2}/><path d="M92 62 Q107 46 122 62 Z" fill="${G("#2fb8a6")}" ${O2}/><path d="M98 62 V80 M116 62 V80" stroke="#2fb8a6" stroke-width="2.4"/></g>
  ${place("cy_bookguard",108,68,.28)}
    ${F.cychalk?place("cy_hallref",60,272,.3):""}
  ${act("cychalk","A bucket of sidewalk chalk",F.cychalk?`<g ${N}><g transform="translate(22 284) rotate(-80)"><path d="M-12 -14 H12 L9 10 H-9 Z" fill="${G("#ffcb2f")}" ${O2}/></g>${scCrayon(40,290,"#ff8fb8",80,.8)}${scCrayon(58,294,"#5fa0ff",100,.8)}</g>`:`<g transform="translate(2 32)"><rect x="26" y="220" width="40" height="44" fill="transparent"/><path d="M30 238 H58 L54 266 H34 Z" fill="${G("#ffcb2f")}" ${O}/><path d="M30 238 Q44 230 58 238" fill="none" stroke="#e0a800" stroke-width="2.4"/>${["#ff8fb8","#5fa0ff","#ffffff","#6fcf6a"].map((c,i)=>`<rect x="${34+i*6}" y="${228-(i%2)*4}" width="5" height="12" rx="2" fill="${c}" stroke="${INK}" stroke-opacity=".3" stroke-width=".8"/>`).join("")}<path d="M34 250 h20" stroke="#ffffff" stroke-width="2" opacity=".6"/></g>`)}
  ${place("cy_splash",201,182,.3)}
  <g ${N}><path d="M196 200 L214 150 H236 L254 200 Z" fill="${G("#8a5a33")}" ${O}/>${[[204,190,"#ff5c8a"],[218,186,"#5fa0ff"],[232,190,"#ffcb2f"],[246,192,"#6fcf6a"],[212,172,"#c9a6ff"],[228,170,"#ff9a3d"],[222,156,"#5fa0ff"]].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="8" fill="${c}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/><path d="M${x} ${y+8} l-2 3 h4 Z" fill="${c}"/>`).join("")}
   <path d="M214 150 Q206 130 216 124 Q222 112 232 122 Q244 126 236 150 Z" fill="#9fe7ff" stroke="#4fa6ee" stroke-width="1.6"/>${[[210,118],[240,114],[226,104]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#d6f6ff" stroke="#4fa6ee" stroke-width="1.2"/>`).join("")}</g>
  <g ${N}><rect x="262" y="176" width="28" height="24" fill="${G("#c9cfe0")}" ${O}/><rect x="290" y="160" width="30" height="40" fill="${G("#ffd45c")}" ${O}/><rect x="320" y="184" width="26" height="16" fill="${G("#e8a868")}" ${O}/>
   <text x="305" y="186" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="16" fill="#a8713f">1</text><text x="276" y="194" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="12" fill="#5b6b80">2</text><text x="333" y="196" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10" fill="#8a5a33">3</text></g>
  ${["cy_pizzadunk","cy_bookguard","cy_splash","cy_hallref"].every(id=>S.found.has(id))?place("cy_champ",306,140,.4):""}
  <g ${N}><path d="M322 200 V96 M372 200 V96 M322 150 H372" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M322 200 V96 M372 200 V96 M322 150 H372" stroke="${INK}" stroke-opacity=".2" stroke-width="1"/></g>
  <g ${N}><path d="M262 296 L282 214" stroke="#ffffff" stroke-width="5"/><path d="M262 296 L282 214" stroke="#2b2b2b" stroke-width="5" stroke-dasharray="5 5"/><path d="M236 252 Q258 246 280 254" fill="none" stroke="#ff5c5c" stroke-width="3"/><path d="M234 244 V262 M290 250 V268" stroke="#8a94a8" stroke-width="3"/>${tagAt(292,284,"FINISH","#ff5c5c")}</g>
  ${door("school:playground","Back through the gate to Quackers Academy",`<g><rect x="0" y="92" width="34" height="114" fill="transparent"/><rect x="0" y="96" width="8" height="110" fill="${G("#c45a3c")}" ${O2}/><path d="M8 112 L22 120 V200 L8 202" fill="#3b4a6a" opacity=".35"/>${wSign(40,262,"SCHOOL","left")}</g>`)}
  ${door("sports:soccer","Through the gate to Badgers Get Sporty",`<g><rect x="366" y="92" width="34" height="114" fill="transparent"/><rect x="392" y="96" width="8" height="110" fill="${G("#c45a3c")}" ${O2}/><path d="M392 112 L378 120 V200 L392 202" fill="#3b4a6a" opacity=".35"/>${wSign(352,262,"SPORTS","right")}</g>`)}`}},
 msg:{cybin:"Boing boing! The balls bounce everywhere.",cychalk:"You tip over the chalk bucket. Tweet!"}};
/* The ducks between two worlds show at the bottom of both worlds' Duck Logs. */
function cyLogRow(w){ const C=brOf(w.id), f=wFound(C), t=wTotal(C), [a,b]=C.pair.map(id=>W[id]);
  const note=!brOpen(C)?C.words.logLocked(a,b):f>=t?C.words.logDone:C.words.logOpen(t-f);
  return `<p class="note cynote"><b>${C.name}: ${f} of ${t}</b><br>${note}</p><div class="cards">${wDucks(C).map(d=>duckCard(d,S.found.has(d.id))).join("")}</div>`; }
