{id:"hospital",n:20,name:"Get Well Hospital",start:"lobby",
 idea:"A bright, friendly hospital with a lobby full of get-well balloons, a waiting room, a check-up room, a pharmacy, a surgery room and a kids' ward. Some ducks here feel sick, so you help them feel better before they join your Duck Log. The Surgeon Duck lost all its bandages, and every duck you find brings one back. Eight medicines also got mixed up around the hospital. Bring them all back and the Pill Duck pops out at the Pharmacy!",
 helper:{name:"Surgeon Duck",token:"bandage",plural:"bandages",icon:"bandage",art:toySurgeon,reward:"It snaps on its scrub cap, thanks every duck for being so brave and hands out shiny brave stickers!"},
 special:{id:"pillduck",name:"Pill Duck",tier:"Special",area:"pharmacy",hint:"Bring back all the medicine",item:"medicine",items:"medicines",
  tokens:{hm1:"lobby",hm2:"lobby",hm3:"waiting",hm4:"exam",hm5:"exam",hm6:"pharmacy",hm7:"surgery",hm8:"ward"},
  icons:{hm1:s=>pillBottleIcon(s),hm2:s=>syrupIcon(s),hm3:s=>capsuleIcon(s),hm4:s=>creamIcon(s),hm5:s=>medCupIcon(s),hm6:s=>gummyIcon(s),hm7:s=>dropsIcon(s),hm8:s=>dropperIcon(s)},
  icon:s=>pillBottleIcon(s),art:pillDuckArt,
  task:"Find 8 medicines around Get Well Hospital and bring back the Pill Duck.",
  say:"Hey, it's me, Mitchell! Eight medicines got mixed up all over Get Well Hospital. Find all 8 and the Pill Duck pops out at the Pharmacy! Remember, only grown-ups and doctors give out real medicine.",
  done:"All 8 medicines! Something is wiggling on the Pharmacy counter. Go look!"},
 hide:{hs_balloon:"hsballoons",hs_read:"hsmag",hs_doc:"hscurtain",hs_pharm:"hsshutter",hs_scrubs:"hscabinet",hs_nurse:"hsbedcurtain"},
 ducks:[
  {id:"hs_plain",name:"Yellow Duck",tier:"Easy",area:"lobby",c:YEL,hint:"Waiting for a check-up"},
  {id:"hs_balloon",name:"Get Well Balloon Duck",tier:"Sneaky",area:"lobby",c:{body:"#ffd6e6",wing:"#ffb3c7",beak:"#ff8a3d"},acc:"hsballoon",hint:"Behind the get-well balloons"},
  {id:"hs_sniff",name:"Sniffles Duck",tier:"Sneaky",area:"lobby",c:{body:"#ffe08a",wing:"#f5c84f",beak:"#ff8a3d"},acc:"hstissue",sick:{look:"sniff",rem:"tissues",ail:"the sniffles",say:"Achoo!"},hint:"Achoo! Help it feel better"},
  {id:"hs_read",name:"Magazine Duck",tier:"Tricky",area:"waiting",c:{body:"#c9e6ff",wing:"#9fcbf2",beak:"#ff8a3d"},acc:"hsread",hint:"Reading behind a giant magazine"},
  {id:"hs_hic",name:"Hiccup Duck",tier:"Sneaky",area:"waiting",c:{body:"#c9a6ff",wing:"#a583ee",beak:"#ff8a3d"},acc:"hscup",sick:{look:"hic",rem:"water",ail:"the hiccups",say:"Hic! Hic!"},hint:"Hic! Help it feel better"},
  {id:"hs_doc",name:"Doctor Duck",tier:"Rare",area:"exam",c:{body:"#ffffff",wing:"#dfe6ef",beak:"#ff8a3d"},acc:"hscoat hsstetho hsmirror",hint:"Behind the check-up curtain"},
  {id:"hs_fever",name:"Fever Duck",tier:"Tricky",area:"exam",c:{body:"#ffb36b",wing:"#ff8a3d",beak:"#ffd23f"},acc:"hsice",sick:{look:"fever",rem:"ice",ail:"a fever",say:"Phew, so hot!"},hint:"Feeling hot. Help it cool down"},
  {id:"hs_pharm",name:"Pharmacist Duck",tier:"Rare",area:"pharmacy",c:{body:"#9fe0b0",wing:"#6fcf8a",beak:"#ff8a3d"},acc:"hspharm",hint:"Behind the pick-up window"},
  {id:"hs_tummy",name:"Tummy Ache Duck",tier:"Tricky",area:"pharmacy",c:{body:"#ffe680",wing:"#f5c518",beak:"#ff8a3d"},acc:"hssoup",sick:{look:"tummy",rem:"soup",ail:"a tummy ache",say:"Oooh, my tummy!"},hint:"Its tummy hurts. Help it feel better"},
  {id:"hs_scrubs",name:"Scrubs Duck",tier:"Rare",area:"surgery",c:{body:"#ffcb2f",wing:"#f0a500",beak:"#ff8a3d"},acc:"hsscrub hsclip",hint:"Inside the supply cabinet"},
  {id:"hs_ouch",name:"Bumped Wing Duck",tier:"Tricky",area:"surgery",c:{body:"#7fc4ff",wing:"#4fa6ee",beak:"#ff8a3d"},acc:"hssling",sick:{look:"ouch",rem:"sling",ail:"a bumped wing",say:"Ouch, ouch!"},hint:"Bumped its wing. Help it feel better"},
  {id:"hs_nurse",name:"Nurse Duck",tier:"Tricky",area:"ward",c:{body:"#ffc2dc",wing:"#ff9dc6",beak:"#ff8a3d"},acc:"hsnurse",hint:"Behind the bed curtain"},
  {id:"hs_chilly",name:"Chilly Duck",tier:"Sneaky",area:"ward",c:{body:"#ffd9b8",wing:"#ffb98a",beak:"#ff8a3d"},acc:"hsblanket",sick:{look:"chilly",rem:"blanket",ail:"the chills",say:"Brrr!"},hint:"Brrr! Help it warm up"},
  {id:"hs_surgeon",name:"Surgeon Duck",tier:"Legendary",area:"surgery",helper:true,art:()=>toySurgeon(true),hint:"Find every duck here to get all the bandages, then tap the Surgeon Duck"}],
 areas:{
 lobby:{name:"Lobby",pos:[1,1],bg:["#e3f6f1","#d2e8e2"],exits:{left:"waiting",right:"exam",up:"surgery"},doors:{waiting:"left",exam:"right",surgery:"up"},draw:F=>`
  ${hsUp("lobby")}${hsDown("lobby")}
  ${hsRoom("#f2fbf8","#e3f6f1","#ffffff","#e3f2ee")}
  ${scBanner(98,12,204,"GET WELL HOSPITAL","#4fc3b0",14)}${hsPlus(48,54)}${hsPlus(352,54)}
  ${door("surgery","Go up to the Surgery Room",`<g><rect x="162" y="96" width="76" height="100" rx="6" fill="${G("#c9d3e0")}" ${O}/><rect x="167" y="101" width="32" height="95" rx="3" fill="${G("#4fc3b0")}" ${O2}/><rect x="201" y="101" width="32" height="95" rx="3" fill="${G("#4fc3b0")}" ${O2}/><circle cx="183" cy="124" r="9" fill="${G("#bfe8ff")}" ${O2}/><circle cx="217" cy="124" r="9" fill="${G("#bfe8ff")}" ${O2}/><rect x="190" y="150" width="6" height="16" rx="3" fill="#ffffff"/><rect x="204" y="150" width="6" height="16" rx="3" fill="#ffffff"/>${tagAt(200,184,"Surgery ↑")}</g>`)}
  ${door("waiting","Go to the Waiting Room",wSign(42,192,"WAITING","left"))}
  <g ${N}><rect x="252" y="150" width="104" height="50" rx="6" fill="${G("#ffffff")}" ${O}/><rect x="248" y="144" width="112" height="10" rx="4" fill="${G("#4fc3b0")}" ${O2}/>${tagAt(304,182,"FRONT DESK","#2f8f80")}
   <g transform="translate(336 128)"><rect x="-14" y="-12" width="28" height="20" rx="3" fill="${G("#5b6b80")}" ${O2}/><rect x="-11" y="-9" width="22" height="13" rx="2" fill="#bfe8ff"/>${hsHeart(0,-3,.4)}<path d="M0 8 V14 M-6 15 H6" stroke="#5b6b80" stroke-width="3" stroke-linecap="round"/></g>
   <g transform="translate(276 144)"><path d="M-7 0 Q-7 -9 0 -9 Q7 -9 7 0 Z" fill="${G("#ffcb2f")}" ${O2}/><circle cy="-10" r="1.8" fill="#ffcb2f"/></g></g>
  ${QT("hm2",304,134)}
  ${F.hsballoons?place("hs_balloon",268,134,.34,{noShadow:true}):""}
  ${act("hsballoons","A bunch of get-well balloons",`<g transform="translate(${F.hsballoons?-36:0} ${F.hsballoons?-12:0})"><rect x="240" y="56" width="58" height="96" fill="transparent"/>${[[254,92,"#ff6fa6",-6],[282,86,"#ffcb2f",6],[268,70,"#8fd3ff",0],[262,112,"#7fd04e",-3],[286,110,"#c9a6ff",4]].map(([x,y,c,r])=>`<path d="M${x} ${y+14} Q${x+(268-x)*.5} ${y+40} 268 148" stroke="${INK}" stroke-opacity=".45" stroke-width="1.2" fill="none"/><g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="12" ry="14" fill="${G(c)}" ${O2}/><path d="M0 14 l-3 4 h6 Z" fill="${c}"/><path d="M-4 -7 Q-6 -2 -5 2" stroke="#ffffff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/></g>`).join("")}<g transform="translate(268 70)">${hsHeart(0,0,.6,"#ffffff")}</g></g>`)}
  ${hsChair(84,268,"#4fb3ff")}${hsChair(136,268,"#ff8fb1")}
  ${place("hs_plain",84,236,.36)}
  ${place("hs_sniff",136,236,.36)}
  ${QT("hm1",110,290)}
  <g ${N}><g transform="translate(220 262)"><path d="M-12 0 H12 L9 22 H-9 Z" fill="${G("#ff9a3d")}" ${O2}/>${bushBall(0,-12,13,"#5fbf45")}${bushBall(-10,-4,8,"#4fae45")}${bushBall(10,-4,8,"#4fae45")}</g></g>
  ${door("exam","Go to the Check-Up Room",wSign(358,280,"CHECK-UP","right"))}`},
 waiting:{name:"Waiting Room",pos:[0,1],bg:["#fff1dc","#eadcc4"],exits:{right:"lobby",up:"pharmacy"},doors:{lobby:"right",pharmacy:"up"},draw:F=>`
  ${hsUp("waiting")}${hsDown("waiting")}
  ${hsRoom("#fff8ec","#fff1dc","#fffaf2","#f3e6d2","#ff9a3d")}
  ${hsWindow(28,36)}${scClock(160,52,.8)}
  ${door("pharmacy","Go up to the Pharmacy",wSign(116,188,"PHARMACY","up"))}
  <g ${N}><rect x="246" y="150" width="112" height="48" rx="4" fill="${G("#a8713f")}" ${O}/><rect x="252" y="76" width="100" height="74" rx="6" fill="#bfe8ff" fill-opacity=".85" ${O}/><path d="M256 136 Q300 128 348 138 V146 H256 Z" fill="#e8d6a0"/>${[[276,104,"#ff9a3d",1],[318,116,"#ffcb2f",-1],[300,96,"#ff6fa6",1]].map(([x,y,c,f])=>`<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse rx="9" ry="6" fill="${G(c)}" ${O2}/><path d="M-8 0 L-15 -5 V5 Z" fill="${G(c)}" ${O2}/><circle cx="4" cy="-1.4" r="1.4" fill="#1a1a1a"/></g>`).join("")}<path d="M262 140 q2 -14 -2 -24 M342 142 q3 -12 0 -20" stroke="#4fae45" stroke-width="3" fill="none" stroke-linecap="round"/>${[[290,124],[296,112],[330,98]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2" fill="#ffffff" opacity=".8"/>`).join("")}</g>
  ${hsChair(150,268,"#ffcb2f")}${hsChair(202,268,"#ff9a3d")}${hsChair(254,268,"#ffcb2f")}
  ${place("hs_hic",150,236,.36)}
  ${F.hsmag?place("hs_read",254,236,.36):""}
  ${act("hsmag","A giant open magazine",F.hsmag?`<g ${N}><g transform="translate(202 248)"><path d="M-22 -4 Q-11 -8 0 -4 Q11 -8 22 -4 V2 Q11 -2 0 2 Q-11 -2 -22 2 Z" fill="${G("#ff9a3d")}" ${O2}/></g></g>`:`<g><g transform="translate(254 226)"><path d="M-30 -30 Q-15 -36 0 -28 Q15 -36 30 -30 V20 Q15 14 0 22 Q-15 14 -30 20 Z" fill="${G("#ff9a3d")}" ${O}/><path d="M0 -28 V22" stroke="${INK}" stroke-opacity=".3" stroke-width="1.6"/>${hsTxt(-15,-14,"DUCK","#ffffff",9)}<circle cx="-15" cy="2" r="8" fill="#ffffff" opacity=".85"/>${hsHeart(-15,2,.5,"#ffcb2f")}<path d="M6 -18 H24 M6 -10 H24 M6 -2 H22 M6 6 H24" stroke="#ffffff" stroke-width="2" opacity=".8"/></g></g>`)}
  <g ${N}><rect x="30" y="246" width="74" height="40" rx="6" fill="${G("#ff6f91")}" ${O}/><rect x="30" y="246" width="74" height="10" rx="4" fill="${G("#ff8fb1")}" ${O2}/>${[[44,240,"#ffcb2f"],[60,238,"#4fb3ff"],[86,240,"#7fd04e"]].map(([x,y,c])=>`<rect x="${x-7}" y="${y-7}" width="14" height="14" rx="2" fill="${G(c)}" ${O2}/>`).join("")}${tagAt(67,276,"TOYS")}</g>
  ${QT("hm3",76,224)}
  ${door("lobby","Back to the Lobby",wSign(360,284,"LOBBY","right"))}`},
 exam:{name:"Check-Up Room",pos:[2,1],bg:["#e6f0ff","#d6e0f0"],exits:{left:"lobby",up:"ward"},doors:{lobby:"left",ward:"up"},draw:F=>`
  ${hsUp("exam")}${hsDown("exam")}
  ${hsRoom("#f2f6ff","#e6f0ff","#ffffff","#e4ebf7","#4fb3ff")}
  <g ${N}><rect x="170" y="30" width="60" height="112" rx="4" fill="${G("#ffffff")}" ${O}/>${[["Q",54,22],["U A",80,15],["C K",100,11],["Q U A",116,8],["C K S",130,6]].map(([t,y,f])=>`<text x="200" y="${y}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="${f}" fill="#2f4a8a">${t}</text>`).join("")}</g>
  ${door("ward","Go up to the Kids' Ward",wSign(80,124,"WARD","up"))}
  <g ${N}><rect x="34" y="148" width="92" height="50" rx="4" fill="${G("#c9d3e0")}" ${O}/><path d="M80 152 V194" stroke="${INK}" stroke-opacity=".25" stroke-width="1.6"/><circle cx="74" cy="174" r="2.4" fill="#5b6b80"/><circle cx="86" cy="174" r="2.4" fill="#5b6b80"/>
   <g transform="translate(100 134)"><rect x="-10" y="-8" width="20" height="22" rx="5" fill="#e6f7ff" fill-opacity=".85" ${O2}/><rect x="-11" y="-13" width="22" height="6" rx="2" fill="${G("#ff6fa6")}" ${O2}/>${[[-4,0,"#ffcb2f"],[4,2,"#7fd04e"],[-2,8,"#4fb3ff"],[5,9,"#ff8fb1"]].map(([x,y,c])=>`<path d="M${x} ${y-3} L${x+1} ${y-1} L${x+3} ${y} L${x+1} ${y+1} L${x} ${y+3} L${x-1} ${y+1} L${x-3} ${y} L${x-1} ${y-1} Z" fill="${c}"/>`).join("")}</g></g>
  ${QT("hm4",56,138)}
  <g ${N}><g transform="translate(200 250)"><path d="M-46 -12 V28 M46 -12 V28" stroke="#8a94a8" stroke-width="5" stroke-linecap="round"/><rect x="-64" y="-24" width="128" height="16" rx="6" fill="${G("#4fb3ff")}" ${O}/><rect x="-50" y="-27" width="100" height="6" rx="2" fill="#ffffff" stroke="${INK}" stroke-opacity=".2"/><rect x="-60" y="-8" width="120" height="8" rx="3" fill="${G("#c9d3e0")}" ${O2}/></g></g>
  ${place("hs_fever",200,210,.38)}
  ${QT("hm5",236,292)}
  ${F.hscurtain?place("hs_doc",320,182,.4):""}
  ${act("hscurtain","A check-up curtain",`<g><path d="M276 58 H384" stroke="#8a94a8" stroke-width="4" stroke-linecap="round"/>${F.hscurtain?`<g ${N}><path d="M364 60 Q356 128 362 198 H388 Q384 128 386 60 Z" fill="${G("#7fd0c4")}" ${O}/><path d="M372 64 V194 M380 64 V194" stroke="#ffffff" stroke-width="1.6" opacity=".6"/></g>`:`<g><path d="M280 60 Q286 128 278 198 H386 Q380 128 386 60 Z" fill="${G("#7fd0c4")}" ${O}/>${[298,316,334,352,370].map(x=>`<path d="M${x} 64 Q${x+3} 128 ${x} 194" stroke="#ffffff" stroke-width="1.8" opacity=".6" fill="none"/>`).join("")}${hsHeart(332,126,.8,"#ffffff")}</g>`}</g>`)}
  ${door("lobby","Back to the Lobby",wSign(42,280,"LOBBY","left"))}`},
 pharmacy:{name:"Pharmacy",pos:[0,0],bg:["#eaf7e1","#dcecd0"],exits:{right:"surgery",down:"waiting"},doors:{surgery:"right",waiting:"down"},draw:F=>`
  ${hsUp("pharmacy")}${hsDown("pharmacy")}
  ${hsRoom("#f4fbef","#eaf7e1","#ffffff","#e3f0da","#7fd04e")}
  ${scBanner(70,10,180,"PHARMACY","#3fb86a",14)}
  <g ${N}><rect x="36" y="46" width="248" height="118" rx="4" fill="${G("#fff6e8")}" ${O}/></g>
  ${hsShelf(46,90,228)}${hsShelf(46,138,228)}
  <g ${N}><rect x="30" y="160" width="260" height="40" rx="5" fill="${G("#3fb86a")}" ${O}/><rect x="26" y="154" width="268" height="10" rx="4" fill="${G("#ffffff")}" ${O2}/>${hsPlus(160,180,.7,"#3fb86a")}</g>
  <g ${N}><g transform="translate(96 150)"><g class="${spDone("hospital")?"bob":""}"><rect x="-16" y="-34" width="32" height="34" rx="6" fill="${G("#ff9f43")}" ${O}/><rect x="-18" y="-44" width="36" height="12" rx="3" fill="${G("#ffffff")}" ${O2}/><rect x="-12" y="-26" width="24" height="16" rx="2" fill="#ffffff"/><text y="-14.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="7.4" fill="#e0483a">MIX-UP</text></g></g></g>
  ${SQ("hospital",206,136,.4)}
  ${F.hsshutter?place("hs_pharm",340,146,.38,{noShadow:true}):""}
  ${act("hsshutter","The pick-up window",`<g><rect x="296" y="66" width="88" height="104" rx="6" fill="${G("#c9d3e0")}" ${O}/><rect x="304" y="74" width="72" height="86" rx="3" fill="${F.hsshutter?LG("#d6f1ff","#fff6e8"):"#ffffff"}"/>${F.hsshutter?`<rect x="302" y="70" width="76" height="14" rx="4" fill="${G("#7fd04e")}" ${O2}/>`:`<g>${[0,1,2,3,4,5,6].map(i=>`<rect x="304" y="${74+i*12.3}" width="72" height="12" fill="${G(i%2?"#9fe07a":"#7fd04e")}" stroke="${INK}" stroke-opacity=".2"/>`).join("")}<rect x="332" y="150" width="16" height="6" rx="3" fill="#5b6b80"/></g>`}<rect x="292" y="166" width="96" height="10" rx="4" fill="${G("#ffffff")}" ${O2}/>${tagAt(340,192,"PICK-UP","#2f7a3a")}</g>`)}
  <g ${N}><rect x="52" y="244" width="116" height="14" rx="6" fill="${G("#a8713f")}" ${O}/><path d="M62 258 V280 M158 258 V280" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/></g>
  ${place("hs_tummy",110,226,.36)}
  ${QT("hm6",340,284)}
  ${door("surgery","Go to the Surgery Room",wSign(358,250,"SURGERY","right"))}
  ${door("waiting","Back down to the Waiting Room",`<g><rect x="208" y="252" width="104" height="44" rx="10" fill="transparent"/>${wSign(260,296,"WAITING","down")}</g>`)}`},
 surgery:{name:"Surgery Room",pos:[1,0],bg:["#dff4f4","#cfe6e6"],exits:{left:"pharmacy",right:"ward",down:"lobby"},doors:{pharmacy:"left",ward:"right",lobby:"down"},draw:F=>`
  ${hsUp("surgery")}${hsDown("surgery")}
  ${hsRoom("#eefafa","#dff4f4","#ffffff","#dceeee","#4fc3b0")}
  ${hsLamp(210,40)}
  ${hsMonitor(322,104,.9)}
  ${F.hscabinet?place("hs_scrubs",56,174,.38,{noShadow:true}):""}
  ${act("hscabinet","The supply cabinet",`<g><rect x="20" y="78" width="72" height="120" rx="5" fill="${G("#c9d3e0")}" ${O}/><rect x="26" y="84" width="60" height="108" rx="3" fill="#f4fbfb"/>${[118,152].map(y=>`<path d="M26 ${y} H86" stroke="#a8b4c4" stroke-width="3"/>`).join("")}<g ${N}><g transform="translate(40 110)">${bandageIcon(.7)}</g><rect x="58" y="98" width="20" height="16" rx="3" fill="${G("#ffffff")}" ${O2}/><g transform="translate(70 146)"><circle r="7" fill="${G("#ffffff")}" ${O2}/><circle r="2.6" fill="#e6ddd0"/></g></g>${F.hscabinet?`<g ${N}><path d="M26 84 L8 92 V188 L26 192 Z" fill="${G("#bfe8ff")}" fill-opacity=".8" ${O2}/><path d="M86 84 L104 92 V188 L86 192 Z" fill="${G("#bfe8ff")}" fill-opacity=".8" ${O2}/></g>`:`<g><rect x="26" y="84" width="30" height="108" fill="#bfe8ff" fill-opacity=".55" ${O2}/><rect x="56" y="84" width="30" height="108" fill="#bfe8ff" fill-opacity=".55" ${O2}/><path d="M32 92 L44 104 M62 92 L74 104" stroke="#ffffff" stroke-width="3" opacity=".8" stroke-linecap="round"/><rect x="50" y="132" width="4" height="12" rx="2" fill="#5b6b80"/><rect x="58" y="132" width="4" height="12" rx="2" fill="#5b6b80"/></g>`}</g>`)}
  <g ${N}><g transform="translate(210 236)"><rect x="-8" y="-4" width="16" height="34" fill="${G("#8a94a8")}" ${O2}/><ellipse cy="30" rx="30" ry="5" fill="${G("#8a94a8")}" ${O2}/><rect x="-66" y="-22" width="132" height="18" rx="8" fill="${G("#4fc3b0")}" ${O}/><rect x="-62" y="-30" width="34" height="12" rx="6" fill="${G("#ffffff")}" ${O2}/></g>
   <g transform="translate(232 190)"><circle cx="-12" cy="-26" r="7" fill="${G("#c98a4f")}" ${O2}/><circle cx="12" cy="-26" r="7" fill="${G("#c98a4f")}" ${O2}/><ellipse cy="4" rx="18" ry="16" fill="${G("#c98a4f")}" ${O}/><circle cy="-16" r="14" fill="${G("#c98a4f")}" ${O}/><ellipse cy="-11" rx="7" ry="5" fill="#f3dcb4"/><circle cx="-5" cy="-19" r="2" fill="#1a1a1a"/><circle cx="5" cy="-19" r="2" fill="#1a1a1a"/><path d="M-3 -9 Q0 -6 3 -9" stroke="#1a1a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="-17" cy="2" rx="6" ry="9" fill="${G("#c98a4f")}" ${O2} transform="rotate(20 -17 2)"/><rect x="-23" y="-2" width="11" height="6" rx="2" fill="#ffffff" transform="rotate(20 -17 2)"/>${hsHeart(0,6,.6,"#ff8fb1")}</g>
   <g transform="translate(126 184)"><rect x="-22" y="-6" width="44" height="6" rx="2" fill="${G("#c9d3e0")}" ${O2}/><path d="M0 0 V52 M-14 54 H14" stroke="#8a94a8" stroke-width="3.4" stroke-linecap="round"/><g transform="translate(-10 -10)"><circle r="6" fill="${G("#ffffff")}" ${O2}/><circle r="2.4" fill="#e6ddd0"/></g><path d="M2 -8 Q8 -16 14 -8 Q12 -4 8 -6" fill="none" stroke="#5b6b80" stroke-width="2"/></g></g>
  <g ${N}><g transform="translate(98 272)"><ellipse rx="18" ry="5" fill="${G("#4fb3ff")}" ${O2}/><path d="M0 4 V20 M-10 22 H10" stroke="#8a94a8" stroke-width="3.4" stroke-linecap="round"/></g></g>
  ${place("hs_ouch",98,254,.36)}
  ${QT("hm7",160,292)}
  ${HELP("hospital",298,252,.62)}
  ${door("pharmacy","Go to the Pharmacy",wSign(52,250,"PHARMACY","left"))}
  ${door("ward","Go to the Kids' Ward",wSign(366,262,"WARD","right"))}
  ${door("lobby","Back down to the Lobby",`<g><rect x="164" y="268" width="72" height="32" rx="10" fill="transparent"/>${wSign(212,300,"LOBBY","down")}</g>`)}`},
 ward:{name:"Kids' Ward",pos:[2,0],bg:["#ffe8f1","#f2dce6"],exits:{left:"surgery",down:"exam"},doors:{surgery:"left",exam:"down"},draw:F=>`
  ${hsUp("ward")}${hsDown("ward")}
  ${hsRoom("#fff6fa","#ffe8f1","#ffffff","#f6e4ec","#ff8fb1")}
  ${hsWindow(160,34,80,60)}
  <g ${N}><path d="M30 26 Q120 44 200 26 Q290 44 380 26" fill="none" stroke="${INK}" stroke-opacity=".35" stroke-width="1.4"/>${[[56,38,"#ffcb2f",-8],[96,44,"#8fd3ff",6],[136,40,"#7fd04e",-4],[264,40,"#c9a6ff",5],[304,44,"#ff9a3d",-6],[344,38,"#4fc3b0",7]].map(([x,y,c,r])=>hsCard(x,y,c,r)).join("")}</g>
  ${door("surgery","Go to the Surgery Room",wSign(48,150,"SURGERY","left"))}
  ${hsBed(96,250,"#8fd3ff",false)}
  ${place("hs_chilly",108,214,.38)}
  ${hsBed(302,250,"#ffcb2f",true)}
  ${F.hsbedcurtain?place("hs_nurse",304,214,.38):""}
  ${act("hsbedcurtain","A curtain around a bed",`<g><path d="M236 70 H386" stroke="#8a94a8" stroke-width="4" stroke-linecap="round"/>${F.hsbedcurtain?`<g ${N}><path d="M238 72 Q232 140 240 226 H258 Q252 140 258 72 Z" fill="${G("#ffb3d1")}" ${O}/><path d="M366 72 Q360 140 368 226 H388 Q382 140 386 72 Z" fill="${G("#ffb3d1")}" ${O}/></g>`:`<g><path d="M240 72 Q246 150 238 230 H386 Q380 150 386 72 Z" fill="${G("#ffb3d1")}" ${O}/>${[258,278,298,318,338,358].map(x=>`<path d="M${x} 76 Q${x+3} 150 ${x} 226" stroke="#ffffff" stroke-width="1.8" opacity=".6" fill="none"/>`).join("")}${[[280,120],[332,160],[300,196]].map(([x,y])=>hsHeart(x,y,.7,"#ffffff")).join("")}</g>`}</g>`)}
  ${QT("hm8",372,290)}
  ${door("exam","Back down to the Check-Up Room",`<g><rect x="156" y="252" width="96" height="44" rx="10" fill="transparent"/>${wSign(204,296,"CHECK-UP","down")}</g>`)}`}},
 msg:{hsballoons:"Bloop! You push the balloons aside.",hsmag:"Flip! You lower the giant magazine.",hscurtain:"Swish! You pull the check-up curtain open.",hsshutter:"Rattle rattle! The pick-up window rolls up.",hscabinet:"Creak! The supply cabinet doors swing open.",hsbedcurtain:"Swoosh! You peek around the bed curtain."}}
