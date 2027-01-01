/* ---------- The block school: the 3D place inside Blocklands (Jan 1) ----------
   Quackers Academy built out of blocks: a walk-around world drawn with three.js (see blocklands.js for the game itself).
   blockWorld(T,canvas) builds the school once and gives back the few things the game needs: deal ducks, move, look, tap, draw.
   Nothing here runs until someone falls into Blocklands. T is three.js, which is loaded at that moment from our own site.
   Every block is one letter-sized number in a 48 x 16 x 48 grid, so a room is just "fill from here to there with this block". */

/* A duck is a list of boxes: [width, height, depth, color, x, y, z, tilt]. y is up, and the duck looks toward minus z.
   The same list draws the duck in 3D and, with isoBoxes, as a flat picture for the menus. */
const bdDarker=(h,f)=>"#"+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*f).toString(16).padStart(2,"0")).join("");
const blockDuck=(body="#ffd23f",wing,bill,extra=[])=>{ wing=wing||bdDarker(body,.88); return [[.5,.34,.62,body,0,.2,0],[.32,.3,.3,body,0,.5,-.2],[.2,.08,.18,bill||"#ff8a1e",0,.45,-.43],
  [.05,.07,.05,"#14324a",.165,.55,-.27],[.05,.07,.05,"#14324a",-.165,.55,-.27],[.2,.14,.14,body,0,.34,.33],[.06,.18,.32,wing,.27,.23,.02],[.06,.18,.32,wing,-.27,.23,.02],...extra]; };

/* THE BLOCK DUCK: the prize for level 10. Mitchell, this one is yours to design!
   First the body color, the wing color and the beak color. Then any extra boxes you want, one per line. */
const BLOCKDUCK=blockDuck("#ffd23f","#f0a500","#ff8a1e",[
 [.38,.07,.38,"#8a6be0",0,.68,-.2],      /* the brim of the square hat */
 [.26,.2,.26,"#8a6be0",0,.8,-.2],        /* the top of the hat */
 [.27,.06,.27,"#4fe0ff",0,.75,-.2],      /* the hat band */
 [.12,.12,.02,"#ff8fb1",.1,.42,-.352],   /* square cheeks */
 [.12,.12,.02,"#ff8fb1",-.1,.42,-.352],
 [.16,.16,.02,"#ffffff",0,.24,-.315]]);  /* a white square on the tummy */

/* A flat picture of a list of boxes, seen from the front corner. */
function isoBoxes(list,k=70){ const pr=(x,y,z)=>[((-z)-(-x))*.82*k,((-x)+(-z))*.42*k-y*k], f=p=>p.map(q=>q.map(n=>n.toFixed(1)).join(" ")).join(" L");
  return `<g stroke="${INK}" stroke-opacity=".55" stroke-width="1.3" stroke-linejoin="round" ${N}>${list.map(b=>({b,d:b[5]*1.1-b[4]-b[6]})).sort((a,c)=>a.d-c.d).map(({b})=>{
    const [w,h,d,c,x,y,z]=b, x0=x-w/2,x1=x+w/2,y0=y-h/2,y1=y+h/2,z0=z-d/2,z1=z+d/2;
    return `<path d="M${f([pr(x0,y1,z0),pr(x1,y1,z0),pr(x1,y1,z1),pr(x0,y1,z1)])} Z" fill="${c}"/><path d="M${f([pr(x0,y0,z0),pr(x1,y0,z0),pr(x1,y1,z0),pr(x0,y1,z0)])} Z" fill="${bdDarker(c,.9)}"/><path d="M${f([pr(x0,y0,z0),pr(x0,y0,z1),pr(x0,y1,z1),pr(x0,y1,z0)])} Z" fill="${bdDarker(c,.76)}"/>`; }).join("")}</g>`; }

/* Where block ducks can hide. at = the spot, face = which way it looks, h = the hint, step = it waddles this far back and forth on later levels.
   The first twelve are the real Academy ducks, hiding in the same kind of place as in the school. */
const BSPOTS=[
 {n:"Yellow Duck",room:"Front Hall",at:[21,3,19.7],face:Math.PI,h:"Waiting by the cubbies",d:blockDuck()},
 {n:"Backpack Duck",room:"Front Hall",at:[19.55,4,22.5],face:-Math.PI/2,h:"Zipped up inside a cubby",d:blockDuck("#ffe08a",0,0,[[.36,.32,.16,"#e2574c",0,.26,.36],[.36,.07,.34,"#2f6fd6",0,.685,-.2],[.22,.1,.2,"#2f6fd6",0,.76,-.2],[.2,.04,.12,"#2f6fd6",0,.66,-.42]])},
 {n:"Hall Monitor Duck",room:"Front Hall",at:[26.5,3,19.45],face:Math.PI,h:"Standing guard behind something shiny",d:blockDuck("#ffffff","#e4e8ee",0,[[.54,.07,.11,"#e2574c",0,.26,-.05,.55],[.08,.08,.03,"#ffcf3a",.12,.33,-.32]])},
 {n:"Teacher's Pet Duck",room:"Classroom",at:[9.5,3,23.5],face:-Math.PI/2,h:"Under the teacher's desk",d:blockDuck("#ffc2dc",0,0,[[.12,.1,.08,"#ff4f8b",.09,.7,-.18],[.12,.1,.08,"#ff4f8b",-.09,.7,-.18],[.06,.06,.06,"#d9336f",0,.7,-.18],[.14,.14,.14,"#e2574c",.33,.3,-.12],[.03,.06,.03,"#3fb86a",.33,.4,-.12]])},
 {n:"Science Fair Duck",room:"Classroom",at:[14.5,3,29.45],face:0,h:"Something is bubbling. Look behind it",d:blockDuck("#9fe0b0",0,0,[[.56,.26,.56,"#ffffff",0,.18,.04],[.34,.06,.05,"#2a4b6a",0,.56,-.36],[.08,.06,.02,"#a8e6ff",.08,.56,-.39],[.08,.06,.02,"#a8e6ff",-.08,.56,-.39]])},
 {n:"Bookworm Duck",room:"Library",at:[20.5,4,12.5],face:Math.PI,h:"Squeezed between the library books",d:blockDuck("#c9e6ff",0,0,[[.11,.11,.02,"#14324a",.08,.55,-.36],[.11,.11,.02,"#14324a",-.08,.55,-.36],[.06,.02,.02,"#14324a",0,.57,-.36]])},
 {n:"Shhh Duck",room:"Library",at:[27.5,3,9.4],face:Math.PI,h:"Shh! Reading in a cozy nook",d:blockDuck("#c9a6ff",0,0,[[.32,.24,.05,"#2f6fd6",0,.3,-.4],[.3,.22,.02,"#ffffff",0,.3,-.43]])},
 {n:"Lunch Line Duck",room:"Lunchroom",at:[24.5,3,38.5],face:0,h:"Serving lunch, with a hairnet on",d:blockDuck("#fff1cf",0,0,[[.37,.08,.35,"#eef0f2",0,.68,-.2],[.3,.05,.28,"#ffffff",0,.73,-.2],[.04,.3,.04,"#9aa6b2",.32,.36,-.2],[.14,.06,.14,"#9aa6b2",.32,.22,-.2]]),step:[2,0]},
 {n:"Pizza Day Duck",room:"Lunchroom",at:[21.5,4,32.5],face:-Math.PI/2,h:"Something smells cheesy in here",d:blockDuck("#ffb36b",0,"#ffd23f",[[.26,.04,.2,"#ffd36b",.34,.3,-.1],[.07,.05,.07,"#d9453b",.36,.33,-.12],[.26,.05,.05,"#c98a4a",.34,.3,.02]])},
 {n:"Swing Duck",room:"Playground",at:[36.5,4.45,18.5],face:-Math.PI/2,h:"Swinging way up high",d:blockDuck("#7fc4ff"),swing:1},
 {n:"Slide Duck",room:"Playground",at:[42.5,5,28.5],face:Math.PI/2,h:"Halfway down the twisty slide",d:blockDuck("#ffd93b","#ff9a3d","#ff5c5c")},
 {n:"Hamster Duck",room:"Classroom",at:[15.4,3,19.5],face:Math.PI/2,h:"Next to the Class Hamster",d:blockDuck("#f2c48d",0,0,[[.1,.1,.06,"#ff9ec8",.12,.7,-.16],[.1,.1,.06,"#ff9ec8",-.12,.7,-.16],[.16,.16,.03,"#ffcf3a",.31,.28,-.02]])},
 {room:"Front Hall",at:[19.5,6,20.5],face:-Math.PI/2,h:"Up on top of the cubbies",d:blockDuck("#ff8fb1")},
 {room:"Front Hall",at:[28.5,4,26.9],face:Math.PI/2,h:"Sitting on a bench",d:blockDuck("#8fe07a")},
 {room:"Front Hall",at:[22,3,27.5],face:0,h:"Strolling by the lunch door",d:blockDuck("#6fc3ff"),step:[2.6,0]},
 {room:"Library",at:[21.5,6,15.5],face:Math.PI,h:"On the very top shelf",d:blockDuck("#ff9a3d")},
 {room:"Library",at:[23.9,3,13.8],face:Math.PI,h:"Between two rows of books",d:blockDuck("#8fe07a"),step:[0,-3.4]},
 {room:"Library",at:[27.5,6,9.5],face:Math.PI,h:"On the roof of the blanket fort",d:blockDuck("#ffd23f")},
 {room:"Classroom",at:[12.5,4,23.5],face:Math.PI,h:"Sitting at a desk, ready to learn",d:blockDuck("#6fc3ff")},
 {room:"Classroom",at:[10.4,3,28.4],face:0,h:"In the corner by the alphabet",d:blockDuck("#c9a6ff"),step:[0,-3]},
 {room:"Lunchroom",at:[25.5,4,34.5],face:0,h:"Right on the lunch table",d:blockDuck("#ff8fb1")},
 {room:"Lunchroom",at:[28.3,3,30.8],face:Math.PI/2,h:"In the lunchroom corner",d:blockDuck("#8fe07a")},
 {room:"Playground",at:[41,7,27],face:Math.PI/2,h:"At the top of the slide tower",d:blockDuck("#ff9a3d")},
 {room:"Playground",at:[44.5,3,13.5],face:Math.PI,h:"In the far corner of the sand",d:blockDuck("#c9a6ff"),step:[-4,0]},
 {room:"Playground",at:[33,3,33],face:Math.PI/2,h:"Waddling in the sand",d:blockDuck("#6fc3ff"),step:[0,-4]},
 {room:"Playground",at:[43.6,3,25.8],face:Math.PI/2,h:"Guarding the Courtyard gate",d:blockDuck("#ff8fb1")},
 {room:"Pond",at:[36,2.62,41.4],face:Math.PI,h:"Out for a swim past the playground fence",d:blockDuck("#ffd23f"),step:[1.6,0]}];

const BL_SPAWN={yard:[33,3,24.5,-Math.PI/2],hall:[23.5,3,26.5,0]};
/* Where the Block Duck hops to on level 10. */
const BL_BOSS=[[41,7,27],[33.5,3,15],[23.5,3,21]];

function blockWorld(T,canvas){
const N=48,H=16,G=3,C=N/2,WS=2.85;
const B={AIR:0,GRASS:1,DIRT:2,STONE:3,SAND:4,LOG:5,LEAF:6,PLANK:7,ROOF:8,GLOW:9,WALLH:10,WALLC:11,WALLL:12,WALLU:13,TRIMB:14,TRIMG:15,TRIMR:16,TRIMO:17,
  TILE:18,WOOD:19,CHALK:20,GLASS:21,BOOKS:22,METAL:23,GOLD:24,CARPET:25,CHECK:26,BOX:27,PIZZA:28,VOLC:29,LAVA:30,BLANKET:31,SLIDE:32,ABC:33,FENCE:34};
const {AIR,GRASS,DIRT,STONE,SAND,LOG,LEAF,PLANK,ROOF,GLOW,WALLH,WALLC,WALLL,WALLU,TRIMB,TRIMG,TRIMR,TRIMO,TILE,WOOD,CHALK,GLASS,BOOKS,METAL,GOLD,CARPET,CHECK,BOX,PIZZA,VOLC,LAVA,BLANKET,SLIDE,ABC,FENCE}=B;
const world=new Uint8Array(N*H*N),wmap=new Uint8Array(N*N);
const inb=(x,y,z)=>x>=0&&x<N&&z>=0&&z<N&&y>=0&&y<H;
const get=(x,y,z)=>inb(x,y,z)?world[(y*N+z)*N+x]:0;
const set=(x,y,z,v)=>{if(inb(x,y,z))world[(y*N+z)*N+x]=v};
const fill=(x0,y0,z0,x1,y1,z1,v)=>{for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)set(x,y,z,v)};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const rnd=mulberry(1616);
function h3(x,y,z){let h=Math.imul(x|0,374761393)+Math.imul(z|0,668265263)+Math.imul(y|0,1442695041)|0;h=Math.imul(h^h>>>13,1274126177);h^=h>>>16;return(h>>>0)/4294967296}

/* ---------- school grounds ---------- */
for(let z=0;z<N;z++)for(let x=0;x<N;x++){set(x,0,z,STONE);set(x,1,z,DIRT);set(x,2,z,GRASS);
  if(x===0||z===0||x===N-1||z===N-1){set(x,3,z,LEAF);set(x,4,z,LEAF)}}
// rooms: floor at y=2, walls y=3..6 (trim along the bottom), flat roof at y=7
function room(x0,z0,x1,z1,wall,trim,floor){
  fill(x0,2,z0,x1,2,z1,floor);
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
    const edge=x===x0||x===x1||z===z0||z===z1;
    set(x,3,z,edge?trim:AIR);for(let y=4;y<=6;y++)set(x,y,z,edge?wall:AIR);set(x,7,z,ROOF)}}
const door=(x0,z0,x1,z1)=>fill(x0,3,z0,x1,5,z1,AIR);
const ROOMS=[
  {name:'Classroom',x0:8,z0:18,x1:17,z1:29},
  {name:'Library',x0:19,z0:8,x1:28,z1:17},
  {name:'Lunchroom',x0:19,z0:30,x1:28,z1:39},
  {name:'Front Hall',x0:19,z0:19,x1:28,z1:28},
  {name:'Playground',x0:30,z0:11,x1:46,z1:36}];
room(7,17,18,30,WALLC,TRIMG,PLANK);
room(18,7,29,18,WALLL,TRIMR,CARPET);
room(18,29,29,40,WALLU,TRIMO,CHECK);
room(18,18,29,29,WALLH,TRIMB,TILE);
door(23,18,24,18);door(18,23,18,24);door(23,29,24,29);door(29,23,29,24);door(29,37,29,38);
// windows on the outside walls
for(const [x0,z0,x1,z1] of [[10,17,15,17],[10,30,11,30],[20,7,22,7],[25,7,27,7],[18,10,18,15],[29,9,29,16],[18,32,18,37],[19,40,21,40],[26,40,28,40],[29,31,29,33]])fill(x0,4,z0,x1,5,z1,GLASS);

/* Front Hall: cubbies, trophy case */
fill(19,3,19,19,5,22,WOOD);for(let z=19;z<=22;z++)set(19,4,z,AIR);
fill(25,3,20,27,3,20,WOOD);fill(25,4,20,27,4,20,GLASS);
fill(28,3,26,28,3,27,WOOD);   // a bench by the playground door

/* Classroom: alphabet strip, chalkboard, desks, teacher's desk, volcano, hamster table */
for(let x=8;x<=17;x++){set(x,6,17,ABC);set(x,6,30,ABC)}for(let z=18;z<=29;z++)set(7,6,z,ABC);
fill(7,4,21,7,5,26,CHALK);
fill(9,4,22,9,4,25,WOOD);set(9,3,22,WOOD);set(9,3,25,WOOD);
for(const x of [12,15])for(const z of [20,23,26])set(x,3,z,PLANK);
fill(13,3,28,15,3,28,VOLC);set(14,4,28,VOLC);set(14,5,28,LAVA);
set(16,3,19,WOOD);

/* Library: two rows of shelves, a gap in one, a blanket fort */
for(const z of [12,15])for(const [a,b] of [[19,22],[25,28]])fill(a,3,z,b,5,z,BOOKS);
set(20,4,12,AIR);
for(let x=26;x<=28;x++)for(let z=8;z<=10;z++){const edge=x!==27||z!==9;if(edge){set(x,3,z,BLANKET);set(x,4,z,BLANKET)}set(x,5,z,BLANKET)}
set(27,3,10,AIR);set(27,4,10,AIR);

/* Lunchroom: serving counter, long table, giant pizza box */
fill(20,3,37,27,3,37,METAL);
fill(21,3,34,26,3,34,WOOD);
fill(20,3,31,21,3,32,PIZZA);fill(20,3,30,21,5,30,BOX);

/* Playground: sand, fence, swing set, slide tower, locked Courtyard gate */
fill(31,2,12,45,2,35,SAND);
for(let x=30;x<=46;x++){set(x,3,11,FENCE);set(x,3,36,FENCE)}
for(let z=11;z<=36;z++){set(46,3,z,FENCE);if(z<18||z>29)set(30,3,z,FENCE)}
for(const [x,z] of [[30,11],[46,11],[30,36],[46,36]])set(x,4,z,FENCE);
set(37,3,36,AIR);set(38,3,36,AIR);
fill(36,3,17,36,7,17,METAL);fill(36,3,21,36,7,21,METAL);fill(36,8,17,36,8,21,METAL);
fill(40,3,26,41,5,27,METAL);fill(40,6,26,41,6,27,PLANK);
set(40,3,23,PLANK);fill(40,3,24,40,4,24,PLANK);fill(40,3,25,40,5,25,PLANK);
fill(42,3,27,42,4,27,METAL);set(42,5,27,SLIDE);
set(42,3,28,METAL);set(42,4,28,SLIDE);
set(41,3,28,SLIDE);
fill(46,3,22,46,5,25,METAL);fill(46,6,21,46,6,26,METAL);fill(46,3,21,46,5,21,TRIMB);fill(46,3,26,46,5,26,TRIMB);

/* School pond: one block deep, so you can always step out */
fill(33,2,39,38,2,43,AIR);fill(33,1,39,38,1,43,SAND);
for(let z=39;z<=43;z++)for(let x=33;x<=38;x++)wmap[z*N+x]=1;

/* trees around the grounds */
function tree(x,z){
  const b=G,th=4;for(let y=b;y<b+th;y++)set(x,y,z,LOG);
  const t=b+th-1;
  for(let dy=-1;dy<=1;dy++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){
    if(Math.abs(a)===2&&Math.abs(c)===2)continue;
    if(dy===1&&(Math.abs(a)===2||Math.abs(c)===2))continue;
    if(!get(x+a,t+dy,z+c))set(x+a,t+dy,z+c,LEAF)}
  for(const [a,c] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])set(x+a,t+2,z+c,LEAF)}
for(const [x,z] of [[5,7],[12,10],[4,34],[11,40],[39,5],[26,44],[43,42],[4,24]])tree(x,z);

const topY=(x,z)=>{for(let y=H-1;y>=0;y--)if(get(x,y,z))return y+1;return 0};

/* ---------- mesh ---------- */
const P=h=>new T.Color(h);
const COL={[GRASS]:P('#78c94f'),[DIRT]:P('#a2724a'),[STONE]:P('#9ba4ae'),[SAND]:P('#f0d68c'),[LOG]:P('#7b5331'),[LEAF]:P('#3f9e4d'),[PLANK]:P('#dcaa63'),
  [ROOF]:P('#e2574c'),[GLOW]:P('#a8fff0'),[WALLH]:P('#fff6e0'),[WALLC]:P('#eefaf2'),[WALLL]:P('#eef1ff'),[WALLU]:P('#fff1cf'),[TRIMB]:P('#2f6fd6'),[TRIMG]:P('#3fb86a'),
  [TRIMR]:P('#c46a58'),[TRIMO]:P('#ff9a3d'),[TILE]:P('#d9c7a8'),[WOOD]:P('#8a5a33'),[CHALK]:P('#2f4f3e'),[GLASS]:P('#bfe8ff'),[METAL]:P('#b8c2cc'),[GOLD]:P('#ffcf3a'),
  [CARPET]:P('#c46a58'),[BOX]:P('#d7a96b'),[VOLC]:P('#9a6a42'),[LAVA]:P('#ff7a3a'),[SLIDE]:P('#ff9a3d'),[FENCE]:P('#c99d63')};
const LOGTOP=P('#c99d63'),CEIL=P('#f6ecd6'),CHEESE=P('#ffd36b'),PEP=P('#d9453b'),CHK=[P('#ffffff'),P('#7fc4ff')],BLK=[P('#b48cff'),P('#ff9ec8')];
const BRIGHT=['#e2574c','#2f6fd6','#3fb86a','#ffd23f','#b48cff','#ff9a3d','#7fc4ff','#ff6fa3'].map(P);
const NOAO=new Set([GLOW,LAVA,GLASS]);
function colorOf(b,x,y,z,f){
  if(b===GRASS)return f.n[1]===1?COL[GRASS]:COL[DIRT];
  if(b===LOG&&f.n[1]!==0)return LOGTOP;
  if(b===ROOF&&f.n[1]!==1)return CEIL;
  if(b===CHECK)return CHK[(x+z)&1];
  if(b===BLANKET)return BLK[y&1];
  if(b===BOOKS)return f.n[1]!==0?COL[WOOD]:BRIGHT[Math.floor(h3(x,y,z+f.n[0]*7)*BRIGHT.length)];
  if(b===ABC)return BRIGHT[(x+z)%BRIGHT.length];
  if(b===PIZZA)return f.n[1]===1?(h3(x,y,z)>.5?CHEESE:PEP):COL[BOX];
  return COL[b]}
const FACES=[
 {n:[1,0,0],v:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],s:.84},
 {n:[-1,0,0],v:[[0,0,1],[0,1,1],[0,1,0],[0,0,0]],s:.76},
 {n:[0,1,0],v:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],s:1},
 {n:[0,-1,0],v:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],s:.62},
 {n:[0,0,1],v:[[1,0,1],[1,1,1],[0,1,1],[0,0,1]],s:.92},
 {n:[0,0,-1],v:[[0,0,0],[0,1,0],[1,1,0],[1,0,0]],s:.7}];
const AO=[.55,.72,.86,1];
const solidM=(x,y,z)=>y<0||get(x,y,z)!==AIR;
const pos=[],col=[],ind=[];
for(let y=0;y<H;y++)for(let z=0;z<N;z++)for(let x=0;x<N;x++){
  const blk=get(x,y,z);if(!blk)continue;
  const j=.94+h3(x,y,z)*.1;
  for(const f of FACES){
    const nx=x+f.n[0],ny=y+f.n[1],nz=z+f.n[2];
    if(solidM(nx,ny,nz))continue;
    const base=pos.length/3,aos=[],ax=f.n[0]?0:f.n[1]?1:2,kc=colorOf(blk,x,y,z,f);
    for(const c of f.v){
      let ao=3;
      if(!NOAO.has(blk)){
        const t=[[0,0,0],[0,0,0]];let ti=0;
        for(let a=0;a<3;a++){if(a===ax)continue;t[ti][a]=c[a]?1:-1;ti++}
        const s1=solidM(nx+t[0][0],ny+t[0][1],nz+t[0][2])?1:0,s2=solidM(nx+t[1][0],ny+t[1][1],nz+t[1][2])?1:0;
        const cc=solidM(nx+t[0][0]+t[1][0],ny+t[0][1]+t[1][1],nz+t[0][2]+t[1][2])?1:0;
        ao=s1&&s2?0:3-s1-s2-cc}
      aos.push(ao);
      pos.push(x+c[0],y+c[1],z+c[2]);
      let k=kc;
      if(blk===GRASS&&f.n[1]===0&&c[1])k=COL[DIRT].clone().lerp(COL[GRASS],.65);
      const sh=(blk===GLOW||blk===LAVA?1:(blk===GLASS?.85+f.s*.15:f.s*AO[ao]))*j;
      col.push(k.r*sh,k.g*sh,k.b*sh)}
    if(aos[0]+aos[2]>=aos[1]+aos[3])ind.push(base,base+1,base+2,base,base+2,base+3);
    else ind.push(base+1,base+2,base+3,base+1,base+3,base)}}
const geo=new T.BufferGeometry();
geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
geo.setAttribute('color',new T.Float32BufferAttribute(col,3));
geo.setIndex(new T.BufferAttribute(new Uint32Array(ind),1));

/* ---------- scene ---------- */
const renderer=new T.WebGLRenderer({canvas,antialias:devicePixelRatio<2,powerPreference:'high-performance'});
const scene=new T.Scene();
/* Three skies: daytime, late afternoon (levels 7 to 9) and sunset (level 10). [top, middle, bottom, fog, tint on the blocks] */
const SKIES=[['#4fa8f0','#9fd6ff','#d6f1ff','#cdeeff','#ffffff'],['#5f9fe0','#ffd9a8','#fff0cf','#ffe6c4','#fff0d8'],['#3b2f78','#c9679a','#ffb27a','#e39a9a','#e2c4dc']];
const sky=document.createElement('canvas');sky.width=2;sky.height=256;const skyTex=new T.CanvasTexture(sky);scene.background=skyTex;
const FOG=new T.Color('#cdeeff'),WFOG=new T.Color('#2f86b8');
scene.fog=new T.Fog(FOG.getHex(),34,90);
const camera=new T.PerspectiveCamera(70,1,.08,400);camera.rotation.order='YXZ';
const landM=new T.MeshBasicMaterial({vertexColors:true});scene.add(new T.Mesh(geo,landM));
const fieldM=new T.MeshBasicMaterial({color:'#6fbf4a'}), hemi=new T.HemisphereLight(0xffffff,0xcdbba0,.92);scene.add(hemi);
function setSky(i){const s=SKIES[i]||SKIES[0],g=sky.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,s[0]);gr.addColorStop(.55,s[1]);gr.addColorStop(1,s[2]);g.fillStyle=gr;g.fillRect(0,0,2,256);skyTex.needsUpdate=true;
  FOG.set(s[3]);landM.color.set(s[4]);fieldM.color.set('#6fbf4a').multiply(landM.color)}
setSky(0);
const sunL=new T.DirectionalLight(0xffffff,.34);sunL.position.set(.5,1,.3);scene.add(sunL);
// green fields beyond the hedge
{const fm=fieldM;
 for(const [x0,z0,x1,z1] of [[-330,-330,N+330,0],[-330,N,N+330,N+330],[-330,0,0,N],[N,0,N+330,N]]){const f=new T.Mesh(new T.PlaneGeometry(x1-x0,z1-z0),fm);f.rotation.x=-Math.PI/2;f.position.set((x0+x1)/2,G-.02,(z0+z1)/2);scene.add(f)}}
const water=new T.Mesh(new T.PlaneGeometry(6,5),new T.MeshBasicMaterial({color:'#3aa6d8',transparent:true,opacity:.75,depthWrite:false,side:T.DoubleSide}));
water.rotation.x=-Math.PI/2;water.position.set(36,WS,41.5);scene.add(water);
const sun=new T.Mesh(new T.PlaneGeometry(9,9),new T.MeshBasicMaterial({color:'#fff4b8',fog:false}));
const halo=new T.Mesh(new T.PlaneGeometry(15,15),new T.MeshBasicMaterial({color:'#fffbe0',transparent:true,opacity:.35,fog:false,depthWrite:false}));
scene.add(halo,sun);
const sunDir=new T.Vector3(.35,.45,-.82).normalize();
const cloudM=new T.MeshBasicMaterial({color:'#ffffff'}),clouds=[];
for(let i=0;i<11;i++){const g=new T.Group();const n=3+Math.floor(rnd()*3);
  for(let k=0;k<n;k++){const m=new T.Mesh(new T.BoxGeometry(3+rnd()*5,1.2,2+rnd()*4),cloudM);m.position.set(k*2.6-n,rnd()*.4,rnd()*3-1.5);g.add(m)}
  g.position.set(-40+rnd()*130,22+rnd()*5,-40+rnd()*130);clouds.push(g);scene.add(g)}
const lam=c=>new T.MeshLambertMaterial({color:c});
/* One mesh out of many colored boxes, so a duck (or all the cubby things) costs one draw. */
const boxM=new T.MeshLambertMaterial({vertexColors:true});
function boxMesh(list){const ps=[],ns=[],cs=[],ix=[],c=new T.Color();
  for(const [w,h,d,color,x,y,z,tilt] of list){const g=new T.BoxGeometry(w,h,d);if(tilt)g.rotateZ(tilt);g.translate(x,y,z);const b=ps.length/3;
    ps.push(...g.attributes.position.array);ns.push(...g.attributes.normal.array);for(const i of g.index.array)ix.push(i+b);c.set(color);for(let i=0;i<24;i++)cs.push(c.r,c.g,c.b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.setIndex(ix);return new T.Mesh(g,boxM)}
const props=[];   // everything that never moves
const bx=(w,h,d,mat,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),typeof mat==='string'?lam(mat):mat);m.position.set(x,y,z);return m};
const pb=(...b)=>{props.push(b)};
// flowers on the lawn
{const spots=[];for(let i=0;i<900&&spots.length<70;i++){const x=1+Math.floor(rnd()*(N-2)),z=1+Math.floor(rnd()*(N-2)),y=topY(x,z);if(y===G&&get(x,y-1,z)===GRASS)spots.push([x,y,z])}
 const stem=new T.InstancedMesh(new T.BoxGeometry(.07,.32,.07),lam('#2f8a3e'),spots.length);
 const bloom=new T.InstancedMesh(new T.BoxGeometry(.22,.18,.22),lam('#ffffff'),spots.length);
 const FL=['#ff6fa3','#ffffff','#ffd23f','#b48cff','#ff8a1e'].map(P),m=new T.Matrix4();
 spots.forEach(([x,y,z],i)=>{const ox=x+.25+rnd()*.5,oz=z+.25+rnd()*.5;m.makeTranslation(ox,y+.16,oz);stem.setMatrixAt(i,m);m.makeTranslation(ox,y+.36,oz);bloom.setMatrixAt(i,m);bloom.setColorAt(i,FL[Math.floor(rnd()*FL.length)])});
 scene.add(stem,bloom)}
// lily pads
for(const [x,z] of [[34.2,40.1],[37.4,42.6],[35.6,43.2]]){const l=bx(.7,.04,.6,'#4caf50',x,WS+.03,z);l.rotation.y=rnd()*3;scene.add(l)}

/* signs drawn on a canvas */
function sign(lines,w,h,bg,fg,opt={}){
  const cv=document.createElement('canvas'),S=128;cv.width=Math.round(w*S);cv.height=Math.round(h*S);
  const g=cv.getContext('2d'),tex=new T.CanvasTexture(cv);
  const draw=()=>{g.fillStyle=bg;g.fillRect(0,0,cv.width,cv.height);
    if(opt.border){g.strokeStyle=opt.border;g.lineWidth=10;g.strokeRect(5,5,cv.width-10,cv.height-10)}
    g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
    lines.forEach((s,i)=>{g.font=(opt.weight||900)+' '+(opt.size||Math.round(cv.height/(lines.length+.6)*.8))+'px Grandstander, ui-rounded, sans-serif';g.fillText(s,cv.width/2,cv.height*(i+1)/(lines.length+1))});
    tex.needsUpdate=true};
  draw();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(draw);
  return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))}
function put(m,x,y,z,ry){m.position.set(x,y,z);m.rotation.y=ry||0;scene.add(m);return m}
put(sign(['QUACKERS ACADEMY'],6.4,.8,'#2f6fd6','#ffffff'),24,6.5,19.02);
put(sign(['2 + 2 = QUACK'],5,1.5,'#2f4f3e','#f4f8ef',{weight:800}),8.02,4.9,23.5,Math.PI/2);
put(sign(['SCIENCE FAIR'],3,.6,'#ffffff','#3fb86a',{border:'#3fb86a'}),14.5,4.6,29.98,Math.PI);
put(sign(['LIBRARY'],2.6,.55,'#c46a58','#ffffff'),24,6.5,17.98,Math.PI);
put(sign(['Shh!'],.9,.5,'#ffffff','#7b4fd6',{border:'#b48cff'}),26.5,4.4,11.02);
put(sign(['LUNCH'],2.4,.55,'#ff9a3d','#ffffff'),24,6.5,28.98,Math.PI);
put(sign(['TODAY: PIZZA!'],3.6,.6,'#ffffff','#e2574c',{border:'#ff9a3d'}),24,5.3,39.98,Math.PI);
put(sign(['CLASSROOM'],3,.55,'#3fb86a','#ffffff'),19.02,6.5,24,Math.PI/2);
put(sign(['PLAYGROUND'],3.2,.55,'#ffd23f','#14324a'),28.98,6.5,24,-Math.PI/2);
put(sign(['COURTYARD'],3,1.1,'#14324a','#ffd23f'),45.97,7.3,24,-Math.PI/2);
// clock in the hall
{const cv=sign([''],1,1,'#ffffff','#14324a');put(cv,21,5.4,28.98,Math.PI);
 const hand1=bx(.05,.32,.02,'#14324a',21,5.52,28.96),hand2=bx(.04,.22,.02,'#e2574c',21,5.4,28.96);hand2.rotation.z=-1.2;hand2.position.set(21-.09,5.43,28.96);scene.add(hand1,hand2)}
// cubby backpacks and trophies
['#e2574c','#3fb86a','#7b5cff'].forEach((c,i)=>{pb(.34,.42,.5,c,19.5,4.21,19.5+i)});
for(const [x,c] of [[25.5,'#ffcf3a'],[26.5,'#d9dee4'],[27.5,'#ffcf3a']]){pb(.18,.26,.18,c,x,5.13,20.5);pb(.36,.14,.12,c,x,5.36,20.5);pb(.26,.06,.26,'#8a5a33',x,5.03,20.5)}
// apple on the teacher's desk, trays on the counter, pizza slices
pb(.22,.22,.22,'#e2574c',9.5,5.11,24.6);pb(.04,.1,.04,'#5b3a1f',9.5,5.27,24.6);
for(let x=20.6;x<28;x+=1.6){pb(.8,.05,.5,'#7fc4ff',x,4.03,37.5);pb(.24,.1,.2,'#ffd36b',x-.15,4.1,37.45);pb(.18,.1,.16,'#7ac943',x+.18,4.1,37.55)}
// volcano bubbles
const bubbles=[];for(let i=0;i<6;i++){const b=bx(.14,.14,.14,'#ff9a52',14.5,6,28.5);b.ph=i/6;bubbles.push(b);scene.add(b)}
// gate lock
pb(.16,.36,.4,'#ffcf3a',45.9,4.4,24);pb(.16,.36,.4,'#ffcf3a',47.1,4.4,24);
// swings
const swings=[];
for(const [z,ph] of [[18.5,0],[20.5,1.9]]){const g=new T.Group();g.position.set(36.5,8,z);
  g.add(boxMesh([[.04,3.6,.04,'#5c6670',0,-1.8,-.22],[.04,3.6,.04,'#5c6670',0,-1.8,.22],[.7,.08,.5,'#e2574c',0,-3.6,0]]));scene.add(g);swings.push({g,ph,z})}
const SWL=3.6,swingAng=(s,t)=>.62*Math.sin(t*1.5+s.ph);
// slide rails
pb(.06,.2,1,'#ffd23f',42.06,6.1,27.5);pb(.06,.2,1,'#ffd23f',42.94,6.1,27.5);pb(.06,.2,1,'#ffd23f',42.94,5.1,28.5);pb(1,.2,.06,'#ffd23f',42.5,5.1,28.94);pb(1,.2,.06,'#ffd23f',41.5,4.1,28.94);

scene.add(boxMesh(props));

/* ---------- Class Hamster ---------- */
const hamster=boxMesh([[.46,.32,.56,'#e3a15c',0,.17,0],[.34,.2,.3,'#fff1dc',0,.13,-.16],[.34,.3,.3,'#e3a15c',0,.36,-.24],[.1,.1,.06,'#ff9ec8',.12,.54,-.24],[.1,.1,.06,'#ff9ec8',-.12,.54,-.24],
  [.05,.06,.04,'#14324a',.08,.41,-.4],[.05,.06,.04,'#14324a',-.08,.41,-.4],[.06,.05,.04,'#ff9ec8',0,.33,-.4]]);
hamster.position.set(16.45,4,19.6);scene.add(hamster);
const wheel=new T.Mesh(new T.TorusGeometry(.3,.035,6,16),lam('#9aa6b2'));wheel.position.set(16.8,4.33,19.25);wheel.rotation.y=Math.PI/2;scene.add(wheel);

/* ---------- ducks ---------- */
const meshes=new Map(), ducks=[];
const meshOf=(key,list)=>{let m=meshes.get(key);if(!m){m=boxMesh(list);meshes.set(key,m);scene.add(m)}return m};
function clearDucks(){meshes.forEach(m=>{m.visible=false});ducks.length=0}
/* Put a duck in a spot. o: {walk: waddle back and forth, boss: the big Block Duck}. */
function addDuck(spot,o={}){const i=BSPOTS.indexOf(spot),m=o.boss?meshOf('boss',BLOCKDUCK):meshOf(i,spot.d);
  const d=Object.assign({m,spot,at:spot.at.slice(),base:spot.at.slice(),face:spot.face||0,size:1.15,ph:(i+2)*1.7%6,fly:null,got:false,pop:0,step:o.walk?spot.step:null},o);
  m.visible=true;m.rotation.set(0,d.face,0);m.position.set(...d.at);m.scale.setScalar(.01);ducks.push(d);return d}
/* A hopper pops over to another free spot. */
function moveDuck(d,spot){puff(d.at);d.spot=spot;d.at=spot.at.slice();d.base=spot.at.slice();d.face=spot.face||0;d.pop=0;d.step=null;d.m.rotation.set(0,d.face,0);puff(d.at)}

/* little cubes that burst out of a caught duck */
const bits=[];for(let i=0;i<30;i++){const b=bx(.13,.13,.13,['#ffd23f','#ff6fa3','#4fe0ff','#ffffff','#8fe07a'][i%5],0,-9,0);b.visible=false;b.life=0;bits.push(b);scene.add(b)}
let bitN=0;
function puff(at,n=8){for(let i=0;i<n;i++){const b=bits[bitN++%bits.length],a=i/n*6.28;b.position.set(at[0],at[1]+.5,at[2]);b.v=[Math.cos(a)*2.4,3+(i%3),Math.sin(a)*2.4];b.life=.7;b.visible=true}}

/* ---------- player ---------- */
const p={x:33,y:G,z:24.5};let vy=0,yaw=0,pitch=-.04,ground=false,walkT=0,shownY=0;
const R=.3,PH=1.7,EYE=1.55;
const solidP=(x,y,z)=>{if(x<0||z<0||x>=N||z>=N||y<0)return true;if(y>=H)return false;return world[(y*N+z)*N+x]!==AIR};
function hits(x,y,z){for(let a=Math.floor(x-R);a<=Math.floor(x+R);a++)for(let b=Math.floor(y);b<=Math.floor(y+PH-.001);b++)for(let c=Math.floor(z-R);c<=Math.floor(z+R);c++)if(solidP(a,b,c))return true;return false}
function moveH(ax,d){if(!d)return false;p[ax]+=d;if(!hits(p.x,p.y,p.z))return false;
  p[ax]=d>0?Math.floor(p[ax]+R)-R-.001:Math.floor(p[ax]-R)+1+R+.001;return true}
function moveY(d){p.y+=d;if(!hits(p.x,p.y,p.z))return false;
  p.y=d<0?Math.floor(p.y)+1:Math.floor(p.y+PH)-PH-.001;return true}
const wetAt=(x,z)=>{const a=Math.floor(x),c=Math.floor(z);return a>=0&&c>=0&&a<N&&c<N&&wmap[c*N+a]===1};
const clampP=v=>Math.max(-1.3,Math.min(1.3,v));

const look=(dx,dy)=>{yaw-=dx;pitch=clampP(pitch-dy)};
const roomAt=(x,z)=>{for(const r of ROOMS)if(x>=r.x0&&x<r.x1+1&&z>=r.z0&&z<r.z1+1)return r.name;return z>36&&x>30?'Pond':'Outside'};
function place(at){p.x=at[0];p.y=at[1];p.z=at[2];yaw=at[3]||0;pitch=-.04;vy=0;walkT=0;ground=false}

/* ---------- tapping ---------- */
/* Can you see this point, or is a block in the way? Walks through the grid one block at a time. */
function clear(tx,ty,tz){const ox=camera.position.x,oy=camera.position.y,oz=camera.position.z,dx=tx-ox,dy=ty-oy,dz=tz-oz;
  let x=Math.floor(ox),y=Math.floor(oy),z=Math.floor(oz);const ex=Math.floor(tx),ey=Math.floor(ty),ez=Math.floor(tz);
  const sx=Math.sign(dx),sy=Math.sign(dy),sz=Math.sign(dz),q=(o,d,s)=>d?((s>0?Math.floor(o)+1-o:o-Math.floor(o))/Math.abs(d)):Infinity;
  let a=q(ox,dx,sx),b=q(oy,dy,sy),c=q(oz,dz,sz);const ia=dx?1/Math.abs(dx):Infinity,ib=dy?1/Math.abs(dy):Infinity,ic=dz?1/Math.abs(dz):Infinity;
  for(let i=0;i<160;i++){if(get(x,y,z))return false;if(x===ex&&y===ey&&z===ez)return true;
    if(a<=b&&a<=c){if(a>1)return true;x+=sx;a+=ia}else if(b<=c){if(b>1)return true;y+=sy;b+=ib}else{if(c>1)return true;z+=sz;c+=ic}}
  return false}
const v3=new T.Vector3();
/* Where a spot in the world shows on the canvas, in CSS pixels, and how big one block looks there. Null if it's behind you. */
function onScreen(x,y,z){v3.set(x,y,z).applyMatrix4(camera.matrixWorldInverse);const far=-v3.z;if(far<.1)return null;
  v3.applyMatrix4(camera.projectionMatrix);return{x:(v3.x+1)/2*vw,y:(1-v3.y)/2*vh,k:vh/2/Math.tan(camera.fov*Math.PI/360)/far,far}}
const seen=(d,s)=>[.3,.6,.12].some(h=>clear(d.at[0],d.at[1]+h*s,d.at[2]));
/* The duck under a finger: the closest one to the tap that isn't behind a wall. Far ducks still count as a fingertip wide. */
function duckAt(px,py){let best=null,bd=1e9;
  for(const d of ducks){if(d.got||d.fly!=null)continue;const s=onScreen(d.at[0],d.at[1]+.36*d.size,d.at[2]);if(!s)continue;
    const dd=Math.hypot(s.x-px,s.y-py),reach=Math.max(26,s.k*.55*d.size);if(dd<=reach&&dd<bd&&seen(d,d.size)){bd=dd;best=d}}
  return best}
const hamsterAt=(px,py)=>{const s=onScreen(16.45,4.3,19.6);return!!s&&Math.hypot(s.x-px,s.y-py)<Math.max(24,s.k*.5)&&clear(16.45,4.3,19.6)};
function caught(d){d.got=true;d.fly=0;puff(d.at)}

/* ---------- each frame ---------- */
let vw=390,vh=844,ratio=Math.min(devicePixelRatio||1,1.6),slow=0,fast=0;
function size(w,h){vw=Math.max(1,w);vh=Math.max(1,h);renderer.setPixelRatio(ratio);renderer.setSize(vw,vh,false);camera.aspect=vw/vh;
  const hf=78*Math.PI/180;camera.fov=Math.max(62,Math.min(100,2*Math.atan(Math.tan(hf/2)/camera.aspect)*180/Math.PI));camera.updateProjectionMatrix()}
/* If a phone can't keep up, draw a little less sharply instead of running slowly. */
function watchSpeed(ms){if(ms>200)return;if(ms>24)slow+=ms;else slow=Math.max(0,slow-ms*1.5);if(slow>900&&ratio>.7){ratio=Math.max(.7,ratio*.78);slow=0;size(vw,vh)}}
/* Move the player. k = which buttons are held. Gives back any duck you walked right into. */
function step(dt,k){
  yaw+=((k.left?1:0)-(k.right?1:0))*2.3*dt;pitch=clampP(pitch+((k.lu?1:0)-(k.ld?1:0))*1.4*dt);
    const fwd=(k.up?1:0)-(k.down?1:0),str=(k.sr?1:0)-(k.sl?1:0);
    const wet=wetAt(p.x,p.z)&&p.y<WS-.3,sp=wet?2.8:4.4;
    let mx=-Math.sin(yaw)*fwd+Math.cos(yaw)*str,mz=-Math.cos(yaw)*fwd-Math.sin(yaw)*str;
    const len=Math.hypot(mx,mz);if(len>1){mx/=len;mz/=len}
    mx*=sp*dt;mz*=sp*dt;
    vy-=24*dt;
    if(wet){vy=Math.max(vy,-4);if(k.jump)vy=Math.max(vy,5.2)}   // hold Jump to swim up
    if(k.jump&&ground)vy=8.2;
    const bX=moveH('x',mx),bZ=moveH('z',mz);
    if((bX||bZ)&&len>0&&(ground||wet)){const ml=Math.hypot(mx,mz)||1,ox=mx/ml*.4,oz=mz/ml*.4;
      if(!hits(p.x+ox,p.y+1.05,p.z+oz))vy=Math.max(vy,7.4);          // step up one block
      else if(wet&&!hits(p.x+ox,p.y+2.05,p.z+oz))vy=Math.max(vy,9.6)} // climb out of water
    ground=false;if(moveY(vy*dt)){if(vy<0)ground=true;vy=0}
    if(p.y<-4||hits(p.x,p.y,p.z)&&hits(p.x,p.y+1,p.z)){place(BL_SPAWN.hall)}
    walkT=ground&&len>0?walkT+dt*10:walkT*.9;
    for(const d of ducks){if(d.got||d.fly!=null)continue;const dy=d.at[1]-p.y;if(Math.hypot(d.at[0]-p.x,d.at[2]-p.z)<1.2*Math.max(1,d.size*.8)&&dy>-1.3&&dy<1.9&&seen(d,d.size))return d}
  return null}
function draw(dt,calm){
  const t=performance.now()/1000;
  for(const s of swings)s.g.rotation.z=calm?.2:swingAng(s,t);
  for(const d of ducks){const m=d.m;
    if(d.fly!=null){d.fly+=dt;m.position.y+=dt*3.5;m.rotation.y+=dt*14;m.scale.setScalar(d.size*Math.max(0,1-d.fly/.8));if(d.fly>.8)m.visible=false;continue}
    if(d.pop<1)d.pop=Math.min(1,d.pop+dt*4);m.scale.setScalar(d.size*d.pop);
    if(d.spot.swing){const a=swings[0].g.rotation.z;d.at[0]=36.5+Math.sin(a)*SWL;d.at[1]=8-Math.cos(a)*SWL+.05;m.position.set(...d.at);m.rotation.z=a;continue}
    if(d.step){const L=Math.hypot(d.step[0],d.step[1]),u=(t*.75+d.ph)%(2*L),f=(u<L?u:2*L-u)/L,back=u>=L;d.at[0]=d.base[0]+d.step[0]*f;d.at[2]=d.base[2]+d.step[1]*f;
      m.rotation.y=Math.atan2(-d.step[0]*(back?-1:1),-d.step[1]*(back?-1:1));m.rotation.z=Math.sin(t*9)*.09}
    m.position.set(d.at[0],d.at[1]+(calm?0:Math.abs(Math.sin(t*(d.step?4.5:2.2)+d.ph))*.06),d.at[2])}
  for(const b of bits){if(!b.visible)continue;b.life-=dt;if(b.life<=0){b.visible=false;continue}b.v[1]-=14*dt;b.position.x+=b.v[0]*dt;b.position.y+=b.v[1]*dt;b.position.z+=b.v[2]*dt;b.rotation.x+=dt*9;b.rotation.y+=dt*7}
  for(const c of clouds){c.position.x+=dt*.7;if(c.position.x>95)c.position.x=-45}
  bubbles.forEach(b=>{const u=(t*.45+b.ph)%1;b.position.set(14.5+Math.sin(b.ph*20)*.2,6+u*1.1,28.5+Math.cos(b.ph*20)*.2);b.scale.setScalar(1-u*.7)});
  wheel.rotation.x+=dt*4;hamster.position.y=4+Math.abs(Math.sin(t*6))*.02;
  aim();
  renderer.render(scene,camera)}
function aim(){
  camera.position.set(p.x,p.y+EYE+Math.sin(walkT)*.045+shownY,p.z);camera.rotation.set(pitch,yaw,0);camera.updateMatrixWorld();camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  const under=!shownY&&wetAt(camera.position.x,camera.position.z)&&camera.position.y<WS;
  scene.fog.color.copy(under?WFOG:FOG);scene.fog.near=under?.5:34;scene.fog.far=under?10:90;
  sun.position.copy(camera.position).addScaledVector(sunDir,120);sun.lookAt(camera.position);halo.position.copy(camera.position).addScaledVector(sunDir,121);halo.lookAt(camera.position)}
/* Falling in from the sky: f goes from 0 (way up high) to 1 (on the ground). */
function fall(f){const u=1-f;shownY=u>0?u*u*17:0;pitch=-.04-u*.95}
function dispose(){scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}});skyTex.dispose();renderer.dispose();try{renderer.forceContextLoss()}catch(_){}}
/* Which way to a duck, compared with where you're looking, and how many blocks away. */
function way(d){const dx=d.at[0]-p.x,dz=d.at[2]-p.z;let a=Math.atan2(-dx,-dz)-yaw;a=Math.atan2(Math.sin(a),Math.cos(a));return{turn:-a*180/Math.PI,far:Math.hypot(dx,dz),up:d.at[1]-p.y>2.5}}
return{p,ducks,addDuck,moveDuck,clearDucks,caught,duckAt,hamsterAt,look,step,draw,aim,size,watchSpeed,setSky,place,fall,way,dispose,roomHere:()=>roomAt(p.x,p.z),
  test:{get,solidP,hits,wetAt,onScreen,clear,seen,info:()=>renderer.info.render,view:()=>({yaw,pitch,ratio,ground,vw,vh}),face:(y,q)=>{yaw=y;if(q!=null)pitch=q},geo}};
}
