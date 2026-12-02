/* ---------- Pocket Pals Park: things ducks wear, the Trainer Duck helper and its quack balls ----------
   A playful nod to pocket critter games. Every name, costume and picture here is our own. */
Object.assign(ACC,{
  pkcap:()=>`<path d="M-20 -6 Q-4 6 14 -4" fill="none" stroke="#8a5a33" stroke-width="3.4" stroke-linecap="round"/><g transform="translate(12 -29) rotate(-8)"><path d="M-15 0 Q-15 -17 0 -17 Q15 -17 15 0 Z" fill="${G("#3fb86a")}" ${O2}/><path d="M1 -17 Q15 -17 15 0 H3 Z" fill="${G("#ffffff")}" ${O2}/><path d="M5 -3 H27 Q27 3 5 3 Z" fill="${G("#2b8a4e")}" ${O2}/><circle cx="9" cy="-8" r="2.8" fill="#ffcb2f"/></g>`,
  pkspots:()=>`<g fill="#2f8f8a" opacity=".55"><ellipse cx="6" cy="16" rx="5" ry="3"/><ellipse cx="14" cy="6" rx="3.4" ry="2.4"/><ellipse cx="4" cy="-27" rx="4" ry="2.6" transform="rotate(-30 4 -27)"/><ellipse cx="-22" cy="12" rx="3" ry="2"/></g>`,
  pksnooze:()=>`<ellipse cx="6" cy="12" rx="13" ry="8.6" fill="#fff1cf" opacity=".95"/><path d="M-2 -24 Q12 -30 27 -22 L27 -17 Q12 -25 -3 -18 Z" fill="${G("#fff1cf")}" ${O2}/><ellipse cx="17" cy="-20.6" rx="6" ry="5" fill="${G("#fff1cf")}" ${O2}/><path d="M13.4 -20 q3.6 3 7.2 0" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/><g font-family="Grandstander,sans-serif" font-weight="900" fill="#ffffff" stroke="${INK}" stroke-opacity=".5" stroke-width=".8"><text x="30" y="-34" font-size="11">z</text><text x="38" y="-44" font-size="14">z</text><text x="48" y="-56" font-size="18">Z</text></g>`,
  pkpuff:()=>`<path d="M9 -31 Q16 -45 26 -37 Q30 -30 23 -28 Q18 -28 20 -33 Q15 -34 14 -29 Z" fill="${G("#ff8fb8")}" ${O2}/><g transform="translate(34 2) rotate(24)"><rect x="-2" y="-2" width="4" height="16" rx="2" fill="${G("#5b6b80")}" ${O2}/><circle cy="-6" r="5.6" fill="${G("#c9cfe0")}" ${O2}/><path d="M-4 -8 H4 M-5 -5 H5" stroke="${INK}" stroke-opacity=".35" stroke-width="1"/></g>${pkNote(-34,-28,1)}${pkNote(-22,-46,.8)}${pkNote(44,-40,.9)}`,
  pkbelly:()=>`<ellipse cx="6" cy="12" rx="12" ry="8" fill="#ffe9b8" opacity=".95"/>`,
  pkgrin:()=>`<path d="M9 -9 Q18 1 28 -6 Q18 -5 9 -9 Z" fill="#ffffff" stroke="${INK}" stroke-opacity=".5" stroke-width="1"/><path d="M14 -6.4 v3 M19 -5.6 v3.4 M24 -6 v2.4" stroke="${INK}" stroke-opacity=".4" stroke-width=".9"/><path d="M12 -26 l7 2" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/><g fill="#7a54c8" opacity=".55"><circle cx="-18" cy="26" r="4"/><circle cx="-4" cy="29" r="3"/><circle cx="12" cy="27" r="3.6"/></g>`,
  pksquirt:()=>`<path d="M38 -13 Q50 -26 60 -12" stroke="${INK}" stroke-opacity=".25" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M38 -13 Q50 -26 60 -12" stroke="#6fc3ff" stroke-width="3.6" fill="none" stroke-linecap="round"/><g fill="#6fc3ff"><circle cx="62" cy="-4" r="2.4"/><circle cx="56" cy="2" r="1.8"/><circle cx="66" cy="4" r="1.6"/></g>`,
  pkflop:()=>`<g fill="none" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"><path d="M30 -8 Q42 -2 38 12"/><path d="M27 -7 Q32 4 24 12"/></g><g fill="none" stroke="#e0481c" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"><path d="M-22 8 q4 -5 8 0 M-10 16 q4 -5 8 0 M4 12 q4 -5 8 0"/></g><g fill="#6fc3ff"><circle cx="-36" cy="-2" r="2.6"/><circle cx="-42" cy="10" r="2"/><circle cx="44" cy="-30" r="2.4"/><circle cx="-28" cy="-36" r="2"/></g>`,
  pkbelt:()=>`<path d="M-26 5 Q-2 16 22 5 L22 10.4 Q-2 21.4 -26 10.4 Z" fill="${G("#2b2b2b")}" ${O2}/><path d="M2 14 l-5 11 l5 -1 l2 -9 Z M4 14 l7 9 l1 -5 l-4 -5 Z" fill="${G("#2b2b2b")}" ${O2}/><path d="M-2 -25 Q12 -32 27 -24 L27 -19.6 Q12 -27.4 -3 -20.4 Z" fill="${G("#e0483a")}" ${O2}/>`,
  pkspoon:()=>`<g transform="translate(-30 -8) rotate(-16)"><path d="M0 16 V0 Q0 -8 7 -10" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="5"/><path d="M0 16 V0 Q0 -8 7 -10" fill="none" stroke="#c9cfe0" stroke-width="3.2" stroke-linecap="round"/><ellipse cx="11" cy="-13" rx="5.4" ry="6.8" fill="${G("#e6ecf2")}" ${O2} transform="rotate(30 11 -13)"/></g><path d="M8 -29 l2 -5 l2 5 l5 1 l-4 3 l1 5 l-4 -3 l-4 3 l1 -5 l-4 -3 Z" fill="${G("#ffe066")}" ${O2} transform="translate(-2 3) scale(.8)"/>${spark(36,-40,.5,"#f0d9ff")}${spark(-44,-30,.45,"#ffffff")}<g fill="none" stroke="#f0d9ff" stroke-width="1.8" stroke-linecap="round" opacity=".9"><path d="M-40 14 q-6 -6 0 -12"/><path d="M44 -8 q6 6 0 12"/></g>`
});
Object.assign(BACK,{
  pkpack:()=>`<rect x="-36" y="-12" width="22" height="28" rx="7" fill="${G("#ff8a3d")}" ${O2}/><rect x="-33" y="0" width="12" height="10" rx="3" fill="${G("#ffb36b")}" ${O2}/>`,
  pkbulb:()=>`<g transform="translate(-13 -11) rotate(-16)"><path d="M-22 6 Q-34 0 -30 -10 Q-18 -8 -12 0 Z M22 6 Q34 0 30 -10 Q18 -8 12 0 Z" fill="${G("#3f9a4f")}" ${O2}/><path d="M-15 6 Q-18 -14 0 -24 Q18 -14 15 6 Z" fill="${G("#6fcf6a")}" ${O2}/><path d="M0 -24 Q-3 -8 -1 6 M-8 -16 Q-9 -4 -8 6 M8 -16 Q9 -4 8 6" fill="none" stroke="#3f9a4f" stroke-width="1.6" stroke-linecap="round"/></g>`,
  pkears:()=>`<path d="M0 -28 L-3 -42 L9 -33 Z M17 -33 L23 -45 L26 -31 Z" fill="${G("#3f7f8c")}" ${O2}/>`,
  pkflame:()=>`<g transform="translate(-34 -24)"><path d="M0 8 Q-13 2 -7 -11 Q-5 -5 -1 -9 Q-4 -22 6 -28 Q4 -17 11 -12 Q16 -2 7 8 Z" fill="${G("#ff7a2e")}" ${O2}/><path d="M1 6 Q-6 1 -2 -6 Q1 -2 2 -10 Q9 -3 5 6 Z" fill="#ffd23f"/></g>`,
  pkspikes:()=>`<path d="M-22 -4 L-38 -14 L-22 -14 L-30 -30 L-12 -18 L-10 -8 Z M1 -28 L-6 -46 L10 -33 Z M15 -33 L22 -50 L26 -31 Z" fill="${G("#7a54c8")}" ${O2}/>`,
  pkshell:()=>`<g transform="translate(-14 -13) rotate(-14)"><path d="M-21 6 Q-21 -19 0 -19 Q21 -19 21 6 Z" fill="${G("#b9814f")}" ${O2}/><path d="M-9 -15 L-12 -4 L0 2 L12 -4 L9 -15 M-12 -4 L-20 0 M12 -4 L20 0 M0 2 V6" fill="none" stroke="#8a5a33" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><rect x="-23" y="3" width="46" height="6" rx="3" fill="${G("#fff1cf")}" ${O2}/></g><path d="M-22 6 Q-40 2 -36 -8 Q-30 -12 -28 -6 Q-32 -6 -31 -2 Q-28 2 -20 0 Z" fill="${G("#9fd8ff")}" ${O2}/>`,
  pkfins:()=>`<g transform="translate(9 -31) rotate(-8)"><path d="M-11 2 L-9 -13 L-3 -4 L1 -17 L6 -4 L12 -12 L11 2 Z" fill="${G("#ffd23f")}" ${O2}/></g><path d="M-26 -8 L-46 -22 L-40 -8 L-48 4 L-28 0 Z" fill="${G("#fff1cf")}" ${O2}/>`,
  pktails:()=>`<path d="M0 -22 L-18 -34 L-13 -24 Z M0 -21 L-20 -18 L-11 -15 Z" fill="${G("#e0483a")}" ${O2}/>`
});
function pkNote(x,y,s=1){ return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-13 L9 -15 V-3" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/><ellipse cx="-3" cy="0" rx="3.6" ry="2.8" fill="${INK}"/><ellipse cx="6" cy="-3" rx="3.6" ry="2.8" fill="${INK}"/></g>`; }
/* The Trainer Duck dropped its quack balls all over the park. Every duck you find brings one back. */
function qballIcon(s=1){ return `<g transform="scale(${s})"><circle r="10" fill="${G("#fff6d8")}" ${O2}/><path d="M-10 0 A10 10 0 0 1 10 0 Z" fill="${G("#2fb8a6")}" ${O2}/><path d="M-10 0 H10" stroke="${INK}" stroke-opacity=".55" stroke-width="2"/><circle r="3.6" fill="${G("#ffcb2f")}" stroke="${INK}" stroke-opacity=".55" stroke-width="1.4"/><ellipse cx="-4" cy="-6" rx="2.6" ry="1.4" fill="#fff" opacity=".7" transform="rotate(-30 -4 -6)"/></g>`; }
/* The helper: a duck in a yellow zap-mouse hoodie with long pointy ears and a zigzag tail. */
function toyTrainer(done){
  return `<path d="M-22 4 L-40 0 L-34 -10 L-48 -16 L-40 -30 L-52 -40 L-30 -38 L-34 -24 L-22 -18 L-26 -8 Z" fill="${G("#ffd93b")}" ${O2}/><path d="M-22 4 L-40 0 L-36 -6 L-24 -4 Z" fill="${G("#b9814f")}" ${O2}/>
  <path d="M1 -31 L-9 -58 L12 -37 Z" fill="${G("#ffd93b")}" ${O2}/><path d="M-9 -58 L-5.4 -48 L-1 -50 Z" fill="#5a3a22"/>
  <path d="M16 -36 L30 -60 L27 -32 Z" fill="${G("#ffd93b")}" ${O2}/><path d="M30 -60 L24.4 -50.4 L29 -49 Z" fill="#5a3a22"/>
  ${toyDuck(YEL)}
  <path d="M-24 0 Q-4 -9 18 -3 Q26 6 20 15 Q0 25 -22 19 Q-30 10 -24 0 Z" fill="${G("#ffd93b")}" ${O2}/>
  <path d="M-12 10 Q-2 6 8 10 L6 18 Q-2 21 -11 18 Z" fill="${G("#f5b800")}" ${O2}/>
  <path d="M14 -2 v8 M19 -2 v7" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/><circle cx="14" cy="7" r="1.4" fill="#fff"/><circle cx="19" cy="6" r="1.4" fill="#fff"/>
  <path d="M-3 -6 Q-10 -24 1 -32 Q13 -40 27 -30 Q14 -31 8 -22 Q4 -13 7 -4 Q2 -3 -3 -6 Z" fill="${G("#ffd93b")}" ${O2}/>
  <path d="M-6 -4 l-5 7 h4 l-3 7 l8 -9 h-4 l3 -5 Z" fill="${G("#ff8a3d")}" ${O2} transform="translate(-6 -2) scale(.8)"/>
  ${done?crownAt(12,-35):`<g transform="translate(40 8)">${qballIcon(.8)}</g>`}`;
}
toyTrainer=soften(toyTrainer);

/* ---------- Scene pieces ---------- */
const pkBall=(x,y,s=1)=>`<g transform="translate(${x} ${y})" ${N}>${qballIcon(s)}</g>`;
const pkTree=(x,y,s=1,c="#4fae45")=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><rect x="-5" y="-30" width="10" height="32" rx="3" fill="${G("#8a5a33")}" ${O2}/>${bushBall(0,-46,26,c)}${bushBall(-16,-32,15,c)}${bushBall(16,-32,15,c)}</g>`;
/* A clump of tall grass. */
const pkGrass=(x,y,s=1,c="#3f9a3f",c2="#58b84f")=>`<g transform="translate(${x} ${y}) scale(${s})">${[[-22,-26,-8],[-13,-38,-3],[-4,-44,0],[5,-40,3],[14,-34,6],[23,-24,10]].map(([bx,h,lean],i)=>`<path d="M${bx-5} 0 Q${bx-3+lean} ${h*.6} ${bx+lean} ${h} Q${bx+4+lean*.4} ${h*.5} ${bx+5} 0 Z" fill="${G(i%2?c:c2)}" ${O2}/>`).join("")}</g>`;
const pkFence=(x,y,n)=>`<g ${N}>${Array.from({length:n},(_,i)=>`<rect x="${x+i*16}" y="${y-18}" width="7" height="20" rx="3" fill="${G("#fff6d8")}" ${O2}/>`).join("")}<rect x="${x-3}" y="${y-12}" width="${n*16-3}" height="4.6" rx="2" fill="${G("#fff6d8")}" ${O2}/></g>`;
const pkPennants=(x,y,n,gap=26)=>`<g ${N}><path d="M${x} ${y} H${x+n*gap}" stroke="${INK}" stroke-opacity=".4" stroke-width="1.6"/>${Array.from({length:n},(_,i)=>`<path d="M${x+i*gap+3} ${y} h${gap-6} l${-(gap-6)/2} 18 Z" fill="${G(["#2fb8a6","#ffcb2f","#ff8a3d","#7fc4ff"][i%4])}" ${O2}/>`).join("")}</g>`;
/* Past the top and bottom of the picture on tall phones. */
const pkUp=k=>`<g ${N}>${{
 town:cloud(40,-70,.6)+cloud(250,-150,.7)+pkBall(120,-130,1.5)+pkBall(330,-60,1.1)+pkBall(210,-230,1.2),
 meadow:cloud(30,-90,.6)+cloud(240,-170,.7)+`<g fill="none" stroke="#173A5E" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><path d="M120 -60 q6 -7 12 0 q6 -7 12 0"/><path d="M300 -110 q5 -6 10 0 q5 -6 10 0"/></g>`,
 peak:cloud(250,-80,.6)+spark(60,-90,.6,"#ffb03a")+spark(330,-40,.5,"#ffd23f")+spark(120,-190,.6,"#ffb03a")+spark(280,-230,.5,"#ffd23f"),
 lake:cloud(40,-80,.6)+cloud(240,-160,.7)+pkBall(150,-110,1.2),
 gym:`<rect x="-300" y="-900" width="1000" height="900" fill="#f6e7c8"/>`+pkPennants(-20,-64,17)+pkPennants(-7,-170,17)+[[80,-120],[320,-120],[200,-240]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="20" fill="${G("#fff6d8")}" ${O}/>${qballIcon(1.3)}</g>`).join("")
}[k]||""}</g>`;
const pkDown=k=>`<g ${N}>${{
 town:[[60,340],[140,400],[300,350],[240,450],[90,500],[330,520]].map(([x,y])=>wTuft(x,y)).join("")+flower(110,350,"#ff8fb1")+flower(290,410,"#ffffff")+flower(180,480,"#ffd23f")+pkBall(60,440,1)+pkBall(320,470,.9),
 meadow:[[70,370,1],[300,360,.9],[180,430,1.1],[60,490,.9],[320,500,1],[200,540,.9]].map(([x,y,s])=>pkGrass(x,y,s)).join("")+flower(130,340,"#ffd23f")+flower(250,400,"#ff8fb1"),
 peak:[[70,350,12],[300,380,16],[160,430,10],[250,490,14],[90,520,11]].map(([x,y,r])=>wPebble(x,y,r,"#8a6553")).join("")+spark(200,360,.6,"#ffb03a")+spark(120,460,.5,"#ffd23f"),
 lake:[[70,360],[310,350],[190,420],[100,500],[290,480]].map(([x,y])=>wTuft(x,y)).join("")+[[130,340,7],[260,400,6],[60,440,6],[330,430,7],[200,500,6]].map(([x,y,r])=>wPebble(x,y,r,"#c9c2b4")).join("")+flower(240,350,"#ffffff")+flower(150,470,"#ff8fb1"),
 gym:`<rect x="-300" y="300" width="1000" height="800" fill="#e0a868"/>`+[340,400,460,520,580].map(y=>`<path d="M-300 ${y} H700" stroke="#b8784a" stroke-width="2" opacity=".35"/>`).join("")+`<rect x="110" y="330" width="180" height="90" rx="12" fill="${G("#2fb8a6")}" ${O}/><rect x="124" y="342" width="152" height="66" rx="8" fill="none" stroke="#ffffff" stroke-width="2.4" opacity=".7"/>`+pkBall(200,375,1.6)+pkBall(70,470,1.2)+pkBall(330,500,1.2)
}[k]||""}</g>`;
