/* ---------- Sketchopolis: a world drawn in pencil ----------
   Every Sketchopolis picture is drawn with the usual scene pieces, then sketchify() turns it into a pencil drawing:
   shaded shapes get colored-pencil hatching on cream paper, big backgrounds get a soft pencil wash (no hatching,
   so the edges can stretch on tall phones), and the thin outlines turn into dark pencil lines. */
const SK_PAPER="#fbf7ec", SK_LEAD="#3d3a36";
const SK_OUT=new Set([SK_PAPER,SK_LEAD]);
function skHex(h){ h=h.toLowerCase(); if(h.length===4) h="#"+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]; return h; }
function skHSL(hex){ const n=parseInt(hex.slice(1),16), r=(n>>16&255)/255, g=(n>>8&255)/255, b=(n&255)/255;
  const mx=Math.max(r,g,b), mn=Math.min(r,g,b), l=(mx+mn)/2; let h=0, s=0;
  if(mx!==mn){ const d=mx-mn; s=l>.5?d/(2-mx-mn):d/(mx+mn); h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4; h/=6; }
  return [h,s,l]; }
function skRGB(h,s,l){ const f=(p,q,t)=>{ if(t<0)t+=1; if(t>1)t-=1; return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p; };
  let r,g,b; if(!s){ r=g=b=l; } else { const q=l<.5?l*(1+s):l+s-l*s, p=2*l-q; r=f(p,q,h+1/3); g=f(p,q,h); b=f(p,q,h-1/3); }
  return "#"+[r,g,b].map(v=>Math.round(v*255).toString(16).padStart(2,"0")).join(""); }
const SKC=new Map();
function skKeep(out){ SK_OUT.add(out); return out; }
/* A soft colored-pencil version of a color: lighter and a little less bright, like pencil on paper. Very dark colors (eyes, ink) turn to pencil lead. */
function skPale(hex){ hex=skHex(hex); if(SK_OUT.has(hex)) return hex; const k="p"+hex; if(SKC.has(k)) return SKC.get(k);
  const [h,s,l]=skHSL(hex); const out=l<.2?SK_LEAD:l>.95&&s<.3?SK_PAPER:skRGB(h,s*.62,l+(1-l)*.48);
  SKC.set(k,out); return skKeep(out); }
/* The pencil stroke for a color: darker strokes go to lead, colored ones stay colored but softer. */
function skLine(hex){ hex=skHex(hex); if(SK_OUT.has(hex)) return hex; const k="l"+hex; if(SKC.has(k)) return SKC.get(k);
  const [h,s,l]=skHSL(hex); const out=l<.4?SK_LEAD:skRGB(h,s*.55,Math.min(.62,l*.85));
  SKC.set(k,out); return skKeep(out); }
/* The hatch lines inside a shape: the color itself, a bit muted, so the pencil marks show. */
function skMid(hex){ const [h,s,l]=skHSL(skHex(hex)); return l<.2?SK_LEAD:skRGB(h,Math.min(.75,s*.8),Math.max(.32,Math.min(.62,l*.9))); }
/* Shaded shapes: cream paper with diagonal colored-pencil hatching. */
function skHatch(hex){ hex=skHex(hex); const id="skh"+hex.slice(1);
  if(!GR.has(id)){ const p=skPale(hex), m=skMid(hex);
    GR.set(id,`<pattern id="${id}" patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(38)"><rect width="5" height="5" fill="${p}"/><path d="M1.6 0 V5" stroke="${m}" stroke-width="1.15" stroke-opacity=".5"/></pattern>`); dirty=true; }
  return id; }
/* Big backgrounds: a smooth pencil wash, so sky and ground stretch cleanly past the picture's edges. */
function skWash(a,b){ a=skHex(a); b=skHex(b); const id="skw"+a.slice(1)+b.slice(1);
  if(!GR.has(id)){ GR.set(id,`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skPale(a)}"/><stop offset="1" stop-color="${skPale(b)}"/></linearGradient>`); dirty=true; }
  return id; }
function sketchify(s){
  return s.replace(/url\(#r([0-9a-f]{6})\)/g,(m,h)=>`url(#${skHatch("#"+h)})`)
   .replace(/url\(#l([0-9a-f]{6})([0-9a-f]{6})\)/g,(m,a,b)=>`url(#${skWash("#"+a,"#"+b)})`)
   .replace(/(fill|stop-color)="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/g,(m,k,h)=>`${k}="${skPale(h)}"`)
   .replace(/stroke="(#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})"/g,(m,h)=>`stroke="${skLine(h)}"`)
   .replace(/stroke-opacity="\.[0-4]\d*"/g,'stroke-opacity=".78"'); }
/* A Sketchopolis duck: the usual toy duck, drawn in pencil. */
const skDuck=(c,acc)=>sketchify(toyDuck(c,acc));

/* A pencil scribble that fills an oval, back and forth with little loops. */
function skScribble(cx,cy,rx,ry,rows=7,seed=3){ const r=seeded(seed); let d="";
  for(let i=0;i<rows;i++){ const t=(i+.5)/rows, y=cy-ry+2*ry*t, half=rx*Math.sqrt(Math.max(0,1-Math.pow(2*t-1,2)))*.92;
    const a=i%2?cx+half:cx-half, b=i%2?cx-half:cx+half;
    d+=(i?` L${a.toFixed(1)} ${y.toFixed(1)}`:`M${a.toFixed(1)} ${y.toFixed(1)}`);
    const steps=5; for(let k=1;k<=steps;k++){ const x=a+(b-a)*k/steps, wob=(r()-.5)*4;
      d+=` Q${(a+(b-a)*(k-.5)/steps).toFixed(1)} ${(y-7+wob).toFixed(1)} ${x.toFixed(1)} ${(y+wob*.4).toFixed(1)}`; } }
  return d; }

/* ---------- Pencils: the Scribble Duck's tokens ---------- */
function pencilIcon(s=1){ return `<g transform="scale(${s}) rotate(-35)"><rect x="-4.4" y="-10" width="8.8" height="17" rx="1.4" fill="${G("#ffcb2f")}" ${O2}/><path d="M-4.4 7 L0 15 L4.4 7 Z" fill="${G("#f3d9b1")}" ${O2}/><path d="M-1.4 12.2 L0 15 L1.4 12.2 Z" fill="#3d3a36"/><rect x="-4.4" y="-15" width="8.8" height="5.4" rx="1.8" fill="${G("#ff8fb1")}" ${O2}/><rect x="-4.4" y="-10.6" width="8.8" height="2.2" fill="#b7c3d4"/><path d="M-1.4 -8 V6" stroke="#e0a800" stroke-width="1.2"/></g>`; }
const skPencil=(x,y,r=0,c="#ffcb2f",s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" ${N}><rect x="-3" y="-18" width="6" height="28" rx="1" fill="${G(c)}" ${O2}/><path d="M-3 10 L0 17 L3 10 Z" fill="${G("#f3d9b1")}" ${O2}/><path d="M-1 14.6 L0 17 L1 14.6 Z" fill="#3d3a36"/><rect x="-3" y="-22" width="6" height="4" rx="1.4" fill="${G("#ff8fb1")}" ${O2}/></g>`;

/* ---------- The Scribble Duck (helper) ----------
   Before: a duck that is only pencil scribbles, holding a pencil. After you give it every pencil it colors itself in. */
function toyScribble(done){
  if(done) return `${toyDuck({body:"#ffd84a",wing:"#ffb02e",beak:"#ff8a3d"},"")}<path d="${skScribble(-2,6,22,14,5,7)}" fill="none" stroke="#e09a00" stroke-width="1.3" stroke-opacity=".55" stroke-linecap="round"/>${crownAt(12,-38)}`;
  return `<g opacity=".95"><path d="M-20 0 Q-36 -10 -32 -22 Q-24 -12 -12 -10 Z" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="-2" cy="6" rx="25" ry="17" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.8"/>
  <circle cx="12" cy="-17" r="15.5" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.8"/>
  <path d="${skScribble(-2,6,23,15,6,5)}" fill="none" stroke="#3d3a36" stroke-width="1.2" stroke-opacity=".7" stroke-linecap="round"/>
  <path d="${skScribble(12,-17,13,13,4,9)}" fill="none" stroke="#3d3a36" stroke-width="1.1" stroke-opacity=".6" stroke-linecap="round"/>
  <path d="M-16 2 Q-6 -7 8 1 Q4 15 -8 13 Q-18 10 -16 2 Z" fill="none" stroke="#3d3a36" stroke-width="1.6"/>
  <ellipse cx="-8" cy="22" rx="6" ry="3.4" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.4"/><ellipse cx="7" cy="22" rx="6" ry="3.4" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.4"/>
  <path d="M25 -18 Q36 -16 37 -12 Q34 -9 25 -10 Z" fill="#fffdf6" stroke="#3d3a36" stroke-width="1.6" stroke-linejoin="round"/>
  <ellipse cx="17" cy="-21" rx="3.4" ry="4.4" fill="#3d3a36"/><circle cx="18.2" cy="-22.6" r="1.3" fill="#fff"/>
  <path d="M10 -36 q3 -8 7 -2 q2 -7 6 -1" fill="none" stroke="#3d3a36" stroke-width="1.5" stroke-linecap="round"/></g>
  <g transform="translate(-30 8)">${pencilIcon(.95)}</g>`; }

/* ---------- What Sketchopolis ducks wear ---------- */
Object.assign(ACC,{
  skenv:()=>`<g transform="translate(28 -6) rotate(-10)"><rect x="0" y="-8" width="20" height="14" rx="2" fill="#ffffff" ${O2}/><path d="M0 -8 L10 0 L20 -8" fill="none" ${O2}/><path d="M7 2 q3 -3 6 0" stroke="#ff6fa6" stroke-width="1.6" fill="none"/></g>`,
  skpetals:()=>`<g transform="translate(10 -22)">${[0,40,80,120,160,200,240,280,320].map(a=>`<ellipse cx="0" cy="-22" rx="6" ry="10" fill="${G("#ffcb2f")}" ${O2} transform="rotate(${a})"/>`).join("")}</g>`,
  skleafy:()=>`<g transform="translate(6 -32) rotate(-20)"><path d="M0 0 Q-4 -16 8 -22 Q16 -8 0 0 Z" fill="${G("#7fd04e")}" ${O2}/></g><g transform="translate(18 -30) rotate(25)"><path d="M0 0 Q-4 -14 7 -18 Q14 -6 0 0 Z" fill="${G("#5fbf45")}" ${O2}/></g>`,
  skpebble:()=>`<ellipse cx="-14" cy="18" rx="7" ry="4" fill="${G("#b7b2a6")}" ${O2}/><ellipse cx="22" cy="20" rx="5" ry="3" fill="${G("#a8a294")}" ${O2}/>`,
  skboat:()=>`<path d="M-40 14 L40 14 L28 30 H-28 Z" fill="${G("#ffffff")}" ${O}/><path d="M-40 14 L-18 2 L0 14 L18 2 L40 14" fill="none" ${O2}/>`,
  sktinyhat:()=>`<g transform="translate(12 -34)"><path d="M-8 0 L0 -14 L8 0 Z" fill="${G("#7fc4ff")}" ${O2}/><circle cy="-14" r="2.4" fill="#ff6fa6"/></g>`,
  skbirdhat:()=>`<g transform="translate(13 -33)"><path d="M-12 2 L0 -10 L12 2 Z" fill="${G("#ff6f61")}" ${O2}/></g>`,
  skfoam:()=>`<g fill="#ffffff" ${O2}><circle cx="-18" cy="-28" r="7"/><circle cx="-6" cy="-34" r="8"/><circle cx="6" cy="-36" r="6"/></g>`,
  skeraser:()=>`<g transform="translate(-30 4) rotate(-20)"><rect x="-10" y="-6" width="20" height="12" rx="3" fill="${G("#ff8fb1")}" ${O2}/><rect x="2" y="-6" width="8" height="12" rx="2" fill="${G("#7fc4ff")}" ${O2}/></g>`,
  sksplat:()=>`<g transform="translate(-8 6)"><path d="M-16 -6 Q-10 -16 -2 -8 Q6 -18 12 -6 Q22 -4 14 4 Q16 14 4 10 Q-6 16 -10 6 Q-22 4 -16 -6 Z" fill="${G("#4fb3ff")}" opacity=".85"/></g><circle cx="22" cy="-30" r="3" fill="#ff6fa6"/><circle cx="-26" cy="-14" r="2.4" fill="#7fd04e"/>`,
  skbrush:()=>`<g transform="translate(30 -2) rotate(30)"><rect x="-2" y="-20" width="4" height="22" rx="2" fill="${G("#c89260")}" ${O2}/><path d="M-3 2 Q0 12 3 2 Z" fill="#ff5c5c" ${O2}/></g>`,
  skcone:()=>`<g transform="translate(30 -4) rotate(15)"><path d="M-6 0 L0 18 L6 0 Z" fill="${G("#e0a85a")}" ${O2}/><circle cy="-4" r="7" fill="${G("#ff9ec7")}" ${O2}/><circle cx="-1" cy="-11" r="1.6" fill="#ff5c5c"/></g>`,
  skglow:()=>`<g transform="translate(12 -36)"><path d="M-6 -2 H6 L4 -12 H-4 Z" fill="${G("#ffe066")}" ${O2}/><rect x="-7" y="-2" width="14" height="3" rx="1.4" fill="#3d3a36"/></g>`,
  skkite:()=>`<g transform="translate(-8 -42)"><path d="M0 -26 L18 0 L0 26 L-18 0 Z" fill="${G("#ff6f61")}" ${O}/><path d="M0 -26 V26 M-18 0 H18" stroke="${INK}" stroke-opacity=".4" stroke-width="1.2"/></g>`,
  skdrops:()=>`<g fill="#bfe8ff" ${O2}><path d="M-22 -30 q-4 7 0 9 q4 -2 0 -9 Z"/><path d="M30 -36 q-4 7 0 9 q4 -2 0 -9 Z"/><path d="M-4 -46 q-4 7 0 9 q4 -2 0 -9 Z"/></g>`,
  skgoggles:()=>`<g transform="translate(14 -24)"><circle cx="0" cy="0" r="5.4" fill="#bfe8ff" ${O2}/><circle cx="11" cy="1" r="5" fill="#bfe8ff" ${O2}/><path d="M5 0 H6 M-5 0 L-14 -2" stroke="#8a5a33" stroke-width="2"/></g>`,
  skscarf:()=>`<path d="M0 -6 Q12 -1 26 -6 L26 0 Q12 6 0 0 Z" fill="${G("#ffffff")}" ${O2}/><path d="M4 -2 L-2 14 L6 14 L10 0 Z" fill="${G("#ffffff")}" ${O2}/>`,
  skcloud:()=>`<g transform="translate(-34 -10) scale(.7)" opacity=".9"><path d="M0 0 H62 A13 13 0 0 0 54 -22 A17 17 0 0 0 24 -28 A14 14 0 0 0 2 -14 A8 8 0 0 0 0 0 Z" fill="#ffffff" ${O}/></g>`,
  sktop:()=>`<g transform="translate(12 -34)"><rect x="-9" y="-16" width="18" height="16" rx="2" fill="${G("#5a5a5a")}" ${O2}/><rect x="-14" y="-2" width="28" height="4" rx="2" fill="${G("#5a5a5a")}" ${O2}/><rect x="-9" y="-7" width="18" height="3" fill="#ff5c5c"/></g>`,
  skmonocle:()=>`<circle cx="18" cy="-21" r="6.4" fill="none" stroke="#e0a800" stroke-width="1.8"/><path d="M23 -16 Q26 -4 20 4" fill="none" stroke="#e0a800" stroke-width="1"/>`
});

/* ---------- Scene pieces ---------- */
/* Little pencil doodles in the corners of the page: a swirl, a star and an arrow. */
const skDoodle=(x,y,k="swirl",s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N} fill="none" stroke="#3d3a36" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${{
  swirl:`<path d="M0 0 q4 -6 8 0 q2 8 -8 8 q-12 -2 -10 -12 q4 -14 18 -10"/>`,
  star:`<path d="M0 -9 L2.6 -2.6 L9 -2 L4 2.6 L5.6 9 L0 5.4 L-5.6 9 L-4 2.6 L-9 -2 L-2.6 -2.6 Z"/>`,
  heart:`<path d="M0 6 Q-10 -2 -6 -7 Q-2 -10 0 -5 Q2 -10 6 -7 Q10 -2 0 6 Z"/>`,
  zig:`<path d="M-12 0 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5"/>`,
  arrow:`<path d="M-14 4 Q0 -8 14 0 M8 -5 L14 0 L7 4"/>`}[k]}</g>`;
/* A sketchy signpost with a word on it. */
const skSign=(x,y,txt,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><rect x="-3" y="-6" width="6" height="40" rx="2" fill="${G("#c89260")}" ${O2}/><path d="M-52 -26 H44 L56 -14 L44 -2 H-52 Z" fill="${G("#fff6d8")}" ${O}/><text x="-2" y="-9" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="11" fill="#3d3a36">${txt}</text></g>`;
/* A sketched shop front on Doodle Street. */
const skShop=(x,w,h,c,roof,name)=>`<g ${N}><rect x="${x}" y="${206-h}" width="${w}" height="${h}" rx="3" fill="${G(c)}" ${O}/><path d="M${x-6} ${206-h} H${x+w+6} L${x+w} ${196-h} H${x} Z" fill="${G(roof)}" ${O}/>
  <path d="M${x} ${236-h} H${x+w}" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/>
  ${[0,1,2,3].map(i=>`<path d="M${x+i*w/4} ${230-h} h${w/4} v8 q-${w/8} 8 -${w/4} 0 Z" fill="${G(i%2?"#ffffff":roof)}" ${O2}/>`).join("")}
  <rect x="${x+8}" y="${248-h}" width="${w/2-14}" height="${Math.min(46,h-62)}" rx="3" fill="${LG("#d8f2ff","#8fd0ff")}" ${O2}/>
  <rect x="${x+w/2+6}" y="${246-h}" width="${w/2-14}" height="${h-46}" rx="4" fill="${G(roof)}" ${O}/>
  <text x="${x+w/2}" y="${222-h}" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="10" fill="#3d3a36">${name}</text></g>`;
const skTree=(x,y,s=1,c="#5fbf45")=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><rect x="-6" y="-34" width="12" height="36" rx="3" fill="${G("#8a5a33")}" ${O2}/>${bushBall(0,-52,26,c)}${bushBall(-18,-40,16,c)}${bushBall(18,-40,16,c)}</g>`;
const skBalloon=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})" ${N}><path d="M-26 0 Q-30 -40 0 -44 Q30 -40 26 0 Q14 20 6 26 H-6 Q-14 20 -26 0 Z" fill="${G("#ff8fb8")}" ${O}/><path d="M-10 -42 Q-16 -10 -6 26 M10 -42 Q16 -10 6 26" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="1.4"/><path d="M-6 26 L-8 36 M6 26 L8 36" stroke="${INK}" stroke-width="1.2"/><rect x="-9" y="36" width="18" height="12" rx="2" fill="${G("#c89260")}" ${O2}/></g>`;
const skPlane=(x,y,r=0,s=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-30 0 L34 -6 L-16 10 Z" fill="${G("#ffffff")}" ${O}/><path d="M-16 10 L-10 2 L34 -6" fill="${G("#e3edf7")}" ${O2}/><path d="M-30 0 L-10 2" stroke="${INK}" stroke-opacity=".3" stroke-width="1.2"/></g>`;
