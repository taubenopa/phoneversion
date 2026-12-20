// TAUBENGAME - Karte 6 "Präsidentenstraße" (Dortmund), nach Satellitenbild und Straßenansicht nachgebaut.
// 72 x 72 Felder, 5 Etagen. Norden oben: Kaiserstraße mit Verkehr, dann die Doppelgasse mit Mittelstreifen,
// der Hof an Nr. 9, der Grünstreifen bis zur Davidisstraße mit Park. Westlich die Walderseehalle (begehbar).
// Nr. 7 ist begehbar: Treppenhaus bis in den 4. Stock, dort die leergeräumte Wohnung "Hoppek".
(function(){
 const MI=6,NL=5,N2=72;
 let sd=6;const RND=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const cv=(f,w,h)=>{const c=document.createElement('canvas');c.width=w||64;c.height=h||64;const g=c.getContext('2d');if(f)f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const txt=(g,t,x,y,sz,col,glow)=>{g.font='bold '+sz+'px sans-serif';g.textAlign='center';g.textBaseline='middle';if(glow){g.shadowColor=glow;g.shadowBlur=5}g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 // Klinker: dunkelbraun, dünne Fugen
 const brick=(g,c0)=>{g.fillStyle='#2b1d18';g.fillRect(0,0,64,64);const C=c0||['#4a2e24','#553328','#432820','#5c3a2c','#3e261f'];for(let y=0;y<64;y+=4)for(let x=(y/4&1)*4-8;x<64;x+=9){g.fillStyle=C[RND()*C.length|0];g.fillRect(x,y,8,3)}noise(g,120,.1,.03)};
 const banded=g=>{brick(g);for(let y=2;y<64;y+=8){g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,y+5,64,2);g.fillStyle='rgba(255,220,190,.06)';g.fillRect(0,y,64,1)}};   // Bandklinker im Erdgeschoss
 const win=(g,x,y,w,h,n)=>{g.fillStyle='#e9e9e4';g.fillRect(x-2,y-2,w+4,h+4);g.fillStyle='#24303a';g.fillRect(x,y,w,h);g.fillStyle='rgba(170,200,220,.35)';g.fillRect(x+1,y+1,w*.4,h*.5);g.fillStyle='#e9e9e4';for(let k=1;k<(n||2);k++)g.fillRect(x+w*k/(n||2)-1,y,2,h);g.fillRect(x,y+h*.3,w,2);g.fillStyle='#8a8a86';g.fillRect(x-3,y+h+2,w+6,2)};

 // ---------------- Wände ----------------
 T(1,g=>{brick(g);win(g,14,16,36,30,3)});                       // Klinker mit Fenster
 T(2,g=>brick(g));                                               // Klinker ohne Fenster
 T(3,g=>{banded(g);win(g,16,14,32,22,2);g.fillStyle='#1a1210';g.fillRect(24,50,16,8)});   // Erdgeschoss gebändert, Kellerfenster
 T(5,g=>{g.fillStyle='#d9d3c4';g.fillRect(0,0,64,64);noise(g,300,.06,.05);win(g,18,14,28,34,2);g.fillStyle='#c4bdac';g.fillRect(0,60,64,4)});   // Altbau hell
 T(6,g=>{g.fillStyle='#9fb6cc';g.fillRect(0,0,64,64);for(const[x,w,c]of[[0,22,'#cfc8b8'],[42,22,'#d8d0c2']]){g.fillStyle=c;g.fillRect(x,6,w,58);for(let y=10;y<56;y+=10)for(let k=x+3;k<x+w-3;k+=6){g.fillStyle='#4a5560';g.fillRect(k,y,3,5)}}g.fillStyle='#5a5c60';g.fillRect(22,44,20,20);g.fillStyle='#3a3c40';g.fillRect(28,44,8,20)});   // Blick in die Steinmetzstraße
 const SHOP=[['KIOSK','#1f6fb2'],['BÄCKEREI','#b8862b'],['PIZZA','#b3242a'],['FRISEUR','#2b2b2e'],['SPÄTI','#2f8f4e']];
 SHOP.forEach(([t,c],k)=>T(7+k,g=>{g.fillStyle='#d9d3c4';g.fillRect(0,0,64,64);noise(g,200,.06,.05);g.fillStyle=c;g.fillRect(0,4,64,12);g.fillStyle='#24303a';g.fillRect(6,22,52,38);g.fillStyle='rgba(170,200,220,.3)';g.fillRect(8,24,20,20);txt(g,t,32,10,9,'#fff')}));
 T(12,g=>{g.fillStyle='#c9bfa2';g.fillRect(0,0,64,64);noise(g,300,.06,.05);for(let y=0;y<64;y+=8){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,y,64,1)}});   // Walderseehalle Wand
 T(13,g=>{g.fillStyle='#c9bfa2';g.fillRect(0,0,64,64);noise(g,300,.06,.05);g.fillStyle='#e9e9e4';g.fillRect(4,10,56,30);g.fillStyle='#2c3a44';g.fillRect(6,12,52,26);for(let x=6;x<58;x+=13){g.fillStyle='#e9e9e4';g.fillRect(x,12,2,26)}});   // Hallenfenster
 T(14,g=>{g.fillStyle='#2d5a26';g.fillRect(0,0,64,64);for(let k=0;k<600;k++){g.fillStyle=RND()<.5?'#3b7232':'#20441b';g.fillRect(RND()*64|0,RND()*64|0,2,2)}});   // Hecke
 T(15,g=>{g.fillStyle='#e8e4dc';g.fillRect(0,0,64,64);noise(g,200,.03,.03);g.fillStyle='#d8d2c6';g.fillRect(0,58,64,6)});   // Putz innen
 T(16,g=>{g.fillStyle='#d9cfb4';g.fillRect(0,0,64,64);noise(g,200,.04,.03);g.fillStyle='#7a5a3a';g.fillRect(0,40,64,24);g.fillStyle='#5a3f28';g.fillRect(0,40,64,2);g.fillStyle='#f4f0e6';g.fillRect(50,30,5,7)});   // Treppenhaus-Wand
 T(17,g=>{g.fillStyle='#d9cfb4';g.fillRect(0,0,64,64);noise(g,200,.04,.03);g.fillStyle='#7a5a3a';g.fillRect(0,40,64,24);g.fillStyle='#5a3f28';g.fillRect(0,40,64,2);
  g.fillStyle='#8a6a2a';g.fillRect(14,14,36,12);g.fillStyle='#d9b45a';g.fillRect(15,15,34,10);g.fillStyle='#2a1a0a';g.font='bold 8px serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Hoppek',32,20);
  g.fillStyle='#ece8dc';g.fillRect(28,29,8,8);g.fillStyle='#9a9a94';g.beginPath();g.arc(32,33,2.5,0,7);g.fill()});   // Klingel mit Namensschild
 T(18,g=>{brick(g);g.fillStyle='#e9e9e4';g.fillRect(22,4,20,56);g.fillStyle='#2c3640';g.fillRect(24,6,16,52);g.fillStyle='#e9e9e4';for(let y=6;y<58;y+=13)g.fillRect(24,y,16,2)});   // Treppenhausfenster (Band)
 T(19,g=>{brick(g,['#6e4434','#7a4c3a','#663e30','#7f5240']);win(g,16,16,32,28,2)});   // Rückseiten / Randhäuser
 T(20,g=>{g.fillStyle='#8f949a';g.fillRect(0,0,64,64);for(let y=6;y<64;y+=6){g.fillStyle='#7a7f86';g.fillRect(4,y,56,2)}g.fillStyle='#55595f';g.fillRect(0,0,64,5)});   // Garagentor
 T(21,g=>{brick(g);g.fillStyle='#14161b';g.fillRect(6,18,52,36);g.fillStyle='rgba(255,200,120,.25)';g.fillRect(8,20,48,32)},g=>{g.fillStyle='rgba(255,60,60,.95)';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText('SPORTSBAR',32,12)});
 T(22,g=>{g.fillStyle='#8a8780';g.fillRect(0,0,64,64);noise(g,500,.1,.06);const C=['#3a6ad8','#d8d8d8','#1a1a1a','#c83a8a','#3ab86a'];for(let k=0;k<6;k++){g.strokeStyle=C[RND()*C.length|0];g.lineWidth=2;g.beginPath();let x=RND()*64,y=10+RND()*40;g.moveTo(x,y);for(let j=0;j<5;j++){x+=RND()*14-4;y+=RND()*12-6;g.lineTo(x,y)}g.stroke()}});   // Mauer mit Graffiti
 T(23,g=>{g.fillStyle='#e2ddd0';g.fillRect(0,0,64,64);g.fillStyle='#b98a52';g.fillRect(0,34,64,30);for(let x=0;x<64;x+=8){g.fillStyle='#a5783f';g.fillRect(x,34,1,30)}});   // Hallenwand innen
 T(24,g=>{g.fillStyle='#e2ddd0';g.fillRect(0,0,64,64);g.fillStyle='#b98a52';for(let x=6;x<64;x+=14)g.fillRect(x,6,4,58);for(let y=10;y<64;y+=7)g.fillRect(0,y,64,2)});   // Sprossenwand
 T(25,g=>{banded(g);g.fillStyle='#b08a3a';g.fillRect(20,14,24,34);g.fillStyle='#d9b45a';g.fillRect(22,16,20,30);for(let k=0;k<6;k++){g.fillStyle='#ece8dc';g.fillRect(24,18+k*4.6,12,3);g.fillStyle='#777';g.fillRect(37,18+k*4.6,3,3)}g.fillStyle='#2a1a0a';g.font='bold 3px sans-serif';g.textAlign='left';g.fillText('Hoppek',24.5,20.5)});   // Klingelbrett Nr. 7
 T(26,g=>{brick(g);g.fillStyle='#e9e9e4';g.fillRect(0,40,64,6);g.fillStyle='#24303a';g.fillRect(14,8,36,24);g.fillStyle='#1e4a8a';g.fillRect(26,50,12,10);txt(g,'7',32,55,9,'#fff')});   // Sturz über Haustür 7
 T(27,g=>{g.fillStyle='#e9eef0';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=0;x<64;x+=8){g.fillStyle='#cfd6da';g.fillRect(x,y,8,1);g.fillRect(x,y,1,8)}});   // Fliesen Küche
 // Haustüren mit Hausnummer
 const door=n=>g=>{banded(g);g.fillStyle='#e9e9e4';g.fillRect(16,8,32,56);g.fillStyle='#f4f2ec';g.fillRect(19,12,26,52);g.fillStyle='#24303a';g.fillRect(22,15,20,22);g.fillStyle='#c9a13a';g.fillRect(40,40,3,6);g.fillStyle='#55555a';g.fillRect(12,4,40,4);g.fillStyle='#1e4a8a';g.fillRect(50,14,12,10);txt(g,''+n,56,19,8,'#fff')};
 for(const n of[1,2,3,4,5,6,8,9,10,11,12,13,14,15])T(100+n,door(n));
 // Schriftzug Walderseehalle über 8 Felder
 {const W=8*64,big=cv(g=>{g.fillStyle='#c9bfa2';g.fillRect(0,0,W,64);g.fillStyle='rgba(0,0,0,.06)';for(let y=0;y<64;y+=8)g.fillRect(0,y,W,1);g.fillStyle='#2b4a7a';g.font='bold 30px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('WALDERSEEHALLE',W/2,34)},W,64);
  for(let k=0;k<8;k++)TEX[28+k]=[cv(g=>g.drawImage(big,-k*64,0)),null]}
 // ---------------- Böden ----------------
 T(40,g=>{g.fillStyle='#77756f';g.fillRect(0,0,64,64);for(let r=0;r<10;r++)for(let a=0;a<14;a++){const cx=32+(a-7)*6+(r&1)*3,cy=r*7;g.fillStyle=['#8a8780','#6c6a64','#7f7c75','#9a968e'][RND()*4|0];g.fillRect(cx,cy,5,5)}noise(g,200,.12,.04)});   // Kopfsteinpflaster
 T(41,g=>{g.fillStyle='#8c8b86';g.fillRect(0,0,64,64);noise(g,400,.06,.05);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,31,64,1);g.fillRect(31,0,1,64)});   // Gehweg
 T(42,g=>{g.fillStyle='#4a4b4e';g.fillRect(0,0,64,64);noise(g,900,.12,.06)});   // Asphalt
 T(43,g=>{g.fillStyle='#4a4b4e';g.fillRect(0,0,64,64);noise(g,900,.12,.06);g.fillStyle='#e8e8e0';for(let x=4;x<64;x+=32)g.fillRect(x,0,16,2)});   // Asphalt mit Strich
 T(44,g=>{g.fillStyle='#4e7a34';g.fillRect(0,0,64,64);for(let k=0;k<500;k++){g.fillStyle=RND()<.5?'#5c8c3e':'#3f6a2a';g.fillRect(RND()*64|0,RND()*64|0,1,2)}for(let k=0;k<30;k++){g.fillStyle='#a8945a';g.fillRect(RND()*64|0,RND()*64|0,2,1)}});   // Rasen
 T(45,g=>{g.fillStyle='#a5a39c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*8;x<64;x+=16){g.fillStyle='#b2afa7';g.fillRect(x+1,y+1,14,6)}});   // Parkfläche hell
 T(46,g=>{g.fillStyle='#b8b2a4';g.fillRect(0,0,64,64);for(let k=0;k<400;k++){g.fillStyle=['#8a8478','#d8d2c4','#6a6458'][RND()*3|0];g.fillRect(RND()*64|0,RND()*64|0,1,1)}});   // Terrazzo
 T(47,g=>{g.fillStyle='#b48a5a';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='#9c7448';g.fillRect(0,y,64,1);g.fillStyle='#a07a4c';g.fillRect((y*7)%64,y,1,8)}});   // Laminat
 T(48,g=>{g.fillStyle='#d8d8d4';g.fillRect(0,0,64,64);for(let k=0;k<64;k+=16){g.fillStyle='#b4b4ae';g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Fliesen
 T(49,g=>{g.fillStyle='#c89a5e';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=6){g.fillStyle='#b88a50';g.fillRect(x,0,1,64)}g.fillStyle='#e8e8e8';g.fillRect(0,0,64,1);g.fillStyle='#d03a3a';g.fillRect(0,32,64,1)});   // Hallenboden
 T(50,g=>{g.fillStyle='#4a4b4e';g.fillRect(0,0,64,64);noise(g,600,.12,.06);g.fillStyle='#ecece4';for(let x=2;x<64;x+=16)g.fillRect(x,0,9,64)});   // Zebrastreifen
 T(51,g=>{g.fillStyle='#c9b48a';g.fillRect(0,0,64,64);noise(g,900,.12,.08)});   // Sand
 T(53,g=>{g.fillStyle='#6a6862';g.fillRect(0,0,64,64);noise(g,1200,.18,.1)});   // Flachdach
 // ---------------- Decken ----------------
 T(60,g=>{g.fillStyle='#ecebe6';g.fillRect(0,0,64,64);noise(g,100,.03,.03)},g=>{g.fillStyle='rgba(255,240,200,.9)';g.beginPath();g.arc(32,32,3,0,7);g.fill()});   // Zimmerdecke mit Glühbirne
 T(61,g=>{g.fillStyle='#dcd6c8';g.fillRect(0,0,64,64);noise(g,100,.03,.03)},g=>{g.fillStyle='rgba(255,250,230,.85)';g.fillRect(24,24,16,16)});
 T(62,g=>{g.fillStyle='#7a7e84';g.fillRect(0,0,64,64);g.fillStyle='#5a5e64';for(let x=0;x<64;x+=16)g.fillRect(x,0,3,64)},g=>{g.fillStyle='rgba(255,255,245,.9)';g.fillRect(6,28,52,6)});

 // ---------------- 3D-Modelle ----------------
 const EM=(r,gg,b)=>{const a=[r,gg,b];a.e=1;return a};const M=MODELS;
 M.tonnen=()=>{const m=MB();[[40,90,200],[40,90,200],[235,200,40],[120,80,50],[35,35,38]].forEach((c,k)=>{const u=-.72+k*.36;m.bx(u-.15,u+.15,-.18,.18,0,.55,c,{top:shadeC(c,.85)});m.bx(u-.16,u+.16,-.2,.2,.55,.59,shadeC(c,.7));m.cy(u-.1,.19,.06,.05,.03,6,[20,20,20],'v')});return m.F};
 M.laden=()=>{const m=MB();m.bx(-.18,.18,-.12,.12,0,1.25,[235,238,240],{top:[200,204,208]});m.bx(-.18,.18,-.121,.12,1.0,1.25,[60,170,80]);m.decV(-.122,-1,-.1,.1,.75,.95,EM(80,220,120));m.decV(-.123,-1,-.03,.04,.8,.92,EM(255,255,255));m.cy(.2,0,.6,.03,.4,6,[30,30,30]);return m.F};   // Ladesäule
 M.vschild=(kind)=>{const m=MB(),p=[180,184,190];m.cy(0,0,0,.03,1.7,6,p);if(kind==0){m.cy(0,-.035,1.45,.22,.01,14,[200,20,30],'v');m.decV(-.046,-1,-.15,.15,1.41,1.49,[250,250,250])}
  else if(kind==1){m.bx(-.18,.18,-.035,-.025,1.3,1.66,[30,80,170]);m.decV(-.036,-1,-.08,.08,1.38,1.58,[250,250,250])}else{m.bx(-.35,.35,-.035,-.025,1.55,1.7,[30,80,170]);m.decV(-.036,-1,-.32,.32,1.58,1.67,[245,245,245])}return m.F};
 M.bake=()=>{const m=MB();for(let k=0;k<5;k++)m.bx(-.6,.6,-.03,.03,.25+k*.12,.31+k*.12,k%2?[240,240,240]:[210,30,30]);for(const u of[-.55,.55]){m.bx(u-.03,u+.03,-.03,.03,0,.9,[240,240,240]);m.bx(u-.12,u+.12,-.2,.2,0,.08,[30,30,30])}m.cy(-.45,-.04,.95,.07,.04,8,EM(255,200,30),'v');m.cy(.45,-.04,.95,.07,.04,8,EM(255,200,30),'v');return m.F};
 M.hecke=()=>{const m=MB(),G=[[45,95,38],[55,115,45]];m.bx(-.5,.5,-.14,.14,0,.5,G[0],{top:G[1]});return m.F};
 M.stein=()=>{const m=MB();m.bx(-.18,.2,-.13,.15,0,.22,[176,150,110],{top:[196,170,128]});return m.F};
 M.schaukel=()=>{const m=MB(),k=[200,60,40];for(const u of[-1,1]){m.bx(u-.04,u+.04,-.45,-.4,0,1.6,k);m.bx(u-.04,u+.04,.4,.45,0,1.6,k)}m.bx(-1,1,-.04,.04,1.55,1.62,k);for(const u of[-.45,.45]){m.bx(u-.01,u+.01,-.01,.01,.45,1.55,[150,150,150]);m.bx(u-.18,u+.18,-.1,.1,.42,.46,[30,30,30])}return m.F};
 M.rutsche=()=>{const m=MB();m.bx(-1,-.6,-.3,.3,0,1.2,[60,130,200]);m.bx(-1,-.6,-.3,.3,1.2,1.25,[230,190,40]);m.fr([-.6,1,-.25,.25],[-.6,1,-.25,.25],0,.06,[230,190,40]);const s=m.F[m.F.length-5];for(let k=0;k<6;k++){const u=-.6+k*.27;m.bx(u,u+.27,-.25,.25,1.15-k*.2,1.22-k*.2,[230,190,40])}return m.F};
 M.vordach=()=>{const m=MB();m.bx(-.05,.38,-.55,.55,.93,.99,[200,200,196],{top:[180,180,176]});return m.F};
 M.matratze=()=>{const m=MB();m.bx(-.95,.95,-.45,.45,0,.18,[230,226,214],{top:[240,236,226]});return m.F};
 M.matte=()=>{const m=MB();m.bx(-.6,.6,-.4,.4,0,.12,[40,80,170],{top:[50,95,190]});return m.F};
 M.leiter=()=>{const m=MB(),k=[170,174,180];for(const v of[-.2,.2])m.fr([-.35,-.3,v-.02,v+.02],[-.05,0,v-.02,v+.02],0,1.4,k);for(let z=.2;z<1.4;z+=.25){const u=-.33+z*.21;m.bx(u,u+.04,-.2,.2,z,z+.03,k)}return m.F};
 const NEWM={300:'tonnen',301:'laden',302:()=>M.vschild(0),303:()=>M.vschild(1),304:'bake',305:'hecke',306:'stein',307:'schaukel',308:'rutsche',309:'vordach',311:'matratze',312:'matte',313:'leiter',314:()=>M.vschild(2)};
 const HIT={300:{hl:.9,hw:.22},301:{r:.2},302:{r:.05},303:{r:.05},304:{hl:.6,hw:.12},305:{hl:.5,hw:.15},306:{r:.18},307:{hl:1.05,hw:.48},308:{hl:1,hw:.3},309:{r:.001,nc:1},311:{hl:.95,hw:.45},312:{r:.001,nc:1},313:{hl:.3,hw:.22},314:{r:.05}};
 const blank=cv(null,4,4);
 for(const k in HIT){const t=+k,f=NEWM[t];MODFOR[t]=typeof f=='function'?f:()=>M[f]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:blank,z:0,m3:1}}
 Object.assign(BIGB,{307:1,308:1});

 // ---------------- Karte ----------------
 MAPS[MI]={nm:'Präsidentenstraße',n:N2,ml:1,bt:1,es:[],ps:[],jp:[],o:{sky:0,fog:.03},lights:[],b(){
  sd=6;const L=mlInit(NL);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  Object.assign(L,{TOPDEF:53,CEILDEF:60,ROOFT:53,EDGE:41,WALLTOP:53,amb:.46,sun:1.0});
  const MP=MAPS[MI],ES=MP.es,PS=MP.ps;ES.length=0;PS.length=0;
  const W=mlWall,P=mlPart,S=mlSlab,H=mlHole,F=mlFloor,C=mlCeil,CL=mlClear;
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});const li=(x,y,z,r,s)=>mlLight(x,y,z,r,s);
  const B=new Uint8Array(N2*N2);   // Gebäudeart je Feld: 1 Wohnblock (Klinker), 2 Altbau, 3 Rand/Rückseite, 4 Halle, 5 Garage
  const BH=new Uint8Array(N2*N2);  // Höhe in Etagen
  const bld=(x,y,w,h,k,lv)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){B[j*N2+i]=k;BH[j*N2+i]=lv}};
  const isB=(x,y)=>x<0||y<0||x>=N2||y>=N2||B[y*N2+x]>0;

  // --- Grund ---
  F(0,0,0,N2,N2,41);
  // Kaiserstraße
  F(0,0,2,N2,1,41);F(0,0,3,N2,1,42);F(0,0,4,N2,1,42);F(0,0,5,N2,1,43);F(0,0,6,N2,1,44);F(0,0,7,N2,1,42);F(0,0,8,N2,1,43);F(0,0,9,N2,1,42);F(0,0,10,N2,2,41);
  F(0,31,1,3,1,42);for(const x of[31,32,36,37])F(0,x,10,1,1,50);F(0,34,6,2,1,50);for(const y of[4,5,7,8])F(0,34,y,2,1,50);
  // Gassen, Mittelstreifen, Hof
  F(0,31,11,2,19,40);F(0,36,11,2,19,40);F(0,33,12,2,18,45);F(0,35,12,1,18,44);
  F(0,27,30,13,9,40);
  F(0,28,39,2,20,40);F(0,30,39,1,20,44);F(0,31,39,6,20,44);F(0,37,39,1,20,45);F(0,38,30,2,29,42);
  // Davidisstraße und Süden
  F(0,0,59,N2,1,45);F(0,0,60,N2,2,42);F(0,23,63,2,8,42);F(0,44,63,2,8,42);F(0,25,63,19,8,44);F(0,33,66,4,3,51);
  // Höfe und Grün
  F(0,1,17,24,13,44);F(0,1,30,20,23,44);F(0,19,30,2,23,41);F(0,44,17,27,34,44);F(0,51,67,20,4,44);F(0,10,30,3,1,41);

  // --- Gebäude ---
  for(let x=0;x<N2;x++){bld(x,0,1,2,2,5)}                        // Altbauten nördlich der Kaiserstraße
  for(let x=31;x<=33;x++)bld(x,1,1,1,0,0);
  bld(0,0,1,N2,3,5);bld(N2-1,0,1,N2,3,5);bld(0,N2-1,N2,1,3,5);   // Ränder
  bld(1,12,29,5,1,5);bld(25,17,5,13,1,5);bld(21,30,6,23,1,5);bld(21,53,6,5,1,2);   // Westblock (L), Südteil, Anbau
  bld(39,12,32,5,1,5);bld(39,17,5,13,1,5);bld(41,30,5,28,1,5);   // Ostblock
  bld(8,53,13,5,1,4);bld(47,51,16,7,1,4);bld(63,51,8,7,1,4);    // an der Davidisstraße
  bld(1,63,16,4,3,4);bld(17,63,6,8,3,4);bld(46,63,5,8,3,4);bld(51,63,20,4,3,4);
  bld(60,40,10,4,5,1);                                           // Garagen
  // Wände setzen: Fassade außen, Putz innen (sieht man nur in ausgehöhlten Räumen)
  const SH=[7,8,9,10,11];
  for(let y=0;y<N2;y++)for(let x=0;x<N2;x++){const k=B[y*N2+x];if(!k)continue;const lv=BH[y*N2+x];const inner=isB(x-1,y)&&isB(x+1,y)&&isB(x,y-1)&&isB(x,y+1);
   for(let l=0;l<lv;l++){let t;if(inner)t=15;else if(k==1)t=l==0?3:((x+y)%5==0?2:1);else if(k==2)t=l==0?SH[((x/3)|0)%5]:5;else if(k==5)t=20;else t=19;W(l,x,y,1,1,t)}
   if(lv<=NL)S(lv,x,y,1,1,53,60)}
  for(const x of[31,32,33])for(let l=0;l<5;l++)W(l,x,0,1,1,6);
  // Walderseehalle: hohl, zwei Etagen hoch
  for(let l=0;l<2;l++){W(l,4,31,15,1,12);W(l,4,49,15,1,12);W(l,4,31,1,19,12);W(l,18,31,1,19,12)}S(2,4,31,15,19,53,62);F(0,5,32,13,17,49);
  for(let k=0;k<8;k++)W(1,7+k,31,1,1,35-k);   // Nordseite: von Norden gesehen läuft x nach links
  for(let y=33;y<48;y+=2){P(1,4,y,1,1,13,.25,.8,1,53);P(1,18,y,1,1,13,.25,.8,1,53)}
  for(let l=0;l<2;l++)W(l,5,35,13,1,23);CL(0,8,35,2,1);CL(0,14,35,2,1);CL(1,8,35,2,1);CL(1,14,35,2,1);   // Foyer-Wand
  P(0,10,31,2,1,12,0,.92);P(0,18,44,1,2,12,0,.92);W(0,5,40,1,4,24);W(0,17,40,1,4,24);
  // Haustüren (nur Nr. 7 ist offen)
  const DOORS=[[29,13,1],[29,18,3],[29,22,5],[26,31,9],[26,40,11],[26,46,13],[26,51,15],[39,14,2],[39,19,4],[39,24,6],[41,33,8],[41,41,10],[41,48,12],[41,54,14]];
  for(const[x,y,n]of DOORS){W(0,x,y,1,1,100+n);for(let l=1;l<5;l++)W(l,x,y,1,1,18)}
  for(const[x,y,n]of[...DOORS,[29,27,7]]){const e=x==29||x==26?1:-1;dc(309,x+(e>0?1:0),y+.5,0,e>0?0:3.14159)}
  // Durchgänge zu den Hinterhöfen (Torbögen im Erdgeschoss)
  CL(0,41,36,5,2);CL(0,21,44,6,2);F(0,41,36,5,2,41);F(0,21,44,6,2,41);li(43.5,37,.85,3,.5);li(23.5,45,.85,3,.5);
  // Sportsbar
  for(let x=48;x<52;x++)W(0,x,57,1,1,21);
  // Mauer am Park mit Graffiti
  for(let x=25;x<=43;x++)if(![30,31,38].includes(x))P(0,x,63,1,1,22,.7,1,0,41);

  // --- Nr. 7: Treppenhaus bis in den 4. Stock ---
  for(let l=0;l<5;l++){CL(l,26,23,3,6);if(l)S(l,26,23,3,6,46,61);else F(0,26,23,3,6,46)}
  C(0,26,23,3,6,61);S(5,26,23,3,6,53,61);
  for(let l=0;l<5;l++){W(l,26,22,3,1,16);W(l,26,29,3,1,16);W(l,25,23,1,6,16)}   // Wände des Treppenhauses (innen)
  P(0,29,27,1,1,26,0,.92);W(0,29,28,1,1,25);                     // Haustür mit Sturz, Klingelbrett
  for(let l=1;l<5;l++)P(l,29,25,1,2,18,.3,.9,1,53);                // Treppenhausfenster (echtes Glas)
  const ramp=(l,x,y,dy)=>{mlRamp(l,x,y,0,dy,4,0,.8,16,46,1,0,0);for(let k=-1;k<4;k++){H(l+1,x,y+dy*k,1,1);CL(l+1,x,y+dy*k,1,1)}};
  ramp(0,26,27,-1);ramp(1,27,24,1);ramp(2,26,27,-1);ramp(3,27,24,1);
  for(let l=0;l<5;l++)li(27.5,25.5,l+.85,3.2,.7);
  // 4. Stock: Wohnungstür und leergeräumte Wohnung "Hoppek"
  CL(4,26,13,3,9);S(4,26,13,3,9,47,60);F(4,26,18,3,4,48);
  CL(4,28,22,1,1);S(4,28,22,1,1,46,61);P(4,28,22,1,1,16,0,.92);W(4,27,22,1,1,17);W(4,26,22,1,1,16);
  W(4,26,17,1,1,15);W(4,28,17,1,1,15);                             // Trennwand Wohnzimmer / Küche (Durchgang in der Mitte)
  for(const x of[26,27,28])P(4,x,12,1,1,2,.3,.85,1,53);              // Fenster zur Kaiserstraße
  for(let y=13;y<=16;y++)P(4,29,y,1,1,2,.3,.85,1,53);                // Fenster zur Gasse
  for(let y=18;y<=21;y++){P(4,25,y,1,1,2,.3,.85,1,53);P(4,29,y,1,1,2,.3,.85,1,53)}
  for(let y=13;y<=16;y++)W(4,25,y,1,1,15);
  for(let y=18;y<=21;y++)if(y!=20)W(4,25,y,1,1,27);
  dc(311,27.3,13.5,4,0);dc(133,28.6,15.9,4,.3);dc(133,28.55,15.35,4,1.2);dc(133,28.6,15.6,4.44,.6);dc(313,26.3,16.45,4,0);dc(128,26.35,18.4,4,1.57);dc(133,27.7,20.6,4,.4);
  li(27.5,14.5,4.85,3.5,.65);li(27.5,19.5,4.85,3,.6);li(28.5,23.5,4.85,2.5,.5);

  // --- Ausstattung draußen ---
  // Kaiserstraße: Mittelstreifen, Parken, Baustelle an der Ecke
  for(let x=3;x<70;x+=6)if(x<30||x>39)dc(40,x+.5,6.5,0,0);for(let x=6;x<70;x+=6)dc(48,x+.5,6.5,0,0);
  for(let x=1.5;x<70;x+=2.1){if(x>28&&x<40)continue;if(RND()<.75)dc(41+(RND()*5|0),x,3.5,0,3.14159);if(RND()<.7)dc(41+(RND()*5|0),x+1,9.5,0,0)}
  for(let x=4;x<70;x+=8)dc(118,x,2.2,0,1.5708);for(let x=8;x<70;x+=10)dc(118,x,10.8,0,-1.5708);
  dc(304,29.9,10.4,0,1.5708);dc(304,30.3,11.6,0,0);dc(304,34.2,10.5,0,1.5708);dc(304,38.6,11.5,0,0);dc(245,26,10.8,0,0);
  // Mittelstreifen Nord: Parkplätze quer, Bäume, Ladesäule
  for(let y=12.8;y<29;y+=1.45){if(y>20&&y<22.5)continue;if(RND()<.8)dc(41+(RND()*5|0),34,y,0,RND()<.5?0:3.14159)}
  for(let y=14;y<29;y+=4)dc(40,35.5,y,0,0);dc(301,35.5,21.2,0,1.5708);dc(301,35.5,22,0,1.5708);
  // Hecken vor den Häusern
  const hedge=(x,y0,y1,skip)=>{for(let y=y0;y<y1;y+=1.0)if(!skip.some(s=>Math.abs(s+.5-(y+.5))<1))dc(305,x,y+.5,0,1.5708)};
  hedge(30.18,12,29,[13,18,22,27]);hedge(27.18,39,58,[40,44,46,51]);hedge(38.82,17,29,[19,24]);hedge(40.82,39,57,[41,48,54]);
  // Mülltonnen an den Eingängen
  for(const[x,y,r]of[[30.3,14.6,1.5708],[30.3,24.6,1.5708],[27.3,32.6,1.5708],[38.7,20.6,-1.5708],[40.7,35,-1.5708],[27.3,48,1.5708]])dc(300,x,y,0,r);
  // Hof an Nr. 9: Parken, Schild
  for(const[x,y]of[[29,31],[30.6,31],[32.2,31]])dc(41+(RND()*5|0),x,y,0,1.5708);for(const[x,y]of[[34,37.3],[35.6,37.3]])dc(41+(RND()*5|0),x,y,0,1.5708);dc(303,27.4,36.5,0,1.5708);dc(314,33,29.8,0,0);
  // Süd: Steine am Rasen, Laternen, Bäume, Parken an der Ostgasse
  for(let y=39.6;y<58;y+=1.25)if(Math.abs(y-44)>1.2&&Math.abs(y-52)>1.2)dc(306,30.5,y,0,y);
  dc(42,30.55,44,0,1.5708);dc(43,30.55,52,0,1.5708);for(const y of[41,49,57])dc(118,30.6,y,0,3.14159);
  for(const[x,y]of[[32,41],[35.5,42],[33.3,45.5],[32,49.5],[35.6,50],[33.6,54],[31.8,57],[35.5,57.5]])dc(40,x,y,0,0);for(const[x,y]of[[34,47.5],[32.6,52.5],[35,55]])dc(48,x,y,0,0);
  dc(122,36.3,45,0,1.5708);dc(122,36.3,52.5,0,1.5708);
  for(let y=39.8;y<58;y+=2.05){if(RND()<.82)dc(41+(RND()*5|0),37.5,y,0,1.5708)}
  dc(302,29,58.2,0,0);dc(302,31.5,11.5,0,3.14159);dc(245,40.3,44.5,0,1.5708);
  // Davidisstraße: Parken, Park mit Bank und Spielplatz
  for(let x=1.5;x<70;x+=2.1){if((x>26&&x<31)||(x>36&&x<41))continue;if(RND()<.7)dc(41+(RND()*5|0),x,59.5,0,0)}
  dc(122,27.6,62.4,0,0);dc(122,41.5,62.4,0,0);dc(307,33,65.2,0,0);dc(308,40,67.5,0,1.5708);for(const[x,y]of[[27,65.5],[28,69],[42,65],[37.5,69.5],[30,68]])dc(40,x,y,0,0);
  for(let x=5;x<70;x+=12)dc(118,x,62.6,0,-1.5708);
  // Hinterhöfe: Bäume, Büsche, Wäschestange, Fahrräder
  for(const[x,y]of[[4,20],[9,24],[14,19.5],[19,26],[6,28],[22,21],[2.5,36],[2.5,46],[20,51],[12,51.5],[48,20],[54,24],[60,19],[66,25],[50,32],[57,37],[64,33],[69,46],[49,46],[56,48],[66,48.5],[61,28]])dc(40,x,y,0,0);
  for(const[x,y]of[[11,18],[17,23],[52,28],[62,36],[47,40],[67,21]])dc(48,x,y,0,0);dc(245,20.2,40,0,1.5708);dc(245,46.5,26,0,0);
  // Walderseehalle innen
  dc(123,11,32.6,0,0);dc(123,11,47.4,0,3.14159);for(const y of[37,45])dc(122,5.6,y,0,-1.5708);dc(122,16.4,41,0,1.5708);dc(312,7,46,0,0);dc(312,15,46.3,0,.2);
  // --- Licht ---
  for(let y=34;y<48;y+=4)for(let x=7;x<17;x+=4)li(x,y,1.7,5,.6);li(11,33,.9,3,.5);
  // --- Spawnpunkte ---
  PS.push([33,34.5,0],[31.5,20,0],[36.5,25,0],[28.6,47,0],[33.8,43.5,0],[38.5,50,0],[27.5,26.5,0],[27.5,15,4],[28.5,25.5,2],[11,40,0],[52,24,0],[12,22,0],[10,61,0],[56,61,0]);
  ES.push([1.5,2.5,0],[70.5,10.5,0],[1.5,10.5,0],[70,2.5,0],[1.5,60.5,0],[70.5,61,0],[23.5,69,0],[44.5,69,0],[34,69.5,0],[5,22,0],[60,22,0],[60,47,0],[11,45,0],[2,40,0],[32,1.5,0],[20,45,0],[46.5,45,0],[14,61,0]);
 }};
 const sel=document.getElementById('mp');if(sel)for(const o of sel.options)if(+o.value===MI){o.textContent='Präsidentenstraße';o.removeAttribute('data-en')}

 // ================= Verkehr auf der Kaiserstraße =================
 // Je Spur einige Autos, zeitgesteuert (alle Spieler sehen dasselbe). Wer auf der Fahrbahn steht, wird angefahren.
 const LANES=[{y:4.5,dir:-1,v:7.5,cars:[{t:42,o:0},{t:45,o:5.2},{t:43,o:11}],per:16},{y:5.5,dir:-1,v:9,cars:[{t:44,o:2},{t:41,o:9}],per:13},
  {y:7.5,dir:1,v:8.5,cars:[{t:41,o:1},{t:43,o:7.5}],per:14},{y:8.5,dir:1,v:7,cars:[{t:45,o:3},{t:42,o:9.5},{t:44,o:13}],per:17}];
 const DYN=[];
 function place(k,F,x,y,yaw){let d=k.d;if(!d){d=k.d={x,y,z:0,t:k.t,r:yaw,moving:1};d.o={d,k:'m',F:[],hl:.82,hw:.38,ca:1,sa:0,z0:0};DYN.push(k)}
  const co=Math.cos(yaw),si=Math.sin(yaw);let hz=0;
  d.o.M=F.map(f=>{const v=f.v.map(w=>[x+w[0]*co-w[1]*si,y+w[0]*si+w[1]*co,w[2]]);const a=v[0],b=v[1],q=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=q[0]-a[0],wy=q[1]-a[1],wz=q[2]-a[2];
   let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const l=Math.hypot(...n)||1;n=n.map(c=>c/l);let cx=0,cy=0,cz=0;for(const w of v){cx+=w[0];cy+=w[1];cz+=w[2];if(w[2]>hz)hz=w[2]}return{v,c:f.c,e:f.e,n,cx:cx/v.length,cy:cy/v.length,cz:cz/v.length}});
  d.x=x;d.y=y;d.r=yaw;d.o.x=x;d.o.y=y;d.o.h=hz;if(DECO.indexOf(d)<0)DECO.push(d)}
 const hide=k=>{if(k.d){const i=DECO.indexOf(k.d);if(i>=0)DECO.splice(i,1)}};
 const FC={};let snd=null;
 function engine(lv){if(typeof muted!='undefined'&&muted)return;try{if(!snd){ac();const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=220;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(mst);s.start();snd={g}}
  snd.g.gain.setTargetAtTime(lv,AC.currentTime,.1)}catch(e){}}
 function tick(){
  if(!ML||cur!==MI){if(DYN.length){for(const k of DYN){hide(k);k.d=null}DYN.length=0}if(snd)engine(0);return}
  const now=Date.now()/1000,span=N2+12;let near=0;
  for(const L of LANES)for(const c of L.cars){const s=((now+c.o)%L.per+L.per)%L.per,d=s*L.v;if(d>span){hide(c);continue}
   const x=L.dir>0?-6+d:N2+6-d;if(!FC[c.t])FC[c.t]=MODFOR[c.t]();place(c,FC[c.t],x,L.y,L.dir>0?0:Math.PI);
   const dd=Math.hypot(me.x-x,me.y-L.y);near=Math.max(near,.2/(1+dd*dd*.03));
   const hit=o=>Math.abs(o.x-x)<.95&&Math.abs(o.y-L.y)<.55&&(o.z||0)<.9;
   if(mode==1){const tm=performance.now();for(const p of players)if(p.on&&p.al&&hit(p)&&!(p._car>tm)){p._car=tm+1200;hurtP(p,45);if(typeof tone=='function'&&p===me)tone(420,400,.4,'square',.08)}
    for(const e of E)if(!e.dead&&hit(e))hurtE(e,90,-1,{x:e.x,y:e.y})}
   if(hit(me)){const ny=L.y+(me.y>=L.y?.75:-.75);if(typeof can!='function'||can(me.x,ny,.2,me.z||0))me.y=ny}}
  engine(near)}
 const R0=window.render;window.render=function(){try{tick()}catch(e){if(typeof ERRS!='undefined'&&ERRS.length<20)ERRS.push('Präsi: '+e.message)}return R0.apply(this,arguments)};
})();
