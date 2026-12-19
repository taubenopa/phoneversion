// TAUBENGAME - die sechs alten Hallen-Karten, neu gebaut als kompakte Arenen mit Stockwerken (js/ml.js)
// 0 Lagerhalle, 1 Ringlabyrinth, 2 Höllenhalle (Lava), 3 Bunker, 4 Kathedrale, 5 Dächer. Gleicher Index wie vorher.
(function(){
 const RND=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(55555);
 const cv=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 const txt=(g,t,x,y,sz,col,glow)=>{g.font='bold '+sz+'px monospace';g.textAlign='center';g.textBaseline='middle';if(glow){g.shadowColor=glow;g.shadowBlur=6}g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0};
 const corr=(c1,c2)=>g=>{g.fillStyle=c1;g.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){g.fillStyle=c2;g.fillRect(x,0,3,64);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(x+3,0,1,64)}noise(g,200,.08,.03)};
 const brick=(cols,mort)=>g=>{g.fillStyle=mort;g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=cols[RND()*cols.length|0];g.fillRect(x+1,y+1,14,6)}noise(g,250,.12,.04)};
 const stone=(c1,c2)=>g=>{g.fillStyle=c1;g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=(y/16&1)*16-16;x<64;x+=32){g.fillStyle=c2;g.fillRect(x+1,y+1,30,14);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x+1,y+13,30,2)}noise(g,300,.1,.05)};
 // Wände
 T(1,g=>{g.fillStyle='#8d8f92';g.fillRect(0,0,64,64);noise(g,500,.1,.06);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,31,64,1);g.fillRect(31,0,1,64)});   // Beton
 T(2,corr('#5b6f84','#465668'));T(3,corr('#8a5a32','#6c4426'));
 T(4,g=>{g.fillStyle='#1b2a4a';g.fillRect(0,0,64,64);for(let y=4;y<64;y+=15){g.fillStyle='#2b3d66';g.fillRect(0,y,64,11);for(let x=3;x<62;x+=10){g.fillStyle=['#c8781e','#8a5a2a','#6f7f8f','#a83a2a'][RND()*4|0];g.fillRect(x,y+1,8,9)}}g.fillStyle='#f28c00';g.fillRect(0,0,64,3)});   // Hochregal
 T(5,g=>{g.fillStyle='#0e0f16';g.fillRect(0,0,64,64);noise(g,150,.2,.03)},g=>{g.fillStyle='#00e5ff';g.fillRect(0,6,64,2);g.fillRect(0,56,64,2);g.fillStyle='#ff2bd6';g.fillRect(30,0,4,64)});   // Neon-Wand
 T(6,g=>{g.fillStyle='#12131c';g.fillRect(0,0,64,64);noise(g,150,.2,.03)},g=>{g.fillStyle='#ff2bd6';g.fillRect(0,30,64,3);g.fillStyle='#00e5ff';g.fillRect(0,40,64,1)});
 T(7,stone('#2a1612','#4a2a20'),g=>{for(let k=0;k<6;k++){g.strokeStyle='rgba(255,90,20,.7)';g.lineWidth=1.5;g.beginPath();g.moveTo(RND()*64,RND()*64);g.lineTo(RND()*64,RND()*64);g.stroke()}});   // Höllenstein mit Glutrissen
 T(8,stone('#3a2620','#5a3a2e'));
 T(9,g=>{g.fillStyle='#6d7069';g.fillRect(0,0,64,64);noise(g,500,.12,.05);g.fillStyle='#4f524c';for(let y=0;y<64;y+=21)g.fillRect(0,y,64,2)});   // Bunkerbeton
 T(10,g=>{g.fillStyle='#4b5a3a';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=10)for(let x=(y/10&1)*10-10;x<64;x+=20){g.fillStyle=['#6b6a4a','#5c5b3e','#77764f'][RND()*3|0];g.beginPath();g.ellipse(x+10,y+5,10,5,0,0,7);g.fill()}});   // Sandsäcke
 T(11,g=>{g.fillStyle='#3c4a2e';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){g.fillStyle='#2e3a22';g.fillRect(x,0,3,64)}g.fillStyle='#c9b458';txt(g,'ARMY',32,32,12,'#d9c870')});   // Container
 T(12,g=>{g.fillStyle='#2a2d26';g.fillRect(0,0,64,64);g.strokeStyle='#8d9197';for(let k=-64;k<64;k+=8){g.beginPath();g.moveTo(k,0);g.lineTo(k+64,64);g.stroke();g.beginPath();g.moveTo(k+64,0);g.lineTo(k,64);g.stroke()}g.fillStyle='#55585c';g.fillRect(0,0,64,4)});   // Stacheldrahtzaun
 T(13,stone('#8a8276','#a49b8c'));T(14,stone('#6f685e','#857d71'));   // Kathedralen-Stein
 T(16,g=>{g.fillStyle='#2b2b30';g.fillRect(0,0,64,64);g.fillStyle='#c9a13a';for(let x=4;x<64;x+=8){const h=20+((x*7)%30);g.fillRect(x,64-h,5,h);g.fillStyle='#e8c860';g.fillRect(x,64-h,5,3);g.fillStyle='#c9a13a'}});   // Orgelpfeifen
 T(17,brick(['#6e3a2c','#7a4434','#5f3226'],'#3a2a24'));T(18,brick(['#8a8a86','#7a7a76','#94948f'],'#5a5a56'));
 T(19,g=>{g.fillStyle='#3a3530';g.fillRect(0,0,64,64);noise(g,200,.12,.04);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#14161c';g.fillRect(x,y,22,22)}},g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<.5){g.fillStyle=RND()<.6?'rgba(255,200,120,.8)':'rgba(140,180,255,.7)';g.fillRect(x+2,y+2,18,18)}});   // Hausfassade mit Fenstern
 T(20,g=>{g.fillStyle='#202226';g.fillRect(0,0,64,64)},g=>{txt(g,'BAR',32,32,20,'#ff3df0','#ff3df0')});
 T(21,g=>{g.fillStyle='#202226';g.fillRect(0,0,64,64)},g=>{txt(g,'HOTEL',32,32,14,'#3df4ff','#3df4ff')});
 T(22,g=>{g.fillStyle='#5b6068';g.fillRect(0,0,64,64);for(let y=2;y<64;y+=6){g.fillStyle='#6d737c';g.fillRect(2,y,60,4)}g.fillStyle='#f2c200';g.fillRect(0,0,64,3)});   // Rolltor
 T(23,g=>{g.fillStyle='#e9eef2';g.fillRect(0,0,64,64);g.fillStyle='#9aa8b6';g.fillRect(0,0,64,4);g.fillRect(0,60,64,4)});   // Büro
 T(24,g=>{g.fillStyle='#2a1612';g.fillRect(0,0,64,64)},g=>{txt(g,'666',32,32,18,'#ff5a1a','#ff2a00')});
 T(33,g=>{g.fillStyle='#2a2c30';g.fillRect(0,0,64,64);g.fillStyle='#c2c6cc';g.fillRect(0,2,64,4);for(let x=2;x<64;x+=8)g.fillRect(x,6,2,58)});   // Geländer
 T(34,g=>{g.fillStyle='#9a9da3';g.fillRect(0,0,64,64);noise(g,200,.08,.05);g.fillStyle='#b6bac0';g.fillRect(0,0,64,5)});   // Brüstung
 // Glasfenster (Kathedrale), je eins pro Feld
 for(let k=0;k<4;k++){const cols=[['#1e3a8a','#facc15','#dc2626'],['#7c2d12','#fb923c','#2563eb'],['#14532d','#fde047','#9333ea'],['#581c87','#f472b6','#22d3ee']][k];
  const pic=cv(g=>{g.fillStyle='#111';g.fillRect(0,0,64,64);g.save();g.beginPath();g.moveTo(14,64);g.lineTo(14,22);g.quadraticCurveTo(32,0,50,22);g.lineTo(50,64);g.clip();for(let n=0;n<60;n++){g.fillStyle=cols[RND()*3|0];g.beginPath();const x=10+RND()*44,y=RND()*64;g.moveTo(x,y);g.lineTo(x+(RND()-.5)*20,y+(RND()-.5)*20);g.lineTo(x+(RND()-.5)*20,y+(RND()-.5)*20);g.fill()}g.strokeStyle='#111';for(let n=0;n<12;n++){g.beginPath();g.moveTo(10+RND()*44,RND()*64);g.lineTo(10+RND()*44,RND()*64);g.stroke()}g.restore()});
  TEX[40+k]=[cv(g=>{g.fillStyle='#6f685e';g.fillRect(0,0,64,64);g.globalAlpha=.4;g.drawImage(pic,0,0);g.globalAlpha=1}),pic]}
 // Böden
 T(50,g=>{g.fillStyle='#7d7f82';g.fillRect(0,0,64,64);noise(g,600,.08,.06);g.fillStyle='#e0b31a';g.fillRect(0,0,64,3)});   // Hallenboden mit Linie
 T(51,g=>{g.fillStyle='#7d7f82';g.fillRect(0,0,64,64);noise(g,600,.08,.06)});
 T(52,g=>{g.fillStyle='#2a2c30';g.fillRect(0,0,64,64);g.fillStyle='#6b7078';for(let k=0;k<64;k+=4){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Gitterrost
 T(53,g=>{g.fillStyle='#0c0d14';g.fillRect(0,0,64,64);g.fillStyle='#161826';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}},g=>{g.fillStyle='rgba(0,229,255,.35)';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // Neon-Boden
 T(54,g=>{const q=g.createRadialGradient(32,32,4,32,32,46);q.addColorStop(0,'#ffb02e');q.addColorStop(.5,'#ff5a14');q.addColorStop(1,'#a81a06');g.fillStyle=q;g.fillRect(0,0,64,64);for(let k=0;k<14;k++){g.fillStyle='rgba(60,10,0,.55)';g.beginPath();g.ellipse(RND()*64,RND()*64,4+RND()*8,2+RND()*4,RND()*3,0,7);g.fill()}},
  g=>{const q=g.createRadialGradient(32,32,4,32,32,46);q.addColorStop(0,'#ffd060');q.addColorStop(1,'#ff4a10');g.fillStyle=q;g.fillRect(0,0,64,64)});   // Lava (leuchtet)
 T(55,stone('#3a2420','#4e3028'));T(56,g=>{g.fillStyle='#5a4a3a';g.fillRect(0,0,64,64);noise(g,1200,.2,.08)});   // Erde/Kies
 T(57,g=>{g.fillStyle='#6d6a64';g.fillRect(0,0,64,64);noise(g,500,.1,.05)});
 T(58,g=>{g.fillStyle='#6b6b68';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=(y/16&1)*16;x<64;x+=32){g.fillStyle=['#77776f','#62625c'][RND()*2|0];g.fillRect(x+1,y+1,30,14)}});   // Kathedralen-Platten
 T(59,g=>{g.fillStyle='#5a1218';g.fillRect(0,0,64,64);g.strokeStyle='#c9a13a';g.strokeRect(3.5,3.5,57,57);noise(g,400,.12,.04)});   // roter Teppich
 T(60,g=>{g.fillStyle='#2c2d30';g.fillRect(0,0,64,64);noise(g,900,.15,.06)});   // Asphalt
 T(61,g=>{g.fillStyle='#4e4b46';g.fillRect(0,0,64,64);noise(g,1500,.25,.12)});   // Dachkies
 T(62,g=>{g.fillStyle='#4f7f37';g.fillRect(0,0,64,64);for(let k=0;k<400;k++){g.fillStyle=RND()<.5?'#5f9442':'#3f6a2b';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});
 T(63,g=>{g.fillStyle='#a3a5a8';g.fillRect(0,0,64,64);noise(g,300,.08,.05);g.fillStyle='#f2c200';g.fillRect(0,0,64,4)});   // Stufe
 T(64,g=>{g.fillStyle='#6b4a2e';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){g.fillStyle=['#7a5634','#5e4027'][x/8&1];g.fillRect(x,0,7,64)}});   // Holzbohlen
 T(65,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);noise(g,300,.1,.04)});
 // Decken
 T(80,g=>{g.fillStyle='#3d4148';g.fillRect(0,0,64,64);g.strokeStyle='#6b717a';g.lineWidth=2;for(let k=0;k<64;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k+16,64);g.stroke()}},g=>{g.fillStyle='rgba(255,250,230,.9)';g.fillRect(20,20,24,24)});   // Hallendach mit Oberlicht
 T(81,g=>{g.fillStyle='#55585e';g.fillRect(0,0,64,64);noise(g,300,.1,.04)},g=>{g.fillStyle='rgba(240,248,255,.9)';g.fillRect(6,30,52,3)});
 T(82,g=>{g.fillStyle='#0a0a10';g.fillRect(0,0,64,64)},g=>{g.fillStyle='rgba(255,43,214,.6)';g.fillRect(0,30,64,2);g.fillStyle='rgba(0,229,255,.6)';g.fillRect(30,0,2,64)});
 T(83,g=>{g.fillStyle='#1a0c0a';g.fillRect(0,0,64,64);noise(g,200,.2,.04)},g=>{g.fillStyle='rgba(255,80,20,.25)';g.fillRect(0,0,64,64)});
 T(84,g=>{g.fillStyle='#5c5a52';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=16){g.fillStyle='#4a4840';g.fillRect(x,0,4,64)}});   // Holzbalken
 T(85,g=>{g.fillStyle='#4a4d52';g.fillRect(0,0,64,64);noise(g,200,.1,.05)});

 // Modelle: Feuerschale, Grabstein, Kerzen, Altar, Kirchenbank, Wasserturm, Antenne, Stahlträger
 const EM=(r,g,b)=>{const a=[r,g,b];a.e=1;return a};const M=MODELS;
 M.firebowl=()=>{const m=MB();m.cy(0,0,0,.08,.55,6,[40,30,26]);m.cone(0,0,.55,.15,.75,.32,10,[60,44,36]);for(let k=0;k<5;k++)m.cone(Math.cos(k*1.26)*.12,Math.sin(k*1.26)*.12,.75,.12,1.05+(k%2)*.12,0,6,EM(255,120+k*20,20));return m.F};
 M.grave=()=>{const m=MB(),s=[120,118,112];m.bx(-.1,.1,-.3,.3,0,.6,s,{top:s});m.cy(0,0,.6,.3,.06,10,s,'v');m.bx(-.3,.3,-.45,.45,0,.05,[70,90,55]);return m.F};
 M.candles=()=>{const m=MB();for(let k=0;k<5;k++){const a=k*1.26,x=Math.cos(a)*.15,y=Math.sin(a)*.15,h=.15+(k%3)*.08;m.cy(x,y,0,.03,h,6,[235,228,210]);m.bx(x-.01,x+.01,y-.01,y+.01,h,h+.05,EM(255,200,80))}return m.F};
 M.altar=()=>{const m=MB();m.bx(-.9,.9,-.4,.4,0,.6,[200,196,186],{top:[230,226,216]});m.decV(-.401,-1,-.8,.8,.1,.5,[150,30,40]);m.decV(-.402,-1,-.08,.08,.15,.45,[212,175,55]);m.decV(-.402,-1,-.25,.25,.33,.38,[212,175,55]);return m.F};
 M.pew=()=>{const m=MB(),w=[94,62,38];m.bx(-1.2,1.2,-.2,.15,.25,.31,w);m.bx(-1.2,1.2,.15,.22,.25,.7,w);for(const u of[-1.2,1.15])m.bx(u,u+.05,-.2,.22,0,.55,shadeC(w,.8));return m.F};
 M.wtank=()=>{const m=MB();for(const[u,v]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])m.bx(u-.03,u+.03,v-.03,v+.03,0,.8,[70,52,36]);m.cy(0,0,.8,.55,.85,12,[110,80,55]);m.cone(0,0,1.65,.58,1.95,0,12,[90,65,45]);return m.F};
 M.antenna=()=>{const m=MB();m.cy(0,0,0,.03,1.8,5,[150,150,155]);for(let k=0;k<3;k++)m.bx(-.3+k*.05,.3-k*.05,-.01,.01,.9+k*.35,.93+k*.35,[150,150,155]);m.bx(-.03,.03,-.03,.03,1.8,1.86,EM(255,40,40));return m.F};
 M.searchlight=()=>{const m=MB();m.cy(0,0,0,.05,.5,6,[60,64,70]);m.bx(-.18,.18,-.15,.15,.5,.8,[40,44,50]);m.decU(.181,1,-.12,.12,.53,.77,EM(255,250,220));return m.F};
 M.barrel=()=>{const m=MB();m.cy(0,0,0,.22,.6,10,[60,90,60],0,[50,70,50]);for(const z of[.15,.45])m.cy(0,0,z,.225,.03,10,[40,60,40]);return m.F};
 const NEWM={260:'firebowl',261:'grave',262:'candles',263:'altar',264:'pew',265:'wtank',266:'antenna',267:'searchlight',268:'barrel'};
 const HIT={260:{r:.2},261:{hl:.12,hw:.32},262:{r:.001},263:{hl:.9,hw:.4},264:{hl:1.2,hw:.22},265:{r:.55},266:{r:.04},267:{r:.15},268:{r:.22}};
 for(const k in NEWM){const t=+k;MODFOR[t]=()=>M[NEWM[k]]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:cv(()=>{}),z:0,m3:1}}

 // ---------- Bau-Helfer ----------
 const W=(...a)=>mlWall(...a),P=(...a)=>mlPart(...a),S=(...a)=>mlSlab(...a),H=(...a)=>mlHole(...a),F=(...a)=>mlFloor(...a),C=(...a)=>mlCeil(...a),CL=(...a)=>mlClear(...a);
 const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});
 function setup(MI,nl,o){const L=mlInit(nl);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);Object.assign(L,{TOPDEF:51,CEILDEF:81,ROOFT:61,EDGE:85,WALLTOP:34,amb:.22},o||{});const MP=MAPS[MI];MP.es.length=0;MP.ps.length=0;return MP}
 function border(nl,tex){for(let l=0;l<nl;l++){W(l,0,0,32,1,tex);W(l,0,31,32,1,tex);W(l,0,0,1,32,tex);W(l,31,0,1,32,tex)}}
 // Treppe: 4 Stufen bis .8 auf Ebene l ab (x,y) in Richtung (dx,dy), w breit; Loch darüber (inkl. ein Feld davor). Ankunft auf Ebene l+1 bei (x+4dx,y+4dy)
 function stairs(l,x,y,dx,dy,w,tex){const sx=dy?1:0,sy=dx?1:0;mlRamp(l,x,y,dx,dy,4,0,.8,tex||63,63,w,sx,sy);for(let k=-1;k<4;k++)for(let q=0;q<w;q++){const i=x+dx*k+sx*q,j=y+dy*k+sy*q;H(l+1,i,j,1,1);CL(l+1,i,j,1,1)}}
 const rail=(l,x,y,w,h)=>P(l,x,y,w,h,33,.45,1,0,34);
 const grid=(l,x0,y0,w,h,st,r,s)=>{for(let j=y0+1;j<y0+h;j+=st)for(let i=x0+1;i<x0+w;i+=st)mlLight(i+.5,j+.5,l+.9,r,s)};
 const MK=(i,nm,o,b)=>{MAPS[i]={nm,n:32,ml:1,bt:1,es:[],ps:[],jp:[],o,lights:[],b:()=>b(i)};const sel=document.getElementById('mp');if(sel&&sel.options){for(const op of sel.options)if(+op.value===i){op.textContent=nm;op.removeAttribute('data-en')}}};

 // ================= 0 Lagerhalle =================
 MK(0,'Lagerhalle',{sky:3,fog:.05},i=>{const MP=setup(i,3,{amb:.32,TOPDEF:51,CEILDEF:80});
  border(3,2);S(2,0,0,32,32,61,80);F(0,1,1,30,30,51);for(let x=1;x<31;x+=5)F(0,x,1,1,30,50);
  // Laufsteg rundherum auf Ebene 1 (3 breit, Geländer innen)
  S(1,1,1,30,3,52,85);S(1,1,28,30,3,52,85);S(1,1,4,3,24,52,85);S(1,28,4,3,24,52,85);
  for(let x=4;x<28;x++){rail(1,x,3,1,1);rail(1,x,28,1,1)}for(let y=4;y<28;y++){rail(1,3,y,1,1);rail(1,28,y,1,1)}
  stairs(0,1,27,0,-1,2);stairs(0,29,4,0,1,2);for(let y=24;y<=28;y++)if(y!=28)CL(1,3,y,1,1);for(let y=3;y<=7;y++)CL(1,28,y,1,1);rail(1,3,24,1,4);rail(1,28,4,1,4);W(0,3,24,1,4,2);W(0,28,4,1,4,2);   // Treppenwange unten, damit niemand unter dem Geländer klemmt
  // Brücke quer durch die Halle
  S(1,15,4,2,24,52,85);CL(1,15,3,2,1);CL(1,15,28,2,1);
  // Hochregale (oben begehbar)
  for(const y of[7,12,19])for(const x0 of[5,19])W(0,x0,y,8,1,4);W(0,5,24,8,1,4);
  // Büro mit Glas
  for(let x=22;x<=27;x++){P(0,x,22,1,1,23,.4,.92,1,34);P(0,x,27,1,1,23,.4,.92,1,34)}for(let y=23;y<=26;y++){P(0,22,y,1,1,23,.4,.92,1,34);P(0,27,y,1,1,23,.4,.92,1,34)}CL(0,22,25,1,1);
  dc(108,24.5,24,0,0);dc(102,26,23.4,0,-.4);mlLight(24.5,24.5,.9,3,.6);
  // Rolltore, Kisten, Stapler
  for(const x of[8,9,10,20,21,22])W(0,x,31,1,1,22);
  for(const[x,y]of[[9,17.4],[9.6,18],[22,17.4],[11,26.5],[12,26.9],[5,4.5],[25.8,4.5],[17.5,9.5],[13.6,21.5]])dc(133,x,y,0,R(i));
  for(const[x,y]of[[6,9.5],[24,9.5],[20,26]])dc(204,x,y,0,0);dc(210,10,10,0,.6);dc(210,21,21.6,0,2.2);dc(210,10.5,16,0,1.57);
  mlPad(0,8,14,1);mlPad(0,23,14,1);grid(0,0,0,32,32,5,6,.55);for(let x=3;x<30;x+=5){mlLight(x,2,1.9,4,.4);mlLight(x,29.5,1.9,4,.4)}for(let y=6;y<27;y+=5){mlLight(2,y,1.9,4,.4);mlLight(29.5,y,1.9,4,.4)}
  MP.ps.push([8,16,0],[23,16,0],[15.5,10,0],[15.5,22,0],[2,10,1],[29.5,20,1],[10,2,1],[20,29.5,1],[24.5,25,0]);
  MP.es.push([2,2,0],[29,2,0],[2,29,0],[29,29,0],[15.5,2,0],[15.5,29,0],[5,16,0],[26,16,0],[15.5,15.5,1]);});
 function R(i){return((i*9301+49297)%233280)/233280*6.28}

 // ================= 1 Ringlabyrinth =================
 MK(1,'Ringlabyrinth',{sky:3,fog:.04},i=>{const MP=setup(i,3,{amb:.18,TOPDEF:53,WALLTOP:34});
  border(3,6);F(0,1,1,30,30,53);
  // Ring A (1 hoch, oben begehbar), Lücken mittig
  for(let k=4;k<=27;k++){W(0,k,4,1,1,5);W(0,k,27,1,1,5);W(0,4,k,1,1,5);W(0,27,k,1,1,5)}for(const k of[15,16]){CL(0,k,4,1,1);CL(0,k,27,1,1);CL(0,4,k,1,1);CL(0,27,k,1,1)}
  // Ring B (2 hoch, oben begehbar), Lücken an den Ecken
  for(let k=9;k<=22;k++)for(let l=0;l<2;l++){W(l,k,9,1,1,6);W(l,k,22,1,1,6);W(l,9,k,1,1,6);W(l,22,k,1,1,6)}for(let l=0;l<2;l++){CL(l,9,9,2,1);CL(l,21,22,2,1);CL(l,9,21,1,2);CL(l,22,9,1,2)}
  // Kern: Turm mit Treppen und Glaskanzel oben (Ebene 2)
  for(let l=0;l<2;l++){W(l,13,12,6,1,5);W(l,13,19,6,1,5);W(l,13,12,1,8,5);W(l,18,12,1,8,5)}S(1,13,12,6,8,53,82);S(2,13,12,6,8,53,82);S(3,13,12,6,8,61,82);F(0,14,13,4,6,52);
  mlRamp(0,14,17,0,-1,4,0,.8,63,63,2,1,0);H(1,14,14,2,5);mlRamp(1,16,14,0,1,4,0,.8,63,63,2,1,0);H(2,16,13,2,5);CL(0,13,18,1,1);
  for(let x=13;x<=18;x++){P(2,x,12,1,1,5,.35,.95,1,34);P(2,x,19,1,1,5,.35,.95,1,34)}for(let y=13;y<=18;y++){P(2,13,y,1,1,5,.35,.95,1,34);P(2,18,y,1,1,5,.35,.95,1,34)}CL(2,18,15,1,2);S(2,19,15,3,2,52,82);
  for(let l=0;l<3;l++)mlLight(15.5,15.5,l+.9,3,.6);
  // Aufgänge auf Ring A
  mlRamp(0,8,6,-1,0,4,0,.8,63,63,1,0,0);mlRamp(0,23,25,1,0,4,0,.8,63,63,1,0,0);mlRamp(0,6,23,0,1,4,0,.8,63,63,1,0,0);mlRamp(0,25,8,0,-1,4,0,.8,63,63,1,0,0);
  for(const[x,y]of[[2,2],[29,2],[2,29],[29,29]])mlPad(0,x,y,1);mlPad(0,11,11,2);mlPad(0,20,20,2);
  const NE=[[2.5,2.5,'0,229,255'],[29,2.5,'255,43,214'],[2.5,29,'255,43,214'],[29,29,'0,229,255']];for(const[x,y]of NE)mlLight(x,y,.9,6,.6);grid(0,0,0,32,32,6,5,.35);for(const[x,y]of[[6.5,15.5],[25.5,15.5],[15.5,6.5],[15.5,25.5]])mlLight(x,y,.9,4,.5);
  MP.ps.push([2.5,15.5,0],[29,15.5,0],[15.5,2.5,0],[15.5,29,0],[6.5,7.5,0],[25,24,0],[11,15.5,0],[20,15.5,0],[15.5,15,2]);
  MP.es.push([2,2,0],[29,2,0],[2,29,0],[29,29,0],[15.5,7,0],[15.5,24.5,0],[7,15.5,0],[24.5,15.5,0]);});

 // ================= 2 Höllenhalle (Lava) =================
 MK(2,'Höllenhalle',{sky:2,fog:.05},i=>{const MP=setup(i,4,{amb:.16,TOPDEF:55,CEILDEF:83,WALLTOP:8});
  border(4,7);S(4,0,0,32,32,61,83);ML.LAVA=new Uint8Array(32*32);
  F(0,1,1,30,30,54);for(let c=0;c<32*32;c++)ML.LAVA[c]=1;
  const ground=(x,y,w,h)=>{P(0,x,y,w,h,8,.3,1,0,55);for(let j=y;j<y+h;j++)for(let k=x;k<x+w;k++)ML.LAVA[j*32+k]=0};
  ground(1,1,30,3);ground(1,28,30,3);ground(1,4,3,24);ground(28,4,3,24);   // Rand
  for(const a of[8,16,24])for(const b of[8,16,24]){ground(a-2,b-2,5,5);if(!(a==16&&b==16)){W(0,a-1,b-1,3,3,7);W(1,a-1,b-1,3,3,7)}}
  for(const a of[8,16,24]){ground(a,4,1,2);ground(a,26,1,2);ground(4,a,2,1);ground(26,a,2,1)}for(const a of[11,19]){ground(a,16,3,1);ground(16,a,1,3);ground(a,8,3,1);ground(a,24,3,1);ground(8,a,1,3);ground(24,a,1,3)}
  // Altar in der Mitte (erhöht), mit Feuerschalen
  P(0,14,14,5,5,8,.3,1,0,55);P(0,15,15,3,3,8,.6,1,0,59);dc(263,16.5,16,.6,0);for(const[x,y]of[[14.5,14.5],[18.5,14.5],[14.5,18.5],[18.5,18.5]])dc(260,x,y,.3,0);
  // Säulen oben begehbar (Höhe 2, über Sprungfelder), dazwischen Steinbrücken auf Ebene 2
  for(const b of[8,24]){S(2,10,b,5,1,55,83);S(2,18,b,5,1,55,83)}S(2,10,16,13,1,55,83);for(const a of[8,24]){S(2,a,10,1,5,55,83);S(2,a,18,1,5,55,83)}S(2,16,10,1,13,55,83);
  W(1,10,0,3,1,24);W(1,19,0,3,1,24);W(1,10,31,3,1,24);
  for(const[x,y]of[[8,13],[24,13],[8,19],[24,19],[13,8],[19,24]])mlPad(0,x,y,2);
  for(const a of[8,16,24])for(const b of[8,16,24])if(!(a==16&&b==16)){dc(260,a-2.5,b+1.5,.3,0);mlLight(a,b+2,.9,4,.55)}
  for(let x=3;x<30;x+=6){mlLight(x,2,1.9,5,.4);mlLight(x,29.5,1.9,5,.4)}for(let j=4;j<28;j+=4)for(let k=4;k<28;k+=4)if(ML.LAVA[j*32+k])mlLight(k+.5,j+.5,.5,3,.35);mlLight(16.5,16.5,.9,6,.8);
  MP.ps.push([3,15.5,.3],[29,15.5,.3],[15.5,2.5,.3],[15.5,29,.3],[8,5,.3],[24,27,.3],[16.5,17,.6],[8,8,2],[24,24,2]);
  MP.es.push([2,2,.3],[29,2,.3],[2,29,.3],[29,29,.3],[8,4.5,.3],[24,27,.3],[4.5,24,.3],[27,8,.3]);});

 // ================= 3 Bunker =================
 MK(3,'Bunker',{sky:3,fog:.05},i=>{const MP=setup(i,3,{amb:.32,TOPDEF:56,WALLTOP:9});
  border(3,12);F(0,1,1,30,30,56);
  // Bunker-Block x 9..22, y 9..22 (Dach begehbar)
  W(0,9,9,14,14,9);CL(0,10,10,12,12);S(1,9,9,14,14,57,81);F(0,10,10,12,12,57);C(0,10,10,12,12,81);
  for(let k=9;k<=22;k++){P(1,k,9,1,1,9,.45,1,0,34);P(1,k,22,1,1,9,.45,1,0,34);P(1,9,k,1,1,9,.45,1,0,34);P(1,22,k,1,1,9,.45,1,0,34)}
  W(0,13,10,1,12,9);W(0,18,10,1,12,9);W(0,10,13,12,1,9);W(0,10,18,12,1,9);
  for(const[x,y]of[[15,13],[16,13],[15,18],[16,18],[13,15],[13,16],[18,15],[18,16],[11,13],[20,13],[11,18],[20,18],[13,11],[13,20],[18,11],[18,20]])CL(0,x,y,1,1);
  for(const k of[15,16]){CL(0,k,9,1,1);CL(0,k,22,1,1);CL(0,9,k,1,1);CL(0,22,k,1,1)}
  for(const[x,y]of[[11,9],[20,9],[11,22],[20,22],[9,11],[9,20],[22,11],[22,20]])P(0,x,y,1,1,9,.45,.75,1,9);   // Sehschlitze (Glas)
  dc(212,15.5,14.5,0,0);dc(212,15.5,16.6,0,3.14159);dc(102,14.3,15.5,0,1.57);dc(102,16.7,15.5,0,-1.57);mlLight(15.5,15.5,.9,3,.7);
  for(const[x,y]of[[11,11],[20,11],[11,20],[20,20]]){dc(103,x,y,0,R(x));mlLight(x+.5,y+.5,.9,3,.5)}for(const[x,y]of[[15.5,10.6],[10.6,15.5],[20.4,15.5],[15.5,20.4]]){dc(133,x,y,0,0);mlLight(x,y,.9,3,.45)}
  mlRamp(0,26,12,-1,0,4,0,.8,9,57,2,0,1);CL(1,22,12,1,2);
  // Wachtürme in den Ecken
  const tower=(x,y,dy)=>{S(1,x,y,3,3,64,85);for(let k=0;k<3;k++){rail(1,x+k,y,1,1);rail(1,x+k,y+2,1,1)}rail(1,x,y+1,1,1);rail(1,x+2,y+1,1,1);
   const ry=dy>0?y+3:y-4;mlRamp(0,x,dy>0?ry:y-1,0,dy>0?1:-1,4,0,.8,64,64,2,1,0);CL(1,x,dy>0?y+2:y,2,1);dc(267,x+2.5,y+(dy>0?.4:2.6),1,dy>0?-1.57:1.57);mlLight(x+1.5,y+1.5,1.9,4,.5)};
  // Rampen zeigen zur Mitte: Nordtürme Rampe nach Süden, Südtürme nach Norden
  S(1,2,2,3,3,64,85);for(let k=0;k<3;k++){rail(1,2+k,2,1,1)}rail(1,2,3,1,2);rail(1,4,3,1,2);mlRamp(0,2,8,0,-1,4,0,.8,64,64,2,1,0);
  S(1,27,2,3,3,64,85);for(let k=0;k<3;k++){rail(1,27+k,2,1,1)}rail(1,27,3,1,2);rail(1,29,3,1,2);mlRamp(0,28,8,0,-1,4,0,.8,64,64,2,1,0);
  S(1,2,27,3,3,64,85);for(let k=0;k<3;k++){rail(1,2+k,29,1,1)}rail(1,2,27,1,2);rail(1,4,27,1,2);mlRamp(0,2,23,0,1,4,0,.8,64,64,2,1,0);
  S(1,27,27,3,3,64,85);for(let k=0;k<3;k++){rail(1,27+k,29,1,1)}rail(1,27,27,1,2);rail(1,29,27,1,2);mlRamp(0,28,23,0,1,4,0,.8,64,64,2,1,0);
  for(const[x,y,r]of[[4.6,2.4,1.57],[27.4,2.4,1.57],[4.6,29.6,-1.57],[27.4,29.6,-1.57]])dc(267,x,y,1,r);for(const[x,y]of[[3.5,3.5],[28.5,3.5],[3.5,28.5],[28.5,28.5]])mlLight(x,y,1.9,5,.55);
  // Sandsäcke, Container, Fässer, LKW
  for(const[x,y,w,h]of[[6,13,1,3],[25,16,1,3],[13,5,3,1],[16,26,3,1],[6,6,2,1],[24,25,2,1],[5,20,1,2],[26,10,1,2]])P(0,x,y,w,h,10,.5,1,0,10);
  W(0,11,3,4,2,11);W(0,17,27,4,2,11);W(0,27,14,2,4,11);
  for(const[x,y]of[[7.5,9],[8,9.6],[24,22.5],[23.4,23],[3,14],[28.6,18]])dc(268,x,y,0,0);dc(202,5,17,0,1.57);
  grid(0,0,0,32,32,6,6,.3);
  MP.ps.push([15.5,15.5,0],[11.6,12.2,0],[20.4,19.2,0],[5,10,0],[26,22,0],[15.5,4,0],[15.5,28,0],[3.5,3.5,1],[28.5,28.5,1],[15.5,12,1]);
  MP.es.push([2,15,0],[30,15,0],[15,2,0],[15,29,0],[7,26,0],[24,6,0],[11,29,0],[20,2,0]);});

 // ================= 4 Kathedrale =================
 MK(4,'Kathedrale',{sky:3,fog:.04},i=>{const MP=setup(i,4,{amb:.27,TOPDEF:58,CEILDEF:84,WALLTOP:13});
  border(4,14);F(0,1,1,30,30,62);
  // Mauern x 2..29, y 1..26, drei Ebenen hoch
  for(let l=0;l<3;l++){W(l,2,1,28,1,13);W(l,2,26,28,1,13);W(l,2,1,1,26,13);W(l,29,1,1,26,13)}S(3,2,1,28,26,61,84);F(0,3,2,26,24,58);F(0,14,6,4,20,59);
  // Seitenschiffe mit Empore (Ebene 1) und Arkaden-Säulen
  S(1,3,2,7,24,58,84);S(1,22,2,7,24,58,84);for(let y=3;y<=24;y+=3)for(let l=0;l<3;l++){W(l,10,y,1,1,13);W(l,21,y,1,1,13)}
  for(let y=2;y<26;y++){if((y-3)%3){rail(1,10,y,1,1);rail(1,21,y,1,1)}}
  stairs(0,3,22,0,-1,2,13);stairs(0,27,22,0,-1,2,13);for(let y=17;y<=22;y++){CL(1,3,y,2,1);CL(1,27,y,2,1)}
  // Glasfenster: Seitenwände Ebene 0+1, Obergaden Ebene 2
  for(let y=4;y<=23;y+=3){for(const x of[2,29]){W(0,x,y,1,1,40+(y%4));W(1,x,y,1,1,40+((y+1)%4))}for(const x of[10,21])W(2,x,y+1,1,1,40+((y+2)%4))}
  // Altar im Norden (erhöht), Orgelempore im Süden
  P(0,12,2,8,4,58,.3,1,0,58);P(0,13,2,6,2,58,.55,1,0,59);dc(263,16,2.9,.55,0);dc(262,13.6,3,.55,0);dc(262,18.4,3,.55,0);for(const x of[12.6,19.4])dc(262,x,4.5,.3,0);
  S(1,11,23,10,3,64,84);for(let x=11;x<21;x++)rail(1,x,23,1,1);W(1,11,26,10,1,16);W(2,11,26,10,1,16);for(const x of[10,21]){CL(1,x,25,1,1);S(1,x,25,1,1,64,84)}
  for(let y=8;y<=21;y+=2){dc(264,13,y,0,0);dc(264,19,y,0,0)}
  // Eingang im Süden, Friedhof davor
  CL(0,14,26,4,1);F(0,3,27,26,4,62);for(const[x,y]of[[5,28.5],[8,28.6],[11,28.4],[21,28.5],[24,28.6],[27,28.4],[6.5,30],[25.5,30]])dc(261,x,y,0,0);dc(40,3,28,0,0);dc(40,28.5,29.5,0,0);dc(118,13,28.8,0,3.14);dc(118,19,28.8,0,0);mlLight(16,28.5,.9,6,.45);
  // Licht: Kerzen, Kronleuchter-Licht im Mittelschiff, Fensterlicht
  for(let y=5;y<24;y+=4){mlLight(15.5,y,2.9,6,.35);mlLight(15.5,y,1.9,6,.3);mlLight(15.5,y,.9,6,.35)}for(let y=4;y<25;y+=5){mlLight(6,y,.9,4,.35);mlLight(25,y,.9,4,.35);mlLight(6,y,1.9,4,.35);mlLight(25,y,1.9,4,.35)}mlLight(16,3.5,.9,4,.7);
  MP.ps.push([15.5,20,0],[15.5,10,0],[6,12,0],[25,12,0],[6,8,1],[25,20,1],[16,24.5,1],[16,4.5,.3],[15.5,28.5,0]);
  MP.es.push([5,3,0],[26,3,0],[5,24,0],[26,24,0],[15.5,29.5,0],[3,29,0],[28,29,0],[16,14,0]);});

 // ================= 5 Dächer =================
 MK(5,'Dächer',{sky:3,fog:.04},i=>{const MP=setup(i,4,{amb:.3,TOPDEF:60,ROOFT:61,WALLTOP:61});
  border(4,19);F(0,1,1,30,30,60);
  // Häuser [x,y,b,h,Stockwerke,Textur]; Dächer begehbar
  const BL=[[2,2,8,6,1,17],[12,2,7,5,2,18],[21,2,9,7,1,19],[2,10,6,8,2,19],[10,9,7,6,1,17],[19,11,11,6,2,18],[2,20,8,9,1,18],[12,17,6,6,2,17],[11,25,8,5,1,19],[21,19,9,10,1,17]];
  for(const[x,y,w,h,lv,t] of BL){for(let l=0;l<lv;l++)W(l,x,y,w,h,t);if(lv<4)S(lv,x,y,w,h,61,81)}
  const plank=(l,x,y,w,h)=>S(l,x,y,w,h,64,85);
  // Weg über die Dächer (Schlange): Boden -> A -> B -> C -> F -> J -> I -> G -> D -> E -> H -> F/J
  mlRamp(0,6,8,1,0,4,0,.8,34,63,1,0,0);                 // Gasse -> A
  mlRamp(1,6,4,1,0,4,0,.8,34,63,1,0,0);plank(2,10,4,2,1); // A (Treppe) -> Brett -> B
  plank(2,19,4,2,1);                                     // B -> C (runter)
  mlRamp(1,25,5,0,1,4,0,.8,34,63,1,0,0);plank(2,25,9,1,2);// C (Treppe) -> Brett -> F
  plank(2,25,17,1,2);                                    // F -> J (runter)
  plank(1,19,26,2,1);plank(1,10,26,1,1);                 // J -> I -> G
  mlRamp(1,4,23,0,-1,4,0,.8,34,63,1,0,0);plank(2,4,18,1,2);// G (Treppe) -> Brett -> D
  plank(2,8,12,2,1);                                     // D -> E (runter)
  mlRamp(1,14,11,0,1,4,0,.8,34,63,1,0,0);plank(2,14,15,1,2);// E (Treppe) -> Brett -> H
  plank(2,18,17,1,1);plank(2,18,16,1,1);plank(2,18,20,3,1);// H -> F und H -> J
  // Aufgänge aus den Gassen
  mlRamp(0,20,2,0,1,4,0,.8,34,63,1,0,0);   // -> C
  mlRamp(0,30,27,0,-1,4,0,.8,34,63,1,0,0); // -> J
  mlRamp(0,12,30,1,0,4,0,.8,34,63,1,0,0);  // -> I
  mlRamp(0,1,28,0,-1,4,0,.8,34,63,1,0,0);  // -> G
  mlRamp(0,10,15,1,0,4,0,.8,34,63,1,0,0);  // -> E
  // Dach-Deko, Leuchtschilder, Mülltonnen
  for(const[x,y,l]of[[3.5,3.5,1],[16,3.5,2],[23,4,1],[4,14,2],[11.5,10.5,1],[24,14,2],[7,26,1],[15.5,20.5,2],[15,27.5,1],[27,24,1],[27.5,6.5,1],[22,13,2]])dc([115,265,117,266][(Math.round(x)+Math.round(y))%4],x,y,l,R(x*3+y));
  dc(131,24.5,2.6,1,3.14159);W(1,19,13,1,1,20);W(1,7,13,1,1,21);
  for(const[x,y]of[[11,7.5],[19.5,8],[8.5,18.6],[18.5,23.6],[20,29.6],[1.5,9]])dc(125,x,y,0,R(x));
  for(const[x,y]of[[10.5,1.5],[20,9.5],[30,18],[1.5,19],[10.5,23.5],[19.5,15.5]])mlLight(x,y,.9,4,.45);
  for(const[x,y,w,h,lv]of BL)mlLight(x+w/2,y+h/2,lv+.9,Math.max(w,h)*.7,.35);
  for(const[x,y,l]of[[3,6,1],[27,3,1],[8,27,1],[28,27,1]])mlPad(l,x,y,2);
  MP.ps.push([4,5,1],[15,4,2],[24,6,1],[5.5,12,2],[12,11,1],[26,12.5,2],[7,25,1],[14.5,20,2],[14,27,1],[25,23,1],[10.5,17,0],[20.5,9,0]);
  MP.es.push([10.5,1.5,0],[20.5,1.5,0],[1.5,8,0],[30,10,0],[10.5,30,0],[22,30,0],[1.5,19,0],[30,18,0],[18.5,16,0],[11,16.6,0]);});

 // Lava tut weh (Höllenhalle): Host prüft Spieler und Gegner
 let lavaT=0;
 const R0=window.render;window.render=function(){try{if(ML&&ML.LAVA&&cur===2&&mode==1){lavaT-=dt;if(lavaT<=0){lavaT=.25;const hurt=o=>{const c=(o.y|0)*N+(o.x|0);return ML.LAVA[c]&&(o.z||0)<.08};
   for(const p of players)if(p.on&&p.al&&hurt(p)){hurtP(p,9);if(p===me&&typeof hurtSnd=='function')hurtSnd()}for(const e of E)if(!e.dead&&hurt(e))hurtE(e,12,-1,{x:e.x,y:e.y})}}}catch(e){}return R0.apply(this,arguments)};
})();
