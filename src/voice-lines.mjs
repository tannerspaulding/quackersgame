/* Writes voice/lines.json: every line Mitchell says in the game, for the voice booth in the admin area.
   It opens the built game with a pretend screen, puts every world's quests in every state and writes down what the game says,
   so a new world's lines (and changed words) show up in the booth by themselves. Run by build.py; needs Node, nothing else. */
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import {fileURLToPath} from "node:url";
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),"..");
const js=[...fs.readFileSync(path.join(root,"index.html"),"utf8").matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join("\n;\n");
/* A pretend element: any call works, and lists are empty. */
const fake=()=>{ const own=new Map([["hidden",true],["textContent",""],["innerHTML",""],["value",""],["length",0],["isConnected",false],["offsetWidth",400],["clientWidth",400],["clientHeight",700]]);
  const f=function(){}; const p=new Proxy(f,{ get(_,k){ if(k===Symbol.toPrimitive) return ()=>""; if(k===Symbol.iterator) return function*(){}; if(own.has(k)) return own.get(k); if(k==="then"||typeof k==="symbol") return undefined;
      if(/^(querySelectorAll|getElementsBy\w+)$/.test(k)) return ()=>[]; if(k==="getBoundingClientRect") return ()=>({left:0,top:0,width:400,height:700,right:400,bottom:700}); if(k==="getContext") return ()=>null; if(k==="getAttribute") return ()=>null; if(/^(contains|hasAttribute|matches)$/.test(k)) return ()=>false;
      const c=fake(); own.set(k,c); return c; }, set(_,k,v){ own.set(k,v); return true; }, has:()=>true, apply:()=>fake(), construct:()=>fake() }); return p; };
function run(month){ const doc=fake(), store=new Map(), w={ console:{log(){},warn(){},error(){}},document:doc,navigator:{userAgent:"voice-lines",platform:"",maxTouchPoints:0,language:"en-US"},
    location:new URL(`https://example.test/?night=0&month=${month}`),localStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)},
    matchMedia:()=>({matches:true,addEventListener(){},addListener(){}}),addEventListener(){},removeEventListener(){},dispatchEvent(){},setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},requestAnimationFrame:()=>0,cancelAnimationFrame(){},
    fetch:()=>Promise.reject(new Error("offline")),scrollTo(){},innerWidth:400,innerHeight:800,devicePixelRatio:1,history:{replaceState(){},pushState(){}},URL,URLSearchParams,crypto:globalThis.crypto,performance,getComputedStyle:()=>fake(),Event:class{},CustomEvent:class{},Image:class{},Audio:class{} };
  w.sessionStorage=w.localStorage; w.window=w.self=w.globalThis=w; vm.createContext(w); vm.runInContext("{ const n=Date.now; Date.now=()=>Math.max(n(),Date.UTC(2027,0,15)); }",w); /* lists lines that open later too, so Mitchell can record them ahead */ vm.runInContext(js,w,{timeout:20000});
  return JSON.parse(vm.runInContext(`(()=>{ const out=[], intro=[], art={}, st=setTimeout; let at; S.sound=true; say=(t,id)=>{ out.push([id,t,at]); return true; }; window.setTimeout=setTimeout=(f,ms)=>{ if(ms===350) f(); return 0; };
    for(const w of WORLDS){ const hd=helperDuck(w), hol=HOL.find(h=>h.world===w.id), sp=w.special; at=w.name;
      for(const H of [0,1,2]) for(const X of [0,1,2]) for(const O of [0,1,2]){ S.world=w.id; S.found.clear(); S.tokens.length=0;
        if(H) regDucks(w).forEach(d=>S.found.add(d.id)); if(H===2&&hd) S.found.add(hd.id);
        if(sp&&X){ S.tokens.push(...Object.keys(sp.tokens)); if(X===2) S.found.add(sp.id); }
        if(hol&&O){ S.tokens.push(...Object.keys(hol.tokens)); if(O===2) S.found.add(hol.id); }
        openQuests(); if(holLive(hol)) openHolidayQuest(hol);
        for(const q of quests(w)){ if(!H&&!X) intro.push([q.clip,q.say,w.name]); art[q.clip.replace(/-ready$/,"")]=q.art; } } }
    art.duck=toyDuck({body:"#ffcb2f",wing:"#f0a500",beak:"#ff8a3d"},"");
    return JSON.stringify({out,intro,art,defs:[...GR.values()].join(""),hol:HOL.map(h=>({id:h.id,name:h.name,holiday:h.holiday,items:h.items,m:h.m+1})),special:WORLDS.filter(w=>w.special).map(w=>({id:w.special.id,name:w.special.name}))}); })()`,w,{timeout:30000})); }
const said=new Map(), intro=new Map(), art={}, defs=new Map(); let info;
const first=run(3), months=[...new Set(first.hol.map(h=>h.m))];
for(const r of [first,...months.map(run)]){ info=r; Object.assign(art,r.art);
  for(const m of r.defs.matchAll(/<(\w+)\b[^>]*\bid="([^"]+)"[\s\S]*?<\/\1>/g)) defs.set(m[2],m[0]);
  /* The hello is the same in every world, so it is recorded once: hello-1 (one friend), hello-2 (two friends). */
  for(let [id,text,world] of r.out){ if(/-quests$/.test(id)) id="hello-"+(/! A friend/.test(text)?1:/! Two/.test(text)?2:/! Three/.test(text)?3:4);
    if(said.has(id)&&said.get(id).text!==text) throw new Error(`two texts for one voice line: ${id}`); if(!said.has(id)) said.set(id,{id,text,world}); }
  for(const [id,text,world] of r.intro) if(!intro.has(id)) intro.set(id,{id,text,world,extra:true}); }
for(const id of said.keys()) intro.delete(id);
const HO=Object.fromEntries(info.hol.map(h=>[h.id,h])), SP=Object.fromEntries(info.special.map(s=>[s.id,s])), order=["hello","holiday","helper","special","extra"];
const lines=[...said.values(),...intro.values()].map(l=>{ const b=l.id.replace(/-ready$/,""), ready=b!==l.id; let kind,name,when;
  if(/^hello-/.test(l.id)){ const n=["","One friend needs","Two friends need","Three friends need"][+l.id.slice(6)]||"Some friends need"; kind="hello"; name=n+" help"; when="Mitchell's hello in lots of worlds"; }
  else if(HO[b]){ const h=HO[b]; kind="holiday"; name=`${h.name}: ${ready?`all ${h.items} found`:"start"}`; when=ready?`When you find all the ${h.items} in ${l.world}`:`When the ${h.holiday} quest starts`; }
  else if(l.extra){ kind="extra"; name=l.world+(SP[b]?": special duck":""); when=`A special hello for ${l.world}`; }
  else if(SP[b]){ kind="special"; name=SP[b].name; when=`When you find everything for the ${SP[b].name} in ${l.world}`; }
  else { const t=/ and tap (the )?(.+?)\.$/.exec(l.text); kind="helper"; name=t?t[2]:l.world; when=`When you've found all the ducks for ${t?(t[1]||"")+t[2]:"the helper"} in ${l.world}`; }
  return {id:l.id,text:l.text,kind,name,when,world:l.world,art:kind==="hello"?"duck":b,...(l.extra?{extra:true}:{})}; });
lines.sort((a,b)=>order.indexOf(a.kind)-order.indexOf(b.kind));
if(lines.filter(l=>!l.extra).length<20||!said.has("hello-1")) throw new Error("the voice line list looks too short");
/* Each picture stands alone, with only the colors it uses. */
const pic=s=>{ const need=new Set(), dig=x=>{ for(const m of x.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)){ const k=m[1]||m[2]; if(!need.has(k)&&defs.has(k)){ need.add(k); dig(defs.get(k)); } } }; dig(s);
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-46 -60 92 92" width="92" height="92"><defs>${[...need].map(k=>defs.get(k)).join("")}</defs>${s}</svg>`; };
const pics={}; for(const l of lines) if(art[l.art]&&!pics[l.art]) pics[l.art]=pic(art[l.art]);
fs.mkdirSync(path.join(root,"voice"),{recursive:true}); fs.writeFileSync(path.join(root,"voice","lines.json"),JSON.stringify({lines,art:pics}));
console.log(`voice lines: ${lines.filter(l=>!l.extra).length}, plus ${lines.filter(l=>l.extra).length} extra`);
