/* Get Well Hospital: a sick duck has to feel better before it joins your Duck Log. Tap it, pick what will help, and then it's yours. */
{ const place0=place;
  place=function(id,x,y,s,o={}){ const d=DUCK[id];
    if(d&&d.sick&&!THUMB&&!S.found.has(id)&&!hsCured(id)){ const a=d.art; d.art=()=>hsSickArt(d);
      try{ return place0(id,x,y,s,o).replace('aria-label="Something hiding"','aria-label="A sick duck. Tap to help it feel better"'); }
      finally{ if(a) d.art=a; else delete d.art; } }
    return place0(id,x,y,s,o); }; }
let hsCatch0=null;
function hsCure(d){
  const others=Object.keys(HSREM).filter(k=>k!==d.sick.rem).sort(()=>Math.random()-.5).slice(0,2);
  const keys=others.concat(d.sick.rem).sort(()=>Math.random()-.5);
  blip();
  openSheet(`<p class="note">${d.sick.say} This duck has ${d.sick.ail}. What will help it feel better?</p><div class="hscure">${keys.map(k=>`<button type="button" class="hsrem" data-rem="${k}"><svg viewBox="-22 -22 44 44" aria-hidden="true">${HSREM[k].icon(1.3)}</svg><b>${HSREM[k].name}</b></button>`).join("")}</div><p class="note hsmsg" id="hsMsg" aria-live="polite"></p>`,"Help this duck feel better");
  $("sheet").querySelectorAll(".hsrem").forEach(b=>b.addEventListener("click",()=>{
    const k=b.dataset.rem;
    if(k!==d.sick.rem){ blip(); b.classList.add("no"); b.disabled=true; $("hsMsg").textContent=`Hmm, ${HSREM[k].say} won't help with ${d.sick.ail}. Try another one!`; return; }
    if(hsCured(d.id)) return;
    b.classList.add("yes"); pop();
    (S.flags.hospital=S.flags.hospital||{})["cure_"+d.id]=1; save();
    $("hsMsg").textContent=`${HSREM[k].name}! That's just what it needed.`;
    setTimeout(()=>{ closeSheet(); if(S.screen!=="world"||S.world!=="hospital") return; rerender(); toast("All better!",1400);
      setTimeout(()=>{ const l=layer(), n=l&&l.querySelector(`.duck[data-duck="${d.id}"]`); if(n&&!S.found.has(d.id)&&hsCatch0) hsCatch0(n); },700); },650);
  }));
}
{ const catch0=catchDuck; hsCatch0=catch0;
  catchDuck=function(g){ const id=g&&g.dataset&&g.dataset.duck, d=id&&DUCK[id];
    if(d&&d.sick&&!S.found.has(id)&&!hsCured(id)){ hsCure(d); return; }
    return catch0(g); }; }
