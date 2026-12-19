// TAUBENGAME - Karte "Taubenstudios": riesige Nachtkarte mit echten Stockwerken (Mehrstockwerk-Engine js/ml.js)
// Studio-Gebaeude (3 Etagen + Dach) mit Live-Raum ueber zwei Etagen, Regieraeumen, Gesangskabinen, Podcast-Studio,
// Hall of Fame, Beat-Labor, Mastering, Lounge mit DJ-Pult; Treppenhaus, Feuertreppe; riesiges Parkhaus mit 4 Decks und Rampen;
// Strasse mit Autos, Laternen, Bushaltestelle; Hinterhof mit Basketballplatz; Spaeti mit Tankstelle.
// Fenster kann man zerschiessen und rausspringen. Super-Sprungfelder auf den Daechern verbinden Parkhaus und Studio.
(function(){
 const RND=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(1234567);
 const cv=(f)=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);return c};
 const noise=(g,n,a,b,col)=>{for(let k=0;k<n;k++){g.fillStyle=col||(RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')');g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const TEX={};   // id -> [Leinwand, Leuchtebene]
 const T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 const glowTxt=(g,t,x,y,sz,col)=>{g.font='bold '+sz+'px monospace';g.textAlign='center';g.textBaseline='middle';g.shadowColor=col;g.shadowBlur=6;g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0;g.fillStyle='#fff';g.globalAlpha=.7;g.fillText(t,x,y);g.globalAlpha=1};
 // ---------- Waende ----------
 T(1,g=>{g.fillStyle='#7d7f84';g.fillRect(0,0,64,64);noise(g,500,.12,.06);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,31,64,1);g.fillRect(31,0,1,64)});   // Beton
 T(2,g=>{g.fillStyle='#3b2522';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=['#5a2f28','#4c2823','#62352c','#51302a'][RND()*4|0];g.fillRect(x+1,y+1,14,6)}}noise(g,300,.15,.04)});   // dunkler Backstein
 T(3,g=>{g.fillStyle='#2b2e35';g.fillRect(0,0,64,64);g.fillStyle='#22252b';g.fillRect(0,0,2,64);g.fillRect(32,0,2,64);g.fillStyle='#363a42';g.fillRect(2,0,1,64);g.fillRect(34,0,1,64);noise(g,200,.1,.04)});   // Fassadenplatten
 T(4,g=>{g.fillStyle='#cfcbc2';g.fillRect(0,0,64,64);noise(g,300,.05,.05);g.fillStyle='#8e8a82';g.fillRect(0,60,64,4)});   // Putz mit Sockelleiste
 const foam=(c1,c2)=>g=>{g.fillStyle=c1;g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=0;x<64;x+=8){const q=g.createLinearGradient(x,y,x+8,y+8);q.addColorStop(0,c2);q.addColorStop(1,c1);g.fillStyle=q;g.beginPath();g.moveTo(x+4,y);g.lineTo(x+8,y+4);g.lineTo(x+4,y+8);g.lineTo(x,y+4);g.fill()}};
 T(5,foam('#2a2b2f','#55575d'));T(6,foam('#2a1838','#6b3c8f'));   // Akustikschaum grau / lila
 T(7,g=>{g.fillStyle='#2d1e14';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=6){g.fillStyle=['#8a5a35','#9a6a40','#7a4e2e'][x/6%3];g.fillRect(x,0,4,64);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+3,0,1,64)}});   // Holz-Diffusor
 T(8,g=>{g.fillStyle='#141418';g.fillRect(0,0,64,64);noise(g,200,.2,.03);g.fillStyle='#08080a';g.fillRect(0,54,64,2)},g=>{g.fillStyle='#ff2bd6';g.fillRect(0,55,64,1)});   // schwarzer Stoff mit LED-Leiste
 T(9,g=>{g.fillStyle='#1c1a17';g.fillRect(0,0,64,64);for(const[x,y]of[[4,6],[34,6],[4,36],[34,36]]){g.fillStyle='#0c0c0c';g.fillRect(x,y,26,24);g.fillStyle='#d4af37';g.beginPath();g.arc(x+13,y+11,9,0,7);g.fill();g.fillStyle='#8a6d1f';g.beginPath();g.arc(x+13,y+11,3,0,7);g.fill();g.fillStyle='#f2e3a1';g.fillRect(x+3,y+21,20,1)}},
  g=>{for(const[x,y]of[[4,6],[34,6],[4,36],[34,36]]){g.fillStyle='rgba(255,215,110,.35)';g.fillRect(x+8,y+5,4,2)}});   // goldene Schallplatten
 // Neonschrift TAUBENSTUDIOS ueber 7 Felder (je 2 Buchstaben)
 const NEON='TAUBENSTUDIOS ';for(let k=0;k<7;k++){const t=NEON.substr(k*2,2);T(10+k,g=>{g.fillStyle='#111216';g.fillRect(0,0,64,64);noise(g,120,.2,.02)},g=>{glowTxt(g,t[0],18,32,34,'#ff2bd6');glowTxt(g,t[1]||'',46,32,34,'#ff2bd6')})}
 T(17,g=>{g.fillStyle='#86888c';g.fillRect(0,0,64,64);noise(g,400,.12,.05);for(let x=-8;x<64;x+=16){g.fillStyle='#e0b31a';g.beginPath();g.moveTo(x,64);g.lineTo(x+8,52);g.lineTo(x+16,52);g.lineTo(x+8,64);g.fill()}g.fillStyle='#1b1b1b';g.fillRect(0,50,64,2)});   // Parkhauswand mit Warnstreifen
 T(18,g=>{g.fillStyle='#9a9c9f';g.fillRect(0,0,64,64);noise(g,300,.1,.05);for(let y=40;y<64;y+=8){g.fillStyle=(y/8&1)?'#e0b31a':'#1b1b1b';g.fillRect(0,y,64,8)}});   // Saeule
 for(let k=0;k<4;k++)T(19+k,g=>{g.fillStyle='#86888c';g.fillRect(0,0,64,64);noise(g,300,.12,.05);g.fillStyle='#1b4fa8';g.fillRect(10,8,44,30);g.fillStyle='#fff';g.font='bold 22px monospace';g.textAlign='center';g.fillText('P'+k,32,32)},
  g=>{g.fillStyle='rgba(120,180,255,.5)';g.fillRect(10,8,44,2)});   // Deckschilder P0..P3
 T(23,g=>{g.fillStyle='#5b5f66';g.fillRect(0,0,64,64);noise(g,300,.1,.05);const C=['#ff3d7f','#3dffb0','#ffd23d','#3db5ff','#b33dff'];for(let k=0;k<7;k++){g.strokeStyle=C[RND()*5|0];g.lineWidth=3+RND()*4;g.beginPath();g.moveTo(RND()*64,RND()*64);g.bezierCurveTo(RND()*64,RND()*64,RND()*64,RND()*64,RND()*64,RND()*64);g.stroke()}
  g.fillStyle='#111';g.font='bold 13px monospace';g.fillText('TAUBE',8,40)});   // Graffiti
 T(24,g=>{g.fillStyle='#3a3530';g.fillRect(0,0,64,64);noise(g,200,.12,.04);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#14161c';g.fillRect(x,y,22,22);g.fillStyle='#55504a';g.fillRect(x-1,y+22,24,2)}},
  g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<.55){g.fillStyle=RND()<.6?'rgba(255,200,120,.85)':'rgba(140,180,255,.8)';g.fillRect(x+2,y+2,18,18);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(x+10,y+2,2,18)}});   // Nachbarhaus mit Fenstern
 T(25,g=>{g.fillStyle='#202226';g.fillRect(0,0,64,64);g.fillStyle='#14161a';g.fillRect(4,26,56,34)},g=>{glowTxt(g,'SPÄTI',32,13,15,'#2bffb3');g.fillStyle='rgba(255,240,200,.75)';g.fillRect(6,28,52,30);g.fillStyle='rgba(0,0,0,.35)';for(let y=32;y<58;y+=6)g.fillRect(6,y,52,1)});
 T(26,g=>{g.fillStyle='#4a4d52';g.fillRect(0,0,64,64);g.fillStyle='#b8bcc2';g.fillRect(10,6,44,58);g.fillStyle='#8c9096';g.fillRect(31,6,2,58);g.fillStyle='#2b2d31';g.fillRect(28,0,8,5)},g=>{g.fillStyle='#ff5a2e';g.fillRect(30,1,4,3)});   // Aufzugtuer
 T(27,g=>{g.fillStyle='#cfcbc2';g.fillRect(0,0,64,64);g.fillStyle='#5c6168';g.fillRect(14,14,36,50);g.fillStyle='#3c4046';g.fillRect(40,38,6,3)},g=>{g.fillStyle='#0a7a2e';g.fillRect(18,3,28,9);glowTxt(g,'EXIT',32,8,8,'#7dffa8')});   // Notausgang
 T(28,g=>{g.fillStyle='#17181c';g.fillRect(0,0,64,64);for(let y=4;y<64;y+=20){g.fillStyle='#2a2c32';g.fillRect(2,y,60,16);for(let x=6;x<60;x+=6){g.fillStyle='#c9ced6';g.beginPath();g.arc(x,y+6,2,0,7);g.fill()}g.fillStyle='#0c0c0e';for(let x=6;x<60;x+=4)g.fillRect(x,y+11,1,4)}},
  g=>{for(let y=4;y<64;y+=20)for(let x=6;x<60;x+=6)if(RND()<.5){g.fillStyle=['#ff3b3b','#3bff7a','#3bb5ff','#ffd23b'][RND()*4|0];g.fillRect(x-1,y+2,2,1)}});   // Synthesizer-Wand
 T(29,g=>{g.fillStyle='#0e0f12';g.fillRect(0,0,64,64);for(let y=2;y<64;y+=6){g.fillStyle='#22252b';g.fillRect(4,y,56,5);g.fillStyle='#15171b';for(let x=8;x<56;x+=3)g.fillRect(x,y+1,1,3)}},g=>{for(let y=2;y<64;y+=6){g.fillStyle=RND()<.7?'#3bff7a':'#ffb03b';g.fillRect(52,y+2,2,1);if(RND()<.4){g.fillStyle='#3bb5ff';g.fillRect(48,y+2,1,1)}}});   // Server
 T(30,g=>{g.fillStyle='#e8e8e4';g.fillRect(0,0,64,64);g.fillStyle='#c9c9c4';for(let k=0;k<64;k+=8){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}g.fillStyle='#2f6b8f';g.fillRect(0,30,64,3)});   // Kuechenfliesen
 T(31,g=>{g.fillStyle='#2a1a14';g.fillRect(0,0,64,64);g.fillStyle='#4a2a1e';g.fillRect(12,4,40,60);for(let y=10;y<64;y+=10)for(let x=18;x<50;x+=10){g.fillStyle='#3a2016';g.beginPath();g.arc(x,y,2,0,7);g.fill()}g.fillStyle='#c9a13a';g.fillRect(44,34,4,6)},g=>{g.fillStyle='#ff2a2a';g.fillRect(26,1,12,2)});   // gepolsterte Studiotuer
 T(32,g=>{g.fillStyle='#cfcbc2';g.fillRect(0,0,64,64);g.fillStyle='#f4f4f0';g.fillRect(6,8,52,36);g.strokeStyle='#999';g.strokeRect(6.5,8.5,51,35);g.fillStyle='#2a5bd7';g.font='6px monospace';for(let k=0;k<5;k++)g.fillText(['MO A: Gesang','DI B: Mix','MI C: Beats','DO D: Master','FR: TAUBE'][k],9,16+k*6);g.fillStyle='#8e8a82';g.fillRect(0,60,64,4)});   // Belegungsplan
 T(33,g=>{g.fillStyle='#2a2c30';g.fillRect(0,0,64,64);g.fillStyle='#8f949a';g.fillRect(0,2,64,4);for(let x=2;x<64;x+=8)g.fillRect(x,6,3,58)});   // Gelaender (fest)
 T(34,g=>{g.fillStyle='#6e7074';g.fillRect(0,0,64,64);noise(g,300,.12,.05);g.fillStyle='#9a9c9f';g.fillRect(0,0,64,6)});   // Bruestung mit Abdeckung
 T(36,g=>{g.fillStyle='#5a2a22';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=['#8a3f32','#7a372c','#94493a','#6f3229'][RND()*4|0];g.fillRect(x+1,y+1,14,6)}}noise(g,200,.12,.05)});   // roter Backstein (Live-Raum)
 T(38,g=>{g.fillStyle='#101012';g.fillRect(0,0,64,64);for(const[x,y]of[[6,8],[36,8],[6,38],[36,38]]){g.fillStyle='#202024';g.fillRect(x,y,22,20);g.fillStyle='#d8dde4';g.beginPath();g.arc(x+11,y+9,7,0,7);g.fill();g.fillStyle='#8f949a';g.beginPath();g.arc(x+11,y+9,2,0,7);g.fill()}},
  g=>{for(const[x,y]of[[6,8],[36,8],[6,38],[36,38]]){g.fillStyle='rgba(200,230,255,.3)';g.fillRect(x+6,y+4,3,2)}});   // Platin-Wand
 T(39,g=>{g.fillStyle='#141418';g.fillRect(0,0,64,64);g.fillStyle='#2a0a0a';g.fillRect(8,20,48,24)},g=>{glowTxt(g,'ON AIR',32,32,12,'#ff2a2a')});
 T(40,g=>{g.fillStyle='#1d1e22';g.fillRect(0,0,64,64);noise(g,200,.15,.03)});   // dunkle Wand
 T(41,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);g.fillStyle='#1e2026';g.fillRect(4,0,56,64);g.fillStyle='#2b2e35';for(let y=4;y<64;y+=12)g.fillRect(8,y,48,8)},g=>{g.fillStyle='rgba(255,160,60,.25)';g.fillRect(4,0,56,2)});   // Rolltor
 T(42,g=>{g.fillStyle='#2b2e35';g.fillRect(0,0,64,64);g.fillStyle='#14161c';g.fillRect(6,8,52,44)},g=>{g.fillStyle='rgba(255,210,140,.75)';g.fillRect(8,10,48,40);g.fillStyle='rgba(0,0,0,.4)';g.fillRect(31,10,2,40);g.fillRect(8,29,48,2)});   // Fassade mit beleuchtetem Fenster (fest)
 T(43,g=>{g.fillStyle='#151b2a';g.fillRect(0,0,64,64);for(let k=0;k<64;k+=4){g.fillStyle='#1d2538';g.fillRect(0,k,64,2)}},g=>{g.fillStyle='rgba(80,160,255,.55)';g.fillRect(4,4,56,40);glowTxt(g,'LIVE',32,24,14,'#fff');g.fillStyle='rgba(80,160,255,.3)';g.fillRect(4,50,56,10)});   // Bildschirmwand
 // ---------- Boeden ----------
 T(50,g=>{for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*16-16;x<64;x+=32){g.fillStyle=['#6b4528','#7a5030','#5e3c22','#704a2c'][RND()*4|0];g.fillRect(x,y,32,8);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y+7,32,1);g.fillRect(x+31,y,1,8)}noise(g,200,.08,.05)});   // Parkett
 T(51,g=>{g.fillStyle='#24232a';g.fillRect(0,0,64,64);noise(g,900,.18,.05)});   // Teppich dunkel
 T(52,g=>{g.fillStyle='#8c8e90';g.fillRect(0,0,64,64);noise(g,500,.08,.06);g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // Estrich
 T(53,g=>{g.fillStyle='#d9d8d2';g.fillRect(0,0,64,64);g.fillStyle='#b4b3ad';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Fliesen hell
 T(54,g=>{g.fillStyle='#2c2d30';g.fillRect(0,0,64,64);noise(g,900,.15,.06)});   // Asphalt
 T(55,g=>{g.fillStyle='#2c2d30';g.fillRect(0,0,64,64);noise(g,900,.15,.06);g.fillStyle='#d8d6cf';g.fillRect(8,30,24,4)});   // Mittellinie
 T(56,g=>{g.fillStyle='#7b7d80';g.fillRect(0,0,64,64);noise(g,600,.1,.06);g.fillStyle='#e8e8e4';g.fillRect(0,0,3,64)});   // Parkdeck mit Parkstrich
 T(57,g=>{g.fillStyle='#6d6a66';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#7a7672','#68655f','#73706b'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});   // Gehweg
 T(58,g=>{g.fillStyle='#8f8c87';g.fillRect(0,0,64,64);noise(g,300,.1,.05);g.fillStyle='#6a6762';g.fillRect(0,0,64,2)});   // Bordstein
 T(59,g=>{g.fillStyle='#4e4b46';g.fillRect(0,0,64,64);noise(g,1500,.25,.12)});   // Kies (Dach)
 T(60,g=>{g.fillStyle='#b4542c';g.fillRect(0,0,64,64);noise(g,500,.08,.04)});   // Basketballplatz
 T(61,g=>{g.fillStyle='#2f4a22';g.fillRect(0,0,64,64);noise(g,900,.2,.08,null);for(let k=0;k<300;k++){g.fillStyle=RND()<.5?'#3e6a2c':'#24391a';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});   // Rasen
 T(62,g=>{g.fillStyle='#1a1b1e';g.fillRect(0,0,64,64);g.fillStyle='#55585e';for(let k=0;k<64;k+=4){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Gitterrost
 T(63,g=>{g.fillStyle='#09090b';g.fillRect(0,0,64,64);g.fillStyle='#1a1a1e';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}},g=>{const C=['rgba(255,43,214,.55)','rgba(43,200,255,.55)','rgba(255,210,43,.45)','rgba(80,255,140,.45)'];for(let y=0;y<64;y+=16)for(let x=0;x<64;x+=16){g.fillStyle=C[RND()*4|0];g.fillRect(x+2,y+2,12,12)}});   // Tanzflaeche
 T(64,g=>{g.fillStyle='#9a9c9f';g.fillRect(0,0,64,64);noise(g,300,.1,.05);g.fillStyle='#e0b31a';g.fillRect(0,0,64,3)});   // Stufe Beton
 T(65,g=>{g.fillStyle='#4a4d52';g.fillRect(0,0,64,64);g.fillStyle='#62666c';for(let k=2;k<64;k+=6)g.fillRect(0,k,64,2)});   // Metallstufe
 T(66,g=>{g.fillStyle='#86888b';g.fillRect(0,0,64,64);noise(g,600,.09,.06)});   // Parkdeck
 T(67,g=>{g.fillStyle='#2c2d30';g.fillRect(0,0,64,64);noise(g,600,.15,.06);g.fillStyle='#e8e8e4';for(let x=4;x<64;x+=16)g.fillRect(x,0,8,64)});   // Zebrastreifen
 T(68,g=>{g.fillStyle='#121215';g.fillRect(0,0,64,64);g.strokeStyle='rgba(255,255,255,.09)';for(let k=0;k<6;k++){g.beginPath();g.moveTo(RND()*64,0);g.quadraticCurveTo(RND()*64,32,RND()*64,64);g.stroke()}g.fillStyle='#232328';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // schwarzer Marmor
 T(69,g=>{g.fillStyle='#5a1218';g.fillRect(0,0,64,64);g.strokeStyle='#c9a13a';g.strokeRect(3.5,3.5,57,57);noise(g,500,.12,.04)});   // roter Teppich
 // ---------- Decken ----------
 T(80,g=>{g.fillStyle='#d6d4ce';g.fillRect(0,0,64,64);g.fillStyle='#a9a7a1';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}noise(g,300,.06,.05)},g=>{g.fillStyle='rgba(255,250,235,.9)';g.fillRect(36,4,24,24)});   // Rasterdecke mit Lichtfeld
 T(81,g=>{g.fillStyle='#6d6f72';g.fillRect(0,0,64,64);noise(g,400,.1,.04);g.fillStyle='#55575a';g.fillRect(0,40,64,4)},g=>{g.fillStyle='rgba(235,245,255,.95)';g.fillRect(6,18,52,3)});   // Betondecke mit Neonroehre
 T(82,g=>{g.fillStyle='#0d0d10';g.fillRect(0,0,64,64);noise(g,100,.2,.03)},g=>{g.fillStyle='rgba(255,220,170,.9)';g.beginPath();g.arc(32,32,3,0,7);g.fill();g.fillStyle='rgba(255,220,170,.25)';g.beginPath();g.arc(32,32,6,0,7);g.fill()});   // schwarze Decke mit Spots
 T(83,g=>{for(let x=0;x<64;x+=8){g.fillStyle=['#5e3c22','#6b4528','#553520'][x/8%3];g.fillRect(x,0,8,64);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+7,0,1,64)}});   // Holzdecke
 T(84,g=>{g.fillStyle='#6e7074';g.fillRect(0,0,64,64);noise(g,200,.12,.05)});   // Plattenkante
 T(85,g=>{g.fillStyle='#727477';g.fillRect(0,0,64,64);noise(g,400,.1,.04);g.fillStyle='#4f5155';g.fillRect(0,10,64,3);g.fillStyle='#8c3a2a';g.fillRect(0,50,64,2)},g=>{g.fillStyle='rgba(230,240,255,.85)';g.fillRect(20,28,24,3)});   // Parkhausdecke

 // ---------- 3D-Modelle (Studio, Strasse, Dach) ----------
 const E=(r,g,b)=>{const a=[r,g,b];a.e=1;return a};   // leuchtend
 const M=MODELS;
 M.mic=()=>{const m=MB(),k=[30,31,34],ch=[180,184,190];   // Mikrofonstaender mit Galgen, Kapsel und Poppschutz
  for(let i=0;i<3;i++){const a=i*2.094;m.bx(Math.cos(a)*.11-.012,Math.cos(a)*.11+.012,Math.sin(a)*.11-.012,Math.sin(a)*.11+.012,0,.02,k)}
  m.cy(0,0,0,.012,.62,6,k);m.bx(-.01,.26,-.008,.008,.6,.616,k);m.cy(.27,0,.5,.025,.11,8,ch);m.cy(.27,0,.6,.028,.03,8,[60,62,66]);m.bx(.2,.205,-.05,.05,.5,.62,[20,20,22]);return m.F};
 M.console=()=>{const m=MB(),b=[74,70,78],t=[98,100,110];   // grosses Mischpult mit Fadern und Bildschirmen
  m.fr([-.9,.9,-.32,.32],[-.9,.9,-.32,.12],0,.42,b,{top:t});m.fr([-.9,.9,-.32,.12],[-.9,.9,-.2,.12],.42,.5,t);
  for(let k=0;k<24;k++){const u=-.84+k*.073;m.bx(u,u+.02,-.28,-.05,.425,.43,[18,18,20]);m.bx(u-.005,u+.025,-.2+((k*37)%9)*.015,-.17+((k*37)%9)*.015,.43,.45,[220,220,225]);m.bx(u+.005,u+.015,.0,.012,.43,.44,k%3?E(80,255,120):E(255,190,60))}
  for(const u of[-.55,0,.55]){m.bx(u-.24,u+.24,.14,.18,.5,.82,[16,16,18]);m.decV(.139,-1,u-.22,u+.22,.53,.8,E(40,120,200))}return m.F};
 M.monitor=()=>{const m=MB(),b=[22,22,25];m.cy(0,0,0,.03,.95,6,b);m.cy(0,0,0,.12,.02,8,b);m.bx(-.13,.13,-.12,.12,.95,1.32,[28,28,30]);   // Studiomonitor auf Staender
  m.cy(0,-.121,1.02,.07,.01,10,[60,60,64],'v');m.cy(0,-.121,1.22,.035,.01,8,[90,90,95],'v');m.decV(-.121,-1,-.02,.02,1.28,1.3,E(80,160,255));return m.F};
 M.couch=c=>{const m=MB(),k=hx(c||'#3a2e5c'),d=shadeC(k,.75);m.bx(-.7,.7,-.32,.32,0,.24,d);m.bx(-.7,.7,-.32,.3,.24,.34,k);m.bx(-.7,.7,.18,.32,.34,.66,k);for(const u of[-.7,.58])m.bx(u,u+.12,-.32,.32,.24,.5,d);return m.F};
 M.drums=()=>{const m=MB(),sh=[200,40,50],ch=[200,204,210];   // Schlagzeug
  m.cy(0,.15,0,.25,.36,14,sh,'v');m.cy(0,.15,.0,.26,.02,14,ch,'v');m.cy(-.3,-.15,.42,.14,.12,12,sh);m.cy(.3,-.15,.42,.14,.12,12,sh);m.cy(-.52,.1,.0,.18,.34,12,sh);
  for(const[u,v,h]of[[-.6,-.3,.75],[.62,-.25,.85],[.5,.3,.95]]){m.cy(u,v,0,.01,h,5,ch);m.cy(u,v,h,.2,.012,12,[212,175,55])}m.cy(.0,-.4,.45,.11,.12,12,[230,230,235]);return m.F};
 M.amp=()=>{const m=MB();m.bx(-.3,.3,-.18,.18,0,.62,[24,24,26],{top:[40,40,44]});m.decV(-.181,-1,-.26,.26,.05,.46,[55,52,48]);m.decV(-.182,-1,-.26,.26,.5,.58,[200,170,90]);for(let k=0;k<6;k++)m.decV(-.183,-1,-.22+k*.08,-.2+k*.08,.52,.56,[20,20,20]);m.decV(-.183,-1,.22,.25,.52,.55,E(255,60,60));return m.F};
 M.piano=()=>{const m=MB(),b=[12,12,14];m.fr([-.7,.5,-.4,.4],[-.7,.5,-.4,.4],.42,.62,b);m.fr([.5,.95,-.3,.4],[.5,.95,-.3,.4],.42,.62,b);for(const[u,v]of[[-.6,-.3],[-.6,.3],[.8,.0]])m.bx(u-.03,u+.03,v-.03,v+.03,0,.42,b);
  m.bx(-.72,-.62,-.4,.4,.55,.58,[240,240,236]);for(let k=0;k<20;k++)m.bx(-.71,-.64,-.38+k*.04,-.36+k*.04,.58,.6,[10,10,10]);m.fr([-.6,.5,-.38,.38],[-.3,.6,-.3,.35],.62,.9,b);return m.F};
 M.keys=()=>{const m=MB(),k=[28,28,30];for(const v of[-.15,.15])m.bx(-.36,.36,v-.02,v+.02,0,.55,k);m.bx(-.5,.5,-.18,.18,.55,.62,[36,36,40]);m.bx(-.48,.48,-.17,-.02,.62,.63,[236,236,232]);for(let i=0;i<24;i++)m.bx(-.47+i*.04,-.45+i*.04,-.17,-.08,.63,.65,[12,12,12]);m.decV(.181,1,-.3,.3,.58,.6,E(255,43,214));return m.F};
 M.desk=()=>{const m=MB(),w=[60,62,68];m.bx(-.6,.6,-.3,.3,.42,.46,w);for(const u of[-.55,.55])m.bx(u-.03,u+.03,-.28,.28,0,.42,[30,30,34]);m.bx(-.28,.28,.1,.14,.46,.8,[16,16,18]);m.decV(.099,-1,-.26,.26,.49,.78,E(60,140,220));m.bx(-.2,.2,-.25,-.1,.46,.48,[20,20,22]);return m.F};
 M.reception=()=>{const m=MB(),b=[20,20,24],g=[201,161,58];m.bx(-.95,.95,-.25,.25,0,.6,b,{top:[230,230,226]});m.decV(-.251,-1,-.9,.9,.08,.12,E(255,43,214));m.decV(-.252,-1,-.5,.5,.3,.45,g);return m.F};
 M.plant=()=>{const m=MB();m.cy(0,0,0,.14,.3,8,[230,230,226]);for(let k=0;k<6;k++){const a=k*1.05,r=.12;m.fr([Math.cos(a)*r-.04,Math.cos(a)*r+.04,Math.sin(a)*r-.04,Math.sin(a)*r+.04],[Math.cos(a)*r*2.2-.07,Math.cos(a)*r*2.2+.07,Math.sin(a)*r*2.2-.07,Math.sin(a)*r*2.2+.07],.3,.85+(k%3)*.12,[40,110+k*8,45])}return m.F};
 M.arcade=()=>{const m=MB(),b=[30,20,60];m.bx(-.22,.22,-.2,.2,0,.95,b,{top:b});m.fr([-.22,.22,-.32,-.2],[-.22,.22,-.26,-.2],.5,.62,[40,30,80]);m.decV(-.201,-1,-.18,.18,.66,.92,E(80,200,255));m.decV(-.202,-1,-.2,.2,.94,1.0,E(255,43,214));m.bx(-.05,-.03,-.3,-.28,.62,.7,[230,40,40]);return m.F};
 M.vending=()=>{const m=MB();m.bx(-.3,.3,-.22,.22,0,1.05,[180,25,30],{top:[150,20,25]});m.decV(-.221,-1,-.24,.12,.2,.95,E(255,235,190));for(let y=.3;y<.95;y+=.14)m.decV(-.222,-1,-.22,.1,y,y+.02,[40,40,44]);m.decV(-.222,-1,.16,.26,.6,.7,[30,30,30]);return m.F};
 M.pool=()=>{const m=MB();m.bx(-.7,.7,-.4,.4,.38,.48,[70,40,22]);m.bx(-.64,.64,-.34,.34,.48,.485,[20,110,60]);for(const u of[-.6,.6])for(const v of[-.32,.32])m.bx(u-.05,u+.05,v-.05,v+.05,0,.38,[60,36,20]);for(let k=0;k<6;k++)m.ball(-.2+k*.08,(k%2)*.08,.51,.025,[[230,40,40],[240,200,40],[30,60,200],[240,240,240],[20,20,20],[200,80,20]][k]);return m.F};
 M.dj=()=>{const m=MB(),b=[20,20,24];m.bx(-.7,.7,-.3,.3,0,.7,b,{top:[30,30,34]});m.decV(-.301,-1,-.68,.68,.1,.6,E(255,43,214));m.decV(-.302,-1,-.6,.6,.15,.55,[30,10,40]);
  for(const u of[-.42,.42]){m.cy(u,0,.7,.16,.02,14,[50,50,54]);m.cy(u,0,.72,.14,.005,14,E(43,200,255))}m.bx(-.12,.12,-.18,.18,.7,.75,[40,40,44]);for(let k=0;k<5;k++)m.bx(-.1+k*.05,-.09+k*.05,-.14,.1,.75,.76,E(255,200,60));return m.F};
 M.ac=()=>{const m=MB(),g=[150,154,158];m.bx(-.45,.45,-.35,.35,0,.6,g,{top:[170,174,178]});m.cy(0,0,.6,.28,.02,14,[40,42,44]);for(let k=0;k<6;k++)m.bx(-.26+k*.1,-.24+k*.1,-.3,.3,.62,.63,[60,62,64]);m.decV(-.351,-1,-.4,.4,.05,.55,[120,124,128]);return m.F};
 M.tank=()=>{const m=MB();for(const[u,v]of[[-.4,-.4],[.4,-.4],[-.4,.4],[.4,.4]])m.bx(u-.03,u+.03,v-.03,v+.03,0,.7,[80,60,40]);m.cy(0,0,.7,.55,.9,14,[110,80,55]);m.cone(0,0,1.6,.58,1.85,0,14,[90,65,45]);return m.F};
 M.dish=()=>{const m=MB();m.cy(0,0,0,.04,.5,6,[200,200,205]);m.fr([-.04,.04,-.04,.04],[-.36,.36,-.36,.36],.5,.62,[220,222,226]);m.bx(-.01,.01,-.01,.01,.62,.9,[160,160,165]);return m.F};
 M.lamp=()=>{const m=MB(),k=[40,42,46];m.cy(0,0,0,.05,2.2,8,k);m.bx(-.03,.55,-.03,.03,2.15,2.22,k);m.bx(.35,.62,-.09,.09,2.08,2.16,[30,30,34]);m.q([[.37,-.07,2.079],[.6,-.07,2.079],[.6,.07,2.079],[.37,.07,2.079]].reverse(),E(255,226,170));return m.F};
 M.traffic=()=>{const m=MB(),k=[35,36,40];m.cy(0,0,0,.04,1.6,8,k);m.bx(-.08,.08,-.07,.07,1.6,2.05,[20,20,22]);m.decV(-.071,-1,-.04,.04,1.94,2.0,E(255,40,30));m.decV(-.071,-1,-.04,.04,1.84,1.9,[90,70,20]);m.decV(-.071,-1,-.04,.04,1.74,1.8,[20,70,30]);return m.F};
 M.bus=()=>{const m=MB(),k=[50,52,56];for(const u of[-.8,.8])m.bx(u-.03,u+.03,-.25,-.21,0,1.1,k);m.bx(-.85,.85,-.3,.25,1.1,1.16,[70,72,76]);m.bx(-.8,.8,-.24,-.22,.2,1.05,[90,140,180]);
  m.decU(.84,1,-.2,.2,.2,1.0,E(255,240,210));m.decU(.845,1,-.18,.18,.25,.95,E(255,43,214));m.bx(-.6,.4,-.05,.1,.25,.3,[30,30,34]);return m.F};
 M.hydrant=()=>{const m=MB(),r=[200,30,30];m.cy(0,0,0,.08,.4,8,r);m.cy(0,0,.4,.06,.08,8,r);m.bx(-.13,.13,-.03,.03,.25,.31,r);return m.F};
 M.bench=()=>{const m=MB(),w=[110,75,45],k=[40,40,44];for(const u of[-.5,.5])m.bx(u-.03,u+.03,-.18,.18,0,.28,k);m.bx(-.6,.6,-.18,.18,.28,.32,w);m.bx(-.6,.6,.14,.18,.32,.6,w);return m.F};
 M.hoop=()=>{const m=MB(),k=[60,62,66];m.cy(0,0,0,.06,1.7,8,k);m.bx(-.03,.03,-.03,.4,1.6,1.66,k);m.bx(-.45,.45,.38,.42,1.55,1.95,[240,240,240]);m.decV(.379,-1,-.15,.15,1.62,1.8,[220,60,40]);m.cy(0,.6,1.65,.18,.02,12,[230,90,30]);return m.F};
 M.pump=()=>{const m=MB();m.bx(-.18,.18,-.3,.3,0,.15,[160,160,164]);m.bx(-.14,.14,-.25,.25,.15,1.0,[230,230,226],{top:[200,30,30]});m.decU(-.141,-1,-.18,.18,.6,.85,E(60,200,120));m.decU(.141,1,-.18,.18,.6,.85,E(60,200,120));m.bx(-.16,.16,-.27,.27,1.0,1.08,[200,30,30]);return m.F};
 M.dumpster=()=>{const m=MB(),g=[40,90,50];m.fr([-.6,.6,-.35,.35],[-.65,.65,-.4,.4],0,.62,g,{top:[30,70,40]});m.bx(-.62,.62,-.4,.4,.62,.68,[30,32,34]);for(const u of[-.45,.45])m.cy(u,-.36,.06,.06,.05,6,[20,20,20],'v');return m.F};
 M.rack=()=>{const m=MB();m.bx(-.32,.32,-.25,.25,0,1.0,[16,16,18],{top:[24,24,26]});for(let k=0;k<7;k++){const z=.1+k*.12;m.decV(-.251,-1,-.28,.28,z,z+.09,[34,36,40]);for(let j=0;j<4;j++)m.decV(-.252,-1,-.24+j*.12,-.2+j*.12,z+.03,z+.05,E(...[[255,59,59],[59,255,122],[59,181,255],[255,210,59]][(k+j)%4]))}return m.F};
 M.podcast=()=>{const m=MB(),w=[40,30,24];m.cy(0,0,.48,.6,.04,16,w);m.cy(0,0,0,.08,.48,8,[20,20,22]);for(let k=0;k<4;k++){const a=k*1.571+.785,c=Math.cos(a)*.42,s=Math.sin(a)*.42;m.bx(c-.01,c+.01,s-.01,s+.01,.52,.75,[20,20,22]);m.cy(c,s,.72,.035,.12,8,[40,42,46]);m.bx(c-.05,c+.05,s-.04,s+.04,.52,.54,E(255,40,40))}return m.F};
 M.fridge=()=>{const m=MB();m.bx(-.25,.25,-.25,.25,0,1.15,[220,222,226],{top:[200,200,204]});m.decV(-.251,-1,-.2,-.17,.5,.8,[120,120,124]);m.decV(-.251,-1,-.24,.24,.75,.76,[150,150,154]);return m.F};
 M.bar=()=>{const m=MB();m.bx(-.9,.9,-.22,.22,0,.72,[30,22,18],{top:[160,110,60]});m.decV(-.221,-1,-.88,.88,.04,.08,E(255,170,60));for(let k=0;k<7;k++)m.cy(-.75+k*.25,.05,.72,.03,.14+(k%3)*.04,6,[[40,120,60],[120,60,30],[220,200,160],[60,90,160]][k%4]);return m.F};
 M.pa=()=>{const m=MB(),b=[18,18,20];m.bx(-.32,.32,-.28,.28,0,1.3,b,{top:[26,26,28]});for(const z of[.3,.85]){m.cy(0,-.281,z,.2,.01,12,[44,44,48],'v');m.cy(0,-.282,z,.07,.01,10,[70,70,74],'v')}m.decV(-.283,-1,-.04,.04,1.2,1.24,E(80,160,255));return m.F};
 M.sign=()=>{const m=MB();for(const u of[-1.6,1.6])m.bx(u-.04,u+.04,-.04,.04,0,.9,[40,40,44]);m.bx(-1.9,1.9,-.06,.06,.9,1.6,[12,12,16]);m.decV(-.061,-1,-1.85,1.85,.95,1.55,E(255,43,214));m.decV(-.062,-1,-1.75,1.75,1.0,1.5,[25,8,30]);
  const L='TAUBENSTUDIOS';for(let k=0;k<L.length;k++){const u=-1.65+k*.275;m.decV(-.063,-1,u,u+.18,1.08,1.42,E(255,120,235))}return m.F};
 M.cone2=()=>{const m=MB();m.bx(-.13,.13,-.13,.13,0,.03,[30,30,30]);m.cone(0,0,.03,.1,.45,.02,8,[255,110,20]);m.cone(0,0,.2,.075,.28,.06,8,[240,240,240]);return m.F};
 M.box=()=>{const m=MB(),c=[150,110,70];m.bx(-.22,.22,-.22,.22,0,.44,c,{top:[170,126,80]});m.decV(-.221,-1,-.22,.22,.2,.24,[120,90,60]);return m.F};
 M.ticket=()=>{const m=MB();m.bx(-.2,.2,-.16,.16,0,1.1,[220,170,30],{top:[200,150,20]});m.decV(-.161,-1,-.14,.14,.7,.95,E(60,140,220));m.decV(-.162,-1,-.08,.08,.45,.5,[20,20,20]);return m.F};
 M.gate=()=>{const m=MB();m.bx(-.15,.15,-.15,.15,0,.9,[220,170,30]);m.bx(.15,2.2,-.03,.03,.78,.86,[240,240,240]);for(let k=0;k<5;k++)m.bx(.35+k*.4,.55+k*.4,-.035,.035,.78,.86,[210,30,30]);m.decV(-.151,-1,-.08,.08,.6,.7,E(255,40,30));return m.F};
 const NEWM={100:'mic',101:'console',102:'monitor',103:'couch',104:'drums',105:'amp',106:'piano',107:'keys',108:'desk',109:'reception',110:'plant',111:'arcade',112:'vending',113:'pool',114:'dj',115:'ac',116:'tank',117:'dish',118:'lamp',119:'traffic',
  120:'bus',121:'hydrant',122:'bench',123:'hoop',124:'pump',125:'dumpster',126:'rack',127:'podcast',128:'fridge',129:'bar',130:'pa',131:'sign',132:'cone2',133:'box',134:'ticket',135:'gate',136:'couch'};
 const HIT={100:{r:.12},101:{hl:.9,hw:.32},102:{r:.14},103:{hl:.7,hw:.32},104:{r:.55},105:{hl:.3,hw:.18},106:{hl:.82,hw:.4},107:{hl:.5,hw:.18},108:{hl:.6,hw:.3},109:{hl:.95,hw:.25},110:{r:.15},111:{hl:.22,hw:.25},112:{hl:.3,hw:.22},
  113:{hl:.7,hw:.4},114:{hl:.7,hw:.3},115:{hl:.45,hw:.35},116:{r:.55},117:{r:.2},118:{r:.06},119:{r:.05},120:{hl:.85,hw:.25},121:{r:.1},122:{hl:.6,hw:.18},123:{r:.07},124:{hl:.18,hw:.3},125:{hl:.62,hw:.38},126:{hl:.32,hw:.25},127:{r:.6},128:{hl:.25,hw:.25},
  129:{hl:.9,hw:.22},130:{hl:.32,hw:.28},131:{hl:1.9,hw:.06},132:{r:.12},133:{hl:.22,hw:.22},134:{hl:.2,hw:.16},135:{r:.15},136:{hl:.7,hw:.32}};
 for(const k in NEWM){const t=+k,nm=NEWM[t];MODFOR[t]=t==136?()=>M.couch('#5a1f2a'):()=>M[nm]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:cv(()=>{}),z:0,m3:1}}
 Object.assign(BIGB,{101:1,104:1,106:1,109:1,113:1,114:1,116:1,120:1,125:1,129:1});

 // ---------- Himmel: Stadt bei Nacht ----------
 SKYS[3]=(()=>{const c=document.createElement('canvas');c.width=SKYW;c.height=VH;const g=c.getContext('2d'),w=c.width,h=VH;const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#03030a');q.addColorStop(.5,'#120a26');q.addColorStop(.8,'#3a1640');q.addColorStop(1,'#14080f');g.fillStyle=q;g.fillRect(0,0,w,h);
  for(let k=0;k<180;k++){g.fillStyle='rgba(255,255,255,'+(RND()*.6+.1)+')';g.fillRect(RND()*w,RND()*h*.5,1,1)}
  let x0=0;while(x0<w){const bw=20+RND()*60,bh=20+RND()*70;g.fillStyle='#07060c';g.fillRect(x0,h-bh,bw,bh);for(let yy=h-bh+4;yy<h-4;yy+=6)for(let xx=x0+3;xx<x0+bw-3;xx+=5)if(RND()<.3){g.fillStyle=RND()<.7?'rgba(255,200,120,.7)':'rgba(140,180,255,.6)';g.fillRect(xx,yy,2,3)}x0+=bw+RND()*6}
  g.fillStyle='rgba(255,60,200,.08)';g.fillRect(0,h*.75,w,h*.25);return c})();

 // ======================= Karte bauen =======================
 const MI=MAPS.length;
 MAPS.push({nm:'Taubenstudios',n:64,ml:1,bt:24,es:[],ps:[],jp:[],o:{sky:3,fog:.035,nt:.62,tint:'#a6a0d8'},lights:[],
 b(){
  let sd=777;const R2=()=>(sd=(sd*16807)%2147483647)/2147483647;   // fester Zufall: jeder Spieler baut dieselbe Karte
  const L=mlInit(4);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  L.TOPDEF=52;L.CEILDEF=81;L.ROOFT=59;L.EDGE=84;L.WALLTOP=34;L.amb=.3;
  const ESPx=MAPS[MI].es,PS=MAPS[MI].ps;ESPx.length=0;PS.length=0;   // eigene Karte (nicht die zuletzt geladene!)
  const LG=MAPS[MI].lights;LG.length=0;
  const NL=4,W=mlWall,P=mlPart,S=mlSlab,H=mlHole,F=mlFloor,C=mlCeil,CL=mlClear;
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});
  const glow=(x,y,z,r,c)=>LG.push([x,y,0,0,z,r||.5,c||'255,214,140']);
  const lt=(x,y,z,r,s,c)=>{mlLight(x,y,z,r,s,0);mlLight(x,y,z,r*.8,s*.6,1);glow(x,y,z,.55,c||'255,236,200')};
  const roomL=(l,x,y,w,h,s)=>{for(let j=y+1;j<y+h;j+=3)for(let i=x+1;i<x+w;i+=3)mlLight(i+.5,j+.5,l+.9,4.4,(s||.55)*1.35)};
  // Boden ueberall: Asphalt
  F(0,0,0,64,64,54);
  // Rand: hohe Nachbarhaeuser auf allen Ebenen
  for(let l=0;l<NL;l++){W(l,0,0,64,1,24);W(l,0,63,64,1,24);W(l,0,0,1,64,24);W(l,63,0,1,64,24)}

  // ---------- Strasse (y 26..35) ----------
  F(0,1,26,62,2,57);F(0,1,34,62,2,57);F(0,1,28,62,6,54);for(let x=2;x<62;x+=3)F(0,x,30,1,2,55);F(0,40,28,3,6,67);F(0,20,28,3,6,67);
  for(let x=1;x<63;x++){P(0,x,27,1,1,58,.06,1,0,58);P(0,x,34,1,1,58,.06,1,0,58)}   // Bordsteine
  for(const x of[18,19,20,21,22,40,41,42])for(const y of[27,34])P(0,x,y,1,1,58,.0,1,0,58);   // abgesenkt
  for(const x of[18,19,20,21,22,40,41,42])for(const y of[27,34])CL(0,x,y,1,1);
  // Autos am Strassenrand
  for(const[t,x,y,r]of[[41,4.8,28.7,0],[43,7.4,28.7,0],[45,11.2,28.8,0],[42,25.5,28.7,0],[44,28.2,28.7,0],[41,33.5,28.7,0],[43,47.5,28.7,0],[42,52,28.7,0],[44,57,28.7,0],
   [44,5.6,33.3,3.14],[42,9.2,33.3,3.14],[43,27,33.3,3.14],[41,31,33.3,3.14],[45,49,33.2,3.14],[43,55.5,33.3,3.14],[41,15.2,31.2,0],[42,36,30.6,3.14]])dc(t,x,y,0,r);
  for(let x=3;x<62;x+=7){dc(118,x+.4,26.35,0,1.5708);lt(x+.95,26.9,2.1,5.2,.85,'255,226,170');dc(118,x+3.9,35.65,0,-1.5708);lt(x+3.35,35.1,2.1,5.2,.85,'255,226,170')}
  for(const x of[17.5,23.5])dc(119,x,26.5,0,0);for(const x of[17.5,23.5])dc(119,x,35.5,0,3.14);
  dc(120,30.5,35.6,0,0);mlLight(30.5,35.3,.8,2.5,.6);for(const x of[13,36,50])dc(121,x,26.4);for(const x of[9,44,58])dc(122,x,35.6,0,0);for(const x of[6,26,46,60])dc(40,x+.5,35.6);for(const x of[25.5,37.5])dc(46,x,26.4);

  // ---------- Studio-Gebaeude: x 3..38, y 3..25, Ebenen 0..2, Dach auf Ebene 3 ----------
  const bx0=3,by0=3,bx1=38,by1=25;
  F(0,4,4,34,21,52);
  for(let l=0;l<3;l++){W(l,bx0,by0,bx1-bx0+1,1,2);W(l,bx0,by1,bx1-bx0+1,1,2);W(l,bx0,by0,1,by1-by0+1,2);W(l,bx1,by0,1,by1-by0+1,2)}
  for(let h=1;h<=3;h++)S(h,bx0,by0,bx1-bx0+1,by1-by0+1,h<3?52:59,81);
  // Fenster: Strassenseite (Sueden) und Westen auf allen Etagen, Glas zum Zerschiessen
  const win=(l,x,y)=>P(l,x,y,1,1,3,.12,1,1,34);   // bodentiefe Scheibe: kaputt schiessen und durchlaufen/springen
  for(let l=0;l<3;l++){for(let x=5;x<=36;x+=2)if(!(l==0&&x>=17&&x<=22)&&!(l==2&&x>=17&&x<=23))win(l,x,by1);for(let y=17;y<=23;y+=3)win(l,bx0,y)}
  for(let y=5;y<=11;y+=3)win(2,bx0,y);
  // Neonschild TAUBENSTUDIOS an der Fassade (Ebene 2, Strassenseite)
  for(let k=0;k<7;k++)W(2,17+k,by1,1,1,10+k);for(let k=0;k<7;k++){mlLight(17.5+k,by1+1.5,2.5,3.2,.45,0);mlLight(17.5+k,by1+1.5,2.5,3.2,.45,1)}for(let k=0;k<7;k+=2)glow(17.5+k,by1+.7,2.5,.6,'255,43,214');
  // Eingang (offen) + Vordach mit Spots
  CL(0,18,by1,4,1);S(1,17,26,6,2,0,82);for(const x of[18.5,21.5])glow(x,26.6,.95,.4,'255,200,140');mlLight(20,26.8,.9,3.2,.75,0);

  // ===== Ebene 0 =====
  // Live-Raum A ueber zwei Etagen (x 4..17, y 4..14), Ziegel, Holzdecke bei h=2
  W(0,4,15,15,1,36);CL(0,10,15,2,1);W(0,18,4,1,11,36);for(let y=6;y<=11;y++)P(0,18,y,1,1,40,.32,.88,1,40);   // Studiofenster zum Regieraum
  F(0,4,4,14,11,50);H(1,4,4,11,11);C(1,4,4,14,11,83);
  for(let l=0;l<2;l++){W(l,bx0,by0,1,13,l?7:36);W(l,4,by0,15,1,l?7:36)}
  dc(104,8,7,0,0);dc(105,12,5,0,3.14);dc(105,13.2,5,0,3.14);dc(106,6.5,12.2,0,0);dc(100,9,9.2,0,2.5);dc(100,11.6,8.5,0,3.6);dc(100,14.5,10.5,0,.6);dc(107,15.8,6.5,0,0);dc(130,4.8,4.8,0,.785);dc(130,17.2,4.8,0,2.356);dc(110,4.6,14.4);
  for(let j=5;j<15;j+=3)for(let i=5;i<15;i+=4){mlLight(i+.5,j+.5,1.85,4.5,.4,0);mlLight(i+.5,j+.5,1.85,4.5,.3,1)}for(const[i,j]of[[6,5],[13,5],[6,13],[13,13]])glow(i,j,1.95,.45,'255,210,160');
  // Regieraum A (x 19..30, y 4..11)
  W(0,19,12,12,1,5);CL(0,24,12,2,1);W(0,31,4,1,9,5);for(let x=19;x<31;x+=3)W(0,x,4,1,1,5);F(0,19,4,12,8,51);C(0,19,4,12,8,82);
  dc(101,24.5,7.4,0,3.14159);dc(102,21.2,6.4,0,.4);dc(102,27.8,6.4,0,-.4);dc(103,24.5,10.6,0,0);dc(126,30.3,5.2,0,1.5708);dc(43,24.5,4.6,0,0);roomL(0,19,4,12,8,.4);
  // Gang zum Treppenhaus (x 32, y 4..12)
  F(0,32,4,1,9,51);C(0,32,4,1,9,80);mlLight(32.5,7,.9,3,.45);
  // Flur (y 13..16, x 19..37)
  F(0,19,13,19,4,51);C(0,19,13,19,4,80);roomL(0,19,13,19,4,.45);dc(110,33.4,13.6);
  // Lobby + Empfang (x 4..23, y 17..24)
  W(0,4,16,20,1,9);CL(0,10,16,2,1);F(0,4,17,20,8,68);C(0,4,17,20,8,82);F(0,18,17,4,8,69);
  dc(109,13.5,19,0,0);dc(103,6,22.4,0,0);dc(103,8.6,19.4,0,1.5708);dc(110,4.6,17.6);dc(110,23.3,17.6);dc(111,23.2,23.3,0,-1.5708);dc(111,23.2,22.2,0,-1.5708);dc(112,4.7,24.2,0,1.5708);dc(132,17.4,23.6);
  roomL(0,4,17,20,8,.6);
  // Kueche / Lounge (x 25..33, y 17..24)
  W(0,24,17,1,8,30);CL(0,24,20,1,2);F(0,25,17,9,8,53);C(0,25,17,9,8,80);dc(128,25.6,17.6);dc(129,29.5,18,0,0);dc(113,29.5,21.8,0,0);dc(103,32.4,22,0,-1.5708);roomL(0,25,17,9,8,.55);
  W(0,34,17,1,8,4);CL(0,34,19,1,2);F(0,35,17,3,8,52);dc(133,36.6,23.5);dc(133,37,22.9);dc(133,36.4,24.2);mlLight(36,20,.9,3,.4);
  CL(0,bx1,14,1,2);   // Hinterausgang zum Hof
  // ===== Treppenhaus (x 34..37, y 4..9) als Scherentreppe: Laeufe liegen nicht uebereinander =====
  for(let l=0;l<4;l++){if(l<3){W(l,33,3,1,8,1);W(l,33,10,5,1,1);W(l,34,10,1,1,26)}F(l,34,4,4,6,64);C(l,34,4,4,6,81);mlLight(36,6.5,l+.9,3.8,.6)}
  mlRamp(0,34,8,0,-1,4,0,.8,1,64,2,1,0);H(1,34,5,2,5);           // Ebene 0 -> 1: nach Norden (x 34-35), oben bei y=4
  mlRamp(1,36,5,0,1,4,0,.8,1,64,2,1,0);H(2,36,4,2,5);            // Ebene 1 -> 2: nach Sueden (x 36-37), oben bei y=9
  mlRamp(2,34,8,0,-1,4,0,.8,1,64,2,1,0);H(3,34,5,2,5);           // Ebene 2 -> Dach: nach Norden, oben bei y=4
  CL(0,33,9,1,1);CL(1,33,4,1,1);CL(2,33,9,1,1);
  // Dach-Haeuschen ueber dem Treppenhaus
  W(3,33,3,6,1,3);W(3,33,3,1,8,3);W(3,38,3,1,8,3);W(3,33,10,6,1,3);CL(3,36,10,2,1);S(4,33,3,6,8,0,81);glow(37,10.5,3.9,.4,'120,255,160');
  // ===== Ebene 1 =====
  // Galerie ueber dem Live-Raum (x 15..17) mit Gelaender bei x=15
  F(1,15,4,3,11,50);C(1,15,4,3,11,83);for(let y=4;y<15;y++)P(1,15,y,1,1,33,.45,1,0,34);
  W(1,4,15,15,1,7);CL(1,16,15,2,1);W(1,18,4,1,11,40);CL(1,18,13,1,2);for(let y=6;y<=10;y++)P(1,18,y,1,1,40,.3,.88,1,40);
  dc(100,16.6,6,1,3.6);dc(103,16.8,10.2,1,1.5708);dc(102,16.5,4.6,1,2.3);
  // Studio B: Regieraum (x 19..29, y 4..10)
  W(1,19,11,11,1,6);CL(1,26,11,2,1);for(let x=19;x<=23;x++)P(1,x,11,1,1,6,.32,.88,1,40);W(1,30,4,1,7,6);
  F(1,19,4,11,7,51);C(1,19,4,11,7,82);
  dc(101,24.5,6.0,1,3.14159);dc(102,21,5.2,1,.4);dc(102,28,5.2,1,-.4);dc(103,27,9.3,1,0);dc(100,20.5,9.5,1,1.2);dc(107,22,9.5,1,3.14);roomL(1,19,4,11,7,.4);
  // Gang zum Treppenhaus (x 31..32, y 4..11)
  F(1,31,4,2,8,51);C(1,31,4,2,8,80);mlLight(32,7,1.9,3,.45);
  // Flur (y 12..15, x 19..37)
  F(1,19,12,19,4,51);C(1,19,12,19,4,80);roomL(1,19,12,19,4,.45);CL(1,bx1,15,1,1);   // Tuer zur Feuertreppe
  W(1,19,16,19,1,4);CL(1,25,16,2,1);CL(1,33,16,2,1);for(let x=15;x<30;x+=3)if(x!=24)W(1,x,16,2,1,x%2?9:38);
  // Studio C: Podcast (x 4..13, y 17..24) mit ON-AIR-Schild
  W(1,14,17,1,8,5);CL(1,14,20,1,2);F(1,4,17,10,8,51);C(1,4,17,10,8,82);W(1,4,16,11,1,5);W(1,8,16,3,1,39);
  dc(127,9,20.5,1,0);dc(102,5,18,1,.8);dc(126,13.4,23.6,1,-1.5708);dc(110,4.6,23.6,1);roomL(1,4,17,10,8,.45);mlLight(9,17.3,1.7,2.6,.5);glow(9,16.6,1.6,.45,'255,40,40');
  // Hall of Fame (x 15..29, y 17..24): Platten an den Waenden, grosse Fenster zur Strasse
  F(1,15,17,15,8,69);C(1,15,17,15,8,80);W(1,30,17,1,8,9);CL(1,30,22,1,2);
  dc(103,20,21,1,0);dc(136,24,21,1,0);dc(110,15.6,17.6,1);dc(110,29.4,17.6,1);dc(129,22,17.8,1,0);roomL(1,15,17,15,8,.6);
  // Buero (x 31..37, y 17..24)
  F(1,31,17,7,8,50);C(1,31,17,7,8,80);dc(108,34,19,1,0);dc(108,34,22.5,1,3.14);dc(110,36.6,23.6,1);dc(133,36.4,17.6,1);dc(133,36.8,18.2,1);roomL(1,31,17,7,8,.5);
  // ===== Ebene 2 =====
  // Mastering (x 4..13, y 4..12)
  W(2,14,4,1,9,7);W(2,4,13,11,1,7);CL(2,8,13,2,1);F(2,4,4,10,9,50);C(2,4,4,10,9,83);dc(108,9,6,2,3.14);dc(130,5,5,2,.785);dc(130,13,5,2,2.356);dc(103,9,11.3,2,0);roomL(2,4,4,10,9,.45);
  // Beat-Labor (x 15..30, y 4..12) mit Synth-Wand
  W(2,15,4,16,1,28);W(2,31,4,1,9,28);W(2,15,13,16,1,6);CL(2,21,13,2,1);F(2,15,5,16,8,51);C(2,15,5,16,8,82);
  dc(107,18,6.6,2,0);dc(107,22,6.6,2,0);dc(101,26.5,8.4,2,3.14159);dc(126,30.3,6,2,1.5708);dc(126,30.3,10,2,1.5708);dc(102,24,6.2,2,.3);dc(102,29,6.2,2,-.3);dc(100,18,10.5,2,.8);roomL(2,15,4,16,9,.45);
  // Lounge mit DJ-Pult und Tanzflaeche (x 4..22, y 14..24)
  F(2,4,14,19,11,50);C(2,4,14,19,11,82);F(2,8,17,8,5,63);W(2,23,14,1,11,8);CL(2,23,18,1,2);
  dc(114,12,15,2,0);dc(130,7.5,14.6,2,.5);dc(130,16.5,14.6,2,2.6);dc(129,5,20,2,1.5708);dc(103,19,23.3,2,0);dc(136,19,19.8,2,3.14);dc(113,18.5,16,2,1.5708);
  roomL(2,4,14,19,11,.5);for(const[i,j,c]of[[9,18,'255,43,214'],[14,19,'43,200,255'],[11,21,'255,210,43']]){mlLight(i,j,2.5,3,.5);glow(i,j,2.95,.5,c)}
  // Serverraum (x 24..33, y 14..24)
  F(2,24,14,10,11,62);C(2,24,14,10,11,81);for(let y=15;y<24;y+=2)for(const x of[26,29])dc(126,x,y+.5,2,1.5708);W(2,34,14,1,11,29);CL(2,34,20,1,2);roomL(2,24,14,10,11,.35);
  // Gang (x 32..37, y 4..13 und x 35..37, y 11..24)
  F(2,32,4,1,10,51);C(2,32,4,1,10,80);F(2,35,11,3,14,51);C(2,35,11,3,14,80);roomL(2,35,11,3,14,.45);mlLight(32.5,8,2.9,3,.45);CL(2,bx1,9,1,1);
  // ===== Dach (Ebene 3) =====
  for(let x=bx0;x<=bx1;x++){P(3,x,by0,1,1,34,.45);P(3,x,by1,1,1,34,.45)}for(let y=by0;y<=by1;y++){P(3,bx0,y,1,1,34,.45);P(3,bx1,y,1,1,34,.45)}
  dc(115,8,7,3,0);dc(115,8,10,3,0);dc(115,26,20,3,1.5708);dc(116,13,19,3);dc(117,29,7,3,2.5);dc(131,20.5,24.3,3,Math.PI);mlLight(20.5,25,3.5,4,.5,2);
  mlPad(3,24,19,2);mlPad(3,14,12,1);for(let x=8;x<34;x+=6)for(let y=7;y<24;y+=6)mlLight(x,y,3.6,5,.28);glow(24.5,19.5,3.1,.6,'61,244,255');
  ESPx.push([12,20,3],[30,10,3]);

  // ---------- Feuertreppe aussen an der Ostseite (x 39..40, y 6..22) ----------
  F(0,39,3,24,23,57);
  mlRamp(0,39,21,0,-1,5,0,.84,33,62,2,1,0);S(1,39,15,2,2,62,81);
  mlRamp(1,39,14,0,-1,5,0,.84,33,62,2,1,0);S(2,39,8,2,2,62,81);
  for(let y=10;y<=16;y++)P(1,41,y,1,1,33,.45);for(let y=7;y<=9;y++)P(2,41,y,1,1,33,.45);P(2,39,7,2,1,33,.45);
  mlLight(40,15,1.9,3,.5);mlLight(40,7,2.9,3,.5);glow(40,14.2,1.95,.35,'255,200,120');

  // ---------- Hinterhof mit Basketballplatz (x 43..62, y 2..24) ----------
  F(0,44,4,17,14,60);for(let y=4;y<18;y++){P(0,43,y,1,1,33,.6);P(0,61,y,1,1,33,.6)}for(let x=43;x<62;x++){P(0,x,3,1,1,33,.6);P(0,x,18,1,1,33,.6)}CL(0,52,18,2,1);
  dc(123,52.5,4.6,0,0);dc(123,52.5,17.4,0,3.14);mlLight(48,10,2.5,6,.7);mlLight(57,10,2.5,6,.7);glow(48,10,2.4,.6);glow(57,10,2.4,.6);
  F(0,42,19,21,6,57);dc(125,46,21,0,0);dc(125,49,21,0,0);dc(56,55,21.5,0,0);dc(56,57,21.5,0,0);dc(56,56,23,0,1.5708);dc(133,59,20);dc(133,59.6,20.5);W(0,42,1,1,2,23);for(let l=0;l<NL;l++)W(l,62,1,1,25,23);
  mlLight(46,22,1.8,4,.5);
  // Waende des Hinterhofs zur Strasse (Graffiti)
  for(let x=43;x<62;x++)if(x<50||x>52)W(0,x,25,1,1,23);

  // ---------- Parkhaus: x 6..41, y 37..60, Decks P0..P3 ----------
  const px0=6,py0=37,px1=41,py1=60;
  F(0,px0,py0,px1-px0+1,py1-py0+1,66);for(let h=1;h<=3;h++)S(h,px0,py0,px1-px0+1,py1-py0+1,66,85);
  for(let l=0;l<4;l++){const lw=l==0?17:34,bb=l==0?.5:.5;
   for(let x=px0;x<=px1;x++){P(l,x,py0,1,1,lw,bb,1,0,34);P(l,x,py1,1,1,lw,bb,1,0,34)}for(let y=py0;y<=py1;y++){P(l,px0,y,1,1,lw,bb,1,0,34);P(l,px1,y,1,1,lw,bb,1,0,34)}
   if(l<3)for(const x of[12,18,24,30,36])for(const y of[43,49,55])W(l,x,y,1,1,18);
   for(let x=px0+1;x<px1;x++)for(const y of[42,44,48,50,54,56])F(l,x,y,1,1,56);
   for(const[i,j]of[[9,40],[21,40],[33,40],[9,52],[21,52],[33,52],[15,46],[27,46],[15,58],[27,58]])mlLight(i,j,l+.9,6,l<3?.65:.35);
   if(l<3){W(l,px0+1,py0+1,1,1,19+l)}}
  for(let l=0;l<3;l++){W(l,px1-1,py0+1,1,1,19+l)}
  // Einfahrt von der Strasse (Westen der Nordseite) + Schranke
  CL(0,14,py0,4,1);CL(0,28,py0,2,1);CL(0,px1,50,1,2);CL(0,24,py1,2,1);dc(135,13.6,38.6,0,0);dc(134,13.4,37.8,0,1.5708);
  // Rampen: P0->P1 (Ost), P1->P2 (West), P2->P3 (Ost)
  const ramp=(l,x,y0,dir)=>{mlRamp(l,x,y0,0,dir,6,0,.86,34,66,2,1,0);for(let k=-1;k<6;k++){L.SL[l+1][(y0+dir*k)*64+x]=0;L.SL[l+1][(y0+dir*k)*64+x+1]=0;L.CT[l][(y0+dir*k)*64+x]=85;L.CT[l][(y0+dir*k)*64+x+1]=85}};
  ramp(0,38,40,1);ramp(1,7,57,-1);ramp(2,38,40,1);
  // Gelaender um Rampenloecher auf dem Deck darueber
  for(const[l,x,y0,dir]of[[1,38,40,1],[2,7,57,-1],[3,38,40,1]])for(let k=0;k<6;k++){const y=y0+dir*k;const xs=x==38?37:9;if(L.SL[l][y*64+xs])P(l,xs,y,1,1,33,.45,1,0,34)}
  // Fussgaenger-Treppenhaus Nordwest (x 7..10, y 38..41)
  // Autos auf allen Decks
  const cars=[41,42,43,44,45];let ci=0;
  for(let l=0;l<4;l++)for(const y of[43,49,55])for(let x=px0+2;x<px1-2;x+=2){if(R2()<(l==3?.35:.55)){const yy=y+(R2()<.5?-.6:.6);if((x>=37&&x<=40)||(x>=6&&x<=9)||x%6==0||x%6==5)continue;dc(cars[ci++%5],x+.5,yy,l,1.5708+(R2()<.5?0:3.14159))}}
  dc(132,20,39,0);dc(132,21,39,0);dc(133,40,58,0);dc(133,40.4,58.6,0);dc(133,7.6,59.2,1);dc(134,15,38.8,1,0);
  // Super-Sprungfelder auf dem Parkdeck-Dach Richtung Studio-Dach
  mlPad(3,22,38,3);mlPad(3,23,38,3);mlLight(22.5,38,3.4,3,.6);glow(22.5,38,3.1,.6,'61,244,255');
  ESPx.push([10,45,0],[35,58,0],[20,52,1],[27,46,1],[12,58,2],[34,50,2],[20,47,3],[30,56,3]);
  // ---------- Spaeti + Tankstelle (x 44..61, y 37..60) ----------
  F(0,43,37,19,23,54);W(0,50,48,10,1,25);W(0,50,48,1,8,40);W(0,59,48,1,8,40);W(0,50,55,10,1,40);for(let x=51;x<59;x++)P(0,x,48,1,1,25,.3,.9,1,40);CL(0,54,48,2,1);
  S(1,50,48,10,8,59,80);F(0,51,49,8,6,53);mlLight(54.5,51.5,.9,5,.8);dc(112,51.5,54.4,0,0);dc(128,57.5,54.4,0,0);dc(129,55,52,0,0);
  S(1,45,39,12,6,59,85);for(const[x,y]of[[46,40],[55,40],[46,43],[55,43]])W(0,x,y,1,1,18);dc(124,49,41.5,0,1.5708);dc(124,52,41.5,0,1.5708);for(const[i,j]of[[48,41],[53,41]])mlLight(i,j,.9,5,.9);
  dc(42,47,57,0,0);dc(45,56,58,0,1.5708);for(let x=44;x<62;x+=5)dc(40,x,60.3);mlLight(55,58,1.5,5,.4);

  // ---------- Westseite (x 1..2): schmale Gasse ----------
  F(0,1,1,2,25,57);F(0,1,36,5,25,57);dc(125,3.5,40,0,1.5708);dc(125,3.5,45,0,1.5708);dc(132,4.5,52,0);for(let y=40;y<60;y+=8)mlLight(2.5,y,1.5,4,.45);
  // ---------- Spawnpunkte ----------
  PS.push([20,30.5,0],[34,32,0],[12,20,0],[26,8,1],[10,21,1],[24,9,2],[12,52,0],[30,46,2],[50,10,0],[51,44,0],[36,20,2],[20,8,1]);
  ESPx.push([3,30,0],[60,30,0],[60,10,0],[61,46,0],[3,50,0],[26,20,0],[8,8,0],[28,18,1],[10,7,2],[21,22.5,2],[40,30,0],[47,22,0],[36,14,1],[16.5,7,1]);
  // keine Autos auf Spawnpunkten
  const SPN=[...PS,...ESPx];DECO=DECO.filter(d=>!(d.t>=41&&d.t<=45&&SPN.some(p=>Math.hypot(p[0]-d.x,p[1]-d.y)<1.6&&Math.abs((p[2]||0)-(d.z||0))<.5)));
 }});
 const sel=document.getElementById('mp');if(sel){const o=document.createElement('option');o.value=MI;o.textContent='Taubenstudios';sel.appendChild(o)}
})();
