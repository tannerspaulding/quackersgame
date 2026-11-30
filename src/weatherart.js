/* ---------- Extreme Weather Station: things ducks wear, the Meteorologist Duck helper and its weather balloons ---------- */
Object.assign(ACC,{
  rainhat:()=>`<path d="M-15 -7 Q-3 2 11 -5 L13 1 Q-3 9 -17 0 Z" fill="${G("#ffd23f")}" ${O2}/><g transform="translate(11 -30) rotate(-10)"><path d="M-13 -1 Q-13 -18 0 -18 Q13 -18 13 -1 Z" fill="${G("#ffd23f")}" ${O2}/><path d="M-24 4 Q-20 -3 -13 -2 H15 Q21 -2 23 2 Q0 -4 -24 4 Z" fill="${G("#f5b800")}" ${O2}/></g><g fill="#6fc3ff">${[[-30,-30],[-22,-44],[36,-38]].map(([x,y])=>`<path d="M${x} ${y} q4 6 0 9 q-4 -3 0 -9 Z"/>`).join("")}</g>`,
  stormcloud:()=>`<g transform="translate(10 -40)">${[[-12,2,8],[-3,-4,10],[9,-3,9],[17,3,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#6b7488")}" ${O2}/>`).join("")}<rect x="-14" y="2" width="33" height="8" rx="4" fill="#6b7488"/><path d="M-9 0 q3 -3 6 0 M6 0 q3 -3 6 0" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".7"/></g>`,
  bolt:()=>`<path d="M-3 -6 L-13 8 H-6 L-10 21 L4 4 H-3 L3 -6 Z" fill="${G("#ffe066")}" ${O2}/>`,
  lavadrip:()=>`<path d="M-2 -29 Q12 -37 27 -27 Q28 -23 25 -23 Q25 -15 22 -23 Q18 -22 16 -23 Q16 -13 13 -23 Q8 -23 5 -24 Q4 -18 2 -24 Q-3 -25 -2 -29 Z" fill="#ffd23f" opacity=".95"/><g fill="#ffd23f" opacity=".9">${[[-16,2,3.4],[-6,14,2.6],[8,10,3],[-20,12,2.2]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>${spark(-30,-26,.5,"#ffb03a")}${spark(34,-38,.4,"#ffd23f")}`,
  volcanohat:()=>`<g transform="translate(12 -31) rotate(-6)"><circle cx="3" cy="-29" r="5" fill="#f1ece6" opacity=".9"/><circle cx="-3" cy="-36" r="6.4" fill="#f1ece6" opacity=".8"/><circle cx="6" cy="-43" r="4.4" fill="#f1ece6" opacity=".65"/><path d="M-15 0 L-6 -22 H6 L15 0 Z" fill="${G("#7a5546")}" ${O2}/><path d="M-6 -22 H6 L8 -15 Q5 -10 3 -16 Q1 -8 -2 -16 Q-5 -11 -8 -15 Z" fill="${G("#ff7a2e")}" ${O2}/></g>`,
  swirl:()=>`<g fill="none" stroke-linecap="round"><path d="M-30 14 Q-4 26 24 12" stroke="#ffffff" stroke-width="3.4" opacity=".9"/><path d="M-26 2 Q-4 12 20 0" stroke="#7d8aa0" stroke-width="2.6" opacity=".8"/><path d="M-6 -34 Q14 -42 30 -30" stroke="#ffffff" stroke-width="2.8" opacity=".9"/></g><path d="M12 -52 m0 4 a4 4 0 1 1 4 -4 a7 7 0 1 1 -7 -7" fill="none" stroke="#7d8aa0" stroke-width="2" stroke-linecap="round"/>`,
  windscarf:()=>`<path d="M22 -6 Q8 0 -4 -6 L-6 1 Q8 8 24 1 Z" fill="${G("#ff5c5c")}" ${O2}/><path d="M-2 -5 Q-18 -14 -40 -6 L-38 2 Q-18 -4 -4 3 Z" fill="${G("#ff5c5c")}" ${O2}/><path d="M-30 -7 l-2 7 M-22 -9 l-2 7" stroke="#fff" stroke-width="2" opacity=".8"/><path d="M6 -31 q-10 -8 -20 -3 M10 -33 q-8 -11 -19 -9 M-40 -22 h-12 M-44 14 h-10" stroke="${INK}" stroke-opacity=".45" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  surf:()=>`<path d="M-42 26 Q-2 16 40 24 Q46 27 40 30 Q-2 36 -42 30 Q-46 28 -42 26 Z" fill="${G("#ff8fb1")}" ${O2}/><path d="M-30 27.6 H30" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".85"/><g fill="#ffffff" opacity=".9">${[[-36,16,3],[-44,8,2.2],[40,14,2.6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`,
  floatie:()=>`<path d="M-25 9 Q-2 25 23 9" stroke="${INK}" stroke-opacity=".3" stroke-width="12" stroke-linecap="round" fill="none"/><path d="M-25 9 Q-2 25 23 9" stroke="#ff5c5c" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M-25 9 Q-2 25 23 9" stroke="#ffffff" stroke-width="10" stroke-dasharray="7 10" stroke-dashoffset="-6" fill="none"/><g transform="translate(12 -30) rotate(-8)"><path d="M-12 0 Q-12 -13 0 -13 Q12 -13 12 0 Z" fill="${G("#ffffff")}" ${O2}/><path d="M-12 0 H22 Q20 4 12 3 H-12 Z" fill="${G("#ff5c5c")}" ${O2}/></g>`,
  hardhat:()=>`<g transform="translate(12 -29) rotate(-8)"><path d="M-15 0 Q-15 -17 0 -17 Q15 -17 15 0 Z" fill="${G("#ffcb2f")}" ${O2}/><rect x="-3" y="-19" width="6" height="18" rx="2" fill="${G("#ffdf6a")}" ${O2}/><rect x="-18" y="-2" width="40" height="5" rx="2.5" fill="${G("#f0a500")}" ${O2}/></g>`,
  shake:()=>`<g fill="none" stroke="${INK}" stroke-opacity=".5" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M-36 -8 l-4 5 l4 5 l-4 5 l4 5"/><path d="M-44 -2 l-3 4 l3 4 l-3 4"/><path d="M42 -30 l4 5 l-4 5 l4 5 l-4 5"/><path d="M50 -24 l3 4 l-3 4 l3 4"/></g>`,
  gemshine:()=>`${spark(-26,-30,.55,"#ffffff")}${spark(36,-36,.45,"#e9d9ff")}<path d="M-14 0 l5 -4 l5 4 l-5 9 Z" fill="#ffffff" opacity=".55"/><path d="M0 8 l4 -3 l4 3 l-4 7 Z" fill="#9fe7ff" opacity=".7"/>`
});
Object.assign(BACK,{
  crystals:()=>`<g>${[[-22,-8,-34,"#c9a6ff",1],[-10,-12,-12,"#9fe7ff",1.2],[-30,2,-58,"#ffb3d1",.8],[2,-12,8,"#b48cff",.9]].map(([x,y,r,c,s])=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M-6 0 L-6 -16 L0 -25 L6 -16 L6 0 Z" fill="${G(c)}" ${O2}/>`).join("")}</g>`
});
/* The wind blew the Meteorologist Duck's weather balloons all over. Every duck you find brings one back. */
function wballoonIcon(s=1){ return `<g transform="scale(${s})"><path d="M0 4 V11" stroke="${INK}" stroke-opacity=".5" stroke-width="1.4"/><ellipse cy="-4" rx="9" ry="9.6" fill="${G("#ff5c5c")}" ${O2}/><path d="M-8.6 -6 Q0 -2 8.6 -6 L8.9 -2 Q0 2 -8.9 -2 Z" fill="#ffffff" opacity=".92"/><ellipse cx="-3.4" cy="-9" rx="2.4" ry="1.4" fill="#fff" opacity=".7" transform="rotate(-30 -3.4 -9)"/><path d="M-1.8 5 H1.8 L0 3 Z" fill="#e03a3a"/><rect x="-3.2" y="10" width="6.4" height="5" rx="1" fill="${G("#fff6d8")}" ${O2}/></g>`; }
/* The helper: a duck in a weather-reporter jacket and headset, holding a pointer. */
function toyMeteo(done){
  return `${toyDuck(YEL,"specs")}
  <path d="M-24 0 Q-4 -9 18 -3 Q26 6 20 15 Q0 25 -22 19 Q-30 10 -24 0 Z" fill="${G("#2f5aa8")}" ${O2}/>
  <path d="M10 -5 L20 -3 L15 9 Z" fill="${G("#ffffff")}" ${O2}/><path d="M15 -3 L18 1 L15.6 11 L12.6 2 Z" fill="${G("#ff5c5c")}" ${O2}/>
  <path d="M-14 4 Q-4 -3 6 3 Q3 14 -6 13 Q-15 11 -14 4 Z" fill="${G("#3d6cc0")}" ${O2}/>
  <circle cx="-10" cy="-1" r="3.4" fill="${G("#ffe066")}" ${O2}/><path d="M-10 -6.4 v1.6 M-10 2.8 v1.6 M-15.4 -1 h1.6 M-6.2 -1 h1.6" stroke="#f0a500" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M-2 -21 Q8 -42 25 -27" fill="none" stroke="#2b2b45" stroke-width="3" stroke-linecap="round"/><rect x="-6" y="-26" width="8" height="12" rx="3.6" fill="${G("#2b2b45")}" ${O2}/><path d="M-2 -15 Q4 -4 22 -6" fill="none" stroke="#2b2b45" stroke-width="1.8" stroke-linecap="round"/><circle cx="23" cy="-6" r="2.6" fill="${G("#4a4a5a")}" ${O2}/>
  ${done?crownAt(12,-33):`<g transform="translate(-30 -26)">${wballoonIcon(.8)}</g>`}`;
}
toyMeteo=soften(toyMeteo);

/* ---------- Scene pieces ---------- */
const wSky=(top,bot)=>`<rect width="400" height="300" fill="${LG(top,bot)}" ${N}/>`;
const wGround=(y,top,bot)=>`<rect y="${y}" width="400" height="${310-y}" fill="${LG(top,bot)}" ${O} ${N}/>`;
/* A wooden arrow sign, used as the door between areas. */
const wSign=(x,y,txt,dir)=>{ const w=Math.max(64,txt.length*8+26), f=dir==="left"?-1:1;
  const board=dir==="up"||dir==="down"?`<rect x="${-w/2}" y="-58" width="${w}" height="24" rx="5" fill="${G("#fff6d8")}" ${O}/><path d="M0 ${dir==="up"?-72:-20} l-9 ${dir==="up"?11:-11} h18 Z" fill="${G("#ffcb2f")}" ${O2}/>`
    :`<path d="M${-w/2*f} -58 H${(w/2-10)*f} L${w/2*f} -46 L${(w/2-10)*f} -34 H${-w/2*f} Z" fill="${G("#fff6d8")}" ${O}/>`;
  return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-62" width="${w}" height="66" fill="transparent"/><rect x="-4" y="-50" width="8" height="54" rx="3" fill="${G("#8a94a8")}" ${O2}/>${board}<text y="-41.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11.5" fill="#2f4a8a">${txt}</text></g>`; };
const wPuff=(x,y,r,c="#f1ece6",o=.9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`;
const wDark=(x,y,s,c="#7d8aa0")=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><path d="M0 0 H62 A13 13 0 0 0 54 -22 A17 17 0 0 0 24 -28 A14 14 0 0 0 2 -14 A8 8 0 0 0 0 0 Z" fill="${G(c)}" ${O}/></g>`;
const wBolt=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M4 0 L-8 16 H0 L-5 32 L11 12 H3 L9 0 Z" fill="${G("#ffe066")}" ${O2} ${N}/>`;
const wRain=(x,y,n=5)=>`<g stroke="#6fc3ff" stroke-width="2.4" stroke-linecap="round" ${N}>${Array.from({length:n},(_,i)=>`<path d="M${x+i*11} ${y+(i%2)*7} l-3 9"/>`).join("")}</g>`;
const wTuft=(x,y,c="#4f9a3f")=>`<path d="M${x-6} ${y} q2 -9 4 -1 q1 -11 4 0 q2 -8 4 1 Z" fill="${c}" ${N}/>`;
const wPebble=(x,y,r,c="#9a7560")=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.62}" fill="${G(c)}" ${O2} ${N}/>`;
const wCactus=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><path d="M-6 0 V-40 Q-6 -48 0 -48 Q6 -48 6 -40 V0 Z" fill="${G("#5fae45")}" ${O}/><path d="M-6 -16 H-14 Q-18 -16 -18 -22 V-30" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="9.6" stroke-linecap="round"/><path d="M-6 -16 H-14 Q-18 -16 -18 -22 V-30" fill="none" stroke="#5fae45" stroke-width="8" stroke-linecap="round"/><path d="M6 -24 H13 Q17 -24 17 -30 V-36" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="9.6" stroke-linecap="round"/><path d="M6 -24 H13 Q17 -24 17 -30 V-36" fill="none" stroke="#5fae45" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-49" r="3" fill="#ff8fb1"/></g>`;
/* Little wobble marks: things here are shaking, in a silly way. */
const wWobble=(x,y,flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)" fill="none" stroke="${INK}" stroke-opacity=".4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${N}><path d="M0 0 l-4 5 l4 5 l-4 5"/><path d="M-8 3 l-3 4 l3 4"/></g>`;
/* Past the top and bottom of the picture on tall phones: a little more sky and ground so it doesn't feel empty. */
const wUp=k=>`<g ${N}>${{
 station:cloud(40,-70,.6)+cloud(250,-150,.7)+`<g transform="translate(120 -150)">${wballoonIcon(1.5)}</g><g transform="translate(330 -60)">${wballoonIcon(1.1)}</g>`,
 volcano:[[150,-40,12],[176,-74,16],[150,-112,20],[190,-156,24],[160,-204,28]].map(([x,y,r])=>wPuff(x,y,r,"#f1ece6",.7)).join("")+spark(60,-90,.6,"#ffb03a")+spark(330,-60,.5,"#ffd23f")+spark(300,-170,.6,"#ffb03a"),
 tornado:wDark(20,-60,1.1,"#8a94a8")+wDark(220,-110,1.3,"#7d8aa0")+wDark(90,-190,1,"#8a94a8"),
 tsunami:cloud(40,-80,.6)+cloud(240,-160,.7)+`<g fill="none" stroke="#173A5E" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><path d="M120 -60 q6 -7 12 0 q6 -7 12 0"/><path d="M300 -100 q5 -6 10 0 q5 -6 10 0"/></g>`,
 quake:cloud(30,-90,.6)+cloud(260,-170,.6)
}[k]||""}</g>`;
const wDown=k=>`<g ${N}>${{
 station:[[60,340],[140,400],[300,350],[240,450],[90,500],[330,520]].map(([x,y])=>wTuft(x,y)).join("")+flower(110,350,"#ff8fb1")+flower(290,410,"#ffffff")+flower(180,480,"#ffd23f"),
 volcano:[[70,350,12],[300,380,16],[160,430,10],[250,490,14],[90,520,11]].map(([x,y,r])=>wPebble(x,y,r,"#7a5546")).join("")+`<ellipse cx="200" cy="360" rx="34" ry="9" fill="${G("#ff8a2e")}" ${O2}/><ellipse cx="120" cy="460" rx="24" ry="7" fill="${G("#ff8a2e")}" ${O2}/>`,
 tornado:[[60,340],[150,380],[310,350],[230,440],[90,480],[330,500],[180,540]].map(([x,y])=>wTuft(x,y,"#b8962f")).join(""),
 tsunami:[[80,350,5],[300,370,6],[170,430,5],[250,500,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${G("#ffb3c7")}" ${O2}/>`).join("")+`<path d="M110 400 l5 -12 l5 12 l12 2 l-10 7 l3 12 l-10 -7 l-10 7 l3 -12 l-10 -7 Z" fill="${G("#ff8a5c")}" ${O2}/>`,
 quake:[[70,350,12],[310,380,15],[150,440,10],[260,500,13]].map(([x,y,r])=>wPebble(x,y,r,"#b8845a")).join("")+wCactus(330,470,.8)+wCactus(80,520,.7)
}[k]||""}</g>`;
