{id:"flock",n:19,name:"Flock Party",start:"pond",
 idea:"A big, busy duck pond packed with real ducks: mallards, wood ducks, ducklings, fluffy white farm ducks and whole flocks flying overhead. Eleven rubber ducks snuck in and are hiding in the crowd. Spot them! Spotter Duck's seeker map blew away in pieces, and every rubber duck you spot brings one back.",
 helper:{name:"Spotter Duck",token:"map piece",plural:"map pieces",icon:"mappiece",art:toySpotter,reward:"It puts the map back together, checks it with its magnifying glass and says: found you!"},
 hide:{fl_bread:"flbag",fl_cattail:"flreeds",fl_picnic:"flbasket",fl_hay:"flhay"},
 ducks:[
  {id:"fl_plain",name:"Yellow Duck",tier:"Easy",area:"pond",c:YEL,hint:"Floating near the front of the pond"},
  {id:"fl_bread",name:"Bread Crumb Duck",tier:"Sneaky",area:"pond",c:{body:"#e8c48a",wing:"#d0a060",beak:"#ff8a3d"},acc:"flcrumbs",hint:"Something rustles in a paper bag on the dock"},
  {id:"fl_mallard",name:"Mallard Mix-Up Duck",tier:"Tricky",area:"pond",c:{body:"#c9cdd3",wing:"#8f6a4a",beak:"#e8c33a"},art:()=>toyMallard(),hint:"Painted like a mallard, swimming with the mallards"},
  {id:"fl_cattail",name:"Cattail Duck",tier:"Sneaky",area:"marsh",c:{body:"#b8a06a",wing:"#8f7a48",beak:"#ff8a3d"},acc:"flcattail",hint:"Hiding in the thickest reeds"},
  {id:"fl_fancy",name:"Fancy Feathers Duck",tier:"Rare",area:"marsh",c:{body:"#d9b98a",wing:"#4a4060",beak:"#e8553a"},art:()=>toyWoodie(),hint:"Sitting on a log with the fancy ducks"},
  {id:"fl_vee",name:"Flying V Duck",tier:"Rare",area:"sky",c:{body:"#ffcb2f",wing:"#f0a500",beak:"#ff8a3d"},acc:"flwings flaviator",hint:"Flying in formation with the big ducks"},
  {id:"fl_balloon",name:"Balloon Duck",tier:"Tricky",area:"sky",c:{body:"#ffb04f",wing:"#f08a2e",beak:"#ff6a3d"},acc:"flballoons",hint:"Floating by on a bunch of balloons"},
  {id:"fl_duckling",name:"Little Line Duck",tier:"Tricky",area:"meadow",c:{body:"#ffe27a",wing:"#ffd04a",beak:"#ff9a3d"},acc:"flfuzz",hint:"Last in line behind the mama duck"},
  {id:"fl_picnic",name:"Picnic Duck",tier:"Sneaky",area:"meadow",c:{body:"#ff9ec7",wing:"#ff7aae",beak:"#ff8a3d"},acc:"flnapkin",hint:"Somebody packed a picnic basket"},
  {id:"fl_pekin",name:"Fluffy White Duck",tier:"Rare",area:"farm",c:{body:"#f6f3ea",wing:"#e6e0d0",beak:"#ff9a3d"},acc:"flstraw",hint:"White as a cloud, in with the farm ducks"},
  {id:"fl_hay",name:"Hay Bale Duck",tier:"Sneaky",area:"farm",c:{body:"#e8c860",wing:"#d0a840",beak:"#ff8a3d"},acc:"flhaybits",hint:"Something is poking out of a hay bale"},
  {id:"fl_spotter",name:"Spotter Duck",tier:"Legendary",area:"pond",helper:true,art:()=>toySpotter(true),hint:"Spot every rubber duck to get all the map pieces, then tap Spotter Duck"}],
 areas:{
 pond:{name:"Big Duck Pond",pos:[1,1],bg:["#9fd8ff","#5fae45"],exits:{left:"marsh",right:"meadow",up:"sky",down:"farm"},doors:{marsh:"left",meadow:"right",sky:"up",farm:"down"},draw:F=>`
  ${flUp("pond")}${flDown("pond")}
  ${wSky("#9fd8ff","#e6f6ff")}${sun(336,40)}${cloud(60,48,.5)}${cloud(190,30,.4)}
  <path d="M-10 132 Q60 98 130 122 Q200 92 280 120 Q340 100 410 124 V146 H-10 Z" fill="${G("#8fd06a")}" ${O} ${N}/>
  ${flTree(28,128,.8)}${flTree(88,120,.7,"#6faa4a")}${flTree(262,118,.75)}${flTree(378,124,.8,"#6faa4a")}
  ${rdMany([[132,128,.26,"hen"],[300,126,.26,"drake",1]])}
  ${door("sky","Look up at the Flyway Sky",wSign(200,138,"SKY","up"))}
  <path d="M-10 142 Q200 128 410 142 V266 Q200 280 -10 266 Z" fill="${LG("#8fd0f0","#3f8fc8")}" ${O} ${N}/>
  <g fill="none" stroke="#ffffff" stroke-width="2" opacity=".5" ${N}><path d="M40 170 q10 -5 20 0 t20 0"/><path d="M230 210 q10 -5 20 0 t20 0"/><path d="M150 252 q10 -5 20 0 t20 0"/></g>
  ${flPad(186,166,.8)}${flPad(20,236,1)}${flPad(250,258,.8)}
  ${rdMany([[30,154,.34,"hen"],[80,158,.36,"drake",1],[124,152,.34,"teal"],[262,154,.35,"drake"],[306,158,.36,"hen",1],[352,152,.34,"drake",1],[392,158,.33,"hen"]],1)}
  ${rdMany([[24,188,.44,"drake"],[72,196,.42,"hen"],[120,184,.44,"drake",1]],1)}
  ${place("fl_mallard",161,188,.34,{noShadow:true})}
  ${rdMany([[198,192,.44,"hen"],[240,184,.42,"drake",1],[278,194,.44,"hen",1]],1)}
  <g ${N}><rect x="306" y="206" width="8" height="34" fill="${G("#8a5a33")}" ${O2}/><rect x="346" y="206" width="8" height="34" fill="${G("#8a5a33")}" ${O2}/><rect x="386" y="206" width="8" height="34" fill="${G("#8a5a33")}" ${O2}/>
   <rect x="296" y="198" width="124" height="12" rx="2" fill="${G("#b07a4a")}" ${O}/>${[318,340,362,384,406].map(x=>`<path d="M${x} 199 V209" stroke="#8a5a33" stroke-width="1.4" opacity=".6"/>`).join("")}</g>
  ${rd(318,190,.34,"hen")}${rd(398,190,.32,"drake",1)}
  ${F.flbag?place("fl_bread",354,182,.3,{noShadow:true}):""}
  ${act("flbag","A paper bag on the dock",F.flbag?`<g ${N}><path d="M338 199 L340 188 H368 L370 199 Z" fill="${G("#c9a46a")}" ${O2}/>${[[332,196],[376,195],[328,192]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="1.6" fill="#e8c48a"/>`).join("")}</g>`:`<g><rect x="332" y="162" width="44" height="40" fill="transparent"/><path d="M338 199 L341 172 H367 L370 199 Z" fill="${G("#c9a46a")}" ${O}/><path d="M341 172 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l2 -5" fill="${G("#c9a46a")}" ${O2}/><path d="M346 186 h16" stroke="#8a6238" stroke-width="2" opacity=".5"/><path d="M328 172 q-3 -4 0 -8 M380 174 q3 -4 0 -8" stroke="${INK}" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>`)}
  ${rdMany([[52,220,.48,"hen",1],[166,238,.52,"drake"],[214,230,.5,"hen"]],1)}
  ${place("fl_plain",104,236,.38,{noShadow:true})}
  <path d="M-10 264 Q200 278 410 264 V310 H-10 Z" fill="${LG("#7fcf5f","#5fae45")}" ${O} ${N}/>
  <g ${N}>${wTuft(96,280,"#4f9a3f")}${wTuft(206,290,"#4f9a3f")}${flFlower(186,276,"#ff8fd1")}${flFlower(300,284,"#ffe066")}</g>
  ${HELP("flock",142,284,.56)}
  ${door("marsh","Go to the Cattail Marsh",wSign(40,296,"MARSH","left"))}
  ${door("meadow","Go to Duckling Meadow",wSign(360,296,"MEADOW","right"))}
  ${door("farm","Go down to the Duck Farm",wSign(260,304,"FARM","down"))}`},
 marsh:{name:"Cattail Marsh",pos:[0,1],bg:["#bfe0ee","#7a6a48"],exits:{right:"pond"},doors:{pond:"right"},draw:F=>`
  ${flUp("marsh")}${flDown("marsh")}
  ${wSky("#bfe0ee","#eef8fb")}${cloud(260,46,.5)}${cloud(50,30,.4)}
  <path d="M-10 128 Q80 104 180 124 Q290 100 410 126 V146 H-10 Z" fill="${G("#6f9f5a")}" ${O} ${N}/>
  ${flTree(60,124,.7,"#4f8f3a")}${flTree(330,120,.75,"#4f8f3a")}
  <path d="M-10 140 Q200 130 410 142 V252 Q200 262 -10 250 Z" fill="${LG("#9cc8b8","#4f8a7a")}" ${O} ${N}/>
  ${flReeds(-10,148,420,24,"#7fb05a")}
  ${rdMany([[40,162,.34,"teal"],[98,166,.34,"hen",1],[300,160,.34,"black"],[352,166,.34,"teal",1]],1)}
  <g fill="none" stroke="#ffffff" stroke-width="2" opacity=".45" ${N}><path d="M150 176 q10 -5 20 0 t20 0"/><path d="M320 232 q10 -5 20 0 t20 0"/></g>
  ${rdMany([[30,208,.42,"hen"],[136,216,.42,"teal",1]],1)}
  <g ${N}><rect x="176" y="194" width="150" height="20" rx="10" fill="${G("#8a5a33")}" ${O}/><ellipse cx="318" cy="204" rx="7" ry="9" fill="${G("#c98a4f")}" ${O2}/><path d="M200 200 H290 M210 208 H270" stroke="#6a4224" stroke-width="1.6" opacity=".5"/><path d="M172 214 Q250 222 330 214" stroke="#ffffff" stroke-width="2" opacity=".4" fill="none"/></g>
  ${rd(198,184,.4,"wood")}${rd(238,184,.4,"wood",1)}
  ${place("fl_fancy",272,186,.32,{noShadow:true})}
  ${rd(308,184,.4,"wood")}
  ${rd(362,224,.42,"black",1,1)}
  <path d="M-10 248 Q200 260 410 250 V310 H-10 Z" fill="${LG("#9a8a60","#7a6a48")}" ${O} ${N}/>
  ${flCattail(160,252,70,-6)}${flCattail(176,254,58,4)}${flCattail(378,254,74,-8)}${flCattail(394,252,60,3)}${flCattail(16,254,64,6)}
  ${F.flreeds?place("fl_cattail",96,230,.36,{noShadow:true}):""}
  ${act("flreeds","A thick clump of reeds",F.flreeds?`<g ${N}>${flReeds(54,252,18,64)}${flReeds(120,252,18,60)}${flCattail(58,252,74,-14)}${flCattail(134,252,70,12)}</g>`:`<g><rect x="56" y="176" width="84" height="78" fill="transparent"/>${flReeds(56,252,84,70,"#5f9a3f")}${flReeds(62,254,70,52,"#7fb05a")}${flCattail(76,252,76,-4)}${flCattail(98,254,84,2)}${flCattail(120,252,72,6)}</g>`)}
  ${rd(222,262,.46,"hen")}${rd(294,270,.44,"black",1)}
  <g ${N}>${wTuft(186,286,"#6a5a38")}${wTuft(30,280,"#6a5a38")}</g>
  ${door("pond","Back to the Big Duck Pond",wSign(360,296,"POND","right"))}`},
 meadow:{name:"Duckling Meadow",pos:[2,1],bg:["#9fd8ff","#6fbf52"],exits:{left:"pond"},doors:{pond:"left"},draw:F=>`
  ${flUp("meadow")}${flDown("meadow")}
  ${wSky("#9fd8ff","#e6f6ff")}${sun(60,44)}${cloud(250,40,.5)}${cloud(150,64,.35)}
  <path d="M-10 142 Q100 102 220 132 Q320 106 410 138 V160 H-10 Z" fill="${G("#8fd06a")}" ${O} ${N}/>
  ${flTree(342,136,.8)}${flTree(384,142,.66,"#6faa4a")}${flTree(24,136,.66,"#6faa4a")}
  ${rd(70,140,.28,"hen")}${rd(150,136,.28,"drake",1)}${rd(254,138,.28,"hen")}
  <path d="M-10 156 Q200 140 410 158 V310 H-10 Z" fill="${LG("#8fd66a","#6fbf52")}" ${O} ${N}/>
  <path d="M400 170 Q300 196 220 200 Q120 204 70 226 Q30 246 20 310 H60 Q70 254 110 238 Q160 222 240 216 Q330 210 410 186 Z" fill="${G("#e8d6a8")}" opacity=".7" ${N}/>
  <g ${N}>${[[30,176,"#ff8fd1"],[110,170,"#ffe066"],[180,178,"#ffffff"],[300,236,"#ff8fd1"],[380,250,"#ffe066"],[120,280,"#ffffff"],[330,290,"#ff8fd1"],[60,200,"#ffe066"]].map(([x,y,c])=>flFlower(x,y,c)).join("")}</g>
  ${rd(40,214,.42,"drake")}
  ${rd(330,188,.46,"hen")}
  ${[[300,196],[276,200],[252,203],[228,206],[204,208],[180,210],[156,212]].map(([x,y])=>rdl(x,y,.42)).join("")}
  ${place("fl_duckling",132,214,.22,{noShadow:true})}
  ${rd(380,222,.4,"hen",1)}
  <path d="M150 246 L270 240 L286 280 L138 286 Z" fill="${G("#ff8a8a")}" ${O} ${N}/>
  <g stroke="#ffffff" stroke-width="5" opacity=".55" ${N}><path d="M180 244 L172 284"/><path d="M210 243 L206 283"/><path d="M240 241 L242 282"/><path d="M146 258 L276 252"/><path d="M142 272 L281 266"/></g>
  ${rd(166,258,.4,"hen")}
  ${F.flbasket?place("fl_picnic",212,246,.3,{noShadow:true}):""}
  ${act("flbasket","A picnic basket",F.flbasket?`<g ${N}><rect x="190" y="252" width="44" height="18" rx="4" fill="${G("#c98a4f")}" ${O}/><path d="M194 258 H230 M194 264 H230" stroke="#8a5a33" stroke-width="1.6" opacity=".6"/><path d="M234 252 L252 232 L258 236 L240 254 Z" fill="${G("#c98a4f")}" ${O2}/><path d="M252 266 l8 -2 l2 6 l-8 2 Z" fill="${G("#f3d29a")}" ${O2}/></g>`:`<g><rect x="184" y="222" width="56" height="52" fill="transparent"/><path d="M196 246 Q212 222 228 246" fill="none" stroke="#8a5a33" stroke-width="3.4"/><rect x="190" y="244" width="44" height="26" rx="4" fill="${G("#c98a4f")}" ${O}/><path d="M194 252 H230 M194 258 H230 M194 264 H230" stroke="#8a5a33" stroke-width="1.6" opacity=".6"/><path d="M188 247 Q212 236 236 247 Z" fill="${G("#b07a4a")}" ${O2}/><path d="M184 262 q-4 -4 0 -8 M240 262 q4 -4 0 -8" stroke="${INK}" stroke-opacity=".35" stroke-width="1.6" fill="none"/></g>`)}
  ${rd(304,252,.44,"hen")}${rd(354,266,.46,"drake",1)}
  ${door("pond","Back to the Big Duck Pond",wSign(44,296,"POND","left"))}`},
 sky:{name:"Flyway Sky",pos:[1,0],bg:["#7fc4ff","#4f8a3a"],exits:{down:"pond"},doors:{pond:"down"},draw:F=>`
  ${flUp("sky")}${flDown("sky")}
  <rect width="400" height="300" fill="${LG("#7fc4ff","#d6f0ff")}" ${N}/>
  ${cloud(14,74,.7)}${cloud(240,52,.6)}${cloud(292,156,.8)}${cloud(30,226,.6)}${cloud(166,118,.5)}
  ${rdVee(330,72,.4,7)}
  ${rdVee(176,168,.38,5,52,["hen","drake"])}${rfly(81,131,.38,"hen",true)}
  ${place("fl_vee",86,204,.32,{noShadow:true})}
  ${rdVee(372,236,.34,3,52,["drake"])}
  ${place("fl_balloon",238,212,.32,{noShadow:true})}
  <rect y="276" width="400" height="34" fill="#4f8a3a" ${N}/>
  ${[[-10,302],[50,296],[110,304],[170,296],[230,304],[290,296],[350,304],[410,298]].map(([x,y],i)=>flTree(x,y,1.1,i%2?"#4f8f3a":"#5f9f4a")).join("")}
  ${door("pond","Back down to the Big Duck Pond",wSign(200,300,"POND","down"))}`},
 farm:{name:"Duck Farm",pos:[1,2],bg:["#9fd8ff","#b89a6a"],exits:{up:"pond"},doors:{pond:"up"},draw:F=>`
  ${flUp("farm")}${flDown("farm")}
  ${wSky("#9fd8ff","#e6f6ff")}${sun(360,40)}${cloud(220,40,.5)}
  <path d="M-10 140 Q200 120 410 142 V170 H-10 Z" fill="${G("#9fdc7a")}" ${O} ${N}/>
  <g ${N}><rect x="14" y="80" width="126" height="100" fill="${G("#c8433a")}" ${O}/><path d="M6 84 L77 40 L148 84 Z" fill="${G("#8a2a24")}" ${O}/><path d="M10 82 L77 42 L144 82" fill="none" stroke="#ffffff" stroke-width="4"/>
   <rect x="52" y="118" width="50" height="62" fill="${G("#a8322a")}" ${O2}/><path d="M52 118 L102 180 M102 118 L52 180 M52 118 H102 V180 H52 Z" stroke="#ffffff" stroke-width="3.4" fill="none"/>
   <rect x="64" y="58" width="26" height="20" fill="${G("#fff6d8")}" ${O2}/><path d="M77 58 V78 M64 68 H90" stroke="#a8322a" stroke-width="2"/></g>
  <g ${N}>${[150,190,230,270,310,350,390].map(x=>`<rect x="${x}" y="148" width="6" height="30" rx="2" fill="${G("#ffffff")}" ${O2}/>`).join("")}<rect x="140" y="154" width="270" height="5" fill="${G("#ffffff")}" ${O2}/><rect x="140" y="166" width="270" height="5" fill="${G("#ffffff")}" ${O2}/></g>
  ${wGround(176,"#cdb184","#b89a6a")}
  ${rdMany([[162,192,.38,"pekin",1],[202,190,.38,"pekin"]])}
  ${place("fl_pekin",242,194,.32,{noShadow:true})}
  ${rdMany([[284,192,.38,"pekin",1],[324,190,.38,"pekin"],[374,194,.36,"pekin",1]])}
  <g ${N}><ellipse cx="252" cy="240" rx="58" ry="15" fill="${G("#8fc0d8")}" ${O}/><path d="M220 238 q8 -4 16 0 M262 244 q8 -4 16 0" stroke="#ffffff" stroke-width="1.6" fill="none" opacity=".6"/></g>
  ${rdMany([[228,236,.36,"pekin",1],[278,240,.36,"pekin"]],1)}
  ${rdMany([[160,222,.44,"pekin",1],[352,222,.44,"pekin",1]])}
  ${flHay(36,256,.8)}
  ${F.flhay?place("fl_hay",98,250,.34,{noShadow:true}):""}
  ${act("flhay","A hay bale",F.flhay?`<g ${N}><path d="M62 274 Q70 254 84 258 Q98 246 112 258 Q128 254 134 274 Z" fill="${G("#e8c860")}" ${O}/><path d="M70 262 l-6 -6 M100 252 l2 -8 M124 260 l6 -6 M84 256 l-4 -8" stroke="#e8c860" stroke-width="2" stroke-linecap="round"/></g>`:`<g><rect x="64" y="230" width="68" height="46" fill="transparent"/>${flHay(98,256,.9)}<path d="M126 250 Q134 248 136 252 Q134 256 126 255 Z" fill="${G("#ff8a3d")}" ${O2}/></g>`)}
  ${rdMany([[200,272,.48,"pekin"],[262,276,.48,"pekin",1]])}
  ${door("pond","Back up to the Big Duck Pond",wSign(330,294,"POND","up"))}`}
 },
 msg:{flbag:"You peek in the paper bag. Bread crumbs everywhere!",flreeds:"You push the reeds apart. Swish!",flbasket:"You lift the lid of the picnic basket. Snack time!",flhay:"You poke the hay bale. FWUMP! Straw everywhere!"}}
