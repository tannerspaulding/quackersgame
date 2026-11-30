/* ---------- "Add Quackers to your Home Screen" nudge (iPhone and iPad Safari only) ----------
   Safari can wipe a website's saved data when it hasn't been played for a while. A game opened from the
   Home Screen keeps its own storage, so its ducks stay safe. The card shows on the home screen once a player has
   3 ducks to lose, never inside the Home Screen app itself or inside apps like Instagram (they can't add it).
   "Not now" hides it for 7 days; after 3 "Not now"s it stays hidden. Nothing is sent anywhere. */
const A2HS="quackers-a2hs";
const a2iOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
const a2InApp=()=>/FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|TikTok|musical_ly|GSA\/|Twitter/i.test(navigator.userAgent);
const a2Standalone=()=>!!navigator.standalone||!!(window.matchMedia&&matchMedia("(display-mode: standalone)").matches);
function a2hsState(){ try{ const j=JSON.parse(localStorage.getItem(A2HS)||"null"); if(j&&typeof j==="object") return j; }catch(e){} return {n:0,until:0}; }
function a2hsWant(){ if(!a2iOS()||a2Standalone()||a2InApp()) return false;
  const st=a2hsState(); return S.found.size>=3&&(st.n|0)<3&&Date.now()>=(st.until||0); }
const A2SHARE=`<svg class="a2share" viewBox="0 0 24 24" aria-label="the Share button" role="img"><path d="M12 3v12M8 7l4-4 4 4" fill="none" stroke="#2387D9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="#2387D9" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function a2hsCard(){
  if(!a2hsWant()||$("a2hs")) return;
  const at=$("scrHome").querySelector(".wtitle"); if(!at) return;
  const el=document.createElement("div"); el.id="a2hs"; el.className="a2hs"; el.setAttribute("role","note");
  el.innerHTML=`<svg viewBox="-36 -44 78 70" aria-hidden="true">${toyDuck(YEL)}</svg>
   <div><b>Keep your ducks safe!</b><small>Tap ${A2SHARE} then <b>Add to Home Screen</b>.</small></div>
   <button type="button" class="a2x" id="a2x">Not now</button>`;
  at.before(el);
  $("a2x").addEventListener("click",()=>{ const st=a2hsState(); st.n=(st.n|0)+1; st.until=Date.now()+7*864e5;
    try{ localStorage.setItem(A2HS,JSON.stringify(st)); }catch(e){} el.remove(); blip(); });
}
/* Watch the home screen itself: the home button calls the first goHome directly, so wrapping goHome would miss it. */
try{ new MutationObserver(()=>{ try{ if(S.screen==="home") a2hsCard(); }catch(e){} }).observe($("scrHome"),{childList:true}); a2hsCard(); }catch(e){}
/* Ask the browser to keep this game's saved data. Safari says yes most often for a game opened from the Home Screen. */
try{ if(navigator.storage&&navigator.storage.persist&&S.found.size) navigator.storage.persisted().then(p=>{ if(!p) navigator.storage.persist(); }).catch(()=>{}); }catch(e){}
