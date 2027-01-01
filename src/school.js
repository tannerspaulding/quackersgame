{id:"school",n:16,name:"Quackers Academy",start:"hall",bridge:"courtyard",
 idea:"A made-up school with a front hall full of cubbies, a classroom, a library, a lunchroom and a playground. The Class Hamster's crayons rolled all over the school, and every duck you find brings one back. A locked gate at the far end of the playground leads to the Courtyard.",
 helper:{name:"Class Hamster",token:"crayon",plural:"crayons",icon:"crayon",art:toyHamster,reward:"It draws you a gold star with every crayon at once!"},
 hide:{sc_backpack:"sccubby",sc_monitor:"sccase",sc_pet:"scdesk",sc_science:"scvolcano",sc_bookworm:"scbooks",sc_shhh:"scnook",sc_pizza:"scpizza"},
 ducks:[
  {id:"sc_plain",name:"Yellow Duck",tier:"Easy",area:"hall",c:YEL,hint:"Waiting by the cubbies"},
  {id:"sc_backpack",name:"Backpack Duck",tier:"Sneaky",area:"hall",c:{body:"#ffe08a",wing:"#f5c84f",beak:"#ff8a3d"},acc:"scpack scstrap sccap",hint:"Zipped up inside a cubby"},
  {id:"sc_monitor",name:"Hall Monitor Duck",tier:"Rare",area:"hall",c:{body:"#ffffff",wing:"#dfe6ef",beak:"#ff8a3d"},acc:"scsash",hint:"Standing guard behind something shiny"},
  {id:"sc_pet",name:"Teacher's Pet Duck",tier:"Sneaky",area:"classroom",c:{body:"#ffc2dc",wing:"#ff9dc6",beak:"#ff8a3d"},acc:"bow scapple",hint:"Under the teacher's desk"},
  {id:"sc_science",name:"Science Fair Duck",tier:"Tricky",area:"classroom",c:{body:"#9fe0b0",wing:"#6fcf8a",beak:"#ff8a3d"},acc:"sccoat scgoggle",hint:"Something is bubbling. Look behind it"},
  {id:"sc_bookworm",name:"Bookworm Duck",tier:"Sneaky",area:"library",c:{body:"#c9e6ff",wing:"#9fcbf2",beak:"#ff8a3d"},acc:"scround scread",hint:"Squeezed between the library books"},
  {id:"sc_shhh",name:"Shhh Duck",tier:"Rare",area:"library",c:{body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},acc:"scshh",hint:"Shh! Reading in a cozy nook"},
  {id:"sc_lunchline",name:"Lunch Line Duck",tier:"Tricky",area:"lunch",c:{body:"#fff1cf",wing:"#ffe0a0",beak:"#ff8a3d"},acc:"scnet",hint:"Serving lunch, with a hairnet on"},
  {id:"sc_pizza",name:"Pizza Day Duck",tier:"Rare",area:"lunch",c:{body:"#ffb36b",wing:"#ff8a3d",beak:"#ffd23f"},acc:"scslice",hint:"Something smells cheesy in here"},
  {id:"sc_swing",name:"Swing Duck",tier:"Tricky",area:"playground",c:{body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"scswingseat scswing",hint:"Swinging way up high"},
  {id:"sc_slide",name:"Slide Duck",tier:"Sneaky",area:"playground",c:{body:"#ffd93b",wing:"#ff9a3d",beak:"#ff5c5c"},acc:"scwhee",hint:"Halfway down the twisty slide"},
  {id:"sc_hamster",name:"Hamster Duck",tier:"Legendary",area:"classroom",helper:true,art:()=>toyHamster(true),hint:"Find every duck here to get all the crayons, then tap the Class Hamster"}],
 areas:{
 hall:{name:"Front Hall",pos:[1,1],bg:["#ffe9b8","#d9c7a8"],exits:{left:"classroom",right:"playground",up:"library",down:"lunch"},doors:{classroom:"left",playground:"right",library:"up",lunch:"down"},draw:F=>`
  ${scUp("hall")}${scDown("hall")}
  <rect width="400" height="210" fill="${LG("#fff6e0","#ffe9b8")}" ${N}/>
  <rect y="204" width="400" height="106" fill="${LG("#e8d6b8","#d9c7a8")}" ${O} ${N}/>
  <rect y="194" width="400" height="12" fill="${G("#2f6fd6")}" ${O2} ${N}/>
  ${scBanner(108,12,184,"QUACKERS ACADEMY","#2f6fd6",14)}${scClock(250,64,.8)}
  <g ${N}><rect x="16" y="88" width="128" height="108" rx="4" fill="${G("#c98a4f")}" ${O}/>
   ${[[22,94],[62,94],[22,142],[62,142],[102,142]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="36" height="44" rx="2" fill="${G("#8a5a33")}" ${O2}/>${i===1||i===4?"":`<rect x="${x+8}" y="${y+14}" width="20" height="28" rx="6" fill="${G(["#ff5c5c","#6fcf6a","#ff8fb8","#ffcb2f","#c9a6ff"][i])}" ${O2}/><path d="M${x+12} ${y+14} Q${x+18} ${y+6} ${x+24} ${y+14}" fill="none" stroke="${INK}" stroke-opacity=".4" stroke-width="1.6"/>`}`).join("")}
   <rect x="102" y="94" width="36" height="44" rx="2" fill="${G("#8a5a33")}" ${O2}/>
   ${tagAt(80,84,"CUBBIES","#8a5a33")}</g>
  ${F.sccubby?place("sc_backpack",121,128,.34,{noShadow:true}):""}
  ${act("sccubby","A backpack zipped up tight",F.sccubby?`<g ${N}><path d="M104 137 Q103 128 110 127 H132 Q139 128 138 137 Z" fill="${G("#3fb86a")}" opacity=".9" ${O2}/></g>`:`<g><rect x="102" y="94" width="36" height="44" fill="transparent"/><path d="M106 136 Q103 106 120 102 Q137 106 134 136 Z" fill="${G("#3fb86a")}" ${O}/><path d="M110 112 Q120 108 130 112" fill="none" stroke="#ffcb2f" stroke-width="2.4" stroke-dasharray="2 2"/><circle cx="130" cy="112" r="2.4" fill="#ffcb2f" ${O2}/><rect x="112" y="120" width="16" height="10" rx="3" fill="${G("#6fdc94")}" ${O2}/></g>`)}
  ${door("library","Go up to the Library",`<g><rect x="164" y="98" width="72" height="98" rx="6" fill="${G("#8a5a33")}" ${O}/><rect x="170" y="104" width="29" height="92" rx="3" fill="${G("#ffb36b")}" ${O2}/><rect x="201" y="104" width="29" height="92" rx="3" fill="${G("#ffb36b")}" ${O2}/><rect x="175" y="110" width="19" height="26" rx="3" fill="${G("#bfe8ff")}" ${O2}/><rect x="206" y="110" width="19" height="26" rx="3" fill="${G("#bfe8ff")}" ${O2}/><circle cx="195" cy="154" r="2.4" fill="#8a5a33"/><circle cx="205" cy="154" r="2.4" fill="#8a5a33"/>${tagAt(200,180,"Library ↑")}</g>`)}
  ${F.sccase?place("sc_monitor",339,186,.42):""}
  ${act("sccase","The trophy case",`<g transform="translate(${F.sccase?-22:0} 0)"><rect x="268" y="80" width="78" height="118" rx="5" fill="${G("#a8713f")}" ${O}/><rect x="274" y="86" width="66" height="104" rx="3" fill="#d6f1ff" opacity=".75"/>
   <path d="M274 122 H340 M274 158 H340" stroke="#a8713f" stroke-width="3"/>
   ${[[288,120],[318,120],[300,156],[326,156],[292,188],[318,188]].map(([x,y],i)=>`<g transform="translate(${x} ${y}) scale(${i%2?.8:1})"><rect x="-7" y="-4" width="14" height="4" rx="1" fill="${G("#a8713f")}" ${O2}/><path d="M-6 -4 Q-7 -18 -9 -22 H9 Q7 -18 6 -4 Z" fill="${G("#ffd45c")}" ${O2}/><path d="M-9 -20 q-6 2 -2 8 M9 -20 q6 2 2 8" fill="none" stroke="#e0a800" stroke-width="2"/></g>`).join("")}
   <path d="M280 92 L292 104 M284 140 L298 152" stroke="#ffffff" stroke-width="3" opacity=".7" stroke-linecap="round"/></g>`)}
  ${place("sc_plain",138,246,.42)}
  ${door("classroom","Go to the Classroom",wSign(56,262,"CLASSROOM","left"))}
  ${door("playground","Go out to the Playground",wSign(338,262,"PLAYGROUND","right"))}
  ${door("lunch","Go down to the Lunchroom",wSign(200,296,"LUNCH","down"))}`},
 classroom:{name:"Classroom",pos:[0,1],bg:["#d8f0e4","#c9a77e"],exits:{right:"hall"},doors:{hall:"right"},draw:F=>`
  ${scUp("classroom")}${scDown("classroom")}
  <rect width="400" height="210" fill="${LG("#eefaf2","#d8f0e4")}" ${N}/>
  <rect y="204" width="400" height="106" fill="${LG("#d9b98e","#c9a77e")}" ${O} ${N}/>
  <rect y="194" width="400" height="12" fill="${G("#3fb86a")}" ${O2} ${N}/>
  <g ${N}><rect x="0" y="6" width="400" height="16" fill="#ffffff" opacity=".7"/>${"ABCDEFGHIJKLMNOPQ".split("").map((c,i)=>`<text x="${12+i*23}" y="18.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" fill="${["#ff5c5c","#2f6fd6","#3fb86a","#ff9a3d"][i%4]}">${c}</text>`).join("")}
   <rect x="120" y="32" width="170" height="86" rx="5" fill="${G("#a8713f")}" ${O}/><rect x="126" y="38" width="158" height="74" rx="3" fill="#2f6a4f"/>
   <text x="205" y="68" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="16" fill="#ffffff" opacity=".9">2 + 2 = QUACK</text>
   <path d="M150 88 q10 -8 20 0 t20 0 M212 90 H268" stroke="#ffffff" stroke-width="2" fill="none" opacity=".6" stroke-linecap="round"/><rect x="230" y="108" width="16" height="4" rx="1.4" fill="#ffffff"/>
   ${scWindow(310,34,72,60)}
   <rect x="16" y="54" width="84" height="40" rx="3" fill="${G("#ffffff")}" ${O2}/>${tagAt(58,70,"SCIENCE","#3fb86a")}${tagAt(58,86,"FAIR","#ff5c5c")}</g>
  <g ${N}><rect x="18" y="168" width="96" height="8" rx="2" fill="${G("#a8713f")}" ${O2}/><rect x="24" y="176" width="6" height="30" fill="${G("#8a5a33")}" ${O2}/><rect x="102" y="176" width="6" height="30" fill="${G("#8a5a33")}" ${O2}/>
   <path d="M24 168 V112 H108 V168" fill="${G("#ffffff")}" ${O2}/><path d="M52 112 V168 M80 112 V168" stroke="${INK}" stroke-opacity=".2" stroke-width="1.4"/><circle cx="38" cy="132" r="6" fill="#ffcb2f" opacity=".7"/><path d="M60 140 h14 M60 148 h12 M88 130 h12 M88 138 h10" stroke="#2f6fd6" stroke-width="2" opacity=".6"/></g>
  ${F.scvolcano?place("sc_science",92,146,.36):""}
  ${act("scvolcano","A baking soda volcano",`<g><rect x="36" y="110" width="70" height="60" fill="transparent"/><path d="M42 168 L62 128 H80 L98 168 Z" fill="${G("#a8713f")}" ${O}/><path d="M62 128 H80 L76 136 Q71 132 66 136 Z" fill="${G("#e0483a")}" ${O2}/>
   ${F.scvolcano?`<g ${N}><path d="M60 130 Q52 106 64 100 Q66 88 78 94 Q90 90 88 104 Q96 112 82 132 Z" fill="#ffffff" stroke="${INK}" stroke-opacity=".25" stroke-width="1.4"/><path d="M62 130 Q56 146 52 160 M80 132 Q88 146 92 160" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><circle cx="56" cy="96" r="4" fill="#ff8fb8" opacity=".8"/><circle cx="84" cy="88" r="3" fill="#ff8fb8" opacity=".8"/></g>`:`<g ${N}><circle cx="68" cy="122" r="3" fill="#ff8f8f"/><circle cx="74" cy="116" r="2.4" fill="#ff8f8f"/></g>`}</g>`)}
  <g ${N}><rect x="264" y="168" width="50" height="38" fill="#6a4630"/></g>
  <g ${N}><rect x="226" y="156" width="134" height="12" rx="3" fill="${G("#a8713f")}" ${O}/><rect x="230" y="168" width="34" height="38" fill="${G("#8a5a33")}" ${O2}/><rect x="314" y="168" width="40" height="38" fill="${G("#8a5a33")}" ${O2}/><path d="M236 180 h22 M236 192 h22 M320 180 h28 M320 192 h28" stroke="#ffcb2f" stroke-width="2"/>
   <g transform="translate(250 150)"><circle r="7" fill="${G("#ff4a4a")}" ${O2}/><path d="M0 -7 q1 -4 3 -5" stroke="#6a3d1f" stroke-width="1.6" fill="none"/></g>
   <rect x="320" y="140" width="28" height="16" rx="2" fill="${G("#ffffff")}" ${O2}/><rect x="316" y="146" width="30" height="10" rx="2" fill="${G("#fff6d8")}" ${O2}/>${scCrayon(290,150,"#2f6fd6",80,.8)}</g>
  ${F.scdesk?place("sc_pet",288,196,.34,{noShadow:true}):""}
  ${act("scdesk","The teacher's chair",`<g transform="translate(${F.scdesk?62:0} 0)"><rect x="262" y="158" width="52" height="60" fill="transparent"/><rect x="270" y="150" width="34" height="36" rx="6" fill="${G("#2f6fd6")}" ${O}/><rect x="266" y="184" width="42" height="10" rx="4" fill="${G("#5fa0ff")}" ${O2}/><path d="M287 194 V212 M276 214 H298" stroke="${INK}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><circle cx="276" cy="216" r="3" fill="${INK}" opacity=".6"/><circle cx="298" cy="216" r="3" fill="${INK}" opacity=".6"/></g>`)}
  <g ${N}>${[[70,270]].map(([x,y])=>`<rect x="${x-34}" y="${y-30}" width="68" height="8" rx="2" fill="${G("#ffcb2f")}" ${O2}/><rect x="${x-30}" y="${y-22}" width="4" height="24" fill="${G("#8a94a8")}"/><rect x="${x+26}" y="${y-22}" width="4" height="24" fill="${G("#8a94a8")}"/>`).join("")}</g>
  <g ${N}><rect x="118" y="214" width="66" height="42" rx="5" fill="#e6f7ff" fill-opacity=".7" stroke="${INK}" stroke-opacity=".35" stroke-width="1.8"/><path d="M118 226 H184" stroke="${INK}" stroke-opacity=".2" stroke-width="1.4"/><circle cx="164" cy="242" r="11" fill="none" stroke="#8a94a8" stroke-width="2.6"/><path d="M164 231 V253 M153 242 H175" stroke="#8a94a8" stroke-width="1.4"/><rect x="118" y="250" width="66" height="8" rx="2" fill="#f3e2b8"/></g>
  ${HELP("school",236,250,.56)}
  ${door("hall","Back to the Front Hall",wSign(352,262,"HALL","right"))}`},
 library:{name:"Library",pos:[1,0],bg:["#f3e2c4","#b25a4a"],exits:{down:"hall"},doors:{hall:"down"},draw:F=>`
  ${scUp("library")}${scDown("library")}
  <rect width="400" height="210" fill="${LG("#fbefd8","#f3e2c4")}" ${N}/>
  <rect y="204" width="400" height="106" fill="${LG("#c46a58","#b25a4a")}" ${O} ${N}/>
  <rect y="196" width="400" height="10" fill="${G("#8a5a33")}" ${O2} ${N}/>
  <g ${N}><rect x="12" y="30" width="128" height="168" rx="4" fill="${G("#a8713f")}" ${O}/>
   ${scShelf(18,40,116,40,["#ff5c5c","#2f6fd6","#ffcb2f","#6fcf6a","#c9a6ff"])}${scShelf(18,124,116,40,["#ff9a3d","#2fb8a6","#ff8fb8","#5fa0ff"])}
   <rect x="18" y="86" width="116" height="38" fill="#6a4630"/><rect x="16" y="124" width="120" height="5" rx="1.4" fill="${G("#a8713f")}" ${O2}/>
   ${scShelf(18,86,30,34,["#6fcf6a","#ffcb2f"])}${scShelf(80,86,54,34,["#2f6fd6","#ff5c5c","#c9a6ff"])}
   <rect x="262" y="30" width="128" height="168" rx="4" fill="${G("#a8713f")}" ${O}/>
   ${scShelf(268,40,116,40,["#2fb8a6","#ff5c5c","#ffcb2f","#c9a6ff"])}${scShelf(268,86,116,38,["#6fcf6a","#ff9a3d","#5fa0ff","#ff8fb8"])}${scShelf(268,130,116,40,["#ffcb2f","#2f6fd6","#ff5c5c"])}
   <rect x="160" y="22" width="84" height="26" rx="5" fill="${G("#ffffff")}" ${O2}/><text x="202" y="39.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10" letter-spacing=".5" fill="#7a54c8">QUIET PLEASE</text></g>
  ${F.scbooks?place("sc_bookworm",64,116,.3,{noShadow:true}):""}
  ${act("scbooks","A row of books that looks a little crooked",F.scbooks?`<g ${N}><rect x="104" y="196" width="34" height="9" rx="1.4" fill="${G("#ff5c5c")}" ${O2}/></g>`:`<g><rect x="44" y="84" width="40" height="40" fill="transparent"/>${[["#ff5c5c",50,-6],["#2fb8a6",59,-3],["#ffcb2f",68,0],["#c9a6ff",76,4]].map(([c,x,r])=>`<rect x="${x}" y="90" width="9" height="34" rx="1.4" fill="${G(c)}" ${O2} transform="rotate(${r} ${x+4} 124)"/>`).join("")}</g>`)}
  <g ${N}><path d="M152 204 L206 108 L260 204 Z" fill="${G("#ff8fb8")}" ${O}/><path d="M206 108 L190 204 M206 108 L222 204" stroke="#ffffff" stroke-width="1.6" opacity=".5"/>
   <path d="M150 116 Q206 130 262 116" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4"/>${[160,176,192,208,224,240,254].map((x,i)=>`<circle cx="${x}" cy="${120+Math.sin(i/6*Math.PI)*8}" r="3" fill="${["#ffe066","#7dffcf","#ff8fb8","#bff6ff"][i%4]}" stroke="${INK}" stroke-opacity=".3" stroke-width="1"/>`).join("")}</g>
  ${F.scnook?`<g ${N}><path d="M178 204 L206 140 L234 204 Z" fill="#6a3d5a"/><ellipse cx="206" cy="200" rx="26" ry="8" fill="#ffcb2f" opacity=".7"/></g>`:""}
  ${F.scnook?place("sc_shhh",204,184,.38):""}
  ${act("scnook","A cozy blanket fort",F.scnook?`<g ${N}><path d="M206 108 L178 204 L160 204 Z" fill="${G("#ff6fa6")}" ${O2}/><path d="M206 108 L234 204 L252 204 Z" fill="${G("#ff6fa6")}" ${O2}/></g>`:`<g><path d="M206 116 L176 204 H236 Z" fill="${G("#ff6fa6")}" ${O2}/><path d="M206 120 Q204 160 206 204" stroke="${INK}" stroke-opacity=".3" stroke-width="1.6" fill="none"/><g transform="translate(206 176)"><circle r="5" fill="#ffe066" opacity=".6"/></g></g>`)}
  <g ${N}><ellipse cx="320" cy="236" rx="34" ry="18" fill="${G("#ff9a3d")}" ${O}/><ellipse cx="312" cy="226" rx="12" ry="5" fill="#fff" opacity=".35"/>
   <ellipse cx="96" cy="250" rx="30" ry="16" fill="${G("#5fa0ff")}" ${O}/><ellipse cx="88" cy="241" rx="10" ry="4" fill="#fff" opacity=".35"/>
   <g transform="translate(318 214) rotate(-10)"><path d="M-14 -8 Q-7 -11 0 -7 Q7 -11 14 -8 V6 Q7 3 0 7 Q-7 3 -14 6 Z" fill="${G("#ffcb2f")}" ${O2}/></g></g>
  ${door("hall","Back down to the Front Hall",wSign(200,296,"HALL","down"))}`},
 lunch:{name:"Lunchroom",pos:[1,2],bg:["#fff3d6","#e6eef6"],exits:{up:"hall"},doors:{hall:"up"},draw:F=>`
  ${scUp("lunch")}${scDown("lunch")}
  <rect width="400" height="210" fill="${LG("#fff8e6","#fff3d6")}" ${N}/>
  <rect y="204" width="400" height="106" fill="#e6eef6" ${O} ${N}/>
  <g ${N}>${Array.from({length:6},(_,c)=>Array.from({length:3},(_,r)=>(r+c)%2?`<rect x="${c*68}" y="${206+r*36}" width="68" height="36" fill="#c9d6e6"/>`:"").join("")).join("")}</g>
  ${scBanner(130,10,140,"PIZZA DAY!","#ff9a3d",13)}
  <g ${N}>${scWindow(16,30,60,50)}${scWindow(324,30,60,50)}
   <rect x="92" y="56" width="216" height="64" rx="4" fill="${G("#dfe6ef")}" ${O}/><rect x="98" y="62" width="204" height="52" rx="3" fill="#b9c6d6"/>
   <path d="M118 80 h40 M118 92 h30 M176 80 h40 M176 92 h36 M234 80 h46 M234 92 h30" stroke="#ffffff" stroke-width="3" opacity=".7" stroke-linecap="round"/>${tagAt(200,74,"TODAY:","#2f4a8a")}</g>
  ${place("sc_lunchline",252,132,.3,{noShadow:true})}
  <g ${N}><rect x="84" y="140" width="232" height="58" rx="4" fill="${G("#b9c6d6")}" ${O}/><rect x="84" y="136" width="232" height="10" rx="3" fill="${G("#dfe6ef")}" ${O2}/>
   ${[[104,"#6fcf6a"],[146,"#fff1cf"],[188,"#ffd23f"],[230,"#ff9a3d"],[272,"#e0483a"]].map(([x,c])=>`<rect x="${x}" y="138" width="34" height="9" rx="2" fill="#8a94a8"/><ellipse cx="${x+17}" cy="138" rx="14" ry="4" fill="${c}" ${O2}/>`).join("")}
   <rect x="84" y="104" width="232" height="6" rx="2" fill="#d6f1ff" opacity=".5" stroke="${INK}" stroke-opacity=".2"/><path d="M92 110 V136 M308 110 V136" stroke="#8a94a8" stroke-width="3"/>
   <path d="M84 168 H316" stroke="#8a94a8" stroke-width="4"/><path d="M84 176 H316" stroke="#dfe6ef" stroke-width="2" opacity=".6"/>
   ${[110,160,210].map(x=>`<rect x="${x}" y="158" width="38" height="8" rx="2" fill="${G("#ff8f8f")}" ${O2}/>`).join("")}</g>
  <g ${N}><rect x="30" y="238" width="340" height="12" rx="4" fill="${G("#5fa0ff")}" ${O}/><rect x="44" y="250" width="8" height="34" fill="${G("#8a94a8")}"/><rect x="348" y="250" width="8" height="34" fill="${G("#8a94a8")}"/>
   <rect x="20" y="276" width="360" height="8" rx="3" fill="${G("#2f6fd6")}" ${O2}/>
   <g transform="translate(84 232)"><rect x="-22" y="-6" width="44" height="8" rx="2" fill="${G("#ff8f8f")}" ${O2}/><rect x="-16" y="-14" width="10" height="10" rx="1" fill="${G("#ffffff")}" ${O2}/><path d="M-16 -14 L-11 -19 L-6 -14 Z" fill="${G("#5fa0ff")}" ${O2}/><ellipse cx="8" cy="-8" rx="9" ry="4" fill="#6fcf6a"/></g>
   <g transform="translate(184 232)"><rect x="-22" y="-6" width="44" height="8" rx="2" fill="${G("#ff8f8f")}" ${O2}/><rect x="-16" y="-14" width="10" height="10" rx="1" fill="${G("#ffffff")}" ${O2}/><path d="M-16 -14 L-11 -19 L-6 -14 Z" fill="${G("#ff8fb8")}" ${O2}/><ellipse cx="8" cy="-8" rx="9" ry="4" fill="#ffd23f"/></g></g>
  ${F.scpizza?`<g ${N}><path d="M264 232 L272 192 H320 L328 232 Z" fill="${G("#e8c98e")}" ${O}/><path d="M276 200 H316" stroke="#c9a66a" stroke-width="2"/><circle cx="296" cy="228" r="0"/></g>`:""}
  ${F.scpizza?place("sc_pizza",296,226,.36,{noShadow:true}):""}
  ${act("scpizza","A big pizza box",F.scpizza?`<g ${N}><rect x="262" y="230" width="68" height="10" rx="2" fill="${G("#f3e2b8")}" ${O2}/><path d="M270 230 Q296 222 322 230" fill="none" stroke="#ffd25c" stroke-width="4"/></g>`:`<g><rect x="256" y="200" width="80" height="44" fill="transparent"/><rect x="262" y="220" width="68" height="18" rx="2" fill="${G("#f3e2b8")}" ${O}/><rect x="262" y="214" width="68" height="8" rx="2" fill="${G("#e8c98e")}" ${O2}/>${tagAt(296,232,"PIZZA","#e0483a")}<path d="M284 210 q4 -6 0 -12 M298 210 q4 -6 0 -12 M312 210 q4 -6 0 -12" fill="none" stroke="#c9b9a8" stroke-width="2" stroke-linecap="round"/></g>`)}
  ${blPixel(352,214,.8)}
  ${door("hall","Back up to the Front Hall",wSign(56,224,"HALL","up"))}`},
 playground:{name:"Playground",pos:[2,1],bg:["#8fd3ff","#e8c98e"],get exits(){ return cyOpen()?{left:"hall",right:"courtyard:yard"}:{left:"hall"}; },doors:{hall:"left","courtyard:yard":"right"},draw:F=>`
  ${scUp("playground")}${scDown("playground")}
  ${wSky("#8fd3ff","#e2f6ff")}${sun(340,40)}${cloud(150,46,.5)}
  <g ${N}><rect x="-10" y="60" width="54" height="150" fill="${G("#e0785a")}" ${O}/>${[76,96,116,136,156,176].map((y,i)=>`<path d="M-10 ${y} H44" stroke="#c45a3c" stroke-width="1.6" opacity=".6"/>`).join("")}<rect x="-10" y="52" width="58" height="10" rx="2" fill="${G("#c45a3c")}" ${O2}/></g>
  ${wGround(196,"#8fd16a","#5fae45")}
  <path d="M60 206 Q200 196 330 206 L350 300 H40 Z" fill="${LG("#f3d9a8","#e8c98e")}" ${N}/>
  <g ${N}><path d="M64 204 L84 58 L104 204 M130 204 L150 58 L170 204" fill="none" stroke="${G("#ff5c5c")}" stroke-width="7" stroke-linecap="round"/><rect x="80" y="52" width="76" height="9" rx="4" fill="${G("#e0483a")}" ${O2}/>
   <path d="M98 61 V168 M114 61 V168" stroke="#8a94a8" stroke-width="2"/><rect x="92" y="166" width="28" height="6" rx="3" fill="${G("#2f6fd6")}" ${O2}/></g>
  <g>${(()=>{ const SWING=`<path d="M128 61 L128 158 M146 61 L146 158" stroke="#8a94a8" stroke-width="2" ${N}/>${place("sc_swing",136,152,.3,{noShadow:true})}`; return reduce?`<g transform="rotate(-34 136 60)">${SWING}</g>`:`<g><animateTransform attributeName="transform" type="rotate" values="-34 136 60;14 136 60;-34 136 60" dur="4.4s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/>${SWING}</g>`; })()}</g>
  <g ${N}><rect x="208" y="100" width="7" height="104" fill="${G("#8a94a8")}" ${O2}/><rect x="252" y="100" width="7" height="104" fill="${G("#8a94a8")}" ${O2}/>
   <path d="M204 100 H264 L258 92 H210 Z" fill="${G("#ffcb2f")}" ${O}/><path d="M204 80 L234 60 L264 80 Z" fill="${G("#2fb8a6")}" ${O}/><rect x="208" y="80" width="51" height="4" fill="#2fb8a6"/>
   ${[118,134,150,166,182].map(y=>`<path d="M208 ${y} H215" stroke="#ffffff" stroke-width="2"/>`).join("")}
   <path d="M260 102 Q318 104 300 140 Q284 168 330 176 Q352 182 352 204" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="22" stroke-linecap="round"/>
   <path d="M260 102 Q318 104 300 140 Q284 168 330 176 Q352 182 352 204" fill="none" stroke="#ff9a3d" stroke-width="19" stroke-linecap="round"/>
   <path d="M262 98 Q314 100 297 138 Q281 166 330 172" fill="none" stroke="#ffd23f" stroke-width="4" opacity=".8" stroke-linecap="round"/></g>
  ${place("sc_slide",292,146,.3,{noShadow:true})}
  <g ${N}><path d="M276 142 Q286 162 312 166" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="26" stroke-linecap="round"/><path d="M276 142 Q286 162 312 166" fill="none" stroke="#ff7a2e" stroke-width="23" stroke-linecap="round"/><path d="M280 140 Q290 156 312 160" fill="none" stroke="#ffb36b" stroke-width="4" opacity=".7" stroke-linecap="round"/></g>
  ${cyGate("school","right")}
  ${blOddBlock(212,258,.8)}
  ${door("hall","Back inside to the Front Hall",wSign(56,262,"HALL","left"))}
  <g ${N}>${wTuft(190,232)}${wTuft(30,290)}${flower(170,282,"#ffffff")}${flower(240,290,"#ff8fb1")}</g>`}
 },
 taps:{blodd:a=>blTap.blodd(a),blpix:a=>blTap.blpix(a),bldoor:a=>blTap.bldoor(a)}, /* the secret ways into Blocklands (blocklands.js) */
 msg:{sccubby:"Zzzip! Something was packed in with the pencils.",sccase:"You peek behind the trophy case. Somebody is standing guard!",scdesk:"You roll the teacher's chair away.",scvolcano:"FOOOSH! The volcano bubbles over!",scbooks:"You pull out a book. Someone is reading back there!",scnook:"You lift the blanket. Shh! Somebody is reading by flashlight.",scpizza:"You open the pizza box. Extra cheese!"}}
