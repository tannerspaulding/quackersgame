/* Where am I running? The very same code runs on the dev site and the live site.
   It looks at the web address and picks the matching backend, so test plays on the dev
   site go to the dev database and never touch the real stats or leaderboard. */
window.QENV=(function(){
  const h=location.hostname;
  const dev=h==="dev.quackersgame.com"||/(^|\.)quackersgame\.pages\.dev$/.test(h);
  const live=!dev&&/(^|\.)quackersgame\.com$/.test(h);
  return { dev, live, online:dev||live,
    api: dev?"https://quackers-api-dev.tannerspaulding81.workers.dev":"https://quackers-api.tannerspaulding81.workers.dev",
    game: dev?"https://dev.quackersgame.com/":"https://quackersgame.com/" };
})();
/* A bright DEV tag on the dev site, so you always know which one you're testing. */
if(window.QENV.dev){
  document.title="DEV · "+document.title;
  const tag=()=>{ if(document.getElementById("devTag")) return; const d=document.createElement("div"); d.id="devTag"; d.textContent="DEV";
    d.setAttribute("aria-label","This is the dev site, for testing");
    d.style.cssText="position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:99999;background:#FF4FA3;color:#fff;font:800 13px/1 Grandstander,system-ui,sans-serif;letter-spacing:2px;padding:6px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.25);pointer-events:none";
    document.body.appendChild(d); };
  document.body?tag():document.addEventListener("DOMContentLoaded",tag);
}
