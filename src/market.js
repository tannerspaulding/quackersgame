{id:"market",n:12,name:"Farmers Market",start:"gate",
 idea:"A sunny farmers market with a booth for everything: fruit, veggies, fresh bread, honey and jam, and FernFolklore's witchy booth of dried flowers. No one sells meat here. The Bunny who grows the carrots dropped them all over the market, and every duck you find gives one back. Six fruits also rolled out of the big fruit basket. Find them all and the Fruit Duck pops out!",
 helper:{name:"Bunny",token:"carrot",plural:"carrots",icon:"carrot",art:toyBunny,reward:"It fills its basket with carrots, shares one with every duck and does a big happy hop!"},
 special:{id:"fruitduck",name:"Fruit Duck",tier:"Special",area:"fruit",hint:"Fill the fruit basket",item:"fruit",items:"fruits",
  tokens:{fr1:"gate",fr2:"fruit",fr3:"veggie",fr4:"fern",fr5:"bakery",fr6:"honey"},
  icons:{fr1:s=>strawberryIcon(s),fr2:s=>bananaIcon(s),fr3:s=>orangeIcon(s),fr4:s=>grapesIcon(s),fr5:s=>blueberryIcon(s),fr6:s=>pearIcon(s)},
  icon:s=>basketIcon(s),art:fruitDuckArt,
  task:"Find 6 fruits around Farmers Market and bring back the Fruit Duck.",
  say:"Hey, it's me, Mitchell! Six fruits rolled out of the big fruit basket at the Fruit Stand. Find all 6 around the market and the Fruit Duck pops out!",
  done:"All 6 fruits! The big basket at the Fruit Stand is wiggling. Go look!"},
 hide:{fm_sun:"sunflowers",fm_apple:"apples",fm_melon:"melon",fm_corn:"corn",fm_lettuce:"lettuce",fm_bread:"bread",fm_pie:"pie",fm_honey:"honeypot",fm_bumble:"hive",fm_fern:"bundles",fm_potion:"cauldron"},
 ducks:[
  {id:"fm_plain",name:"Yellow Duck",tier:"Easy",area:"gate",c:YEL,hint:"Sitting on the hay bale"},
  {id:"fm_sun",name:"Sunflower Duck",tier:"Sneaky",area:"gate",c:{body:"#ffe066",wing:"#f5c518",beak:"#ff8a3d"},acc:"sunflower",hint:"Tall and yellow, just like me"},
  {id:"fm_apple",name:"Apple Duck",tier:"Sneaky",area:"fruit",c:{body:"#ff6b6b",wing:"#e03a3a",beak:"#ff8a3d"},acc:"applestem",hint:"An apple a day"},
  {id:"fm_melon",name:"Watermelon Duck",tier:"Tricky",area:"fruit",c:{body:"#7fd06a",wing:"#4fae3f",beak:"#ff8a3d"},acc:"melonstripes melon",hint:"Big, round and juicy"},
  {id:"fm_corn",name:"Corn Duck",tier:"Tricky",area:"veggie",c:{body:"#ffe680",wing:"#f5c518",beak:"#ff8a3d"},acc:"husk kernels",hint:"All ears"},
  {id:"fm_lettuce",name:"Lettuce Duck",tier:"Sneaky",area:"veggie",c:{body:"#c6f0a0",wing:"#9be07a",beak:"#ff8a3d"},acc:"lettuce",hint:"Lettuce say hello"},
  {id:"fm_bread",name:"Bread Duck",tier:"Sneaky",area:"bakery",c:{body:"#f3d29a",wing:"#e0b06a",beak:"#ff8a3d"},acc:"chef baguette",hint:"Fresh from the oven"},
  {id:"fm_pie",name:"Cherry Pie Duck",tier:"Rare",area:"bakery",c:{body:"#ffd6e6",wing:"#ffb3c7",beak:"#ff8a3d"},acc:"pie",hint:"Save me a slice"},
  {id:"fm_honey",name:"Honey Duck",tier:"Tricky",area:"honey",c:{body:"#ffc94a",wing:"#f0a500",beak:"#ff8a3d"},acc:"honey",hint:"Sweet and sticky"},
  {id:"fm_bumble",name:"Bumble Duck",tier:"Rare",area:"honey",c:{body:"#ffd23f",wing:"#f0a500",beak:"#ff8a3d"},acc:"beewings beestripes antenna",hint:"Buzz buzz"},
  {id:"fm_fern",name:"Fern Duck",tier:"Tricky",area:"fern",c:{body:"#a8e48a",wing:"#6fc25a",beak:"#ff8a3d"},acc:"fern",hint:"Behind the dried flowers"},
  {id:"fm_potion",name:"Potion Duck",tier:"Rare",area:"fern",c:{body:"#cdb8ff",wing:"#a68ae6",beak:"#ff8a3d"},acc:"witchhat",hint:"Bubble, bubble"},
  {id:"fm_bunny",name:"Bunny",tier:"Legendary",area:"gate",helper:true,art:()=>toyBunny(true),hint:"Find every duck here to get all the carrots, then tap the Bunny"}],
 areas:{
 gate:{name:"Market Gate",pos:[1,1],bg:["#8fd3ff","#5fae45"],exits:{left:"fruit",right:"veggie",up:"fern"},doors:{fruit:"left",veggie:"right",fern:"up"},draw:F=>`
  ${mUp("gate")}${mDown("gate")}
  ${mSky()}${sun(338,46)}${cloud(40,58,.7)}${cloud(226,40,.55)}
  <g ${N}>${[[70,"#ff8fb1","#fff6d8"],[150,"#8fd3ff","#ffffff"],[250,"#ffd23f","#ffffff"],[330,"#9be07a","#fff6d8"]].map(([x,a,b])=>`<g transform="translate(${x} 206)"><path d="M-26 0 V-22 H26 V0" fill="#fff6d8" stroke="${INK}" stroke-opacity=".2"/><path d="M-30 -22 L0 -40 L30 -22 Z" fill="${a}" ${O2}/><path d="M-15 -31 L0 -40 L-8 -22 Z M8 -22 L0 -40 L15 -31 Z" fill="${b}" opacity=".8"/></g>`).join("")}</g>
  ${mGround()}${mPath()}
  ${door("fern","Walk through the gate to FernFolklore",`<g><rect x="112" y="84" width="16" height="150" rx="4" fill="${G("#a0703f")}" ${O}/><rect x="272" y="84" width="16" height="150" rx="4" fill="${G("#a0703f")}" ${O}/><path d="M100 96 Q200 40 300 96 V112 Q200 60 100 112 Z" fill="${G("#c9925c")}" ${O}/><rect x="112" y="60" width="176" height="32" rx="8" fill="${G("#fff6d8")}" ${O}/><text x="200" y="82" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="15" letter-spacing=".6" fill="#5a3a22">FARMERS MARKET</text>${[[118,104],[282,104]].map(([x,y])=>`<g transform="translate(${x} ${y})">${[0,60,120,180,240,300].map(a=>`<ellipse rx="3" ry="5.4" transform="rotate(${a}) translate(0 -6)" fill="#ff8fb1"/>`).join("")}<circle r="3.6" fill="#ffe066"/></g>`).join("")}${tagAt(200,150,"FernFolklore ↑")}</g>`)}
  ${bunting(128,272,112,10,["#ff6b6b","#ffd23f","#8fd3ff","#9be07a","#c9a6ff"])}
  ${door("fruit","Go to the Fruit Stand",signpost(28,206,"FRUIT","left"))}
  ${door("veggie","Go to the Veggie Patch",signpost(372,206,"VEGGIES","right"))}
  <g ${N}><rect x="22" y="236" width="92" height="36" rx="8" fill="${G("#f0cf6a")}" ${O}/>${[34,50,66,82,98].map(x=>`<path d="M${x} 240 q-3 14 2 28" stroke="#c9a23a" stroke-width="1.6" fill="none" opacity=".7"/>`).join("")}<path d="M22 254 H114" stroke="#b5762e" stroke-width="2.4" opacity=".6"/></g>
  ${place("fm_plain",68,214,.42)}
  ${QT("fr1",132,282)}
  ${F.sunflowers?place("fm_sun",160,238,.36,{noShadow:true}):""}
  ${act("sunflowers","Buckets of sunflowers",`<g><rect x="132" y="186" width="56" height="86" fill="transparent"/>${[[146,F.sunflowers?-22:0],[160,0],[174,F.sunflowers?22:0]].map(([x,rot],i)=>`<g transform="translate(${x} 270)"><g transform="rotate(${rot})"><path d="M0 -14 V-${62+i%2*10}" stroke="#4f8a3a" stroke-width="3"/><path d="M0 -38 Q-10 -44 -12 -36 Q-6 -34 0 -38 Z" fill="${G("#5fbf45")}" ${O2}/>${F.sunflowers&&i===1?"":`<g transform="translate(0 -${66+i%2*10})">${[0,40,80,120,160,200,240,280,320].map(a=>`<ellipse rx="3.6" ry="8" transform="rotate(${a}) translate(0 -9)" fill="${G("#ffd23f")}" ${O2}/>`).join("")}<circle r="7.6" fill="${G("#7a4a1e")}" ${O2}/></g>`}</g><path d="M-10 -16 H10 L8 0 H-8 Z" fill="${G("#8fa6b8")}" ${O2}/></g>`).join("")}</g>`)}
  <g ${N}>${crate(340,272,62,30)}${carrotBunch(322,240,.9)}${carrotBunch(344,238,.9)}${carrotBunch(364,242,.8)}</g>
  ${HELP("market",262,250,.62)}`},
 fruit:{name:"Fruit Stand",pos:[0,1],bg:["#8fd3ff","#5fae45"],exits:{right:"gate",up:"bakery"},doors:{gate:"right",bakery:"up"},draw:F=>`
  ${mUp("fruit")}${mDown("fruit")}
  ${mSky()}${cloud(24,44,.6)}${cloud(300,62,.5)}${mGround()}
  ${door("bakery","Go up to the Bakery Booth",signpost(46,190,"BAKERY","up"))}
  ${door("gate","Back to the Market Gate",signpost(372,206,"GATE","right"))}
  ${booth(206,196,236,"#ff6b6b","#ffffff","#fff0f0","FRUIT")}
  <g ${N}>${[[132,150],[156,158],[284,152]].map(([x,y])=>`<g transform="translate(${x} ${y-74})"><path d="M0 0 V8" stroke="#8a6238"/>${[-6,0,6].map((dx,i)=>`<g transform="translate(${dx} ${14+i%2*2}) rotate(${dx*3})">${bananaIcon(.8)}</g>`).join("")}</g>`).join("")}
  ${[[240,186],[252,186],[264,186],[246,176],[258,176],[252,166]].map(([x,y])=>`<g transform="translate(${x} ${y})">${orangeIcon(.62)}</g>`).join("")}
  ${[[300,188],[312,190]].map(([x,y])=>`<g transform="translate(${x} ${y})">${pearIcon(.62)}</g>`).join("")}<g transform="translate(286 188)">${grapesIcon(.6)}</g></g>
  ${F.apples?place("fm_apple",130,170,.36,{noShadow:true}):""}
  ${act("apples","Crate of apples",F.apples?`<g>${crate(130,196,58,22)}${appleAt(106,200,5.4)}${appleAt(98,212,5.4,"#ff6b4d")}${appleAt(160,206,5.4)}</g>`:`<g><rect x="96" y="150" width="70" height="48" fill="transparent"/>${crate(130,196,58,22)}${[[112,172],[124,170],[136,170],[148,172],[118,162],[130,160],[142,162],[124,152],[136,152]].map(([x,y],i)=>appleAt(x,y,6.2,i%3?"#ff4d4d":"#ff6b4d")).join("")}</g>`)}
  ${F.melon?place("fm_melon",196,172,.36,{noShadow:true}):""}
  ${act("melon","Giant watermelon",F.melon?`<g ${N}><path d="M168 196 A26 18 0 0 1 192 178 L196 196 Z" fill="${G("#3f9d3a")}" ${O2}/><path d="M172 196 A22 14 0 0 1 192 182 L194 196 Z" fill="${G("#ff5a6e")}"/><path d="M224 196 A26 18 0 0 0 200 178 L196 196 Z" fill="${G("#3f9d3a")}" ${O2}/><path d="M220 196 A22 14 0 0 0 200 182 L198 196 Z" fill="${G("#ff5a6e")}"/></g>`:`<g><ellipse cx="196" cy="178" rx="30" ry="21" fill="${G("#4fae3f")}" ${O}/>${[-18,-6,6,18].map(dx=>`<path d="M${196+dx} 158 Q${196+dx*1.3} 178 ${196+dx} 198" stroke="#2f7a2a" stroke-width="3.4" fill="none" opacity=".7"/>`).join("")}<ellipse cx="184" cy="168" rx="8" ry="4" fill="#fff" opacity=".35" transform="rotate(-24 184 168)"/></g>`)}
  ${QT("fr2",64,284)}
  <g ${N}><g transform="translate(300 268)"><path d="M-40 -16 Q-40 -60 0 -60 Q40 -60 40 -16" fill="none" stroke="#a0703f" stroke-width="5"/><path d="M-40 -16 Q-40 -60 0 -60 Q40 -60 40 -16" fill="none" stroke="${INK}" stroke-opacity=".2" stroke-width="6.6"/></g></g>
  ${SQ("market",300,240,.42)}
  <g ${N}><g transform="translate(300 268)"><path d="M-46 -18 H46 L38 16 H-38 Z" fill="${G("#c9925c")}" ${O}/>${[-8,0,8].map(y=>`<path d="M-44 ${y} H44" stroke="#a0703f" stroke-width="1.6" opacity=".7"/>`).join("")}${[-34,-22,-10,2,14,26].map(x=>`<path d="M${x} -18 V16" stroke="#a0703f" stroke-width="1.2" opacity=".5"/>`).join("")}${spDone("market")?`<g transform="translate(-24 -22)">${strawberryIcon(.8)}</g><g transform="translate(-8 -24)">${orangeIcon(.8)}</g><g transform="translate(8 -24)">${grapesIcon(.7)}</g><g transform="translate(24 -22)">${pearIcon(.8)}</g>`:""}<rect x="-34" y="-2" width="68" height="14" rx="3" fill="#fff6d8" ${O2}/><text y="8.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9" fill="#a8324a">FRUIT BASKET</text></g></g>`},
 veggie:{name:"Veggie Patch",pos:[2,1],bg:["#8fd3ff","#5fae45"],exits:{left:"gate",up:"honey"},doors:{gate:"left",honey:"up"},draw:F=>`
  ${mUp("veggie")}${mDown("veggie")}
  ${mSky()}${sun(54,46)}${cloud(260,50,.6)}${mGround()}
  ${door("gate","Back to the Market Gate",signpost(28,206,"GATE","left"))}
  ${door("honey","Go up to Honey and Jam",signpost(356,190,"HONEY","up"))}
  ${booth(196,196,236,"#4fae3f","#ffffff","#eefbe4","VEGGIES")}
  <g ${N}>${[[236,188,"#ff4d4d"],[248,188,"#ff6b4d"],[260,188,"#ff4d4d"],[242,178,"#ff6b4d"],[254,178,"#ff4d4d"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><circle r="6.2" fill="${G(c)}" ${O2}/><path d="M-3 -6 L0 -4 L3 -6 L0 -8 Z" fill="#3f9d3a"/></g>`).join("")}
  ${carrotBunch(282,180,.9)}${carrotBunch(298,182,.9)}${pumpkinAt(72,276,1)}${pumpkinAt(102,284,.8)}${pumpkinAt(336,282,.9)}</g>
  ${F.corn?place("fm_corn",130,172,.36,{noShadow:true}):""}
  ${act("corn","Pile of corn",F.corn?`<g ${N}>${cornAt(104,186,-70,.8)}${cornAt(160,188,72,.8)}</g>`:`<g><rect x="98" y="146" width="66" height="50" fill="transparent"/>${cornAt(112,180,-62)}${cornAt(150,180,62)}${cornAt(122,172,-30)}${cornAt(140,172,30)}${cornAt(131,166,0)}</g>`)}
  ${F.lettuce?place("fm_lettuce",196,174,.34,{noShadow:true}):""}
  ${act("lettuce","Heads of lettuce",F.lettuce?`<g ${N}>${lettuceAt(172,188,.8)}${lettuceAt(220,188,.8)}</g>`:`<g><rect x="168" y="152" width="56" height="44" fill="transparent"/>${lettuceAt(182,186)}${lettuceAt(210,186)}${lettuceAt(196,170,1.1)}</g>`)}
  ${QT("fr3",280,286)}`},
 fern:{name:"FernFolklore",pos:[1,0],bg:["#b9a6e8","#6f9a52"],exits:{down:"gate",left:"bakery",right:"honey"},doors:{gate:"down",bakery:"left",honey:"right"},draw:F=>`
  ${mUp("fern")}${mDown("fern")}
  ${mSky("#c9b8f2","#f2ecff")}<g ${N}>${[[40,40],[120,28],[300,34],[364,60],[200,20]].map(([x,y],i)=>spark(x,y,.5+i%2*.2,"#fff6c9")).join("")}<path d="M352 34 A16 16 0 1 0 366 56 A12 12 0 1 1 352 34 Z" fill="${G("#fff3c4")}" ${O2}/></g>
  ${mGround(206,"#8cbf6a","#5f8f45")}
  ${door("bakery","Go to the Bakery Booth",signpost(28,206,"BAKERY","left"))}
  ${door("honey","Go to Honey and Jam",signpost(372,206,"HONEY","right"))}
  ${booth(200,196,250,"#6a4fb8","#a8c99a","#f3ecff","FernFolklore","#fff6e8","#4a3a7a")}
  <g ${N}><path d="M86 110 H192" stroke="#8a6238" stroke-width="1.6"/></g>
  <g ${N}>${crystal(250,192,"#c9a6ff")}${crystal(266,192,"#9fe7ff",.8)}${crystal(280,192,"#ffb3d1",.9)}${candle(304,194,"#c9a6ff",18)}${candle(318,194,"#fff6d8",12)}${candle(152,194,"#a8c99a",14)}</g>
  ${QT("fr4",294,170)}
  ${F.bundles?place("fm_fern",136,132,.36,{noShadow:true}):""}
  ${act("bundles","Dried flower bundles",`<g><rect x="88" y="104" width="104" height="44" fill="transparent"/>${[[96,"#ffb3d1","#fff6d8"],[112,"#c9a6ff","#ffe066"],[128,"#ffd2a8","#c9a6ff"],[144,"#a8c99a","#ffb3d1"],[160,"#fff6d8","#c9a6ff"],[176,"#ffb3d1","#ffe066"]].map(([x,a,b],i)=>(F.bundles&&i>0&&i<4)?"":flowerBundle(x,112,a,b,.95)).join("")}</g>`)}
  ${F.cauldron?place("fm_potion",206,154,.36,{noShadow:true}):""}
  ${act("cauldron","Little bubbling pot",`<g><rect x="176" y="146" width="60" height="52" fill="transparent"/>${F.cauldron?`<g transform="translate(234 196) rotate(20)"><ellipse rx="20" ry="4" fill="${G("#4a4a5a")}" ${O2}/><circle cy="-4" r="3" fill="#6a6a7a"/></g>`:""}<g transform="translate(206 196)"><path d="M-24 -26 Q-30 0 -14 4 H14 Q30 0 24 -26 Z" fill="${G("#4a4a5a")}" ${O}/><ellipse cy="-26" rx="26" ry="6" fill="${G("#5a5a6a")}" ${O2}/><ellipse cy="-26" rx="21" ry="4" fill="${G("#9be07a")}"/>${F.cauldron?`${spark(-10,-40,.5,"#c9a6ff")}${spark(12,-46,.45,"#ffe066")}`:`<ellipse cy="-29" rx="20" ry="4" fill="${G("#4a4a5a")}" ${O2}/><circle cy="-33" r="3" fill="#6a6a7a" ${O2}/>${[[-8,-36],[6,-40],[-2,-46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#c9f2b0" opacity=".85"/>`).join("")}`}<path d="M-14 4 L-18 10 M14 4 L18 10" stroke="#3a3a4a" stroke-width="3" stroke-linecap="round"/></g></g>`)}
  ${door("gate","Back down to the Market Gate",`<g><rect x="168" y="250" width="64" height="40" rx="10" fill="transparent"/>${signpost(200,292,"GATE","down")}</g>`)}`},
 bakery:{name:"Bakery Booth",pos:[0,0],bg:["#ffd9b8","#c9a06b"],exits:{right:"fern",down:"fruit"},doors:{fern:"right",fruit:"down"},draw:F=>`
  ${mUp("bakery")}${mDown("bakery")}
  ${mSky("#ffd9b8","#fff3e2")}${cloud(40,50,.6)}${cloud(300,36,.5)}
  ${mGround(206,"#9fd17a","#6fae55")}
  ${door("fern","Go to FernFolklore",signpost(366,206,"FERN","right"))}
  ${booth(196,196,236,"#ffb36b","#fff6e8","#fff6e8","BAKERY")}
  <g ${N}>${loaf(160,192,.9)}${cupcake(254,194,"#ffb3d1")}${cupcake(272,194,"#fff6d8")}${cupcake(290,194,"#c9a6ff")}${[[236,182],[300,170]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="6" fill="${G("#d99a52")}" ${O2}/>${[[-2,-2],[2,1],[-1,3]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.1" fill="#5a3a22"/>`).join("")}</g>`).join("")}</g>
  ${QT("fr5",308,184)}
  ${F.bread?place("fm_bread",112,170,.34,{noShadow:true}):""}
  ${act("bread","Basket of bread",`<g><rect x="80" y="150" width="66" height="48" fill="transparent"/>${F.bread?"":`${loaf(102,180,.9)}${loaf(124,178,.9)}<g transform="translate(112 176) rotate(-14)"><rect x="-28" y="-5" width="56" height="10" rx="5" fill="${G("#e0a25a")}" ${O2}/></g>`}<path d="M82 182 H142 L136 198 H88 Z" fill="${G("#c9925c")}" ${O}/><path d="M86 188 H138" stroke="#a0703f" stroke-width="1.4"/></g>`)}
  ${F.pie?place("fm_pie",206,162,.34,{noShadow:true}):""}
  ${act("pie","Cherry pie on a stand",`<g><rect x="172" y="140" width="68" height="58" fill="transparent"/><path d="M206 196 V184 M194 196 H218" stroke="#c9a26b" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="206" cy="184" rx="28" ry="5" fill="${G("#fff6e8")}" ${O2}/>${F.pie?`<path d="M182 182 Q184 176 196 175 L206 182 Z" fill="${G("#e8a25c")}" ${O2}/><path d="M230 182 Q228 176 216 175 L206 182 Z" fill="${G("#e8a25c")}" ${O2}/>`:`<path d="M182 182 Q182 162 206 162 Q230 162 230 182 Z" fill="${G("#e8a25c")}" ${O2}/><path d="M190 176 L200 166 M200 180 L214 164 M212 180 L222 170 M188 172 H224" stroke="#c97a3a" stroke-width="2" stroke-linecap="round"/>${[[196,168],[214,170],[206,164]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${G("#e0283f")}"/>`).join("")}`}</g>`)}
  ${door("fruit","Back down to the Fruit Stand",`<g><rect x="164" y="250" width="72" height="40" rx="10" fill="transparent"/>${signpost(200,292,"FRUIT","down")}</g>`)}`},
 honey:{name:"Honey & Jam",pos:[2,0],bg:["#ffe9a8","#8fbf5a"],exits:{left:"fern",down:"veggie"},doors:{fern:"left",veggie:"down"},draw:F=>`
  ${mUp("honey")}${mDown("honey")}
  ${mSky("#ffe9a8","#fff8e0")}${sun(350,44)}${cloud(60,46,.55)}
  ${mGround(206,"#9fd17a","#6fae55")}
  ${door("fern","Go to FernFolklore",signpost(34,206,"FERN","left"))}
  ${booth(186,196,220,"#ffd23f","#a0703f","#fff8e0","HONEY &amp; JAM","#fff6d8","#7a4a1e")}
  <g ${N}>${jar(130,196,"#f5a623","#a0703f",1,"HONEY")}${jar(150,196,"#ffb83a","#a0703f",.9)}${jar(228,196,"#d8344f","#ffffff",1,"JAM")}${jar(248,196,"#9b6fd6","#ffffff",.9,"JAM")}${jar(266,196,"#ff6b6b","#ffffff",.8)}${bee(96,96,.9,-10)}${bee(292,120,.8,12)}${bee(352,170,.9,-6)}</g>
  ${QT("fr6",238,168)}
  ${F.honeypot?place("fm_honey",188,164,.34,{noShadow:true}):""}
  ${act("honeypot","Big honey pot",`<g><rect x="162" y="140" width="52" height="58" fill="transparent"/><g transform="translate(188 196)"><path d="M-20 0 Q-26 -24 -14 -30 H14 Q26 -24 20 0 Z" fill="${G("#f5a623")}" ${O}/><path d="M-14 -30 Q-12 -22 -9 -26 Q-6 -18 -3 -26 Q2 -22 6 -27 Q10 -20 14 -30 Z" fill="#ffd45c" opacity=".9"/><rect x="-12" y="-18" width="24" height="10" rx="2" fill="#fff6d8"/><text y="-10.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="6.4" fill="#7a4a1e">HONEY</text>${F.honeypot?`<g transform="translate(28 -6) rotate(30)"><ellipse rx="16" ry="4" fill="${G("#c08a52")}" ${O2}/></g>`:`<ellipse cy="-31" rx="16" ry="4" fill="${G("#c08a52")}" ${O2}/><circle cy="-36" r="3.4" fill="${G("#c08a52")}" ${O2}/>`}</g></g>`)}
  ${F.hive?place("fm_bumble",326,228,.38,{noShadow:true}):""}
  ${act("hive","Wooden beehive box",`<g><rect x="296" y="196" width="64" height="88" fill="transparent"/><g transform="translate(328 282)"><rect x="-24" y="-20" width="48" height="20" fill="${G("#e8c48a")}" ${O}/><rect x="-24" y="-40" width="48" height="20" fill="${G("#f0cf9a")}" ${O}/><rect x="-6" y="-8" width="12" height="4" rx="2" fill="#5a3a22"/>${F.hive?`<g transform="translate(34 -40) rotate(24)"><rect x="-26" y="-6" width="52" height="8" rx="2" fill="${G("#c9925c")}" ${O2}/></g>`:`<rect x="-24" y="-60" width="48" height="20" fill="${G("#e8c48a")}" ${O}/><path d="M-28 -60 H28 L24 -68 H-24 Z" fill="${G("#c9925c")}" ${O2}/>`}</g></g>`)}
  ${door("veggie","Back down to the Veggie Patch",`<g><rect x="164" y="250" width="72" height="40" rx="10" fill="transparent"/>${signpost(200,292,"VEGGIES","down")}</g>`)}`}},
 msg:{sunflowers:"Swish! You part the tall sunflowers.",apples:"Bonk bonk! Apples roll off the pile.",melon:"Crack! The giant watermelon splits open.",corn:"Rustle! You pull the corn apart.",lettuce:"Crunch! You peel back the lettuce leaves.",bread:"Mmm! You lift the warm loaves out of the basket.",pie:"Slice! You cut the cherry pie.",honeypot:"Pop! The sticky honey lid comes off.",hive:"Bzzz! You lift the top of the hive. The bees just say hi.",bundles:"Swish! You push the dried flowers aside. They smell like a meadow.",cauldron:"Bloop bloop! You lift the lid on the little pot."}}
