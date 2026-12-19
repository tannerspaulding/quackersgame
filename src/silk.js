{id:"silk",n:21,name:"Silkspire Hollow",start:"gate",
 idea:"A hidden kingdom deep under the ground, made of silk threads, glowing moss, old shells and ringing bells. Walk through the Mossy Gate, explore the Shell Caves and the Glowmoss Marsh, then climb up to the Weaver's Loom, the Bell Citadel and the Thread Bridges. The Ding Dong Beetle lost all of its little bells, and every duck you find brings one back. Ten sewing needles are lost around the Hollow too. Find all 10 and the Needle Knight Duck comes out at the Weaver's Loom!",
 helper:{name:"Ding Dong Beetle",token:"little bell",plural:"little bells",icon:"bell",art:toyBellBeetle,reward:"It rings its big bell shell, DING DONG! The whole Hollow lights up, and it gives you a ride across the Thread Bridges!"},
 special:{id:"needleknight",name:"Needle Knight Duck",tier:"Special",area:"loom",hint:"Find all 10 sewing needles",item:"sewing needle",items:"sewing needles",
  tokens:{sl1:"gate",sl2:"gate",sl3:"shells",sl4:"shells",sl5:"marsh",sl6:"marsh",sl7:"loom",sl8:"citadel",sl9:"bridge",sl10:"bridge"},
  icons:Object.fromEntries(SLTHREAD.map((c,i)=>["sl"+(i+1),s=>needleIcon(s,c)])),
  icon:s=>needleIcon(s),art:needleKnightArt,
  task:"Find 10 sewing needles around Silkspire Hollow and bring out the Needle Knight Duck.",
  say:"Hey, it's me, Mitchell! Ten sewing needles got lost all over Silkspire Hollow. Find all 10 and the Needle Knight Duck comes out at the Weaver's Loom!",
  done:"All 10 needles! Something is stirring on the big pincushion at the Weaver's Loom. Go look!"},
 hide:{sl_moss:"slvines",sl_lantern:"sllantern",sl_pearl:"slclam",sl_mush:"slmushcap",sl_spool:"slspool",sl_bell:"slbell",sl_cloak:"slcloak"},
 ducks:[
  {id:"sl_plain",name:"Yellow Duck",tier:"Easy",area:"gate",c:YEL,hint:"Sitting on the mossy steps"},
  {id:"sl_moss",name:"Moss Duck",tier:"Sneaky",area:"gate",c:{body:"#8fc46a",wing:"#6fa84a",beak:"#ff8a3d"},acc:"slmoss",hint:"Behind a curtain of hanging vines"},
  {id:"sl_lantern",name:"Lantern Duck",tier:"Tricky",area:"gate",c:{body:"#ffd76a",wing:"#f2b84a",beak:"#ff8a3d"},acc:"sllamp",hint:"Waiting in the dark for someone to light a lantern"},
  {id:"sl_pearl",name:"Pearl Duck",tier:"Rare",area:"shells",c:{body:"#f4f0ff",wing:"#e2dcf5",beak:"#ff9a3d"},acc:"slpearl",hint:"Inside a giant clam shell"},
  {id:"sl_shell",name:"Snail Shell Duck",tier:"Sneaky",area:"shells",c:{body:"#e8d6b8",wing:"#d6bf98",beak:"#ff8a3d"},acc:"slsnail",hint:"Sitting with the old shells on a high ledge"},
  {id:"sl_wander",name:"Wanderer Duck",tier:"Tricky",area:"shells",c:{body:"#c9a07a",wing:"#a8805a",beak:"#ff8a3d"},acc:"slhood slhoodfront slstick",hint:"Resting behind a boulder on a long walk"},
  {id:"sl_mush",name:"Mushroom Duck",tier:"Sneaky",area:"marsh",c:{body:"#c9f0e8",wing:"#9fe0d0",beak:"#ff8a3d"},acc:"slmush",hint:"Under the biggest glowing mushroom"},
  {id:"sl_glow",name:"Glowbug Duck",tier:"Tricky",area:"marsh",c:{body:"#2c375e",wing:"#3a4a7a",beak:"#ffb03d"},acc:"slglow",hint:"Floating with the fireflies"},
  {id:"sl_lily",name:"Lily Pad Duck",tier:"Sneaky",area:"marsh",c:{body:"#ffe6f2",wing:"#ffc6e0",beak:"#ff8a3d"},acc:"sllily",hint:"Floating on a lily pad"},
  {id:"sl_spool",name:"Spool Duck",tier:"Tricky",area:"loom",c:{body:"#ffb3a8",wing:"#ff8f80",beak:"#ff8a3d"},acc:"slthread",hint:"Behind a giant spool of thread"},
  {id:"sl_tailor",name:"Tailor Duck",tier:"Rare",area:"loom",c:{body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},acc:"sltailor",hint:"Busy sewing at the work table"},
  {id:"sl_bell",name:"Bell Ringer Duck",tier:"Rare",area:"citadel",c:{body:"#7fb3ff",wing:"#5a8fe0",beak:"#ff8a3d"},acc:"slringer",hint:"Hiding under the big bell"},
  {id:"sl_choir",name:"Choir Duck",tier:"Sneaky",area:"citadel",c:{body:"#ffffff",wing:"#e4e8f2",beak:"#ff8a3d"},acc:"slchoir",hint:"Singing up on the balcony"},
  {id:"sl_cloak",name:"Cloak Duck",tier:"Rare",area:"bridge",c:{body:"#ffcb2f",wing:"#f0a500",beak:"#ff8a3d"},acc:"slcape slcloakfront",hint:"Behind a red silk cloak hanging on a thread"},
  {id:"sl_moth",name:"Moth Duck",tier:"Tricky",area:"bridge",c:{body:"#efe6fa",wing:"#d9c8ef",beak:"#ff9a3d"},acc:"slmothwings slmoth",hint:"Fluttering near the lantern"},
  {id:"sl_beetle",name:"Ding Dong Beetle",tier:"Legendary",area:"citadel",helper:true,art:()=>toyBellBeetle(true),hint:"Find every duck here to get all the little bells, then tap the Ding Dong Beetle"}],
 areas:{
 gate:{name:"Mossy Gate",pos:[1,1],bg:[SLCOL.gate[0],SLFLOOR.gate[1]],exits:{left:"shells",right:"marsh",up:"citadel"},doors:{shells:"left",marsh:"right",citadel:"up"},draw:F=>`
  ${slUp("gate")}${slDown("gate")}${slBack("gate")}
  ${slThreads([20,96,312,388],80)}
  ${scBanner(100,8,200,"SILKSPIRE HOLLOW","#6b4fa0",13)}
  ${slLantern(64,70,.9)}${slLantern(336,70,.9)}
  ${door("citadel","Go up to the Bell Citadel",`<g><path d="M136 210 V96 Q136 46 200 46 Q264 46 264 96 V210 Z" fill="${G("#7a80a8")}" ${O}/><path d="M156 210 V102 Q156 66 200 66 Q244 66 244 102 V210 Z" fill="${LG("#ffe9a8","#8a7ab8")}" ${O2}/>${slGlow(200,140,46,"#ffd76a",.6)}<path d="M186 210 L196 120 H204 L214 210 Z" fill="#fff6d8" opacity=".55"/>${[[146,110],[146,150],[146,190],[254,110],[254,150],[254,190]].map(([x,y])=>`<rect x="${x-9}" y="${y-14}" width="18" height="26" rx="3" fill="${G("#8a90b8")}" stroke="${INK}" stroke-opacity=".2"/>`).join("")}<g transform="translate(200 56)">${bellIcon(1)}</g>${tagAt(200,196,"CITADEL ↑")}</g>`)}
  ${slMoss(130,212,150)}
  <g ${N}><path d="M30 92 Q20 150 34 210 H112 Q122 150 108 92 Q70 80 30 92 Z" fill="${G("#545a86")}" ${O}/><path d="M48 112 Q44 156 50 200 H94 Q100 156 92 112 Q70 104 48 112 Z" fill="#1d2340"/></g>
  ${F.slvines?place("sl_moss",72,176,.38,{noShadow:true}):""}
  ${act("slvines","A curtain of hanging vines",`<g><path d="M40 98 H102" stroke="#3f6a2f" stroke-width="5" stroke-linecap="round"/>${(F.slvines?[42,50,92,100]:[44,52,60,68,76,84,92,100]).map((x,i)=>`<path d="M${x} 100 Q${x+(i%2?5:-5)} 150 ${x} ${F.slvines?190:202}" fill="none" stroke="${G("#5f9a3f")}" stroke-width="7" stroke-linecap="round"/>${[130,160,186].map(y=>`<ellipse cx="${x+(i%2?3:-3)}" cy="${y}" rx="5" ry="3" fill="#7fc04e" transform="rotate(${i%2?30:-30} ${x} ${y})"/>`).join("")}`).join("")}<rect x="38" y="96" width="68" height="110" fill="transparent"/></g>`)}
  ${QT("sl1",108,284)}
  <g ${N}>${slStone(150,248,100,18,"#6a7090")}${slStone(162,232,76,18,"#7a80a0")}${slMoss(156,232,88,"#6fae4a")}</g>
  ${place("sl_plain",200,214,.36)}
  ${QT("sl2",286,180)}
  ${F.sllantern?place("sl_lantern",330,240,.36):""}
  ${act("sllantern",F.sllantern?"A lit lantern":"A dark lantern on a post",`<g><path d="M290 270 V196" stroke="#3a3040" stroke-width="5" stroke-linecap="round"/><path d="M290 196 H306" stroke="#3a3040" stroke-width="4" stroke-linecap="round"/>${slLantern(306,222,1,!!F.sllantern)}${F.sllantern?"":`<path d="M326 226 q12 6 26 2" stroke="#1d2340" stroke-width="10" opacity=".55" stroke-linecap="round" fill="none"/>`}<rect x="282" y="186" width="44" height="90" fill="transparent"/></g>`)}
  ${door("shells","Go to the Shell Caves",wSign(46,286,"SHELL CAVES","left"))}
  ${door("marsh","Go to the Glowmoss Marsh",wSign(354,296,"GLOWMOSS","right"))}`},
 shells:{name:"Shell Caves",pos:[0,1],bg:[SLCOL.shells[0],SLFLOOR.shells[1]],exits:{right:"gate",up:"loom"},doors:{gate:"right",loom:"up"},draw:F=>`
  ${slUp("shells")}${slDown("shells")}${slBack("shells")}
  ${slThreads([60,240,360],70)}
  ${[[30,60,1.1,0],[90,40,.7,40],[210,52,.8,-30],[350,50,1,20],[380,120,.7,60],[20,150,.8,-20]].map(([x,y,s,r])=>slShell(x,y,s,"#d9cbe0",r)).join("")}
  ${slFan(150,100,1,"#f0d8e0",-10)}${slFan(250,120,.8,"#e8d6b8",15)}
  ${door("loom","Go up to the Weaver's Loom",`<g><path d="M150 206 V150 Q150 112 190 112 Q230 112 230 150 V206 Z" fill="#1d2340" ${O}/>${slGlow(190,160,30,"#c9a6ff",.5)}${[[164,140],[216,140],[190,124]].map(([x,y],i)=>`<path d="M${x} ${y} V${y+30}" stroke="${SLTHREAD[i]}" stroke-width="2" opacity=".8"/>`).join("")}${tagAt(190,196,"LOOM ↑")}</g>`)}
  <g ${N}><rect x="272" y="168" width="108" height="16" rx="6" fill="${G("#8a80a0")}" ${O}/>${slShell(296,158,.6,"#e8d6b8",-20)}${slShell(360,158,.55,"#d9cbe0",30)}</g>
  ${place("sl_shell",330,146,.34,{noShadow:true})}
  ${QT("sl3",40,186)}
  <g ${N}><path d="M60 284 Q56 262 76 258 H140 Q162 262 158 284 Z" fill="${G("#8a80a0")}" ${O}/></g>
  ${F.slclam?place("sl_pearl",110,250,.36,{noShadow:true}):""}
  ${act("slclam","A giant clam shell",`<g>${F.slclam?`<g ${N}><path d="M66 262 Q110 196 154 262" fill="${G("#efd8e8")}" ${O}/><path d="M76 258 Q110 210 144 258" fill="none" stroke="#c9a6b0" stroke-width="2"/></g>`:`<g><path d="M66 262 Q110 214 154 262 Z" fill="${G("#efd8e8")}" ${O}/>${[80,94,110,126,140].map(x=>`<path d="M110 262 L${x} ${x===110?222:232}" stroke="#c9a6b0" stroke-width="1.8"/>`).join("")}<circle cx="110" cy="250" r="3" fill="#ffffff" opacity=".9"/></g>`}<path d="M64 262 Q110 282 156 262" fill="${G("#e6c8da")}" ${O}/><rect x="62" y="210" width="96" height="76" fill="transparent"/></g>`)}
  ${place("sl_wander",236,240,.36)}
  <g ${N}><path d="M206 280 Q204 250 226 244 Q254 238 268 256 Q276 270 270 282 Z" fill="${G("#7a7090")}" ${O}/>${slMoss(214,246,46,"#6fae4a")}</g>
  ${QT("sl4",176,292)}
  ${door("gate","Back to the Mossy Gate",wSign(352,290,"MOSSY GATE","right"))}`},
 marsh:{name:"Glowmoss Marsh",pos:[2,1],bg:[SLCOL.marsh[0],SLFLOOR.marsh[1]],exits:{left:"gate",up:"bridge"},doors:{gate:"left",bridge:"up"},draw:F=>`
  ${slUp("marsh")}${slDown("marsh")}${slBack("marsh")}
  ${slThreads([40,180,300],60,"#c9fff2")}
  ${slMushroom(40,206,.9,"#c9a6ff")}${slMushroom(186,206,.7)}${slMushroom(380,210,.8,"#ffd76a")}
  ${door("bridge","Go up to the Thread Bridges",wSign(244,178,"BRIDGES","up"))}
  <g ${N}><path d="M-10 226 Q100 214 200 222 Q300 214 410 226 V300 Q200 310 -10 300 Z" fill="${LG("#3fa8a0","#1f6a68")}" ${O}/><g fill="none" stroke="#c9fff2" stroke-width="2" opacity=".45"><path d="M40 244 q10 -5 20 0 t20 0"/><path d="M280 270 q10 -5 20 0 t20 0"/><path d="M120 288 q10 -5 20 0 t20 0"/></g>${[[210,268,1],[70,268,.8],[330,244,.7]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 m-28 0 a28 10 0 1 0 56 0 a28 10 0 1 0 -56 0 M0 0 L22 -6" fill="${G("#4fae45")}" ${O}/></g>`).join("")}</g>
  ${place("sl_lily",210,256,.34,{noShadow:true})}
  <g ${N}>${[[100,120],[86,96],[130,100],[150,132],[70,140],[116,76]].map(([x,y],i)=>`<g class="slmote" style="animation-delay:-${i*.7}s">${slGlow(x,y,8,"#d8ff7a",.9)}<circle cx="${x}" cy="${y}" r="2.4" fill="#eaff9a"/></g>`).join("")}</g>
  ${place("sl_glow",112,110,.34,{noShadow:true})}
  ${QT("sl5",362,140)}
  ${F.slmushcap?place("sl_mush",310,198,.38):""}
  ${act("slmushcap","A giant glowing mushroom",`<g><path d="M300 222 Q296 196 302 176 H318 Q324 196 320 222 Z" fill="${G("#e8e0d0")}" ${O2}/><g transform="translate(0 ${F.slmushcap?-46:0})">${slGlow(310,170,50,"#7fe0d0",.5)}<path d="M256 178 Q258 120 310 118 Q362 120 364 178 Q310 186 256 178 Z" fill="${G("#7fe0d0")}" ${O}/>${[[284,150,7],[316,134,5],[340,158,6],[300,168,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e8fff8"/>`).join("")}</g><rect x="252" y="${F.slmushcap?70:114}" width="116" height="${F.slmushcap?70:110}" fill="transparent"/></g>`)}
  ${QT("sl6",150,212)}
  ${door("gate","Back to the Mossy Gate",wSign(46,290,"MOSSY GATE","left"))}`},
 loom:{name:"Weaver's Loom",pos:[0,0],bg:[SLCOL.loom[0],SLFLOOR.loom[1]],exits:{right:"citadel",down:"shells"},doors:{citadel:"right",shells:"down"},draw:F=>`
  ${slUp("loom")}${slDown("loom")}${slBack("loom")}
  ${slLantern(200,46,.7)}
  <g ${N}><rect x="26" y="40" width="12" height="170" rx="3" fill="${G("#a8713f")}" ${O}/><rect x="222" y="40" width="12" height="170" rx="3" fill="${G("#a8713f")}" ${O}/><rect x="18" y="34" width="224" height="14" rx="5" fill="${G("#c98a4f")}" ${O}/><rect x="18" y="150" width="224" height="12" rx="5" fill="${G("#c98a4f")}" ${O}/>
   ${Array.from({length:18},(_,i)=>`<path d="M${44+i*10.4} 48 V150" stroke="${SLTHREAD[i%SLTHREAD.length]}" stroke-width="3" opacity=".9"/>`).join("")}
   ${[66,84,102,120,138].map((y,j)=>`<path d="M40 ${y} ${Array.from({length:9},(_,i)=>`Q${49+i*21} ${y+(i%2?-4:4)} ${59+i*21} ${y}`).join(" ")}" fill="none" stroke="#fff6d8" stroke-width="3" opacity=".75"/>`).join("")}
   <path d="M20 196 H240" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/></g>
  ${door("citadel","Go to the Bell Citadel",wSign(354,150,"CITADEL","right"))}
  <g ${N}><rect x="34" y="236" width="94" height="12" rx="5" fill="${G("#a8713f")}" ${O}/><path d="M42 248 V284 M120 248 V284" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><g transform="translate(114 228)">${slSpool(0,0,.24,"#4fb3ff")}</g></g>
  ${place("sl_tailor",70,214,.36,{noShadow:true})}
  <g ${N}><g transform="translate(286 262)"><g class="${spDone("silk")?"bob":""}"><ellipse cy="0" rx="32" ry="15" fill="${G("#e0484f")}" ${O}/><path d="M-28 -4 Q0 6 28 -4 M0 -15 V13 M-17 -11 Q-4 0 -19 11 M17 -11 Q4 0 19 11" fill="none" stroke="#a8323a" stroke-width="1.6" opacity=".7"/><path d="M-6 -15 Q0 -23 6 -15" fill="${G("#5f9a3f")}" ${O2}/></g>${slTxt(0,30,"NEEDLES",undefined,10)}</g></g>
  ${SQ("silk",286,234,.4)}
  ${F.slspool?place("sl_spool",354,238,.36):""}
  ${act("slspool","A giant spool of thread",`<g>${slSpool(F.slspool?396:354,236,.9,"#e0484f")}<rect x="${F.slspool?372:326}" y="200" width="${F.slspool?40:56}" height="74" fill="transparent"/></g>`)}
  ${QT("sl7",24,232)}
  ${door("shells","Back down to the Shell Caves",`<g><rect x="150" y="268" width="100" height="32" rx="10" fill="transparent"/>${wSign(200,302,"SHELL CAVES","down")}</g>`)}`},
 citadel:{name:"Bell Citadel",pos:[1,0],bg:[SLCOL.citadel[0],SLFLOOR.citadel[1]],exits:{left:"loom",right:"bridge",down:"gate"},doors:{loom:"left",bridge:"right",gate:"down"},draw:F=>`
  ${slUp("citadel")}${slDown("citadel")}${slBack("citadel")}
  <g ${N}><rect x="40" y="40" width="320" height="172" fill="${LG("#8a90b8","#5a6088")}" ${O}/>${[60,120,250,310].map(x=>`<path d="M${x} 120 V80 Q${x+15} 62 ${x+30} 80 V120 Z" fill="${LG("#ffe9a8","#c9a6ff")}" ${O2}/>`).join("")}${[60,120,250,310].map(x=>slGlow(x+15,100,18,"#ffd76a",.4)).join("")}<path d="M150 40 V0 Q200 -30 250 0 V40 Z" fill="${G("#7a80a8")}" ${O}/>${slPillar(150,40,14,172)}${slPillar(236,40,14,172)}</g>
  ${scBanner(130,6,140,"BELL CITADEL","#3a4a8a",12)}
  <g ${N}><path d="M164 60 H236" stroke="#5b4a3a" stroke-width="5" stroke-linecap="round"/></g>
  ${F.slbell?place("sl_bell",200,150,.36,{noShadow:true}):""}
  ${act("slbell",F.slbell?"The big bell, swung up":"The big bell",`<g><g transform="${F.slbell?"rotate(-58 200 64)":""}"><path d="M200 60 V78" stroke="#5b4a3a" stroke-width="3"/>${slBell(200,118,1.25)}</g><rect x="160" y="70" width="80" height="100" fill="transparent"/></g>`)}
  <g ${N}><rect x="56" y="148" width="74" height="10" rx="4" fill="${G("#9aa0c8")}" ${O2}/>${[62,76,90,104,118].map(x=>`<path d="M${x} 158 V178" stroke="#9aa0c8" stroke-width="3"/>`).join("")}<rect x="52" y="176" width="82" height="8" rx="3" fill="${G("#9aa0c8")}" ${O2}/></g>
  ${place("sl_choir",92,132,.32,{noShadow:true})}
  ${HELP("silk",298,248,.62)}
  ${QT("sl8",126,290)}
  ${door("loom","Go to the Weaver's Loom",wSign(46,262,"LOOM","left"))}
  ${door("bridge","Go to the Thread Bridges",wSign(362,190,"BRIDGES","right"))}
  ${door("gate","Back down to the Mossy Gate",`<g><rect x="150" y="268" width="100" height="32" rx="10" fill="transparent"/>${wSign(200,302,"MOSSY GATE","down")}</g>`)}`},
 bridge:{name:"Thread Bridges",pos:[2,0],bg:[SLCOL.bridge[0],SLFLOOR.bridge[1]],exits:{left:"citadel",down:"marsh"},doors:{citadel:"left",marsh:"down"},draw:F=>`
  ${slUp("bridge")}${slDown("bridge")}${slBack("bridge")}
  <g ${N}>${slGlow(320,50,40,"#e8e4ff",.5)}<circle cx="320" cy="50" r="18" fill="#f4f0ff" opacity=".9"/><path d="M210 214 V60 L230 20 L250 60 V214 Z" fill="#2a2e58"/><path d="M180 214 V110 L196 84 L212 110 V214 Z" fill="#323866"/>${[[226,90],[226,130],[196,140]].map(([x,y])=>`<rect x="${x-3}" y="${y}" width="6" height="10" rx="3" fill="#ffd76a" opacity=".8"/>`).join("")}</g>
  ${slThreads([30,90,150,270,380],70)}
  <g ${N}><path d="M-10 150 Q200 196 410 140" fill="none" stroke="#e8e4ff" stroke-width="3" opacity=".8"/><path d="M-10 170 Q200 220 410 160" fill="none" stroke="#e8e4ff" stroke-width="3" opacity=".8"/>${Array.from({length:14},(_,i)=>{ const x=10+i*29, t=x/400, y1=150+Math.sin(t*Math.PI)*42-10*t, y2=y1+20; return `<path d="M${x} ${y1} V${y2}" stroke="#c9c4ee" stroke-width="2"/>`; }).join("")}<path d="M-10 166 Q200 214 410 156 L410 168 Q200 228 -10 178 Z" fill="${G("#a88a6a")}" ${O2}/></g>
  ${slLantern(104,62,.8)}
  ${place("sl_moth",140,96,.34,{noShadow:true})}
  ${QT("sl9",200,178)}
  ${F.slcloak?place("sl_cloak",320,244,.38):""}
  ${act("slcloak","A red silk cloak hanging on a thread",`<g><path d="M270 196 H376" stroke="#e8e4ff" stroke-width="2.4"/>${F.slcloak?`<g ${N}><path d="M360 198 Q352 240 364 286 H384 Q380 240 380 198 Z" fill="${G("#c8414b")}" ${O}/></g>`:`<g><path d="M282 198 Q270 246 278 290 Q320 300 364 290 Q372 246 360 198 Q322 208 282 198 Z" fill="${G("#c8414b")}" ${O}/>${[296,314,332,348].map(x=>`<path d="M${x} 204 Q${x+3} 248 ${x} 290" stroke="#ffffff" stroke-width="1.6" opacity=".3" fill="none"/>`).join("")}<circle cx="321" cy="214" r="5" fill="${G("#f2c14e")}" ${O2}/></g>`}<rect x="270" y="192" width="110" height="104" fill="transparent"/></g>`)}
  ${QT("sl10",40,212)}
  ${door("citadel","Go to the Bell Citadel",wSign(46,284,"CITADEL","left"))}
  ${door("marsh","Back down to the Glowmoss Marsh",`<g><rect x="150" y="268" width="100" height="32" rx="10" fill="transparent"/>${wSign(200,302,"MARSH","down")}</g>`)}`}},
 msg:{slvines:"Rustle rustle! You push the hanging vines aside.",sllantern:"Whoosh! The lantern lights up the dark corner.",slclam:"Creeeak! The giant clam shell opens up.",slmushcap:"Boing! You lift the big glowing mushroom cap.",slspool:"Rolla rolla! The giant spool rolls out of the way.",slbell:"DING DONG! The big bell swings up high.",slcloak:"Swish! You slide the silk cloak along its thread."}}
