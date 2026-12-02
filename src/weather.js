{id:"weather",n:13,name:"Extreme Weather Station",start:"station",
 idea:"A weather station on a hill with wild weather in every direction: a rumbling volcano up top, a spinning twister on one side, a giant wave on the other and a shaky canyon down below. The ducks here are dressed like the weather. The wind blew the Meteorologist Duck's weather balloons all over, and every duck you find brings one back.",
 helper:{name:"Meteorologist Duck",token:"weather balloon",plural:"weather balloons",icon:"wballoon",art:toyMeteo,reward:"It lets all the balloons go at once and gives the forecast: sunny, with a 100% chance of ducks!"},
 hide:{ws_rain:"umbrella",ws_thunder:"stormcloud",ws_lava:"boulder",ws_volcano:"crater",ws_twister:"twister",ws_windy:"haybale",ws_wave:"wave",ws_floatie:"sandcastle",ws_quake:"crack",ws_crystal:"rockpile"},
 ducks:[
  {id:"ws_plain",name:"Yellow Duck",tier:"Easy",area:"station",c:YEL,hint:"Enjoying the sunshine by the station"},
  {id:"ws_rain",name:"Raincoat Duck",tier:"Sneaky",area:"station",c:{body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"rainhat",hint:"Staying dry under something big"},
  {id:"ws_thunder",name:"Thunder Duck",tier:"Tricky",area:"station",c:{body:"#aab3c4",wing:"#8a94a8",beak:"#ffd23f"},acc:"bolt stormcloud",hint:"Up in the grumpy cloud"},
  {id:"ws_lava",name:"Lava Duck",tier:"Tricky",area:"volcano",c:{body:"#ff7a2e",wing:"#e0481c",beak:"#ffd23f"},acc:"lavadrip",hint:"Inside a hot rock"},
  {id:"ws_volcano",name:"Volcano Duck",tier:"Rare",area:"volcano",c:{body:"#b98d78",wing:"#96695a",beak:"#ff8a3d"},acc:"volcanohat",hint:"Way up at the very top"},
  {id:"ws_twister",name:"Twister Duck",tier:"Rare",area:"tornado",c:{body:"#c3ccd9",wing:"#9aa6b8",beak:"#ff8a3d"},acc:"swirl",hint:"Round and round and round"},
  {id:"ws_windy",name:"Windy Duck",tier:"Sneaky",area:"tornado",c:{body:"#bfe8ff",wing:"#8fcff5",beak:"#ff8a3d"},acc:"windscarf",hint:"Hold on to your hay"},
  {id:"ws_wave",name:"Big Wave Duck",tier:"Rare",area:"tsunami",c:{body:"#4fc3e8",wing:"#2a9fd0",beak:"#ff8a3d"},acc:"surf shades",hint:"Surfing the biggest wave ever"},
  {id:"ws_floatie",name:"Floatie Duck",tier:"Sneaky",area:"tsunami",c:{body:"#ffb3c7",wing:"#ff8fb1",beak:"#ff8a3d"},acc:"floatie",hint:"Somebody built a castle on me"},
  {id:"ws_quake",name:"Quake Duck",tier:"Tricky",area:"quake",c:{body:"#e0b888",wing:"#bf9058",beak:"#ff8a3d"},acc:"hardhat shake",hint:"Down in the wiggly crack"},
  {id:"ws_crystal",name:"Crystal Duck",tier:"Rare",area:"quake",c:{body:"#c9a6ff",wing:"#9f7ae6",beak:"#ff8a3d"},acc:"crystals gemshine",hint:"Those rocks look ready to tumble"},
  {id:"ws_meteo",name:"Meteorologist Duck",tier:"Legendary",area:"station",helper:true,art:()=>toyMeteo(true),hint:"Find every duck here to get all the weather balloons, then tap the Meteorologist Duck"}],
 areas:{
 station:{name:"Weather Station",pos:[1,1],bg:["#8fd3ff","#5fae45"],exits:{left:"tornado",right:"tsunami",up:"volcano",down:"quake"},doors:{tornado:"left",tsunami:"right",volcano:"up",quake:"down"},draw:F=>`
  ${wUp("station")}${wDown("station")}
  ${wSky("#8fd3ff","#e2f6ff")}${sun(40,40)}${cloud(196,46,.5)}
  ${door("volcano","Hike up to Rumble Volcano",`<g><path d="M62 212 L110 112 H132 L180 212 Z" fill="${G("#a9826f")}" ${O}/><path d="M110 112 H132 L137 124 Q131 132 127 122 Q122 136 117 122 Q112 130 105 124 Z" fill="${G("#ff7a2e")}" ${O2}/>${wPuff(122,98,7)}${wPuff(130,84,9,"#f1ece6",.8)}${wPuff(122,68,7,"#f1ece6",.6)}${tagAt(124,184,"Volcano ↑")}</g>`)}
  ${wGround(206,"#8fd16a","#5fae45")}
  <path d="M180 216 H236 L262 304 H146 Z" fill="${LG("#e8d6ae","#d2b886")}" ${N}/>
  <g ${N} transform="translate(0 -16)">
   <path d="M208 108 V84" stroke="#8a94a8" stroke-width="3" stroke-linecap="round"/><path d="M192 84 H224 M208 84 L198 76" stroke="#8a94a8" stroke-width="2.4" stroke-linecap="round"/>${[[192,84],[224,84],[198,76]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.4" fill="${G("#ff5c5c")}" ${O2}/>`).join("")}
   <path d="M252 132 V112" stroke="#8a94a8" stroke-width="3" stroke-linecap="round"/><path d="M238 110 Q252 126 268 104 Z" fill="${G("#e6ecf2")}" ${O2}/><path d="M253 111 L262 98" stroke="#8a94a8" stroke-width="2" stroke-linecap="round"/><circle cx="262" cy="98" r="2.6" fill="#ff5c5c"/>
   <rect x="146" y="140" width="124" height="92" rx="6" fill="${G("#ffffff")}" ${O}/>
   <path d="M136 144 L208 106 L280 144 Z" fill="${G("#3d6cc0")}" ${O}/>
   <rect x="154" y="150" width="108" height="18" rx="5" fill="${G("#fff6d8")}" ${O2}/><text x="208" y="163" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9.6" letter-spacing=".4" fill="#2f4a8a">WEATHER STATION</text>
   <rect x="156" y="176" width="52" height="38" rx="5" fill="${G("#2b3a6a")}" ${O}/><circle cx="170" cy="190" r="6" fill="#ffe066"/><path d="M182 200 h14 a5 5 0 0 0 -2 -9 a7 7 0 0 0 -12 2 a4 4 0 0 0 0 7 Z" fill="#ffffff"/><path d="M162 207 q5 -5 10 0 q5 5 10 0 q5 -5 10 0" stroke="#6fc3ff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
   <rect x="222" y="178" width="36" height="54" rx="5" fill="${G("#ffb36b")}" ${O}/><circle cx="250" cy="206" r="2.6" fill="#8a5a33"/><rect x="229" y="185" width="22" height="14" rx="3" fill="#bfe8ff" ${O2}/>
  </g>
  ${F.stormcloud?place("ws_thunder",322,70,.34,{noShadow:true}):""}
  ${act("stormcloud","Grumpy grey cloud",F.stormcloud?`<g>${wDark(266,98,.8)}${wDark(336,102,.8)}${wBolt(292,100,.7)}${wRain(272,104,3)}${wRain(344,108,3)}</g>`:`<g><rect x="272" y="40" width="100" height="56" fill="transparent"/>${wDark(278,90,1.4)}<path d="M302 62 l10 4 M340 62 l-10 4" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/><circle cx="308" cy="70" r="2.4" fill="${INK}"/><circle cx="334" cy="70" r="2.4" fill="${INK}"/><path d="M314 80 q7 -5 14 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>${wBolt(318,92,.5)}</g>`)}
  ${door("tornado","Go to Twister Plains",wSign(44,206,"TORNADO","left"))}
  ${door("tsunami","Go to Tsunami Bay",wSign(356,206,"TSUNAMI","right"))}
  ${F.umbrella?place("ws_rain",84,250,.4):""}
  ${act("umbrella","Big striped umbrella",F.umbrella?`<g transform="translate(120 272)"><path d="M0 0 V-52" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><path d="M-8 -40 Q0 -90 8 -40 Q0 -34 -8 -40 Z" fill="${G("#ffd23f")}" ${O}/><path d="M-3 -40 Q0 -74 3 -40 Z" fill="${G("#4fa6ee")}"/><circle cy="-82" r="3" fill="#ff5c5c"/></g>`:`<g><rect x="46" y="204" width="76" height="70" fill="transparent"/><g transform="translate(84 272)"><path d="M0 0 V-52" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><path d="M-40 -42 Q0 -92 40 -42 Q30 -50 20 -42 Q10 -50 0 -42 Q-10 -50 -20 -42 Q-30 -50 -40 -42 Z" fill="${G("#ffd23f")}" ${O}/><path d="M-20 -42 Q-16 -72 0 -78 Q16 -72 20 -42 Q10 -50 0 -42 Q-10 -50 -20 -42 Z" fill="${G("#4fa6ee")}" ${O2}/><circle cy="-80" r="3" fill="#ff5c5c"/></g></g>`)}
  ${place("ws_plain",338,266,.42)}
  ${HELP("weather",296,234,.66)}
  ${door("quake","Climb down to Shaky Canyon",wSign(200,296,"EARTHQUAKE","down"))}`},
 volcano:{name:"Rumble Volcano",pos:[1,0],bg:["#ffb38a","#6f4f40"],exits:{down:"station"},doors:{station:"down"},draw:F=>`
  ${wUp("volcano")}${wDown("volcano")}
  ${wSky("#ffb38a","#ffe9c9")}${sun(56,56)}
  <g ${N}><path d="M-10 230 Q40 170 96 230 Z" fill="${G("#b98d78")}" ${O}/><path d="M300 230 Q356 160 410 230 Z" fill="${G("#b98d78")}" ${O}/></g>
  ${act("crater","Top of the volcano",`<g><path d="M56 240 L164 80 H236 L344 240 Z" fill="${G("#8a5f4d")}" ${O}/><path d="M118 150 L96 240 M286 160 L302 240 M150 120 L140 170" stroke="#6f4a3c" stroke-width="3" stroke-linecap="round" opacity=".5" fill="none"/>
   <ellipse cx="200" cy="80" rx="36" ry="8" fill="${G("#5a3a30")}" ${O2}/><ellipse cx="200" cy="81" rx="28" ry="5" fill="${G("#ffb03a")}"/>
   ${F.crater?`${wPuff(170,52,10)}${wPuff(232,48,12)}${wPuff(150,30,8,"#f1ece6",.7)}${wPuff(250,24,9,"#f1ece6",.7)}${spark(178,26,.5,"#ffb03a")}${spark(226,18,.45,"#ffd23f")}`:`${wPuff(200,62,9,"#f1ece6",.8)}${wPuff(208,46,7,"#f1ece6",.6)}`}</g>`)}
  ${F.crater?place("ws_volcano",200,62,.36,{noShadow:true}):""}
  <g ${N}><path d="M164 80 Q200 92 236 80 L246 98 Q236 114 226 98 Q218 128 206 100 Q196 118 186 100 Q176 112 168 98 Q160 106 154 96 Z" fill="${G("#ff7a2e")}" ${O2}/>
   <path d="M210 104 Q220 146 204 176 Q194 206 208 238" stroke="${INK}" stroke-opacity=".25" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M210 104 Q220 146 204 176 Q194 206 208 238" stroke="#ff8a2e" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M211 112 Q219 146 206 172" stroke="#ffd23f" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/></g>
  ${wGround(228,"#9a7560","#6f4f40")}
  <g ${N}><ellipse cx="312" cy="264" rx="46" ry="13" fill="${G("#5a3a30")}" ${O}/><ellipse cx="312" cy="263" rx="40" ry="10" fill="${G("#ff8a2e")}"/><ellipse cx="302" cy="260" rx="14" ry="3.4" fill="#ffd23f" opacity=".8"/><circle cx="326" cy="258" r="4" fill="#ffd23f"/><circle cx="338" cy="266" r="2.6" fill="#ffd23f"/><circle cx="290" cy="248" r="3" fill="#ffb03a" opacity=".8"/>
   ${wPebble(150,262,9,"#7a5546")}${wPebble(250,282,7,"#7a5546")}${wPebble(30,280,8,"#7a5546")}</g>
  ${F.boulder?place("ws_lava",84,252,.4):""}
  ${act("boulder","Big glowing rock",F.boulder?`<g><path d="M40 274 Q34 248 52 240 L62 258 L56 274 Z" fill="${G("#5a3a30")}" ${O}/><path d="M128 274 Q134 246 114 240 L106 256 L112 274 Z" fill="${G("#5a3a30")}" ${O}/><path d="M56 274 L62 258 M112 274 L106 256" stroke="#ffb03a" stroke-width="2.4" stroke-linecap="round"/></g>`:`<g><rect x="44" y="222" width="80" height="54" fill="transparent"/><path d="M48 274 Q40 232 84 228 Q128 232 120 274 Z" fill="${G("#5a3a30")}" ${O}/><path d="M84 230 L78 246 L90 256 L82 274 M78 246 L62 252 M90 256 L104 250" stroke="#ffb03a" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="66" cy="240" rx="8" ry="3.4" fill="#fff" opacity=".25" transform="rotate(-24 66 240)"/></g>`)}
  ${door("station","Back down to the Weather Station",wSign(200,296,"STATION","down"))}`},
 tornado:{name:"Twister Plains",pos:[0,1],bg:["#7d8aa0","#c9a93f"],exits:{right:"station"},doors:{station:"right"},draw:F=>`
  ${wUp("tornado")}${wDown("tornado")}
  ${wSky("#7d8aa0","#e6ecf2")}
  <g ${N}>${[[10,30,26],[60,24,30],[120,30,28],[180,22,32],[240,30,28],[300,24,30],[360,30,28],[400,26,24]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#8a94a8")}" ${O2}/>`).join("")}</g>
  ${wGround(214,"#ecd77a","#c9a93f")}
  <g ${N}>${[[30,232],[130,226],[250,230],[300,250],[160,278],[380,244],[234,286],[20,290]].map(([x,y])=>wTuft(x,y,"#b8962f")).join("")}
   <rect x="34" y="166" width="72" height="56" fill="${G("#e0483a")}" ${O}/><path d="M26 170 L70 136 L114 170 Z" fill="${G("#b8342a")}" ${O}/><rect x="56" y="186" width="28" height="36" fill="${G("#ffffff")}" ${O2}/><path d="M56 186 L84 222 M84 186 L56 222" stroke="#e0483a" stroke-width="2.4"/><circle cx="70" cy="156" r="6" fill="#ffffff" ${O2}/>
   <path d="M300 222 V150" stroke="#8a94a8" stroke-width="3.4" stroke-linecap="round"/><path d="M300 152 L262 146 L264 164 L300 166 Z" fill="${G("#ff8a2e")}" ${O2}/><path d="M288 151 V165 M274 148 V164" stroke="#ffffff" stroke-width="5"/></g>
  ${F.twister?place("ws_twister",194,150,.4,{noShadow:true}):""}
  ${act("twister","Spinning twister",`<g${F.twister?` opacity=".5"`:""}><rect x="130" y="50" width="130" height="176" fill="transparent"/>${Array.from({length:9},(_,i)=>{ const y=56+i*20, rx=66-i*7, cx=192+Math.sin(i*1.1)*(F.twister?14:7); return `<ellipse cx="${cx.toFixed(1)}" cy="${y}" rx="${rx}" ry="11.5" fill="${G(i%2?"#aeb8c8":"#c3ccd9")}" ${O2}/><path d="M${(cx-rx*.6).toFixed(1)} ${y+2} q${(rx*.6).toFixed(1)} 6 ${(rx*1.2).toFixed(1)} 0" stroke="#ffffff" stroke-width="1.8" fill="none" opacity=".7" stroke-linecap="round"/>`; }).join("")}<ellipse cx="196" cy="230" rx="22" ry="4" fill="#b8962f" opacity=".5"/></g>`)}
  <g ${N}><g transform="translate(118 110) rotate(-24)"><path d="M0 0 V14 H12 V8 H6 V0 Z" fill="${G("#ff5c8a")}" ${O2}/></g><g transform="translate(268 96) rotate(18)"><path d="M0 -10 L8 0 L0 12 L-8 0 Z" fill="${G("#ffd23f")}" ${O2}/><path d="M0 12 q4 6 0 12" stroke="${INK}" stroke-opacity=".5" stroke-width="1.2" fill="none"/></g><g transform="translate(252 180) rotate(30)"><path d="M0 -6 Q7 0 0 6 Q-7 0 0 -6 Z" fill="${G("#7fd06a")}" ${O2}/></g><g transform="translate(134 176) rotate(-14)"><rect x="-8" y="-5" width="16" height="10" rx="2" fill="#ffffff" ${O2}/><path d="M-8 -5 L0 1 L8 -5" fill="none" ${O2}/></g></g>
  ${F.haybale?place("ws_windy",98,258,.4):""}
  ${act("haybale","Round hay bale",`<g transform="translate(${F.haybale?40:92} 262)"><circle r="27" fill="${G("#d9952e")}" stroke="#8a5a1e" stroke-width="2.4"/><path d="M0 0 m-4 0 a4 4 0 1 1 4 4 a9 9 0 1 1 -9 -9 a14 14 0 1 1 14 14 a19 19 0 1 1 -19 -19" fill="none" stroke="#8a5a1e" stroke-width="2.2" stroke-linecap="round" opacity=".7"/></g>`)}
  ${door("station","Back to the Weather Station",wSign(352,214,"STATION","right"))}`},
 tsunami:{name:"Tsunami Bay",pos:[2,1],bg:["#8fd3ff","#e8c97a"],exits:{left:"station"},doors:{station:"left"},draw:F=>`
  ${wUp("tsunami")}${wDown("tsunami")}
  ${wSky("#8fd3ff","#e2f6ff")}${sun(150,44)}${cloud(20,56,.55)}
  <rect y="150" width="400" height="72" fill="${LG("#4fb3e8","#9fe3f7")}" ${N}/>
  <g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity=".7" ${N}>${[[20,166],[90,180],[150,168],[60,198],[160,200]].map(([x,y])=>`<path d="M${x} ${y} q6 -5 12 0 q6 5 12 0"/>`).join("")}</g>
  ${wGround(214,"#f7e3a8","#e8c97a")}
  <g ${N}><path d="M112 222 L122 150 M168 222 L158 150 M116 196 H164" stroke="#a0703f" stroke-width="5" stroke-linecap="round"/><rect x="112" y="118" width="56" height="36" rx="4" fill="${G("#ffffff")}" ${O}/><path d="M104 122 L140 100 L176 122 Z" fill="${G("#ff5c5c")}" ${O}/><rect x="122" y="128" width="36" height="16" rx="3" fill="${G("#fff6d8")}" ${O2}/><text x="140" y="140" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="7.4" fill="#2f4a8a">WAVE WATCH</text><path d="M170 118 V76" stroke="#8a94a8" stroke-width="2.6" stroke-linecap="round"/><path d="M170 78 L194 84 L170 92 Z" fill="${G("#ff5c5c")}" ${O2}/></g>
  ${act("wave","Giant wave",`<g><path d="M200 222 Q252 204 268 134 Q284 60 340 50 Q386 48 390 94 Q374 76 354 84 Q330 96 336 132 Q344 180 390 200 V222 Z" fill="${G("#3fa6e0")}" ${O}/><path d="M282 140 Q296 84 338 72" stroke="#9fe3f7" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><path d="M256 196 Q276 170 284 150" stroke="#9fe3f7" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>${[[330,50,8],[346,46,9],[362,48,9],[376,56,8],[386,70,7],[390,88,6],[316,56,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" ${O2}/>`).join("")}${F.wave?[[300,40,4],[318,26,3],[352,24,4],[380,32,3],[290,62,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" opacity=".9"/>`).join(""):""}</g>`)}
  ${F.wave?place("ws_wave",298,150,.38,{noShadow:true}):""}
  <g ${N}><path d="M196 224 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0 q14 -8 28 0 q14 8 28 0 q14 -8 30 0 V230 H196 Z" fill="#ffffff" opacity=".9"/>
   <path d="M60 268 l4 -9 l4 9 l9 1 l-7 6 l2 9 l-8 -5 l-8 5 l2 -9 l-7 -6 Z" fill="${G("#ff8a5c")}" ${O2}/><path d="M300 276 q8 -12 16 0 Z" fill="${G("#ffd6e6")}" ${O2}/><path d="M124 284 q7 -10 14 0 Z" fill="${G("#fff6d8")}" ${O2}/></g>
  ${F.sandcastle?place("ws_floatie",216,256,.4):""}
  ${act("sandcastle","Sandcastle",F.sandcastle?`<g><path d="M150 282 Q160 268 174 276 Q180 282 150 282 Z" fill="${G("#e8c97a")}" ${O2}/><path d="M254 282 Q266 266 282 278 Q286 282 254 282 Z" fill="${G("#e8c97a")}" ${O2}/><g transform="translate(270 262) rotate(24)"><path d="M0 8 V-10" stroke="#8a5a33" stroke-width="2"/><path d="M0 -10 L12 -6 L0 -2 Z" fill="${G("#ff5c5c")}" ${O2}/></g></g>`:`<g><rect x="178" y="214" width="76" height="68" fill="transparent"/><path d="M182 282 V250 H190 V244 H198 V250 H206 V236 H212 V230 H220 V236 H226 V250 H234 V244 H242 V250 H250 V282 Z" fill="${G("#e8c97a")}" ${O}/><path d="M210 282 V266 Q216 258 222 266 V282 Z" fill="#b8962f" opacity=".7"/><path d="M216 230 V214" stroke="#8a5a33" stroke-width="2"/><path d="M216 214 L228 218 L216 222 Z" fill="${G("#ff5c5c")}" ${O2}/></g>`)}
  ${door("station","Back to the Weather Station",wSign(48,214,"STATION","left"))}`},
 quake:{name:"Shaky Canyon",pos:[1,2],bg:["#ffd9a8","#c9925c"],exits:{up:"station"},doors:{station:"up"},draw:F=>`
  ${wUp("quake")}${wDown("quake")}
  ${wSky("#ffd9a8","#fff3e2")}${sun(338,46)}${cloud(150,50,.5)}
  <g ${N}><path d="M-10 216 V150 H64 V172 H104 V216 Z" fill="${G("#d99a6c")}" ${O}/><path d="M286 216 V166 H326 V140 H410 V216 Z" fill="${G("#d99a6c")}" ${O}/><path d="M0 170 H60 M296 186 H400 M330 160 H400" stroke="#b8784a" stroke-width="2.4" opacity=".6"/></g>
  ${wGround(210,"#e8b98a","#c9925c")}
  <g ${N}>${wPebble(30,250,8,"#b8845a")}${wPebble(376,284,9,"#b8845a")}${wPebble(110,286,6,"#b8845a")}
   <g transform="translate(124 224)"><path d="M-22 0 V-8 M22 0 V-8" stroke="#8a5a33" stroke-width="4" stroke-linecap="round"/><rect x="-30" y="-36" width="60" height="28" rx="4" fill="${G("#8fa6b8")}" ${O}/><rect x="-24" y="-31" width="48" height="18" rx="2" fill="#fff6d8"/><path d="M-22 -22 h6 l3 -6 l4 12 l4 -14 l4 14 l3 -8 l3 4 h14" stroke="#e0483a" stroke-width="1.6" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="24" cy="-40" r="3" fill="#ff5c5c"/></g>${wWobble(86,196)}${wWobble(164,196,true)}
   <g transform="translate(276 228) rotate(-12)"><rect x="-3" y="-34" width="6" height="34" rx="2" fill="${G("#8a5a33")}" ${O2}/><rect x="-26" y="-52" width="52" height="22" rx="4" fill="${G("#ffcb2f")}" ${O}/><text y="-36.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10.4" fill="#5a3a22">SHAKY!</text></g>
   ${wCactus(56,276,.9)}${wWobble(30,242)}${wWobble(82,242,true)}</g>
  ${act("crack","Wiggly crack in the ground",F.crack?`<g><path d="M118 250 L150 252 L172 244 L202 252 L228 246 L252 256 L292 258 L252 274 L226 268 L200 280 L170 270 L148 276 Z" fill="${G("#4a2f1e")}" ${O}/></g>`:`<g><rect x="114" y="230" width="178" height="52" fill="transparent"/><path d="M122 254 L150 262 L170 252 L200 266 L226 254 L250 266 L286 258" stroke="#4a2f1e" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`)}
  ${F.crack?place("ws_quake",204,248,.38,{noShadow:true}):""}
  ${F.crack?`<path d="M148 276 L170 270 L200 280 L226 268 L252 274 L292 258 L292 262 L252 280 L226 274 L200 286 L170 276 Z" fill="${G("#c9925c")}" ${N}/>`:""}
  ${F.rockpile?place("ws_crystal",330,254,.4):""}
  ${act("rockpile","Wobbly stack of rocks",F.rockpile?`<g>${wPebble(292,280,13,"#a9826f")}${wPebble(372,276,11,"#b8845a")}<path d="M352 284 a12 12 0 0 1 24 0 Z" fill="${G("#8a6553")}" ${O2}/><path d="M356 284 a8 8 0 0 1 16 0 Z" fill="${G("#c9a6ff")}"/>${spark(364,272,.4,"#ffffff")}</g>`:`<g><rect x="298" y="204" width="64" height="80" fill="transparent"/>${wWobble(296,226)}${wWobble(364,226,true)}<ellipse cx="330" cy="272" rx="28" ry="13" fill="${G("#a9826f")}" ${O}/><ellipse cx="326" cy="250" rx="21" ry="11" fill="${G("#b8845a")}" ${O}/><ellipse cx="334" cy="231" rx="15" ry="9" fill="${G("#8a6553")}" ${O}/><ellipse cx="328" cy="216" rx="10" ry="7" fill="${G("#a9826f")}" ${O}/></g>`)}
  ${door("station","Climb back up to the Weather Station",wSign(204,206,"STATION","up"))}`}},
 msg:{umbrella:"Click! The big umbrella folds up.",stormcloud:"Ka-boom! The grumpy cloud claps and splits in two.",crater:"Rumble rumble... burp! The volcano puffs out a big cloud.",boulder:"Crack! The warm rock splits in half.",twister:"Wheee! The twister spins slower so you can see inside.",haybale:"Oof! You roll the hay bale out of the way.",wave:"Splash! Look who's riding the giant wave.",sandcastle:"Oops! The sandcastle crumbles into a pile.",crack:"Wiggle wiggle! The crack opens up.",rockpile:"Clonk clonk clonk! The rocks tumble down."}}
