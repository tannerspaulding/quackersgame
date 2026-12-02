{id:"museum",n:14,name:"Dino Museum",start:"hall",
 idea:"A big dinosaur museum with fossils, an aquarium and a time machine that zooms you back to long, long ago to meet prehistoric ducks. The Skeleton T-Rex in the Great Hall fell apart, oops! Its bones rolled all over the museum and even back in time, and every duck you find brings one back.",
 helper:{name:"Skeleton T-Rex",token:"bone",plural:"bones",icon:"bone",art:toySkelRex,reward:"Every bone clicks back into place! The Skeleton T-Rex does a happy stomp and gives you a big, friendly ROAR."},
 hide:{mu_guide:"mapboard",mu_fossil:"slab",mu_amber:"amber",mu_jelly:"jellytank",mu_shell:"spiralshell",mu_time:"bigclock",mu_cave:"rock",mu_mammoth:"snowbank",mu_stego:"giantfern",mu_ptero:"nest",mu_trike:"log",mu_egg:"egg"},
 ducks:[
  {id:"mu_plain",name:"Yellow Duck",tier:"Easy",area:"hall",c:YEL,hint:"Waiting for the tour to start"},
  {id:"mu_guide",name:"Tour Guide Duck",tier:"Sneaky",area:"hall",c:{body:"#ffe08a",wing:"#f5c84f",beak:"#ff8a3d"},acc:"muguide",hint:"Behind the museum map"},
  {id:"mu_fossil",name:"Fossil Duck",tier:"Tricky",area:"fossils",c:{body:"#cfc6b4",wing:"#b3a994",beak:"#a89c84"},acc:"mufossil",hint:"Pressed into stone a long, long time ago"},
  {id:"mu_amber",name:"Amber Duck",tier:"Rare",area:"fossils",c:{body:"#ffb84d",wing:"#f0952e",beak:"#d9701e"},acc:"muamber",opacity:.92,hint:"Something golden under a cloth"},
  {id:"mu_jelly",name:"Jellyfish Duck",tier:"Rare",area:"aquarium",c:{body:"#ffb3e6",wing:"#f08ad0",beak:"#ff8a3d"},acc:"mujelly",hint:"Waiting for the lights to come on"},
  {id:"mu_shell",name:"Spiral Shell Duck",tier:"Sneaky",area:"aquarium",c:{body:"#9fe0d6",wing:"#6cc4b8",beak:"#ff8a3d"},acc:"mushell",hint:"Curled up inside a spiral"},
  {id:"mu_time",name:"Time Traveler Duck",tier:"Rare",area:"lab",c:{body:"#c9b8ff",wing:"#a68ae6",beak:"#ff8a3d"},acc:"mugoggles muwatch",hint:"Tick tock, behind the pendulum"},
  {id:"mu_cave",name:"Cave Duck",tier:"Tricky",area:"cave",c:{body:"#e8c07a",wing:"#cf9c52",beak:"#ff8a3d"},acc:"mufur mubonehair",hint:"Behind the rock at the cave door"},
  {id:"mu_mammoth",name:"Woolly Mammoth Duck",tier:"Tricky",area:"cave",c:{body:"#a0704a",wing:"#7d5232",beak:"#ff8a3d"},acc:"mushag mutusks",hint:"Keeping warm in the snow"},
  {id:"mu_stego",name:"Stegosaurus Duck",tier:"Rare",area:"valley",c:{body:"#8fd16a",wing:"#5fae45",beak:"#ff8a3d"},acc:"muplates mutailspikes",hint:"Munching in the giant ferns"},
  {id:"mu_ptero",name:"Pterodactyl Duck",tier:"Tricky",area:"valley",c:{body:"#f2a65a",wing:"#d9803a",beak:"#ffd23f"},acc:"muwings mucrest",hint:"Up on top of the cliff"},
  {id:"mu_trike",name:"Triceratops Duck",tier:"Sneaky",area:"swamp",c:{body:"#7fb3ff",wing:"#4f8fe0",beak:"#ff8a3d"},acc:"mufrill muhorns",hint:"Inside something hollow"},
  {id:"mu_egg",name:"Baby Dino Duck",tier:"Rare",area:"swamp",c:{body:"#b8f0a0",wing:"#8fd67a",beak:"#ff8a3d"},acc:"mueggbottom mueggtop",hint:"Not hatched yet"},
  {id:"mu_rex",name:"Skeleton T-Rex",tier:"Legendary",area:"hall",helper:true,art:()=>toySkelRex(true),hint:"Find every duck here to get all the bones, then tap the Skeleton T-Rex"}],
 areas:{
 hall:{stretchTop:false,stretchBottom:false,name:"Great Hall",pos:[1,2],bg:["#f3e8cf","#cdb38a"],exits:{left:"fossils",right:"aquarium",up:"lab"},doors:{fossils:"left",aquarium:"right",lab:"up"},draw:F=>`
  ${muUp("hall")}${muDown("hall")}
  ${muWall("#f6ecd6","#eadab6",204)}
  <g ${N}><rect y="150" width="400" height="54" fill="#dcc59c" opacity=".55"/><path d="M0 150 H400" stroke="#b89a68" stroke-width="3"/></g>
  ${muColumn(22,40,204)}${muColumn(378,40,204)}
  <g ${N}><rect x="112" y="10" width="176" height="32" rx="8" fill="${G("#2f4a8a")}" ${O}/><text x="200" y="32" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="16" letter-spacing="1" fill="#ffe9a8">DINO MUSEUM</text>
   ${muFossilFish(78,84,.8)}${muAmmonite(318,80,13)}</g>
  ${door("lab","Go up to the Time Machine Room",`<g><path d="M156 204 V98 Q156 54 200 54 Q244 54 244 98 V204 Z" fill="${G("#c9a24a")}" ${O}/><path d="M166 204 V100 Q166 64 200 64 Q234 64 234 100 V204 Z" fill="${LG("#6a4fc0","#2b2366")}" ${O2}/>${muSwirl(200,124,1.1)}${spark(180,88,.5,"#fff3b0")}${spark(220,160,.4,"#c9b8ff")}${tagAt(200,172,"Time Machine ↑")}</g>`)}
  ${muFloor(204,"#e4cd9f","#cdb38a","#8a6a42")}
  <g ${N}><rect x="76" y="252" width="100" height="14" rx="4" fill="${G("#c9b8a0")}" ${O}/></g>
  ${HELP("museum",120,236,.86)}
  ${act("mapboard","Museum map on an easel",F.mapboard?`<g><path d="M262 222 L338 214 L340 222 L264 230 Z" fill="${G("#fffaf0")}" ${O2}/><path d="M268 226 L336 219" stroke="#8a5a33" stroke-width="3" stroke-linecap="round"/></g>`:`<g><rect x="262" y="122" width="76" height="92" fill="transparent"/><path d="M274 214 L286 150 M326 214 L314 150 M300 214 V160" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><rect x="264" y="126" width="72" height="72" rx="4" fill="${G("#fffaf0")}" ${O}/><text x="300" y="139" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8.4" fill="#2f4a8a">MUSEUM MAP</text>
   <g stroke="${INK}" stroke-width="1.4"><rect x="286" y="146" width="28" height="14" fill="#c9b8ff"/><rect x="272" y="166" width="18" height="14" fill="#ffd27a"/><rect x="291" y="166" width="18" height="14" fill="#ffe9a8"/><rect x="310" y="166" width="18" height="14" fill="#9fe7ff"/><rect x="272" y="148" width="12" height="10" fill="#8fd16a"/><rect x="316" y="148" width="12" height="10" fill="#8fd16a"/></g>
   <circle cx="300" cy="174" r="3" fill="#ff5c5c" ${O2}/><text x="300" y="192" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="6.6" fill="#ff5c5c">YOU ARE HERE</text></g>`)}
  ${F.mapboard?place("mu_guide",300,190,.42):""}
  ${place("mu_plain",226,274,.42)}
  ${door("fossils","Go to the Fossil Room",muSign(46,252,"FOSSILS","left"))}
  ${door("aquarium","Go to the Aquarium",muSign(354,252,"AQUARIUM","right"))}`},
 fossils:{stretchTop:false,stretchBottom:false,name:"Fossil Room",pos:[0,2],bg:["#ecd9b4","#cdb38a"],exits:{right:"hall"},doors:{hall:"right"},draw:F=>`
  ${muUp("fossils")}${muDown("fossils")}
  ${muWall("#efdcb6","#e0c89e",204)}
  <g ${N}><rect y="150" width="400" height="54" fill="#d4ba8c" opacity=".55"/><path d="M0 150 H400" stroke="#b89a68" stroke-width="3"/>
   <rect x="16" y="12" width="104" height="26" rx="6" fill="${G("#2f4a8a")}" ${O}/><text x="68" y="30" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="12.5" letter-spacing=".6" fill="#ffe9a8">FOSSIL ROOM</text>
   <rect x="232" y="30" width="148" height="104" rx="8" fill="${G("#d8c4a0")}" ${O}/>${muFossilFish(326,64,1)}${muAmmonite(262,62,14)}${muAmmonite(356,112,9)}<g transform="translate(272 108) rotate(14)">${boneIcon(1.3)}</g>${muPlaque(306,124,"SEA FOSSILS",74)}</g>
  ${muFloor(204,"#e4cd9f","#cdb38a","#8a6a42")}
  <g ${N}><ellipse cx="62" cy="278" rx="52" ry="14" fill="${G("#e8c97a")}" ${O}/><g transform="translate(52 276) rotate(-10)">${boneIcon(1.1)}</g><path d="M86 270 l12 -22" stroke="#8a5a33" stroke-width="3" stroke-linecap="round"/><path d="M94 250 l10 -6 l2 6 Z" fill="#ffd45c" ${O2}/></g>
  ${act("slab","Big stone slab",F.slab?`<g><path d="M96 186 L90 216 M164 186 L170 216" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-16 72 186)"><path d="M72 74 Q72 64 82 64 H120 L112 102 L122 130 L110 186 H82 Q72 186 72 176 Z" fill="${G("#cfc6b4")}" ${O}/></g><g transform="rotate(16 188 186)"><path d="M188 74 Q188 64 178 64 H122 L114 102 L124 130 L112 186 H178 Q188 186 188 176 Z" fill="${G("#c4bba8")}" ${O}/></g>${spark(130,70,.5,"#fff3b0")}${spark(104,110,.36,"#ffffff")}</g>`:`<g><rect x="70" y="60" width="120" height="158" fill="transparent"/><path d="M96 186 L90 216 M164 186 L170 216" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><rect x="72" y="64" width="116" height="122" rx="10" fill="${G("#cfc6b4")}" ${O}/>
   <g fill="#b3a994" opacity=".6"><circle cx="88" cy="80" r="3"/><circle cx="172" cy="170" r="4"/><circle cx="168" cy="84" r="2.4"/><circle cx="84" cy="168" r="2.6"/></g>
   <g transform="translate(126 134) scale(.92)" fill="none" stroke="#a89c84" stroke-width="2.6" opacity=".75"><circle cx="12" cy="-17" r="15.5"/><ellipse cx="-2" cy="6" rx="25" ry="17"/><path d="M25 -16 L38 -12 L25 -8"/><path d="M-20 0 Q-36 -10 -32 -22 Q-24 -12 -12 -10"/></g>
   <path d="M120 64 L114 100 L124 128 L112 186" stroke="#a89c84" stroke-width="1.6" fill="none" opacity=".7"/></g>`)}
  ${F.slab?place("mu_fossil",130,150,.46):""}
  ${muPlaque(130,230,"FOSSIL SLAB",84)}
  ${act("amber","Something under a velvet cloth",F.amber?`<g><path d="M222 236 H278 V280 H222 Z" fill="${G("#efe2c6")}" ${O}/><rect x="216" y="228" width="68" height="10" rx="3" fill="${G("#c9a24a")}" ${O2}/><path d="M290 286 Q300 272 316 278 Q330 270 338 284 Q314 292 290 286 Z" fill="${G("#c0283f")}" ${O}/></g>`:`<g><rect x="214" y="164" width="72" height="118" fill="transparent"/><path d="M222 236 H278 V280 H222 Z" fill="${G("#efe2c6")}" ${O}/><rect x="216" y="228" width="68" height="10" rx="3" fill="${G("#c9a24a")}" ${O2}/>
   <path d="M224 230 Q220 196 250 184 Q280 196 276 230 Q264 222 250 230 Q236 222 224 230 Z" fill="${G("#c0283f")}" ${O}/><path d="M236 200 Q244 192 254 194" stroke="#ff8a9a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>${spark(250,178,.5,"#ffd45c")}${spark(278,206,.34,"#ffd45c")}</g>`)}
  ${F.amber?place("mu_amber",250,214,.36):""}
  ${F.amber?`<path d="M224 230 V200 Q224 168 250 168 Q276 168 276 200 V230" fill="#cfefff" fill-opacity=".22" stroke="${INK}" stroke-width="2" ${N}/><path d="M232 196 Q234 180 246 176" stroke="#ffffff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7" ${N}/>`:""}
  ${muPlaque(250,294,"AMBER",56)}
  ${door("hall","Back to the Great Hall",muSign(354,252,"GREAT HALL","right"))}`},
 aquarium:{stretchTop:false,stretchBottom:false,name:"Aquarium",pos:[2,2],bg:["#14385c","#1f4a70"],exits:{left:"hall"},doors:{hall:"left"},draw:F=>`
  ${muUp("aquarium")}${muDown("aquarium")}
  <rect width="400" height="206" fill="${LG("#1b4470","#14385c")}" ${N}/>
  <g ${N}><rect x="18" y="20" width="364" height="164" rx="10" fill="${G("#3a5a7a")}" ${O}/><rect x="26" y="28" width="348" height="148" rx="6" fill="${LG("#7fdcf5","#1f7ab0")}"/>
   ${[60,150,240,330].map(x=>`<path d="M${x} 28 l-30 148 h22 l30 -148 Z" fill="#ffffff" opacity=".07"/>`).join("")}
   <path d="M26 162 Q100 150 200 160 T374 156 V176 H26 Z" fill="${G("#e8d6a0")}"/>
   ${muWeed(48,172,64)}${muWeed(64,172,44,"#5fbf6a")}${muWeed(206,172,56)}${muWeed(222,172,38,"#5fbf6a")}${muWeed(356,172,60)}
   ${muAmmonite(118,160,9,"#c9a24a")}${muAmmonite(140,164,6,"#c9a24a")}
   ${muFish(110,74,1.1,"#ffb13d")}${muFish(196,104,.85,"#ff8fb1",true)}${muFish(80,128,.7,"#ffd45c")}${muFish(250,58,.9,"#9fe0d6",true)}${muFish(158,140,.6,"#c9b8ff")}
   <g transform="translate(330 96)" opacity=".6"><path d="M-40 0 Q-20 -18 10 -12 Q30 -8 40 0 Q30 8 10 12 Q-20 18 -40 0 Z M-40 0 L-56 -12 L-52 0 L-56 12 Z" fill="#14385c"/><circle cx="24" cy="-2" r="2.4" fill="#9fe7ff"/></g>
   ${muBubbles([[70,60,3],[76,46,2],[180,70,3.4],[188,52,2.2],[300,140,3],[306,124,2]])}
   <path d="M40 38 L76 38 L44 96 Z" fill="#ffffff" opacity=".14"/></g>
  ${muPlaque(200,194,"AQUARIUM",80)}
  ${muFloor(206,"#2a5a80","#1f4a70","#0e2a44")}
  ${act("jellytank","Dark jellyfish tank",`<g>${F.jellytank?"":`<rect x="268" y="50" width="64" height="220" fill="transparent"/>`}<rect x="274" y="250" width="52" height="16" rx="3" fill="${G("#2f3a4a")}" ${O}/><rect x="274" y="52" width="52" height="12" rx="3" fill="${G("#2f3a4a")}" ${O}/>
   <rect x="278" y="64" width="44" height="186" fill="${F.jellytank?LG("#ffb3e6","#7a5ab8"):"#22305a"}" stroke="${INK}" stroke-width="2"/>
   ${F.jellytank?`${muJellyfish(292,92,.8,"#ffffff",.8)}${muJellyfish(310,222,.7,"#ffffff",.7)}${spark(286,200,.4,"#ffffff")}${spark(316,104,.36,"#fff3b0")}`:`${muJellyfish(292,104,.8,"#ff9fe0",.35)}${muJellyfish(312,190,.9,"#ff9fe0",.3)}<circle cx="300" cy="258" r="3" fill="#ff5c5c"/>`}
   <path d="M284 70 V244" stroke="#ffffff" stroke-width="3" opacity=".25" stroke-linecap="round"/></g>`)}
  ${F.jellytank?place("mu_jelly",300,152,.38,{noShadow:true}):""}
  ${act("spiralshell","Giant spiral shell",F.spiralshell?`<g><ellipse cx="160" cy="278" rx="46" ry="10" fill="${G("#5a6a7a")}" ${O}/>${spark(132,236,.4,"#fff3b0")}</g>`:`<g><rect x="118" y="210" width="88" height="76" fill="transparent"/><ellipse cx="160" cy="278" rx="46" ry="10" fill="${G("#5a6a7a")}" ${O}/><circle cx="160" cy="244" r="32" fill="${G("#f2c28a")}" ${O}/><path d="M160 244 m0 -3 a3 3 0 1 1 3 3 a9 9 0 1 1 -9 -9 a16 16 0 1 1 16 16" fill="none" stroke="#b8784a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="184" cy="264" rx="10" ry="7" fill="#3a2414" ${O2}/></g>`)}
  ${F.spiralshell?place("mu_shell",160,258,.46):""}
  ${door("hall","Back to the Great Hall",muSign(46,252,"GREAT HALL","left"))}`},
 lab:{stretchTop:false,stretchBottom:false,name:"Time Machine Room",pos:[1,1],bg:["#3b3566","#4a4374"],exits:{down:"hall",up:"valley"},doors:{hall:"down",valley:"up"},arrive:{valley:"Whoosh! The time machine zooms you back to the museum."},draw:F=>`
  ${muUp("lab")}${muDown("lab")}
  ${muWall("#3b3566","#4a4170",212)}
  <g ${N}>${[[110,30],[300,24],[352,120],[24,140],[260,180]].map(([x,y])=>spark(x,y,.4,"#c9b8ff")).join("")}</g>
  ${muFloor(212,"#5a5288","#4a4374","#2a2450")}
  ${door("valley","Ride the time machine to long, long ago",`<g><rect x="148" y="184" width="104" height="18" rx="4" fill="${G("#6b6a8a")}" ${O}/><circle cx="200" cy="112" r="74" fill="${G("#c9a24a")}" ${O}/><circle cx="200" cy="112" r="62" fill="${LG("#8f6ae6","#2b2366")}" ${O2}/>${[0,45,90,135,180,225,270,315].map(a=>`<circle transform="rotate(${a} 200 112) translate(0 -68)" cx="200" cy="112" r="3" fill="#8a6a2a"/>`).join("")}${muSwirl(200,112,1.5)}${spark(170,80,.6,"#fff3b0")}${spark(232,140,.5,"#c9b8ff")}<rect x="148" y="26" width="104" height="20" rx="5" fill="${G("#2b2366")}" ${O2}/><text x="200" y="40" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" letter-spacing=".8" fill="#ffe9a8">TIME MACHINE</text>${tagAt(200,178,"Long ago ↑")}</g>`)}
  ${act("bigclock","Tall ticking clock",`<g>${F.bigclock?"":`<rect x="34" y="34" width="62" height="226" fill="transparent"/>`}<path d="M42 254 V100 L50 58 H80 L88 100 V254 Z" fill="${G("#8a5a33")}" ${O}/><path d="M38 66 Q65 30 92 66 Z" fill="${G("#6b4226")}" ${O}/><circle cx="65" cy="82" r="15" fill="#fffaf0" ${O2}/><path d="M65 82 V72 M65 82 H72" stroke="#3b3566" stroke-width="2" stroke-linecap="round"/><rect x="36" y="248" width="58" height="10" rx="3" fill="${G("#6b4226")}" ${O2}/>
   ${F.bigclock?`<rect x="51" y="112" width="28" height="104" rx="4" fill="${LG("#fff3b0","#ffd27a")}" ${O2}/><path d="M51 112 L34 120 V208 L51 216 Z" fill="${G("#a06a3a")}" ${O2}/>`:`<rect x="51" y="112" width="28" height="104" rx="4" fill="#2a1a10" ${O2}/><path d="M65 114 V188" stroke="#c9a24a" stroke-width="2"/><circle cx="65" cy="192" r="7" fill="${G("#ffd45c")}" ${O2}/><path d="M54 116 L60 116 L54 140 Z" fill="#ffffff" opacity=".2"/><circle cx="76" cy="166" r="2.4" fill="#ffd45c"/>`}</g>`)}
  ${F.bigclock?place("mu_time",65,198,.36):""}
  <g ${N}><rect x="290" y="186" width="94" height="60" rx="6" fill="${G("#6b6a8a")}" ${O}/><rect x="298" y="194" width="44" height="26" rx="3" fill="#1b2a3a" stroke="${INK}" stroke-width="2"/><path d="M304 214 Q310 202 318 206 Q322 198 330 204 L336 214 Z" fill="#8fd16a"/>${[[352,202,"#ff5c5c"],[368,202,"#ffd45c"],[352,222,"#4cd2a0"],[368,222,"#9fe7ff"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="5" fill="${c}" ${O2}/>`).join("")}<path d="M320 232 V244" stroke="#c9a24a" stroke-width="3"/><path d="M306 238 L330 238" stroke="#2b2366" stroke-width="4" stroke-linecap="round"/><path d="M372 186 V170" stroke="#c9a24a" stroke-width="3"/><circle cx="372" cy="166" r="5" fill="#ff5c5c" ${O2}/></g>
  ${door("hall","Go back down to the Great Hall",muSign(200,298,"GREAT HALL","down"))}`},
 valley:{name:"Dino Valley",pos:[1,0],bg:["#ffb98a","#5fae45"],exits:{left:"cave",right:"swamp",down:"lab"},doors:{cave:"left",swamp:"right",lab:"down"},arrive:{lab:"Whoosh! The time machine zooms you back to long, long ago!"},draw:F=>`
  ${muUp("valley")}${muDown("valley")}
  <rect width="400" height="206" fill="${LG("#ffb98a","#ffe7c2")}" ${N}/>${sun(56,48)}${cloud(100,44,.5)}
  <g ${N}><path d="M150 206 L194 96 H218 L266 206 Z" fill="${G("#a07a6a")}" opacity=".85"/><path d="M194 96 H218 L222 106 Q212 116 206 104 Q200 114 190 106 Z" fill="#ff8a2e"/>${muSteam(198,90,1)}<path d="M-10 206 Q60 150 140 206 Z" fill="#7fb84f" opacity=".8"/></g>
  ${muFlyer(150,58,.8)}${muFlyer(250,40,.6)}
  <rect y="200" width="400" height="104" fill="${LG("#8fd16a","#5fae45")}" ${O} ${N}/>
  ${muPalm(26,212,96,.9)}
  <g ${N}><path d="M286 304 L292 180 Q296 120 316 108 H404 V304 Z" fill="${G("#c39a72")}" ${O}/><path d="M296 160 Q340 150 404 158 M292 220 Q340 210 404 216 M300 130 Q340 124 404 128" stroke="#9a7452" stroke-width="2.4" fill="none" opacity=".6"/></g>
  ${muPrint(196,224,1,-8)}${muPrint(176,246,1,6)}${muPrint(196,270,1,-8)}
  ${act("giantfern","Giant ferns",F.giantfern?`<g>${muFern(126,272,1.8,"#4f9a3f",-58)}${muFern(126,272,1.9,"#5fae45",-40)}${muFern(134,272,1.9,"#4f9a3f",40)}${muFern(134,272,1.8,"#5fae45",58)}</g>`:`<g><rect x="76" y="138" width="112" height="136" fill="transparent"/>${muFern(128,272,1.9,"#4f9a3f",-30)}${muFern(130,272,2.1,"#5fae45",0)}${muFern(132,272,1.9,"#4f9a3f",30)}${muFern(114,274,1.4,"#6fc25a",-52)}${muFern(146,274,1.4,"#6fc25a",52)}<path d="M118 172 l-4 -6 M142 172 l4 -6" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".5"/></g>`)}
  ${F.giantfern?place("mu_stego",130,250,.46):""}
  ${act("nest","Twiggy nest on the cliff",`<g>${F.nest?"":`<rect x="300" y="66" width="80" height="50" fill="transparent"/>`}<ellipse cx="340" cy="106" rx="32" ry="10" fill="${G("#a0703f")}" ${O}/><path d="M312 102 L326 110 M330 98 L344 110 M350 98 L366 108 M318 110 L338 100" stroke="#7a5228" stroke-width="2" stroke-linecap="round"/>${F.nest?"":`<path d="M326 86 l-5 -7 M340 82 V74 M354 86 l5 -7" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity=".55"/><path d="M332 98 Q340 88 350 98" fill="#f2a65a" ${O2}/>`}</g>`)}
  ${F.nest?place("mu_ptero",340,92,.36,{noShadow:true}):""}
  ${door("lab","Ride the time machine back to the museum",`<g><rect x="186" y="220" width="92" height="84" fill="transparent"/><ellipse cx="232" cy="284" rx="42" ry="9" fill="${G("#6b6a8a")}" ${O}/><path d="M198 282 Q198 230 232 228 Q266 230 266 282 Z" fill="${G("#c9a24a")}" ${O}/><path d="M207 280 Q207 240 232 238 Q257 240 257 280 Z" fill="${LG("#8f6ae6","#2b2366")}" ${O2}/>${muSwirl(232,262,.62)}<path d="M232 228 V216" stroke="${INK}" stroke-width="2"/><circle cx="232" cy="213" r="3.6" fill="#ff5c5c" ${O2}/>${tagAt(232,299,"Museum ↓")}</g>`)}
  ${door("cave","Go to the Cozy Cave",muWood(44,238,"CAVE","left"))}
  ${door("swamp","Go to the Steamy Swamp",muWood(356,238,"SWAMP","right"))}`},
 cave:{name:"Cozy Cave",pos:[0,0],bg:["#a9d8ff","#d6e6f2"],exits:{right:"valley"},doors:{valley:"right"},draw:F=>`
  ${muUp("cave")}${muDown("cave")}
  <rect width="400" height="206" fill="${LG("#a9d8ff","#e6f4ff")}" ${N}/>${cloud(250,42,.5)}
  <g ${N}><path d="M180 206 L262 90 L326 168 L360 128 L420 206 Z" fill="${G("#b8c8dc")}"/><path d="M262 90 L246 114 L256 110 L266 118 L278 106 Z" fill="#ffffff"/><path d="M360 128 L350 142 L362 140 L370 144 Z" fill="#ffffff"/></g>
  <rect y="200" width="400" height="104" fill="${LG("#f4faff","#d6e6f2")}" ${O} ${N}/>
  <g ${N}><path d="M-10 216 Q0 120 70 92 Q130 62 190 94 Q250 126 262 216 Z" fill="${G("#a39684")}" ${O}/><path d="M40 106 Q70 88 100 82 Q140 72 172 88 Q150 94 132 90 Q110 98 90 94 Q66 106 40 106 Z" fill="#ffffff"/>
   <path d="M86 216 Q86 132 136 130 Q186 132 186 216 Z" fill="${LG("#3a2a22","#5a4436")}" ${O}/>
   <g fill="none" stroke="#d9803a" stroke-width="1.8" stroke-linecap="round" opacity=".8"><g transform="translate(108 168) scale(.32)"><circle cx="12" cy="-17" r="15.5"/><ellipse cx="-2" cy="6" rx="25" ry="17"/><path d="M25 -16 L38 -12 L25 -8"/></g><path d="M150 160 l8 -6 l8 6 M152 172 h14"/></g></g>
  <g ${N}><path d="M30 284 L62 270 M30 270 L62 284" stroke="#8a5a33" stroke-width="6" stroke-linecap="round"/><path d="M36 270 Q34 250 46 236 Q46 250 52 246 Q60 256 56 270 Z" fill="${G("#ff8a2e")}" ${O2}/><path d="M42 268 Q42 256 47 250 Q50 260 52 268 Z" fill="#ffd23f"/></g>
  ${act("rock","Big rock at the cave door",F.rock?`<g><path d="M200 248 Q196 212 222 206 Q252 204 256 234 Q258 248 250 250 Z" fill="${G("#8a7f6e")}" ${O}/><path d="M214 216 Q222 210 232 212" stroke="#b3a994" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`:`<g><rect x="94" y="160" width="86" height="64" fill="transparent"/><path d="M96 222 Q92 178 128 168 Q170 164 178 202 Q180 218 172 224 Z" fill="${G("#8a7f6e")}" ${O}/><path d="M112 184 Q124 174 140 176" stroke="#b3a994" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>`)}
  ${F.rock?place("mu_cave",136,202,.46):""}
  ${act("snowbank","Big snowbank",F.snowbank?`<g><path d="M226 286 Q232 266 256 266 Q270 258 286 266 Q312 264 318 286 Z" fill="${G("#ffffff")}" ${O}/></g>`:`<g><rect x="232" y="222" width="88" height="62" fill="transparent"/><path d="M234 284 Q236 236 276 232 Q316 236 318 284 Z" fill="${G("#ffffff")}" ${O}/><path d="M286 234 q2 -8 6 -6 q2 -6 6 0" stroke="#7d5232" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M250 254 Q262 246 274 250" stroke="#d6e6f2" stroke-width="3" fill="none" stroke-linecap="round"/></g>`)}
  ${F.snowbank?place("mu_mammoth",274,258,.46):""}
  ${door("valley","Go to Dino Valley",muWood(356,238,"VALLEY","right"))}`},
 swamp:{name:"Steamy Swamp",pos:[2,0],bg:["#cde8b8","#5f8a4a"],exits:{left:"valley"},doors:{valley:"left"},draw:F=>`
  ${muUp("swamp")}${muDown("swamp")}
  <rect width="400" height="206" fill="${LG("#cde8b8","#f0f6d8")}" ${N}/>${sun(330,44)}${muFlyer(150,52,.8)}
  ${muPalm(250,208,120,.9)}${muPalm(370,208,100,.8)}${muPalm(90,208,110,.8)}
  <rect y="200" width="400" height="104" fill="${LG("#7fae5a","#5f8a4a")}" ${O} ${N}/>
  <g ${N}><ellipse cx="250" cy="220" rx="90" ry="13" fill="${G("#5fa08a")}" ${O}/>${muSteam(220,214,.8)}${muSteam(280,212,.7)}${[[170,226],[182,230],[330,226],[344,230]].map(([x,y])=>`<path d="M${x} ${y} V${y-34}" stroke="#5f7a3a" stroke-width="3"/><ellipse cx="${x}" cy="${y-38}" rx="3.6" ry="8" fill="${G("#8a5a33")}"/>`).join("")}</g>
  ${act("log","Hollow log",F.log?`<g><rect x="80" y="236" width="90" height="38" rx="19" fill="${G("#8a5a33")}" ${O}/><ellipse cx="170" cy="255" rx="11" ry="19" fill="${G("#c9925c")}" ${O2}/><ellipse cx="170" cy="255" rx="6" ry="12" fill="#3a2414"/><path d="M96 248 H150 M104 262 H156" stroke="#6b4226" stroke-width="2" opacity=".6"/></g>`:`<g><rect x="84" y="222" width="122" height="58" fill="transparent"/><rect x="92" y="232" width="100" height="40" rx="20" fill="${G("#8a5a33")}" ${O}/><ellipse cx="192" cy="252" rx="12" ry="20" fill="${G("#c9925c")}" ${O2}/><ellipse cx="192" cy="252" rx="7" ry="13" fill="#3a2414"/><circle cx="190" cy="250" r="1.8" fill="#ffffff"/><circle cx="195" cy="250" r="1.8" fill="#ffffff"/><path d="M108 244 H160 M116 260 H170" stroke="#6b4226" stroke-width="2" opacity=".6"/><ellipse cx="128" cy="233" rx="18" ry="5" fill="#6fae4a"/></g>`)}
  ${F.log?place("mu_trike",200,252,.44):""}
  ${act("egg","Big spotted egg",F.egg?`<g><ellipse cx="316" cy="278" rx="42" ry="12" fill="${G("#a0703f")}" ${O}/><path d="M290 274 L306 282 M318 272 L334 282 M344 274 L330 284" stroke="#7a5228" stroke-width="2" stroke-linecap="round"/><path d="M276 284 l8 -8 l6 6 Z M352 286 l6 -9 l6 7 Z" fill="#fff6e0" ${O2}/></g>`:`<g><rect x="272" y="212" width="88" height="80" fill="transparent"/><ellipse cx="316" cy="278" rx="42" ry="12" fill="${G("#a0703f")}" ${O}/><ellipse cx="316" cy="248" rx="23" ry="29" fill="${G("#fff6e0")}" ${O}/><g fill="#9fd67a"><ellipse cx="306" cy="236" rx="4.6" ry="3.4"/><ellipse cx="324" cy="250" rx="5.4" ry="3.6"/><ellipse cx="308" cy="262" rx="3.6" ry="2.6"/><ellipse cx="326" cy="230" rx="3" ry="2.2"/></g><path d="M300 242 l6 4 l4 -5 l5 5" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M290 274 L306 282 M318 272 L334 282 M344 274 L330 284" stroke="#7a5228" stroke-width="2" stroke-linecap="round"/></g>`)}
  ${F.egg?place("mu_egg",316,256,.46):""}
  ${door("valley","Go back to Dino Valley",muWood(44,238,"VALLEY","left"))}`}},
 msg:{mapboard:"Flip! The museum map falls flat on the floor.",slab:"Tap tap tap... the stone slab cracks open!",amber:"Whoosh! The velvet cloth slides off the glass dome.",jellytank:"Click! The jellyfish tank lights up.",spiralshell:"You peek inside the giant spiral shell...",bigclock:"Bong! Bong! The clock door swings open.",rock:"Heave-ho! The big rock rolls out of the way.",snowbank:"Poof! The snowbank flops over.",giantfern:"Swish! You push the giant ferns apart.",nest:"Rustle rustle... somebody is sitting in the nest!",log:"Knock knock! Somebody is in the hollow log.",egg:"Crack... crack... CRACK! The egg hatches!"}}
