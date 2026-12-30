/* ---------- Wheezy's Army (Mitchell's January campaign, Dec 29) ----------
   A limited-time world, Wheezy's World: 25 sky islands like the Shadowscape Duck's, with 94 void ducks hiding all over.
   Find all 94, then tap Wheezy in the middle: he opens a portal to each of his 6 generals, who hide in the normal worlds.
   94 + 6 = 100. Tap Wheezy again and he joins your ducks.
   WHEN: only on the dates in WZRUNS (the player's own clock). To bring Wheezy back in another month, add one line there.
     Somebody who has started gets WZGRACE extra days after the last day, the same as holiday ducks. After that everything they
     found is kept, and they carry on from there when he comes back.
   WHO: everybody, even with only one world open. His portals go to worlds that are still locked too.
   COUNTING: the 94, the generals and Wheezy count on Top Ducks. They are not in the ducks-found total, the world count,
     unlocking or Duck Master, because they are only here for a while.
   SAVED: found ducks in S.found like all others, and S.flags.wheezy.hunt = the general hunt has started. Save codes carry both.
   TEST: ?month=1&day=10 (month 12 means December 2026, every other month means 2027). */
const WZRUNS=[{from:"2026-12-31",to:"2027-01-31",until:"January 31"}];
const WZGRACE=3, WZTOTAL=94;
const wzDay=()=>{ let n=new Date(); try{ const q=new URLSearchParams(location.search), m=+q.get("month"); if(m>=1&&m<=12) n=new Date(m===12?2026:2027,m-1,NOW_DAY,12); }catch(e){}
  return `${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`; };
const wzNum=d=>{ const [y,m,k]=d.split("-").map(Number); return Math.round(Date.UTC(y,m-1,k)/864e5); };

/* ---------- The 94 void ducks: [name, what it carries, hint], four or three to a place ---------- */
const WZPLACES={
 comet:["Comet Perch",0,0,[["Private Fizz","goggles","Behind the comet"],["Private Cinder","pot","Under a loose rock"],["Private Orbit","crystal","Riding a floating rock"]]],
 dome:["Star Dome",1,0,[["Private Lens","scope","Up on the dome"],["Private Twinkle","star","Behind the star charts"],["Private Nova","goggles","In a crate"],["Private Midnight","robe","In the dark by the wall"]]],
 gate:["Moon Gate",2,0,[["Private Eclipse","robe","Stepping out of the portal"],["Private Crescent","lamp","Behind a stone pillar"],["Private Luna","sprig","Under a bush"]]],
 thunder:["Thunder Tower",3,0,[["Private Rumble","drum","Behind the tower"],["Private Zap","cap","Up at the window"],["Private Static","tool","Under a storm cloud"],["Private Crackle","crystal","Next to the crystals"]]],
 nest:["Cloud Nest",4,0,[["Private Fluff","plume","Snug in the nest"],["Private Egbert","pot","Under a very big egg"],["Private Drift","scarf","Behind a cloud"]]],
 crystal:["Crystal Garden",0,1,[["Private Prism","crystal","Behind the tallest crystal"],["Private Glint","none","Between two crystals"],["Private Shard","tool","Inside a crystal that moves"],["Private Glimmer","lamp","Over by the edge"]]],
 drums:["Drum Hill",1,1,[["Private Boom","drum","Behind the biggest drum"],["Private Tap-Tap","drum","Under a drum"],["Private Tempo","bugle","On top of the hill"],["Private Ditty","plume","Behind a bush"]]],
 bridge:["Banner Bridge",2,1,[["Private Plank","flag","Halfway across the bridge"],["Private Troll","robe","Under the bridge"],["Private Ribbon","scarf","Behind a banner"],["Private Rope","cap","Inside a barrel"]]],
 forge:["Bolt Forge",3,1,[["Private Clank","tool","Behind the forge"],["Private Ember","pot","Next to the anvil"],["Private Rivet","goggles","In a crate of bolts"],["Private Soot","none","Up by the chimney"]]],
 falls:["Purple Falls",4,1,[["Private Splash","float","Floating in the pool"],["Private Mist","snorkel","Behind the waterfall"],["Private Pebble","none","Under a wet rock"]]],
 woods:["Echo Woods",0,2,[["Private Acorn","sprig","Behind a twisty tree"],["Private Hush","robe","In the shadows between the trees"],["Private Bramble","sprig","Inside a bush"],["Private Owlbert","scope","Up in a treetop"]]],
 tents:["Tent Town",1,2,[["Private Snooze","scarf","Asleep behind a tent"],["Private Bunk","cap","Inside a tent"],["Private Marshmallow","chef","By the campfire"],["Private Blanket","robe","Under a pile of blankets"]]],
 home:["Wheezy's Island",2,2,[["Private First","cap","Behind the tree"],["Private Shadow","none","Right behind Wheezy"],["Private Giggle","plume","In a bush"],["Private Sparkle","crystal","Behind the crystals"]]],
 parade:["Parade Ground",3,2,[["Private March","flag","Marching at the back"],["Private Salute","cap","Behind the big flag"],["Private Trumpet","bugle","On the winner's stand"],["Private Left-Right","drum","Under a drum"]]],
 lookout:["Lookout Rock",4,2,[["Private Spy","scope","At the very top"],["Private Ladder","cap","Behind the ladder"],["Private Boulder","pot","Under the boulder"],["Private Breeze","scarf","Out on a tiny island"]]],
 shroom:["Mushroom Hollow",0,3,[["Private Button","shroom","Under the big mushroom"],["Private Spore","shroom","Behind a pink mushroom"],["Private Toadstool","shroom","Inside a mushroom that tips"],["Private Moss","sprig","In the tall grass"]]],
 mess:["Mess Hall",1,3,[["Private Soup","chef","Behind the soup pot"],["Private Crumb","chef","Under the table"],["Private Noodle","pot","In a barrel"],["Private Pickle","none","Behind the crates"]]],
 steps:["Portal Steps",2,3,[["Private Step","lamp","Near the top step"],["Private Blink","robe","Peeking out of a portal"],["Private Hop","cap","Under a loose step"],["Private Echo","goggles","Beside the other portal"]]],
 laundry:["Robe Laundry",3,3,[["Private Sock","scarf","Behind a hanging robe"],["Private Button-Up","robe","Behind another robe"],["Private Bubbles","float","In the washtub"],["Private Basket","none","Inside the basket"]]],
 library:["Whisper Library",4,3,[["Private Page","book","On the top shelf"],["Private Shh","book","Behind a stack of books"],["Private Bookmark","scarf","Behind a book that slides"],["Private Riddle","lamp","Next to the lamp"]]],
 airship:["Lost Airship",0,4,[["Private Captain","cap","At the front of the ship"],["Private Balloon","goggles","On top of the balloon"],["Private Anchor","tool","Behind the anchor"],["Private Cargo","pot","In a crate"]]],
 harbor:["Cloud Harbor",1,4,[["Private Sailor","scope","In the pink boat"],["Private Dock","snorkel","Under the dock"],["Private Foggy","scarf","Behind a low cloud"]]],
 flip:["Upside-Down Island",2,4,[["Private Topsy","cap","Hanging from the ceiling"],["Private Turvy","shroom","Behind an upside-down tree"],["Private Dizzy","goggles","Under an upside-down rock"],["Private Wobble","float","Right way up, for once"]]],
 clock:["Clockwork Ruins",3,4,[["Private Tick","tool","Behind a big gear"],["Private Tock","tool","Behind the clock face"],["Private Cog","goggles","Inside a broken pillar"]]],
 pond:["Glow Pond",4,4,[["Private Lily","float","On a lily pad"],["Private Ripple","snorkel","In the glowing water"],["Private Reed","sprig","Behind the reeds"],["Private Firefly","lamp","Under a glowing rock"]]]};
const WZKEYS=Object.keys(WZPLACES);
const wzAt=(c,r)=>WZKEYS.find(k=>WZPLACES[k][1]===c&&WZPLACES[k][2]===r);

/* ---------- Drawing helpers. V = a void duck, TP = something you tap to move it out of the way. ---------- */
const V=(k,n,x,y,s=.4,o={})=>place(`wz_${k}${n}`,x,y,s,Object.assign({noShadow:!!o.up},o));
const TP=(F,key,label,art,move,duck)=>F[key]?`${duck}<g ${N} transform="${move}">${art}</g>`:act(key,label,art);
const wzRot=(x,y,dx,dy,r)=>`translate(${dx} ${dy}) rotate(${r} ${x} ${y})`;
const WZDRAW={
 comet:F=>`${wzIsle(200,240,184,40,200)}
  <g ${N}><path d="M150 176 Q250 70 420 -40 Q300 90 196 210 Z" fill="#8ff3ff" opacity=".35"/><path d="M160 180 Q250 100 360 30 Q280 110 190 200 Z" fill="#fff" opacity=".35"/></g>
  ${V("comet",1,212,196,.42)}<g ${N}><circle cx="150" cy="196" r="62" fill="#8ff3ff" opacity=".14"/><path d="M98 208 Q94 164 128 148 Q168 136 192 164 Q210 196 190 220 Q150 244 112 230 Q100 224 98 208 Z" fill="${G("#6f8fe0")}" ${WZE}/><circle cx="130" cy="180" r="10" fill="#3f4fa8" opacity=".6"/><circle cx="164" cy="200" r="13" fill="#3f4fa8" opacity=".55"/><circle cx="160" cy="166" r="7" fill="#3f4fa8" opacity=".5"/>${wzGrass(70,240)}${wzGrass(330,232,1.1)}</g>
  ${TP(F,"cm1","A loose space rock",wzRock(300,250,1.05,"#7f6fd0"),wzRot(300,250,44,2,38),V("comet",2,300,238,.42))}
  ${V("comet",3,340,78,.36,{up:1,flip:1})}${wzFloatRock(338,92,1,1)}${wzCryst(52,236,.55,"#b9a6ff")}`,
 dome:F=>`${wzIsle(200,244,186,38,190)}
  ${V("dome",1,248,84,.36,{up:1})}<g ${N}><path d="M104 230 V170 H280 V230 Q190 246 104 230 Z" fill="${G("#a99bff")}" ${WZE}/><path d="M96 172 Q98 84 192 82 Q286 84 288 172 Z" fill="${G("#6a4fd0")}" ${WZE}/><path d="M180 84 L160 172 H226 L206 84 Z" fill="#150a3a"/>${[[182,120],[196,146],[176,152],[202,112]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="1.8" fill="#fff"/>`).join("")}<g transform="rotate(-32 196 140)"><rect x="186" y="82" width="22" height="66" rx="4" fill="${G("#dfe6f5")}" ${WZE}/><rect x="182" y="74" width="30" height="14" rx="4" fill="${G("#8a6cf0")}" ${WZE}/></g><path d="M96 172 H288" stroke="#dfe6f5" stroke-width="5" stroke-linecap="round"/>${wzWin(130,204)}${wzWin(256,204)}<path d="M178 234 V206 Q178 190 194 190 Q210 190 210 206 V235 Z" fill="#2b1a7a" ${WZE}/></g>
  ${V("dome",4,82,232,.42)}${TP(F,"do1","A big star chart",`<g><rect x="308" y="176" width="58" height="50" rx="4" fill="${G("#1c1158")}" stroke="#dfe6f5" stroke-width="3"/><path d="M318 212 L330 192 L344 204 L356 186" fill="none" stroke="#8ff3ff" stroke-width="1.6"/>${[[318,212],[330,192],[344,204],[356,186]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="3" fill="#fff"/>`).join("")}<path d="M318 226 L312 250 M356 226 L362 250" stroke="#dfe6f5" stroke-width="3.4"/></g>`,wzRot(337,250,-6,0,-52),V("dome",2,338,226,.42,{flip:1}))}
  ${TP(F,"do2","A crate",wzCrate(142,266,.85),wzRot(142,266,-42,0,-22),V("dome",3,146,252,.4))}`,
 gate:F=>`${wzIsle(200,240,176,40,210)}
  <g ${N}><path d="M126 246 Q114 60 200 54 Q286 60 274 246 H248 Q258 86 200 82 Q142 86 152 246 Z" fill="${G("#cfc3f8")}" ${WZE}/>${wzRing(200,156,54)}<path d="M146 236 H254 L268 252 H132 Z" fill="${G("#a99bff")}" ${WZE}/></g>
  ${V("gate",1,206,206,.42)}${V("gate",2,334,206,.42,{flip:1})}<g ${N}>${wzPillar(70,246,1,92)}${wzPillar(322,248,.9,64)}</g>
  ${TP(F,"ga1","A purple bush",wzBush(94,268,.8),wzRot(94,268,-44,0,-10),V("gate",3,96,254,.4))}`,
 thunder:F=>`${wzIsle(200,244,182,38,200)}
  ${V("thunder",1,146,222,.44,{flip:1})}<g ${N}>${wzTower(206,246,150,78,"#8f7fe8","#3a2a80")}${wzBolt(206,150,2)}${wzWin(206,200,1.1)}<path d="M206 26 V4" stroke="#dfe6f5" stroke-width="3"/>${wzBolt(206,-14,.9)}</g>
  <g ${N}>${wzCloud(90,66,1,"#8f86d9")}${wzCloud(330,54,.9,"#8f86d9")}${wzBolt(98,92,1.1,8,"wzsh wzd1")}${wzBolt(340,82,1,-8,"wzsh wzd2")}</g>
  ${V("thunder",2,208,118,.32,{up:1})}
  ${TP(F,"th1","A little storm cloud",wzCloud(318,234,.74,"#a59be8"),wzRot(318,234,6,-62,0),V("thunder",3,318,220,.42))}
  ${V("thunder",4,84,240,.42)}${wzCryst(58,252,.7)}`,
 nest:F=>`<g ${N}>${wzCloud(200,300,3.6,"#d9ccff")}${wzCloud(60,284,2,"#efe6ff")}${wzCloud(350,290,2,"#cdbcf8")}${wzFloatRock(110,410,2.2,0)}${wzFloatRock(300,440,2.6,2)}</g>
  ${V("nest",1,246,172,.42)}<g ${N}><path d="M84 192 Q92 262 200 264 Q308 262 316 192 Q200 226 84 192 Z" fill="${G("#8a5f9f")}" ${WZE}/>${Array.from({length:22},(_,i)=>`<path d="M${88+i*10} ${196+(i%3)*8+Math.sin(i/21*Math.PI)*16} q${18-(i%4)*10} ${14+i%5*4} ${30-i%3*22} ${26+i%2*6}" fill="none" stroke="${["#b48cd8","#6a4080","#dcc0f0"][i%3]}" stroke-width="3.4" stroke-linecap="round"/>`).join("")}</g>
  ${TP(F,"ne1","A huge speckled egg",`<g><path d="M128 206 Q122 148 156 130 Q192 146 186 204 Q158 222 128 206 Z" fill="${G("#efe6ff")}" ${WZE}/>${[[146,168,5],[164,154,4],[170,186,5.4],[148,192,4]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="${c}" fill="#b48cff" opacity=".7"/>`).join("")}</g>`,wzRot(156,205,-52,6,-46),V("nest",2,160,194,.42))}
  <g ${N}><path d="M76 194 Q200 232 324 194 L318 210 Q200 246 82 210 Z" fill="${G("#a878c0")}" ${WZE}/></g>
  ${TP(F,"ne2","A puffy cloud",wzCloud(340,128,.8,"#efe6ff"),wzRot(340,128,8,-66,0),V("nest",3,340,112,.4,{up:1,flip:1}))}`,
 crystal:F=>`${wzIsle(200,242,186,40,200,["#3f4fb8","#6d86f2","#9db8ff"])}
  ${V("crystal",1,248,200,.44)}${wzCryst(196,228,2.2)}${wzCryst(92,226,1.3,"#ff9ed0")}${V("crystal",2,138,232,.38,{flip:1})}${wzCryst(300,220,1.2,"#b9a6ff")}
  ${TP(F,"cr1","A wobbly crystal",wzCryst(270,264,.95,"#8ff0c0"),wzRot(270,264,42,2,42),V("crystal",3,270,250,.42))}
  ${V("crystal",4,354,228,.38,{flip:1})}<g ${N}>${wzGrass(60,248)}${wzGrass(344,250)}${wzCryst(118,268,.5,"#8ff3ff")}</g>`,
 drums:F=>`${wzIsle(200,246,186,36,190)}<g ${N}><path d="M70 246 Q110 150 200 144 Q290 150 330 246 Q200 268 70 246 Z" fill="${G("#7f6df2")}" ${WZE}/><path d="M110 210 Q150 164 200 160" fill="none" stroke="#b9aaff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g>
  ${V("drums",3,152,144,.36,{up:1})}${V("drums",1,254,172,.42)}<g ${N}>${wzDrum(210,196,1.9,"#ff7a9a")}</g>
  ${TP(F,"dr1","A little drum",wzDrum(120,250,.95,"#ffcf4a"),wzRot(120,250,-46,2,-64),V("drums",2,122,236,.42))}
  ${wzDrum(300,250,1.05,"#8ff3ff")}${V("drums",4,352,232,.4,{flip:1})}${wzBush(364,254,.6)}<g ${N}>${wzGrass(62,250)}</g>`,
 bridge:F=>`${wzIsle(50,226,92,28,170)}${wzIsle(352,226,92,28,180)}
  ${V("bridge",2,146,258,.4)}${wzFloatRock(146,270,.7,2)}
  <g ${N}><path d="M116 204 Q200 256 288 204" fill="none" stroke="#dfe6f5" stroke-width="3"/><path d="M116 168 Q200 214 288 168" fill="none" stroke="#dfe6f5" stroke-width="3"/>${Array.from({length:13},(_,i)=>{ const x=120+i*13.6, t=(x-116)/172, y=204+Math.sin(Math.PI*t)*26; return `<path d="M${x} ${y-36} V${y}" stroke="#dfe6f5" stroke-width="1.6"/><rect x="${x-6}" y="${y-2}" width="11.6" height="8" rx="2" fill="${G("#b48cd8")}" ${WZE}/>`; }).join("")}</g>
  ${V("bridge",1,204,216,.38)}
  <g ${N}>${wzFlag(112,212,1.2,"#ff7a9a")}${wzFlag(292,212,1.2,"#7a5fe0")}</g>
  ${TP(F,"br1","A long banner",`<g><path d="M22 120 H82" stroke="#dfe6f5" stroke-width="4" stroke-linecap="round"/><path d="M26 220 V116 M78 220 V116" stroke="#dfe6f5" stroke-width="3"/><path d="M30 122 H74 V204 L52 190 L30 204 Z" fill="${G("#8a6cf0")}" ${WZE}/>${wzBolt(52,156,1.5)}</g>`,wzRot(26,120,-26,0,8),V("bridge",3,58,200,.42))}
  ${TP(F,"br2","A barrel",wzBarrel(350,236,1.05),wzRot(350,236,30,0,74),V("bridge",4,346,222,.42))}`,
 forge:F=>`${wzIsle(200,244,186,38,200)}
  ${V("forge",4,152,115,.34,{up:1,flip:1})}${V("forge",1,196,206,.42)}<g ${N}><rect x="96" y="70" width="34" height="80" fill="${G("#6a58b8")}" ${WZE}/><path d="M92 70 H134" stroke="#dfe6f5" stroke-width="6" stroke-linecap="round"/><path d="M112 58 q-10 -14 4 -26 q12 -12 0 -28" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="10" stroke-linecap="round"/><path d="M70 236 V150 Q70 124 122 122 Q176 124 176 150 V236 Q122 250 70 236 Z" fill="${G("#7f6dd0")}" ${WZE}/><path d="M92 226 V184 Q92 158 122 158 Q152 158 152 184 V226 Z" fill="#1a1147"/><path d="M100 226 Q96 200 110 190 Q112 204 120 180 Q134 196 132 206 Q142 198 144 226 Z" fill="#ff8a3d"/><path d="M110 226 Q110 208 122 200 Q132 212 134 226 Z" fill="#ffe28a"/></g>
  ${V("forge",2,268,212,.42,{flip:1})}<g ${N}><path d="M204 214 H262 Q252 228 240 230 L246 246 H214 L220 230 Q206 228 204 214 Z" fill="${G("#5a5f80")}" ${WZE}/>${wzBolt(232,204,1.1,80)}</g>
  ${TP(F,"fo1","A crate of silver bolts",`<g>${wzBolt(312,212,.9,20)}${wzBolt(330,210,.9,-14)}${wzBolt(320,204,.8,50)}${wzCrate(320,252,1.05)}</g>`,wzRot(320,252,40,0,16),V("forge",3,316,238,.42))}`,
 falls:F=>`${wzIsle(200,250,188,40,190,["#3f4fb8","#6f78ee","#9d9eff"])}
  <g ${N}><path d="M96 232 Q86 110 130 84 Q200 58 268 84 Q314 112 304 232 Z" fill="${G("#5f4fb8")}" ${WZE}/><path d="M110 210 Q104 130 134 106 M290 210 Q296 134 268 108" stroke="#a99bff" stroke-width="4" fill="none" opacity=".5" stroke-linecap="round"/></g>
  ${F.fa1?V("falls",2,200,176,.44):""}
  ${F.fa1?`<g ${N}><path d="M150 84 Q160 150 146 240 H172 Q176 150 172 80 Z M228 80 Q226 150 232 240 H256 Q242 150 250 84 Z" fill="${LG("#d9c0ff","#8fb8ff")}" opacity=".92"/></g>`:act("fa1","The purple waterfall",`<g><path d="M150 84 Q200 70 250 84 Q244 150 256 240 H146 Q158 150 150 84 Z" fill="${LG("#d9c0ff","#8fb8ff")}"/><path d="M168 84 Q172 150 164 236 M190 78 V238 M212 78 Q210 150 216 238 M232 82 Q230 150 238 236" stroke="#fff" stroke-opacity=".7" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`)}
  <g ${N}><ellipse cx="200" cy="248" rx="108" ry="24" fill="${LG("#b9c8ff","#6fa0f0")}" ${WZE}/><path d="M130 246 q14 -6 28 0 M220 258 q14 -6 28 0 M176 238 q10 -5 22 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/></g>
  ${V("falls",1,262,238,.42)}${wzTree(62,244,.8)}
  ${TP(F,"fa2","A wet rock",wzRock(334,258,.95,"#6f7fd0"),wzRot(334,258,-4,-30,30),V("falls",3,336,246,.4,{flip:1}))}`,
 woods:F=>`${wzIsle(200,244,190,40,200,["#3f3a9a","#6658d0","#8f82ee"])}
  ${V("woods",4,146,72,.34,{up:1})}${V("woods",1,96,214,.42,{flip:1})}<g ${N}>${wzTree(66,226,1.25,"#6a4fc0")}${wzTree(148,216,1.5,"#7a5fd8")}</g>${V("woods",2,204,214,.42)}<g ${N}>${wzTree(248,220,1.35,"#6a58c8")}${wzTree(338,228,1.3,"#8a6ce0")}</g>
  ${TP(F,"wo1","A rustling bush",wzBush(292,262,.9,"#8f6fe8"),wzRot(292,262,46,2,10),V("woods",3,290,248,.42))}
  <g ${N}>${wzGrass(110,258)}${wzGrass(200,264)}${wzShroom(176,262,.35)}</g>`,
 tents:F=>`${wzIsle(200,242,188,42,190)}
  ${V("tents",1,176,204,.42)}<g ${N}>${wzTent(120,228,1.35)}</g>
  ${TP(F,"te1","A tent",wzTent(286,226,1.25,"#ff9ec7","#ffd6ea"),wzRot(286,226,46,-10,24),V("tents",2,282,212,.44))}
  <g ${N}><path d="M186 262 L222 250 M186 250 L222 262" stroke="#7a4a5a" stroke-width="6" stroke-linecap="round"/><path d="M190 252 Q186 232 200 222 Q202 234 208 226 Q222 240 216 254 Z" fill="#ff9f43"/><path d="M197 252 Q196 240 204 236 Q212 244 210 253 Z" fill="#ffe28a"/></g>
  ${V("tents",3,246,248,.42,{flip:1})}
  ${TP(F,"te2","A pile of blankets",`<g>${[["#8a6cf0",0,42],["#ff9ec7",-10,38],["#8ff3ff",-20,34]].map(([c,d,w])=>`<path d="M${92-w/2} ${266+d} q-6 -6 0 -11 H${92+w/2} q6 5 0 11 Z" fill="${G(c)}" ${WZE}/>`).join("")}</g>`,wzRot(92,266,-44,-6,-20),V("tents",4,92,256,.4))}`,
 home:F=>wzHome(F),
 parade:F=>`${wzIsle(200,244,192,42,190)}<g ${N}><path d="M60 268 Q200 232 344 262 L330 276 Q200 250 74 280 Z" fill="#cfc3f8" opacity=".5"/>${[56,120,280,344].map((x,i)=>wzFlag(x,226-(i%3?4:0),1,["#7a5fe0","#ff7a9a","#ff7a9a","#7a5fe0"][i])).join("")}</g>
  ${V("parade",1,92,212,.36)}${V("parade",2,278,112,.42,{up:1})}
  <g ${N}><path d="M196 232 V60" stroke="#dfe6f5" stroke-width="5" stroke-linecap="round"/><circle cx="196" cy="56" r="6" fill="#ffcf4a"/><path d="M198 66 Q238 54 276 70 L266 98 L278 126 Q238 112 198 122 Z" fill="${G("#5a3fc8")}" ${WZE}/>${wzBolt(236,94,1.5)}<path d="M170 236 L178 218 H214 L222 236 Z" fill="${G("#b9aaf0")}" ${WZE}/></g>
  ${V("parade",3,318,192,.4,{flip:1})}<g ${N}><rect x="290" y="204" width="54" height="32" fill="${G("#ffcf4a")}" ${WZE}/>${wzTxt(317,226,"1",18,"#fff")}</g>
  ${TP(F,"pa1","A marching drum",wzDrum(140,266,1,"#ff7a9a"),wzRot(140,266,-48,0,-60),V("parade",4,142,252,.42))}`,
 lookout:F=>`${wzIsle(170,246,156,36,200)}${wzIsle(350,176,42,12,70,undefined,4)}
  ${V("lookout",1,144,84,.38,{up:1})}<g ${N}><path d="M112 242 L128 120 M224 242 L208 120 M120 184 H216 M116 212 L212 152 M220 212 L124 152" stroke="#a878c0" stroke-width="7" stroke-linecap="round"/><rect x="106" y="98" width="124" height="24" rx="4" fill="${G("#b48cd8")}" ${WZE}/><path d="M100 48 L168 14 L236 48 Z" fill="${G("#6a4fd0")}" ${WZE}/><path d="M112 100 V48 M224 100 V48" stroke="#a878c0" stroke-width="6"/></g>
  ${V("lookout",2,196,218,.42)}<g ${N}><path d="M160 246 L164 122 M184 246 L180 122 M161 226 H183 M162 204 H183 M162 182 H182 M163 160 H181 M164 140 H181" stroke="#dfe6f5" stroke-width="4" stroke-linecap="round"/></g>
  ${TP(F,"lo1","A big boulder",wzRock(268,254,1.2),wzRot(268,254,-4,-6,0)+" translate(40 6) rotate(30 268 254)",V("lookout",3,268,242,.42))}
  ${V("lookout",4,350,160,.4,{flip:1})}${wzTree(58,246,.8)}`,
 shroom:F=>`${wzIsle(200,244,188,40,200,["#3f4aa8","#6a72e0","#9aa0ff"])}
  ${V("shroom",1,214,214,.44)}<g ${N}>${wzShroom(188,232,2.2)}</g>${V("shroom",2,106,212,.4,{flip:1})}<g ${N}>${wzShroom(84,240,1.05,"#ff8fc4")}</g>
  ${TP(F,"sh1","A tippy mushroom",wzShroom(308,246,1.2,"#8ff0c0"),wzRot(308,246,30,4,58),V("shroom",3,302,232,.42))}
  ${V("shroom",4,142,258,.38)}<g ${N}>${wzGrass(132,270,1.3)}${wzGrass(150,272,1.3)}${wzGrass(120,268)}${wzShroom(250,266,.45,"#ffcf4a")}${wzShroom(364,236,.5,"#b48cff")}</g>`,
 mess:F=>`${wzIsle(200,244,190,40,190)}
  ${V("mess",1,136,188,.42)}${wzPot(100,238,1.4)}
  <g ${N}><path d="M176 170 H336 L322 140 H190 Z" fill="${G("#ff9ec7")}" ${WZE}/>${[0,1,2,3].map(i=>`<path d="M${190+i*33} 140 L${176+i*40} 170 H${196+i*40} L${206+i*33} 140 Z" fill="#fff" opacity=".75"/>`).join("")}<path d="M184 170 V240 M328 170 V240" stroke="#dfe6f5" stroke-width="5"/></g>
  ${F.me1?V("mess",2,256,232,.42):""}
  ${act("me1","The lunch table",`<g><rect x="196" y="196" width="122" height="9" rx="3" fill="${G("#c98ad0")}" ${WZE}/>${F.me1?`<path d="M196 204 H222 L212 236 H198 Z M318 204 H292 L302 236 H316 Z" fill="${G("#efe6ff")}" ${WZE}/>`:`<path d="M194 204 H320 V240 Q300 232 280 240 Q256 232 236 240 Q214 232 194 240 Z" fill="${G("#efe6ff")}" ${WZE}/>${wzBolt(257,220,.9)}`}<ellipse cx="226" cy="193" rx="14" ry="5" fill="#fff" ${WZE}/><path d="M216 190 Q226 176 236 190 Z" fill="${G("#ffcf4a")}" ${WZE}/><ellipse cx="282" cy="193" rx="16" ry="5" fill="#fff" ${WZE}/><circle cx="276" cy="186" r="6" fill="${G("#ff7a9a")}"/><circle cx="288" cy="186" r="6" fill="${G("#7fe0a0")}"/></g>`)}
  ${TP(F,"me2","A soup barrel",wzBarrel(166,268,.9),wzRot(166,268,-6,-2,0)+" translate(-28 0) rotate(-70 166 268)",V("mess",3,168,254,.4))}
  ${V("mess",4,356,214,.4,{flip:1})}<g ${N}>${wzCrate(352,250,.8)}</g>`,
 steps:F=>`${wzIsle(110,256,108,30,170)}${wzIsle(330,122,66,18,110,undefined,6)}
  <g ${N}>${wzRing(70,190,40)}${wzRing(336,72,34)}</g>
  <g ${N}>${[[162,232],[192,212],[222,192],[282,150]].map(([x,y],i)=>`<g class="wzbob wzd${i}"><path d="M${x-20} ${y} L${x-10} ${y+16} L${x+12} ${y+14} L${x+20} ${y} Z" fill="${LG("#5a46b0","#1f1650")}"/><rect x="${x-22}" y="${y-6}" width="44" height="9" rx="4" fill="${G("#cfc3f8")}" ${WZE}/></g>`).join("")}</g>
  ${V("steps",1,284,130,.36,{up:1})}${V("steps",2,86,206,.42)}${V("steps",4,374,106,.36,{flip:1})}
  ${TP(F,"st1","A loose step",`<g><path d="M232 172 L242 188 L264 186 L272 172 Z" fill="${LG("#5a46b0","#1f1650")}"/><rect x="230" y="164" width="44" height="10" rx="4" fill="${G("#ffcf4a")}" ${WZE}/></g>`,wzRot(252,170,20,34,24),V("steps",3,252,158,.4,{up:1}))}
  <g ${N}>${wzLamp(134,262,.8)}${wzGrass(40,262)}${wzGrass(170,266)}</g>`,
 laundry:F=>{ const robe=(x,y,c)=>`<g><path d="M${x-22} ${y} Q${x} ${y+8} ${x+22} ${y} L${x+38} ${y+22} L${x+26} ${y+30} L${x+27} ${y+68} L${x+18} ${y+60} L${x+10} ${y+76} L${x} ${y+62} L${x-10} ${y+76} L${x-18} ${y+60} L${x-27} ${y+68} L${x-26} ${y+30} L${x-38} ${y+22} Z" fill="${G(c)}" ${WZE}/><path d="M${x-10} ${y+14} L${x-12} ${y+54} M${x+8} ${y+16} L${x+10} ${y+54}" stroke="#7a5fc0" stroke-opacity=".5" stroke-width="2"/></g>`;
  return `${wzIsle(200,246,190,38,190)}<g ${N}><path d="M36 240 V104 M364 240 V104" stroke="#a878c0" stroke-width="7" stroke-linecap="round"/><path d="M36 112 Q200 138 364 112" fill="none" stroke="#dfe6f5" stroke-width="3"/></g>
  ${TP(F,"la1","A tattered robe",robe(104,122,"#cdb8f5"),"translate(-46 0)",V("laundry",1,106,176,.42,{up:1}))}
  <g ${N}>${robe(196,127,"#b18cff")}</g>
  ${TP(F,"la2","A pink robe",robe(288,122,"#ffb8dc"),"translate(44 0)",V("laundry",2,286,176,.42,{up:1,flip:1}))}
  ${V("laundry",3,128,226,.42)}<g ${N}><path d="M84 232 H172 L162 264 H94 Z" fill="${G("#8ff3ff")}" ${WZE}/>${[[96,230,9],[112,226,11],[146,227,11],[162,231,8]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="${c}" fill="#fff" opacity=".9"/>`).join("")}<circle cx="176" cy="206" r="5" fill="#fff" opacity=".5"/><circle cx="84" cy="206" r="4" fill="#fff" opacity=".5"/></g>
  ${TP(F,"la3","A laundry basket",`<g><path d="M264 236 H316 L308 268 H272 Z" fill="${G("#ffcf4a")}" ${WZE}/><path d="M266 246 H314 M269 257 H311 M280 236 L282 268 M300 236 L298 268" stroke="#b9802a" stroke-width="2" opacity=".6"/><path d="M262 236 Q276 216 290 230 Q304 218 318 236 Z" fill="${G("#efe6ff")}" ${WZE}/></g>`,wzRot(290,268,44,0,58),V("laundry",4,288,254,.42))}`; },
 library:F=>`${wzIsle(200,246,190,38,190)}
  ${V("library",1,122,82,.34,{up:1})}<g ${N}><rect x="66" y="96" width="156" height="144" rx="4" fill="${G("#7a4f9a")}" ${WZE}/>${[104,150,196].map(y=>`<rect x="74" y="${y}" width="140" height="38" fill="#2b1a5a"/>`).join("")}${[104,150,196].map((y,r)=>Array.from({length:13},(_,i)=>{ const h=24+(i*7+r*5)%11; return (r===1&&i>4&&i<9)?"":`<rect x="${77+i*10.4}" y="${y+38-h}" width="8.6" height="${h}" rx="1.4" fill="${["#ff7a9a","#8ff3ff","#ffcf4a","#8a6cf0","#7fe0a0","#efe6ff"][(i*5+r)%6]}"/>`; }).join("")).join("")}</g>
  ${TP(F,"li1","Big books on the shelf",`<g>${[["#8a6cf0",129],["#ff9ec7",140],["#8ff3ff",151],["#ffcf4a",162]].map(([c,x])=>`<rect x="${x}" y="153" width="10.4" height="35" rx="1.6" fill="${G(c)}" ${WZE}/>`).join("")}</g>`,"translate(0 60) rotate(8 150 188)",V("library",3,148,176,.34,{up:1}))}
  ${V("library",2,262,216,.42)}${wzBooks(272,248,1.15)}<g ${N}>${wzLamp(330,250,1.25)}</g>${V("library",4,358,238,.4,{flip:1})}<g ${N}>${wzBooks(330,268,.6)}</g>`,
 airship:F=>`${wzIsle(200,252,184,34,190,["#3f58b8","#6f92f2","#a0c0ff"])}
  ${V("airship",2,274,42,.36,{up:1})}<g ${N}><path d="M92 90 Q96 36 196 34 Q300 36 312 90 Q300 142 196 144 Q96 142 92 90 Z" fill="${G("#8a6cf0")}" ${WZE}/><path d="M196 34 Q150 90 196 144 Q242 90 196 34 Z" fill="${G("#cdb8f5")}" ${WZE}/><path d="M92 90 Q60 70 58 48 Q84 54 102 66 Z M92 90 Q60 108 58 132 Q84 126 102 114 Z" fill="${G("#ff9ec7")}" ${WZE}/>${wzBolt(262,90,1.5)}${wzBolt(134,90,1.3)}<path d="M150 140 L142 188 M196 144 V188 M244 140 L252 188" stroke="#dfe6f5" stroke-width="2.6"/></g>
  ${V("airship",1,266,176,.4)}<g ${N}><path d="M112 186 H290 Q288 226 252 236 H148 Q118 228 112 186 Z" fill="${G("#a878c0")}" ${WZE}/><path d="M114 196 H288" stroke="#dfe6f5" stroke-width="4"/>${[150,196,242].map(x=>`<circle cx="${x}" cy="213" r="8" fill="${G("#ffe28a")}" ${WZE}/>`).join("")}</g>
  ${V("airship",3,58,232,.4,{flip:1})}<g ${N}><path d="M112 200 Q80 214 74 222" fill="none" stroke="#dfe6f5" stroke-width="2.6" stroke-dasharray="5 3"/><path d="M74 222 V262 M62 232 H86 M52 248 Q56 266 74 266 Q92 266 96 248" fill="none" stroke="#c9d3e6" stroke-width="6" stroke-linecap="round"/></g>
  ${TP(F,"ai1","A cargo crate",wzCrate(326,266,.95),wzRot(326,266,-2,-2,0)+" translate(32 -2) rotate(20 326 266)",V("airship",4,322,252,.42,{flip:1}))}`,
 harbor:F=>`<g ${N}>${wzCloud(90,300,2.5,"#cfeaff")}${wzCloud(310,306,2.7,"#d9ccff")}${wzCloud(200,330,3,"#efe6ff")}${wzCloud(60,420,2.6,"#cfeaff",.8)}${wzCloud(320,440,2.8,"#d9ccff",.8)}</g>
  ${V("harbor",1,326,188,.42)}<g ${N}>${wzBoat(280,218,1.35)}</g>
  ${F.ha1?V("harbor",2,100,236,.42):""}
  ${act("ha1","The wooden dock",`<g><path d="M24 206 V270 M84 206 V274 M150 206 V270" stroke="#8a5f9f" stroke-width="9" stroke-linecap="round"/><g${F.ha1?` transform="rotate(-9 24 206)"`:""}><rect x="8" y="196" width="160" height="14" rx="3" fill="${G("#c08fd8")}" ${WZE}/>${[30,54,78,102,126,150].map(x=>`<path d="M${x} 197 V209" stroke="#6a4080" stroke-opacity=".5" stroke-width="2"/>`).join("")}</g>${F.ha1?"":`<path d="M12 212 H164 V252 H12 Z" fill="${LG("#efe6ff","#cdbcf8")}" opacity=".96"/><path d="M12 252 q19 12 38 0 q19 12 38 0 q19 12 38 0 q19 12 38 0" fill="#cdbcf8"/>`}</g>`)}
  <g ${N}>${wzLamp(40,198,1)}${wzBarrel(128,198,.7)}</g>
  ${TP(F,"ha2","A low cloud",wzCloud(214,268,.72,"#ffffff"),wzRot(214,268,36,14,0),V("harbor",3,196,252,.42))}`,
 flip:F=>`<g transform="translate(0 270) scale(1 -1)">${wzIsle(200,216,180,34,170,["#5a3fb8","#8a6df2","#b09cff"])}</g>
  ${V("flip",2,118,92,.42,{upside:1,up:1})}<g transform="translate(0 270) scale(1 -1)" ${N}>${wzTree(84,206,1.15)}${wzGrass(150,196)}${wzPillar(300,204,1,66)}</g>
  ${V("flip",1,346,82,.42,{upside:1,up:1,flip:1})}
  ${TP(F,"fl1","An upside-down rock",`<g transform="translate(0 270) scale(1 -1)">${wzRock(252,190,1)}</g>`,"translate(26 60) rotate(40 252 80)",V("flip",3,250,88,.42,{upside:1,up:1}))}
  ${wzIsle(200,262,96,20,130)}${V("flip",4,226,242,.42)}<g ${N}>${wzBush(150,262,.7)}</g>`,
 clock:F=>`${wzIsle(200,246,188,38,190,["#3f58b8","#7f8ef2","#a9b8ff"])}
  ${V("clock",1,130,166,.42,{flip:1})}<g ${N}>${wzGear(84,196,36)}${wzGear(142,220,20,"#ffcf4a")}${wzPillar(344,242,1.1,96)}</g>
  ${TP(F,"cl1","A giant clock",`<g><circle cx="226" cy="158" r="58" fill="${G("#efe6ff")}" stroke="#7f6df2" stroke-width="8"/>${Array.from({length:12},(_,i)=>`<path d="M226 108 V116" stroke="#3a2a80" stroke-width="${i%3?2.4:5}" stroke-linecap="round" transform="rotate(${i*30} 226 158)"/>`).join("")}<path d="M226 158 L226 122 M226 158 L250 172" stroke="#3a2a80" stroke-width="5" stroke-linecap="round"/><circle cx="226" cy="158" r="5" fill="#ff7a9a"/><path d="M184 200 L172 240 M268 200 L280 240" stroke="#7f6df2" stroke-width="8" stroke-linecap="round"/></g>`,wzRot(172,240,-14,0,0)+" rotate(20 280 240) translate(34 0)",V("clock",2,214,204,.44))}
  ${TP(F,"cl2","A broken pillar",wzPillar(300,264,.9,54),wzRot(300,264,34,0,76),V("clock",3,298,250,.42,{flip:1}))}<g ${N}>${wzGrass(180,264)}${wzGrass(60,254)}</g>`,
 pond:F=>`${wzIsle(200,240,190,46,190,["#3a5ab8","#6a8af0","#96b4ff"])}
  <g ${N}><ellipse cx="190" cy="238" rx="132" ry="30" fill="${LG("#b8fff0","#4fc0d8")}" ${WZE}/><ellipse cx="190" cy="238" rx="96" ry="18" fill="#e8fffa" opacity=".4"/>${wzTree(330,220,1.2)}${wzTree(52,214,.9,"#6a78e0")}</g>
  <g ${N}><ellipse cx="132" cy="236" rx="24" ry="8" fill="${G("#7fe0a0")}" ${WZE}/><ellipse cx="236" cy="252" rx="19" ry="6" fill="${G("#7fe0a0")}" ${WZE}/><circle cx="246" cy="248" r="5" fill="#ffb8dc"/></g>${V("pond",1,132,226,.4)}
  ${V("pond",2,204,236,.42)}<g ${N}><path d="M186 246 Q204 240 222 246 L220 254 Q204 250 188 254 Z" fill="#6fd0e0"/></g>
  ${V("pond",3,300,232,.4,{flip:1})}<g ${N}>${[284,294,304,314].map((x,i)=>`<path d="M${x} 256 Q${x-3} 220 ${x+2} ${190+i%2*10}" stroke="#7fe0c0" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="${x+2}" cy="${190+i%2*10}" rx="4" ry="9" fill="${G("#b48cd8")}"/>`).join("")}</g>
  ${TP(F,"po1","A glowing rock",`<g><circle cx="92" cy="254" r="34" fill="#b8fff0" opacity=".3"/>${wzRock(92,268,.9,"#7fe0d8")}</g>`,wzRot(92,268,-40,-6,-30),V("pond",4,94,256,.4))}
  <g ${N}>${[[150,150],[250,130],[90,120],[300,160],[200,96]].map(([x,y],i)=>`<g class="wzbob wzd${i%4}"><circle cx="${x}" cy="${y}" r="9" fill="#ffe28a" opacity=".3"/><circle cx="${x}" cy="${y}" r="2.6" fill="#fff6c9"/></g>`).join("")}</g>`};
/* The middle island. Wheezy stands there, and every duck you find lines up in front of him, like in the teaser photo. */
const WZSLOTS=Array.from({length:WZTOTAL},(_,i)=>{ const row=Math.floor(i/14), col=i%14, n=row===6?10:14; return [200+(col-(n-1)/2)*(25+row*1.3)+(row%2?6:-6), 256+row*21+Math.abs(col-(n-1)/2)*-.5, .33+row*.025]; });
function wzHome(F){ const n=THUMB?0:wzMil(), gens=THUMB?[]:WZGENS.filter(x=>S.found.has(x.id)), mine=wzWon();
  return `${wzIsle(200,300,206,108,230)}
  <g ${N}><path d="M60 262 Q200 226 340 262 L366 330 Q200 400 34 330 Z" fill="#efe6ff" opacity=".12"/></g>
  <ellipse cx="200" cy="160" rx="170" ry="140" fill="url(#wzglow)" ${N}/>
  ${V("home",1,72,206,.42,{flip:1})}<g ${N}>${wzTree(46,224,1.2)}</g>${V("home",4,352,206,.42,{flip:1})}${wzCryst(362,232,1.05)}
  ${V("home",2,108,140,.4,{up:1,flip:1})}
  ${act("wheezy",mine?"Wheezy, your friend":"Wheezy",`<g transform="translate(196 172) scale(2.35)"><circle cx="2" cy="-6" r="42" fill="transparent"/><ellipse cx="0" cy="26" rx="28" ry="5" fill="#1a1050" opacity=".45"/><g class="bob">${toyWheezy()}</g></g>${!mine&&!THUMB&&(n>=WZTOTAL)&&(!wzHunting()||gens.length>=6)?`<g transform="translate(130 74)"><rect x="-38" y="-14" width="76" height="28" rx="14" fill="#4cd2a0" stroke="${INK}" stroke-width="2.6"/><text y="5" text-anchor="middle" font-family="Grandstander,sans-serif" font-weight="900" font-size="14" fill="${INK}">Tap me!</text></g>`:""}`)}
  ${TP(F,"ho1","A purple bush",wzBush(318,250,.72),wzRot(318,250,40,2,8),V("home",3,316,238,.4,{flip:1}))}
  <g ${N}>${gens.map((x,i)=>`<g transform="translate(${[34,66,98,302,334,366][i]} ${[238,246,240,240,246,238][i]}) scale(${i<3?.5:-.5} .5)">${WZGEN[x.art]()}</g>`).join("")}
   ${WZSLOTS.map(([x,y,s],i)=>i<n?wzMini(x.toFixed(1),y.toFixed(1),(i%14<7?1:-1)*s+" "+s):`<ellipse cx="${x.toFixed(1)}" cy="${(y+8).toFixed(1)}" rx="7" ry="2.6" fill="#1a1147" opacity=".28"/>`).join("")}</g>`; }

const WHEEZY={id:"wheezy",name:"Wheezy's World",start:"home",event:true,ribbon:"Only here for a little while!",face:()=>voidDuck("cap"),reveal:"94 void ducks are hiding on 25 islands. Find them all for Wheezy!",
 ducks:WZKEYS.flatMap(k=>WZPLACES[k][3].map(([name,kit,hint],i)=>({id:`wz_${k}${i+1}`,name,tier:"Void",militia:true,area:k,art:()=>voidDuck(kit),hint}))),
 areas:Object.fromEntries(WZKEYS.map(k=>{ const [name,c,r]=WZPLACES[k], ex={}; [["left",c-1,r],["right",c+1,r],["up",c,r-1],["down",c,r+1]].forEach(([d,a,b])=>{ const t=wzAt(a,b); if(t) ex[d]=t; });
   return [k,{name,pos:[c,r],bg:[WZSKY[r][1],WZSKY[r][2]],full:true,exits:ex,draw:F=>wzBack(c,r)+WZDRAW[k](F)}]; })),
 msg:{fa1:"The water parts right down the middle!",ne1:"The egg rolls over. Shh!",cl1:"Ding! Dong! The clock slides over.",ha1:"The dock lifts up. Somebody's under there!",me1:"You lift the tablecloth.",li1:"The books slide off the shelf. Thump!",la1:"The robe slides down the line.",la2:"The robe slides down the line.",te1:"The tent tips over. Oops!",th1:"The storm cloud floats up."}};

/* ---------- His six generals, hiding in the normal worlds. x,y,s = where; front = something they sit in; w = the world's id ---------- */
const WZGENS=[
 {id:"wg_washington",art:"washington",name:"General George Washingduck",w:"yard",area:"pond",x:196,y:206,s:.62,clue:"He's crossing the water in a little rowboat.",fact:"The real George Washington crossed an icy river by boat at night in 1776.",
  front:`<path d="M-44 8 H46 Q42 30 24 32 H-22 Q-38 30 -44 8 Z" fill="#a8713f" stroke="#173A5E" stroke-opacity=".3" stroke-width="1.8"/><path d="M-41 16 H44" stroke="#6a3d1f" stroke-width="2.4" opacity=".6"/><path d="M-20 4 L-52 38" stroke="#7a4a2a" stroke-width="4" stroke-linecap="round"/><path d="M-60 38 q14 -6 28 0 M30 38 q14 -6 28 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>`},
 {id:"wg_napoleon",art:"napoleon",name:"Napoleon Quackaparte",w:"snow",area:"peak",x:252,y:98,s:.42,clue:"He marched up high, and now he's stuck in the snow.",fact:"The real Napoleon led France, and in 1812 his army got caught in a freezing winter.",
  front:`<path d="M-40 30 Q-34 8 -12 14 Q4 2 20 12 Q42 10 44 30 Q0 40 -40 30 Z" fill="#ffffff" stroke="#9db7d2" stroke-width="1.6"/>`},
 {id:"wg_hamilton",art:"hamilton",name:"Alexander Hamilduck",w:"theater",area:"stage",x:296,y:184,s:.6,clue:"He loves the spotlight. Look on the big stage.",fact:"The real Alexander Hamilton helped George Washington in the war, then set up America's first treasury.",
  front:`<g transform="translate(38 20)"><path d="M-14 6 L-10 -10 H12 L10 6 Z" fill="#fffdf4" stroke="#173A5E" stroke-opacity=".35" stroke-width="1.4"/><path d="M-6 -6 H8 M-7 -2 H7 M-8 2 H4" stroke="#7f90b4" stroke-width="1.3"/></g>`},
 {id:"wg_joan",art:"joan",name:"Joan of Quack",w:"castle",area:"courtyard",x:256,y:66,s:.42,clue:"She guards the castle wall with a white banner.",fact:"The real Joan of Arc was a teenager when she led soldiers in France.",front:""},
 {id:"wg_robert",art:"robert",name:"Robert the Goose",w:"museum",area:"cave",x:134,y:68,s:.5,clue:"He's at a chilly cave, watching a tiny spider.",fact:"Old stories say a little spider taught the real Robert the Bruce of Scotland to try, try again.",
  front:`<path d="M52 -44 V2" stroke="#ffffff" stroke-width="1.4"/><circle cx="52" cy="6" r="6" fill="#4a4668"/><path d="M46 3 l-6 -4 M46 7 l-7 2 M58 3 l6 -4 M58 7 l7 2" stroke="#4a4668" stroke-width="1.6" stroke-linecap="round"/><circle cx="50" cy="5" r="1.3" fill="#fff"/><circle cx="54.4" cy="5" r="1.3" fill="#fff"/>`},
 {id:"wg_tomoe",art:"tomoe",name:"Tomoe Goosen",w:"flock",area:"marsh",x:176,y:262,s:.5,clue:"She's by the cattails with her bow, near some real ducks.",fact:"Old stories tell of Tomoe Gozen, a samurai in Japan who was amazing with a bow and on a horse.",front:""}];
W.wheezy=WHEEZY; WHEEZY.ducks.forEach(d=>{ d.world="wheezy"; DUCK[d.id]=d; });
WZGENS.forEach(x=>{ DUCK[x.id]={id:x.id,name:x.name,tier:"General",general:true,world:x.w,area:x.area,art:()=>WZGEN[x.art](),hint:x.clue}; });
DUCK.wz_wheezy={id:"wz_wheezy",name:"Wheezy",tier:"Limited",special:true,world:"wheezy",area:"home",art:()=>toyWheezy(),hint:"Find all 100 of his army"};
NIGHT_LOOK.wheezy={all:"none"};

/* ---------- Where things stand ---------- */
const wzMil=()=>WHEEZY.ducks.filter(d=>S.found.has(d.id)).length;
const wzGenN=()=>WZGENS.filter(x=>S.found.has(x.id)).length;
const wzWon=()=>S.found.has("wz_wheezy");
const wzF=()=>S.flags.wheezy||(S.flags.wheezy={});
const wzHunting=()=>!!(S.flags.wheezy&&S.flags.wheezy.hunt);
const wzStarted=()=>wzMil()>0;
/* The run that is on today (or its extra days, for someone who has started and hasn't finished), or null. */
function wzRun(){ const t=wzNum(wzDay()); for(const r of WZRUNS){ if(t<wzNum(r.from)) continue; const over=t-wzNum(r.to); if(over<=0||(over<=WZGRACE&&wzStarted()&&!wzWon())) return Object.assign({left:over<=0?1-over:WZGRACE-over+1,extra:over>0},r); } return null; }
const wzOn=()=>!!wzRun();
const wzLeft=()=>{ const r=wzRun(); if(!r) return ""; return r.left===1?"Last day!":r.left<=3?`Only ${r.left} days left!`:r.extra?"":`Only here until ${r.until}`; };

/* ---------- Putting the generals, the New Year's Eve Duck and its lanterns into the other worlds' pictures ---------- */
/* The six lanterns hide around the Mall; the duck floats high up in the Mall Hall. */
const NYSPOTS={ny1:["hall",118,250],ny2:["hall",262,150],ny3:["phone",236,56],ny4:["pizza",226,152],ny5:["toys",176,196],ny6:["toys",92,264]};
/* On an upright phone there is lots of room over the shops, so it floats up there, nice and big. On a wide screen it floats just over the shop signs. */
const nyTall=()=>{ const {w,h}=vp(); return h/(w/400)>560; };
const nyAt=()=>nyTall()?[252,-62,1.05]:[232,58,.62];
{ let was=null; addEventListener("resize",()=>{ const t=nyTall(); if(was!==null&&was!==t&&S.screen==="world"&&S.world==="mall") rerender(); was=t; }); was=nyTall(); }
{ const scene0=sceneSVG; sceneSVG=function(id){ let s=scene0(id); if(THUMB) return s; const out=[], wid=S.world;
    if(wid==="mall"){ for(const [k,[a,x,y]] of Object.entries(NYSPOTS)) if(a===id) out.push(T(k,x,y));
      if(id==="hall"){ const [x,y,z]=nyAt(), d=H("newyear",x,y,z).replace(/<ellipse class="shadow"[^>]*>/,""); if(d) out.push(`<g class="nydrift"><g transform="translate(${x} ${y}) scale(${z})" ${N}>${newYearTrail()}</g>${d}</g>`); } }
    if(wzHunting()&&wzOn()) for(const x of WZGENS) if(x.w===wid&&x.area===id&&!S.found.has(x.id))
      out.push(place(x.id,x.x,x.y,x.s,{noShadow:!!x.front})+(x.front?`<g ${N} transform="translate(${x.x} ${x.y}) scale(${x.s})">${x.front}</g>`:""));
    if(!out.length) return s; const i=s.lastIndexOf("</svg>"); s=s.slice(0,i)+out.join("")+s.slice(i); flush(); return s; }; }

/* At night the Mall gets dim, but paper lanterns and the New Year's Eve Duck glow: they sit on top of the night tint. */
{ const nl0=nightLayer; nightLayer=function(el,aid){ const r=nl0(el,aid); if(S.world==="mall"){ const svg=el.querySelector("svg"), fx=svg&&svg.querySelector(".nightfx"); if(fx) svg.querySelectorAll(".nydrift,.token").forEach(n=>{ if(!n.closest("defs")) svg.appendChild(n); }); } return r; }; }

/* ---------- Catching them ---------- */
{ const catch0=catchDuck; catchDuck=function(el){ const id=el&&el.dataset&&el.dataset.duck, d=id&&DUCK[id]; if(!d||!(d.militia||d.general)) return catch0(el);
    if(S.found.has(id)) return; const b=el.getBoundingClientRect(); burst(stage,b.left+b.width/2,b.top+b.height/2);
    S.found.add(id); save(); quack(); el.style.pointerEvents="none";
    const inner=el.querySelector(".bob"); if(inner&&inner.animate&&!reduce){ inner.style.animation="none"; inner.animate([{transform:"none",opacity:1},{transform:"translateY(-18px)",opacity:0}],{duration:420,fill:"forwards",easing:"ease-out"}); }
    if(d.militia){ const n=wzMil(), here=WHEEZY.ducks.filter(x=>x.area===S.area&&!S.found.has(x.id)).length;
      toast(n>=WZTOTAL?`${d.name} found! That's all ${WZTOTAL}! Go back to Wheezy.`:`${d.name} found! ${n} of ${WZTOTAL}.${here?"":` That's everyone in ${W.wheezy.areas[S.area].name}!`}`,n>=WZTOTAL||!here?3000:1700);
      renderHud(false); bumpBadge(); setTimeout(rerender,430);
      if(n>=WZTOTAL) setTimeout(()=>{ if(S.screen!=="world"||S.world!=="wheezy"||wzHunting()) return; fanfare(); wzCard(toyWheezy(),"All 94 void ducks found!","The whole army is lined up. Wheezy has one more job for you.","Go to Wheezy",()=>{ if(S.area!=="home") show("home"); else rerender(); setTimeout(()=>openWheezy(),500); }); },1500);
    } else { const g=WZGENS.find(x=>x.id===id), n=wzGenN();
      renderHud(false); setTimeout(rerender,430); setTimeout(()=>{ if(S.screen!=="world") return; fanfare();
        wzCard(WZGEN[g.art](),`${g.name} joins the army!`,`${g.fact}`,n>=6?"Back to Wheezy":"Next general",()=>{ if(n>=6) wzGoHome(); else openWheezy(); },`${WZTOTAL+n} of 100`); },700); } }; }
function wzCard(art,title,text,btn,go,badge){ popCard(`<svg class="wzpop" viewBox="-60 -60 124 96" aria-hidden="true"><g class="bob">${art}</g></svg><b class="wzptitle">${title}</b><p>${text}</p>${badge?`<em class="wzpnum">${badge}</em>`:""}`,`<button type="button" class="go" id="wzGo">${btn}</button><button type="button" class="go ghost" id="wzStay">Keep exploring</button>`);
  $("wzGo").addEventListener("click",()=>{ $("done").hidden=true; go(); }); $("wzStay").addEventListener("click",()=>{ $("done").hidden=true; }); }
function wzGoHome(){ S.last.wheezy="home"; enterWorld("wheezy"); }

/* ---------- Talking to Wheezy ---------- */
const honk=()=>{ tone(170,92,.42,"sawtooth",.24); tone(150,80,.5,"sawtooth",.16,.3); };
const wzBar=(n,t)=>`<span class="wzbar"><i style="width:${n/t*100}%"></i></span>`;
function wzVisit(x){ closeSheet(); const w=W[x.w], locked=w.n>S.unlocked; FX_QUIET=true;
  try{ if(locked) S.seen.add(w.id); enterWorld(w.id); }finally{ FX_QUIET=false; }
  toast(locked?`Wheezy's portal brought you to ${w.name}, even though it's still locked!`:`Wheezy's portal brought you to ${w.name}!`,3200); }
function openWheezy(){ const n=wzMil(), k=wzGenN(), first=n>=WZTOTAL&&!wzHunting(); if(first&&wzOn()){ wzF().hunt=1; save(); }
  honk(); const left=wzLeft();
  const say=wzWon()?`HONK! Best army ever, best commander ever. That's you!`
   :k>=6?`HONK! All 100 of us, together again! You did it. I'm joining YOUR ducks now.`
   :n>=WZTOTAL?(first?`HONK! That's all ${WZTOTAL}! But my six generals are still out there, hiding in the other worlds. I'll open a portal to each one.`:`${6-k} general${6-k===1?" is":"s are"} still out there. Pick a portal!`)
   :n?`HONK! ${n} down, ${WZTOTAL-n} to go. Look behind things, and tap things to move them!`
   :`HONK! I'm Wheezy, and my army is hiding all over my islands. Find all ${WZTOTAL} void ducks, and then I'll need your help with my six generals.`;
  const gens=n>=WZTOTAL?`<h4 class="wzh">The six generals: ${k} of 6</h4><div class="wzgens">${WZGENS.map(x=>{ const got=S.found.has(x.id);
      return `<div class="wzgen${got?" got":""}"><svg viewBox="-62 -56 128 90" aria-hidden="true">${got?WZGEN[x.art]():`<g class="wzsil">${WZGEN[x.art]()}</g>`}</svg><span><b>${got?x.name:`Hiding in ${W[x.w].name}`}</b><small>${got?x.fact:x.clue}</small></span>${got||!wzOn()?"":`<button type="button" class="go" data-gen="${x.id}">Go</button>`}</div>`; }).join("")}</div>`:"";
  openSheet(`<div class="wzsheet"><div class="wztalk"><svg viewBox="-46 -54 94 88" aria-hidden="true"><g class="bob">${toyWheezy()}</g></svg><p>${say}</p></div>
   <div class="wzcount"><b>${Math.min(100,n+k)} of 100</b>${wzBar(n+k,100)}${left?`<small>${left}</small>`:""}</div>${gens}
   <div class="menu" style="margin-top:12px">${k>=6&&!wzWon()?`<button type="button" class="mbtn leave" id="wzJoin">Welcome Wheezy to your ducks!</button>`:n<WZTOTAL?`<button type="button" class="mbtn" id="wzMap">${IC.map}Where are they hiding?</button>`:""}<button type="button" class="mbtn${k>=6&&!wzWon()?"":" leave"}" id="wzBack">${n<WZTOTAL?"Back to the hunt":"Close"}</button></div></div>`,"Wheezy's Army");
  $("wzBack").addEventListener("click",()=>{ closeSheet(); if(S.world==="wheezy"&&S.screen==="world") rerender(); });
  if($("wzMap")) $("wzMap").addEventListener("click",()=>openMap());
  if($("wzJoin")) $("wzJoin").addEventListener("click",()=>{ closeSheet(); wzJoin(); });
  $("sheet").querySelectorAll("[data-gen]").forEach(b=>b.addEventListener("click",()=>wzVisit(WZGENS.find(x=>x.id===b.dataset.gen))));
  if(S.world==="wheezy"&&S.screen==="world") renderHud(false); }
function wzJoin(){ if(wzWon()||wzGenN()<6||wzMil()<WZTOTAL) return; S.found.add("wz_wheezy"); save(); honk(); setTimeout(fanfare,500); setTimeout(fanfare,1500); renderHud(false); rerender();
  const live=fxScene(`<section class="fxw fxdone wzdone" aria-live="polite"><div class="fxdim"></div><div class="fxcol"><div class="word">${fxWord("ALL 100!","rainbow")}</div>
    <div class="hero"><div class="glow"></div><div class="fxrays"></div><div class="fxjump">${sv("-46 -56 94 90",toyWheezy())}</div></div>
    <div class="fxpanel"><h3>Wheezy is yours!</h3><p>You found his whole army and all six generals. He's with your special ducks now, and he's staying for good.</p><div class="fxbtns"><button class="fxgo" type="button" id="wzdHome">Back to worlds</button><button class="fxgo ghost" type="button" id="wzdStay">Stay with Wheezy</button></div></div></div><canvas></canvas></section>`);
  $("wzdHome").addEventListener("click",()=>{ fxClose(); goHome(); }); $("wzdStay").addEventListener("click",fxClose);
  (async()=>{ for(let i=0;i<3;i++){ await fxWait(900); if(!live()) return; const cv=$("done").querySelector("canvas"); if(cv) fxConfetti(cv,[{x:.2+.3*i,y:-.05,n:80,angle:Math.PI/2,spread:1.5,speed:4},{x:-.02,y:.6,n:50,angle:-Math.PI/3,spread:.8,speed:14},{x:1.02,y:.6,n:50,angle:-Math.PI*2/3,spread:.8,speed:14}]); }
    if(live()) $("done").querySelector(".fxdone").classList.add("idle"); })(); }
{ const act0=doAct; doAct=function(k,a){ if(k==="wheezy"&&S.world==="wheezy"){ openWheezy(); return; } return act0(k,a); }; }

/* ---------- Quests, map, Duck Log and the light bulb ---------- */
{ const q0=quests; quests=function(w){ if(w.id==="wheezy") return []; const out=q0(w);
    if(wzHunting()&&wzOn()){ const x=WZGENS.find(x=>x.w===w.id&&!S.found.has(x.id)); if(x) out.push({kind:"general",title:"Find Wheezy's general",art:`<g class="wzsil">${WZGEN[x.art]()}</g>`,icon:`<g transform="scale(.8)">${boltIcon(1)}</g>`,got:0,need:1,plural:"generals",ready:false,how:x.clue,say:"",clip:""}); }
    return out; }; }
{ const qi0=questIntro; questIntro=function(w){ if(FX_QUIET) return; if(w.id!=="wheezy") return qi0(w);
    const f=wzF(); if(f._quest) return; setTimeout(()=>{ if(S.screen!=="world"||S.world!=="wheezy"||!$("sheet").hidden||!$("done").hidden) return; f._quest=true; save(); openWheezy(); },1200); }; }
{ const m0=openMap; openMap=function(){ if(S.world!=="wheezy") return m0(); const cells=[]; const n=wzMil();
    for(let r=0;r<5;r++) for(let c=0;c<5;c++){ const k=wzAt(c,r), list=WHEEZY.ducks.filter(d=>d.area===k), got=list.filter(d=>S.found.has(d.id)).length, left=list.length-got;
      cells.push(`<button type="button" class="wztile${k===S.area?" here":""}${left?"":" clear"}" data-map="${k}" aria-label="${WZPLACES[k][0]}: ${left?left+" left":"all found"}"><b>${WZPLACES[k][0]}</b><span>${left?list.map((d,i)=>`<i class="${i<got?"on":""}"></i>`).join(""):CHECK}</span></button>`); }
    openSheet(`<p class="note maphead">${n>=WZTOTAL?"Every void duck is found!":`<b>${WZTOTAL-n}</b> void duck${WZTOTAL-n===1?" is":"s are"} still hiding. An empty dot means one is left there. Tap an island to fly over.`}</p><div class="wzgrid">${cells.join("")}</div><div class="menu" style="margin-top:12px"><button type="button" class="mbtn leave" id="mapWorlds">See all worlds</button></div>`,"Wheezy's World map");
    $("mapWorlds").addEventListener("click",()=>goHome());
    $("sheet").querySelectorAll("[data-map]").forEach(b=>b.addEventListener("click",()=>{ const k=b.dataset.map; if(k===S.area){ closeSheet(); return; } show(k,dirTo(k)); })); }; }
{ const l0=openLog; openLog=function(){ if(S.world!=="wheezy") return l0(); const n=wzMil(), k=wzGenN();
    openSheet(`<div class="wzcount"><b>${n+k} of 100</b>${wzBar(n+k,100)}<small>${n<WZTOTAL?`${WZTOTAL-n} void ducks still hiding`:k<6?`${6-k} general${6-k===1?"":"s"} still hiding in the other worlds`:wzWon()?"Wheezy is yours!":"Everybody is here. Go tap Wheezy!"}</small></div>
     ${WZKEYS.map(p=>{ const list=WHEEZY.ducks.filter(d=>d.area===p); return `<h4 class="wzh">${WZPLACES[p][0]}</h4><div class="wzroll">${list.map(d=>S.found.has(d.id)?`<div class="got"><svg viewBox="-54 -58 122 92" aria-hidden="true">${d.art()}</svg><small>${d.name}</small></div>`:`<div><svg viewBox="-54 -58 122 92" aria-hidden="true"><use href="#wzsil"/></svg><small>${d.hint}</small></div>`).join("")}</div>`; }).join("")}`,`Wheezy's Army: ${n} of ${WZTOTAL}`); }; }
GR.set("wzsil",`<g id="wzsil" opacity=".28"><path d="M-20 0 Q-36 -10 -32 -22 Q-24 -12 -12 -10 Z"/><ellipse cx="-2" cy="6" rx="25" ry="17"/><circle cx="12" cy="-17" r="15.5"/><path d="M25 -17 Q37 -17 38 -12 Q37 -7 25 -8 Z"/></g>`); dirty=true;
{ const h0=hint; hint=function(){ if(S.world==="wheezy"&&wzMil()>=WZTOTAL){ closeSheet(); toast(wzWon()?"Wheezy is happy. His whole army is home!":wzGenN()>=6?"Go tap Wheezy, in the middle!":"The rest are in the other worlds. Tap Wheezy to open a portal.",3000); return; }
    const x=S.screen==="world"&&S.world!=="wheezy"&&wzHunting()&&wzOn()&&WZGENS.find(x=>x.w===S.world&&!S.found.has(x.id));
    if(x&&(W[S.world].n>S.unlocked||wDucks(W[S.world]).every(d=>S.found.has(d.id))||Date.now()-wzHintAt>6000)){ wzHintAt=Date.now(); closeSheet(); if(x.area===S.area) toast("One of Wheezy's generals is right here!",2600);
      else { toast(`Psst... one of Wheezy's generals is in ${theArea(W[S.world].areas[x.area].name)}.`,2800); const a=stage.querySelector(`.e-${dirTo(x.area)}`)||stage.querySelector(".edge"); if(a){ a.classList.add("lookhere"); setTimeout(()=>a.classList.remove("lookhere"),2600); } } return; }
    return h0(); }; }
let wzHintAt=0;
/* The top row in Wheezy's World: his army's count, and a bolt pill that opens Wheezy's sheet once the generals are the job. */
{ const hud0=renderHud; renderHud=function(p){ const r=hud0(p); $("scrWorld").classList.toggle("wzw",S.world==="wheezy"); if(S.world!=="wheezy") return r; const n=wzMil(), k=wzGenN(), b=$("countPill"), q=$("questPill");
    b.innerHTML=`<svg width="26" height="22" viewBox="-38 -40 80 68" aria-hidden="true">${voidDuck()}</svg>${n}/${WZTOTAL}`; b.setAttribute("aria-label",`Wheezy's Army: ${n} of ${WZTOTAL} void ducks found`);
    q.hidden=n<WZTOTAL; if(!q.hidden){ q.classList.toggle("ready",!wzWon()&&(k>=6||!wzHunting())); q.innerHTML=`<svg width="18" height="18" viewBox="-14 -14 28 28" aria-hidden="true">${boltIcon(1)}</svg>${k}/6`; q.setAttribute("aria-label",`Generals: ${k} of 6`); }
    $("specPill").hidden=$("holPill").hidden=true; flush(); return r; }; }
{ const oq0=openQuests; openQuests=function(f){ if(S.world==="wheezy") return openWheezy(); return oq0(f); }; }
{ const mn0=openMenu; $("tabMenu").removeEventListener("click",mn0); openMenu=function(){ const r=mn0(); if(S.world==="wheezy"){ const c=$("mLog"); if(c) c.innerHTML=`${IC.log}Roll call<span class="count">${wzMil()}/${WZTOTAL}</span>`; } return r; }; $("tabMenu").addEventListener("click",()=>openMenu()); }

/* ---------- The door shuts when the campaign is over ---------- */
{ const e0=enterWorld; enterWorld=function(id){ if(id==="wheezy"&&!wzOn()){ goHome(); return; } return e0(id); }; }

/* ---------- Home screen: a big card while Wheezy is here ---------- */
{ const home0=goHome; goHome=function(){ const r=home0(); if(!wzOn()) return r; const at=$("scrHome").querySelector(".wtitle"); if(!at||$("hWheezy")) return r;
    const n=wzMil(), k=wzGenN(), won=wzWon(), b=document.createElement("button"); b.type="button"; b.id="hWheezy"; b.className="wzhome"+(won?" won":"");
    const line=won?"Wheezy is yours! Come visit him any time this month.":n+k>=100?"All 100 found! Go tap Wheezy.":n>=WZTOTAL?`Find his ${6-k} hidden general${6-k===1?"":"s"}!`:n?`${WZTOTAL-n} void ducks are still hiding.`:"94 void ducks are hiding. Find them all!";
    b.setAttribute("aria-label",`Wheezy's World, a limited time adventure. ${line} ${n+k} of 100 found. ${wzLeft()}`);
    b.innerHTML=`<svg class="wzhp" viewBox="-46 -54 94 88" aria-hidden="true"><g class="bob">${toyWheezy()}</g></svg><span><em>${wzLeft()||"A few extra days!"}</em><b>Wheezy's World</b><small>${line}</small>${won?"":`<span class="wzhb">${wzBar(n+k,100)}<i>${n+k}/100</i></span>`}</span>`;
    b.addEventListener("click",()=>enterWorld("wheezy")); at.before(b); flush(); return r; }; }

/* ---------- Special ducks and Top Ducks ---------- */
{ const c0=specCount; specCount=function(){ const c=c0(); if(wzWon()){ c[0]++; c[1]++; } else if(wzOn()||wzStarted()) c[1]++; return c; }; }
{ const s0=openSpecial; openSpecial=function(){ const r=s0(), cards=$("sheet").querySelector(".cards"); if(cards&&(wzWon()||wzOn()||wzStarted())){ const got=wzWon(), t=wzMil()+wzGenN();
      cards.insertAdjacentHTML("afterbegin",`<div class="card${got?"":" miss"}"><svg viewBox="-46 -54 94 88" aria-hidden="true">${got?toyWheezy():`<g opacity=".35">${toyWheezy()}</g>`}</svg><span class="tier t-Secret">Limited</span>${got?"<b>Wheezy</b>":`<small>${wzOn()?`Find all 100 of his army: ${t} so far`:`He'll be back another month. You have ${t} of 100, all saved.`}</small>`}</div>`); flush(); } return r; }; }
