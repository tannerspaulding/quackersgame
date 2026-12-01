/* ---------- Board Game Land: things ducks wear, the Raccoon helper and its dice ---------- */
Object.assign(ACC,{
  pips:()=>`${[[-14,0],[-4,-6],[6,12],[-16,14],[-4,4],[10,-30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#2b2b45"/>`).join("")}`,
  puzzle:()=>`<path d="M-18 4 h6 a3.4 3.4 0 1 1 6 0 h6 v6 a3.4 3.4 0 1 0 0 6 v6 h-18 Z" fill="${G("#ffcb2f")}" ${O2}/><g transform="translate(12 -31) rotate(-10)"><path d="M-8 0 v-8 h5 a3 3 0 1 1 6 0 h5 v8 Z" fill="${G("#ff6fa6")}" ${O2}/></g>`,
  deerstalker:()=>`<g transform="translate(12 -28) rotate(-6)"><path d="M-15 2 Q-15 -16 0 -16 Q15 -16 15 2 Z" fill="${G("#b88a5a")}" ${O2}/><path d="M-14 -6 Q0 -10 14 -6 M-10 -13 L-12 2 M0 -16 V2 M10 -13 L12 2" fill="none" stroke="#8a6238" stroke-width="1.4"/><path d="M12 0 Q24 2 24 6 Q16 6 10 4 Z" fill="${G("#b88a5a")}" ${O2}/><circle cy="-16" r="2.4" fill="${G("#8a6238")}"/></g>`,
  magnify:()=>`<path d="M-22 14 L-36 30" stroke="#7a4b26" stroke-width="4.4" stroke-linecap="round"/><circle cx="-16" cy="6" r="10" fill="#d9f2ff" fill-opacity=".55" stroke="${G("#ffd45c")}" stroke-width="3.6"/><path d="M-21 2 Q-18 -1 -14 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  butler:()=>`<g transform="translate(12 -30) rotate(-6)"><path d="M-10 0 Q-10 -15 0 -15 Q10 -15 10 0 Z" fill="${G("#2b2b45")}" ${O2}/><rect x="-16" y="-2" width="32" height="5" rx="2.5" fill="${G("#2b2b45")}" ${O2}/></g><path d="M6 -2 L-4 -8 V4 Z M6 -2 L16 -8 V4 Z" fill="${G("#2b2b45")}" ${O2}/><circle cx="6" cy="-2" r="2.6" fill="${G("#2b2b45")}" ${O2}/>`,
  qmark:()=>`<g transform="translate(-30 -26) rotate(-12)"><text x="0" y="0" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="26" fill="${G("#ffe066")}" stroke="${INK}" stroke-width="1.6">?</text></g><path d="M5 -25 Q17 -31 29 -25 Q30 -18 22 -17 Q17 -21 12 -17 Q4 -18 5 -25 Z" fill="${G("#2b2b45")}" ${O2}/><ellipse cx="17" cy="-21" rx="3" ry="2.4" fill="#fff" opacity=".9"/>`,
  visor:()=>`<g transform="translate(12 -30)"><path d="M-14 2 Q0 -6 14 2 L13 5 Q0 -2 -13 5 Z" fill="${G("#3fb86a")}" ${O2}/><path d="M6 2 Q18 -2 28 6 Q18 8 8 6 Z" fill="#3fb86a" fill-opacity=".75" ${O2}/></g>`,
  money:()=>`<g transform="translate(-30 10) rotate(-14)">${[0,1,2].map(i=>`<rect x="-10" y="${-i*4}" width="20" height="10" rx="2" fill="${G(["#9be7a6","#ffe066","#9fdcff"][i])}" ${O2}/>`).join("")}<circle cx="0" cy="-3" r="2.6" fill="none" stroke="#3f9d3a" stroke-width="1.4"/></g>`,
  coinslot:()=>`<rect x="-10" y="-11" width="14" height="3.4" rx="1.7" fill="#c0567a"/><g transform="translate(-3 -19)"><circle r="6" fill="${G("#ffd45c")}" ${O2}/><circle r="3.4" fill="none" stroke="#e0a526" stroke-width="1.4"/></g>`,
  roadcap:()=>`<g transform="translate(12 -30) rotate(-8)"><path d="M-14 2 Q-14 -14 0 -14 Q14 -14 14 2 Z" fill="${G("#e8423a")}" ${O2}/><path d="M8 0 Q20 -2 28 4 Q18 6 8 4 Z" fill="${G("#e8423a")}" ${O2}/><circle cy="-14" r="2.2" fill="#fff"/></g>`,
  propeller:()=>`<g transform="translate(12 -30)"><path d="M-14 2 Q-14 -14 0 -14 Q14 -14 14 2 Z" fill="${G("#4fb3ff")}" ${O2}/><path d="M-14 -2 Q0 -6 14 -2" stroke="#ffe066" stroke-width="3" fill="none"/><path d="M0 -14 V-19" stroke="${INK}" stroke-width="2"/><path d="M0 -20 Q-12 -26 -16 -20 Q-10 -18 0 -20 Q12 -26 16 -20 Q10 -18 0 -20 Z" fill="${G("#ff6fa6")}" ${O2}/></g>`,
  whee:()=>`<path d="M-34 -6 H-50 M-32 6 H-52 M-34 18 H-46" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".9"/><path d="M0 -6 Q12 -1 26 -6 L26 0 Q12 6 0 0 Z" fill="${G("#ffe066")}" ${O2}/><path d="M2 -2 Q-10 -6 -18 -2 L-16 4 Q-8 2 0 4 Z" fill="${G("#ffe066")}" ${O2}/>`,
  medal:()=>`<path d="M2 -6 L8 8 M18 -6 L12 8" stroke="#e8423a" stroke-width="4"/><circle cx="10" cy="13" r="6.4" fill="${G("#ffd45c")}" ${O2}/><path d="M10 9.6 L11 12 L13.4 12.2 L11.6 13.8 L12.2 16.2 L10 15 L7.8 16.2 L8.4 13.8 L6.6 12.2 L9 12 Z" fill="#fff6c9"/>`
});
/* The Raccoon lost its dice all over Board Game Land. Every duck you find gives one back. */
function diceIcon(s=1){ return `<g transform="scale(${s})"><rect x="-11" y="-11" width="22" height="22" rx="5" fill="${G("#ffffff")}" ${O2}/>${[[-5,-5],[5,5],[0,0],[5,-5],[-5,5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2" fill="#e8423a"/>`).join("")}</g>`; }
function toyRaccoon(done){
  const T="M-18 4 Q-34 2 -40 -12 Q-44 -24 -36 -32";
  return `<path d="${T}" fill="none" stroke="${G("#a7adb8")}" stroke-width="13" stroke-linecap="round"/><path d="${T}" fill="none" stroke="#3d4048" stroke-width="13.4" stroke-dasharray="5 7" stroke-dashoffset="-3"/><circle cx="-36" cy="-32" r="6.4" fill="#3d4048"/>
  ${[-14,-5,7,16].map(x=>`<rect x="${x-3.5}" y="10" width="7" height="15" rx="3.4" fill="${G("#5b6170")}" ${O2}/>`).join("")}
  <ellipse cx="0" cy="5" rx="23" ry="15" fill="${G("#a7adb8")}" ${O}/><ellipse cx="4" cy="10" rx="13" ry="8" fill="${G("#e7e9ee")}" ${O2}/><ellipse cx="-9" cy="-2" rx="7" ry="3" fill="#fff" opacity=".45"/>
  <path d="M8 -26 L6 -40 L18 -30 Z M26 -30 L34 -40 L34 -25 Z" fill="${G("#a7adb8")}" ${O2}/><path d="M9 -29 L8 -36 L14 -31 Z M28 -30 L32 -36 L32 -28 Z" fill="#5b6170"/>
  <ellipse cx="20" cy="-16" rx="16" ry="14" fill="${G("#a7adb8")}" ${O}/>
  <path d="M5 -20 Q12 -27 20 -21 Q28 -27 35 -19 Q33 -12 27 -13 Q21 -17 15 -13 Q8 -12 5 -20 Z" fill="${G("#3d4048")}"/>
  <path d="M7 -24 Q13 -28 19 -24 M22 -24 Q28 -28 33 -22" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
  <circle cx="14" cy="-18" r="2.8" fill="#fff"/><circle cx="14.6" cy="-18.4" r="1.6" fill="#1a1a1a"/><circle cx="27" cy="-18" r="2.8" fill="#fff"/><circle cx="27.6" cy="-18.4" r="1.6" fill="#1a1a1a"/>
  <ellipse cx="28" cy="-8" rx="9" ry="6.4" fill="${G("#f4f5f8")}" ${O2}/><ellipse cx="35" cy="-10" rx="3.2" ry="2.4" fill="#1a1a1a"/><path d="M27 -5 Q30 -2 33 -4" stroke="#5b6170" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="18" cy="-8" rx="3" ry="1.8" fill="#ff8fb1" opacity=".6"/>
  ${done?crownAt(20,-31):`<g transform="translate(34 8) rotate(-12)">${diceIcon(.6)}</g>`}`;
}
toyRaccoon=soften(toyRaccoon);
/* Scenery pieces for Board Game Land. */
function spinWheel(r,n,cols,nums){ let s=""; for(let i=0;i<n;i++){ const a0=i*2*Math.PI/n-Math.PI/2, a1=(i+1)*2*Math.PI/n-Math.PI/2, am=(a0+a1)/2;
  s+=`<path d="M0 0 L${(r*Math.cos(a0)).toFixed(1)} ${(r*Math.sin(a0)).toFixed(1)} A${r} ${r} 0 0 1 ${(r*Math.cos(a1)).toFixed(1)} ${(r*Math.sin(a1)).toFixed(1)} Z" fill="${cols[i%cols.length]}" stroke="#fff" stroke-width="${r>20?1.6:1}"/>`;
  if(nums) s+=`<text x="${(r*.72*Math.cos(am)).toFixed(1)}" y="${(r*.72*Math.sin(am)+3.4).toFixed(1)}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10" fill="${INK}">${i+1}</text>`; }
  return s; }
const WHEELC=["#ff6fa6","#ffcb2f","#4fb3ff","#7fd04e","#b48cff","#ff8a3d"];
const ladderArt=(x1,y1,x2,y2,w=12,c="#c98a52")=>{ const dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy), ux=-dy/L*w/2, uy=dx/L*w/2, n=Math.floor(L/12);
  let s=`<path d="M${(x1+ux).toFixed(1)} ${(y1+uy).toFixed(1)} L${(x2+ux).toFixed(1)} ${(y2+uy).toFixed(1)} M${(x1-ux).toFixed(1)} ${(y1-uy).toFixed(1)} L${(x2-ux).toFixed(1)} ${(y2-uy).toFixed(1)}" stroke="${c}" stroke-width="${w>20?6:3.4}" stroke-linecap="round"/>`;
  for(let i=1;i<n;i++){ const t=i/n, x=x1+dx*t, y=y1+dy*t; s+=`<path d="M${(x+ux).toFixed(1)} ${(y+uy).toFixed(1)} L${(x-ux).toFixed(1)} ${(y-uy).toFixed(1)}" stroke="${c}" stroke-width="${w>20?4.4:2.4}"/>`; }
  return s; };
const BOXICON={
  mystery:`<circle r="10" fill="#d9f2ff" stroke="#ffd45c" stroke-width="3.6"/><path d="M7 7 L15 15" stroke="#7a4b26" stroke-width="4.4" stroke-linecap="round"/><text y="5" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="14" fill="#5a3790">?</text>`,
  lucky:`<path d="M-13 1 L0 -12 L13 1 V13 H-13 Z" fill="#3fb86a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><rect x="-4" y="4" width="8" height="9" fill="#fff"/><circle cx="16" cy="8" r="6" fill="#ffd45c" stroke="#e0a526" stroke-width="1.4"/>`,
  spinner:`<g>${spinWheel(13,6,WHEELC)}</g><circle r="3" fill="#fff" stroke="${INK}" stroke-width="1.2"/><path d="M0 0 L8 -8" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`,
  ladders:`<path d="M-8 -13 V13 M8 -13 V13 M-8 -6 H8 M-8 1 H8 M-8 8 H8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M12 -12 Q22 -2 12 6 Q4 12 14 14" stroke="#ffe066" stroke-width="4" fill="none" stroke-linecap="round"/>`};
/* A game box on the shelf. It's a door: tap it to jump into that game. */
const gameBox=(x,y,c,label,icon)=>`<g transform="translate(${x} ${y})"><rect x="3" y="4" width="100" height="62" rx="6" fill="#4a2a16" opacity=".5"/><rect width="100" height="62" rx="6" fill="${G(c)}" ${O}/><rect x="4" y="4" width="92" height="54" rx="4" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>
  <g transform="translate(50 25)">${icon}</g><text x="50" y="54" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11.5" letter-spacing=".6" fill="#fff" stroke="${INK}" stroke-width="2.6" paint-order="stroke">${label}</text></g>`;

/* Slides and Ladders on tall screens: more wall above the board and more floor below it, with game bits on both,
   so a phone held upright is not mostly empty. Wide screens never see these. */
const gPawn=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="10" rx="11" ry="3.4" fill="#173A5E" opacity=".18"/><path d="M-8 10 Q-8 -2 0 -4 Q8 -2 8 10 Z" fill="${G(c)}" ${O2}/><circle cy="-8" r="6" fill="${G(c)}" ${O2}/></g>`;
const gCard=(x,y,rot,c)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-13" y="-18" width="26" height="36" rx="4" fill="#fff" ${O2}/><rect x="-9" y="-14" width="18" height="28" rx="2" fill="${c}" opacity=".85"/><circle r="5" fill="#fff" opacity=".9"/></g>`;
const gPlaque=(x,y,w,c,label)=>`<g transform="translate(${x} ${y})"><path d="M${-w/2+10} -22 V-40 M${w/2-10} -22 V-40" stroke="#7a4b26" stroke-width="2"/><rect x="${-w/2+2}" y="-19" width="${w}" height="40" rx="9" fill="#7a4b26" opacity=".25"/><rect x="${-w/2}" y="-22" width="${w}" height="40" rx="9" fill="${G(c)}" ${O}/><rect x="${-w/2+4}" y="-18" width="${w-8}" height="32" rx="6" fill="none" stroke="#fff" stroke-width="1.6" opacity=".6"/><text y="6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="19" fill="#fff" stroke="${INK}" stroke-width="3" paint-order="stroke">${label}</text></g>`;
const gFrame=(x,y,inner)=>`<g transform="translate(${x} ${y})"><rect x="-27" y="-27" width="58" height="58" rx="5" fill="#7a4b26" opacity=".22"/><rect x="-29" y="-30" width="58" height="58" rx="5" fill="${G("#c98a52")}" ${O}/><rect x="-23" y="-24" width="46" height="46" rx="2" fill="#fff6dc"/>${inner}</g>`;
const gBunting=y=>`<path d="M-4 ${y} Q100 ${y+22} 200 ${y+4} Q300 ${y+22} 404 ${y}" fill="none" stroke="#7a4b26" stroke-width="2"/>${[16,46,76,106,136,166,236,266,296,326,356,386].map((x,i)=>{ const u=x<200?x/200:(x-200)/200, yy=y+(1-Math.abs(1-2*u))*13+2; return `<path d="M${x-10} ${yy.toFixed(1)} L${x+10} ${yy.toFixed(1)} L${x} ${(yy+18).toFixed(1)} Z" fill="${WHEELC[i%WHEELC.length]}" stroke="#fff" stroke-width="1"/>`; }).join("")}`;
const slidesUp=()=>`<g ${N}><rect x="-400" y="-900" width="1200" height="902" fill="#ffe9b0"/>
  ${gBunting(-222)}
  ${gFrame(84,-136,`<g transform="translate(0 -1) rotate(-10)">${diceIcon(1.3)}</g>`)}${gFrame(318,-136,gPawn(0,2,"#4fb3ff",1.5))}
  ${gPlaque(98,-46,150,"#ff6fa6","SLIDES")}${gPlaque(318,-46,140,"#ff8a3d","LADDERS")}</g>`;
const slidesDown=()=>`<g ${N}><rect x="-400" y="308" width="1200" height="700" fill="#4fb3a0"/>
  <ellipse cx="200" cy="430" rx="150" ry="70" fill="#3f9c8b"/><ellipse cx="200" cy="430" rx="132" ry="58" fill="none" stroke="#9fe0d2" stroke-width="3" stroke-dasharray="10 9" opacity=".7"/>
  ${gPawn(70,350,"#4fb3ff",1.7)}${gPawn(112,372,"#ffcb2f",1.7)}
  <g transform="translate(318 352) rotate(16)">${diceIcon(1.6)}</g><g transform="translate(352 386) rotate(-12)">${diceIcon(1.3)}</g>
  ${gCard(176,424,-22,"#ff6fa6")}${gCard(200,418,-2,"#4fb3ff")}${gCard(224,426,20,"#7fd04e")}
  <g transform="translate(92 482)"><ellipse cy="5" rx="50" ry="22" fill="#173A5E" opacity=".16"/><g transform="scale(1 .46)"><circle r="46" fill="#fff" ${O}/>${spinWheel(42,6,WHEELC,false)}<circle r="7" fill="#fff" ${O2}/><path d="M0 0 L26 -22" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g></g>
  ${gPawn(300,470,"#7fd04e",1.7)}${gPawn(338,498,"#b48cff",1.7)}
  <g transform="translate(206 528) rotate(-18)">${diceIcon(1.5)}</g></g>`;

/* The other four Board Game Land scenes on tall screens. These keep the normal edge stretch for the wall, sky and
   ground, and add small pieces on top of it. Each piece must stay under 300 wide and 120 tall, or the stretch
   code treats it as background and hides it past the edge. */
const gBuntingHalves=y=>`<path d="M-4 ${y} Q100 ${y+22} 200 ${y+4}" fill="none" stroke="#7a4b26" stroke-width="2"/><path d="M200 ${y+4} Q300 ${y+22} 404 ${y}" fill="none" stroke="#7a4b26" stroke-width="2"/>${[16,46,76,106,136,166,236,266,296,326,356,386].map((x,i)=>{ const u=x<200?x/200:(x-200)/200, yy=y+(1-Math.abs(1-2*u))*13+2; return `<path d="M${x-10} ${yy.toFixed(1)} L${x+10} ${yy.toFixed(1)} L${x} ${(yy+18).toFixed(1)} Z" fill="${WHEELC[(i+3)%WHEELC.length]}" stroke="#fff" stroke-width="1"/>`; }).join("")}`;
const gPlanks=(ys,c)=>ys.map(y=>`<path d="M-2 ${y} H200" stroke="${c}" stroke-width="1.6" opacity=".35"/><path d="M200 ${y} H402" stroke="${c}" stroke-width="1.6" opacity=".35"/>`).join("");
const gShelf=(x,y,w)=>`<rect x="${x+2}" y="${y+3}" width="${w}" height="8" rx="3" fill="#7a4b26" opacity=".25"/><rect x="${x}" y="${y}" width="${w}" height="8" rx="3" fill="${G("#b0703f")}" ${O}/><path d="M${x+14} ${y+8} l8 12 M${x+w-14} ${y+8} l-8 12" stroke="#7a4b26" stroke-width="3" stroke-linecap="round"/>`;
const gMiniBox=(x,y,w,h,c)=>`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" rx="3" fill="${G(c)}" ${O2}/><rect x="${x+4}" y="${y-h+3}" width="${w-8}" height="${h-6}" rx="2" fill="none" stroke="#fff" stroke-width="1.4" opacity=".6"/>`;
const gCup=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10 -24 H10 Q10 -8 0 -6 Q-10 -8 -10 -24 Z" fill="${G("#ffd45c")}" ${O2}/><path d="M-10 -20 Q-17 -20 -15 -13 Q-13 -10 -8 -12 M10 -20 Q17 -20 15 -13 Q13 -10 8 -12" fill="none" stroke="#e0a526" stroke-width="2"/><rect x="-2" y="-6" width="4" height="5" fill="${G("#ffd45c")}" ${O2}/><rect x="-8" y="-1" width="16" height="5" rx="2" fill="${G("#c98a52")}" ${O2}/></g>`;
const gDomino=(x,y,rot,a,b)=>{ const pip=(n,oy)=>[[0,0],[-4,-4],[4,4],[4,-4],[-4,4],[-4,0],[4,0]].slice(n%2?0:1,n%2?n:n+1).map(([px,py])=>`<circle cx="${px}" cy="${py+oy}" r="1.7" fill="#fff"/>`).join("");
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-9" y="-18" width="18" height="36" rx="4" fill="${G("#2b2b45")}" ${O2}/><path d="M-6 0 H6" stroke="#fff" stroke-width="1.4" opacity=".7"/>${pip(a,-9)}${pip(b,9)}</g>`; };
const gCheckers=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-70 26 L-46 -26 H46 L70 26 Z" fill="#173A5E" opacity=".16" transform="translate(3 5)"/><path d="M-70 26 L-46 -26 H46 L70 26 Z" fill="${G("#fff3c4")}" ${O}/>${[0,1,2,3].map(r=>[0,1,2,3,4,5].map(c=>{ if((r+c)%2) return ""; const y0=-26+r*13, y1=y0+13, w0=46+24*(r/4), w1=46+24*((r+1)/4), f=i=>-1+i/3; return `<path d="M${(f(c)*w0).toFixed(1)} ${y0} L${(f(c+1)*w0).toFixed(1)} ${y0} L${(f(c+1)*w1).toFixed(1)} ${y1} L${(f(c)*w1).toFixed(1)} ${y1} Z" fill="#e8423a" opacity=".85"/>`; }).join("")).join("")}${[[-30,-12,"#2b2b45"],[8,2,"#2b2b45"],[34,14,"#fff"],[-12,16,"#fff"]].map(([cx,cy,c])=>`<ellipse cx="${cx}" cy="${cy}" rx="7" ry="4.4" fill="${c}" stroke="#173A5E" stroke-opacity=".35" stroke-width="1.2"/>`).join("")}</g>`;
const gCoin=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse rx="9" ry="4.6" fill="${G("#ffd45c")}" stroke="#e0a526" stroke-width="1.4"/><ellipse rx="5" ry="2.2" fill="none" stroke="#e0a526" stroke-width="1"/></g>`;
const gCoins=(x,y,n,s=1)=>Array.from({length:n},(_,i)=>gCoin(x,y-i*4*s,s)).join("");
const gBill=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-20" y="-10" width="40" height="20" rx="3" fill="${G("#9be7a6")}" ${O2}/><rect x="-16" y="-6" width="32" height="12" rx="2" fill="none" stroke="#3fb86a" stroke-width="1.4"/><circle r="5" fill="#3fb86a" opacity=".6"/></g>`;
const gHouse=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="9" rx="15" ry="4" fill="#173A5E" opacity=".14"/><path d="M-11 8 V-5 L0 -15 L11 -5 V8 Z" fill="${G(c)}" ${O2}/><rect x="-3" y="-1" width="6" height="9" rx="1" fill="#fff" opacity=".7"/></g>`;
const gBalloon=(x,y,c,s=1,mark="")=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 20 L-5 34 M9 20 L5 34" stroke="#7a4b26" stroke-width="1.4"/><path d="M0 -26 Q24 -26 24 -2 Q24 14 8 22 H-8 Q-24 14 -24 -2 Q-24 -26 0 -26 Z" fill="${G(c)}" ${O}/><path d="M0 -26 Q10 -2 6 22 M0 -26 Q-10 -2 -6 22" fill="none" stroke="#fff" stroke-width="2" opacity=".55"/><rect x="-7" y="34" width="14" height="10" rx="2" fill="${G("#c98a52")}" ${O2}/>${mark}</g>`;
const gBird=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-9 0 Q-5 -7 0 0 Q5 -7 9 0" fill="none" stroke="#3d5a80" stroke-width="2.2" stroke-linecap="round"/>`;
const gKite=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 22 q-10 14 2 26 q10 12 -2 26" fill="none" stroke="#7a4b26" stroke-width="1.4"/><path d="M0 -24 L16 0 L0 22 L-16 0 Z" fill="${G(c)}" ${O2}/><path d="M0 -24 V22 M-16 0 H16" stroke="#fff" stroke-width="1.6" opacity=".6"/>${[[1,40,"#ffe066"],[3,58,"#7fd04e"]].map(([bx,by,bc])=>`<path d="M${bx-6} ${by-3} L${bx+6} ${by+3} L${bx+6} ${by-3} L${bx-6} ${by+3} Z" fill="${bc}"/>`).join("")}</g>`;
const gTree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-4" width="6" height="16" fill="#8a5a33"/><circle cy="-14" r="14" fill="${G("#4fae3f")}" ${O2}/></g>`;
const gFlower=(x,y,c)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<circle cx="${(4.4*Math.cos(a*Math.PI/180)).toFixed(1)}" cy="${(4.4*Math.sin(a*Math.PI/180)).toFixed(1)}" r="3.2" fill="${c}"/>`).join("")}<circle r="2.4" fill="#ffe066"/></g>`;
const gTuft=(x,y,c="#4f9a3f")=>`<path d="M${x-6} ${y} q2 -9 4 -1 q1 -11 4 0 q2 -8 4 1 Z" fill="${c}"/>`;
const gEyes=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-7" rx="5" ry="6.4" fill="#ffe066"/><ellipse cx="7" rx="5" ry="6.4" fill="#ffe066"/><ellipse cx="-6" cy="1" rx="1.8" ry="3.6" fill="#1a2a22"/><ellipse cx="8" cy="1" rx="1.8" ry="3.6" fill="#1a2a22"/></g>`;
const gWeb=(x,y,f)=>`<g transform="translate(${x} ${y}) scale(${f} 1)" fill="none" stroke="#cfe6da" stroke-width="1.4" opacity=".55"><path d="M0 0 L62 0 M0 0 L54 30 M0 0 L30 54 M0 0 L0 62"/><path d="M22 0 Q22 10 19 11 Q14 18 11 19 Q8 22 0 22 M42 0 Q42 18 37 20 Q28 34 20 37 Q16 42 0 42"/></g>`;
const gQ=(x,y,s,o=.28)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="${s}" fill="#9fd6bd" opacity="${o}">?</text>`;
const gFoot=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(.8)" opacity=".45"><path d="M0 0 L-6 -10 M0 0 L0 -12 M0 0 L6 -10" stroke="#2a0f10" stroke-width="3.4" stroke-linecap="round"/></g>`;
const gMagnify=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 16 V44" stroke="#5a3520" stroke-width="7" stroke-linecap="round"/><circle r="17" fill="#cfefff" opacity=".55"/><circle r="17" fill="none" stroke="${G("#ffd45c")}" stroke-width="5"/><path d="M-9 -6 Q-4 -12 4 -11" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`;
const gKey=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><circle r="7" fill="none" stroke="#ffd45c" stroke-width="3.4"/><path d="M7 0 H30 M22 0 V7 M28 0 V6" stroke="#ffd45c" stroke-width="3.4" stroke-linecap="round"/></g>`;
const gNote=(x,y,rot)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-16 -12 H16 V8 L10 13 L4 9 L-3 13 L-9 9 L-16 13 Z" fill="${G("#fff3c4")}" ${O2}/><path d="M-10 -5 H10 M-10 1 H4" stroke="#c9b48a" stroke-width="2" stroke-linecap="round"/></g>`;
const gRoad=(d)=>`<path d="${d}" fill="none" stroke="#fff" stroke-width="34"/><path d="${d}" fill="none" stroke="#ffe066" stroke-width="28"/><path d="${d}" fill="none" stroke="#ff8fd1" stroke-width="28" stroke-dasharray="14 28"/><path d="${d}" fill="none" stroke="#7fd6ff" stroke-width="28" stroke-dasharray="14 28" stroke-dashoffset="-14"/>`;
const gameTall={
 room:()=>`<g ${N}>${gBuntingHalves(-212)}
  ${gFrame(84,-140,`<g transform="scale(.5)"><circle r="40" fill="#fff" ${O2}/>${spinWheel(37,6,WHEELC,false)}<circle r="6" fill="#fff"/></g>`)}${gFrame(318,-140,gCup(1,12,1.5))}
  ${gShelf(22,-44,130)}${gMiniBox(34,-44,40,16,"#7a4fe0")}${gMiniBox(40,-60,32,13,"#3fb86a")}${gCup(108,-48,1.2)}<g transform="translate(134 -56) rotate(8)">${diceIcon(.9)}</g>
  ${gShelf(248,-44,130)}${gPawn(268,-58,"#e8423a",1.2)}${gPawn(292,-58,"#4fb3ff",1.2)}${gPawn(316,-58,"#ffcb2f",1.2)}${gMiniBox(334,-44,36,20,"#ff8a3d")}
  ${gPlanks([330,366,410,462,522],"#8a5a33")}
  ${gCheckers(200,372)}
  ${gDomino(84,348,-24,3,5)}${gDomino(110,362,62,2,4)}${gDomino(70,378,10,6,1)}
  ${gPawn(308,344,"#7fd04e",1.6)}${gPawn(336,366,"#b48cff",1.6)}
  ${gCard(110,458,-24,"#ffcb2f")}${gCard(134,452,-4,"#ff6fa6")}${gCard(158,460,18,"#4fb3ff")}
  <g transform="translate(284 452) rotate(14)">${diceIcon(1.6)}</g><g transform="translate(318 478) rotate(-16)">${diceIcon(1.3)}</g>
  ${gPawn(96,530,"#4fb3ff",1.5)}${gDomino(306,536,-70,5,2)}</g>`,
 mansion:()=>`<g ${N}>${gWeb(0,-284,1)}${gWeb(400,-284,-1)}
  ${gQ(70,-150,64)}${gQ(330,-176,48,.22)}${gQ(300,-40,40,.2)}${gQ(110,-46,34,.18)}
  ${gEyes(64,-92,1.2)}${gEyes(336,-112,1)}${gEyes(196,-28,.8)}${gEyes(286,-208,.8)}${gEyes(120,-214,.9)}
  ${[[136,318,-150],[120,342,-176],[128,368,-150],[112,394,-178],[124,422,-146],[142,448,-128],[166,468,-112],[194,480,-100],[224,486,-84],[254,484,-70]].map(([x,y,r])=>gFoot(x,y,r)).join("")}
  ${gMagnify(268,372,-36)}${gNote(196,352,-10)}${gQ(196,358,13,.9)}
  ${gKey(88,470,24)}${gNote(300,454,14)}${spark(318,438,.6,"#fff6c9")}
  ${gPawn(34,360,"#d8344f",1.5)}${gPawn(350,476,"#7a4fe0",1.5)}<g transform="translate(76 520) rotate(-14)">${diceIcon(1.3)}</g></g>`,
 lane:()=>`<g ${N}>${sun(330,-196)}${cloud(40,-150,.9)}${cloud(230,-96,.7)}${cloud(120,-226,.6)}${cloud(300,-30,.5)}
  ${gBalloon(110,-70,"#ff6fa6",1.3,`<text y="6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="22" fill="#fff" stroke="${INK}" stroke-opacity=".4" stroke-width="2.4" paint-order="stroke">$</text>`)}
  ${gBird(214,-176,1.1)}${gBird(238,-162,.8)}${gBird(60,-36,.9)}${gCoin(180,-40,1.1)}${gCoin(206,-58,.9)}${gCoin(160,-18,.8)}
  ${[0,1,2,3,4].map(i=>`<rect x="${40+i*64}" y="${326+(i%2)*4}" width="56" height="40" rx="4" fill="#fbfff4" stroke="#7a9a6a" stroke-width="1.6"/><rect x="${40+i*64}" y="${326+(i%2)*4}" width="56" height="10" rx="3" fill="${["#ff6fa6","#7fd6ff","#ffd45c","#3fb86a","#ff8a3d"][i]}" stroke="#7a9a6a" stroke-width="1.6"/>`).join("")}
  ${gHouse(68,352,"#3fb86a",1.2)}${gHouse(196,350,"#e8423a",1.4)}${gPawn(324,348,"#4fb3ff",1.3)}
  ${gBill(92,420,-14)}${gBill(118,432,10)}${gCoins(180,440,4,1.3)}${gCoins(210,446,2,1.3)}
  <g transform="translate(296 428) rotate(12)">${diceIcon(1.6)}</g>${gHouse(254,470,"#3fb86a",1.5)}${gHouse(290,486,"#3fb86a",1.5)}
  ${gHouse(110,500,"#e8423a",1.8)}${gCoins(170,520,3,1.2)}${gBill(226,536,-8)}${gPawn(330,540,"#ffcb2f",1.4)}</g>`,
 road:()=>`<g ${N}>${cloud(30,-60,.9)}${cloud(250,-130,.8)}${cloud(90,-214,.6)}${cloud(300,-232,.5)}
  ${gBalloon(120,-128,"#ff8a3d",1.3)}${gBalloon(326,-40,"#b48cff",.9)}${gKite(226,-92,"#e8423a")}
  ${gBird(180,-196,1.1)}${gBird(204,-182,.8)}${gBird(40,-150,.9)}${gBird(330,-170,.9)}
  ${gRoad("M150 310 Q146 350 176 384")}${gRoad("M176 384 Q214 426 196 464")}${gRoad("M196 464 Q178 502 204 540")}${gRoad("M204 540 Q226 572 214 610")}
  ${gTree(70,356,1.5)}${gTree(318,372,1.7)}${gTree(104,486,1.4)}${gTree(300,500,1.5)}
  ${gHouse(266,420,"#ffe3f4",1.6)}${gHouse(92,420,"#fff3c4",1.4)}
  ${[[36,340,"#ff6fa6"],[250,346,"#fff"],[344,440,"#ffe066"],[60,452,"#fff"],[330,548,"#ff6fa6"],[130,548,"#ffe066"],[260,560,"#fff"]].map(([x,y,c])=>gFlower(x,y,c)).join("")}
  ${[[130,336],[290,338],[40,400],[356,400],[230,470],[60,520],[350,500],[150,580]].map(([x,y])=>gTuft(x,y)).join("")}
  ${gPawn(178,372,"#e8423a",1.2)}<g transform="translate(248 520) rotate(-12)">${diceIcon(1.3)}</g></g>`};
