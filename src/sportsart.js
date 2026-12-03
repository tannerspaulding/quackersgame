/* ---------- Badgers Get Sporty: things ducks wear, the Coach Badger helper and its whistles ----------
   A made-up sports complex. Every name, costume and picture here is our own. */
const spWhistle=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-6 -3 H6 Q10 -3 10 2 Q10 7 4 7 H-2 Q-6 7 -6 3 Z" fill="${G("#c9cfe0")}" ${O2}/><rect x="-11" y="-3" width="6" height="5" rx="1" fill="${G("#c9cfe0")}" ${O2}/><circle cx="4" cy="2" r="2" fill="#8a94a8"/></g>`;
Object.assign(ACC,{
  spbun:()=>`<path d="M-30 6 Q-30 22 -6 24 Q20 24 24 10 Q12 16 -4 15 Q-22 14 -30 6 Z" fill="${G("#e8a868")}" ${O2}/><path d="M-22 12 q4 -4 8 0 t8 0 t8 0 t8 0" fill="none" stroke="#ffd23f" stroke-width="2.6" stroke-linecap="round"/>`,
  spref:()=>`<path d="M-24 0 Q-4 -9 18 -3 Q26 6 20 15 Q0 25 -22 19 Q-30 10 -24 0 Z" fill="${G("#ffffff")}" ${O2}/><g fill="#2b2b2b" opacity=".85"><path d="M-17 -2 L-14 21 L-9 22 L-12 -4 Z"/><path d="M-5 -6 L-3 23 L2 23 L0 -6 Z"/><path d="M7 -5 L9 21 L13 19 L12 -4 Z"/></g><path d="M14 -3 Q8 4 6 10" fill="none" stroke="#2b2b2b" stroke-width="1.4"/>${spWhistle(10,12,.8)}`,
  spgloves:()=>`<g transform="translate(-32 2)"><path d="M-8 -10 Q-10 -18 -4 -18 Q0 -22 4 -17 Q10 -18 9 -10 Q12 -2 6 6 H-6 Q-12 -2 -8 -10 Z" fill="${G("#3fb86a")}" ${O2}/><rect x="-6" y="4" width="12" height="5" rx="2" fill="${G("#ffffff")}" ${O2}/></g><g transform="translate(36 8)"><path d="M-8 -10 Q-10 -18 -4 -18 Q0 -22 4 -17 Q10 -18 9 -10 Q12 -2 6 6 H-6 Q-12 -2 -8 -10 Z" fill="${G("#3fb86a")}" ${O2}/></g>`,
  spband:()=>`<path d="M-2 -25 Q12 -32 27 -24 L27 -19 Q12 -27 -3 -20 Z" fill="${G("#ff5c5c")}" ${O2}/><path d="M-3 -22 L-10 -14 M-3 -21 L-12 -18" stroke="#ff5c5c" stroke-width="2.4" stroke-linecap="round"/>`,
  sppoms:()=>`${[[-34,4,"#ff5c8a"],[40,-6,"#2f6fd6"]].map(([x,y,c])=>`<g transform="translate(${x} ${y})">${[0,40,80,120,160,200,240,280,320].map(a=>`<path d="M0 0 L${(Math.cos(a/57.3)*13).toFixed(1)} ${(Math.sin(a/57.3)*13).toFixed(1)}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join("")}<circle r="6" fill="${c}"/></g>`).join("")}<path d="M-2 -25 Q12 -32 27 -24" fill="none" stroke="#ffcb2f" stroke-width="3"/><g transform="translate(4 -33)"><path d="M0 0 L-8 -5 V5 Z M0 0 L8 -5 V5 Z" fill="${G("#ffcb2f")}" ${O2}/></g>`,
  spjersey:()=>`<path d="M-24 0 Q-4 -9 18 -3 Q26 6 20 15 Q0 25 -22 19 Q-30 10 -24 0 Z" fill="${G("#7a54c8")}" ${O2}/><text x="-2" y="16" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="13" fill="#ffcb2f">23</text>`,
  spball:()=>`<g transform="translate(-34 -4)"><circle r="11" fill="${G("#ff8a3d")}" ${O2}/><path d="M-11 0 H11 M0 -11 V11 M-8 -8 Q-2 0 -8 8 M8 -8 Q2 0 8 8" fill="none" stroke="#6a3d1f" stroke-width="1.3"/></g>`,
  spseams:()=>`<g fill="none" stroke="#6a3d1f" stroke-width="1.8" opacity=".8"><path d="M-26 6 H22"/><path d="M-2 -10 Q-8 6 -2 22"/><path d="M-18 -6 Q-10 6 -18 18"/><path d="M14 -6 Q8 6 14 18"/><path d="M-3 -32 Q2 -17 -3 -2"/><path d="M4 -17 H27"/></g>`,
  spvisor:()=>`<path d="M-2 -25 Q12 -32 27 -24 L27 -21 Q12 -28 -2 -22 Z" fill="${G("#ffffff")}" ${O2}/><path d="M10 -26 Q30 -30 40 -20 Q28 -22 12 -21 Z" fill="${G("#e0483a")}" ${O2}/>`,
  spfloat:()=>`<g transform="translate(-34 8) rotate(-12)"><rect x="-6" y="-16" width="12" height="32" rx="6" fill="${G("#ff5c5c")}" ${O2}/><path d="M-6 -6 H6 M-6 6 H6" stroke="#ffffff" stroke-width="3"/></g>${spWhistle(8,12,.7)}`,
  spcap:()=>`<path d="M-3 -21 Q2 -38 14 -34 Q24 -34 27 -22 Q14 -30 -3 -21 Z" fill="${G("#2fb8a6")}" ${O2}/><circle cx="6" cy="-30" r="2" fill="#fff" opacity=".6"/>`,
  spdrops:()=>`<g fill="#6fc3ff" stroke="${INK}" stroke-opacity=".25" stroke-width=".8">${[[-38,-20,4],[44,-30,3.4],[-30,24,3],[46,12,4],[-44,0,2.6],[30,-44,2.8]].map(([x,y,r])=>`<path d="M${x} ${y-r*1.6} Q${x+r} ${y} ${x} ${y+r} Q${x-r} ${y} ${x} ${y-r*1.6} Z"/>`).join("")}</g>`,
  spsock:()=>`<g transform="translate(10 -32) rotate(12)"><path d="M-8 4 V-14 H6 V-2 Q16 -2 16 6 Q16 12 8 12 H-2 Q-8 12 -8 4 Z" fill="${G("#ffffff")}" ${O2}/><path d="M-8 -10 H6 M-8 -6 H6" stroke="#ff5c5c" stroke-width="2"/></g>`,
  spstink:()=>`<g fill="none" stroke="#8fd16a" stroke-width="2.6" stroke-linecap="round" opacity=".9"><path d="M-30 -10 q-6 -6 0 -12 t0 -12"/><path d="M40 -10 q-6 -6 0 -12 t0 -12"/><path d="M-20 -38 q-6 -6 0 -12"/></g>`,
  sptrophy:()=>`<path d="M-14 24 H14 L10 32 H-10 Z" fill="${G("#a8713f")}" ${O2}/><path d="M-28 -2 Q-44 -6 -40 10 Q-36 18 -26 14" fill="none" stroke="#e0a800" stroke-width="3.4"/><path d="M28 8 Q44 6 40 20 Q36 26 24 20" fill="none" stroke="#e0a800" stroke-width="3.4"/>${spark(-30,-30,.45,"#fff6a8")}${spark(36,-34,.4,"#fff6a8")}`,
  sptrophyshine:()=>`<ellipse cx="-12" cy="-2" rx="8" ry="3" fill="#ffffff" opacity=".6" transform="rotate(-20 -12 -2)"/>`
});
Object.assign(BACK,{
  spbunback:()=>`<path d="M-34 4 Q-34 -12 -8 -12 Q22 -12 28 2 Q12 -4 -6 -4 Q-24 -4 -34 4 Z" fill="${G("#e8a868")}" ${O2}/><rect x="-32" y="-4" width="58" height="12" rx="6" fill="${G("#d9583a")}" ${O2}/>`
});
/* Coach Badger's whistles scattered all over the complex. Every duck you find brings one back. */
function whistleIcon(s=1){ return `<g transform="scale(${s})"><path d="M-8 -5 H5 Q11 -5 11 1 Q11 8 4 8 H-3 Q-8 8 -8 3 Z" fill="${G("#c9cfe0")}" ${O2}/><rect x="-14" y="-5" width="7" height="6" rx="1.4" fill="${G("#c9cfe0")}" ${O2}/><circle cx="3" cy="1.4" r="2.6" fill="#8a94a8"/><path d="M-8 -5 Q-10 -12 -4 -14" fill="none" stroke="#ff5c5c" stroke-width="1.8" stroke-linecap="round"/></g>`; }
/* The helper: a duck in a badger hoodie with a white stripe down its face, a coach's cap and a whistle. */
function toyBadger(done){
  return `<path d="M-2 -30 Q-6 -40 2 -40 Q6 -34 4 -30 Z M22 -32 Q26 -42 32 -36 Q30 -30 26 -28 Z" fill="${G("#4a4a52")}" ${O2}/>
  ${toyDuck({body:"#8a8f9e",wing:"#6f7484",beak:"#ff8a3d"})}
  <path d="M6 -32 Q12 -34 16 -32 L18 -10 Q12 -6 6 -10 Z" fill="#ffffff" opacity=".95"/>
  <path d="M-3 -24 Q0 -32 6 -32 L6 -12 Q0 -14 -3 -20 Z" fill="#2b2b2b" opacity=".75"/><path d="M16 -32 Q24 -30 26 -22 L20 -16 Z" fill="#2b2b2b" opacity=".75"/>
  <circle cx="17" cy="-21" r="4.6" fill="#1a1a1a"/><circle cx="18.4" cy="-23" r="1.7" fill="#fff"/>
  <path d="M-24 2 Q-6 -8 16 -3 Q24 6 18 15 Q0 24 -22 18 Q-30 10 -24 2 Z" fill="${G("#4a4a52")}" ${O2}/><text x="-4" y="14" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9" fill="#ffffff">COACH</text>
  <path d="M14 -3 Q8 4 4 8" fill="none" stroke="#ff5c5c" stroke-width="1.6"/>${spWhistle(6,10,.7)}
  ${done?crownAt(12,-38):`<g transform="translate(-6 -38) rotate(-6)"><path d="M-12 0 Q-12 -13 4 -13 Q18 -13 18 0 Z" fill="${G("#ff5c5c")}" ${O2}/><path d="M10 -2 H30 Q30 3 10 3 Z" fill="${G("#e0483a")}" ${O2}/><text x="3" y="-3" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="8" fill="#ffffff">B</text></g><g transform="translate(-34 10)">${whistleIcon(.9)}</g>`}`;
}
toyBadger=soften(toyBadger);

/* ---------- Scene pieces ---------- */
const spBall=(x,y,r=12,c="#ff8a3d")=>`<g transform="translate(${x} ${y})" ${N}><circle r="${r}" fill="${G(c)}" ${O2}/><path d="M${-r} 0 H${r} M0 ${-r} V${r} M${-r*.7} ${-r*.7} Q${-r*.15} 0 ${-r*.7} ${r*.7} M${r*.7} ${-r*.7} Q${r*.15} 0 ${r*.7} ${r*.7}" fill="none" stroke="#6a3d1f" stroke-width="1.2" opacity=".8"/><ellipse cx="${-r*.35}" cy="${-r*.45}" rx="${r*.3}" ry="${r*.15}" fill="#fff" opacity=".35"/></g>`;
const spSoccer=(x,y,r=10)=>`<g transform="translate(${x} ${y})" ${N}><circle r="${r}" fill="${G("#ffffff")}" ${O2}/><path d="M0 ${-r*.45} L${r*.43} ${-r*.14} L${r*.27} ${r*.36} H${-r*.27} L${-r*.43} ${-r*.14} Z" fill="#2b2b2b"/></g>`;
const spPennants=(x,y,n,gap,cols)=>`<g ${N}><path d="M${x} ${y} H${x+n*gap}" stroke="${INK}" stroke-opacity=".4" stroke-width="1.6"/>${Array.from({length:n},(_,i)=>`<path d="M${x+i*gap+3} ${y} h${gap-6} l${-(gap-6)/2} 14 Z" fill="${cols[i%cols.length]}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/>`).join("")}</g>`;
const spBleach=(x,y,w,rows=3)=>`<g ${N}>${Array.from({length:rows},(_,i)=>`<rect x="${x+i*6}" y="${y+i*16}" width="${w-i*12}" height="8" rx="2" fill="${G(["#2f6fd6","#5fa0ff","#2f6fd6","#5fa0ff"][i])}" ${O2}/><rect x="${x+i*6}" y="${y+i*16+8}" width="${w-i*12}" height="8" fill="#8a94a8" opacity=".6"/>`).reverse().join("")}</g>`;
const spUp=k=>`<g ${N}>${{
 gate:cloud(40,-80,.6)+cloud(250,-170,.7)+spPennants(-40,-50,12,40,["#ff5c5c","#ffcb2f","#2f6fd6","#3fb86a"])+[[100,-140],[320,-120],[210,-250]].map(([x,y])=>spSoccer(x,y,14)).join(""),
 soccer:cloud(60,-90,.6)+cloud(260,-170,.7)+[[90,-150],[330,-60]].map(([x,y])=>spSoccer(x,y,12)).join(""),
 court:`<rect x="-300" y="-900" width="1000" height="900" fill="#e6ecf2"/>`+spPennants(-40,-60,12,40,["#7a54c8","#ffcb2f"])+spPennants(-20,-170,12,40,["#ff5c5c","#2f6fd6"])+[[70,-110],[330,-110],[200,-250]].map(([x,y])=>spBall(x,y,18)).join(""),
 pool:cloud(40,-80,.6)+cloud(250,-160,.7)+`<g fill="none" stroke="#173A5E" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><path d="M120 -60 q6 -7 12 0 q6 -7 12 0"/><path d="M300 -130 q5 -6 10 0 q5 -6 10 0"/></g>`,
 locker:`<rect x="-300" y="-900" width="1000" height="900" fill="#dfe8f0"/>`+[-110,-260].map(y=>`<g>${Array.from({length:16},(_,i)=>scLocker(-200+i*30,y-40,i%2?"#2f6fd6":"#5fa0ff",80,28)).join("")}</g>`).join("")
}[k]||""}</g>`;
const spDown=k=>`<g ${N}>${{
 gate:`<rect x="-300" y="300" width="1000" height="800" fill="#d9cfc0"/>`+[340,400,460,520].map(y=>`<path d="M-300 ${y} H700" stroke="#bfb3a0" stroke-width="2" opacity=".5"/>`).join("")+[[80,360],[300,430]].map(([x,y])=>spWhistle(x,y,1.4)).join(""),
 soccer:Array.from({length:8},(_,i)=>`<rect x="-300" y="${300+i*80}" width="1000" height="40" fill="#4f9a3f" opacity=".35"/>`).join("")+`<path d="M-300 420 H700" stroke="#ffffff" stroke-width="4" opacity=".8"/><circle cx="200" cy="420" r="60" fill="none" stroke="#ffffff" stroke-width="4" opacity=".8"/>`,
 court:`<rect x="-300" y="300" width="1000" height="800" fill="#e0a868"/>`+[340,400,460,520,580].map(y=>`<path d="M-300 ${y} H700" stroke="#b8784a" stroke-width="2" opacity=".35"/>`).join("")+`<path d="M-300 440 H700" stroke="#ffffff" stroke-width="4" opacity=".7"/><circle cx="200" cy="440" r="50" fill="none" stroke="#ffffff" stroke-width="4" opacity=".7"/>`,
 pool:`<rect x="-300" y="300" width="1000" height="800" fill="#f3e2c4"/>`+Array.from({length:6},(_,r)=>Array.from({length:14},(_,c)=>`<rect x="${-300+c*80+(r%2)*40}" y="${300+r*50}" width="78" height="48" fill="none" stroke="#e0c9a0" stroke-width="2"/>`).join("")).join(""),
 locker:`<rect x="-300" y="300" width="1000" height="800" fill="#b9c6d6"/>`+Array.from({length:10},(_,r)=>Array.from({length:14},(_,c)=>(r+c)%2?`<rect x="${-300+c*72}" y="${300+r*50}" width="72" height="50" fill="#a6b5c8"/>`:"").join("")).join("")
}[k]||""}</g>`;
