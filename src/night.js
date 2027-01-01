/* ---------- Day and night ----------
   From 7 PM to 7 AM (the player's own clock) the worlds switch to night: a dark blue night tint over each scene,
   the sun turns into the moon, stars come out in the sky, fireflies in the grass and glowing specks under the sea.
   Rooms indoors just get a soft evening dim, as if the lamps are on. Worlds that are already dark (Space,
   the Spooky Manor gate, the Castle's moonlit garden) stay as they are.
   A few night ducks only come out at night. They are bonus ducks: they never count toward a world's Duck Log
   total, opening the next world, the helper's tokens or the leaderboard, so nobody is ever stuck waiting for dark.
   Once found, a night duck stays found, day or night.
   For testing, add ?night=1 (always night) or ?night=0 (always day) to the address. */
const NIGHT_FROM=19, NIGHT_TO=7;
let NIGHT_TEST=(()=>{ try{ const v=new URLSearchParams(location.search).get("night"); if(v==="1"||v==="0") return v==="1"; }catch(e){} return null; })();
function isNight(){ if(NIGHT_TEST!==null) return NIGHT_TEST; const h=new Date().getHours(); return h>=NIGHT_FROM||h<NIGHT_TO; }

/* How each place looks at night. out = open sky (stars, moon); in = indoors (soft dim); sea = under the water (deep blue, glowing specks);
   none = already dark, left as it is. ff = how many fireflies. Places not listed are indoors. */
const NIGHT_LOOK={
 yard:{yard:"out",garden:"out",pond:"out",treetop:"out",ff:{yard:5,garden:7,pond:5,treetop:3}},
 manor:{gate:"none",basement:"none"},
 sea:{beach:"out",reef:"sea",shallows:"sea",wreck:"sea",trench:"none"},
 snow:{igloo:"out",peak:"out",rink:"out",aurora:true},
 city:{dump:"out",street:"out",tower:"out"},
 space:{all:"none"},
 castle:{courtyard:"out",garden:"none",ff:{courtyard:4,garden:5}},
 gameland:{lane:"out",road:"out",ff:{road:4}},
 antique:{garden:"out",pond:"out",ff:{garden:5,pond:5}},
 market:{nomoon:{fern:1},bakery:"out",fern:"out",fruit:"out",gate:"out",honey:"out",veggie:"out",ff:{gate:3,veggie:3}},
 weather:{quake:"out",station:"out",tornado:"out",tsunami:"out",volcano:"out",ff:{station:3}},
 museum:{cave:"out",swamp:"out",valley:"out",ff:{swamp:6,valley:4}},
 pocket:{town:"out",peak:"out",meadow:"out",lake:"out",ff:{meadow:7,lake:4,town:3}},
 school:{playground:"out",ff:{playground:4}},
 sports:{gate:"out",soccer:"out",pool:"out",ff:{soccer:5}},
 courtyard:{yard:"out",ff:{yard:5}},
 sketch:{yard:"out",garden:"out",pond:"out",treetop:"out",street:"out",park:"out",clouds:"out",ff:{yard:5,garden:7,pond:5,treetop:3,park:5}},
 silk:{all:"none"},
 studio:{garden:"out",hill:"none",ff:{garden:6}},
 duckazon:{drone:"out",dock:"out"},
 robobank:{yard:"out",ff:{yard:3}},
 highway:{road:"out",truck:"in",ff:{road:5}},
 flock:{pond:"out",marsh:"out",meadow:"out",sky:"out",farm:"out",ff:{marsh:6,meadow:6,farm:3,pond:3}}
};
/* Open sky in each outdoor place, measured from the daytime pictures: in-picture star spots, whether the sky
   runs off the top of the picture, how far down the left and right edges the sky goes, and a moon spot.
   Places with a sun get the moon where the sun was instead. */
const NIGHT_SKY={"yard.yard":{"s":[[184,124],[126,18],[5,57],[234,97],[142,45],[21,115],[162,158],[152,7],[269,116],[88,29],[180,59],[332,54],[184,22],[123,80],[236,148],[327,9],[263,6],[265,144],[275,81],[330,89],[364,36],[317,148]],"t":1,"L":156,"R":75,"m":[360,30]},"yard.garden":{"s":[[293,114],[155,198],[366,178],[212,80],[362,111],[79,102],[206,50],[119,101],[108,44],[276,85],[66,75],[114,9],[242,173],[42,182],[213,133],[359,10],[245,91],[273,148],[394,105],[148,48],[179,33],[61,33]],"t":1,"L":166,"R":164,"m":[360,30]},"yard.pond":{"s":[[338,88],[14,183],[191,86],[275,108],[235,108],[73,117],[288,53],[44,106],[206,175],[183,47],[367,64],[123,108],[321,9],[140,179],[84,164],[290,183],[394,10],[117,15],[29,71],[218,33],[136,81],[108,54]],"t":1,"L":154,"R":141,"m":[360,30]},"yard.treetop":{"s":[[309,79],[63,154],[183,9],[325,134],[112,80],[220,19],[170,46],[243,82],[186,121],[239,125],[39,179],[36,137],[120,111],[209,93],[179,154],[324,105],[193,68],[148,136],[127,174],[60,62],[295,23],[67,184]],"t":1,"L":97,"R":92,"m":[224,30]},"antique.garden":{"s":[[180,13],[150,65],[27,14],[35,50],[206,44],[57,18],[67,50],[251,36],[274,8],[314,84],[244,83],[389,81],[386,24],[211,88],[102,56],[179,70],[145,6],[91,11],[216,16],[294,64],[117,85],[122,27]],"t":1,"L":92,"R":92,"m":[272,30]},"antique.pond":{"s":[[91,17],[21,24],[362,37],[210,30],[203,70],[317,24],[136,37],[251,91],[60,93],[304,52],[256,12],[36,59],[99,75],[30,96],[371,5],[6,54],[181,21],[155,60],[165,92],[252,45],[280,71],[50,12]],"t":1,"L":122,"R":93,"m":[360,30]},"castle.courtyard":{"s":[[25,33],[137,98],[229,31],[197,90],[389,30],[142,18],[234,60],[283,6],[231,93],[193,28],[86,5],[30,5],[302,44],[104,51],[270,35],[363,9],[171,59],[352,88],[91,108],[252,7],[132,49],[321,6]],"t":1,"L":204,"R":205,"m":[272,30]},"city.dump":{"s":[[162,46],[126,10],[81,39],[94,7],[121,100],[361,63],[374,162],[341,40],[289,45],[37,93],[317,68],[213,98],[155,97],[255,164],[386,104],[198,24],[167,10],[247,104],[187,68],[278,84],[372,194],[223,162]],"t":1,"L":200,"R":162,"m":[360,30]},"city.street":{"s":[[328,10],[27,36],[186,25],[319,54],[89,40],[123,56],[29,80],[383,35],[158,7],[371,73],[76,77],[113,24],[364,106],[79,7],[27,119],[142,77],[369,9],[19,8],[59,53],[113,93],[125,120],[100,154]],"t":1,"L":224,"R":224,"m":[44,54]},"city.tower":{"s":[[220,26],[187,61],[63,99],[354,83],[254,35],[298,18],[19,159],[303,65],[375,198],[357,175],[388,164],[177,115],[394,77],[59,183],[296,121],[97,60],[22,76],[46,149],[142,125],[25,197],[226,125],[215,55]],"t":1,"L":244,"R":49},"gameland.lane":{"s":[[86,34],[58,46],[116,29],[306,103],[338,106],[376,14],[348,72],[135,63],[179,51],[228,102],[72,6],[7,52],[206,6],[146,100],[276,62],[5,181],[237,73],[26,15],[391,63],[368,92],[245,16],[312,24]],"t":1,"L":196,"R":196,"m":[276,30]},"gameland.road":{"s":[[324,112],[287,38],[111,10],[92,51],[39,61],[40,137],[10,39],[177,23],[250,147],[219,100],[27,92],[238,78],[378,40],[278,81],[258,57],[370,68],[190,81],[33,11],[331,84],[267,110],[71,27],[387,102]],"t":1,"L":204,"R":115,"m":[284,30]},"market.bakery":{"s":[[108,133],[335,57],[140,139],[6,142],[168,128],[183,13],[225,18],[55,180],[336,183],[376,196],[145,27],[278,49],[352,119],[17,22],[391,29],[62,152],[55,83],[240,124],[54,23],[274,124],[322,134],[212,145]],"t":1,"L":204,"R":158,"m":[360,30]},"market.fern":{"s":[[26,116],[134,45],[348,91],[55,130],[333,127],[245,20],[246,134],[39,10],[201,31],[128,156],[287,29],[327,38],[390,53],[68,61],[40,87],[280,144],[98,156],[11,13],[43,193],[140,189],[126,17],[194,130]],"t":1,"L":146,"R":149,"m":[88,30]},"market.fruit":{"s":[[126,114],[380,100],[277,32],[40,88],[179,139],[84,172],[120,46],[223,5],[65,53],[181,29],[240,33],[151,10],[248,146],[371,133],[63,11],[107,146],[10,63],[63,199],[108,16],[380,7],[342,39],[28,172]],"t":1,"L":204,"R":151,"m":[360,30]},"market.gate":{"s":[[14,98],[390,58],[126,53],[64,97],[43,75],[183,42],[63,193],[95,147],[376,14],[375,88],[279,9],[227,14],[287,49],[390,124],[168,10],[50,19],[320,82],[202,159],[59,135],[311,116],[255,105],[134,160]],"t":1,"L":149,"R":146,"m":[288,30]},"market.honey":{"s":[[325,122],[138,18],[99,154],[43,93],[137,116],[102,47],[351,190],[21,184],[75,62],[305,77],[377,128],[311,10],[279,52],[37,138],[383,170],[274,16],[382,29],[339,92],[181,131],[216,116],[322,172],[227,23]],"t":1,"L":158,"R":204,"m":[300,30]},"market.veggie":{"s":[[26,78],[315,21],[102,120],[370,197],[275,23],[163,112],[380,166],[230,158],[274,125],[66,158],[81,26],[339,115],[239,39],[346,76],[22,113],[209,37],[123,7],[40,14],[83,64],[181,26],[146,29],[249,66]],"t":1,"L":151,"R":204,"m":[360,30]},"museum.cave":{"s":[[301,98],[16,64],[210,63],[305,19],[394,18],[74,24],[32,93],[266,52],[234,31],[176,27],[70,52],[315,123],[107,32],[358,65],[240,86],[341,20],[7,126],[20,28],[382,44],[337,89],[163,54],[370,125]],"t":1,"L":160,"R":176,"m":[360,30]},"museum.swamp":{"s":[[5,117],[304,22],[84,60],[67,26],[200,114],[80,172],[215,155],[42,115],[320,130],[70,136],[377,5],[185,78],[57,68],[219,52],[345,83],[226,22],[35,35],[303,193],[149,184],[260,12],[360,46],[14,11]],"t":1,"L":198,"R":104,"m":[280,30]},"museum.valley":{"s":[[200,47],[132,110],[144,71],[83,145],[338,30],[237,102],[78,8],[11,138],[264,115],[310,44],[266,17],[293,93],[7,30],[116,84],[289,63],[49,132],[367,39],[141,14],[184,7],[162,105],[10,169],[73,78]],"t":1,"L":109,"R":106,"m":[360,30]},"sea.beach":{"s":[[26,89],[195,71],[192,116],[282,83],[20,133],[12,56],[328,128],[172,162],[20,177],[276,161],[227,199],[331,93],[301,112],[147,13],[126,125],[246,102],[123,162],[54,174],[367,107],[391,51],[182,38],[250,57]],"t":1,"L":147,"R":147,"m":[280,30]},"snow.igloo":{"s":[[208,12],[100,40],[157,72],[19,17],[44,183],[297,154],[271,59],[237,70],[133,35],[196,147],[383,27],[77,14],[8,69],[158,150],[112,107],[247,144],[274,91],[217,45],[321,11],[328,156],[49,154],[392,83]],"t":1,"L":148,"R":152,"m":[292,30]},"snow.peak":{"s":[[15,62],[53,98],[298,27],[246,35],[263,64],[108,146],[388,13],[335,36],[52,42],[301,193],[194,155],[114,81],[357,108],[240,160],[295,147],[118,180],[191,16],[28,18],[162,179],[78,9],[83,84],[79,193]],"t":1,"L":232,"R":226,"m":[340,30]},"snow.rink":{"s":[[108,104],[172,130],[152,93],[41,15],[269,64],[284,176],[228,31],[320,69],[215,96],[187,67],[16,79],[129,173],[76,10],[384,9],[193,182],[161,15],[83,87],[245,173],[83,128],[126,80],[250,106],[393,41]],"t":1,"L":137,"R":142,"m":[272,30]},"weather.quake":{"s":[[218,20],[277,76],[301,121],[151,90],[207,123],[290,35],[360,73],[27,107],[241,86],[168,57],[15,50],[257,165],[137,56],[47,10],[89,67],[97,137],[308,64],[388,65],[224,188],[205,48],[39,65],[196,91]],"t":1,"L":148,"R":138,"m":[288,30]},"weather.station":{"s":[[309,21],[186,42],[359,32],[13,195],[355,136],[31,87],[383,91],[235,28],[142,51],[376,190],[373,5],[325,180],[277,6],[39,119],[106,64],[66,179],[286,135],[95,110],[393,34],[175,71],[150,20],[299,109]],"t":1,"L":204,"R":204,"m":[256,30]},"weather.tornado":{"s":[[90,96],[379,186],[355,138],[18,109],[287,124],[123,141],[7,79],[280,176],[254,126],[318,78],[355,75],[121,73],[49,119],[392,92],[156,169],[27,145],[21,179],[31,63],[59,62],[327,117],[238,152],[103,121]],"t":1,"L":5,"R":0,"m":[328,82]},"weather.tsunami":{"s":[[191,156],[31,31],[390,170],[239,104],[208,129],[75,100],[246,70],[229,175],[106,58],[17,122],[368,126],[86,148],[338,10],[108,28],[192,24],[45,88],[367,10],[130,176],[221,46],[200,88],[65,50],[234,8]],"t":1,"L":149,"R":149,"m":[284,30]},"weather.volcano":{"s":[[105,71],[20,108],[331,46],[209,24],[9,77],[104,100],[164,5],[73,176],[333,160],[285,60],[317,132],[34,138],[377,93],[132,102],[391,194],[370,58],[251,55],[40,87],[147,52],[278,89],[117,37],[385,147]],"t":1,"L":215,"R":214,"m":[360,30]}};
/* Pocket Pals Park: open sky picked by hand. */
Object.assign(NIGHT_SKY,{
 "pocket.town":{s:[[100,30],[150,60],[200,24],[300,30],[340,90],[380,50],[230,70],[20,100],[310,120],[270,96],[130,12],[360,14]],t:1,L:204,R:204,m:[300,40]},
 "pocket.peak":{s:[[20,30],[110,60],[130,20],[300,30],[340,80],[380,40],[20,120],[90,110],[330,20],[280,60],[380,130],[200,14]],t:1,L:200,R:190,m:[340,40]},
 "pocket.meadow":{s:[[110,30],[150,90],[230,30],[300,50],[340,110],[380,40],[20,110],[270,100],[130,130],[200,110],[330,20],[250,70]],t:1,L:180,R:180,m:[330,40]},
 "pocket.lake":{s:[[20,30],[60,80],[200,24],[250,60],[280,90],[380,90],[20,110],[100,100],[230,100],[180,70],[380,16],[70,20]],t:1,L:140,R:140,m:[60,40]},
 /* Quackers Academy, Badgers Get Sporty and the Courtyard: open sky picked by hand. */
 "school.playground":{s:[[30,30],[90,60],[150,24],[210,70],[260,30],[300,90],[380,60],[20,100],[120,110],[230,120],[180,50],[60,140]],t:1,L:180,R:150,m:[340,40]},
 "sports.gate":{s:[[110,24],[160,60],[220,30],[260,80],[330,24],[380,70],[20,110],[90,80],[300,110],[200,100],[370,130],[30,140]],t:1,L:150,R:150,m:[48,40]},
 "sports.soccer":{s:[[20,24],[80,60],[140,30],[260,24],[320,60],[380,30],[40,100],[110,110],[300,100],[360,110],[230,70],[180,100]],t:1,L:150,R:150,m:[200,36]},
 "sports.pool":{s:[[130,24],[190,60],[250,24],[300,70],[360,30],[380,90],[20,110],[110,90],[220,100],[330,120],[160,110],[30,140]],t:1,L:150,R:150,m:[60,44]},
 "courtyard.yard":{s:[[40,64],[80,90],[140,70],[270,80],[310,60],[360,90],[20,120],[170,110],[250,110],[380,130],[60,130],[130,140]],t:1,L:150,R:150,m:[352,46]}});
/* Sketchopolis: the five Backyard places are drawn the same way, so they share its skies; the new outdoor places are picked by hand. */
["yard","garden","pond","treetop"].forEach(a=>{ if(NIGHT_SKY["yard."+a]) NIGHT_SKY["sketch."+a]=NIGHT_SKY["yard."+a]; });
Object.assign(NIGHT_SKY,{
 "sketch.street":{s:[[20,30],[90,20],[130,60],[240,40],[260,80],[300,60],[340,100],[380,40],[30,70],[110,12],[360,14],[250,14]],t:1,L:80,R:96,m:[320,46]},
 "sketch.park":{s:[[110,24],[150,70],[200,30],[240,80],[280,40],[20,110],[90,120],[300,110],[250,130],[60,20],[200,110],[160,130]],t:1,L:150,R:140},
 "sketch.clouds":{s:[[110,20],[150,60],[200,30],[230,100],[300,20],[380,30],[20,100],[370,130],[30,20],[260,50],[180,120],[350,110]],t:1,L:250,R:250}});
/* Flock Party: open sky picked by hand. */
Object.assign(NIGHT_SKY,{
 "flock.pond":{s:[[20,24],[110,30],[150,70],[240,24],[270,74],[380,90],[60,90],[200,60],[300,20],[30,110],[360,110],[160,100]],t:1,L:120,R:120,m:[336,40]},
 "flock.marsh":{s:[[110,24],[160,60],[200,30],[300,80],[380,30],[20,70],[240,90],[130,100],[350,100],[80,20],[280,20],[30,110]],t:1,L:120,R:120,m:[340,44]},
 "flock.meadow":{s:[[120,30],[200,20],[230,70],[300,30],[370,60],[20,100],[150,100],[260,100],[340,110],[100,80],[380,20],[200,110]],t:1,L:130,R:130,m:[60,44]},
 "flock.sky":{s:[[20,20],[110,40],[200,20],[300,110],[380,30],[60,160],[150,220],[240,140],[320,200],[20,130],[390,150],[120,250]],t:1,L:250,R:250,m:[60,40]},
 "flock.farm":{s:[[160,30],[200,80],[260,20],[300,90],[320,40],[20,30],[160,110],[380,110],[240,120],[140,70],[400,80],[120,20]],t:1,L:130,R:130,m:[360,40]}});
/* Masterquack Studio: only the garden has a daytime sky (Starry Hill is always night). */
Object.assign(NIGHT_SKY,{"studio.garden":{s:[[100,20],[130,70],[180,30],[210,80],[260,24],[290,70],[310,120],[390,100],[120,120],[170,110],[280,140],[240,50]],t:1,L:140,R:140,m:[344,44]}});
/* Duckazon, Robo Mail and Bank Industries and Honk Honk Highway: open sky picked by hand. */
Object.assign(NIGHT_SKY,{
 "duckazon.drone":{s:[[20,90],[100,20],[150,40],[210,24],[250,70],[300,30],[380,60],[120,96],[390,110],[330,120],[20,12],[180,80]],t:1,L:110,R:110},
 "duckazon.dock":{s:[[290,20],[310,70],[390,20],[330,110],[385,90],[284,110],[380,128],[300,48]],t:1,L:0,R:130},
 "robobank.yard":{s:[[10,20],[80,20],[100,60],[20,80],[60,100],[110,110],[14,130],[90,134]],t:1,L:130,R:0},
 "highway.road":{s:[[60,-20],[340,-20],[120,60],[170,70],[230,64],[280,58],[150,90],[250,88]],t:1,L:60,R:60}});
/* Places whose sun is drawn by hand rather than with sun(): the moon goes right over it. */
const NIGHT_MOON={"antique.garden":[330,40],"gameland.road":[340,44]};

function nightMode(wid,aid){ const L=NIGHT_LOOK[wid]; if(!L) return "in"; return L[aid]||L.all||"in"; }
function nightOn(){ return !THUMB&&isNight(); }
/* sun() asks this first: at night it leaves a marker and the moon is drawn there, above the night tint. */
function nightSun(x,y){ return nightOn()?`<g class="nmoon" data-x="${x}" data-y="${y}"/>`:null; }

/* ---------- Night ducks ---------- */
const nightGlow=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ng-${c.slice(1)})"/>`;
const NIGHT_DUCKS=[
 {id:"n_firefly",name:"Firefly Duck",world:"yard",area:"garden",x:290,y:262,s:.5,flip:false,hint:"Blinks in the garden after dark",glow:[-34,-18,"#fff27a",30],
  art:()=>`<g transform="translate(-34 -18)"><ellipse rx="11" ry="9" fill="#fff6a8" opacity=".55"/><ellipse rx="7.5" ry="6.5" fill="${G("#fff27a")}" stroke="#173A5E" stroke-opacity=".2"/></g>${toyDuck({body:"#5b5f78",wing:"#7d84a8",beak:"#ff8a3d"},"",`<path d="M8 -31 Q4 -44 -4 -48 M16 -31 Q20 -44 28 -46" fill="none" stroke="#2b2b3a" stroke-width="2" stroke-linecap="round"/><circle cx="-4" cy="-48" r="2.6" fill="#2b2b3a"/><circle cx="28" cy="-46" r="2.6" fill="#2b2b3a"/><path d="M-14 -2 Q-26 -22 -10 -26 Q-2 -14 -6 -2 Z" fill="#e8f6ff" fill-opacity=".7" stroke="#9fc4e6" stroke-width="1"/>`)}`},
 {id:"n_owl",name:"Owl Duck",world:"manor",area:"attic",x:64,y:24,s:.45,hint:"Wide awake up in the rafters",glow:[17,-21,"#ffe066",14],
  art:()=>toyDuck({body:"#a77b52",wing:"#7f5a38",beak:"#e0a526"},"",`<path d="M2 -29 L-2 -42 L8 -32 Z M18 -32 L24 -44 L26 -30 Z" fill="#7f5a38"/><circle cx="17" cy="-20" r="8.5" fill="#f3e2c4"/><circle cx="17" cy="-20" r="5.2" fill="#ffcf3f"/><circle cx="17" cy="-20" r="2.8" fill="#1a1a1a"/><circle cx="18.2" cy="-21.4" r="1" fill="#fff"/><path d="M-12 4 Q-4 8 4 4 M-10 10 Q-2 14 6 10" stroke="#7f5a38" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)},
 {id:"n_aurora",name:"Aurora Duck",world:"snow",area:"peak",x:298,y:172,s:.45,hint:"Shimmers on the mountain at night",glow:[0,-6,"#7dffcf",34],
  art:()=>`<defs><linearGradient id="nAur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7dffcf"/><stop offset=".5" stop-color="#6fc7ff"/><stop offset="1" stop-color="#b28cff"/></linearGradient></defs>`+toyDuck({body:"#8ff0d2",wing:"#b9a3ff",beak:"#ff8a3d"},"",`<path d="M-24 -30 Q-10 -42 4 -34 Q18 -46 34 -36" fill="none" stroke="url(#nAur)" stroke-width="4" stroke-linecap="round" opacity=".9"/>${spark(-26,-12,.55,"#e6fffa")}${spark(36,-36,.45,"#e6fffa")}`)},
 {id:"n_lantern",name:"Lantern Duck",world:"sea",area:"reef",x:78,y:150,s:.5,hint:"Its little light glows in the dark water",glow:[40,-52,"#bff6ff",22],
  art:()=>toyDuck({body:"#3f5fae",wing:"#2c447f",beak:"#ff8a3d"},"",`<path d="M14 -31 Q22 -54 40 -52" fill="none" stroke="#2c447f" stroke-width="2.6" stroke-linecap="round"/><circle cx="40" cy="-52" r="6" fill="${G("#bff6ff")}" stroke="#173A5E" stroke-opacity=".2"/><circle cx="-14" cy="12" r="2" fill="#9fe7ff"/><circle cx="-4" cy="16" r="1.6" fill="#9fe7ff"/><circle cx="6" cy="12" r="1.8" fill="#9fe7ff"/>`)},
 {id:"n_stargazer",name:"Stargazer Duck",world:"weather",area:"station",x:238,y:128,s:.45,hint:"Watching the stars from up high",glow:[52,-46,"#fff7c2",16],
  art:()=>toyDuck({body:"#3b4a8c",wing:"#2a3566",beak:"#ff8a3d"},"",`<path d="M-4 -30 Q10 -54 30 -32 Z" fill="${G("#6a5acd")}"/><circle cx="6" cy="-38" r="1.8" fill="#ffe066"/><circle cx="16" cy="-42" r="1.4" fill="#ffe066"/><circle cx="22" cy="-35" r="1.5" fill="#ffe066"/><circle cx="30" cy="-32" r="3.4" fill="#ffe066"/><g transform="translate(32 -18) rotate(-38)"><rect x="0" y="-4" width="26" height="8" rx="2" fill="${G("#c9cfe0")}"/><rect x="22" y="-6" width="8" height="12" rx="2" fill="${G("#8a93b0")}"/></g>${spark(56,-48,.5,"#fff7c2")}`)}
];
NIGHT_DUCKS.forEach(d=>{ d.tier="Night"; d.night=true; d.special=true; });
const nightDucksOf=wid=>NIGHT_DUCKS.filter(d=>d.world===wid);
/* Drawn inside the scene, under the night tint, so they hide like any other duck. Only their little light shows bright. */
function nightDucksIn(wid,aid){ if(!nightOn()) return ""; return nightDucksOf(wid).filter(d=>d.area===aid).map(d=>place(d.id,d.x,d.y,d.s,{noShadow:true,flip:d.flip})).join(""); }

/* ---------- Drawing the night ---------- */
function nightRnd(seed){ let s=0; for(const ch of seed) s=(s*31+ch.charCodeAt(0))%233280; return ()=>((s=(s*9301+49297)%233280)/233280); }
const NIGHT_DEFS=`<defs><radialGradient id="ng-moon" cx="40%" cy="36%" r="70%"><stop offset="0" stop-color="#fffdf0"/><stop offset=".7" stop-color="#f3ecc8"/><stop offset="1" stop-color="#d9d0a6"/></radialGradient>
<radialGradient id="ng-halo"><stop offset="0" stop-color="#fff8d6" stop-opacity=".5"/><stop offset=".55" stop-color="#fff8d6" stop-opacity=".14"/><stop offset="1" stop-color="#fff8d6" stop-opacity="0"/></radialGradient>
${["fff27a","ffe066","7dffcf","bff6ff","fff7c2","d6ff8a","9fe7ff"].map(c=>`<radialGradient id="ng-${c}"><stop offset="0" stop-color="#${c}" stop-opacity=".95"/><stop offset=".35" stop-color="#${c}" stop-opacity=".45"/><stop offset="1" stop-color="#${c}" stop-opacity="0"/></radialGradient>`).join("")}
<linearGradient id="ng-aur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7dffcf" stop-opacity="0"/><stop offset=".3" stop-color="#7dffcf" stop-opacity=".55"/><stop offset=".65" stop-color="#8fb8ff" stop-opacity=".45"/><stop offset="1" stop-color="#c49bff" stop-opacity="0"/></linearGradient></defs>`;
const nStar=(x,y,r,tw,d)=>`<g transform="translate(${x} ${y})"${tw?` class="ntw" style="animation-delay:-${d}s"`:""}><circle r="${r}" fill="#fffbe6"/>${r>1.6?`<path d="M0 -${r*3} V${r*3} M-${r*3} 0 H${r*3}" stroke="#fffbe6" stroke-width=".7" opacity=".7"/>`:""}</g>`;
function nightMoon(x,y){ return `<circle cx="${x}" cy="${y}" r="58" fill="url(#ng-halo)"/><circle cx="${x}" cy="${y}" r="22" fill="url(#ng-moon)"/><circle cx="${x-7}" cy="${y-4}" r="4.5" fill="#d9d0a6" opacity=".55"/><circle cx="${x+6}" cy="${y+7}" r="3.2" fill="#d9d0a6" opacity=".5"/><circle cx="${x+8}" cy="${y-8}" r="2.2" fill="#d9d0a6" opacity=".45"/>`; }
function nightSkyArt(wid,aid,scene){
  const k=wid+"."+aid, sky=NIGHT_SKY[k], L=NIGHT_LOOK[wid]||{}, mode=nightMode(wid,aid), rnd=nightRnd(k);
  let out="";
  if(mode==="out"&&sky){
    const stars=[];
    sky.s.forEach(([x,y],i)=>stars.push([x,y,i%5===0?1.9:1.1+rnd()*.5]));
    if(sky.t) for(let i=0;i<70;i++) stars.push([-500+rnd()*1400,-900+rnd()*894,.9+rnd()*1.1]);
    const side=(lo,hi,deep)=>{ const d=Math.min(deep,120)-14; if(d<12) return; for(let i=0;i<26;i++) stars.push([lo+rnd()*(hi-lo),-900+rnd()*(900+d),.9+rnd()*1]); };
    side(-700,-6,sky.L); side(406,1100,sky.R);
    out+=stars.map(([x,y,r],i)=>nStar(x.toFixed(1),y.toFixed(1),r.toFixed(2),i%4===0,(i*0.37%3).toFixed(2))).join("");
    if(L.aurora) out+=`<g class="naur"><path d="M-600 -40 Q-300 -110 0 -30 Q120 0 220 -40 Q330 -90 460 -20 Q700 40 1000 -60 V-160 Q700 -80 460 -120 Q330 -170 220 -110 Q120 -60 0 -110 Q-300 -200 -600 -120 Z" fill="url(#ng-aur)" opacity=".85"/><path d="M-600 30 Q-200 -30 80 40 Q240 70 400 10 Q700 -50 1000 20 V-30 Q700 -110 400 -40 Q240 20 80 -10 Q-200 -90 -600 -30 Z" fill="url(#ng-aur)" opacity=".5"/></g>`;
    const suns=[...scene.querySelectorAll(".nmoon")].filter(g=>!g.closest("defs")).map(g=>[+g.dataset.x,+g.dataset.y]);
    const m=NIGHT_MOON[k]||suns[0]||(sky.m&&!(L.nomoon&&L.nomoon[aid])?sky.m:null);
    if(m) out+=nightMoon(m[0],m[1]);
  }
  const ff=(L.ff||{})[aid]|0;
  for(let i=0;i<ff;i++){ const x=20+rnd()*360, y=150+rnd()*130;
    out+=`<g class="nff" style="animation-delay:-${(rnd()*5).toFixed(2)}s;animation-duration:${(4+rnd()*3).toFixed(2)}s"><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${nightGlow(0,0,9,"#d6ff8a")}<circle r="1.8" fill="#f4ffc2"/></g></g>`; }
  if(mode==="sea") for(let i=0;i<22;i++){ const x=-200+rnd()*800, y=-300+rnd()*560;
    out+=`<g class="nsp" style="animation-delay:-${(rnd()*6).toFixed(2)}s"><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${nightGlow(0,0,6,"#9fe7ff")}<circle r="1.3" fill="#e6fbff"/></g></g>`; }
  if(wid==="school"&&aid==="playground"&&BL_WAYS.block) out+=`<g class="nglow">${nightGlow(212,261,30,"#9fe7ff")}</g>`; /* the odd block glows a little in the dark (blocklands.js) */
  nightDucksOf(wid).filter(d=>d.area===aid&&!S.found.has(d.id)).forEach(d=>{ const [gx,gy,c,r]=d.glow, s=d.s*(d.flip?-1:1);
    out+=`<g class="nglow">${nightGlow((d.x+gx*s).toFixed(1),(d.y+gy*d.s).toFixed(1),(r*d.s*1.4).toFixed(1),c)}</g>`; });
  return out;
}
/* Called after a scene is drawn into its layer: lays the night tint over it and the bright night things over that.
   The tint is drawn inside the scene's own picture, not as a separate sheet on top of it. As a separate sheet, Safari on
   iPhone showed a new place in full daylight for a frame or two while it slid in, before the dark sheet caught up: a bright flash. */
const NIGHT_TINT={out:[[0,"#202b68"],[.4,"#3f4c98"],[1,"#7680c2"]],in:[[0,"#a49ed0"],[1,"#bcb5dc"]],sea:[[0,"#17246a"],[1,"#2a3d8c"]]};
function nightLayer(el,aid){
  el.querySelectorAll(".nightfx,.nightbg,.nightsky").forEach(n=>n.remove());
  const on=nightOn(), wid=S.world, mode=on?nightMode(wid,aid):"day";
  el.classList.toggle("night",on); el.dataset.night=mode;
  if(!on||mode==="none") return;
  const scene=el.querySelector("svg"); if(!scene) return;
  const bg=(W[wid].areas[aid]||{}).bg, gid=`nt-${wid}-${aid}`;
  /* the colors behind the picture go inside it too, so the tint darkens them the same as before */
  if(bg) scene.insertAdjacentHTML("afterbegin",`<g class="nightbg" pointer-events="none" aria-hidden="true"><rect fill="${bg[0]}"/><rect fill="${bg[1]}"/></g>`);
  scene.insertAdjacentHTML("beforeend",`<g class="nightfx" pointer-events="none" aria-hidden="true"><defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0" y2="300">${NIGHT_TINT[mode].map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect fill="url(#${gid})"/></g>`);
  const art=nightSkyArt(wid,aid,scene);
  if(art) el.insertAdjacentHTML("beforeend",`<svg class="nightsky" aria-hidden="true" preserveAspectRatio="none">${NIGHT_DEFS}${art}</svg>`);
  nightPaint(el);
}
/* Keep the night things lined up with the scene whenever the scene is sized. */
function nightPaint(el){ const a=el&&el.querySelector("svg"); if(!a) return;
  const v=(a.getAttribute("viewBox")||"0 0 400 300").split(/\s+/).map(Number), box=(r,x,y,w,h)=>{ r.setAttribute("x",x); r.setAttribute("y",y); r.setAttribute("width",w); r.setAttribute("height",h); };
  const fx=a.querySelector(".nightfx");
  if(fx){ box(fx.querySelector("rect"),v[0]-1,v[1]-1,v[2]+2,v[3]+2); const g=fx.querySelector("linearGradient"); g.setAttribute("y1",v[1]); g.setAttribute("y2",v[1]+v[3]); }
  const bg=a.querySelector(".nightbg");
  if(bg){ const r=bg.querySelectorAll("rect"); box(r[0],v[0]-1,v[1]-1,v[2]+2,v[3]/2+1); box(r[1],v[0]-1,v[1]+v[3]/2,v[2]+2,v[3]/2+1); }
  const b=el.querySelector(".nightsky"); if(!b) return;
  b.setAttribute("viewBox",v.join(" ")); b.style.width=a.style.width; b.style.height=a.style.height; }
/* A short note the first time you step into a world at night, when one of its night ducks is still out there. */
const nightToldIn=new Set();
function nightHello(w){ if(!nightOn()||nightToldIn.has(w.id)) return; nightToldIn.add(w.id);
  const left=nightDucksOf(w.id).filter(d=>!S.found.has(d.id)).length;
  if(left) setTimeout(()=>toast(`It's night time! A night duck is out somewhere in ${w.name}.`,3200),900); }
/* Night ducks get their own row in the Duck Log. */
function nightCards(w){ return nightDucksOf(w.id).map(d=>{ const got=S.found.has(d.id), note=got?"":isNight()?d.hint:"Only comes out after 7 PM";
  return `<div class="card night ${got?"":"miss"}"><svg viewBox="-46 -60 92 90" aria-hidden="true">${got?d.art():`<g opacity=".35">${toyDuck(GHOST)}</g>`}</svg><span class="tier t-Night">Night</span>${got?`<b>${d.name}</b>`:`<small>${note}</small>`}</div>`; }).join(""); }
