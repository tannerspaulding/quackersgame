/* ---------- Dino Museum: things ducks wear, the Skeleton T-Rex helper and its bones ---------- */
Object.assign(ACC,{
  /* Tour guide: a blue cap, a little flag to follow and a name badge. */
  muguide:()=>`<g transform="translate(12 -29) rotate(-6)"><path d="M-14 0 Q-14 -16 0 -16 Q14 -16 14 0 Z" fill="${G("#3d6cc0")}" ${O2}/><path d="M6 -2 H27 Q26 4 12 3 H6 Z" fill="${G("#2f5aa8")}" ${O2}/><circle cy="-16" r="2.4" fill="#ffd45c"/></g>
   <path d="M-30 20 L-36 -38" stroke="#8a5a33" stroke-width="2.4" stroke-linecap="round"/><path d="M-36 -38 L-16 -33 L-34 -24 Z" fill="${G("#ff5c5c")}" ${O2}/>
   <rect x="-10" y="4" width="13" height="9" rx="2" fill="#ffffff" ${O2}/><path d="M-8 8 H1 M-8 10.6 H-2" stroke="#3d6cc0" stroke-width="1.2"/>`,
  /* Fossil: carved swirls and a little shell pressed into the stone. */
  mufossil:()=>`<g fill="none" stroke="#8a8170" stroke-width="1.6" stroke-linecap="round" opacity=".8"><path d="M-22 12 q5 -5 10 0 q5 5 10 0"/><path d="M-6 18 q4 -4 8 0"/><path d="M2 -24 q3 -3 6 0"/></g>
   <g transform="translate(-6 4)"><path d="M0 0 m0 -1 a1 1 0 1 1 1 1 a3 3 0 1 1 -3 -3 a5 5 0 1 1 5 5" fill="none" stroke="#8a8170" stroke-width="1.4" stroke-linecap="round"/></g>
   <path d="M-30 -6 l4 4 l-3 3 M16 6 l3 5" stroke="#8a8170" stroke-width="1.2" fill="none" opacity=".7"/>`,
  /* Amber: a warm glow and a shiny streak. */
  muamber:()=>`<ellipse cx="2" cy="-4" rx="40" ry="38" fill="#ffd27a" opacity=".22"/><path d="M-18 -6 Q-10 -12 -2 -10" stroke="#fff6d0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>${spark(-30,-28,.5,"#fff3b0")}${spark(34,-36,.42,"#ffd45c")}${spark(36,10,.36,"#fff3b0")}`,
  /* Jellyfish: a see-through bell hat with wiggly tentacles down the sides. */
  mujelly:()=>`<g transform="translate(12 -30)"><path d="M-17 2 Q-17 -20 0 -20 Q17 -20 17 2 Q12 -2 8.5 2 Q4 -2 0 2 Q-4 -2 -8.5 2 Q-12 -2 -17 2 Z" fill="#ff8fd6" opacity=".82" ${O2}/><ellipse cx="-6" cy="-12" rx="5" ry="3" fill="#fff" opacity=".6" transform="rotate(-24 -6 -12)"/></g>
   <g fill="none" stroke="#ff8fd6" stroke-width="2.4" stroke-linecap="round" opacity=".85"><path d="M-5 -27 q-4 6 0 11 q4 5 0 11"/><path d="M29 -27 q4 6 0 11 q-4 5 0 11"/><path d="M-10 -26 q-3 5 0 9"/></g>`,
  /* Time traveler: brass goggles up on the forehead. */
  mugoggles:()=>`<path d="M-2 -28 Q12 -36 27 -27" stroke="#5a3a22" stroke-width="3" fill="none"/><circle cx="8" cy="-31" r="6" fill="${G("#c9a24a")}" ${O2}/><circle cx="8" cy="-31" r="3.6" fill="#9fe7ff"/><circle cx="20" cy="-31" r="6" fill="${G("#c9a24a")}" ${O2}/><circle cx="20" cy="-31" r="3.6" fill="#9fe7ff"/><circle cx="6.6" cy="-32.4" r="1.2" fill="#fff"/><circle cx="18.6" cy="-32.4" r="1.2" fill="#fff"/>`,
  /* A pocket watch on a chain, with a little swirl of time. */
  muwatch:()=>`<path d="M-14 4 Q-8 12 0 9" stroke="#c9a24a" stroke-width="1.6" fill="none"/><circle cx="2" cy="12" r="6.4" fill="${G("#ffd45c")}" ${O2}/><circle cx="2" cy="12" r="4.4" fill="#fffaf0"/><path d="M2 12 V9 M2 12 H4.6" stroke="#5a3a22" stroke-width="1" stroke-linecap="round"/><path d="M-34 -34 m0 4 a4 4 0 1 1 4 -4 a7 7 0 1 1 -7 -7" fill="none" stroke="#a68ae6" stroke-width="1.8" stroke-linecap="round"/>`,
  /* Cave duck: a spotty fur wrap and a bone in its hair. */
  mufur:()=>`<path d="M-24 -2 Q-4 -12 18 0 L14 18 Q-4 26 -24 16 Z" fill="${G("#e0a050")}" ${O2}/><g fill="#8a5a1e" opacity=".75">${[[-16,4],[-6,0],[6,4],[-12,14],[2,14],[10,10]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.6" ry="2"/>`).join("")}</g><path d="M14 18 L10 24 L6 19 L2 25 L-2 20 L-6 26 L-10 21" fill="none" stroke="#c98a3a" stroke-width="1.6" stroke-linejoin="round"/>`,
  mubonehair:()=>`<path d="M4 -30 q-2 -9 4 -7 q1 -8 6 -3 q4 -7 7 1 q6 -3 4 6" fill="${G("#8a5a33")}" ${O2}/><g transform="translate(13 -38) rotate(-16)"><rect x="-9" y="-1.8" width="18" height="3.6" fill="#fff6e0"/><circle cx="-9" cy="-2" r="2.6" fill="#fff6e0" ${O2}/><circle cx="-9" cy="2" r="2.6" fill="#fff6e0" ${O2}/><circle cx="9" cy="-2" r="2.6" fill="#fff6e0" ${O2}/><circle cx="9" cy="2" r="2.6" fill="#fff6e0" ${O2}/><rect x="-9" y="-1.8" width="18" height="3.6" fill="#fff6e0"/></g>`,
  /* Woolly mammoth: a shaggy fur cap and two curly tusks. */
  mushag:()=>`<path d="M-2 -26 q2 -12 10 -9 q3 -9 10 -4 q7 -5 10 4 q4 3 0 8 Q14 -30 -2 -26 Z" fill="${G("#7d5232")}" ${O2}/><g fill="none" stroke="#5a3a22" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M-24 0 q2 4 0 8 M-14 -6 q2 4 0 8 M-4 -8 q2 4 0 8 M-20 12 q2 4 0 8 M-8 14 q2 4 0 8"/></g>`,
  mutusks:()=>`<path d="M27 -9 Q30 8 44 6 Q48 4 46 0 Q36 4 33 -9 Z" fill="${G("#fffaf0")}" ${O2}/><path d="M22 -8 Q22 6 34 8 Q37 7 36 4 Q28 2 28 -8 Z" fill="${G("#f6efdc")}" ${O2}/>`,
  /* Stegosaurus: two spiky tips on the tail. */
  mutailspikes:()=>`<path d="M-30 -20 L-40 -30 L-33 -18 Z M-34 -14 L-46 -18 L-34 -10 Z" fill="${G("#f6efdc")}" ${O2}/>`,
  /* Pterodactyl: a long crest pointing back off the head. */
  mucrest:()=>`<path d="M4 -28 Q-10 -40 -22 -44 Q-12 -32 0 -24 Z" fill="${G("#d9803a")}" ${O2}/>`,
  /* Triceratops: two big horns and a little nose horn. */
  muhorns:()=>`<path d="M8 -30 Q12 -44 22 -50 Q18 -40 14 -29 Z" fill="${G("#fffaf0")}" ${O2}/><path d="M18 -30 Q26 -40 36 -42 Q30 -34 24 -27 Z" fill="${G("#fffaf0")}" ${O2}/><path d="M30 -16 L33 -24 L35 -16 Z" fill="${G("#fffaf0")}" ${O2}/>`,
  /* Baby dino: still half in its egg, with a bit of shell on its head. */
  mueggbottom:()=>`<path d="M-30 6 Q-32 30 -2 30 Q28 30 26 6 L20 12 L14 4 L8 12 L2 4 L-4 12 L-10 4 L-16 12 L-22 4 Z" fill="${G("#fff6e0")}" ${O2}/><g fill="#9fd67a" opacity=".85"><ellipse cx="-18" cy="20" rx="3.4" ry="2.4"/><ellipse cx="4" cy="24" rx="4" ry="2.6"/><ellipse cx="16" cy="16" rx="2.6" ry="2"/></g>`,
  mueggtop:()=>`<g transform="translate(10 -32) rotate(-14)"><path d="M-13 2 Q-12 -14 0 -14 Q12 -14 13 2 L8 -3 L3 3 L-2 -3 L-7 3 Z" fill="${G("#fff6e0")}" ${O2}/><ellipse cx="-3" cy="-8" rx="3" ry="2" fill="#9fd67a" opacity=".85"/></g>`
});
Object.assign(BACK,{
  /* A big spiral shell carried on the back. */
  mushell:()=>`<g transform="translate(-16 -8)"><circle r="17" fill="${G("#f2c28a")}" ${O2}/><path d="M0 0 m0 -2 a2 2 0 1 1 2 2 a5 5 0 1 1 -5 -5 a8 8 0 1 1 8 8 a12 12 0 1 1 -12 -12" fill="none" stroke="#b8784a" stroke-width="2" stroke-linecap="round"/>${[0,40,80,120,160,200,240,280,320].map(a=>`<path transform="rotate(${a})" d="M11 0 H16" stroke="#b8784a" stroke-width="1.2" opacity=".6"/>`).join("")}</g>`,
  /* Stegosaurus: a row of plates along the back. */
  muplates:()=>[[-26,-12,8,-30],[-16,-16,10,-14],[-4,-16,10,4],[7,-10,7,22]].map(([x,y,r,a],i)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 ${r*.6} Q${-r} 0 0 ${-r*1.4} Q${r} 0 0 ${r*.6} Z" fill="${G(i%2?"#ffb13d":"#ff8a3d")}" ${O2}/>`).join(""),
  /* Pterodactyl: big leathery wings spread out behind. */
  muwings:()=>`<path d="M-6 -4 L-48 -40 Q-44 -26 -50 -14 Q-40 -18 -34 -8 Q-26 -12 -20 2 Z" fill="${G("#e8945a")}" ${O2}/><path d="M-6 -4 L-48 -40 M-26 -18 L-34 -8" stroke="#b8642a" stroke-width="1.4" fill="none" opacity=".7"/><path d="M8 -4 L44 -42 Q42 -28 50 -18 Q40 -20 36 -10 Q28 -14 22 0 Z" fill="${G("#e8945a")}" ${O2}/><path d="M8 -4 L44 -42 M28 -18 L36 -10" stroke="#b8642a" stroke-width="1.4" fill="none" opacity=".7"/>`,
  /* Triceratops: a scalloped frill behind the head. */
  mufrill:()=>`<g transform="translate(10 -20)">${[-70,-40,-10,20,50].map(a=>`<circle transform="rotate(${a}) translate(0 -22)" r="7" fill="${G("#ffb13d")}" ${O2}/>`).join("")}<circle r="22" fill="${G("#ffcf6a")}" ${O2}/>${[-60,-20,20].map(a=>`<circle transform="rotate(${a}) translate(0 -15)" r="2.4" fill="#ff8a3d"/>`).join("")}</g>`
});

/* The Skeleton T-Rex fell apart, oops! Every duck you find brings back one of its bones. */
function boneIcon(s=1){ const b="#fff6e0", ends=[[-9,-3.2],[-9,3.2],[9,-3.2],[9,3.2]];
  return `<g transform="scale(${s}) rotate(-28)">${ends.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${b}" stroke="#8a7f66" stroke-width="1.4"/>`).join("")}<rect x="-9" y="-2.8" width="18" height="5.6" fill="${b}"/><path d="M-6 -2.8 H6 M-6 2.8 H6" stroke="#8a7f66" stroke-width="1.4"/>${ends.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="${b}"/>`).join("")}<path d="M-5 -1 H3" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".9"/></g>`; }
/* The helper: a friendly skeleton T-Rex, all bones, with a big grin and tiny arms. */
const muBone=(d,w=6)=>`<path d="${d}" stroke="#b9ae92" stroke-width="${w+2.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fbf5e6" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const muKnob=(x,y,r=3.4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fbf5e6" stroke="#b9ae92" stroke-width="1.4"/>`;
function toySkelRex(done){
  const tail=[[-44,-22,2.4],[-38,-18,2.8],[-31,-14,3.2],[-24,-10,3.6],[-17,-8,4]];
  const spine=[[-10,-8,4.2],[-3,-10,4.2],[4,-13,4.2],[10,-17,4]];
  return `${muBone("M-6 4 L-12 14 L-8 24",5.4)}${muBone("M-8 24 H-16",3.4)}
  ${muBone("M-44 -22 Q-30 -10 -10 -8",4)}
  ${tail.map(([x,y,r])=>muKnob(x,y,r)).join("")}
  ${[-8,-1,6].map((x,i)=>muBone(`M${x} ${-9-i*2} Q${x-7} ${2} ${x-2} ${10-i}`,2.6)).join("")}
  ${muBone("M-10 -8 Q0 -12 12 -20",4.6)}${spine.map(([x,y,r])=>muKnob(x,y,r)).join("")}
  ${muBone("M-14 2 Q-4 8 6 4",3.2)}
  ${muBone("M4 2 L8 14 L4 24",5.4)}${muBone("M4 24 H14",3.4)}<path d="M14 24 l3 -2 M14 24 l3 2" stroke="#b9ae92" stroke-width="1.6" stroke-linecap="round"/>
  ${muKnob(-6,4,4.4)}${muKnob(4,2,4.4)}${muKnob(-12,14,2.8)}${muKnob(8,14,2.8)}
  ${muBone("M12 -6 L18 -2 L21 3",2.4)}<path d="M21 3 l2 3 M21 3 l3 1" stroke="#b9ae92" stroke-width="1.4" stroke-linecap="round"/>
  ${muBone("M12 -20 Q16 -26 18 -30",4)}
  <path d="M12 -30 Q12 -48 30 -48 Q46 -48 48 -36 Q50 -26 44 -22 L22 -20 Q12 -20 12 -30 Z" fill="#fbf5e6" stroke="#b9ae92" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M20 -20 Q34 -12 46 -20 L44 -24 Z" fill="#fbf5e6" stroke="#b9ae92" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M24 -23 L26 -19 L28 -23 L30 -19 L32 -23 L34 -19 L36 -23 L38 -19 L40 -23" fill="none" stroke="#b9ae92" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M22 -24 Q34 -21 46 -26" stroke="#5a4a36" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <ellipse cx="26" cy="-36" rx="6.4" ry="7" fill="#5a4a36"/><circle cx="27.6" cy="-38.4" r="2.2" fill="#fff"/><circle cx="25" cy="-34" r="1" fill="#fff"/>
  <ellipse cx="42" cy="-40" rx="2.2" ry="1.4" fill="#5a4a36"/><ellipse cx="36" cy="-29" rx="3.6" ry="2" fill="#ff8fb1" opacity=".6"/>
  <path d="M18 -44 Q24 -48 32 -46" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".9"/>
  ${done?crownAt(30,-48):`<g transform="translate(-30 -34)">${boneIcon(.9)}</g>`}`;
}
toySkelRex=soften(toySkelRex);

/* ---------- Scene pieces ---------- */
const muWall=(top,bot,y=196)=>`<rect width="400" height="${y+2}" fill="${LG(top,bot)}" ${N}/>`;
const muFloor=(y,top,bot,line)=>`<rect y="${y}" width="400" height="${310-y}" fill="${LG(top,bot)}" ${O} ${N}/><g ${N} stroke="${line}" stroke-width="1.4" opacity=".35">${[y+22,y+50,y+84].map(v=>`<path d="M0 ${v} H400"/>`).join("")}${[60,150,250,340].map((x,i)=>`<path d="M${x+(i%2?16:0)} ${y} L${x-20+(i%2?16:0)} ${y+22} M${x+30} ${y+22} L${x+14} ${y+50} M${x-10} ${y+50} L${x-30} ${y+84}"/>`).join("")}</g>`;
const muTrim=(y,c="#c9a24a")=>`<rect y="${y}" width="400" height="6" fill="${G(c)}" ${N}/>`;
/* A brass-and-navy museum sign, used as the door to the next room. */
const muSign=(x,y,txt,dir)=>{ const w=Math.max(70,txt.length*8+28), f=dir==="left"?-1:1;
  const board=dir==="up"||dir==="down"?`<rect x="${-w/2}" y="-58" width="${w}" height="24" rx="5" fill="${G("#2f4a8a")}" ${O}/><path d="M0 ${dir==="up"?-72:-20} l-9 ${dir==="up"?11:-11} h18 Z" fill="${G("#ffd45c")}" ${O2}/>`
    :`<path d="M${-w/2*f} -58 H${(w/2-10)*f} L${w/2*f} -46 L${(w/2-10)*f} -34 H${-w/2*f} Z" fill="${G("#2f4a8a")}" ${O}/>`;
  return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-62" width="${w}" height="66" fill="transparent"/><rect x="-4" y="-50" width="8" height="54" rx="3" fill="${G("#c9a24a")}" ${O2}/><ellipse cy="4" rx="12" ry="3.4" fill="${G("#c9a24a")}" ${O2}/>${board}<text y="-41.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11.5" fill="#ffe9a8">${txt}</text></g>`; };
/* A wooden arrow sign for long ago. */
const muWood=(x,y,txt,dir)=>{ const w=Math.max(64,txt.length*8+26), f=dir==="left"?-1:1;
  const board=dir==="up"||dir==="down"?`<rect x="${-w/2}" y="-58" width="${w}" height="24" rx="5" fill="${G("#c9925c")}" ${O}/><path d="M0 ${dir==="up"?-72:-20} l-9 ${dir==="up"?11:-11} h18 Z" fill="${G("#ffcb2f")}" ${O2}/>`
    :`<path d="M${-w/2*f} -58 H${(w/2-10)*f} L${w/2*f} -46 L${(w/2-10)*f} -34 H${-w/2*f} Z" fill="${G("#c9925c")}" ${O}/>`;
  return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-62" width="${w}" height="66" fill="transparent"/><rect x="-4" y="-50" width="8" height="54" rx="3" fill="${G("#8a5a33")}" ${O2}/>${board}<text y="-41.6" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11.5" fill="#4a2f1e">${txt}</text></g>`; };
const muColumn=(x,top,bot,c="#f6efdc")=>`<g ${N}><rect x="${x-14}" y="${top+10}" width="28" height="${bot-top-20}" fill="${G(c)}" ${O}/>${[-7,0,7].map(d=>`<path d="M${x+d} ${top+14} V${bot-14}" stroke="#d9cdb0" stroke-width="2"/>`).join("")}<rect x="${x-19}" y="${top}" width="38" height="12" rx="2" fill="${G(c)}" ${O}/><rect x="${x-19}" y="${bot-12}" width="38" height="12" rx="2" fill="${G(c)}" ${O}/></g>`;
/* Red rope on brass posts. */
const muRope=(x0,x1,y)=>`<g ${N}><path d="M${x0} ${y-26} Q${(x0+x1)/2} ${y-10} ${x1} ${y-26}" stroke="#c0283f" stroke-width="4" fill="none" stroke-linecap="round"/>${[x0,x1].map(x=>`<rect x="${x-2.6}" y="${y-30}" width="5.2" height="30" rx="2" fill="${G("#c9a24a")}" ${O2}/><circle cx="${x}" cy="${y-31}" r="4" fill="${G("#ffd45c")}" ${O2}/><ellipse cx="${x}" cy="${y}" rx="9" ry="3" fill="${G("#c9a24a")}" ${O2}/>`).join("")}</g>`;
const muPlaque=(x,y,txt,w=70)=>`<g transform="translate(${x} ${y})" ${N}><rect x="${-w/2}" y="-9" width="${w}" height="18" rx="3" fill="${G("#c9a24a")}" ${O2}/><text y="4" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="9" fill="#4a2f1e">${txt}</text></g>`;
const muFish=(x,y,s=1,c="#ffb13d",flip)=>`<g transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})" ${N}><path d="M-12 0 L-20 -7 L-18 0 L-20 7 Z" fill="${G(c)}" ${O2}/><ellipse rx="13" ry="7.4" fill="${G(c)}" ${O2}/><path d="M-2 -7 Q2 -12 6 -6" fill="${c}" ${O2}/><circle cx="7" cy="-1.6" r="1.8" fill="#1a1a1a"/><circle cx="7.4" cy="-2.2" r=".6" fill="#fff"/></g>`;
const muBubbles=(pts)=>`<g ${N} fill="#ffffff" opacity=".55">${pts.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`;
const muWeed=(x,y,h,c="#3fa36a")=>`<path d="M${x} ${y} q-8 ${-h*.25} 0 ${-h*.5} q8 ${-h*.25} 0 ${-h*.5}" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round" ${N}/>`;
const muFern=(x,y,s=1,c="#4f9a3f",rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" ${N}><path d="M0 0 Q4 -30 0 -62" stroke="#3f7a2e" stroke-width="2.6" fill="none" stroke-linecap="round"/>${[-10,-18,-26,-34,-42,-50,-57].map((t,i)=>{ const L=17-i*1.9, x0=(t*-.06).toFixed(1); return `<ellipse cx="${(x0-L/2).toFixed(1)}" cy="${t-3}" rx="${(L/2).toFixed(1)}" ry="${(3.6-i*.25).toFixed(2)}" transform="rotate(-24 ${x0} ${t})" fill="${c}" stroke="#3f7a2e" stroke-width=".8"/><ellipse cx="${(+x0+L/2).toFixed(1)}" cy="${t-3}" rx="${(L/2).toFixed(1)}" ry="${(3.6-i*.25).toFixed(2)}" transform="rotate(24 ${x0} ${t})" fill="${c}" stroke="#3f7a2e" stroke-width=".8"/>`; }).join("")}<ellipse cx="0" cy="-64" rx="3" ry="5" fill="${c}" stroke="#3f7a2e" stroke-width=".8"/></g>`;
const muPalm=(x,y,h=110,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><path d="M-6 0 Q-2 ${-h/2} 4 ${-h} H10 Q6 ${-h/2} 6 0 Z" fill="${G("#a0703f")}" ${O}/>${Array.from({length:6},(_,i)=>`<path d="M-4 ${-h*.15-i*h*.14} H6" stroke="#7a5228" stroke-width="2" opacity=".6"/>`).join("")}${[-150,-115,-75,-35,-5].map(a=>`<path transform="translate(7 ${-h}) rotate(${a})" d="M0 0 Q20 -14 46 -4 Q24 -2 0 0 Z" fill="${G("#5fae45")}" ${O2}/>`).join("")}<circle cx="2" cy="${-h+4}" r="4" fill="${G("#8a5a33")}"/><circle cx="11" cy="${-h+5}" r="4" fill="${G("#8a5a33")}"/></g>`;
const muRock=(x,y,w,h,c="#9a8c7c")=>`<path d="M${x-w/2} ${y} Q${x-w/2-4} ${y-h*.7} ${x-w*.2} ${y-h} Q${x+w*.2} ${y-h*1.08} ${x+w/2} ${y-h*.5} Q${x+w/2+4} ${y-h*.1} ${x+w/2} ${y} Z" fill="${G(c)}" ${O}/>`;
const muPrint=(x,y,s=1,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" ${N} fill="#6b4a2a" opacity=".28"><ellipse rx="6" ry="5"/><ellipse cx="-6" cy="-9" rx="2.4" ry="4.4" transform="rotate(-24 -6 -9)"/><ellipse cy="-11" rx="2.4" ry="4.6"/><ellipse cx="6" cy="-9" rx="2.4" ry="4.4" transform="rotate(24 6 -9)"/></g>`;
const muSteam=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N} fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".5"><path d="M0 0 q-6 -8 0 -16 q6 -8 0 -16"/><path d="M12 -4 q-5 -7 0 -14 q5 -7 0 -14"/></g>`;
/* A little silhouette of a flying reptile, far away. */
const muFlyer=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-18 -2 Q-9 -10 -2 -2 L0 0 L2 -2 Q9 -10 18 -2 Q9 -4 2 2 L4 5 L-1 3 Q-9 -4 -18 -2 Z" fill="#7a5a6a" opacity=".55" ${N}/>`;
/* Fossil bones set in rock, for walls and the dig pit. */
const muFossilFish=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><path d="M-26 0 Q-10 -14 14 -6 Q26 0 14 6 Q-10 14 -26 0 Z" fill="none" stroke="#8a7f66" stroke-width="2.4"/><path d="M-26 0 L-36 -9 M-26 0 L-36 9 M-22 0 H18" stroke="#8a7f66" stroke-width="2" stroke-linecap="round"/>${[-14,-8,-2,4,10].map(dx=>`<path d="M${dx} -7 L${dx+2} 7" stroke="#8a7f66" stroke-width="1.6" stroke-linecap="round"/>`).join("")}<circle cx="14" cy="-1" r="2" fill="#8a7f66"/></g>`;
const muAmmonite=(x,y,r=14,c="#8a7f66")=>`<g transform="translate(${x} ${y})" ${N}><circle r="${r}" fill="none" stroke="${c}" stroke-width="2.2"/><path d="M0 0 m0 ${-r*.14} a${r*.14} ${r*.14} 0 1 1 ${r*.14} ${r*.14} a${r*.35} ${r*.35} 0 1 1 ${-r*.35} ${-r*.35} a${r*.6} ${r*.6} 0 1 1 ${r*.6} ${r*.6}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"/></g>`;

/* Upright phones show more above and below the 400 x 300 picture. The museum rooms draw that extra wall,
   ceiling and floor themselves (and turn off the edge stretch), so a tall screen shows more museum, not a
   stretched band. Long ago, the sky and ground stretch and these add a few small things on top.
   None of it is tappable, and wide screens never show it. */
const muCeil=(wall,deco)=>`<g ${N}><rect x="-400" y="-900" width="1200" height="902" fill="${wall}"/>${deco}<rect x="-400" y="-900" width="1200" height="640" fill="#2b3650"/><rect x="-400" y="-262" width="1200" height="14" fill="${G("#c9a24a")}"/><rect x="-400" y="-248" width="1200" height="5" fill="#8a6a2a"/></g>`;
const muLamp=(x,y)=>`<g ${N}><path d="M${x} -262 V${y-16}" stroke="#5a4a36" stroke-width="2"/><path d="M${x-14} ${y} Q${x} ${y-22} ${x+14} ${y} Z" fill="${G("#c9a24a")}" ${O2}/><circle cx="${x}" cy="${y+2}" r="5" fill="#fff3b0"/><path d="M${x-30} ${y+60} L${x-10} ${y+4} H${x+10} L${x+30} ${y+60} Z" fill="#fff6c9" opacity=".12"/></g>`;
const muBanner=(x,y,c,icon)=>`<g transform="translate(${x} ${y})" ${N}><path d="M-22 0 H22 V64 L0 52 L-22 64 Z" fill="${G(c)}" ${O}/><rect x="-26" y="-4" width="52" height="6" rx="3" fill="${G("#c9a24a")}"/>${icon}</g>`;
const muFloorDown=(floor,line,deco="")=>`<g ${N}><rect x="-400" y="296" width="1200" height="700" fill="${floor}"/>${[330,372,424,486,560,646].map(v=>`<path d="M-400 ${v} H800" stroke="${line}" stroke-width="1.6" opacity=".35"/>`).join("")}${[[70,296,330],[230,296,330],[360,296,330],[150,330,372],[300,330,372],[40,372,424],[210,372,424],[350,372,424],[120,424,486],[280,424,486],[60,486,560],[230,486,560],[150,560,646],[330,560,646]].map(([x,a,b])=>`<path d="M${x} ${a} V${b}" stroke="${line}" stroke-width="1.4" opacity=".3"/>`).join("")}${deco}</g>`;
const muUp=k=>({
 hall:muCeil("#f6ecd6",`${muBanner(70,-200,"#c0283f",`<g transform="translate(0 26)">${boneIcon(1.1)}</g>`)}${muBanner(330,-200,"#2f5aa8",`<g transform="translate(0 26)">${muFossilFish(0,0,.5)}</g>`)}${muLamp(200,-150)}<g ${N}><rect x="130" y="-120" width="140" height="70" rx="8" fill="${G("#e6d6b4")}" ${O}/>${muFossilFish(200,-85,1.3)}</g>`),
 fossils:muCeil("#efdcb6",`${muLamp(110,-140)}${muLamp(290,-140)}<g ${N}><rect x="40" y="-90" width="90" height="60" rx="6" fill="${G("#cdbb98")}" ${O}/>${muAmmonite(85,-60,18)}<rect x="270" y="-90" width="90" height="60" rx="6" fill="${G("#cdbb98")}" ${O}/>${muFossilFish(315,-60,.9)}</g>`),
 aquarium:`<g ${N}><rect x="-400" y="-900" width="1200" height="902" fill="#1b4470"/><rect x="-400" y="-900" width="1200" height="890" fill="${LG("#1f7ab0","#7fdcf5")}"/><rect x="-400" y="-12" width="1200" height="12" fill="${G("#3a5a7a")}"/>${[-30,70,170,270,370].map(x=>`<path d="M${x} -900 l-40 888 h22 l40 -888 Z" fill="#ffffff" opacity=".06"/>`).join("")}${muFish(90,-120,1,"#ffd45c")}${muFish(300,-190,.9,"#ff8fb1",true)}${muFish(200,-60,.8,"#9fe0d6")}${muFish(60,-230,.7,"#c9b8ff",true)}<g transform="translate(250 -120) scale(1.3)" opacity=".5"><path d="M-40 0 Q-20 -18 10 -12 Q30 -8 40 0 Q30 8 10 12 Q-20 18 -40 0 Z M-40 0 L-56 -12 L-52 0 L-56 12 Z" fill="#14385c"/><circle cx="24" cy="-2" r="2.4" fill="#9fe7ff"/></g>${muBubbles([[40,-40,3],[46,-60,2],[330,-70,3.4],[336,-92,2.2],[150,-170,3],[156,-190,2]])}${muJellyfish(130,-240,1,"#ff9fe0",.6)}</g>`,
 lab:muCeil("#3b3566",`<g ${N}>${[[60,-120],[340,-90],[200,-190]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="22" fill="${G("#ffd45c")}" ${O}/><circle r="17" fill="#fffaf0"/><path d="M0 0 V-12 M0 0 H9" stroke="#3b3566" stroke-width="2.4" stroke-linecap="round"/></g>`).join("")}${[[130,-60],[270,-150],[40,-220],[360,-230]].map(([x,y])=>spark(x,y,.6,"#c9b8ff")).join("")}</g>`),
 valley:`<g ${N}>${cloud(30,-90,.6)}${cloud(250,-170,.7)}${muFlyer(110,-150,1.1)}${muFlyer(300,-70,.9)}${muFlyer(200,-230,.8)}</g>`,
 cave:`<g ${N}>${cloud(40,-100,.6)}${cloud(260,-170,.6)}${[[60,-40],[150,-130],[230,-60],[330,-140],[90,-210],[300,-230]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#ffffff" opacity=".9"/>`).join("")}</g>`,
 swamp:`<g ${N}>${muSteam(80,-40,1.2)}${muSteam(300,-80,1.4)}${muFlyer(160,-150,1)}${muFlyer(330,-200,.8)}${cloud(30,-200,.5)}</g>`
}[k]||"");
const muDown=k=>({
 hall:muFloorDown("#cdb38a","#8a6a42",`<g ${N}><rect x="150" y="300" width="100" height="420" fill="#a8283f" opacity=".85"/><path d="M156 300 V720 M244 300 V720" stroke="#ffd45c" stroke-width="2" opacity=".7"/>${muRope(40,110,420)}${muRope(290,360,420)}${muPrint(320,520,1,10)}${muPrint(80,560,1,-12)}</g>`),
 fossils:muFloorDown("#cdb38a","#8a6a42",`<g ${N}><ellipse cx="200" cy="420" rx="120" ry="34" fill="${G("#e8c97a")}" ${O}/>${muFossilFish(170,418,.7)}<g transform="translate(240 412) rotate(-20)">${boneIcon(1.3)}</g><path d="M110 560 l14 -30 l6 3 l-14 30 Z" fill="#8a5a33"/>${muAmmonite(300,560,14,"#a8946e")}</g>`),
 aquarium:muFloorDown("#1f4a70","#0e2a44",`<g ${N}>${[[80,380,3],[300,420,4],[180,520,3],[340,600,3]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#9fe7ff" opacity=".3"/>`).join("")}<path d="M60 460 q40 -10 80 0 t80 0 t80 0 t80 0" stroke="#9fe7ff" stroke-width="2" fill="none" opacity=".18"/></g>`),
 lab:muFloorDown("#4a4374","#2a2450",`<g ${N}>${[[100,400],[300,470],[180,560]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="22" fill="none" stroke="#c9b8ff" stroke-width="2" opacity=".3"/><circle r="12" fill="none" stroke="#c9b8ff" stroke-width="2" opacity=".25"/></g>`).join("")}</g>`),
 valley:`<g ${N}>${muFern(60,380,.7)}${muFern(330,400,.8,"#5fae45",8)}${muPrint(170,340,1.2,-6)}${muPrint(220,400,1.2,8)}${muPrint(170,470,1.2,-6)}${muPrint(220,540,1.2,8)}${muFern(90,540,.8,"#5fae45",-10)}${muFern(310,560,.7)}</g>`,
 cave:`<g ${N}>${muRock(80,370,50,24,"#a39684")}${muRock(320,400,60,30,"#a39684")}<ellipse cx="200" cy="470" rx="70" ry="14" fill="#ffffff" opacity=".7"/>${muRock(130,540,40,20,"#a39684")}${muRock(290,560,46,22,"#a39684")}</g>`,
 swamp:`<g ${N}>${[[60,360],[110,380],[300,370],[350,390]].map(([x,y])=>`<path d="M${x} ${y} V${y-40}" stroke="#5f7a3a" stroke-width="3"/><ellipse cx="${x}" cy="${y-44}" rx="4" ry="9" fill="${G("#8a5a33")}"/>`).join("")}<ellipse cx="200" cy="470" rx="110" ry="22" fill="#4f8a6a" opacity=".6"/>${muFern(80,560,.8)}${muFern(320,570,.8,"#5fae45")}</g>`
}[k]||"");
/* The time machine's swirl. */
const muSwirl=(x,y,s=1,c="#e8dcff")=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".85" ${N}><path d="M0 0 m0 -3 a3 3 0 1 1 3 3 a8 8 0 1 1 -8 -8 a14 14 0 1 1 14 14 a21 21 0 1 1 -21 -21"/></g>`;
/* A sleepy jellyfish for the tank. */
const muJellyfish=(x,y,s=1,c="#ff9fe0",o=1)=>`<g transform="translate(${x} ${y}) scale(${s})" opacity="${o}" ${N}><path d="M-12 0 Q-12 -14 0 -14 Q12 -14 12 0 Q6 -3 0 0 Q-6 -3 -12 0 Z" fill="${c}"/><path d="M-7 0 q-3 6 0 12 M0 0 q3 7 0 14 M7 0 q-3 6 0 12" stroke="${c}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
