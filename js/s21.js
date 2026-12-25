// TAUBENGAME - Karte "Stuttgart Hbf": Kopfbahnhof mit der Stuttgart-21-Baustelle, Stand Dezember 2026 (Eroeffnung verschoben).
// Vorlage: Satellitenbilder. Massstab 1 Feld = 2,5 m. Die Karte ist so gedreht, dass die Gleise nach Norden (oben) zeigen.
// Herzstueck ist der provisorische Fussgaengertunnel ("Fernwanderweg") vom Querbahnsteig um die Baugrube herum
// bis zum Arnulf-Klett-Platz: Verlauf und Laenge (rund 212 m Gang + 40-m-Rampe) aus dem Satellitenbild abgemessen.
// Dazu: 16 Kopfgleise mit Bahnsteigdaechern, Interims-Querbahnsteig, Baugrube mit den Lichtaugen, darunter die Halle
// des Tiefbahnhofs mit Kelchstuetzen (ueber die Baustrasse erreichbar), Bonatzbau mit Turm, InfoTurm, Klett-Passage,
// Koenigstrasse und Schlossgarten. Regionalzuege und ICE fahren in den Kopfbahnhof ein und wieder hinaus.
(function(){
 const RND=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(21021);
 const cv=f=>{const c=document.createElement('canvas');c.width=64;c.height=64;const g=c.getContext('2d');f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 const txt=(g,t,x,y,sz,col)=>{g.font='bold '+sz+'px monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(t,x,y)};
 const panel=g=>{g.fillStyle='#d9dadb';g.fillRect(0,0,64,64);g.fillStyle='#c6c8ca';g.fillRect(0,0,1,64);g.fillRect(32,0,1,64);g.fillStyle='#5c6066';g.fillRect(0,56,64,8);g.fillStyle='#e2001a';g.fillRect(0,54,64,2);noise(g,120,.04,.03)};
 const dbSign=(l1,l2)=>[g=>{panel(g);g.fillStyle='#0b3d91';g.fillRect(3,8,58,30)},g=>{txt(g,l1,32,17,9,'#ffffff');txt(g,l2,32,29,8,'#ffffff')}];
 // ---------- Wände ----------
 T(1,g=>{g.fillStyle='#4a4038';g.fillRect(0,0,64,64);noise(g,600,.15,.05)});   // Erdreich
 T(2,g=>{g.fillStyle='#cfc4a8';g.fillRect(0,0,64,64);g.fillStyle='#b9ad90';for(let y=0;y<64;y+=12)g.fillRect(0,y,64,1);for(let y=0;y<64;y+=12)for(let x=(y/12&1)*16;x<64;x+=32)g.fillRect(x,y,1,12);noise(g,350,.07,.05);g.fillStyle='#3a3a3e';g.fillRect(24,10,16,40);g.beginPath();g.arc(32,10,8,Math.PI,0);g.fill()},
  g=>{if(RND()<.35){g.fillStyle='rgba(255,226,170,.45)';g.fillRect(26,10,12,38)}});   // Bonatzbau: Muschelkalk mit Rundbogenfenster
 T(3,g=>{g.fillStyle='#cdc2a6';g.fillRect(0,0,64,64);g.fillStyle='#b7ab8e';for(let y=0;y<64;y+=12)g.fillRect(0,y,64,1);for(let y=0;y<64;y+=12)for(let x=(y/12&1)*16;x<64;x+=32)g.fillRect(x,y,1,12);noise(g,350,.07,.05)});   // Muschelkalk glatt
 T(4,g=>{g.fillStyle='#cdc2a6';g.fillRect(0,0,64,64);noise(g,250,.07,.05);g.fillStyle='#2c2c30';g.beginPath();g.arc(32,32,22,0,7);g.fill();g.fillStyle='#efe9d8';g.beginPath();g.arc(32,32,19,0,7);g.fill();g.fillStyle='#2c2c30';for(let k=0;k<12;k++){const a=k*Math.PI/6;g.fillRect(32+Math.cos(a)*15-1,32+Math.sin(a)*15-1,2,2)}
  g.strokeStyle='#1a1a1a';g.lineWidth=2.5;g.beginPath();g.moveTo(32,32);g.lineTo(32,19);g.moveTo(32,32);g.lineTo(42,36);g.stroke()});   // Turmuhr
 T(5,g=>{g.fillStyle='#e9ecef';g.fillRect(0,0,64,64);const q=g.createLinearGradient(0,6,0,40);q.addColorStop(0,'#7fb7e6');q.addColorStop(1,'#d6ecfa');g.fillStyle=q;g.fillRect(2,4,60,36);g.fillStyle='#f6f6f2';g.fillRect(2,30,60,10);for(const x of[12,32,52]){g.fillStyle='#ffffff';g.beginPath();g.ellipse(x,30,8,3,0,0,7);g.fill();g.fillStyle='#bfc5ca';g.fillRect(x-1,30,2,8)}
  g.fillStyle='#0b3d91';g.fillRect(2,42,60,18)},g=>{txt(g,'HIER ENTSTEHT',32,47,7,'#ffffff');txt(g,'DER NEUE HBF',32,55,7,'#ffffff')});   // Bauzaun-Plakat mit Visualisierung
 T(6,g=>{g.fillStyle='#4f6b3e';g.fillRect(0,0,64,64);g.strokeStyle='#6d8a5a';g.lineWidth=1;for(let k=-64;k<64;k+=6){g.beginPath();g.moveTo(k,0);g.lineTo(k+64,64);g.stroke();g.beginPath();g.moveTo(k+64,0);g.lineTo(k,64);g.stroke()}g.fillStyle='#9aa0a6';g.fillRect(0,0,64,3);g.fillRect(0,61,64,3)});   // Bauzaun-Plane grün
 T(7,panel);   // Wandpaneele im Tunnel
 {const a=dbSign('↑ GLEISE','1 - 16');T(8,a[0],a[1]);const b=dbSign('↑ STADTMITTE','U  S  KLETT-P.');T(9,b[0],b[1]);}
 T(10,g=>{panel(g);const C=['#ff4fa3','#ffd23f','#3fd0ff','#7cff5a'];for(let k=0;k<5;k++){g.strokeStyle=C[k%4];g.lineWidth=2;g.beginPath();g.moveTo(RND()*64,6+RND()*44);g.bezierCurveTo(RND()*64,RND()*50,RND()*64,RND()*50,RND()*64,6+RND()*44);g.stroke()}},g=>{g.save();g.translate(32,26);g.rotate(-.12);txt(g,'FERN-',0,-7,12,'#ff3b7a');txt(g,'WANDERWEG',0,7,9,'#111111');g.restore()});   // Graffiti
 T(11,g=>{panel(g);g.fillStyle='#16181d';g.fillRect(6,4,52,46)},g=>{const q=g.createLinearGradient(0,6,0,48);q.addColorStop(0,'#ffcc00');q.addColorStop(1,'#ff7a00');g.fillStyle=q;g.fillRect(8,6,48,42);txt(g,'TAUBEN',32,18,10,'#1a1a1a');txt(g,'REISEN',32,30,10,'#1a1a1a');txt(g,'ab 9 €',32,42,8,'#1a1a1a')});   // Werbeplakat
 T(12,g=>{g.fillStyle='#8fa7b8';g.fillRect(0,0,64,64);g.fillStyle='#b9cfdd';g.fillRect(4,4,56,20);g.fillStyle='#6f8798';g.fillRect(0,30,64,2)});   // Fensterscheibe
 T(13,g=>{g.fillStyle='#c81e2c';g.fillRect(0,0,64,64);g.fillStyle='#f2f2f2';for(let y=8;y<64;y+=16)g.fillRect(0,y,64,6);noise(g,150,.06,.04)},g=>{txt(g,'INFO',32,11,8,'#c81e2c')});   // InfoTurm
 T(14,g=>{g.fillStyle='#8c8476';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=10)for(let x=(y/10&1)*10-10;x<64;x+=20){g.fillStyle=['#958c7e','#857d70','#9a9183'][RND()*3|0];g.fillRect(x+1,y+1,18,8)}noise(g,250,.1,.04)});   // Bruchstein Gleisdamm
 T(15,g=>{g.fillStyle='#55605a';g.fillRect(0,0,64,64);g.fillStyle='#46504a';g.fillRect(26,0,12,64);g.fillStyle='#6a756f';g.fillRect(28,0,2,64)});   // Stütze grün-grau
 T(16,g=>{g.fillStyle='#5f7d8f';g.fillRect(0,0,64,64);g.fillStyle='#4a6676';for(let x=0;x<64;x+=8)g.fillRect(x,0,2,64);for(let y=0;y<64;y+=16)g.fillRect(0,y,64,2)},g=>{for(let x=2;x<64;x+=8)for(let y=2;y<64;y+=16)if(RND()<.35){g.fillStyle='rgba(255,240,210,.45)';g.fillRect(x,y,6,14)}});   // Glasfassade LBBW
 T(17,g=>{g.fillStyle='#bdb6a8';g.fillRect(0,0,64,64);noise(g,200,.06,.04);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#2f343b';g.fillRect(x,y,22,22)}},g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<.4){g.fillStyle='rgba(255,226,170,.55)';g.fillRect(x+2,y+2,18,18)}});   // Stadthaus
 T(18,g=>{g.fillStyle='#202226';g.fillRect(0,0,64,64);g.fillStyle='#14161a';g.fillRect(4,24,56,40)},g=>{g.fillStyle='rgba(255,240,210,.7)';g.fillRect(6,26,52,38);txt(g,'SHOP',32,12,12,'#ffd400')});   // Laden
 T(19,g=>{g.fillStyle='#e8e4da';g.fillRect(0,0,64,64);g.fillStyle='#d2cdc2';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}g.fillStyle='#3a6fb0';g.fillRect(0,48,64,6)});   // Passage Fliesen
 T(20,g=>{g.fillStyle='#e8e4da';g.fillRect(0,0,64,64);g.fillStyle='#1d3f8a';g.fillRect(4,10,26,26);g.fillStyle='#1b8a3a';g.beginPath();g.arc(46,23,13,0,7);g.fill()},g=>{txt(g,'U',17,24,20,'#ffffff');txt(g,'S',46,24,18,'#ffffff')});   // U/S-Schild
 T(21,g=>{g.fillStyle='#a7a7a2';g.fillRect(0,0,64,64);g.fillStyle='#96968f';for(let x=0;x<64;x+=32)g.fillRect(x,0,1,64);for(let y=0;y<64;y+=21)g.fillRect(0,y,64,1);noise(g,300,.07,.05)});   // Sichtbeton
 T(22,g=>{g.fillStyle='#f2c21b';g.fillRect(0,0,64,64);g.fillStyle='#d9a90f';for(let x=0;x<64;x+=8)g.fillRect(x,0,1,64);g.fillStyle='#b58a0a';g.fillRect(0,0,64,3)});   // gelbe Schalung
 T(23,g=>{g.fillStyle='#f4f4f1';g.fillRect(0,0,64,64);g.fillStyle='#e2e2de';for(let k=0;k<64;k+=8)g.fillRect(0,k,64,1);noise(g,100,.03,.04)});   // weiße Abdeckung der Lichtaugen
 T(24,g=>{g.fillStyle='#1c1d20';g.fillRect(0,0,64,64);g.fillStyle='#2a2c30';for(let x=4;x<64;x+=16)g.fillRect(x,0,3,64)});   // Gleisfeld nach Norden (dunkel)
 T(25,g=>{g.fillStyle='#7a7d80';g.fillRect(0,0,64,64);g.fillStyle='#6a6d70';for(let x=0;x<64;x+=6)g.fillRect(x,0,1,64);noise(g,200,.08,.05)});   // Stahlträger grau
 T(26,g=>{panel(g);g.fillStyle='#ffd23f';g.fillRect(4,8,56,30)},g=>{txt(g,'BAUSTELLE',32,17,9,'#111111');txt(g,'S 21',32,30,10,'#111111')});   // Baustellenschild
 T(27,g=>{g.fillStyle='#d8d8d4';g.fillRect(0,0,64,64);g.fillStyle='#0b3d91';g.fillRect(0,4,64,22)},g=>{txt(g,'STUTTGART',32,11,8,'#ffffff');txt(g,'HBF',32,21,9,'#ffffff')});
 // Gleisschilder (Gleisnummern von Osten gezählt) und Entfernungsschilder im Tunnel
 for(let g8=0;g8<8;g8++){const a=(7-g8)*2+2,b=(7-g8)*2+1;T(30+g8,g=>{g.fillStyle='#55605a';g.fillRect(0,0,64,64);g.fillStyle='#0b3d91';g.fillRect(4,8,56,26)},g=>{txt(g,'GLEIS',32,15,8,'#ffffff');txt(g,a+' | '+b,32,27,11,'#ffffff')})}
 [200,150,100,50].forEach((m,k)=>T(40+k,g=>{panel(g);g.fillStyle='#0b3d91';g.fillRect(6,8,52,30)},g=>{txt(g,'NOCH',32,16,8,'#ffffff');txt(g,m+' m',32,29,11,'#ffd23f')}));
 [100,150,200].forEach((m,k)=>T(44+k,g=>{panel(g);g.fillStyle='#0b3d91';g.fillRect(6,8,52,30)},g=>{txt(g,'GLEISE',32,16,8,'#ffffff');txt(g,m+' m',32,29,11,'#ffd23f')}));
 // ---------- Böden ----------
 T(50,g=>{g.fillStyle='#9a9b98';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#a3a4a1','#8f908d','#9b9c99'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});   // Bahnsteig
 T(51,g=>{g.fillStyle='#9a9b98';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#a3a4a1','#8f908d'][RND()*2|0];g.fillRect(x+1,y+1,14,14)}g.fillStyle='#f2f2ee';g.fillRect(6,0,4,64);g.fillStyle='#ccccc6';for(let y=2;y<64;y+=6)for(let x=14;x<26;x+=5)g.fillRect(x,y,3,3)});   // Bahnsteigkante links
 T(49,g=>{g.fillStyle='#9a9b98';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#a3a4a1','#8f908d'][RND()*2|0];g.fillRect(x+1,y+1,14,14)}g.fillStyle='#f2f2ee';g.fillRect(54,0,4,64);g.fillStyle='#ccccc6';for(let y=2;y<64;y+=6)for(let x=38;x<50;x+=5)g.fillRect(x,y,3,3)});   // Bahnsteigkante rechts
 const ballast=g=>{g.fillStyle='#6b645b';g.fillRect(0,0,64,64);for(let k=0;k<700;k++){g.fillStyle=['#7a7268','#5c564e','#857d72','#4f4a43'][RND()*4|0];g.fillRect(RND()*64|0,RND()*64|0,2,2)}};
 T(52,g=>{ballast(g);for(let y=2;y<64;y+=10){g.fillStyle='#4a3b2e';g.fillRect(20,y,44,6)}g.fillStyle='#b9bcc0';g.fillRect(42,0,4,64);g.fillStyle='#55585c';g.fillRect(46,0,2,64)});   // Gleis (Schiene rechts im Feld)
 T(53,g=>{ballast(g);for(let y=2;y<64;y+=10){g.fillStyle='#4a3b2e';g.fillRect(0,y,44,6)}g.fillStyle='#b9bcc0';g.fillRect(18,0,4,64);g.fillStyle='#55585c';g.fillRect(22,0,2,64)});   // Gleis (Schiene links im Feld)
 T(54,ballast);
 T(55,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05)});   // Asphalt
 T(56,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(8,30,28,3)});   // Fahrbahnmarkierung
 T(57,g=>{g.fillStyle='#a8a49c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#b3afa7','#9d9991','#aaa69e'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});   // Gehweg
 T(58,g=>{g.fillStyle='#9e9c96';g.fillRect(0,0,64,64);g.fillStyle='#8e8c86';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}noise(g,600,.1,.06);for(let k=0;k<4;k++){g.fillStyle='rgba(90,70,50,.25)';g.beginPath();g.ellipse(RND()*64,RND()*64,6+RND()*8,3+RND()*4,RND()*3,0,7);g.fill()}});   // Betondecke Baugrube, staubig
 T(59,g=>{g.fillStyle='#7d6a52';g.fillRect(0,0,64,64);for(let k=0;k<600;k++){g.fillStyle=['#8a765c','#6e5d47','#937f64','#5e4f3c'][RND()*4|0];g.fillRect(RND()*64|0,RND()*64|0,2,2)}g.fillStyle='rgba(40,30,20,.3)';for(let x=0;x<64;x+=9)g.fillRect(x,0,3,64)});   // Baustellen-Erde mit Reifenspuren
 T(60,g=>{g.fillStyle='#4f7f37';g.fillRect(0,0,64,64);for(let k=0;k<500;k++){g.fillStyle=RND()<.5?'#5f9442':'#3f6a2b';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});   // Rasen
 T(61,g=>{g.fillStyle='#8a8c8e';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=4)for(let x=(y/4&1)*2;x<64;x+=4){g.fillStyle='#7c7e80';g.fillRect(x,y,2,2)}});   // Tunnelboden Riffelblech
 T(62,g=>{g.fillStyle='#9d9d98';g.fillRect(0,0,64,64);noise(g,500,.08,.05);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,31,64,1)});   // Hallenboden Beton
 T(63,g=>{g.fillStyle='#7e7b74';g.fillRect(0,0,64,64);noise(g,1500,.2,.12)});   // Dachkies
 T(64,g=>{g.fillStyle='#d9d4c8';g.fillRect(0,0,64,64);g.fillStyle='#c5bfb2';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}noise(g,200,.04,.04)});   // Passage Boden
 T(65,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,600,.15,.05);g.fillStyle='#e9e9e4';for(let x=4;x<64;x+=16)g.fillRect(x,0,8,64)});   // Zebrastreifen
 T(66,g=>{g.fillStyle='#b9b2a6';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*8;x<64;x+=16){g.fillStyle=['#c3bcaf','#aea79a','#bab3a6'][RND()*3|0];g.fillRect(x+1,y+1,14,6)}});   // Königstraße Pflaster
 T(67,g=>{g.fillStyle='#9d9d98';g.fillRect(0,0,64,64);noise(g,500,.08,.05);g.fillStyle='#f2f2ee';g.fillRect(0,4,64,4)});   // Hallen-Bahnsteigkante
 T(68,g=>{ballast(g);for(let x=2;x<64;x+=10){g.fillStyle='#55585c';g.fillRect(x,20,6,44)}g.fillStyle='#b9bcc0';g.fillRect(0,42,64,4)});   // Feste Fahrbahn Tiefbahnhof (oben)
 T(69,g=>{ballast(g);for(let x=2;x<64;x+=10){g.fillStyle='#55585c';g.fillRect(x,0,6,44)}g.fillStyle='#b9bcc0';g.fillRect(0,18,64,4)});
 T(70,g=>{g.fillStyle='#5d5a54';g.fillRect(0,0,64,64);noise(g,800,.15,.08)});   // Schotterweg
 // ---------- Decken ----------
 T(80,g=>{g.fillStyle='#e4e5e6';g.fillRect(0,0,64,64);g.fillStyle='#cfd1d3';for(let k=0;k<64;k+=32)g.fillRect(0,k,64,1)},g=>{g.fillStyle='rgba(245,250,255,.95)';g.fillRect(4,29,56,5)});   // Tunneldecke mit LED-Band
 T(81,g=>{g.fillStyle='#55585c';g.fillRect(0,0,64,64);noise(g,300,.08,.04)});
 T(82,g=>{g.fillStyle='#5a6068';g.fillRect(0,0,64,64);g.fillStyle='#4a5058';for(let x=0;x<64;x+=8)g.fillRect(x,0,3,64)},g=>{g.fillStyle='rgba(255,252,235,.9)';g.fillRect(4,30,56,4)});   // Bahnsteigdach unten
 T(83,g=>{g.fillStyle='#b9b9b4';g.fillRect(0,0,64,64);g.fillStyle='#a5a5a0';for(let k=0;k<64;k+=16)g.fillRect(k,0,1,64);noise(g,200,.06,.05)});   // Hallendecke Beton
 T(84,g=>{g.fillStyle='#ecebe6';g.fillRect(0,0,64,64);g.fillStyle='#d6d4cd';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}},g=>{g.fillStyle='rgba(255,250,235,.95)';g.beginPath();g.arc(16,16,5,0,7);g.arc(48,48,5,0,7);g.fill()});   // Passagendecke

 // ======================= 3D-Modelle =======================
 const EM=(r,g,b)=>{const a=[r,g,b];a.e=1;return a};const M=MODELS;
 M.s21crane=()=>{const m=MB(),y=[236,186,36],dk=[50,50,54];
  for(const[u,v]of[[-.3,-.3],[.3,-.3],[.3,.3],[-.3,.3]])m.bx(u-.04,u+.04,v-.04,v+.04,0,5.4,y);
  for(let z=.5;z<5.4;z+=.7){m.bx(-.3,.3,-.32,-.28,z,z+.05,y);m.bx(-.3,.3,.28,.32,z,z+.05,y);m.bx(-.32,-.28,-.3,.3,z,z+.05,y);m.bx(.28,.32,-.3,.3,z,z+.05,y)}
  m.bx(-.38,.38,-.38,.38,0,.12,[120,120,124]);m.bx(-.36,.36,-.36,.36,5.4,5.62,y);m.bx(-.25,.5,-.55,-.2,5.22,5.58,[235,235,230]);m.decU(.501,1,-.5,-.25,5.3,5.5,[60,80,100]);
  m.bx(-2.6,7.6,-.13,.13,5.62,5.88,y);m.bx(-2.6,-1.5,-.42,.42,5.38,5.62,[110,110,114]);m.fr([-.2,.2,-.2,.2],[-.04,.04,-.04,.04],5.88,6.7,y);
  m.bx(4.6,4.66,-.02,.02,2.4,5.62,dk);m.bx(4.45,4.81,-.16,.16,2.2,2.4,[200,40,30]);m.decV(-.131,-1,1,6,5.66,5.84,[200,40,30]);return m.F};
 M.s21kelch=()=>{const m=MB(),w=[236,234,228];m.cy(0,0,0,.32,.5,12,w);m.cone(0,0,.5,.32,1.5,2.25,18,w);m.cone(0,0,1.5,2.25,1.62,2.32,18,[220,218,212]);return m.F};
 M.s21rebar=()=>{const m=MB(),c=[124,64,34];for(let k=0;k<9;k++){const v=-.25+(k%5)*.12,z=.05+(k/5|0)*.07;m.bx(-.85,.85,v-.02,v+.02,z,z+.04,c)}m.bx(-.6,-.5,-.32,.32,0,.06,[90,70,50]);m.bx(.5,.6,-.32,.32,0,.06,[90,70,50]);return m.F};
 M.s21huts=()=>{const m=MB(),w=[238,238,232],b=[40,90,170];for(const z of[0,.62]){m.bx(-1.2,1.2,-.48,.48,z,z+.6,w,{top:[200,200,196]});m.bx(-1.22,1.22,-.5,.5,z,z+.05,b);for(const u of[-.8,-.2,.4])m.decV(-.481,-1,u,u+.36,z+.25,z+.48,[60,80,100]);m.decV(-.482,-1,.85,1.1,z+.05,z+.52,b)}
  m.bx(1.22,1.6,-.4,.4,0,.05,[120,120,124]);for(let k=0;k<5;k++)m.bx(1.22+k*.08,1.3+k*.08,-.3,.3,k*.12,k*.12+.04,[150,150,154]);return m.F};
 M.s21digger=()=>{const m=MB(),y=[236,180,30],dk=[34,34,36];m.bx(-.85,.85,-.55,-.28,0,.28,dk);m.bx(-.85,.85,.28,.55,0,.28,dk);m.bx(-.7,.7,-.45,.45,.28,.62,y,{top:shadeC(y,.85)});m.bx(-.3,.25,-.42,0,.62,1.02,y);m.decU(.251,1,-.4,-.05,.68,.96,[60,80,100]);
  m.bx(.3,1.5,-.08,.08,.75,.95,y);m.fr([1.4,1.6,-.08,.08],[1.75,1.95,-.08,.08],.6,1.0,y);m.bx(1.7,2.1,-.22,.22,.1,.5,dk);m.bx(-.85,-.6,-.4,.4,.35,.7,shadeC(y,.7));return m.F};
 M.s21form=()=>{const m=MB();for(let k=0;k<6;k++)m.bx(-.7,.7,-.4,.4,k*.07,k*.07+.06,k%2?[242,194,27]:[160,110,60]);for(const u of[-.5,.5])m.bx(u-.05,u+.05,-.42,.42,0,.42,[80,80,84]);return m.F};
 M.s21lamp=()=>{const m=MB(),p=[90,94,100];m.cy(0,0,0,.04,1.75,6,p);m.bx(-.04,.4,-.03,.03,1.72,1.78,p);m.bx(.25,.45,-.08,.08,1.66,1.72,p);m.decV(-.081,-1,.27,.43,1.66,1.69,EM(255,240,200));m.bx(.27,.43,-.07,.07,1.65,1.66,EM(255,240,200));return m.F};
 M.s21bench=()=>{const m=MB(),w=[150,100,58],s=[60,62,66];for(const u of[-.5,.5])m.bx(u-.04,u+.04,-.18,.18,0,.22,s);for(let k=0;k<3;k++)m.bx(-.62,.62,-.18+k*.12,-.1+k*.12,.22,.26,w);m.bx(-.62,.62,.16,.2,.26,.5,w);return m.F};
 M.s21shelter=()=>{const m=MB(),gl=[150,180,200],s=[70,74,80];for(const u of[-.95,.95])m.bx(u-.04,u+.04,-.3,.3,0,1.05,s);m.bx(-1,1,-.4,.4,1.05,1.12,s,{top:[90,94,100]});m.decV(.29,1,-.9,.9,.1,1.0,gl);m.bx(-.8,.8,.05,.25,.25,.3,[150,100,58]);m.decU(-.9,-1,-.2,.2,.3,.95,EM(255,250,235));return m.F};
 M.s21dixi=()=>{const m=MB(),b=[40,110,200];m.bx(-.25,.25,-.25,.25,0,.95,b,{top:[230,230,230]});m.decU(.251,1,-.18,.18,.05,.85,shadeC(b,.8));m.decU(.252,1,-.05,.05,.7,.76,[240,240,240]);return m.F};
 M.s21mixer=()=>{const m=MB(),c=[230,230,226],r=[200,40,30],dk=[34,34,36];m.bx(-.42,.42,-1.3,1.3,.18,.32,[90,90,94]);m.bx(-.42,.42,.75,1.3,.32,.95,r,{top:shadeC(r,.85)});m.decV(1.301,1,-.36,.36,.55,.88,[60,80,100]);
  m.cone(0,-.35,.35,.38,.95,.25,10,c);m.cone(0,-.35,.95,.25,.98,.1,10,c);m.bx(-.4,.4,-1.2,.6,.32,.62,c);for(const v of[-1,-.3,1])for(const u of[-.44,.38])m.cy(u,v,.17,.17,.06,8,dk,'v');return m.F};
 const NEWM={320:'s21crane',321:'s21kelch',322:'s21rebar',323:'s21huts',324:'s21digger',325:'s21form',326:'s21lamp',327:'s21bench',328:'s21shelter',329:'s21dixi',330:'s21mixer'};
 const HIT={320:{hl:.38,hw:.38},321:{r:.32},322:{hl:.85,hw:.32},323:{hl:1.2,hw:.5},324:{hl:.9,hw:.55},325:{hl:.7,hw:.42},326:{r:.06},327:{hl:.62,hw:.2},328:{hl:1,hw:.1},329:{hl:.25,hw:.25},330:{hl:.45,hw:1.3}};
 const blank=cv(()=>{});
 for(const k in NEWM){const t=+k,f=NEWM[k];MODFOR[t]=()=>M[f]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:blank,z:0,m3:1}}
 Object.assign(BIGB,{320:1,323:1,324:1,330:1});

 // ======================= Fernwanderweg (Verlauf aus dem Satellitenbild) =======================
 // Knoten = Mittellinie des 5 m breiten Gangs. Vom Querbahnsteig ostwärts, schräg um die Ecke der Baugrube,
 // nach Süden über das Dach des Tiefbahnhofs, wieder schräg und zum Schluss als 40-m-Rampe hinunter zur Straße.
 const NODES=[[70,56],[84.5,56],[96.5,68],[96.5,84],[88.5,92],[88.5,101.5],[71,101.5]];
 const SEG=[];let TOT=0;for(let k=0;k<NODES.length-1;k++){const a=NODES[k],b=NODES[k+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);SEG.push({a,b,l,s0:TOT});TOT+=l}
 const RAMP0=SEG[SEG.length-1].s0;   // ab hier geht es bergab
 function proj(x,y){let best=1e9,bs=0,side=0;for(const g of SEG){const dx=g.b[0]-g.a[0],dy=g.b[1]-g.a[1];let t=((x-g.a[0])*dx+(y-g.a[1])*dy)/(g.l*g.l);t=Math.max(0,Math.min(1,t));
  const px=g.a[0]+dx*t,py=g.a[1]+dy*t,d=Math.hypot(x-px,y-py);if(d<best){best=d;bs=g.s0+t*g.l;side=(dx*(y-py)-dy*(x-px))>0?1:-1}}return[best,bs,side]}
 const rampB=x=>Math.max(0,Math.min(1,(x-71)/17.5));

 // ======================= Karte =======================
 const MI=MAPS.length,NN0=128;
 MAPS.push({nm:'Stuttgart Hbf',n:NN0,ml:1,s21:1,bt:1,es:[],ps:[],jp:[],o:{sky:0,fog:.017},lights:[],
 b(){
  let sd=2112;const R2=()=>(sd=(sd*16807)%2147483647)/2147483647;
  // Ebene 0+1 = Halle des Tiefbahnhofs (doppelt hoch), Ebene 1 = Klett-Passage, Ebene 2 = Straße, 3 = Bahnsteige
  const NL=7,L=mlInit(NL),O=1;for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  L.TOPDEF=58;L.CEILDEF=81;L.ROOFT=63;L.EDGE=25;L.WALLTOP=25;L.amb=.48;L.sun=1.0;
  const MP=MAPS[MI],ES=MP.es,PS=MP.ps;ES.length=0;PS.length=0;
  const N2=NN0,W=(l,...a)=>mlWall(l+O,...a),P=(l,...a)=>mlPart(l+O,...a),S=(h,...a)=>mlSlab(h+O,...a),H=(h,...a)=>mlHole(h+O,...a),F=(l,...a)=>mlFloor(l+O,...a),C=(l,...a)=>mlCeil(l+O,...a),CL=(l,...a)=>mlClear(l+O,...a),RAMP=(l,...a)=>mlRamp(l+O,...a);
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:(z||0)+O,t,r:r||0});const li=(x,y,z,r,s)=>mlLight(x,y,z+O,r,s);
  const fence=(l,x,y,w,h,tx)=>P(l,x,y,w,h,tx||6,.55,1,0,25);   // Bauzaun / Geländer, man sieht drüber
  const block=(x,y,w,h,lv,tex,roof)=>{for(let l=1;l<=lv;l++)W(l,x,y,w,h,tex);if(lv+1<=NL)S(lv+1,x,y,w,h,roof||63,81)};
  const circ=(cx,cy,r0,r1,f)=>{for(let j=Math.floor(cy-r1-1);j<=cy+r1+1;j++)for(let i=Math.floor(cx-r1-1);i<=cx+r1+1;i++){const d=Math.hypot(i+.5-cx,j+.5-cy);if(d>=r0&&d<r1)f(i,j)}};

  // ---------- Grundgerüst: Erdreich unten (Ebene 0), Straßenniveau Ebene 1 ----------
  mlWall(0,0,0,N2,N2,1);W(0,0,0,N2,N2,1);S(1,0,0,N2,N2,57,83);
  for(let l=1;l<=3;l++){W(l,0,0,N2,1,17);W(l,0,N2-1,N2,1,17);W(l,0,0,1,N2,16);W(l,N2-1,0,1,N2,17)}

  // ---------- Westen: Heilbronner Straße und LBBW ----------
  block(1,1,8,57,4,16);for(let y=1;y<N2-1;y++)for(let x=9;x<15;x++)F(1,x,y,1,1,x==11||x==12?56:55);
  for(let y=1;y<58;y++){W(1,15,y,5,1,14)}S(2,15,1,5,57,60,81);   // Gleisdamm-Böschung
  block(1,59,8,49,3,17);for(let y=62;y<106;y+=7)W(1,8,y,1,1,18);
  for(let y=5;y<108;y+=12)dc(326,14.6,y,1,Math.PI);

  // ---------- Kopfbahnhof: Gleisfeld auf dem Damm (Bahnsteigebene = Ebene 2) ----------
  // 8 Bahnsteige à 2 Gleise, x 20..67. Gleisbett liegt .38 tiefer als der Bahnsteig.
  W(1,20,1,50,58,14);S(2,20,1,50,57,50,81);
  const TRX=[];   // Gleismitten (x) für die Züge
  for(let g=0;g<8;g++){const bx=20+g*6;
   for(const tx of[bx,bx+4]){for(const[dx,tt]of[[0,52],[1,53]]){H(2,tx+dx,1,1,53);P(1,tx+dx,1,1,53,14,.62,1,0,tt)}TRX.push(tx+1)}
   for(let y=1;y<8;y++)for(const dx of[2,3]){H(2,bx+dx,y,1,1);P(1,bx+dx,y,1,1,14,.62,1,0,54)}   // nördlich der Bahnsteige nur Schotter
   for(let y=8;y<54;y++){ML.FT[2+O][y*N2+bx+2]=51;ML.FT[2+O][y*N2+bx+3]=49}
   S(3,bx+1,11,4,43,63,82);for(let y=14;y<54;y+=8)W(2,bx+(y%16?2:3),y,1,1,15);W(2,bx+2,51,1,1,30+g);
   for(let y=13;y<54;y+=5)li(bx+2.5,y,2.85,4,.42);
   dc(327,bx+2.5,24,2,1.5708);dc(327,bx+3.5,40,2,1.5708);dc(188,bx+2.6,47,2,1.5708);dc(247,bx+3.4,33,2,0);dc(191,bx+2.5,29,2)}
  for(const x of TRX)dc(241,x,53.2,1.62,1.5708);   // Prellböcke
  for(let x=20;x<70;x++)W(2,x,0,1,1,24);   // Gleisfeld geht nach Norden weiter
  // Interims-Querbahnsteig (y 54..57) mit Dach, Kiosk und Automaten; südlich der Bauzaun zur Baugrube
  F(2,20,54,50,4,50);S(3,20,54,50,4,63,82);for(let x=22;x<70;x+=4)li(x,55.5,2.85,4,.5);
  for(let x=20;x<70;x++){W(1,x,58,1,1,14);W(2,x,58,1,1,(x%5==2)?5:(x%11==6?26:6))}
  dc(237,30,54.8,2,0);dc(237,52,54.8,2,0);dc(242,40,54.35,2,0);dc(242,41,54.35,2,0);dc(188,46,57.6,2,Math.PI);dc(190,58,57.5,2,0);dc(191,35,57.6,2);dc(191,63,57.6,2);
  W(2,69,54,1,1,8);   // Wegweiser zum Fernwanderweg
  // InfoTurm (rot-weiß, an der Ostseite der Bahnsteige)
  block(70,49,3,5,4,13);W(1,70,52,1,1,27);

  // ---------- Osten: Baustraße, Parkplatz, Schlossgarten ----------
  for(let y=1;y<56;y++)for(let x=73;x<77;x++)F(1,x,y,1,1,x==74||x==75?56:55);
  F(1,77,1,13,55,55);for(let y=4;y<52;y+=3)for(const x of[78.5,86.5])if(R2()<.75)dc([41,42,43,44,45][R2()*5|0],x,y+.5,1,R2()<.5?0:Math.PI);
  F(1,90,1,37,108,60);for(let k=0;k<60;k++){const x=91+R2()*35,y=2+R2()*105;if(y>55&&y<109)continue;dc(40,x,y,1,0)}
  for(let y=6;y<54;y+=10){dc(326,76.6,y,1,Math.PI);li(76,y,2.5,5,.3)}

  // ---------- Baugrube = Dach des Tiefbahnhofs (Ebene 1), darunter die Halle (Ebene 0) ----------
  // Halle x 15..118, y 59..88 mit 4 Mittelbahnsteigen, Gleise in Ost-West-Richtung (quer zum alten Bahnhof).
  F(1,15,59,85,30,58);F(1,100,59,19,38,58);
  const hall=(x,y,w,h)=>{mlClear(0,x,y,w,h);mlClear(1,x,y,w,h);mlHole(1,x,y,w,h)};hall(15,59,85,30);hall(100,64,19,25);
  for(let l=0;l<2;l++){for(let x=14;x<=119;x++){mlWall(l,x,58,1,1,21);mlWall(l,x,89,1,1,21)}for(let y=58;y<=89;y++){mlWall(l,14,y,1,1,21);mlWall(l,119,y,1,1,21)}mlWall(l,100,59,19,5,21)}
  mlFloor(0,15,59,104,30,62);
  const HT=[[60,61],[65,66],[67,68],[72,73],[74,75],[79,80],[81,82],[86,87]],HP=[[62,64],[69,71],[76,78],[83,85]];
  for(const[a,b]of HT){mlFloor(0,15,a,104,1,68);mlFloor(0,15,b,104,1,69)}
  for(const[a,b]of HP){mlPart(0,15,a,85,b-a+1,21,.38,1,0,62);if(b>=64)mlPart(0,100,Math.max(a,64),19,b-Math.max(a,64)+1,21,.38,1,0,62);for(let x=15;x<119;x++){ML.TT[0][a*N2+x]=67;ML.TT[0][b*N2+x]=67}}
  for(let x=18;x<118;x+=6)for(const y of[63.5,70.5,77.5,84.5])mlLight(x,y,1.75,8,.52);for(let x=21;x<118;x+=6)for(const y of[60.5,67,74,81,87.5])mlLight(x,y,1.2,6,.35);
  // Lichtaugen mit Kelchstützen: oben weiße Abdeckungen, manche in gelber Schalung, drei noch offen
  const EYES=[];for(const[cy,x0]of[[63.5,21.5],[70.5,27.5],[77.5,21.5],[84.5,27.5]])for(let x=x0;x<96;x+=12)EYES.push([x,cy]);
  EYES.push([105.5,70.5],[111.5,77.5],[105.5,84.5]);
  const OPEN=new Set(['81.5,63.5','75.5,70.5','39.5,77.5']),FORM=new Set(['33.5,63.5','51.5,70.5','63.5,84.5','57.5,77.5','45.5,63.5','105.5,84.5']);
  for(const[cx,cy]of EYES){const key=cx+','+cy;DECO.push({x:cx,y:cy,z:.38,t:321,r:0});
   if(OPEN.has(key)){circ(cx,cy,0,2.45,(i,j)=>H(1,i,j,1,1));circ(cx,cy,2.45,3.2,(i,j)=>fence(1,i,j,1,1));mlLight(cx,cy,1.9,4,.6)}
   else{circ(cx,cy,0,2.45,(i,j)=>P(1,i,j,1,1,23,.18,1,0,23));if(FORM.has(key))circ(cx,cy,2.45,3.25,(i,j)=>P(1,i,j,1,1,22,.5,1,0,22))}}
  for(let y=59;y<89;y++)fence(1,15,y,1,1);
  // Baustelle auf dem Dach: Kräne, Bewehrung, Schalung, Container, Bagger, Bauzaun
  dc(320,42,74,1,.4);dc(320,70,66,1,2.6);
  for(const[x,y,r]of[[27,66,.2],[50,82,1.4],[88,61,0],[60,74,.8],[24,81,1.9],[72,85,.3]])dc(322,x,y,1,r);
  for(const[x,y,r]of[[36,68,0],[66,80,1.2],[30,86,.5],[85,74,.1],[54,60.8,0]])dc(325,x,y,1,r);
  for(const[x,y,r]of[[18,62,1.5708],[18,74,1.5708],[93,86,0]])dc(56,x,y,1,r);
  dc(324,62,69,1,2.2);dc(324,24,72,1,.6);for(const[x,y]of[[47,79],[47.6,79.4],[68,62],[90,80]])dc(54,x,y,1,0);

  // ---------- Bonatzbau (x 16..67, y 89..108) mit Turm an der Südostecke ----------
  for(let l=1;l<=3;l++)W(l,16,89,52,20,l==2?2:3);S(4,16,89,52,20,63,81);
  for(let x=17;x<67;x++){W(1,x,108,1,1,x%3?2:3);W(2,x,108,1,1,2);W(1,x,89,1,1,2);W(2,x,89,1,1,x%9==4?26:2)}
  // Große Schalterhalle über zwei Etagen, offen zum Arnulf-Klett-Platz (Umbau läuft)
  CL(1,36,98,16,10);CL(2,36,98,16,10);H(2,36,98,16,10);S(3,36,98,16,10,63,84);F(1,36,98,16,10,64);C(2,36,98,16,10,84);CL(1,41,108,6,1);
  for(let x=38;x<51;x+=4)for(const y of[100,105])li(x,y,2.7,5,.45);
  for(const x of[37,50])for(let y=99;y<107;y+=3)W(1,x,y,1,1,3);
  for(let x=38;x<50;x++)fence(1,x,99,1,1,x%4==1?26:6);dc(325,40,102,1,0);dc(322,47,103,1,1.5708);dc(323,44,100.6,1,0);dc(188,44,106.2,1,0);dc(242,39,107,1,0);dc(242,49,107,1,0);
  W(1,40,108,1,1,27);W(1,47,108,1,1,27);
  // Turm
  for(let l=1;l<=5;l++)W(l,61,101,7,8,3);S(6,61,101,7,8,63,81);for(const[x,y]of[[64,101],[64,108],[61,104],[67,104]])W(4,x,y,1,1,4);for(let l=1;l<=5;l++)W(l,64,108,1,1,l==4?4:2);

  // ---------- Südost: Baustelle zwischen Turm und Tunnel, Baustraße hinab in die Halle ----------
  F(1,68,89,32,20,59);F(1,100,97,27,12,59);
  dc(320,82,96,1,3.6);dc(323,76,95,1,0);dc(323,76,97.6,1,0);dc(329,72.5,99.5,1,0);dc(329,73.2,99.5,1,0);dc(330,104,104,1,1.5708);dc(56,108,99,1,0);dc(56,108,101,1,0);dc(325,94,104,1,0);dc(322,98,90,1,.6);dc(324,92,96,1,2.4);
  for(const[x,y]of[[70,94],[70,97],[100,106],[116,104]])dc(54,x,y,1,0);
  // Baustraße: Rampe von der Straßenebene (y 103) nach Norden hinunter in die Halle (y 89)
  mlClear(1,112,89,3,14);mlHole(2,112,89,3,14);mlWall(0,112,96,3,7,21);mlSlab(1,112,96,3,7,70);mlRamp(1,112,102,0,-1,7,1,0,21,70,3,1,0);
  mlClear(0,112,89,3,7);mlHole(1,112,89,3,7);mlRamp(0,112,95,0,-1,7,1,0,21,70,3,1,0);for(let y=89;y<103;y++){fence(1,111,y,1,1);fence(1,115,y,1,1)}
  for(let y=90;y<102;y+=3)mlLight(113.5,y,(y-89)/7+.8,4,.45);W(1,111,103,1,1,26);
  dc(320,110,74,1,1.2);dc(324,107,92,1,.3);

  // ---------- Der Fernwanderweg ----------
  const COR=new Map(),WAL=new Map();
  for(let j=50;j<108;j++)for(let i=66;i<103;i++){const p=proj(i+.5,j+.5);if(p[0]<1.05)COR.set(j*N2+i,p)}
  for(let j=50;j<108;j++)for(let i=66;i<103;i++){const c=j*N2+i;if(COR.has(c))continue;let nb=false;for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++)if(COR.has((j+dj)*N2+i+di))nb=true;if(!nb)continue;
   if(i<=69&&j>=54&&j<=57)continue;if(i<=70&&j>=100&&j<=103)continue;if(i<=72&&j==103)continue;WAL.set(c,proj(i+.5,j+.5))}
  for(const[c,p]of COR){const i=c%N2,j=(c/N2)|0,ramp=p[1]>RAMP0-.01&&i+.5<88.6;
   if(ramp){const b=rampB(i+.5);CL(2,i,j,1,1);H(2,i,j,1,1);CL(1,i,j,1,1);if(b>.03)P(1,i,j,1,1,7,b,1,0,61);else F(1,i,j,1,1,61)}
   else{CL(2,i,j,1,1);S(2,i,j,1,1,61,81);ML.FT[2+O][c]=61}
   S(3,i,j,1,1,63,80);if(Math.floor(p[1])%3==0&&p[0]<.75)li(i+.5,j+.5,(ramp?1+rampB(i+.5):2)+.85,3.6,.55)}
  const DIST=[200,150,100,50],used=new Set();
  for(const[c,p]of WAL){const i=c%N2,j=(c/N2)|0,s=p[1],side=p[2],k=Math.floor(s),ramp=s>RAMP0-.5;S(3,i,j,1,1,63,80);
   let tx=7;const remM=(TOT-s)*2.5,toG=s*2.5+40;
   for(const m of DIST)if(side>0&&Math.abs(remM-m)<1.6&&!used.has('r'+m)){used.add('r'+m);tx=40+DIST.indexOf(m)}
   for(const m of[100,150,200])if(side<0&&Math.abs(toG-m)<1.6&&!used.has('g'+m)){used.add('g'+m);tx=44+[100,150,200].indexOf(m)}
   if(tx==7){if(k%12==4)tx=side>0?9:8;else if(k%17==9)tx=11;else if((k==6||k==7)&&side>0)tx=10;else if(k%29==20)tx=26}
   const win=!ramp&&tx==7&&((s>15&&s<31&&side<0)||(s>34&&s<46&&side>0))&&(i+j)%3==0;
   if(ramp){W(1,i,j,1,1,tx);W(2,i,j,1,1,7)}else if(win)P(2,i,j,1,1,12,.32,.9,1,7);else W(2,i,j,1,1,tx);
   if(!ramp&&(i*7+j*13)%5==0)W(1,i,j,1,1,25)}
  MP.tunnel={len:TOT*2.5,ramp:(TOT-RAMP0)*2.5};

  // ---------- Bürgersteig am Turm, Treppe in die Klett-Passage ----------
  F(1,68,100,5,9,57);CL(0,68,104,2,4);H(1,68,104,2,4);RAMP(0,68,104,0,1,4,1,0,19,64,2,1,0);for(let y=104;y<108;y++)fence(1,70,y,1,1,25);W(1,72,103,1,1,20);

  // ---------- Arnulf-Klett-Platz (y 109..120) ----------
  for(let x=1;x<N2-1;x++){F(1,x,109,1,1,57);for(let y=110;y<119;y++)F(1,x,y,1,1,y==112||y==116?56:55);F(1,x,119,1,2,57)}
  for(let x=58;x<67;x++)for(let y=110;y<119;y++)F(1,x,y,1,1,65);
  for(const[x,y,r]of[[20,111,0],[33,113,0],[80,111,0],[97,113,0],[110,111,0],[28,117,Math.PI],[46,115,Math.PI],[88,117,Math.PI],[118,115,Math.PI]])dc([41,42,43,44,45,214][R2()*6|0],x,y,1,r);
  dc(328,52,109.4,1,Math.PI);dc(328,90,120.5,1,0);for(let x=6;x<N2-2;x+=10){dc(326,x,109.4,1,-1.5708);dc(326,x+5,120.6,1,1.5708);li(x,109.5,2.4,5,.3);li(x+5,120.5,2.4,5,.3)}
  // Klett-Passage (Ebene 0) unter dem Platz, Treppen zum Turm und zur Königstraße
  CL(0,44,108,29,13);F(0,44,108,29,13,64);C(0,44,108,29,13,84);
  for(let x=44;x<73;x++){if(x<68||x>69)W(0,x,107,1,1,x%5==2?18:19);W(0,x,121,1,1,x%6==3?18:19)}for(let y=107;y<=121;y++){W(0,43,y,1,1,19);W(0,73,y,1,1,19)}
  for(let x=46;x<72;x+=5)for(const y of[110,118])W(0,x,y,1,1,19);W(0,56,107,1,1,20);W(0,65,121,1,1,20);
  for(let x=46;x<72;x+=4)for(const y of[112,116])li(x,y,.85,5,.5);dc(242,50,108.6,0,0);dc(188,58,114,0,0);dc(191,62,119.4,0);
  CL(0,60,121,4,3);H(1,60,121,4,3);RAMP(0,60,121,0,1,3,0,.75,19,64,4,1,0);for(let y=121;y<124;y++){fence(1,59,y,1,1,25);fence(1,64,y,1,1,25)}

  mlSlab(1,44,104,29,20);   // Boden der Passage und der Treppen
  // ---------- Süden: Königstraße und Häuserblöcke ----------
  F(1,58,121,9,6,66);block(1,121,57,6,3,17);block(67,121,29,6,3,17);for(let x=3;x<56;x+=5)W(1,x,121,2,1,18);for(let x=69;x<95;x+=5)W(1,x,121,2,1,18);
  F(1,96,121,31,6,60);for(let k=0;k<10;k++)dc(40,97+R2()*28,122+R2()*4,1,0);
  for(const y of[123,126])dc(327,59.2,y,1,1.5708);for(const y of[122,125])dc(326,66,y,1,Math.PI);

  // ---------- Spawnpunkte ----------
  PS.push([44,55.5,2],[30,56,2],[60,55.5,2],[76,55.5,2],[96,76,2],[88,96,2],[72,104,1],[54,114,0],[44,103,1],[23,30,2],[47,35,2],[59,20,2],[80,30,1],[64,112,1]);
  ES.push([3,112,1],[124,112,1],[80,4,1],[100,40,1],[125,60,1],[20,70,1],[50,86,1],[96,62,1],[110,100,1],[20,64,0],[60,73,0],[90,81,0],[110,75,0],[46,114,0],[62,126,1],[5,120,1],[23,4,1.62],[59,4,1.62],[10,60,1],[85,92,1]);
  for(const p of PS)p[2]+=O;for(const p of ES)if(!(p[0]>14&&p[0]<119&&p[1]>58&&p[1]<89&&p[2]==0))p[2]+=O;
  const SPN=[...PS,...ES];DECO=DECO.filter(d=>!((d.t>=41&&d.t<=45||d.t==214)&&SPN.some(p=>Math.hypot(p[0]-d.x,p[1]-d.y)<1.6&&Math.abs((p[2]||0)-(d.z||0))<.5)));
 }});
 const sel=document.getElementById('mp');if(sel){const o=document.createElement('option');o.value=MI;o.textContent='Stuttgart Hbf';sel.appendChild(o)}

 // ======================= Züge im Kopfbahnhof =======================
 // Kommen von Norden, halten am Prellbock, fahren nach einer Weile rückwärts wieder hinaus.
 // Gleismitten: Gruppe g -> 20+g*6+1 (westliches Gleis) und 20+g*6+5 (östliches Gleis). Gleis 1 ist ganz im Osten.
 const GX=n=>{const g=7-((n-1)>>1);return 20+g*6+(n%2?5:1)};
 const TR=[{n:1,kind:'re',k:3,per:100,off:0},{n:5,kind:'ice',k:4,per:130,off:40},{n:8,kind:'re',k:3,per:90,off:70},{n:10,kind:'ice',k:4,per:150,off:15},{n:13,kind:'re',k:3,per:110,off:55},{n:16,kind:'re',k:2,per:120,off:90}];
 const CL2=5.05,ZT=2.62,STOP=52.9;
 for(const t of TR){t.x=GX(t.n);t.cars=[];for(let i=0;i<t.k;i++){const head=i==0||i==t.k-1;t.cars.push({t:t.kind=='ice'?(head?230:231):(i==0?232:233),rev:i>0&&i==t.k-1&&t.kind=='ice',F:null,d:null})}}
 function tpose(t,now){const s=((now/1000+t.off)%t.per+t.per)%t.per,D=60;
  if(s<16){const u=s/16;return{y:STOP-D*(1-u)*(1-u),v:2*D*(1-u)/16,ph:0}}
  if(s<48)return{y:STOP,v:0,ph:1};
  const k=s-48;const y=STOP-.5*.7*k*k;if(y<-30)return null;return{y,v:.7*k,ph:2}}
 let snd=null;
 function sound(lv,fr){if(typeof muted!='undefined'&&muted)return;try{if(!snd){ac();const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=300;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(mst);s.start();snd={f,g}}
  const tt=AC.currentTime;snd.g.gain.setTargetAtTime(lv,tt,.08);snd.f.frequency.setTargetAtTime(fr,tt,.1);snd.g.gain.setTargetAtTime(0,tt+.25,.15)}catch(e){}}
 function drop(c){if(c.d){const i=DECO.indexOf(c.d);if(i>=0)DECO.splice(i,1)}}
 function hideAll(){for(const t of TR)for(const c of t.cars)drop(c)}
 function placeCar(c,x,y,yaw){if(!c.F)c.F=MODFOR[c.t]();if(!c.d){c.d={x,y,z:ZT,t:c.t,r:yaw,moving:1};c.d.o={d:c.d,k:'m',F:[],hl:2.45,hw:.7,ca:1,sa:0,z0:ZT}}
  const d=c.d,co=Math.cos(yaw),si=Math.sin(yaw);let hz=0;
  d.o.M=c.F.map(f=>{const v=f.v.map(w=>[x+w[0]*co-w[1]*si,y+w[0]*si+w[1]*co,ZT+w[2]]);const a=v[0],b=v[1],q=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=q[0]-a[0],wy=q[1]-a[1],wz=q[2]-a[2];
   let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const l=Math.hypot(...n)||1;n=n.map(k=>k/l);let cx=0,cy=0,cz=0;for(const w of v){cx+=w[0];cy+=w[1];cz+=w[2];if(w[2]>hz)hz=w[2]}return{v,c:f.c,e:f.e,n,cx:cx/v.length,cy:cy/v.length,cz:cz/v.length}});
  d.x=x;d.y=y;d.r=yaw;d.o.x=x;d.o.y=y;d.o.h=hz;if(DECO.indexOf(d)<0)DECO.push(d)}
 const hitT=(t,p,x,y,z)=>{if(Math.abs(x-t.x)>.82||z<2.4||z>4.4)return false;const a=p.y,b=p.y-t.k*CL2;return y<a+.1&&y>b-.1};
 const pushT=(e,t)=>{const nx=t.x+(e.x>=t.x?1.6:-1.6);if(typeof can!='function'||can(nx,e.y,.15,3))e.x=nx};
 function tick(){if(!ML||cur!==MI){hideAll();if(snd)sound(0,300);return}
  const now=Date.now();let lv=0,fr=300;
  for(const t of TR){const p=tpose(t,now);if(!p){for(const c of t.cars)drop(c);continue}
   t.cars.forEach((c,i)=>{const cy=p.y-(2.5+i*CL2);if(cy<-12){drop(c);return}placeCar(c,t.x,cy,c.rev?-Math.PI/2:Math.PI/2)});
   const ya=p.y,yb=p.y-t.k*CL2,dist=Math.abs(me.x-t.x)+(me.y>ya?me.y-ya:me.y<yb?yb-me.y:0);
   const l2=(p.ph==1?.06:Math.min(.6,.15+p.v*.05))/(1+dist*dist*.01);if(l2>lv){lv=l2;fr=250+p.v*40}
   if(p.ph==2&&!t.honk&&dist<45){t.honk=1;const v=.1/(1+dist*.08);tone(330,326,.8,'sawtooth',v);tone(415,410,.8,'sawtooth',v*.8)}if(p.ph==0)t.honk=0;
   if(mode==1&&p.v>.3){const tm=performance.now();for(const pl of players){if(!pl.on||!pl.al)continue;if(hitT(t,p,pl.x,pl.y,pl.z||0)&&!(pl._trn>tm)){pl._trn=tm+1500;hurtP(pl,p.v>3?200:60);if(pl!==me)pushT(pl,t)}}
    for(const e of E){if(!e.dead&&hitT(t,p,e.x,e.y,e.z||0))hurtE(e,p.v>3?999:80,-1,{x:e.x,y:e.y})}}
   if(hitT(t,p,me.x,me.y,me.z||0))pushT(me,t)}
  sound(lv*.5,fr)}
 const R0=window.render;window.render=function(){try{tick()}catch(e){if(typeof ERRS!='undefined'&&ERRS.length<20)ERRS.push('S21-Zug: '+e.message)}return R0.apply(this,arguments)};
 window.S21={MI,TR,tpose,NODES};
})();
