/* ---------- Flock Party: real ducks, with rubber ducks hiding in the crowd ----------
   A spot-the-rubber-duck world. The real ducks are scenery: they can't be tapped, they sway a little instead of
   bouncing, and they have long flat bills and small heads, so a sharp eye can still tell the rubber ducks apart.
   Every name, costume and picture here is our own. */

/* Real duck colors. Drakes have the green heads; hens are speckled brown. */
const RDP={
 drake:{body:"#c9cdd3",wing:"#a3a9b2",head:"#1f7a4a",chest:"#7a3b22",bill:"#e8c33a",tail:"#2b2b2b",spec:"#3a5fd0",collar:1,curl:1},
 hen:{body:"#b08456",wing:"#8a6238",head:"#a07a4e",chest:"#a8794a",bill:"#e08a2e",spec:"#3a5fd0",stripe:"#5a3d22",speckle:"#6a4a2a"},
 wood:{body:"#d9b98a",wing:"#4a4060",head:"#2f6a58",crest:"#6a3a8a",chest:"#8a3e2a",bill:"#e8553a",tail:"#3a3048",white:1,ring:"#e8553a"},
 pekin:{body:"#f6f3ea",wing:"#ebe5d6",head:"#f8f5ee",chest:"#f3efe4",bill:"#f39a3a"},
 teal:{body:"#b9b2a6",wing:"#9a9284",head:"#8a3e2a",chest:"#e6d6b8",bill:"#4a4a4a",spec:"#2f9a5a",patch:"#1f7a4a",speckle:"#8a7a5a"},
 black:{body:"#5a4634",wing:"#4a3828",head:"#6e5a44",chest:"#5e4a36",bill:"#c8b040",spec:"#5a4ad0",stripe:"#3a2a1a"}
};
/* One real duck, facing right, about the size of a rubber duck at the same scale. swim: floating, no legs. */
function realDuck(k,swim){
  const p=RDP[k]||RDP.hen, leg=k==="pekin"?"#f39a3a":"#f08a2e";
  return `${swim?`<ellipse cx="-2" cy="17" rx="36" ry="5" fill="#ffffff" opacity=".3"/>`:`<path d="M-4 14 V24 M8 14 V24" stroke="${leg}" stroke-width="3" stroke-linecap="round"/><path d="M-11 25.5 L-4 22.5 L1 25.5 Z M1 25.5 L8 22.5 L13 25.5 Z" fill="${leg}"/>`}
  <path d="M-22 -2 Q-36 -12 -42 -9 Q-36 4 -22 12 Z" fill="${G(p.tail||p.body)}" ${O2}/>
  ${p.curl?`<path d="M-31 -5 q-3 -9 3 -10 q4 0 1.6 4" fill="none" stroke="#2b2b2b" stroke-width="2" stroke-linecap="round"/>`:""}
  <ellipse cx="-2" cy="6" rx="28" ry="13" fill="${G(p.body)}" ${O}/>
  <path d="M8 -4 Q28 -6 27 8 Q24 18 10 18 Q15 6 8 -4 Z" fill="${G(p.chest)}" ${O2}/>
  <path d="M-27 2 Q-10 -9 14 -2 Q12 10 -6 12 Q-23 12 -27 2 Z" fill="${G(p.wing)}" ${O2}/>
  ${p.spec?`<path d="M-19 4 Q-11 2 -4 4 L-6 8.4 Q-12 7.4 -19 8.4 Z" fill="${p.spec}"/><path d="M-19 3.4 Q-11 1.4 -4 3.4 M-19 9 Q-12 8 -6 9" stroke="#ffffff" stroke-width=".9" fill="none" opacity=".8"/>`:""}
  ${p.speckle?`<g fill="${p.speckle}" opacity=".55">${[[-14,-2],[-4,-4],[4,-1],[-10,12],[2,14],[-20,8],[16,10],[20,2]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="1.6" ry="1"/>`).join("")}</g>`:""}
  ${p.white?`<path d="M10 -3 Q14 8 12 16" stroke="#ffffff" stroke-width="2" fill="none"/>`:""}
  <path d="M10 0 Q12 -14 16 -22 L28 -20 Q24 -10 24 2 Z" fill="${G(p.head)}"/>
  ${p.collar?`<path d="M12 -6 Q19 -3 25 -6" stroke="#ffffff" stroke-width="2.6" fill="none"/>`:""}
  ${p.crest?`<path d="M11 -26 Q8 -35 22 -33 Q30 -32 30 -27 Q20 -30 14 -22 Z" fill="${G(p.crest)}"/>`:""}
  <ellipse cx="21" cy="-24" rx="10.5" ry="8.5" fill="${G(p.head)}" ${O2}/>
  ${p.patch?`<path d="M18 -26 Q26 -28 30 -24 Q24 -21 17 -21 Z" fill="${p.patch}"/>`:""}
  ${p.white?`<path d="M14 -29 Q22 -31 29 -28 M13 -21 Q17 -16 23 -17" stroke="#ffffff" stroke-width="1.6" fill="none"/>`:""}
  ${p.stripe?`<path d="M13 -25 L31 -25" stroke="${p.stripe}" stroke-width="1.6" opacity=".7"/>`:""}
  ${p.ring?`<circle cx="24" cy="-26" r="3" fill="${p.ring}"/>`:""}
  <circle cx="24" cy="-26" r="2" fill="#1a1a1a"/><circle cx="24.7" cy="-26.7" r=".7" fill="#ffffff"/>
  <path d="M29 -26 Q41 -27 44 -21 Q42 -18 30 -20 Z" fill="${G(p.bill)}" ${O2}/><circle cx="41.6" cy="-22.4" r=".9" fill="#2b2b2b" opacity=".5"/>`;
}
/* A real duckling: fuzzy and yellow with a brown back, a short dark bill and a dark eye stripe. */
function realDuckling(){
  return `<path d="M-2 13 V20 M5 13 V20" stroke="#e08a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M-6 21 L-2 18.6 L1 21 Z M1 21 L5 18.6 L8 21 Z" fill="#e08a2e"/>
  <path d="M-12 0 Q-20 -4 -22 -2 Q-18 6 -12 8 Z" fill="${G("#ffe27a")}"/>
  <ellipse cx="0" cy="5" rx="14" ry="10" fill="${G("#ffe27a")}" ${O}/>
  <path d="M-12 -1 Q-2 -8 8 -2 Q6 4 -4 4 Q-11 4 -12 -1 Z" fill="#b98a3e" opacity=".85"/>
  <circle cx="10" cy="-8" r="7.6" fill="${G("#ffe27a")}" ${O2}/>
  <path d="M4 -14 Q10 -17 16 -13 Q10 -12 4 -10 Z" fill="#b98a3e" opacity=".85"/>
  <path d="M6 -9 L18 -9" stroke="#6a4a2a" stroke-width="1.2" opacity=".6"/>
  <circle cx="13" cy="-9.5" r="1.4" fill="#1a1a1a"/>
  <path d="M16.6 -9 Q23 -9 24 -6 Q22 -4 16.6 -5 Z" fill="${G("#6a5a3a")}"/>
  <path d="M-4 -6 q-2 -4 1 -6 M0 -6 q0 -4 3 -5" stroke="#ffe27a" stroke-width="1.4" fill="none"/>`;
}
/* A real duck flying, wings up or down. */
function flyDuck(k,up){
  const p=RDP[k]||RDP.drake;
  return `${up?"":`<path d="M-4 -2 Q4 -24 20 -30 Q16 -12 10 -2 Z" fill="${G(p.wing)}" opacity=".8"/>`}
  <path d="M-18 -2 L-32 -8 L-30 4 L-18 4 Z" fill="${G(p.tail||p.body)}"/>
  <ellipse cx="0" cy="1" rx="22" ry="7.6" fill="${G(p.body)}" ${O}/>
  <path d="M12 -4 Q24 -6 26 2 Q22 8 12 6 Z" fill="${G(p.chest)}"/>
  <path d="M16 -3 Q24 -7 30 -5 L32 1 Q24 2 18 4 Z" fill="${G(p.head)}"/>
  ${p.collar?`<path d="M22 -5 Q24 0 22 4" stroke="#ffffff" stroke-width="2" fill="none"/>`:""}
  <ellipse cx="33" cy="-3" rx="7" ry="5.4" fill="${G(p.head)}" ${O2}/>
  <circle cx="35" cy="-4.6" r="1.3" fill="#1a1a1a"/>
  <path d="M39 -5 Q48 -5 50 -1 Q47 1 39 0 Z" fill="${G(p.bill)}"/>
  ${up?`<path d="M-6 -2 Q0 -32 18 -40 Q16 -18 10 -2 Z" fill="${G(p.wing)}" ${O2}/>${p.spec?`<path d="M2 -10 Q6 -20 12 -26 L13 -18 Q8 -14 6 -8 Z" fill="${p.spec}"/>`:""}`:`<path d="M-6 3 Q0 22 16 30 Q15 14 10 4 Z" fill="${G(p.wing)}" ${O2}/>${p.spec?`<path d="M2 10 Q6 18 12 22 L12 15 Q8 12 6 8 Z" fill="${p.spec}"/>`:""}`}`;
}
realDuck=soften(realDuck); realDuckling=soften(realDuckling); flyDuck=soften(flyDuck);
/* Real ducks in a scene. s is scale; f flips them to face left. They sway gently and can't be tapped. */
let flSway=0;
const flWrap=(x,y,s,f,inner)=>{ flSway=(flSway+.73)%4.2; return `<g transform="translate(${x} ${y}) scale(${f?-s:s} ${s})" ${N}><g class="flsway" style="animation-delay:-${flSway.toFixed(2)}s">${inner}</g></g>`; };
const rd=(x,y,s,k,f,swim)=>flWrap(x,y,s,f,realDuck(k,swim));
const rdl=(x,y,s,f)=>flWrap(x,y,s,f,realDuckling());
const rfly=(x,y,s,k,up,f)=>flWrap(x,y,s,f,flyDuck(k,up));
/* A list of ducks: [x, y, scale, kind, flip]. swim makes them float. */
const rdMany=(list,swim)=>list.map(([x,y,s,k,f])=>rd(x,y,s,k,f,swim)).join("");
/* A V of flying ducks, leader at x,y heading right. */
const rdVee=(x,y,s,n,gap=52,kinds=["drake","hen"])=>Array.from({length:n},(_,i)=>{ const r=Math.ceil(i/2), side=i%2?-1:1;
  return rfly(x-r*gap*s*1.6,y+side*r*gap*s*.62,s,kinds[i%kinds.length],(i+r)%2===0); }).join("");

/* ---------- What the rubber ducks wear ---------- */
Object.assign(ACC,{
  flcrumbs:()=>`${[[-34,18,-10],[38,14,14],[-26,-30,20],[40,-20,-8],[-40,-6,6]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-5" y="-3.4" width="10" height="6.8" rx="2.6" fill="${G("#e8c48a")}" ${O2}/><rect x="-3" y="-1.6" width="6" height="3.2" rx="1.2" fill="#fff6d8"/></g>`).join("")}`,
  flcattail:()=>`<g transform="translate(12 -32) rotate(14)"><path d="M0 0 V-26" stroke="#5a8a3a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="0" cy="-18" rx="4.2" ry="9" fill="${G("#7a4a28")}" ${O2}/><path d="M-1 4 Q-8 -8 -12 -14 M1 4 Q8 -6 12 -10" stroke="#6faa4a" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,
  flaviator:()=>`<path d="M-4 -21 Q0 -36 13 -35 Q26 -34 28 -21 Q14 -29 -4 -21 Z" fill="${G("#7a4a28")}" ${O2}/><ellipse cx="2" cy="-16" rx="4.4" ry="6.4" fill="${G("#7a4a28")}" ${O2}/><path d="M-2 -28 Q12 -32 28 -27" stroke="#5a3d22" stroke-width="2" fill="none"/><circle cx="11" cy="-31" r="4.4" fill="${G("#bfe8ff")}" ${O2}/><circle cx="21" cy="-30" r="4.4" fill="${G("#bfe8ff")}" ${O2}/><path d="M-2 0 Q12 6 26 -2 L28 2 Q12 10 -4 4 Z" fill="${G("#ff5c5c")}" ${O2}/><path d="M-4 2 Q-20 0 -34 8 L-30 12 Q-18 6 -4 6 Z" fill="${G("#ff5c5c")}" ${O2}/>`,
  flfuzz:()=>`<path d="M8 -31 q-2 -7 2 -9 M12 -32 q1 -7 5 -7 M15 -31 q4 -5 8 -3" stroke="#ffd04a" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
  flnapkin:()=>`<path d="M2 -3 Q14 4 26 -4 L24 14 Q14 20 6 12 Z" fill="#ffffff" ${O2}/><g fill="#ff5c5c" opacity=".75">${[[6,0],[14,4],[22,0],[10,8],[18,10]].map(([x,y])=>`<rect x="${x}" y="${y}" width="4" height="4"/>`).join("")}</g><g transform="translate(-34 8) rotate(-10)"><path d="M-10 4 L0 -8 L10 4 Z" fill="${G("#f3d29a")}" ${O2}/><path d="M-9 2 H9" stroke="#6fcf5a" stroke-width="2.4"/></g>`,
  flstraw:()=>`<path d="M30 -12 L48 -20 M34 -11 L46 -12" stroke="#e8c860" stroke-width="1.8" stroke-linecap="round"/>`,
  flhaybits:()=>`<g stroke="#e8c860" stroke-width="2" stroke-linecap="round">${[[-20,-4,-30,-10],[4,-34,10,-42],[16,-36,24,-40],[-14,16,-24,20],[10,10,20,14],[-30,-14,-36,-22]].map(([a,b,c,d])=>`<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>`
});
Object.assign(BACK,{
  flwings:()=>`<path d="M-8 -2 Q-26 -34 -44 -36 Q-34 -22 -38 -12 Q-24 -12 -10 6 Z" fill="${G("#f0a500")}" ${O2}/><path d="M-30 -26 Q-24 -16 -18 -10" stroke="#ffcb2f" stroke-width="1.6" fill="none"/>`,
  flballoons:()=>`<g fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="1.2"><path d="M6 -30 Q-6 -52 -20 -70"/><path d="M8 -30 Q6 -56 2 -82"/><path d="M10 -30 Q18 -50 24 -68"/></g>${[[-20,-80,"#ff5c8a"],[2,-94,"#4fb3ff"],[25,-78,"#7fd04e"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><ellipse rx="11" ry="13" fill="${G(c)}" ${O2}/><path d="M-2 12 L0 15 L2 12 Z" fill="${c}"/><ellipse cx="-4" cy="-5" rx="3" ry="4.4" fill="#ffffff" opacity=".45"/></g>`).join("")}`
});
/* Rubber ducks painted like real ones: a toy shape (big round head, short beak, pink cheeks) in real-duck colors. */
const toyPaint=(c,head,extra="",overHead="")=>`${toyDuck(c)}${extra}
  <circle cx="12" cy="-17" r="15.5" fill="${G(head)}" ${O}/>${overHead}
  <ellipse cx="5" cy="-27" rx="5.5" ry="3" fill="#fff" opacity=".5" transform="rotate(-32 5 -27)"/>
  <ellipse cx="21" cy="-11" rx="3.8" ry="2.3" fill="#ff8fb1" opacity=".75"/>
  <ellipse cx="17" cy="-21" rx="3.8" ry="4.8" fill="#1a1a1a"/><circle cx="18.4" cy="-23" r="1.7" fill="#fff"/><circle cx="16.2" cy="-18.6" r=".8" fill="#fff"/>
  <path d="M25 -17 Q37 -17 38 -12 Q37 -7 25 -8 Q23 -12.5 25 -17 Z" fill="${G(c.beak)}" ${O2}/>`;
function toyMallard(){
  return toyPaint({body:"#c9cdd3",wing:"#8f6a4a",beak:"#e8c33a"},"#1f7a4a",
   `<path d="M6 -2 Q26 -4 24 10 Q18 20 6 19 Q12 8 6 -2 Z" fill="${G("#7a3b22")}" ${O2}/><path d="M-30 -18 q-4 -8 2 -9 q4 0 2 4" fill="none" stroke="#2b2b2b" stroke-width="2.2" stroke-linecap="round"/><path d="M-4 -2 Q12 4 26 -3" stroke="#ffffff" stroke-width="3" fill="none"/>`);
}
function toyWoodie(){
  return toyPaint({body:"#d9b98a",wing:"#4a4060",beak:"#e8553a"},"#2f6a58",
   `<path d="M6 -2 Q26 -4 24 10 Q18 20 6 19 Q12 8 6 -2 Z" fill="${G("#8a3e2a")}" ${O2}/><path d="M8 0 Q12 10 10 18" stroke="#ffffff" stroke-width="2.2" fill="none"/>`,
   `<path d="M-3 -20 Q-4 -34 10 -33 Q22 -33 26 -26 Q12 -29 -3 -20 Z" fill="${G("#6a3a8a")}"/><path d="M0 -27 Q12 -32 26 -25 M2 -8 Q10 -4 18 -6" stroke="#ffffff" stroke-width="2" fill="none"/><circle cx="17" cy="-21" r="6.4" fill="#e8553a"/>`);
}
toyMallard=soften(toyMallard); toyWoodie=soften(toyWoodie);

/* Spotter Duck's seeker map got torn up and blown all over. Every rubber duck you spot brings back a piece. */
function mapPieceIcon(s=1){ return `<g transform="scale(${s})"><path d="M-12 -11 H-3 Q-3 -16 2 -16 Q7 -16 7 -11 H12 V-1 Q16 -1 16 4 Q16 9 12 9 V12 H-12 Z" fill="${G("#f3e2b4")}" ${O2}/><path d="M-8 8 Q-6 0 0 2 Q6 4 6 -4" fill="none" stroke="#e0483a" stroke-width="1.8" stroke-dasharray="2.4 2"/><path d="M4 -8 l5 5 M9 -8 l-5 5" stroke="#e0483a" stroke-width="2.2" stroke-linecap="round"/></g>`; }
/* The helper: a rubber duck seeker in a blue-and-white striped bobble hat and round glasses, with a magnifying glass. */
function toySpotter(done){
  const glass=`<g transform="translate(38 2) rotate(24)"><rect x="-2.4" y="8" width="4.8" height="16" rx="2.4" fill="${G("#a8713f")}" ${O2}/><circle r="10" fill="#d6f1ff" fill-opacity=".55" stroke="#8a94a8" stroke-width="3.6"/><path d="M-5 -4 Q-3 -7 0 -7" stroke="#ffffff" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`;
  const specs=`<circle cx="17" cy="-21" r="7.6" fill="#ffffff" fill-opacity=".2" stroke="#2f4a8a" stroke-width="2.2"/><path d="M9.4 -22 L-1 -24 M24.6 -21 L27.4 -19.6" stroke="#2f4a8a" stroke-width="2" stroke-linecap="round"/>`;
  const hat=`<g transform="translate(11 -29) rotate(-6)"><path d="M-15 2 Q-15 -19 1 -20 Q17 -19 17 2 Z" fill="${G("#2f6fd6")}" ${O2}/><path d="M-14 -5 Q1 -9 16 -5" stroke="#ffffff" stroke-width="3.6" fill="none"/><path d="M-11 -12 Q1 -16 13 -12" stroke="#ffffff" stroke-width="3.2" fill="none"/><rect x="-17" y="-1" width="36" height="7" rx="3.5" fill="${G("#ffffff")}" ${O2}/><path d="M-13 2.5 H15" stroke="#2f6fd6" stroke-width="2" stroke-dasharray="3 3"/><circle cx="2" cy="-22" r="5.6" fill="${G("#ff8a3d")}" ${O2}/></g>`;
  return `${toyDuck(YEL)}${specs}${done?crownAt(12,-33):hat}${glass}`;
}
toySpotter=soften(toySpotter);

/* ---------- Scene pieces ---------- */
const flTree=(x,y,s=1,c="#5f9f4a")=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><rect x="-4" y="-10" width="8" height="22" rx="2" fill="${G("#8a5a33")}" ${O2}/><circle cx="-10" cy="-18" r="14" fill="${G(c)}" ${O2}/><circle cx="10" cy="-20" r="15" fill="${G(c)}" ${O2}/><circle cx="0" cy="-32" r="15" fill="${G(c)}" ${O2}/></g>`;
const flPad=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s} ${s*.45})" ${N}><path d="M0 0 L12 -3 A13 13 0 1 1 12 3 Z" fill="${G("#5fae45")}" ${O2}/></g>`;
const flCattail=(x,y,h=60,lean=0)=>`<g ${N}><path d="M${x} ${y} Q${x+lean*.4} ${y-h*.6} ${x+lean} ${y-h}" stroke="#5a8a3a" stroke-width="2.6" fill="none" stroke-linecap="round"/><ellipse cx="${x+lean*.9}" cy="${y-h*.86}" rx="3.6" ry="9" fill="${G("#7a4a28")}" ${O2} transform="rotate(${lean*.4} ${x+lean*.9} ${y-h*.86})"/></g>`;
const flReeds=(x,y,w,h,c="#6faa4a")=>`<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" ${N}>${Array.from({length:Math.round(w/5)},(_,i)=>{ const xx=x+i*5, hh=h*(.6+((i*37)%10)/25), l=((i*53)%9)-4; return `<path d="M${xx} ${y} Q${xx+l} ${y-hh*.6} ${xx+l*2} ${y-hh}"/>`; }).join("")}</g>`;
const flFlower=(x,y,c)=>`<g transform="translate(${x} ${y})" ${N}><path d="M0 0 V8" stroke="#3f8a2e" stroke-width="1.6"/>${[0,72,144,216,288].map(a=>`<circle cx="${(Math.cos(a/57.3)*3).toFixed(1)}" cy="${(Math.sin(a/57.3)*3).toFixed(1)}" r="2.4" fill="${c}"/>`).join("")}<circle r="1.6" fill="#fff6a8"/></g>`;
const flHay=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><rect x="-30" y="-20" width="60" height="38" rx="8" fill="${G("#e8c860")}" ${O}/><path d="M-30 -8 H30 M-30 6 H30" stroke="#c8a040" stroke-width="2"/><path d="M-24 -20 l-4 -6 M-10 -20 l2 -7 M8 -20 l-3 -6 M22 -20 l4 -6" stroke="#e8c860" stroke-width="2" stroke-linecap="round"/></g>`;
/* Past the top and bottom of the picture on tall phones: more sky with ducks flying by, and more ground. */
const flUp=k=>`<g ${N}>${{
 pond:cloud(40,-90,.6)+cloud(260,-170,.7)+rdVee(300,-60,.36,5),
 marsh:cloud(220,-90,.6)+cloud(30,-180,.6)+rdVee(120,-120,.34,3,52,["hen"]),
 meadow:cloud(80,-80,.6)+cloud(300,-170,.7)+rdVee(240,-120,.34,5),
 sky:cloud(60,-60,.7)+cloud(260,-150,.8)+cloud(120,-260,.6)+rdVee(330,-110,.34,7)+rdVee(150,-220,.32,5,52,["hen","drake"]),
 farm:cloud(50,-80,.6)+cloud(280,-160,.7)+rdVee(160,-110,.34,3,52,["drake"])
}[k]||""}</g>`;
const flDown=k=>`<g ${N}>${{
 pond:`<rect x="-300" y="296" width="1000" height="800" fill="#5fae45"/>`+[[60,330],[180,380],[300,340],[120,460],[340,430],[240,520]].map(([x,y])=>wTuft(x,y,"#4f9a3f")).join("")+[[30,360,"#ff8fd1"],[260,400,"#ffe066"],[150,420,"#ffffff"],[370,380,"#ff8fd1"]].map(([x,y,c])=>flFlower(x,y,c)).join(""),
 marsh:`<rect x="-300" y="296" width="1000" height="800" fill="#7a6a48"/>`+[[40,320],[160,340],[300,330],[90,400],[350,390]].map(([x,y])=>flReeds(x,y,30,40)).join(""),
 meadow:`<rect x="-300" y="296" width="1000" height="800" fill="#6fbf52"/>`+[[40,340,"#ff8fd1"],[120,370,"#ffe066"],[200,330,"#ffffff"],[280,390,"#ff8fd1"],[360,350,"#ffe066"],[80,440,"#ffffff"],[300,460,"#ff8fd1"]].map(([x,y,c])=>flFlower(x,y,c)).join("")+[[160,420],[240,500]].map(([x,y])=>wTuft(x,y,"#4f9a3f")).join(""),
 sky:`<rect x="-300" y="296" width="1000" height="800" fill="#4f8a3a"/>`+[[-20,330],[60,340],[140,326],[220,342],[300,330],[380,340],[20,400],[120,410],[260,404],[360,400]].map(([x,y])=>flTree(x,y,1.1,"#4f8f3a")).join(""),
 farm:`<rect x="-300" y="296" width="1000" height="800" fill="#b89a6a"/>`+[[60,340],[200,380],[330,350],[120,450],[280,470]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="18" ry="4" fill="#a08050" opacity=".6"/>`).join("")
}[k]||""}</g>`;
