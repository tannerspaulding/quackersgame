{id:"sports",n:17,name:"Badgers Get Sporty",start:"gate",bridge:"courtyard",
 idea:"A made-up sports complex with a snack stand at the front gate, a soccer field, a basketball court, a swimming pool and a locker room. Coach Badger's whistles went flying all over the place, and every duck you find brings one back. A locked gate at the far side of the soccer field faces the school and leads to the Courtyard.",
 helper:{name:"Coach Badger",token:"whistle",plural:"whistles",icon:"whistle",art:toyBadger,reward:"It blows every whistle at once: TWEEEET! Game on!"},
 hide:{sp_hotdog:"spsnack",sp_cheer:"sppile",sp_cannon:"spsplash",sp_sock:"spbag"},
 ducks:[
  {id:"sp_plain",name:"Yellow Duck",tier:"Easy",area:"gate",c:YEL,hint:"Waiting by the ticket booth"},
  {id:"sp_hotdog",name:"Hot Dog Duck",tier:"Sneaky",area:"gate",c:{body:"#ff7a5c",wing:"#e05a3c",beak:"#ffd23f"},acc:"spbunback spbun",hint:"Keeping warm at the snack stand"},
  {id:"sp_ref",name:"Referee Duck",tier:"Tricky",area:"soccer",c:{body:"#ffe08a",wing:"#f5c84f",beak:"#ff8a3d"},acc:"spref",hint:"Peeking out from behind the scoreboard"},
  {id:"sp_goalie",name:"Goalie Duck",tier:"Tricky",area:"soccer",c:{body:"#9fe0b0",wing:"#6fcf8a",beak:"#ff8a3d"},acc:"spband spgloves",hint:"All tangled up in the soccer net"},
  {id:"sp_cheer",name:"Cheer Duck",tier:"Sneaky",area:"soccer",c:{body:"#ffc2dc",wing:"#ff9dc6",beak:"#ff8a3d"},acc:"sppoms",hint:"Hiding in a pile of pom-poms on the bleachers"},
  {id:"sp_dunk",name:"Slam Dunk Duck",tier:"Rare",area:"court",c:{body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},acc:"spjersey spband",hint:"Hanging on the hoop"},
  {id:"sp_rack",name:"Ball Rack Duck",tier:"Sneaky",area:"court",c:{body:"#ff8a3d",wing:"#e06a20",beak:"#ffd23f"},acc:"spseams",hint:"Mixed in with the basketballs"},
  {id:"sp_life",name:"Lifeguard Duck",tier:"Tricky",area:"pool",c:{body:"#fff1cf",wing:"#ffe0a0",beak:"#ff8a3d"},acc:"spvisor spfloat",hint:"Watching the pool from way up high"},
  {id:"sp_cannon",name:"Cannonball Duck",tier:"Rare",area:"pool",c:{body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"spcap spdrops",hint:"SPLOOSH! Right in the middle of a splash"},
  {id:"sp_sock",name:"Stinky Sock Duck",tier:"Sneaky",area:"locker",c:{body:"#d6e6a0",wing:"#b8cc78",beak:"#ff8a3d"},acc:"spsock spstink",hint:"Something smells in a gym bag"},
  {id:"sp_trophy",name:"Trophy Duck",tier:"Rare",area:"locker",c:{body:"#ffd45c",wing:"#e0a800",beak:"#ffb03a"},acc:"sptrophy sptrophyshine",hint:"Shining with the trophies"},
  {id:"sp_badger",name:"Badger Duck",tier:"Legendary",area:"gate",helper:true,art:()=>toyBadger(true),hint:"Find every duck here to get all the whistles, then tap Coach Badger"}],
 areas:{
 gate:{name:"Front Gate",pos:[1,1],bg:["#8fd3ff","#d9cfc0"],exits:{left:"soccer",right:"pool",up:"court",down:"locker"},doors:{soccer:"left",pool:"right",court:"up",locker:"down"},draw:F=>`
  ${spUp("gate")}${spDown("gate")}
  ${wSky("#8fd3ff","#e2f6ff")}${sun(48,40)}${cloud(300,40,.5)}
  <g ${N}><rect x="100" y="70" width="200" height="130" rx="6" fill="${G("#dfe6ef")}" ${O}/><path d="M100 96 H300" stroke="#b9c6d6" stroke-width="3"/>${[120,150,250,280].map(x=>`<rect x="${x-10}" y="108" width="20" height="26" rx="3" fill="${G("#bfe8ff")}" ${O2}/>`).join("")}</g>
  ${wGround(198,"#e8e0d0","#d9cfc0")}
  <g ${N}><rect x="142" y="40" width="12" height="160" rx="3" fill="${G("#2f6fd6")}" ${O}/><rect x="246" y="40" width="12" height="160" rx="3" fill="${G("#2f6fd6")}" ${O}/>
   <rect x="104" y="18" width="192" height="34" rx="8" fill="${G("#ffcb2f")}" ${O}/><text x="200" y="40.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="14.4" letter-spacing=".4" fill="#2f4a8a">BADGERS GET SPORTY</text>
   ${spSoccer(122,18,9)}${spBall(278,18,9)}</g>
  ${door("court","Go up to the Basketball Court",`<g><rect x="166" y="104" width="68" height="94" rx="6" fill="${G("#7a54c8")}" ${O}/><rect x="172" y="110" width="27" height="88" rx="3" fill="${G("#a583ee")}" ${O2}/><rect x="201" y="110" width="27" height="88" rx="3" fill="${G("#a583ee")}" ${O2}/><circle cx="195" cy="156" r="2.4" fill="#4a2f8a"/><circle cx="205" cy="156" r="2.4" fill="#4a2f8a"/>${tagAt(200,132,"Court ↑")}</g>`)}
  <g ${N}><rect x="18" y="110" width="74" height="90" rx="4" fill="${G("#ff5c5c")}" ${O}/><path d="M12 110 L55 86 L98 110 Z" fill="${G("#ffffff")}" ${O}/><rect x="28" y="124" width="54" height="34" rx="4" fill="${G("#bfe8ff")}" ${O2}/><rect x="22" y="160" width="66" height="8" rx="2" fill="${G("#e0483a")}" ${O2}/>${tagAt(55,184,"TICKETS")}</g>
  ${place("sp_plain",124,250,.42)}
  <g ${N}><rect x="300" y="112" width="88" height="88" rx="4" fill="${G("#fff6d8")}" ${O}/>
   <path d="M292 112 H396 L392 96 H296 Z" fill="${G("#ff5c5c")}" ${O}/>${[0,1,2,3,4].map(i=>`<path d="M${296+i*20} 112 l10 0 l-2 -16 h-8 Z" fill="#ffffff" opacity=".8"/>`).join("")}
   <rect x="304" y="148" width="80" height="10" rx="2" fill="${G("#e0a868")}" ${O2}/>${tagAt(344,180,"SNACKS","#e0483a")}
   <rect x="352" y="124" width="26" height="22" rx="3" fill="${G("#ffcb2f")}" ${O2}/><path d="M356 130 h18 M356 136 h14" stroke="#e0483a" stroke-width="2"/></g>
  ${F.spsnack?place("sp_hotdog",326,134,.3,{noShadow:true}):""}
  ${act("spsnack","The hot dog warmer",F.spsnack?`<g ${N}><rect x="308" y="140" width="38" height="10" rx="3" fill="#ffd8a8" opacity=".8"/><path d="M308 122 L312 104 H342 L346 122" fill="#d6f1ff" fill-opacity=".6" stroke="${INK}" stroke-opacity=".3" stroke-width="1.4"/></g>`:`<g><rect x="304" y="114" width="46" height="36" fill="transparent"/><rect x="308" y="122" width="38" height="26" rx="4" fill="#d6f1ff" fill-opacity=".75" stroke="${INK}" stroke-opacity=".35" stroke-width="1.8"/>${[0,1,2].map(i=>`<rect x="${312+i*11}" y="138" width="9" height="6" rx="3" fill="#ff7a5c"/>`).join("")}<path d="M312 128 q2 -4 0 -8 M326 128 q2 -4 0 -8" stroke="#ffffff" stroke-width="1.6" fill="none"/></g>`)}
  ${HELP("sports",200,246,.6)}
  ${door("soccer","Go to the Soccer Field",wSign(56,284,"SOCCER","left"))}
  ${door("pool","Go to the Swimming Pool",wSign(344,284,"POOL","right"))}
  ${door("locker","Go down to the Locker Room",wSign(282,300,"LOCKERS","down"))}`},
 soccer:{name:"Soccer Field",pos:[0,1],bg:["#8fd3ff","#4f9a3f"],get exits(){ return cyOpen()?{right:"gate",left:"courtyard:yard"}:{right:"gate"}; },doors:{gate:"right","courtyard:yard":"left"},draw:F=>`
  ${spUp("soccer")}${spDown("soccer")}
  ${wSky("#8fd3ff","#e2f6ff")}${cloud(200,40,.5)}
  ${spBleach(214,58,180,4)}
  <g ${N}>${[[236,58,"#ff5c5c"],[268,58,"#ffcb2f"],[340,58,"#3fb86a"],[300,74,"#2f6fd6"],[364,74,"#ff8fb8"],[250,90,"#ffcb2f"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/>`).join("")}</g>
  ${F.sppile?place("sp_cheer",316,80,.3,{noShadow:true}):""}
  ${act("sppile","A pile of pom-poms",F.sppile?`<g ${N}>${[[296,92,"#ff5c8a"],[336,94,"#2f6fd6"]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".9"/>`).join("")}</g>`:`<g><rect x="290" y="56" width="54" height="44" fill="transparent"/>${[[304,86,"#ff5c8a"],[318,80,"#2f6fd6"],[330,88,"#ffcb2f"],[312,94,"#ffcb2f"],[326,74,"#ff5c8a"],[296,94,"#2f6fd6"],[336,96,"#ff5c8a"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})">${[0,60,120,180,240,300].map(a=>`<path d="M0 0 L${(Math.cos(a/57.3)*9).toFixed(1)} ${(Math.sin(a/57.3)*9).toFixed(1)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`).join("")}<circle r="4" fill="${c}"/></g>`).join("")}</g>`)}
  ${wGround(150,"#7fcf5f","#4f9a3f")}
  <g ${N}>${[0,1,2,3].map(i=>`<rect x="0" y="${162+i*36}" width="400" height="18" fill="#ffffff" opacity=".08"/>`).join("")}<path d="M0 262 Q200 250 400 262" fill="none" stroke="#ffffff" stroke-width="3" opacity=".8"/></g>
  ${place("sp_ref",124,92,.34,{noShadow:true})}
  <g ${N}><rect x="106" y="80" width="6" height="74" fill="${G("#8a94a8")}" ${O2}/><rect x="176" y="80" width="6" height="74" fill="${G("#8a94a8")}" ${O2}/>
   <rect x="96" y="30" width="96" height="58" rx="5" fill="${G("#2b3a55")}" ${O}/><text x="120" y="46" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8" fill="#ffffff">DUCKS</text><text x="168" y="46" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8" fill="#ffffff">BADGERS</text>
   <rect x="106" y="52" width="28" height="22" rx="3" fill="#1a1a1a"/><rect x="154" y="52" width="28" height="22" rx="3" fill="#1a1a1a"/><text x="120" y="69" text-anchor="middle" font-family="monospace" font-weight="900" font-size="16" fill="#ffcb2f">3</text><text x="168" y="69" text-anchor="middle" font-family="monospace" font-weight="900" font-size="16" fill="#ffcb2f">3</text></g>
  <g ${N}><path d="M222 204 V128 H332 V204" fill="#ffffff" fill-opacity=".25" stroke="#ffffff" stroke-width="6" stroke-linejoin="round"/><path d="M222 128 L234 138 H320 L332 128" fill="none" stroke="#ffffff" stroke-width="3" opacity=".7"/></g>
  ${place("sp_goalie",286,184,.38)}
  <g ${N} stroke="#ffffff" stroke-width="1.4" opacity=".85">${[236,248,260,272,284,296,308,320].map(x=>`<path d="M${x} 134 V204"/>`).join("")}${[142,154,166,178,190].map(y=>`<path d="M226 ${y} H328"/>`).join("")}</g>
  <g ${N}><path d="M218 204 V124 H336 V204" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="7"/><path d="M218 204 V124 H336 V204" fill="none" stroke="#ffffff" stroke-width="5"/></g>
  <g ${N}>${spSoccer(186,232,10)}${wTuft(90,250,"#3f8a2e")}${wTuft(370,240,"#3f8a2e")}</g>
  ${cyGate("sports","left")}
  ${door("gate","Back to the Front Gate",wSign(344,280,"GATE","right"))}`},
 court:{name:"Basketball Court",pos:[1,0],bg:["#e6ecf2","#e0a868"],exits:{down:"gate"},doors:{gate:"down"},draw:F=>`
  ${spUp("court")}${spDown("court")}
  <rect width="400" height="210" fill="${LG("#f3f6fa","#e6ecf2")}" ${N}/>
  <rect y="200" width="400" height="110" fill="${LG("#f0c088","#e0a868")}" ${O} ${N}/>
  <g ${N}>${[220,240,260,280].map(y=>`<path d="M0 ${y} H400" stroke="#b8784a" stroke-width="1.6" opacity=".35"/>`).join("")}
   <path d="M130 300 L150 226 H250 L270 300" fill="#7a54c8" fill-opacity=".3" stroke="#ffffff" stroke-width="3"/><ellipse cx="200" cy="226" rx="50" ry="12" fill="none" stroke="#ffffff" stroke-width="3"/><path d="M40 300 Q200 170 360 300" fill="none" stroke="#ffffff" stroke-width="3" opacity=".8"/></g>
  ${spPennants(-7,8,10,42,["#7a54c8","#ffcb2f"])}
  <g ${N}><rect x="18" y="36" width="70" height="40" rx="4" fill="${G("#2b3a55")}" ${O}/><text x="53" y="52" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8" fill="#ffffff">HOME   GUEST</text><text x="38" y="70" text-anchor="middle" font-family="monospace" font-weight="900" font-size="13" fill="#ff5c5c">88</text><text x="68" y="70" text-anchor="middle" font-family="monospace" font-weight="900" font-size="13" fill="#ff5c5c">87</text>
   <rect x="196" y="110" width="8" height="90" fill="${G("#8a94a8")}" ${O2}/><rect x="146" y="30" width="108" height="72" rx="4" fill="${G("#ffffff")}" ${O}/><rect x="182" y="58" width="36" height="28" fill="none" stroke="#e0483a" stroke-width="3"/><rect x="194" y="100" width="12" height="12" fill="${G("#8a94a8")}" ${O2}/></g>
  ${place("sp_dunk",205,94,.3,{noShadow:true})}
  <g ${N}><ellipse cx="200" cy="100" rx="20" ry="5" fill="none" stroke="#ff5c3d" stroke-width="3.6"/><path d="M182 101 L188 126 H212 L218 101 M190 102 L195 126 M200 104 V126 M210 102 L205 126 M184 110 H216 M187 118 H213" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".95"/></g>
  <g ${N}><rect x="22" y="134" width="120" height="8" rx="3" fill="${G("#8a94a8")}" ${O2}/><rect x="22" y="170" width="120" height="8" rx="3" fill="${G("#8a94a8")}" ${O2}/><rect x="24" y="134" width="6" height="74" fill="${G("#5b6b80")}"/><rect x="134" y="134" width="6" height="74" fill="${G("#5b6b80")}"/>
   ${[42,66,90,114].map(x=>spBall(x,122,11)).join("")}${[42,90,114].map(x=>spBall(x,158,11)).join("")}${[52,80,108].map(x=>spBall(x,196,11)).join("")}</g>
  ${place("sp_rack",66,160,.22,{noShadow:true})}
  <g ${N}>${spBall(312,230,13)}${spBall(250,272,12,"#ff9a3d")}<rect x="300" y="150" width="80" height="54" rx="4" fill="${G("#5fa0ff")}" ${O}/><rect x="300" y="166" width="80" height="6" fill="#2f6fd6" opacity=".6"/><rect x="300" y="184" width="80" height="6" fill="#2f6fd6" opacity=".6"/></g>
  ${door("gate","Back down to the Front Gate",wSign(200,296,"GATE","down"))}`},
 pool:{name:"Swimming Pool",pos:[2,1],bg:["#8fd3ff","#f3e2c4"],exits:{left:"gate"},doors:{gate:"left"},draw:F=>`
  ${spUp("pool")}${spDown("pool")}
  ${wSky("#8fd3ff","#e2f6ff")}${sun(60,44)}${cloud(170,36,.5)}
  <g ${N}>${[0,1,2,3,4,5].map(i=>`<rect x="${-10+i*70}" y="120" width="60" height="40" rx="3" fill="${G(i%2?"#ffffff":"#ff9a3d")}" opacity=".9" ${O2}/>`).join("")}<path d="M-10 118 H410" stroke="#e0483a" stroke-width="3"/></g>
  ${wGround(156,"#f8ecd2","#f3e2c4")}
  <g ${N}><rect x="70" y="182" width="320" height="104" rx="8" fill="${LG("#6fd2ff","#2f9fe0")}" ${O}/>
   ${[208,234,260].map(y=>`<path d="M74 ${y} H386" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="8 6" opacity=".8"/>`).join("")}
   <path d="M90 196 q10 -6 20 0 t20 0 M220 250 q10 -6 20 0 t20 0 M300 214 q10 -6 20 0 t20 0" fill="none" stroke="#ffffff" stroke-width="2" opacity=".6"/>
   <path d="M80 172 V200 M96 172 V200" stroke="#c9cfe0" stroke-width="4" stroke-linecap="round"/><path d="M80 180 H96 M80 190 H96" stroke="#c9cfe0" stroke-width="3"/>
   <rect x="96" y="150" width="70" height="8" rx="3" fill="${G("#2fb8a6")}" ${O2}/><rect x="96" y="156" width="10" height="20" fill="${G("#8a94a8")}"/></g>
  <g ${N}><path d="M324 176 L336 62 M372 176 L360 62" stroke="${G("#ffffff")}" stroke-width="7" stroke-linecap="round"/><path d="M324 176 L336 62 M372 176 L360 62" stroke="${INK}" stroke-opacity=".25" stroke-width="1"/><path d="M330 120 H366 M327 150 H369" stroke="#ffffff" stroke-width="4"/><rect x="328" y="66" width="40" height="8" rx="3" fill="${G("#e0483a")}" ${O2}/><path d="M334 66 V48 M362 66 V48" stroke="#e0483a" stroke-width="3"/><path d="M330 46 Q348 30 366 46 Z" fill="${G("#ffcb2f")}" ${O2}/></g>
  ${place("sp_life",348,52,.3)}
  ${F.spsplash?place("sp_cannon",230,196,.4,{noShadow:true}):""}
  ${act("spsplash","A giant splash",F.spsplash?`<g ${N}><ellipse cx="230" cy="226" rx="44" ry="10" fill="#ffffff" opacity=".85"/>${[[-36,-6],[-20,-14],[20,-14],[36,-6]].map(([x,y])=>`<path d="M${230+x} 226 Q${230+x*1.2} ${206+y} ${230+x*1.4} ${200+y}" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")}</g>`:`<g><rect x="186" y="150" width="88" height="86" fill="transparent"/><path d="M196 230 Q190 196 206 184 Q206 160 222 168 Q228 146 240 166 Q256 158 254 184 Q270 196 264 230 Z" fill="#ffffff" stroke="#9fd8ff" stroke-width="2.4"/><path d="M212 226 Q210 204 222 196 M248 226 Q250 204 238 196" fill="none" stroke="#9fd8ff" stroke-width="2"/>${[[196,172],[262,170],[230,152],[206,158]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#ffffff" stroke="#9fd8ff" stroke-width="1.6"/>`).join("")}</g>`)}
  <g ${N}><g transform="translate(150 232)"><circle r="14" fill="none" stroke="#ff5c5c" stroke-width="7"/><circle r="14" fill="none" stroke="#ffffff" stroke-width="7" stroke-dasharray="11 11"/></g>${wTuft(30,180,"#7fbf5f")}</g>
  ${door("gate","Back to the Front Gate",wSign(40,268,"GATE","left"))}`},
 locker:{name:"Locker Room",pos:[1,2],bg:["#dfe8f0","#b9c6d6"],exits:{up:"gate"},doors:{gate:"up"},draw:F=>`
  ${spUp("locker")}${spDown("locker")}
  <rect width="400" height="210" fill="${LG("#eef3f8","#dfe8f0")}" ${N}/>
  <rect y="200" width="400" height="110" fill="#b9c6d6" ${O} ${N}/>
  <g ${N}>${Array.from({length:6},(_,c)=>Array.from({length:3},(_,r)=>(r+c)%2?`<rect x="${c*68}" y="${202+r*36}" width="68" height="36" fill="#a6b5c8"/>`:"").join("")).join("")}</g>
  <g ${N}>${Array.from({length:7},(_,i)=>scLocker(10+i*30,58,i%2?"#2f6fd6":"#5fa0ff",140,28)).join("")}<rect x="8" y="48" width="214" height="12" rx="3" fill="${G("#8a94a8")}" ${O2}/>
   <rect x="66" y="118" width="18" height="12" rx="2" fill="#ffffff" opacity=".8"/><text x="75" y="127.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8" fill="#2f4a8a">17</text>
   <rect x="30" y="226" width="200" height="12" rx="4" fill="${G("#c98a4f")}" ${O}/><rect x="44" y="238" width="8" height="30" fill="${G("#8a94a8")}"/><rect x="208" y="238" width="8" height="30" fill="${G("#8a94a8")}"/>
   <g transform="translate(70 222)"><rect x="-16" y="-6" width="32" height="6" rx="2" fill="#ffffff"/><rect x="-16" y="-10" width="32" height="5" rx="2" fill="#ff8fb8"/></g></g>
  ${F.spbag?place("sp_sock",156,206,.34,{noShadow:true}):""}
  ${act("spbag","A gym bag",F.spbag?`<g ${N}><path d="M126 226 Q124 212 134 210 H178 Q188 212 186 226 Z" fill="${G("#3fb86a")}" ${O2}/></g>`:`<g><rect x="120" y="186" width="72" height="44" fill="transparent"/><path d="M126 226 Q120 196 140 192 H172 Q192 196 186 226 Z" fill="${G("#3fb86a")}" ${O}/><path d="M144 192 Q156 176 168 192" fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="3"/><path d="M132 204 H180" stroke="#ffcb2f" stroke-width="2.4" stroke-dasharray="2 2"/><g fill="none" stroke="#8fd16a" stroke-width="2.2" stroke-linecap="round" opacity=".8"><path d="M134 186 q-4 -5 0 -10 t0 -10"/><path d="M178 186 q-4 -5 0 -10 t0 -10"/></g></g>`)}
  <g ${N}><rect x="248" y="56" width="132" height="144" rx="6" fill="${G("#a8713f")}" ${O}/><rect x="256" y="64" width="116" height="128" rx="3" fill="#d6f1ff" opacity=".7"/>
   <path d="M256 112 H372 M256 156 H372" stroke="#a8713f" stroke-width="4"/>${tagAt(314,52,"TROPHIES","#a8713f")}
   ${[[276,108,1],[342,108,1.1],[278,152,.9],[306,152,1],[350,152,.9],[284,190,1.1],[350,190,1]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-8" y="-5" width="16" height="5" rx="1" fill="${G("#a8713f")}" ${O2}/><path d="M-6 -5 Q-8 -22 -11 -28 H11 Q8 -22 6 -5 Z" fill="${G("#ffd45c")}" ${O2}/><path d="M-11 -26 q-7 2 -2 10 M11 -26 q7 2 2 10" fill="none" stroke="#e0a800" stroke-width="2.2"/></g>`).join("")}</g>
  ${place("sp_trophy",312,96,.3,{noShadow:true})}
  <g ${N}><path d="M262 70 L276 84 M262 120 L280 138 M340 160 L356 176" stroke="#ffffff" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>
  ${door("gate","Back up to the Front Gate",wSign(344,262,"GATE","up"))}`}
 },
 msg:{spsnack:"You lift the lid of the hot dog warmer. Toasty!",sppile:"You shake the pom-poms. Go, team, go!",spsplash:"SPLOOSH! Someone did a cannonball!",spbag:"You unzip the gym bag. Phew! What a smell!"}}
