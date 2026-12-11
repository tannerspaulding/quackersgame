{id:"sketch",n:18,name:"Sketchopolis",start:"yard",
 idea:"The Backyard, all drawn in pencil, and the sketch town around it: Doodle Street, Doodle Park, the Doodle Clouds above the tree and an Art Room inside the house. The Scribble Duck is only scribbles so far. Every duck you find brings it a pencil, so it can color itself in.",
 helper:{name:"Scribble Duck",token:"pencil",plural:"pencils",icon:"pencil",art:toyScribble,reward:"It colors itself in and draws a big gold crown on top!"},
 hide:{sk_mail:"skmail",sk_sunny:"skcan",sk_bird:"skbird",sk_eraser:"skbin",sk_icecream:"skcart",sk_plane:"skplane",sk_cloud:"skpuff"},
 ducks:[
  {id:"sk_plain",name:"Doodle Duck",tier:"Easy",area:"yard",c:YEL,art:()=>skDuck(YEL),hint:"Out in the open"},
  {id:"sk_mail",name:"Pen Pal Duck",tier:"Sneaky",area:"yard",c:{body:"#ffd9a0",wing:"#f2b866",beak:"#ff8a3d"},acc:"skenv",art:()=>skDuck({body:"#ffd9a0",wing:"#f2b866",beak:"#ff8a3d"},"skenv"),hint:"Writing you a letter"},
  {id:"sk_leaf",name:"Leafy Sketch Duck",tier:"Sneaky",area:"garden",c:{body:"#8fc94f",wing:"#5e9330",beak:"#e0b43a"},acc:"skleafy",art:()=>skDuck({body:"#8fc94f",wing:"#5e9330",beak:"#e0b43a"},"skleafy"),hint:"Still likes bushes"},
  {id:"sk_sunny",name:"Sunflower Duck",tier:"Tricky",area:"garden",c:{body:"#ffe066",wing:"#ffcb2f",beak:"#ff8a3d"},acc:"skpetals",art:()=>skDuck({body:"#ffe066",wing:"#ffcb2f",beak:"#ff8a3d"},"skpetals"),hint:"Grows when you give it a drink"},
  {id:"sk_pebble",name:"Pebble Duck",tier:"Sneaky",area:"pond",c:{body:"#aaa59a",wing:"#8a857b",beak:"#e07b2f"},acc:"skpebble",art:()=>skDuck({body:"#aaa59a",wing:"#8a857b",beak:"#e07b2f"},"skpebble"),hint:"Sitting with the rocks"},
  {id:"sk_boat",name:"Paper Boat Duck",tier:"Tricky",area:"pond",c:{body:"#c9e6ff",wing:"#9fcbf2",beak:"#ff8a3d"},acc:"skboat",art:()=>skDuck({body:"#c9e6ff",wing:"#9fcbf2",beak:"#ff8a3d"},"skboat"),hint:"Sailing past the lily pads"},
  {id:"sk_tiny",name:"Teeny Doodle Duck",tier:"Tricky",area:"treetop",c:YEL,acc:"sktinyhat",art:()=>skDuck(YEL,"sktinyhat"),hint:"Way, way up high"},
  {id:"sk_bird",name:"Birdhouse Duck",tier:"Rare",area:"treetop",c:{body:"#ffb3a0",wing:"#ff8a70",beak:"#ff8a3d"},acc:"skbirdhat",art:()=>skDuck({body:"#ffb3a0",wing:"#ff8a70",beak:"#ff8a3d"},"skbirdhat"),hint:"Knock knock. Who lives in there?"},
  {id:"sk_bubble",name:"Bubble Bath Duck",tier:"Sneaky",area:"house",c:{body:"#ff9ec7",wing:"#f57ab0",beak:"#ff8a3d"},acc:"skfoam",art:()=>skDuck({body:"#ff9ec7",wing:"#f57ab0",beak:"#ff8a3d"},"skfoam"),hint:"Still loves bath time"},
  {id:"sk_eraser",name:"Eraser Duck",tier:"Rare",area:"artroom",c:{body:"#ffc2dc",wing:"#ff9dc6",beak:"#ff8a3d"},acc:"skeraser",art:()=>skDuck({body:"#ffc2dc",wing:"#ff9dc6",beak:"#ff8a3d"},"skeraser"),hint:"Under all the crumpled-up drawings"},
  {id:"sk_paint",name:"Paint Splat Duck",tier:"Tricky",area:"artroom",c:{body:"#9fe0b0",wing:"#6fcf8a",beak:"#ff8a3d"},acc:"sksplat skbrush",art:()=>skDuck({body:"#9fe0b0",wing:"#6fcf8a",beak:"#ff8a3d"},"sksplat skbrush"),hint:"Behind the paint jars"},
  {id:"sk_icecream",name:"Ice Cream Duck",tier:"Rare",area:"street",c:{body:"#fff1cf",wing:"#ffe0a0",beak:"#ff8a3d"},acc:"skcone",art:()=>skDuck({body:"#fff1cf",wing:"#ffe0a0",beak:"#ff8a3d"},"skcone"),hint:"Keeping cool in the cart"},
  {id:"sk_lamp",name:"Lamppost Duck",tier:"Sneaky",area:"street",c:{body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},acc:"skglow",art:()=>skDuck({body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},"skglow"),hint:"Sitting on top of a light"},
  {id:"sk_kite",name:"Kite Duck",tier:"Tricky",area:"park",c:{body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"skkite",art:()=>skDuck({body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},"skkite"),hint:"Flying up in the wind"},
  {id:"sk_fountain",name:"Fountain Duck",tier:"Sneaky",area:"park",c:{body:"#bfe8ff",wing:"#8fd0ff",beak:"#ff8a3d"},acc:"skdrops skgoggles",art:()=>skDuck({body:"#bfe8ff",wing:"#8fd0ff",beak:"#ff8a3d"},"skdrops skgoggles"),hint:"Splashing in the water"},
  {id:"sk_plane",name:"Paper Airplane Duck",tier:"Rare",area:"clouds",c:{body:"#ffffff",wing:"#dfe6ef",beak:"#ff8a3d"},acc:"skscarf",art:()=>skDuck({body:"#ffffff",wing:"#dfe6ef",beak:"#ff8a3d"},"skscarf"),hint:"Zoom! Tap the paper airplane"},
  {id:"sk_cloud",name:"Cloud Duck",tier:"Legendary",area:"clouds",c:{body:"#e6eef8",wing:"#c9d6e6",beak:"#ff8a3d"},acc:"skcloud sktop skmonocle",art:()=>skDuck({body:"#e6eef8",wing:"#c9d6e6",beak:"#ff8a3d"},"skcloud sktop skmonocle"),hint:"Hiding inside the puffiest cloud"},
  {id:"sk_scribble",name:"Scribble Duck",tier:"Legendary",area:"artroom",helper:true,art:()=>sketchify(toyScribble(true)),hint:"Find every duck here to get all the pencils, then tap the Scribble Duck"}],
 areas:{
 yard:{name:"Front Yard",pos:[2,2],bg:["#8fd3ff","#56ad3f"],exits:{left:"garden",right:"pond",up:"treetop"},doors:{house:"down"},draw:F=>sketchify(`
  ${sky("#8fd3ff","#dff4ff")}${sun(262,42)}${cloud(40,74,1)}${cloud(190,52,.75)}${skDoodle(130,34,"star",.9)}${skDoodle(348,96,"swirl",.8)}
  <path d="M-10 196 Q80 128 190 178 Q290 136 410 184 V300 H-10Z" fill="${LG("#b0e586","#6cc24a")}" ${O}/>
  <g ${N}><rect x="196" y="182" width="56" height="9" rx="4.5" fill="#e3edf7" ${O2}/><rect x="298" y="182" width="112" height="9" rx="4.5" fill="#e3edf7" ${O2}/>${[202,226].map(x=>`<path d="M${x} 206 V184 Q${x+8} 172 ${x+16} 184 V206 Z" fill="${LG("#ffffff","#dde8f3")}" ${O2}/>`).join("")}</g>
  ${door("treetop","Climb the tree to the Treetop",`<rect x="330" y="66" width="80" height="150" fill="transparent"/><g ${N}><rect x="372" y="120" width="18" height="90" rx="6" fill="${G("#a4673a")}" ${O}/><path d="M376 196 h10 M376 180 h10 M376 164 h10 M376 148 h10" stroke="${INK}" stroke-width="2" opacity=".55"/>${bushBall(378,104,34,"#55b33e")}${bushBall(350,128,22,"#55b33e")}</g>`)}
  <g ${N}><rect x="38" y="128" width="116" height="86" rx="12" fill="${G("#ff8f7f")}" ${O}/>
  <path d="M26 136 L96 80 L166 136 Q96 126 26 136 Z" fill="${G("#9a7ae0")}" ${O}/>
  <rect x="52" y="146" width="32" height="28" rx="7" fill="${G("#bfe8ff")}" ${O}/><path d="M68 146 V174 M52 160 H84" stroke="${INK}" stroke-width="2.4"/>
  </g>${door("house","Front door into the house",`<rect x="102" y="160" width="34" height="54" rx="13" fill="${G("#8a62c4")}" ${O}/><circle cx="127" cy="190" r="3.4" fill="${G("#ffcb2f")}" stroke="${INK}" stroke-width="2"/>`)}
  <path d="M-10 214 Q100 198 200 214 Q300 228 410 208 V310 H-10 Z" fill="${LG("#97dc6e","#4fa83a")}" ${O}/>
  <g ${N}>${[[120,228,13,5],[138,244,14,5.5],[160,262,16,6]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${G("#efe8da")}" ${O2}/>`).join("")}
  ${flower(60,262,"#ffffff")}${flower(270,276,"#ff9f43")}${flower(380,252,"#ff6fa6")}</g>
  ${skSign(86,250,"SKETCHOPOLIS",.78)}
  ${door("garden","Flower arch to the Garden",`<rect x="0" y="140" width="38" height="96" fill="transparent"/><g ${N}><path d="M6 236 V176 Q6 146 22 146 Q38 146 38 176 V236" fill="none" stroke="#3f8a2e" stroke-width="5" stroke-linecap="round"/>${[[6,214],[6,190],[10,164],[22,148],[34,164],[38,190],[38,214]].map(([x,y],i)=>flower(x,y,["#ff6fa6","#ffffff","#ff9f43","#ff6fa6","#b48cff","#ffffff","#ff6fa6"][i])).join("")}</g>`)}
  ${door("pond","Fence gate to the Duck Pond",`<rect x="250" y="160" width="50" height="52" fill="transparent"/><g ${N}><rect x="250" y="170" width="6" height="40" rx="3" fill="${G("#c89260")}" ${O2}/><rect x="292" y="170" width="6" height="40" rx="3" fill="${G("#c89260")}" ${O2}/>
   <path d="M256 186 L272 178 V206 L256 210 Z" fill="${G("#ffffff")}" ${O2}/><path d="M292 186 L280 180 V206 L292 210 Z" fill="${G("#ffffff")}" ${O2}/>
   <path d="M248 172 Q274 154 300 172" fill="none" stroke="#c89260" stroke-width="5" stroke-linecap="round"/></g>`)}
  ${place("sk_plain",218,244,.95)}
  <rect x="320" y="196" width="11" height="58" rx="4" fill="${G("#a4673a")}" ${O} ${N}/>
  ${act("skmail","Mailbox",`<path d="M300 198 V178 Q300 162 316 162 H334 Q350 162 350 178 V198 Z" fill="${G("#7cc0ff")}" ${O}/>
   ${F.skmail ? `<path d="M300 198 L282 206 L282 186 L300 178 Z" fill="${G("#7cc0ff")}" ${O}/>` : `<path d="M300 198 V178 Q300 166 308 163" fill="none" ${O2}/>`}
   <path d="M350 186 h8 v-18 h14 v9 h-14" fill="${G("#ff5c5c")}" ${O2}/>`)}
  ${F.skmail ? place("sk_mail",296,188,.5,{flip:true,noShadow:true}) : ""}`)},
 garden:{name:"Garden",pos:[1,2],bg:["#8fd3ff","#58ae40"],exits:{right:"yard",left:"street"},draw:F=>sketchify(`
  ${sky("#8fd3ff","#e6f7ff")}${cloud(250,60,.9)}${skDoodle(170,40,"heart",.9)}
  <path d="M-10 170 Q200 140 410 168 V300 H-10Z" fill="${LG("#a5de7c","#5fb244")}" ${O}/>
  <g ${N}>${[[70,140],[110,148],[150,138]].map(([x,y])=>`<path d="M${x} 260 V${y+20}" stroke="#3f8a2e" stroke-width="5"/><g transform="translate(${x} ${y})">${Array.from({length:10},(_,k)=>`<ellipse cx="0" cy="-14" rx="5" ry="10" fill="${G("#ffcb2f")}" stroke="${INK}" stroke-width="1.8" transform="rotate(${k*36})"/>`).join("")}<circle r="10" fill="${G("#8a5a33")}" ${O2}/></g>`).join("")}</g>
  <path d="M-10 236 Q200 222 410 238 V310 H-10Z" fill="${LG("#97dc6e","#4fa83a")}" ${O}/>
  ${F.skcan?`<g ${N}><path d="M300 214 V112" stroke="#3f8a2e" stroke-width="7" stroke-linecap="round"/><path d="M300 170 q-20 -10 -30 4 q16 8 30 -4 M300 150 q20 -10 30 4 q-16 8 -30 -4" fill="${G("#5fbf45")}" ${O2}/></g>${place("sk_sunny",300,98,.62,{noShadow:true})}`:""}
  <g ${N}><rect x="196" y="214" width="190" height="34" rx="10" fill="${G("#a4673a")}" ${O}/>${[218,256,294,332,366].map((x,i)=>i===2?"":flower(x,208,["#ff6fa6","#ffffff","#ff9f43","#b48cff","#ff6fa6"][i])).join("")}${F.skcan?"":`<path d="M294 214 v-8 q-6 -4 -8 -10 q6 2 8 8 q2 -6 8 -8 q-2 6 -8 10" fill="${G("#7fd04e")}" ${O2}/>`}</g>
  ${place("sk_leaf",130,210,.9)}
  <g ${N}>${bushBall(96,238,30)}${bushBall(144,232,34)}${bushBall(186,246,24)}</g>
  ${act("skcan","Watering can",`<g transform="translate(250 268)"><path d="M-22 -18 H14 V12 Q14 18 8 18 H-16 Q-22 18 -22 12 Z" fill="${G("#6fb7ff")}" ${O}/><path d="M14 -10 L36 -26 L40 -22 L16 0" fill="${G("#6fb7ff")}" ${O2}/><path d="M-16 -18 Q-4 -34 8 -18" fill="none" ${O}/>${F.skcan?`<g fill="#8fd0ff" stroke="${INK}" stroke-width="1.6"><ellipse cx="44" cy="-14" rx="2.6" ry="4"/><ellipse cx="50" cy="-4" rx="2.6" ry="4"/></g>`:""}</g>`)}
  ${door("street","Garden gate to Doodle Street",`<rect x="0" y="176" width="44" height="76" fill="transparent"/><g ${N}><rect x="4" y="186" width="6" height="58" rx="3" fill="${G("#c89260")}" ${O2}/><rect x="36" y="186" width="6" height="58" rx="3" fill="${G("#c89260")}" ${O2}/>${[14,22,30].map(x=>`<path d="M${x} 242 V196 L${x+3} 190 L${x+6} 196 V242 Z" fill="${G("#ffffff")}" ${O2}/>`).join("")}<path d="M10 206 H36 M10 230 H36" stroke="#c89260" stroke-width="3"/></g>${tagAt(26,180,"STREET")}`)}
  ${door("yard","Path back to the Front Yard",`<rect x="352" y="250" width="48" height="50" fill="transparent"/><g ${N}>${[[366,288,12,5],[382,270,11,4.5],[394,256,9,4]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${G("#efe8da")}" ${O2}/>`).join("")}</g>`)}`)},
 pond:{stretchBottom:false,name:"Duck Pond",pos:[3,2],bg:["#8fd3ff","#6dc34b"],exits:{left:"yard",right:"park"},draw:F=>sketchify(`
  ${sky("#8fd3ff","#e6f7ff")}${sun(60,50)}${cloud(220,64,.85)}${skDoodle(330,40,"zig",.9)}
  <path d="M-10 160 Q120 120 250 150 Q330 166 410 140 V300 H-10Z" fill="${LG("#b0e586","#6cc24a")}" ${O}/>
  <ellipse cx="196" cy="236" rx="168" ry="50" fill="${LG("#7cc8ff","#2387d9")}" ${O}/>
  <g ${N}><path d="M90 226 q16 -6 32 0 M230 252 q16 -6 32 0 M160 270 q12 -4 24 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>
  <path d="M94 250 a16 9 0 1 1 18 6 L102 250 Z" fill="${G("#5fbf45")}" ${O2}/><path d="M270 222 a14 8 0 1 1 16 6 L278 222 Z" fill="${G("#5fbf45")}" ${O2}/></g>
  <g ${N}>${[[24,140],[38,130],[50,146]].map(([x,y])=>`<path d="M${x} 240 V${y+14}" stroke="#3f8a2e" stroke-width="4"/><rect x="${x-5}" y="${y}" width="10" height="24" rx="5" fill="${G("#8a5a33")}" ${O2}/>`).join("")}</g>
  ${place("sk_boat",180,236,.52,{noShadow:true})}
  <g ${N}><path d="M150 258 a18 10 0 1 1 20 7 L160 258 Z" fill="${G("#5fbf45")}" ${O2}/><path d="M196 262 a14 8 0 1 1 16 6 L204 262 Z" fill="${G("#7fd04e")}" ${O2}/></g>
  <g ${N}>${rock(340,210,26,16)}</g>${place("sk_pebble",332,196,.78)}<g ${N}>${rock(312,226,22,14)}${rock(360,232,24,15)}</g>
  ${door("yard","Stepping stones back to the Front Yard",`<rect x="0" y="262" width="56" height="38" fill="transparent"/><g ${N}>${[[12,290,11,4.5],[30,280,10,4],[46,292,9,4]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${G("#d9d3c7")}" ${O2}/>`).join("")}</g>`)}
  ${door("park","Path to Doodle Park",`<rect x="350" y="252" width="50" height="48" fill="transparent"/><g ${N}>${[[364,292,11,4.5],[380,280,10,4],[394,268,9,4]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${G("#d9d3c7")}" ${O2}/>`).join("")}</g>${tagAt(370,260,"PARK")}`)}`)},
 treetop:{stretchTop:false,stretchBottom:false,name:"Treetop",pos:[2,1],bg:["#a6dcff","#e9f8ff"],exits:{down:"yard",up:"clouds"},draw:F=>sketchify(`
  ${sky("#a6dcff","#e9f8ff")}${cloud(250,70,1)}${cloud(40,110,.7)}
  <g ${N}>${bushBall(-10,40,60,"#55b33e")}${bushBall(60,10,44,"#55b33e")}${bushBall(400,30,64,"#4fa83a")}</g>
  ${door("clouds","Climb the top branch up to the Doodle Clouds",`<rect x="170" y="0" width="70" height="120" fill="transparent"/><g ${N}><path d="M206 200 Q200 140 214 90 Q220 50 208 6" fill="none" stroke="#a4673a" stroke-width="9" stroke-linecap="round"/><path d="M210 110 q16 -10 22 -26 M206 64 q-14 -8 -20 -22" fill="none" stroke="#a4673a" stroke-width="5" stroke-linecap="round"/>${bushBall(234,80,12,"#5fbf45")}${bushBall(184,38,12,"#5fbf45")}</g>${tagAt(206,22,"UP ↑")}`)}
  <path d="M-10 230 Q140 196 290 214 Q350 220 410 196 L410 222 Q350 246 290 240 Q140 226 -10 262 Z" fill="${G("#a4673a")}" ${O} ${N}/>
  <g ${N}>${bushBall(340,190,26,"#5fbf45")}${bushBall(380,200,22,"#5fbf45")}</g>
  ${place("sk_tiny",136,206,.42,{noShadow:true})}
  <g ${N}><path d="M110 212 Q136 236 162 212 Q160 226 136 230 Q112 226 110 212 Z" fill="${G("#c89260")}" ${O}/><path d="M116 218 l10 4 M130 222 l12 -2 M144 220 l12 -6" stroke="${INK}" stroke-width="1.8"/></g>
  ${act("skbird","Birdhouse",`<g transform="translate(96 150)"><path d="M0 -60 V-34" stroke="${INK}" stroke-width="2.4"/><path d="M-26 -14 L0 -36 L26 -14 Z" fill="${G("#ff6f61")}" ${O}/><rect x="-20" y="-16" width="40" height="38" rx="6" fill="${G("#ffe6a8")}" ${O}/>${F.skbird?`<path d="M-20 -14 L-34 -6 V24 L-20 22" fill="${G("#ffe6a8")}" ${O}/>`:`<circle cx="0" cy="2" r="7" fill="#3d3a36"/>`}</g>`)}
  ${F.skbird?place("sk_bird",96,150,.36,{noShadow:true}):""}
  ${door("yard","Rope ladder down to the Front Yard",`<rect x="282" y="226" width="40" height="74" fill="transparent"/><g ${N}><path d="M290 232 Q288 266 292 300 M314 230 Q316 266 312 300" stroke="#c89260" stroke-width="4" fill="none" stroke-linecap="round"/>${[246,262,278,294].map(y=>`<path d="M290 ${y} H314" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M290 ${y} H314" stroke="#e0b07a" stroke-width="3" stroke-linecap="round"/>`).join("")}</g>`)}`)},
 house:{name:"Inside the House",pos:[2,3],bg:["#fff1d2","#ac6d3e"],exits:{up:"yard",left:"artroom"},doors:{yard:"up",artroom:"left"},draw:F=>sketchify(`
  <rect width="400" height="300" fill="${LG("#fff1d2","#ffd99a")}"/>
  <g ${N} opacity=".5">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*44+10} 0 V232" stroke="#ffe6b0" stroke-width="10"/>`).join("")}</g>
  <rect y="226" width="400" height="80" fill="${LG("#d9a06a","#a8693a")}" ${O} ${N}/>
  <g ${N}>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*56-10} 226 L${i*56-40} 300" stroke="#9a5e32" stroke-opacity=".5" stroke-width="2"/>`).join("")}</g>
  <g ${N}><rect x="158" y="52" width="66" height="60" rx="8" fill="${G("#bfe8ff")}" ${O}/><path d="M191 52 V112 M158 82 H224" stroke="#fff" stroke-width="5"/><rect x="152" y="110" width="78" height="8" rx="4" fill="${G("#c89260")}" ${O2}/>
  <rect x="268" y="56" width="44" height="36" rx="5" fill="${G("#ffffff")}" ${O}/><path d="M274 86 L286 70 L296 80 L302 74 L308 86 Z" fill="${G("#7fd04e")}" ${O2}/><circle cx="300" cy="66" r="4" fill="${G("#ffe066")}" ${O2}/></g>
  ${door("yard","Front door back out to the yard",`<rect x="14" y="116" width="54" height="112" rx="16" fill="${G("#8a62c4")}" ${O}/><circle cx="58" cy="176" r="4.4" fill="${G("#ffcb2f")}" stroke="${INK}" stroke-width="2"/><rect x="24" y="128" width="34" height="30" rx="8" fill="${G("#bfe8ff")}" ${O2}/>`)}
  ${tagAt(41,108,"OUTSIDE")}
  ${door("artroom","Doorway to the Art Room",`<rect x="84" y="120" width="54" height="108" rx="4" fill="${G("#fff6d8")}" ${O}/><rect x="90" y="126" width="42" height="102" rx="2" fill="${G("#e8dcc4")}" ${O2}/>${skDoodle(111,160,"star",1.1)}${skDoodle(104,196,"swirl",.8)}`)}
  ${tagAt(111,112,"ART ROOM")}
  <g ${N}><rect x="296" y="230" width="12" height="20" rx="4" fill="${G("#b7c3d4")}" ${O2}/><rect x="356" y="230" width="12" height="20" rx="4" fill="${G("#b7c3d4")}" ${O2}/>
  <path d="M368 150 V136 Q368 126 356 126 H350" fill="none" stroke="#b7c3d4" stroke-width="6" stroke-linecap="round"/><circle cx="350" cy="132" r="4" fill="${G("#b7c3d4")}" ${O2}/></g>
  ${F.sktap?`<g ${N}><path d="M350 136 Q348 156 346 176" stroke="#8fd0ff" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`:""}
  ${place("sk_bubble",300,186,.72,{noShadow:true})}
  <g ${N}>${[[214,184,15],[236,176,13],[258,184,12],[338,182,14],[360,176,12],[382,186,13],[280,190,10],[226,196,11]].concat(F.sktap?[[248,164,12],[332,164,13],[372,160,10],[300,168,9],[216,166,9],[262,170,8]]:[]).map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#ffffff")}" ${O2}/>`).join("")}</g>
  <path d="M200 190 H394 V214 Q394 236 368 236 H226 Q200 236 200 214 Z" fill="${G("#ffffff")}" ${O} ${N}/>
  ${act("sktap","Bath tap",`<rect x="340" y="140" width="34" height="22" fill="transparent"/><path d="M344 150 h18" stroke="${INK}" stroke-opacity=".5" stroke-width="5" stroke-linecap="round"/><circle cx="353" cy="146" r="5" fill="${G(F.sktap?"#4cd2a0":"#ff7a7a")}" ${O2}/>`)}
  <g ${N}><rect x="150" y="242" width="70" height="22" rx="8" fill="${G("#3fb86a")}" ${O}/><path d="M158 248 h54 M158 256 h54" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`)},
 artroom:{name:"Art Room",pos:[1,3],bg:["#fff6e0","#c9a27a"],exits:{right:"house"},doors:{house:"right"},draw:F=>sketchify(`
  <rect width="400" height="300" fill="${LG("#fff6e0","#fdeccb")}"/>
  <g ${N} opacity=".55">${[0,1,2,3,4,5,6].map(i=>`<path d="M-10 ${30+i*30} H410" stroke="#bfe0ff" stroke-width="1.6"/>`).join("")}<path d="M40 0 V214" stroke="#ff9eb5" stroke-width="1.8"/></g>
  <rect y="210" width="400" height="96" fill="${LG("#d9b48a","#b98a5e")}" ${O} ${N}/>
  <g ${N}><path d="M54 26 Q200 44 350 26" fill="none" stroke="${INK}" stroke-opacity=".4" stroke-width="1.4"/>
   ${[[78,30,"#ffe066"],[132,36,"#bfe8ff"],[262,36,"#ffc2dc"],[318,30,"#c9f0b0"]].map(([x,y,c],i)=>`<g transform="translate(${x} ${y}) rotate(${i%2?4:-4})"><rect x="-20" y="0" width="40" height="32" rx="2" fill="${G(c)}" ${O2}/><circle cx="0" cy="1" r="2.4" fill="#ff6f61"/>${skDoodle(0,17,["star","heart","swirl","zig"][i],.8)}</g>`).join("")}
   <g transform="translate(196 38)"><rect x="-26" y="0" width="52" height="40" rx="2" fill="${G("#ffffff")}" ${O2}/><circle cx="0" cy="1" r="2.4" fill="#ff6f61"/><g transform="translate(0 24) scale(.42)">${toyDuck(YEL)}</g></g></g>
  <g ${N} transform="translate(-24 0)"><rect x="296" y="96" width="74" height="96" rx="3" fill="${G("#ffffff")}" ${O}/><path d="M314 192 L298 268 M352 192 L368 268 M333 192 V262" stroke="#a4673a" stroke-width="5" stroke-linecap="round"/><rect x="290" y="188" width="86" height="7" rx="3" fill="${G("#c89260")}" ${O2}/>
   <path d="M312 170 Q320 120 336 132 Q352 110 356 170 Z" fill="${G("#7fd04e")}" ${O2}/><circle cx="346" cy="116" r="9" fill="${G("#ffe066")}" ${O2}/></g>
  <g ${N}><rect x="60" y="150" width="196" height="14" rx="4" fill="${G("#c89260")}" ${O}/><path d="M74 164 V262 M242 164 V262" stroke="#a4673a" stroke-width="8" stroke-linecap="round"/>
   <rect x="120" y="138" width="86" height="14" rx="2" fill="${G("#ffffff")}" ${O2}/><path d="M163 138 V152" stroke="${INK}" stroke-opacity=".3"/></g>
  ${HELP("sketch",160,112,.82)}
  <g ${N}><path d="M80 150 V112 Q80 104 88 104" fill="none" stroke="#ff6f61" stroke-width="4" stroke-linecap="round"/><path d="M84 96 L104 108 L92 120 Z" fill="${G("#ff6f61")}" ${O2}/><ellipse cx="82" cy="150" rx="12" ry="3" fill="${G("#ff6f61")}" ${O2}/></g>
  ${place("sk_paint",232,130,.44,{noShadow:true})}
  <g ${N}>${[[214,"#ff5c5c"],[230,"#4fb3ff"],[246,"#ffcb2f"]].map(([x,c])=>`<rect x="${x-7}" y="128" width="14" height="22" rx="3" fill="${G("#e3edf7")}" ${O2}/><rect x="${x-6}" y="136" width="12" height="13" rx="2" fill="${G(c)}"/>`).join("")}</g>
  <g ${N}><rect x="102" y="126" width="16" height="24" rx="3" fill="${G("#7fc4ff")}" ${O2}/>${skPencil(104,118,-10,"#ff5c5c",.7)}${skPencil(110,116,4,"#7fd04e",.7)}${skPencil(116,118,14,"#ffcb2f",.7)}</g>
  ${F.skbin?`<g ${N}>${[[132,262,9],[158,270,8],[112,276,7],[178,282,8]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#ffffff")}" ${O2}/><path d="M${x-r+3} ${y-1} q${r/3} -${r/2} ${r/2} 0 t${r/2} 0 t${r/3} -${r/3}" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="1"/>`).join("")}</g>`:""}
  ${act("skbin","Wastebasket full of crumpled drawings",`<g transform="translate(48 246)"><path d="M-22 -24 H22 L18 26 H-18 Z" fill="${G("#b7c3d4")}" ${O}/><path d="M-12 -20 V22 M0 -20 V22 M12 -20 V22" stroke="${INK}" stroke-opacity=".25" stroke-width="1.4"/>${F.skbin?"":[[-10,-28,9],[6,-30,10],[-2,-38,8],[14,-38,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#ffffff")}" ${O2}/>`).join("")}</g>`)}
  ${F.skbin?place("sk_eraser",48,218,.5,{noShadow:true}):""}
  ${door("house","Back into the house",`<rect x="356" y="96" width="44" height="118" fill="transparent"/><rect x="362" y="100" width="42" height="114" rx="3" fill="${G("#e8dcc4")}" ${O}/>`)}
  ${tagAt(368,90,"HOUSE")}`)},
 street:{name:"Doodle Street",pos:[0,2],bg:["#9fd8ff","#9aa0a6"],exits:{right:"garden"},draw:F=>sketchify(`
  ${sky("#9fd8ff","#e6f7ff")}${cloud(60,46,.8)}${cloud(300,30,.6)}${skDoodle(200,22,"swirl",.9)}
  <g ${N}><rect x="170" y="44" width="52" height="162" rx="3" fill="${G("#d9c7a8")}" ${O}/><path d="M164 44 L196 14 L228 44 Z" fill="${G("#9a7ae0")}" ${O}/><circle cx="196" cy="74" r="17" fill="${G("#ffffff")}" ${O}/><path d="M196 74 V62 M196 74 L205 78" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>${[110,146].map(y=>`<rect x="182" y="${y}" width="28" height="22" rx="10" fill="${G("#bfe8ff")}" ${O2}/>`).join("")}</g>
  ${skShop(8,136,118,"#ffd9a0","#ff6f61","PENCIL SHOP")}
  ${skShop(236,150,104,"#c9f0d8","#4fb3ff","DOODLE DINER")}
  <rect y="204" width="400" height="16" fill="${LG("#e3e0d8","#cfcac0")}" ${O} ${N}/>
  <rect y="218" width="400" height="90" fill="${LG("#a8aeb5","#8a9097")}" ${O} ${N}/>
  <g ${N}>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${i*56}" y="254" width="30" height="5" rx="2" fill="#ffffff" opacity=".85"/>`).join("")}</g>
  ${place("sk_lamp",158,102,.36,{noShadow:true})}
  <g ${N}><rect x="155" y="118" width="6" height="88" rx="3" fill="${G("#5a5a5a")}" ${O2}/><path d="M146 118 H170 L166 108 H150 Z" fill="${G("#5a5a5a")}" ${O2}/><rect x="148" y="200" width="20" height="8" rx="3" fill="${G("#5a5a5a")}" ${O2}/></g>
  ${F.skcart?place("sk_icecream",288,206,.5,{noShadow:true}):""}
  ${act("skcart","Ice cream cart",`<g transform="translate(288 236)"><rect x="-40" y="-20" width="80" height="40" rx="6" fill="${G("#ffffff")}" ${O}/><path d="M-40 -6 H40" stroke="#ff9ec7" stroke-width="5"/><circle cx="-24" cy="26" r="9" fill="${G("#5a5a5a")}" ${O2}/><circle cx="24" cy="26" r="9" fill="${G("#5a5a5a")}" ${O2}/>
   ${F.skcart?`<path d="M-40 -20 L-52 -48 L-14 -36 Z" fill="${G("#ff9ec7")}" ${O2}/>`:`<path d="M-42 -20 Q0 -40 42 -20 Z" fill="${G("#ff9ec7")}" ${O}/><circle cy="-34" r="7" fill="${G("#fff1cf")}" ${O2}/>`}<rect x="40" y="-32" width="4" height="34" rx="2" fill="${G("#c89260")}" ${O2}/><text x="0" y="12" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10" fill="#3d3a36">ICE CREAM</text></g>`)}
  ${door("garden","Garden gate back to the Garden",`<rect x="354" y="212" width="46" height="88" fill="transparent"/><g ${N}>${bushBall(392,218,18,"#5fbf45")}<rect x="368" y="226" width="6" height="52" rx="3" fill="${G("#c89260")}" ${O2}/>${[376,384,392].map(x=>`<path d="M${x} 276 V234 L${x+3} 228 L${x+6} 234 V276 Z" fill="${G("#ffffff")}" ${O2}/>`).join("")}</g>${tagAt(362,206,"GARDEN")}`)}`)},
 park:{name:"Doodle Park",pos:[4,2],bg:["#9fd8ff","#5fb244"],exits:{left:"pond"},draw:F=>sketchify(`
  ${sky("#9fd8ff","#e6f7ff")}${sun(340,48)}${cloud(40,58,.8)}${skDoodle(140,30,"star",.8)}
  <path d="M56 64 Q120 90 150 120 Q170 150 166 178" fill="none" stroke="${INK}" stroke-opacity=".4" stroke-width="1.2" ${N}/>
  ${place("sk_kite",58,62,.46,{noShadow:true})}
  <path d="M-10 166 Q120 140 250 158 Q330 168 410 150 V300 H-10Z" fill="${LG("#a5de7c","#5fb244")}" ${O}/>
  ${skTree(36,180,1.1)}${skTree(370,176,1)}
  <g ${N}><path d="M-10 250 Q200 236 410 252 V310 H-10Z" fill="${LG("#97dc6e","#4fa83a")}" ${O}/>
   <path d="M156 300 Q178 262 184 228 H216 Q222 262 244 300 Z" fill="${G("#efe8da")}" ${O2}/></g>
  <ellipse cx="200" cy="214" rx="62" ry="16" fill="${G("#c9d6e6")}" ${O} ${N}/>
  <ellipse cx="200" cy="210" rx="54" ry="10" fill="${LG("#bfe8ff","#7cc8ff")}" ${N}/>
  ${place("sk_fountain",226,196,.46,{noShadow:true})}
  <g ${N}><rect x="194" y="160" width="12" height="52" rx="4" fill="${G("#c9d6e6")}" ${O2}/><ellipse cx="200" cy="160" rx="24" ry="6" fill="${G("#c9d6e6")}" ${O2}/>
   <path d="M200 156 Q190 130 176 150 M200 156 Q210 130 224 150 M200 156 V128" fill="none" stroke="#8fd0ff" stroke-width="4" stroke-linecap="round"/>
   <path d="M190 210 q4 -12 8 0 M168 206 q4 -10 8 0" fill="none" stroke="#8fd0ff" stroke-width="3" stroke-linecap="round"/></g>
  <g ${N}><rect x="288" y="214" width="78" height="10" rx="3" fill="${G("#c89260")}" ${O2}/><rect x="288" y="198" width="78" height="10" rx="3" fill="${G("#c89260")}" ${O2}/><path d="M296 224 V244 M358 224 V244" stroke="#5a5a5a" stroke-width="5" stroke-linecap="round"/></g>
  <g ${N}>${flower(110,236,"#ff6fa6")}${flower(130,248,"#ffffff")}${flower(300,262,"#b48cff")}</g>
  ${door("pond","Path back to the Duck Pond",`<rect x="0" y="250" width="56" height="50" fill="transparent"/><g ${N}>${[[12,288,11,4.5],[28,276,10,4],[44,290,9,4]].map(([x,y,a,b])=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${G("#d9d3c7")}" ${O2}/>`).join("")}</g>${tagAt(30,262,"POND")}`)}`)},
 clouds:{name:"Doodle Clouds",pos:[2,0],bg:["#9fd8ff","#55b33e"],exits:{down:"treetop"},draw:F=>sketchify(`
  ${sky("#9fd8ff","#dff4ff")}${sun(48,44)}
  <g ${N} fill="none" stroke-linecap="round" stroke-width="6" opacity=".7">${["#ff6f61","#ffcb2f","#7fd04e","#4fb3ff"].map((c,i)=>`<path d="M230 ${150+i*6} Q300 ${60+i*6} 370 ${150+i*6}" stroke="${c}"/>`).join("")}</g>
  ${cloud(80,120,1)}${cloud(310,70,.7)}${skDoodle(160,40,"zig",.9)}${skDoodle(260,30,"star",.9)}
  ${skBalloon(120,170,.8)}
  ${F.skplane?`${skPlane(290,140,-8,1)}${place("sk_plane",296,128,.36,{noShadow:true})}`:""}
  ${F.skplane?"":act("skplane","Paper airplane",`<g><rect x="30" y="190" width="110" height="40" fill="transparent"/><path d="M40 212 Q60 196 80 214" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.2" stroke-dasharray="4 4"/>${skPlane(100,206,-14,.9)}</g>`)}
  ${F.skpuff?place("sk_cloud",232,196,.5,{noShadow:true}):""}
  ${F.skpuff?`<g ${N}>${[[196,200,6],[268,196,5],[214,176,4],[252,224,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" ${O2}/>`).join("")}</g>`:act("skpuff","Big puffy cloud",`<g transform="translate(184 216) scale(1.5)"><path d="M0 0 H62 A13 13 0 0 0 54 -22 A17 17 0 0 0 24 -28 A14 14 0 0 0 2 -14 A8 8 0 0 0 0 0 Z" fill="#ffffff" ${O}/></g>`)}
  <g ${N}>${bushBall(20,290,46,"#55b33e")}${bushBall(110,300,44,"#4fa83a")}${bushBall(300,298,46,"#55b33e")}${bushBall(390,286,44,"#4fa83a")}</g>
  <rect y="284" width="400" height="20" fill="${LG("#55b33e","#4fa83a")}" ${N}/>
  ${door("treetop","Slide back down to the Treetop",`<rect x="160" y="248" width="80" height="52" fill="transparent"/><g ${N}>${bushBall(200,290,40,"#5fbf45")}</g>${tagAt(200,268,"DOWN ↓")}`)}`)}
 },
 msg:{sktap:["Splish! The bath fills with bubbles.","Tap off."],skmail:"The mailbox flips open!",skcan:"Splish! A sunflower shoots up!",skbird:"The little door swings open!",skbin:"Crumple crumple! The drawings spill out.",skcart:"The cart pops open. Brrr!",skplane:"Whoosh! The paper airplane loops up into the sky!",skpuff:"Poof! The cloud puffs away!"}},
