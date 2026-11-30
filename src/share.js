/* ---------- Share card (Nov 30) ----------
   After a world is finished (and from a finished world's Duck Log), one tap makes a picture:
   the world, every duck in it, "I found all 9 ducks in Spooky Manor!" and quackersgame.com.
   Duck Masters get their own card. The picture never has a name, a board name or anything about the player.
   The phone's share sheet opens with the picture when it can; otherwise "Save picture" downloads it. */
const SHARE_W=1080, SHARE_H=1350; /* 4:5, the size Instagram posts like */
const shareSvg=(vb,w,h,inner)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}"><defs>${[...GR.values()].join("")}</defs>${inner}</svg>`;
function shareImg(svg){ return new Promise((ok,no)=>{ const im=new Image(); const u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));
  im.onload=()=>{ URL.revokeObjectURL(u); ok(im); }; im.onerror=e=>{ URL.revokeObjectURL(u); no(e); }; im.src=u; }); }
function shareRound(c,x,y,w,h,r){ c.beginPath(); c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r); c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath(); }
function shareFit(c,text,max,size,weight="900"){ let s=size; do{ c.font=`${weight} ${s}px Grandstander, "Arial Rounded MT Bold", sans-serif`; s-=2; }while(c.measureText(text).width>max&&s>24); }
function shareText(c,text,x,y,fill,stroke){ c.lineJoin="round"; if(stroke){ c.lineWidth=stroke; c.strokeStyle=INK; c.strokeText(text,x,y); } c.fillStyle=fill; c.fillText(text,x,y); }
/* Ducks laid out in rows, as one picture. */
function sharePips(ducks,width,one){ const n=ducks.length, per=one||n<=7?n:n<=16?Math.ceil(n/2):Math.ceil(n/3), rows=Math.ceil(n/per), cell=Math.min(150,width/per);
  const inner=ducks.map((d,i)=>{ const r=Math.floor(i/per), inRow=Math.min(per,n-r*per), c=i-r*per;
    const x=(width-inRow*cell)/2+c*cell+cell/2, y=r*cell*.92+cell/2+cell*.13; return `<g transform="translate(${x} ${y}) scale(${cell/100})">${fxDuckArt(d)}</g>`; }).join("");
  return {inner, w:width, h:rows*cell*.92+cell*.12}; }
async function makeShareCard(w,master){
  const cv=document.createElement("canvas"); cv.width=SHARE_W; cv.height=SHARE_H; const c=cv.getContext("2d");
  try{ await Promise.all(["900 80px Grandstander","800 40px Grandstander"].map(f=>document.fonts.load(f))); }catch(e){}
  const sky=c.createLinearGradient(0,0,0,SHARE_H); sky.addColorStop(0,"#BFE6FF"); sky.addColorStop(1,"#6FC0F5"); c.fillStyle=sky; c.fillRect(0,0,SHARE_W,SHARE_H);
  /* soft sun rays */
  c.save(); c.translate(SHARE_W/2,520); c.fillStyle="rgba(255,255,255,.18)"; for(let i=0;i<16;i++){ c.rotate(Math.PI/8); c.beginPath(); c.moveTo(0,0); c.lineTo(-70,-1100); c.lineTo(70,-1100); c.closePath(); c.fill(); } c.restore();
  /* logo: the Q badge plus "uackers" */
  const logo=await shareImg(shareSvg("16 20 190 168",150,133,QMARK)); c.textBaseline="alphabetic"; c.textAlign="left";
  c.font=`900 104px Grandstander, sans-serif`; const lw=c.measureText("uackers").width, lx=(SHARE_W-(150+lw-8))/2;
  c.drawImage(logo,lx,36,150,133); shareText(c,"uackers",lx+142,148,"#FFCB2F",14);
  /* picture: the world, or for a Duck Master the crowned duck */
  const px=70, py=200, pw=SHARE_W-140, ph=540;
  c.save(); shareRound(c,px,py,pw,ph,44); c.fillStyle="#fff"; c.fill(); c.clip();
  if(master){ const g=c.createRadialGradient(SHARE_W/2,py+ph/2,40,SHARE_W/2,py+ph/2,520); g.addColorStop(0,"#FFF6C9"); g.addColorStop(1,"#FFCB2F"); c.fillStyle=g; c.fillRect(px,py,pw,ph);
    const ducks=WORLDS.map(x=>wDucks(x)[wDucks(x).length-1]).filter(Boolean).slice(0,12), p=sharePips(ducks,pw-40,true);
    const crown=await shareImg(shareSvg("-46 -58 92 90",380,372,toyDuck(YEL,"crown"))); c.drawImage(crown,(SHARE_W-380)/2,py+30,380,372);
    const pi=await shareImg(shareSvg(`0 0 ${p.w} ${p.h}`,pw-40,Math.round((pw-40)*p.h/p.w),p.inner)); const ph2=(pw-40)*p.h/p.w; c.drawImage(pi,px+20,py+ph-ph2-20,pw-40,ph2); }
  else { THUMB=true; let scene; try{ scene=w.areas[w.start].draw({}); }finally{ THUMB=false; }
    const im=await shareImg(shareSvg("0 35 400 230",pw,ph,scene)); c.drawImage(im,px,py,pw,ph); }
  c.restore(); c.lineWidth=10; c.strokeStyle=INK; shareRound(c,px,py,pw,ph,44); c.stroke();
  /* the words */
  const n=master?allDucks():wTotal(w);
  const l1=master?"I'm a Duck Master!":`I found all ${n} ducks`, l2=master?`All ${n} ducks in ${WORLDS.length} worlds!`:`in ${w.name}!`;
  c.textAlign="center"; shareFit(c,l1,SHARE_W-120,86); shareText(c,l1,SHARE_W/2,840,"#fff",16);
  shareFit(c,l2,SHARE_W-120,master?62:86); shareText(c,l2,SHARE_W/2,master?930:940,"#FFCB2F",16);
  /* a row of the ducks from this world */
  if(!master){ const p=sharePips(wDucks(w),SHARE_W-160); const sc=Math.min(1,195/p.h), dw=p.w*sc, dh=p.h*sc;
    const pi=await shareImg(shareSvg(`0 0 ${p.w} ${p.h}`,Math.round(dw),Math.round(dh),p.inner)); c.drawImage(pi,(SHARE_W-dw)/2,965+(195-dh)/2,dw,dh); }
  else { c.font="800 46px Grandstander, sans-serif"; shareText(c,"Every world. Every duck.",SHARE_W/2,1060,INK,0); }
  /* the address */
  c.font="900 58px Grandstander, sans-serif"; const site="quackersgame.com", sw=c.measureText(site).width+80;
  shareRound(c,(SHARE_W-sw)/2,1220,sw,92,46); c.fillStyle="#FFCB2F"; c.fill(); c.lineWidth=8; c.strokeStyle=INK; c.stroke();
  shareText(c,site,SHARE_W/2,1287,INK,0);
  c.font="800 40px Grandstander, sans-serif"; shareText(c,"Can you find them all?",SHARE_W/2,1200,"#fff",10);
  return new Promise(ok=>cv.toBlob(b=>ok(b),"image/png")); }
function openShareCard(w,master){
  const name=master?"duck-master":w.id, txt=master?"I'm a Duck Master in Quackers! Can you find every duck?":`I found all the ducks in ${w.name} in Quackers! Can you find them all?`;
  openSheet(`<div class="shc"><div class="shimg" id="shImg"><span class="lbload">Making your picture...</span></div>
   <div class="frbtns"><button type="button" class="go" id="shShare" disabled>${SHAREIC}Share picture</button><button type="button" class="go ghost" id="shSave" disabled>${SHSAVEIC}Save picture</button></div>
   <div class="lbmsg" id="shMsg" role="status" hidden></div>
   <small class="ibnote">The picture shows your ducks and quackersgame.com, nothing about you. Ask a grown-up before you share it.</small></div>`,master?"Share: Duck Master":"Share your ducks");
  const say=(ok,t)=>{ const m=$("shMsg"); if(!m) return; m.hidden=false; m.className="lbmsg "+(ok?"yes":"no"); m.textContent=t; };
  makeShareCard(w,master).then(blob=>{ const box=$("shImg"); if(!box) return; if(!blob){ say(false,"Couldn't make the picture. Try again."); return; }
    const url=URL.createObjectURL(blob); box.innerHTML=`<img src="${url}" alt="${txt.replace(/"/g,"")}">`;
    let file=null; try{ file=new File([blob],`quackers-${name}.png`,{type:"image/png"}); }catch(e){}
    const sb=$("shShare"), vb=$("shSave");
    let canFiles=false; try{ canFiles=!!(file&&navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})); }catch(e){}
    if(canFiles) sb.disabled=false; else sb.hidden=true;
    vb.disabled=false;
    sb.addEventListener("click",()=>{ navigator.share({files:[file],text:txt+" quackersgame.com"}).then(()=>{ if(sb.isConnected) say(true,"Shared! Thanks for telling friends about Quackers."); })
      .catch(e=>{ if(!sb.isConnected||(e&&e.name==="AbortError")) return; say(false,"The share menu didn't open. Tap Save picture instead."); }); });
    vb.addEventListener("click",()=>{ const a=document.createElement("a"); a.href=url; a.download=`quackers-${name}.png`; document.body.appendChild(a); a.click(); a.remove(); pop();
      say(true,"Saved! On a phone you can also press and hold the picture to save it."); });
  }).catch(()=>say(false,"Couldn't make the picture. Try again."));
  pop(); }
const SHSAVEIC=`<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 V15 M7 10 L12 15 L17 10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 19 H19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>`;
/* A Share button on a finished world's Duck Log. */
{ const log0=openLog; openLog=function(){ const r=log0(); const w=W[S.world];
    if(w&&wFound(w)>=wTotal(w)){ const n=$("sheet").querySelector(".note"); if(n){ const b=document.createElement("button"); b.type="button"; b.className="go shbtn"; b.innerHTML=`${SHAREIC}Share my ducks`;
      b.addEventListener("click",()=>openShareCard(w,false)); n.after(b); } }
    return r; }; }
/* Duck Masters can share from the home badge too. */
{ const home0=goHome; goHome=function(){ const r=home0(); const m=$("scrHome").querySelector(".master");
    if(m&&!m.querySelector(".shmini")){ m.setAttribute("role","group"); const b=document.createElement("button"); b.type="button"; b.className="shmini"; b.innerHTML=`${SHAREIC}<span>Share</span>`; b.setAttribute("aria-label","Share your Duck Master picture");
      b.addEventListener("click",()=>openShareCard(null,true)); m.appendChild(b); } return r; }; }
