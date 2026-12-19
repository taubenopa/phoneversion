// TAUBENGAME - Karte "Dortmund Hbf": Hauptbahnhof nach Satellitenbild, mit echten Stockwerken (js/ml.js)
// Norden oben (kleines y). Gleise West-Ost auf dem Damm (Ebene 1), Personentunnel darunter, Empfangsgebäude von 1952
// mit fünf Glasbildern am Königswall, Vorplatz mit U-Bahn-Pavillon, Kopfgleise + Parkplatz im Westen, Fußballmuseum,
// Platz der Deutschen Einheit (Weihnachtsmarkt), Stadtbibliothek, Dortmunder U, Katharinentreppen, Nordausgang mit
// Parkplatz Nord und Fernbus-Haltestellen. ICE, RE und S-Bahn fahren ein, halten und fahren weiter.
(function(){
 const RND=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(97531);
 const cv=(f,w)=>{const c=document.createElement('canvas');c.width=w||64;c.height=64;const g=c.getContext('2d');f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 const txt=(g,t,x,y,sz,col,glow)=>{g.font='bold '+sz+'px monospace';g.textAlign='center';g.textBaseline='middle';if(glow){g.shadowColor=glow;g.shadowBlur=5}g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0};
 const sign=(bg,t,col,sz)=>g=>{g.fillStyle='#e6e4de';g.fillRect(0,0,64,64);g.fillStyle=bg;g.fillRect(0,6,64,22);txt(g,t,32,17,sz||10,col)};
 const winF=(base,lit)=>[g=>{g.fillStyle=base;g.fillRect(0,0,64,64);noise(g,200,.08,.04);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#2a3038';g.fillRect(x,y,22,22);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-1,y+22,24,2)}},
  g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<lit){g.fillStyle=RND()<.6?'rgba(255,225,170,.6)':'rgba(170,200,255,.5)';g.fillRect(x+2,y+2,18,18)}}];
 // ---------- Wände ----------
 T(1,g=>{g.fillStyle='#9c9e9f';g.fillRect(0,0,64,64);noise(g,500,.1,.06)});
 T(2,g=>{g.fillStyle='#d8d2c4';g.fillRect(0,0,64,64);g.fillStyle='#bfb8a8';for(let y=0;y<64;y+=16)g.fillRect(0,y,64,1);for(let x=0;x<64;x+=32)g.fillRect(x,0,1,64);noise(g,200,.05,.04)});   // Naturstein-Platten Empfangsgebäude
 T(3,g=>{g.fillStyle='#5b3a30';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=['#6e4538','#5f3a2f','#734b3c','#663f33'][RND()*4|0];g.fillRect(x+1,y+1,14,6)}noise(g,300,.12,.04)});   // Damm-Backstein
 T(4,g=>{g.fillStyle='#ecebe6';g.fillRect(0,0,64,64);noise(g,150,.03,.04);g.fillStyle='#8d8a84';g.fillRect(0,60,64,4)});
 T(5,g=>{g.fillStyle='#e9eef2';g.fillRect(0,0,64,64);g.fillStyle='#d3dbe2';for(let x=0;x<64;x+=16)g.fillRect(x,0,1,64);g.fillStyle='#e2001a';g.fillRect(0,44,64,3)});   // Tunnel: helles Glas
 {const a=winF('#c9c2b4',.35);T(6,a[0],a[1]);const b=winF('#9aa3ab',.35);T(7,b[0],b[1]);}
 T(8,g=>{g.fillStyle='#7d3a2a';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=['#8a4232','#76372a','#91493a'][RND()*3|0];g.fillRect(x+1,y+1,14,6)}for(const x of[8,38]){g.fillStyle='#1f262e';g.fillRect(x,12,18,40)}},g=>{for(const x of[8,38])if(RND()<.5){g.fillStyle='rgba(255,230,170,.5)';g.fillRect(x+2,14,14,36)}});   // Dortmunder U
 T(9,g=>{g.fillStyle='#dfe2e5';g.fillRect(0,0,64,64);g.fillStyle='#c7cbd0';for(let y=0;y<64;y+=8)g.fillRect(0,y,64,1);g.fillStyle='#2b2f35';g.fillRect(0,40,64,14)},g=>{const C=['#ffffff','#e2001a','#ffd400'];for(let x=0;x<64;x+=4){g.fillStyle=C[(x/4|0)%3];g.globalAlpha=.6;g.fillRect(x,42,3,10)}g.globalAlpha=1});   // Fußballmuseum mit LED-Band
 T(10,g=>{g.fillStyle='#5d8f97';g.fillRect(0,0,64,64);g.fillStyle='#3f6b72';for(let x=0;x<64;x+=8)g.fillRect(x,0,2,64);for(let y=0;y<64;y+=16)g.fillRect(0,y,64,2)},g=>{g.fillStyle='rgba(190,240,240,.25)';g.fillRect(2,2,60,12)});   // Bibliothek Glas
 T(16,g=>{g.fillStyle='#8d8f91';g.fillRect(0,0,64,64);noise(g,300,.1,.05);g.fillStyle='#16181b';g.beginPath();g.moveTo(8,64);g.lineTo(8,26);g.quadraticCurveTo(32,4,56,26);g.lineTo(56,64);g.fill()});   // Tunnelportal
 T(17,sign('#c8281e','BURGER','#ffd23a'));T(18,sign('#8a5a2a','BÄCKEREI','#fff4dc',9));T(19,sign('#1d3f8a','PRESSE','#ffffff'));
 T(20,g=>{g.fillStyle='#e6e4de';g.fillRect(0,0,64,64);g.fillStyle='#e2001a';g.fillRect(0,6,64,22)},g=>{txt(g,'REISE-',32,13,9,'#ffffff');txt(g,'ZENTRUM',32,23,9,'#ffffff')});
 T(21,g=>{g.fillStyle='#16181d';g.fillRect(0,0,64,64);g.fillStyle='#0b0c0f';g.fillRect(3,3,58,58)},g=>{const R=[['ABFAHRT',''],['ICE KÖLN','7'],['RE1 AACHEN','16'],['S1 SOLINGEN','6'],['RE6 MINDEN','21'],['IC BERLIN','31'],['RB43 DORSTEN','2']];g.font='bold 6px monospace';g.textBaseline='top';R.forEach((r,i)=>{g.fillStyle=i?'#f8f8f8':'#ffd400';g.textAlign='left';g.fillText(r[0],4,5+i*8);g.textAlign='right';g.fillStyle='#ffd400';g.fillText(r[1],60,5+i*8)})});
 ['2-5','6|7','11|16','21|23','26|31'].forEach((n,k)=>T(22+k,g=>{g.fillStyle='#8d8f91';g.fillRect(0,0,64,64);noise(g,200,.08,.04);g.fillStyle='#1d3f8a';g.fillRect(4,10,56,24)},g=>{txt(g,'GLEIS',32,16,8,'#ffffff');txt(g,n,32,27,11,'#ffffff')}));
 T(27,g=>{g.fillStyle='#22252c';g.fillRect(0,0,64,64)},g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#ffcc00');q.addColorStop(1,'#ff7a00');g.fillStyle=q;g.fillRect(4,4,56,56);txt(g,'DORTMUND',32,24,9,'#1a1a1a');txt(g,'TAUBEN',32,38,10,'#1a1a1a');txt(g,'2026',32,50,8,'#1a1a1a')});   // Werbung
 T(28,g=>{g.fillStyle='#e6e4de';g.fillRect(0,0,64,64);g.fillStyle='#1b7a3a';g.fillRect(0,6,64,22)},g=>{txt(g,'FERNBUS',32,17,9,'#ffffff')});
 T(29,g=>{g.fillStyle='#e6e4de';g.fillRect(0,0,64,64);g.fillStyle='#1d3f8a';g.fillRect(14,8,36,36)},g=>{txt(g,'U',32,27,28,'#ffffff')});
 T(30,g=>{g.fillStyle='#9c9e9f';g.fillRect(0,0,64,64);g.fillStyle='#1b4fa8';g.fillRect(14,10,36,36)},g=>{txt(g,'P',32,29,28,'#ffffff')});
 T(31,g=>{g.fillStyle='#5b3a30';g.fillRect(0,0,64,64);noise(g,300,.12,.04);const C=['#ffd400','#e2001a','#22c55e','#3b82f6','#ff5ac8'];for(let k=0;k<6;k++){g.strokeStyle=C[RND()*5|0];g.lineWidth=3+RND()*3;g.beginPath();g.moveTo(RND()*64,10+RND()*44);g.bezierCurveTo(RND()*64,RND()*64,RND()*64,RND()*64,RND()*64,10+RND()*44);g.stroke()}});   // Damm mit Graffiti
 T(33,g=>{g.fillStyle='#a9bccb';g.fillRect(0,0,64,64);g.fillStyle='#d9dde2';g.fillRect(0,0,64,6);g.fillStyle='#7d8790';g.fillRect(0,6,64,2);for(let x=0;x<64;x+=32)g.fillRect(x,8,2,56)});
 T(34,g=>{g.fillStyle='#a9adb3';g.fillRect(0,0,64,64);noise(g,200,.08,.05);g.fillStyle='#c8ccd2';g.fillRect(0,0,64,5)});
 T(35,g=>{g.fillStyle='#7b8087';g.fillRect(0,0,64,64);g.fillStyle='#5f646b';g.fillRect(28,0,8,64)});   // Säule
 T(36,g=>{g.fillStyle='#e9e7e1';g.fillRect(0,0,64,64);g.fillStyle='#d23a2a';g.fillRect(0,0,64,10);for(let k=0;k<5;k++){g.fillStyle=['#1d4ed8','#e2001a','#ffd400','#16a34a','#111827'][k];g.fillRect(4+k*12,20,10,16);g.fillRect(2+k*12,20,14,5)}},g=>{txt(g,'TRIKOTS',32,50,8,'#333333')});   // Museum: Trikotwand
 {const a=winF('#b9b2a4',.4);T(37,a[0],a[1]);const b=winF('#7f8a93',.45);T(38,b[0],b[1]);}
 T(39,g=>{g.fillStyle='#202226';g.fillRect(0,0,64,64);g.fillStyle='#14161a';g.fillRect(4,26,56,34)},g=>{g.fillStyle='rgba(255,240,210,.7)';g.fillRect(6,28,52,30);txt(g,'SHOP',32,13,12,'#ffd400')});
 T(40,g=>{g.fillStyle='#6b6f75';g.fillRect(0,0,64,64);for(let y=2;y<64;y+=6){g.fillStyle='#7c8087';g.fillRect(2,y,60,4)}});
 // Schriftzüge HAUPTBAHNHOF / DORTMUND
 const word=(w,id0)=>{for(let k=0;k*2<w.length;k++){const s2=w.substr(k*2,2);T(id0+k,g=>{g.fillStyle='#d8d2c4';g.fillRect(0,0,64,64)},g=>{txt(g,s2[0],17,34,34,'#1d3f8a');txt(g,s2[1]||'',47,34,34,'#1d3f8a')})}};
 word('HAUPTBAHNHOF',100);word('DORTMUND',110);
 // fünf Glasbilder (Berufe aus Dortmund), je 3 Felder breit
 const GLAS=[['#1e3a8a','#facc15','BERGMANN'],['#7c2d12','#fb923c','STAHL'],['#14532d','#fde047','BRAUER'],['#1e1b4b','#60a5fa','EISENBAHN'],['#581c87','#f472b6','BAU']];
 GLAS.forEach(([bg,ac,nm],w)=>{const big=document.createElement('canvas');big.width=192;big.height=64;const g=big.getContext('2d');
  for(let k=0;k<120;k++){g.fillStyle=[bg,ac,'#e5e7eb','#0ea5e9','#ef4444','#22c55e',bg][RND()*7|0];g.beginPath();const x=RND()*192,y=RND()*64;g.moveTo(x,y);for(let j=0;j<3;j++)g.lineTo(x+(RND()-.5)*40,y+(RND()-.5)*30);g.fill()}
  g.strokeStyle='#111';g.lineWidth=1.2;for(let k=0;k<40;k++){g.beginPath();g.moveTo(RND()*192,RND()*64);g.lineTo(RND()*192,RND()*64);g.stroke()}
  g.fillStyle='#fff6cf';g.globalAlpha=.95;g.shadowColor='#000';g.shadowBlur=3;const F=[ // einfache Figuren
   ()=>{g.fillRect(86,14,20,8);g.beginPath();g.arc(96,26,7,0,7);g.fill();g.fillRect(88,33,16,22);g.fillRect(104,24,30,4);g.fillRect(130,18,4,18);g.fillStyle='#fde047';g.fillRect(92,12,8,4)},
   ()=>{g.beginPath();g.arc(70,22,7,0,7);g.fill();g.fillRect(62,29,16,26);g.fillRect(78,34,40,4);g.fillStyle='#f97316';g.beginPath();g.arc(124,40,12,0,7);g.fill()},
   ()=>{g.beginPath();g.arc(80,22,7,0,7);g.fill();g.fillRect(72,29,16,26);g.beginPath();g.ellipse(120,42,16,13,0,0,7);g.fill();g.fillStyle='#b45309';g.fillRect(108,32,24,20)},
   ()=>{g.fillRect(40,30,110,18);g.fillRect(140,18,14,30);for(const x of[55,80,105,130]){g.beginPath();g.arc(x,50,7,0,7);g.fill()}g.fillStyle='#93c5fd';g.fillRect(48,33,80,8)},
   ()=>{g.fillRect(60,50,80,4);for(let k=0;k<4;k++)g.fillRect(70+k*18,20+k*6,14,30-k*6);g.beginPath();g.arc(150,24,7,0,7);g.fill();g.fillRect(144,31,12,20)}][w];F();g.globalAlpha=1;g.shadowBlur=0;
  for(let p=0;p<3;p++){const base=cv(c=>{c.fillStyle='#2b2b30';c.fillRect(0,0,64,64);c.globalAlpha=.35;c.drawImage(big,-p*64,0);c.globalAlpha=1;c.fillStyle='#8d8f91';c.fillRect(0,0,64,3);c.fillRect(0,61,64,3)}),
   em=cv(c=>{c.drawImage(big,-p*64,0);c.fillStyle='rgba(0,0,0,1)';c.fillRect(0,0,64,3);c.fillRect(0,61,64,3);if(p==0)c.fillRect(0,0,5,64);if(p==2)c.fillRect(59,0,5,64)});TEX[120+w*3+p]=[base,em]}});
 // ---------- Böden ----------
 T(50,g=>{g.fillStyle='#cdc8bd';g.fillRect(0,0,64,64);g.fillStyle='rgba(0,0,0,.1)';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}noise(g,400,.05,.06)});   // Halle
 T(51,g=>{g.fillStyle='#e3e3df';g.fillRect(0,0,64,64);g.fillStyle='#cfcfca';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Tunnel
 T(52,g=>{g.fillStyle='#8f9194';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#9a9c9f','#86888b','#939598'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});   // Bahnsteig
 T(53,g=>{g.fillStyle='#8f9194';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#9a9c9f','#86888b'][RND()*2|0];g.fillRect(x+1,y+1,14,14)}g.fillStyle='#f2f2ee';g.fillRect(0,28,64,4);g.fillStyle='#d4d4cf';for(let x=2;x<64;x+=6)for(let y=36;y<46;y+=5)g.fillRect(x,y,3,3)});   // Bahnsteigkante (weiße Linie + Rillen)
 const ballast=g=>{g.fillStyle='#6b645b';g.fillRect(0,0,64,64);for(let k=0;k<700;k++){g.fillStyle=['#7a7268','#5c564e','#857d72','#4f4a43'][RND()*4|0];g.fillRect(RND()*64|0,RND()*64|0,2,2)}};
 T(54,g=>{ballast(g);for(let x=2;x<64;x+=10){g.fillStyle='#4a3b2e';g.fillRect(x,20,6,44)}g.fillStyle='#b9bcc0';g.fillRect(0,40,64,4);g.fillStyle='#55585c';g.fillRect(0,44,64,2)});   // Gleis oben (linke Schiene unten)
 T(55,g=>{ballast(g);for(let x=2;x<64;x+=10){g.fillStyle='#4a3b2e';g.fillRect(x,0,6,44)}g.fillStyle='#b9bcc0';g.fillRect(0,20,64,4);g.fillStyle='#55585c';g.fillRect(0,24,64,2)});
 T(56,ballast);
 T(57,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05)});
 T(58,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(8,61,28,3)});
 T(59,g=>{g.fillStyle='#a8a49c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#b3afa7','#9d9991','#aaa69e'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});
 T(60,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(0,0,3,64)});
 T(61,g=>{g.fillStyle='#c9c3b7';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*8;x<64;x+=16){g.fillStyle=['#d2ccc0','#bfb9ad','#c7c1b5'][RND()*3|0];g.fillRect(x+1,y+1,14,6)}});   // Vorplatz
 T(62,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,600,.15,.05);g.fillStyle='#e9e9e4';for(let x=4;x<64;x+=16)g.fillRect(x,0,8,64)});
 T(63,g=>{g.fillStyle='#7e7b74';g.fillRect(0,0,64,64);noise(g,1500,.2,.12)});
 T(64,g=>{g.fillStyle='#a3a5a8';g.fillRect(0,0,64,64);noise(g,300,.08,.05);g.fillStyle='#f2c200';g.fillRect(0,0,64,4)});
 T(65,g=>{g.fillStyle='#4f7f37';g.fillRect(0,0,64,64);for(let k=0;k<500;k++){g.fillStyle=RND()<.5?'#5f9442':'#3f6a2b';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});
 T(66,g=>{g.fillStyle='#2e3137';g.fillRect(0,0,64,64);noise(g,300,.1,.04)});
 T(67,g=>{for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*16-16;x<64;x+=32){g.fillStyle=['#a57a4c','#b3875a','#987046'][RND()*3|0];g.fillRect(x,y,32,8);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,y+7,32,1)}});
 T(68,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#f2c200';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64)});
 T(69,g=>{g.fillStyle='#77726a';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*4;x<64;x+=8){g.fillStyle=['#837d74','#6c675f','#7b766d'][RND()*3|0];g.fillRect(x+1,y+1,6,6)}});   // Kopfsteinpflaster
 T(70,g=>{g.fillStyle='#8f8c87';g.fillRect(0,0,64,64);noise(g,300,.1,.05)});
 T(71,g=>{g.fillStyle='#3f8a3a';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=16){g.fillStyle='#46963f';g.fillRect(x,0,8,64)}g.fillStyle='#f5f5f5';g.fillRect(0,30,64,3)});   // Kunstrasen
 // ---------- Decken ----------
 T(80,g=>{g.fillStyle='#ebe9e3';g.fillRect(0,0,64,64);g.fillStyle='#d2cfc7';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}},g=>{g.fillStyle='rgba(255,250,235,.95)';g.beginPath();g.arc(16,16,6,0,7);g.arc(48,48,6,0,7);g.fill()});
 T(81,g=>{g.fillStyle='#8f9194';g.fillRect(0,0,64,64);noise(g,300,.08,.04)},g=>{g.fillStyle='rgba(240,248,255,.9)';g.fillRect(6,30,52,3)});
 T(82,g=>{g.fillStyle='#5a6068';g.fillRect(0,0,64,64);g.fillStyle='#4a5058';for(let x=0;x<64;x+=8)g.fillRect(x,0,3,64)},g=>{g.fillStyle='rgba(255,252,235,.9)';g.fillRect(4,30,56,4)});
 T(83,g=>{g.fillStyle='#f2f2ef';g.fillRect(0,0,64,64);g.fillStyle='#dcdcd8';for(let k=0;k<64;k+=16)g.fillRect(0,k,64,1)},g=>{g.fillStyle='rgba(255,255,255,.95)';g.fillRect(0,30,64,4)});
 T(84,g=>{g.fillStyle='#b5b8bc';g.fillRect(0,0,64,64);noise(g,200,.08,.05)});

 // ======================= 3D-Modelle =======================
 const EM=(r,g,b)=>{const a=[r,g,b];a.e=1;return a};const M=MODELS;
 const TRC={ice:{b:[238,240,243],s:[200,20,30],w:[38,42,50],h:1.25},re:{b:[200,28,38],s:[240,240,240],w:[38,42,50],h:1.5},s:{b:[205,30,40],s:[245,245,245],w:[38,42,50],h:1.3}};
 M.tcar=(kind,head)=>{const m=MB(),C=TRC[kind],L=2.45,f=head?L-1.15:L;
  m.bx(-L,f,-.68,.68,.22,C.h,C.b,{top:shadeC(C.b,.85)});for(const s of[-1,1]){m.decV(s*.681,s,-L+.35,f-.25,C.h*.56,C.h*.82,C.w);m.decV(s*.682,s,-L,f,.34,.44,C.s);
   for(const u of[-L+.6,f-.6])m.decV(s*.683,s,u-.25,u+.25,.3,C.h*.84,shadeC(C.b,.8))}
  m.bx(-L+.03,f-.03,-.5,.5,C.h,C.h+.08,[90,94,100]);for(const u of[-L+.75,L-.75])m.bx(u-.5,u+.5,-.56,.56,0,.22,[42,42,46]);
  if(!head)m.decU(-L-.001,-1,-.6,.6,.3,C.h*.9,[70,72,78]);
  if(head){if(kind=='ice'){m.fr([f,L,-.68,.68],[f,L-.55,-.5,.5],.22,C.h,C.b,{top:C.b});m.fr([f-.001,L-.55,-.5,.5],[f,L-.8,-.4,.4],C.h,C.h+.06,C.b);m.decU(L-.15,1,-.35,.35,C.h*.62,C.h*.85,C.w);m.decV(-.69,-1,f,L-.1,.34,.44,C.s);m.decV(.69,1,f,L-.1,.34,.44,C.s)}
   else{m.bx(f,L,-.68,.68,.22,C.h,C.b,{top:shadeC(C.b,.85)});m.decU(L+.001,1,-.55,.55,C.h*.55,C.h*.88,C.w);m.decU(L+.002,1,-.6,.6,.3,.42,[245,245,245])}
   for(const v of[-.4,.4])m.decU(L+.003,1,v-.08,v+.08,.45,.55,EM(255,250,220))}
  return m.F};
 M.coach=()=>{const m=MB(),b=[34,86,160];m.bx(-1.7,1.7,-.58,.58,.18,1.3,b,{top:[240,240,240]});for(const s of[-1,1]){m.decV(s*.581,s,-1.5,1.5,.65,1.15,[30,34,42]);m.decV(s*.582,s,-1.7,1.7,.3,.4,[255,255,255])}m.decU(1.701,1,-.5,.5,.55,1.2,[30,34,42]);for(const u of[-1.1,1.1])for(const v of[-.59,.53])m.cy(u,v,.18,.18,.06,8,[22,22,24],'v');return m.F};
 M.bude=()=>{const m=MB(),w=[120,78,44];m.bx(-.8,.8,-.55,.55,0,.5,w,{top:[150,104,62]});for(const u of[-.75,.75])for(const v of[-.5,.5])m.bx(u-.04,u+.04,v-.04,v+.04,.5,1.0,w);m.fr([-.95,.95,-.7,.7],[-.2,.2,-.05,.05],1.0,1.45,[180,30,30]);for(let k=0;k<7;k++)m.ball(-.72+k*.24,-.58,.98,.04,EM(...[[255,220,120],[255,80,80],[120,200,255]][k%3]));m.bx(-.6,.6,-.5,-.3,.5,.62,[200,40,40]);return m.F};
 M.trophy=()=>{const m=MB(),gd=[212,175,55];m.bx(-.3,.3,-.3,.3,0,.55,[30,32,38],{top:[50,52,58]});m.cy(0,0,.55,.06,.12,8,gd);m.cone(0,0,.67,.07,.95,.17,10,gd);m.cy(0,0,.95,.17,.04,10,gd);for(const s of[-1,1])m.bx(s*.17,s*.24,-.02,.02,.75,.92,gd);return m.F};
 M.bigU=()=>{const m=MB(),gd=EM(230,185,60);m.bx(-1.1,-.6,-.15,.15,.6,2.8,gd);m.bx(.6,1.1,-.15,.15,.6,2.8,gd);m.bx(-1.1,1.1,-.15,.15,0,.6,gd);m.bx(-.6,.6,-.15,.15,.6,.9,gd);m.bx(-.05,.05,-.05,.05,0,.01,[0,0,0]);return m.F};
 M.xtree=()=>{const m=MB();m.cy(0,0,0,.12,.4,6,[90,60,36]);for(let k=0;k<4;k++)m.cone(0,0,.4+k*.55,1.0-k*.2,1.2+k*.55,0,10,[30,100+k*10,45]);for(let k=0;k<22;k++){const a=k*2.4,h=.6+(k%11)*.2,r=(1.05-h*.33);m.ball(Math.cos(a)*r,Math.sin(a)*r,h,.06,EM(...[[255,40,40],[255,220,80],[120,200,255],[255,255,255]][k%4]))}m.ball(0,0,2.9,.14,EM(255,230,90));return m.F};
 M.buffer=()=>{const m=MB();m.bx(-.15,.15,-.7,.7,0,.55,[200,30,30]);for(const v of[-.45,.45])m.cy(.15,v,.35,.12,.12,8,[40,40,44],'v');m.bx(-.16,.16,-.71,.71,.42,.5,[245,245,245]);return m.F};
 M.tmach=()=>{const m=MB();m.bx(-.25,.25,-.2,.2,0,1.0,[220,30,40],{top:[200,24,34]});m.decV(-.201,-1,-.18,.18,.6,.85,EM(140,200,255));m.decV(-.202,-1,-.1,.1,.4,.48,[30,30,30]);return m.F};
 M.goal=()=>{const m=MB(),w=[245,245,245];for(const v of[-1,1])m.bx(-.05,.05,v-.05,v+.05,0,.85,w);m.bx(-.05,.05,-1.05,1.05,.8,.88,w);for(const v of[-1,1])m.bx(-.6,0,v-.02,v+.02,0,.05,w);return m.F};
 M.pyramid=()=>{const m=MB();m.fr([-2,2,-2,2],[-.1,.1,-.1,.1],0,1.4,[150,200,215]);return m.F};
 M.bikes=()=>{const m=MB();for(let k=0;k<5;k++){const u=-.7+k*.35;m.bx(u-.02,u+.02,-.2,.2,.2,.24,[150,154,160]);m.cy(u,-.2,.18,.16,.03,10,[30,30,34],'v');m.cy(u,.17,.18,.16,.03,10,[30,30,34],'v')}return m.F};
 M.psign=()=>{const m=MB();m.cy(0,0,0,.04,1.7,6,[120,124,130]);m.bx(-.45,.45,-.04,.04,1.7,2.0,[29,63,138]);m.decV(-.041,-1,-.35,.35,1.75,1.95,EM(255,255,255));m.decV(.041,1,-.35,.35,1.75,1.95,EM(255,255,255));return m.F};
 M.clock=()=>{const m=MB();m.cy(0,0,0,.05,2.0,6,[60,64,70]);m.cy(0,-.06,2.15,.22,.12,12,[240,240,240],'v',[30,30,30]);return m.F};
 M.escal=()=>{const m=MB();m.bx(-.5,.5,-.3,.3,0,.12,[150,154,160]);return m.F};
 const NEWM={230:()=>M.tcar('ice',1),231:()=>M.tcar('ice',0),232:()=>M.tcar('re',1),233:()=>M.tcar('re',0),234:()=>M.tcar('s',1),235:()=>M.tcar('s',0),236:()=>M.coach(),237:()=>M.bude(),238:()=>M.trophy(),239:()=>M.bigU(),240:()=>M.xtree(),241:()=>M.buffer(),242:()=>M.tmach(),243:()=>M.goal(),244:()=>M.pyramid(),245:()=>M.bikes(),246:()=>M.psign(),247:()=>M.clock()};
 const HIT={230:{hl:2.45,hw:.7},231:{hl:2.45,hw:.7},232:{hl:2.45,hw:.7},233:{hl:2.45,hw:.7},234:{hl:2.45,hw:.7},235:{hl:2.45,hw:.7},236:{hl:1.7,hw:.58},237:{hl:.85,hw:.6},238:{hl:.3,hw:.3},239:{r:.001},240:{r:.6},241:{hl:.2,hw:.72},242:{hl:.25,hw:.2},243:{r:.001},244:{r:.001},245:{hl:.8,hw:.22},246:{r:.06},247:{r:.06}};
 for(const k in NEWM){const t=+k;MODFOR[t]=NEWM[k];D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:cv(()=>{}),z:0,m3:1}}
 Object.assign(BIGB,{230:1,231:1,232:1,233:1,234:1,235:1,236:1});

 // ======================= Karte =======================
 const MI=MAPS.length;
 MAPS.push({nm:'Dortmund Hbf',n:96,ml:1,hbf:1,bt:1,es:[],ps:[],jp:[],o:{sky:0,fog:.022},lights:[],
 b(){
  let sd=1910;const R2=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const L=mlInit(4);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  L.TOPDEF=59;L.CEILDEF=81;L.ROOFT=63;L.EDGE=84;L.WALLTOP=34;L.amb=.46;L.sun=1.0;
  const MP=MAPS[MI],ES=MP.es,PS=MP.ps;ES.length=0;PS.length=0;
  const W=mlWall,P=mlPart,S=mlSlab,H=mlHole,F=mlFloor,C=mlCeil,CL=mlClear,NL=4,N2=96;
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});const li=(x,y,z,r,s)=>mlLight(x,y,z,r,s);
  const roomL=(l,x,y,w,h,s,st)=>{st=st||4;for(let j=y+1;j<y+h;j+=st)for(let i=x+1;i<x+w;i+=st)mlLight(i+.5,j+.5,l+.9,st+1.5,s||.5)};
  const block=(x,y,w,h,lv,tex)=>{for(let l=0;l<lv;l++)W(l,x,y,w,h,tex);if(lv<NL)S(lv,x,y,w,h,63,81)};   // massives Gebäude
  // Grund: Gehweg; Rand: Stadthäuser, an den Gleisen Tunnelportale
  F(0,0,0,N2,N2,59);
  for(let l=0;l<NL;l++){W(l,0,0,N2,1,6);W(l,0,95,N2,1,7);W(l,0,0,1,N2,6);W(l,95,0,1,N2,7)}
  for(let y=12;y<=49;y++)for(const x of[0,95]){if(x==95&&y>41)continue;W(0,x,y,1,1,3);W(1,x,y,1,1,16);W(2,x,y,1,1,1);mlBarrier(3,x,y,1,1)}
  // ---------- Nordseite: Steinstraße, Parkplatz Nord, Nordausgang, Fernbus ----------
  F(0,1,1,94,3,57);for(let x=1;x<95;x++)F(0,x,2,1,1,58);F(0,1,4,94,1,59);for(let x=1;x<95;x++)P(0,x,4,1,1,70,.06,1,0,70);for(const x of[46,47])CL(0,x,4,1,1);
  F(0,1,5,38,7,57);for(const y of[5,6,9,10])for(let x=2;x<38;x++)F(0,x,y,1,1,60);
  for(const y of[5.6,10.4])for(let x=2.6;x<37;x+=1.5)if(R2()<.7)dc([41,42,43,44,45][(R2()*5)|0],x,y,0,1.5708+(R2()<.5?0:3.14159));
  for(const x of[8,20,32])dc(118,x,7.8,0,1.5708);W(0,38,5,1,1,30);
  F(0,39,5,17,7,61);   // Nordvorplatz
  for(let l=0;l<1;l++){for(let x=42;x<=51;x++){if(x<44||x>49)P(0,x,8,1,1,34,.1,1,1,34)}P(0,42,9,1,3,34,.1,1,1,34);P(0,51,9,1,3,34,.1,1,1,34)}S(1,42,8,10,4,63,83);F(0,43,9,8,3,51);li(46.5,10,.9,4,.6);
  dc(245,40.5,6.5,0,0);dc(245,53.5,6.5,0,0);dc(247,46.5,5.6,0,0);dc(122,40.5,10,0,1.5708);
  F(0,56,5,39,7,68);for(const x of[60,70,80,90]){dc(120,x,5.5,0,0);W(0,x+3,5,1,1,28)}dc(236,64,8.6,0,0);dc(236,75,8.6,0,0);dc(236,86,8.6,0,3.14159);
  // ---------- Gleisfeld auf dem Damm (y 12..41, Ebene 1) ----------
  const GY0=12,GY1=41;W(0,1,GY0,94,GY1-GY0+1,3);S(1,1,GY0,94,GY1-GY0+1,56,81);
  for(let x=1;x<95;x+=7)W(0,x,GY0,1,1,31);   // Graffiti an der Nordseite des Damms
  const TRK=[12,18,20,26,28,34,36];for(const t of TRK){F(1,1,t,94,1,54);F(1,1,t+1,94,1,55)}
  const PLAT=[[14,'26|31',26],[22,'21|23',25],[30,'11|16',24],[38,'6|7',23]];
  for(const[p,nm,sg] of PLAT){P(1,12,p,72,4,52,.38,1,0,52);for(let x=12;x<84;x++){ML.TT[1][p*N2+x]=53;ML.TT[1][(p+3)*N2+x]=53}
   S(3,14,p,68,4,63,82);for(let x=18;x<82;x+=8){W(1,x,p+1,1,1,x==58?sg:35);W(2,x,p+1,1,1,35)}for(let x=16;x<82;x+=5)li(x,p+2,1.9,4,.45);
   for(const x of[30,64])dc(188,x,p+2.5,1.38,0);for(const x of[24,40,58,74])dc(187,x,p+2.6,1.38,0);dc(246,44,p+.6,1.38,0);dc(191,36,p+2.6,1.38);dc(191,70,p+2.6,1.38)}
  // Personentunnel (x 44..49, Ebene 0) mit Treppen hoch zu jedem Bahnsteig
  CL(0,44,GY0,6,GY1-GY0+1);F(0,44,GY0,6,GY1-GY0+1,51);C(0,44,GY0,6,GY1-GY0+1,83);W(0,43,GY0,1,GY1-GY0+1,5);W(0,50,GY0,1,GY1-GY0+1,5);
  for(let y=GY0+1;y<=GY1;y+=3)li(46.5,y,.9,4,.6);for(const y of[16,24,32])W(0,43,y,1,1,27);
  for(const[p] of PLAT){const y=p+1;CL(0,50,y,4,2);mlRamp(0,50,y,1,0,4,0,.8,64,64,2,0,1);H(1,49,y,5,2);CL(1,49,y,6,2);P(1,55,y,1,2,64,.19,1,0,64);dc(188,46.5,y+.9,0,1.5708)}
  // ---------- Empfangsgebäude (x 32..60, y 42..49) ----------
  const BX0=32,BX1=60,BY0=42,BY1=49;
  for(let l=0;l<2;l++){W(l,BX0,BY0,29,1,2);W(l,BX0,BY1,29,1,2);W(l,BX0,BY0,1,8,2);W(l,BX1,BY0,1,8,2)}
  S(1,BX0,BY0,29,8,50,80);S(2,BX0,BY0,29,8,63,80);S(2,BX0,50,29,2,34,80);   // weit vorkragendes Dach
  H(1,38,43,17,6);CL(0,44,BY0,6,1);   // Halle über zwei Etagen, Durchgang zum Tunnel
  for(let x=33;x<=59;x++)if(!((x>=40&&x<=41)||(x>=45&&x<=47)||(x>=51&&x<=52)))P(0,x,BY1,1,1,34,.12,.92,1,34);else CL(0,x,BY1,1,1);
  for(let w=0;w<5;w++)for(let p=0;p<3;p++)W(1,39+w*3+p,BY1,1,1,120+w*3+p);   // die fünf Glasbilder
  for(let k=0;k<6;k++)W(1,33+k,BY1,1,1,100+k);for(let k=0;k<4;k++)W(1,55+k,BY1,1,1,110+k);
  F(0,33,43,27,6,50);C(1,38,43,17,6,80);
  // West: Reisezentrum + Treppe zur Galerie und zum Kopfbahnsteig
  W(0,37,43,1,6,4);CL(0,37,48,1,1);W(0,37,44,1,2,20);W(0,33,43,4,2,4);W(0,33,45,1,3,4);W(0,36,45,1,3,4);for(let k=0;k<3;k++)dc(182,38.7,44.2+k*1.15,0,1.5708);
  mlRamp(0,34,47,0,-1,3,0,.75,64,64,2,1,0);H(1,34,45,2,4);
  for(let y=43;y<=48;y++)P(1,37,y,1,1,33,.45,1,1,34);CL(1,BX0,44,1,4);roomL(1,33,43,4,6,.5,3);roomL(0,33,43,4,6,.55,3);
  // Ost: Burger-Restaurant
  W(0,55,43,1,6,4);CL(0,55,46,1,2);W(0,55,45,1,1,17);F(0,56,43,4,6,61);dc(194,58,43.4,0,3.14159);dc(193,57,46);dc(193,58.8,47.6);dc(193,57,48.3);roomL(0,55,43,5,6,.6,3);
  // Halle: Abfahrtstafeln, Automaten, Bäcker- und Presse-Inseln
  W(0,42,44,2,1,18);W(0,50,44,2,1,19);dc(194,43,45.3,0,0);dc(192,51,45.3,0,0);for(const x of[39.4,53.6])dc(242,x,43.4,0,0);dc(242,39.4,44.3,0,0);
  W(1,46,43,2,1,21);dc(188,46.9,46.5,0,0);dc(190,46.9,47.8,0,0);for(const x of[40,53])dc(187,x,47.6,0,0);dc(191,44.6,48.4);dc(191,49.4,48.4);
  for(let x=39;x<55;x+=3)for(const y of[44,47])li(x+.5,y+.5,1.85,4,.45);
  // ---------- Kopfgleise im Westen (x 1..31, y 42..49) ----------
  W(0,1,BY0,31,8,3);S(1,1,BY0,31,8,52,81);   // Kopfbahnsteig auf Höhe 1, Gleise tiefer (Gleisbett .62)
  for(const[y,t] of[[42,54],[43,55],[48,54],[49,55]]){H(1,1,y,31,1);P(0,1,y,31,1,3,.62,1,0,t)}F(1,1,44,31,4,52);F(1,1,44,31,1,53);F(1,1,47,31,1,53);S(3,6,44,26,4,63,82);for(let x=9;x<31;x+=7){W(1,x,45,1,1,x==23?22:35);W(2,x,45,1,1,35)}
  dc(241,30.7,43,.62,1.5708);dc(241,30.7,49,.62,1.5708);for(let x=8;x<31;x+=5)li(x,46,1.9,4,.45);dc(187,16,46.3,1,0);dc(188,27,46.6,1,0);
  for(let k=0;k<3;k++)dc(k?233:232,27.5-k*5.05,49,.62,k?0:3.14159);   // abgestellter RE
  // ---------- Vorplatz (y 50..55) mit U-Bahn-Pavillon ----------
  F(0,32,50,29,6,61);for(let x=41;x<=44;x++){P(0,x,52,1,1,34,.1,1,1,34);P(0,x,55,1,1,34,.1,1,1,34)}P(0,41,53,1,2,34,.1,1,1,34);P(0,44,53,1,2,34,.1,1,1,34);CL(0,42,55,2,1);
  S(1,41,52,4,4,34,83);W(0,42,52,2,1,29);F(0,42,53,2,2,64);dc(244,43,54,1,0);li(43,54,.9,3,.5);
  for(const x of[35,38,50,57])dc(40,x,54.6,0,0);dc(245,36,52,0,0);dc(245,55.5,52,0,0);dc(122,48,54.4,0,0);dc(247,39,51,0,0);for(let x=33;x<60;x+=6)li(x+.5,50.8,1.8,4,.35);
  // Osten: Taxistand, Parkplatz, Hotel-Block
  F(0,61,42,34,14,57);for(const y of[43,44,48,49])for(let x=63;x<73;x++)F(0,x,y,1,1,60);for(const y of[43.6,48.4])for(let x=63.6;x<73;x+=1.5)if(R2()<.7)dc([41,42,43,44,45][(R2()*5)|0],x,y,0,1.5708+(R2()<.5?0:3.14159));
  for(let x=62;x<73;x+=2.2)dc(214,x,53,0,0);block(74,42,15,11,3,37);for(let l=0;l<3;l++)CL(l,77,45,9,5);H(3,77,45,9,5);F(0,77,45,9,5,65);dc(40,81,47,0,0);CL(0,81,50,1,3);
  W(0,89,42,6,6,38);S(1,89,42,6,6,63,81);
  // Westen: Parkplatz am Königswall
  F(0,1,50,31,6,57);for(const y of[50,51,54,55])for(let x=2;x<31;x++)F(0,x,y,1,1,60);for(const y of[50.6,55.4])for(let x=2.6;x<31;x+=1.5)if(R2()<.72)dc([41,42,43,44,45][(R2()*5)|0],x,y,0,1.5708+(R2()<.5?0:3.14159));for(let x=4;x<31;x+=6)dc(40,x,53,0,0);dc(242,31,52.5,0,1.5708);
  // ---------- Königswall (y 56..61) ----------
  F(0,1,56,94,2,57);F(0,1,60,94,2,57);for(let x=1;x<95;x++){F(0,x,56,1,1,58);F(0,x,60,1,1,58)}F(0,1,58,94,2,65);for(let x=3;x<95;x+=4)dc(40,x,58.5+(x%8?.6:-.1),0,0);
  for(let x=45;x<=48;x++){F(0,x,56,1,2,62);F(0,x,60,1,2,62);F(0,x,58,1,2,61)}for(const[x,y,r]of[[44.4,55.6,0],[48.6,62.4,3.14159]])dc(119,x,y,0,r);
  for(const[x,y,r]of[[8,56.5,3.14159],[19,57,3.14159],[33,56.5,3.14159],[62,57,3.14159],[71,56.4,3.14159],[84,57,3.14159],[12,61,0],[28,60.5,0],[55,61,0],[66,60.6,0],[90,61,0]])dc([41,42,43,44,45,214][(R2()*6)|0],x,y,0,r);
  for(let x=6;x<95;x+=10){dc(118,x,55.6,0,-1.5708);li(x,55,2.1,5,.3)}
  // ---------- Südseite ----------
  F(0,1,62,94,1,59);for(let x=1;x<95;x++)P(0,x,62,1,1,70,.06,1,0,70);for(let x=45;x<=48;x++)CL(0,x,62,1,1);
  // Dortmunder U (x 2..11, y 64..76) mit goldenem U auf dem Dach
  block(2,64,10,13,4,8);dc(239,7,70.5,4,0);mlLight(7,70.5,3.5,6,.3);
  // Deutsches Fußballmuseum (x 13..30, y 64..74), begehbar
  for(let l=0;l<2;l++){W(l,13,64,18,1,9);W(l,13,74,18,1,9);W(l,13,64,1,11,9);W(l,30,64,1,11,9)}S(2,13,64,18,11,63,80);CL(0,21,64,2,1);
  F(0,14,65,16,9,66);F(0,16,67,12,5,71);for(const v of[67,71.9])dc(243,v<70?16.1:27.9,69.5,0,v<70?0:3.14159);for(let x=14;x<30;x+=3)W(1,x,74,2,1,36);for(const[x,y]of[[15,65.8],[18,65.8],[25,65.8],[28,65.8],[15,73],[28.5,73]])dc(238,x,y,0,0);roomL(0,14,65,16,9,.65,3);for(let x=16;x<29;x+=4)li(x,69.5,1.85,5,.4);
  // Platz der Deutschen Einheit mit Weihnachtsmarkt
  F(0,31,63,13,10,69);for(const[x,y,r]of[[33,64.5,0],[36,64.5,0],[39,64.5,0],[33,71,3.14159],[36,71,3.14159],[39,71,3.14159],[42.3,67.8,1.5708]])dc(237,x,y,0,r);dc(240,37,68,0,0);for(const[x,y]of[[34,66],[38,66],[34,70],[38,70],[41,68]])li(x,y,.9,4,.55);
  // Katharinentreppen hoch zur Innenstadt-Ebene
  F(0,44,63,9,1,61);mlRamp(0,44,64,0,1,5,0,.84,64,64,9,1,0);W(0,44,69,17,13,2);S(1,44,69,17,13,61,81);dc(40,46,71,1,0);dc(40,50,70.5,1,0);dc(247,48,75,1,0);
  block(52,72,9,10,4,38);block(36,73,10,9,3,6);W(1,46,78,6,1,39);
  // Stadtbibliothek (halbrunde Glasrotunde, x 64..80, y 63..75)
  {const cx=72,cy=63;for(let y=63;y<=75;y++)for(let x=63;x<=81;x++){const d=Math.hypot(x+.5-cx,y+.5-cy);if(d<=8.6){if(d>7.6)for(let l=0;l<3;l++)W(l,x,y,1,1,10);else F(0,x,y,1,1,67)}}
   S(3,63,63,19,13,63,80);for(let y=63;y<=75;y++)for(let x=63;x<=81;x++){if(Math.hypot(x+.5-cx,y+.5-cy)>8.6)mlHole(3,x,y,1,1)}
   for(let x=63;x<=81;x++)if(Math.hypot(x+.5-cx,63.5-cy)<=8.6){W(0,x,63,1,1,10);W(1,x,63,1,1,10);W(2,x,63,1,1,10)}CL(0,71,63,2,1);
   for(const[x,y,r]of[[68,66,0],[76,66,0],[68,69,0],[76,69,0],[72,71.6,0]])dc(192,x,y,0,r);for(const[x,y]of[[72,66.5],[72,68.8]])dc(193,x,y,0,0);roomL(0,64,63,16,10,.6,3)}
  // Häuserblöcke ganz im Süden
  F(0,1,82,94,3,57);for(let x=1;x<95;x++)F(0,x,83,1,1,58);block(1,85,30,10,3,6);block(31,85,24,10,4,7);block(55,85,40,10,3,37);block(13,77,18,5,2,38);block(61,77,34,5,3,6);block(83,63,12,13,3,7);block(32,77,4,5,2,6);
  for(let x=4;x<92;x+=9){W(0,x,85,2,1,39)}
  // ---------- Spawnpunkte ----------
  PS.push([42,47,0],[40,52,0],[46.5,25,0],[30,16,1.38],[60,24,1.38],[25,40,1.38],[70,32,1.38],[46,8,0],[24,7.5,0],[22,69,0],[37,67,0],[72,68,0],[48,74,1],[66,46,0],[12,45.5,1]);
  ES.push([3,2,0],[92,2,0],[3,52,0],[92,58,0],[3,60,0],[48,83,0],[90,83,0],[10,83,0],[46.5,14,0],[46.5,38,0],[8,24,1],[88,30,1],[88,16,1],[6,36,1],[80,8,0],[30,9,0],[66,52,0],[40,68,0],[47,73.5,1],[58,70,1]);
  const SPN=[...PS,...ES];DECO=DECO.filter(d=>!((d.t>=41&&d.t<=45||d.t==214)&&SPN.some(p=>Math.hypot(p[0]-d.x,p[1]-d.y)<1.6&&Math.abs((p[2]||0)-(d.z||0))<.5)));
 }});
 const sel=document.getElementById('mp');if(sel){const o=document.createElement('option');o.value=MI;o.textContent='Dortmund Hbf';sel.appendChild(o)}

 // ======================= fahrende Züge =======================
 // Jeder Zug: Gleis (y der Gleismitte), Art, Wagen, Takt (s), Versatz, Richtung (1 = kommt von Osten), Halteposition der Spitze
 const TR=[{y:21,kind:'ice',n:4,per:96,off:0,dir:1,stop:40},{y:29,kind:'re',n:3,per:80,off:30,dir:-1,stop:58},{y:37,kind:'s',n:3,per:64,off:12,dir:1,stop:42},{y:13,kind:'re',n:3,per:110,off:70,dir:-1,stop:60}];
 const CL2=5.05;
 for(const t of TR){t.cars=[];for(let i=0;i<t.n;i++){const head=i==0||(t.kind=='ice'&&i==t.n-1);t.cars.push({t:t.kind=='ice'?(head?230:231):t.kind=='re'?(head?232:233):(head?234:235),rev:t.kind=='ice'&&i==t.n-1&&i>0,F:null,d:null})}}
 function tpose(t,now){const s=((now/1000+t.off)%t.per+t.per)%t.per,D=75;
  if(s<14){const u=s/14;return{x:t.stop+t.dir*D*(1-u)*(1-u),v:2*D*(1-u)/14,ph:0}}
  if(s<34)return{x:t.stop,v:0,ph:1,t:s-14};
  const k=s-34;if(k>18)return null;return{x:t.stop-t.dir*.5*.85*k*k,v:.85*k,ph:2,t:k}}
 let snd=null;
 function sound(lv,fr){if(typeof muted!='undefined'&&muted)return;try{if(!snd){ac();const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=300;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(mst);s.start();snd={f,g}}
  const tt=AC.currentTime;snd.g.gain.setTargetAtTime(lv,tt,.08);snd.f.frequency.setTargetAtTime(fr,tt,.1);snd.g.gain.setTargetAtTime(0,tt+.25,.15)}catch(e){}}
 function horn(d){if(d>40)return;const v=.12/(1+d*.08);tone(330,326,.9,'sawtooth',v);tone(415,410,.9,'sawtooth',v*.8)}
 function hideAll(){for(const t of TR)for(const c of t.cars)if(c.d){const i=DECO.indexOf(c.d);if(i>=0)DECO.splice(i,1)}}
 function placeCar(c,x,y,yaw){if(!c.F)c.F=MODFOR[c.t]();if(!c.d){c.d={x,y,z:1,t:c.t,r:yaw,moving:1};c.d.o={d:c.d,k:'m',F:[],hl:2.45,hw:.7,ca:1,sa:0,z0:1}}
  const d=c.d,co=Math.cos(yaw),si=Math.sin(yaw);let hz=0;
  d.o.M=c.F.map(f=>{const v=f.v.map(w=>[x+w[0]*co-w[1]*si,y+w[0]*si+w[1]*co,1+w[2]]);const a=v[0],b=v[1],q=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=q[0]-a[0],wy=q[1]-a[1],wz=q[2]-a[2];
   let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const l=Math.hypot(...n)||1;n=n.map(k=>k/l);let cx=0,cy=0,cz=0;for(const w of v){cx+=w[0];cy+=w[1];cz+=w[2];if(w[2]>hz)hz=w[2]}return{v,c:f.c,e:f.e,n,cx:cx/v.length,cy:cy/v.length,cz:cz/v.length}});
  d.x=x;d.y=y;d.r=yaw;d.o.x=x;d.o.y=y;d.o.h=hz;if(DECO.indexOf(d)<0)DECO.push(d)}
 const hitT=(t,p,x,y,z)=>{if(Math.abs(y-t.y)>.82||z<.55||z>2.7)return false;const a=p.x,b=p.x+t.dir*t.n*CL2;return x>Math.min(a,b)-.1&&x<Math.max(a,b)+.1};
 const pushT=(e,t)=>{const ny=t.y+(e.y>=t.y?.95:-.95);if(typeof can!='function'||can(e.x,ny,.15,e.z||0))e.y=ny};
 function tick(){if(!ML||cur!==MI){hideAll();if(snd)sound(0,300);return}
  const now=Date.now();let lv=0,fr=300;
  for(const t of TR){const p=tpose(t,now);if(!p){for(const c of t.cars)if(c.d){const i=DECO.indexOf(c.d);if(i>=0)DECO.splice(i,1)}t.honk=0;continue}
   const yawF=t.dir>0?Math.PI:0;   // Fahrtrichtung: dir=1 -> nach Westen
   t.cars.forEach((c,i)=>{const cx=p.x+t.dir*(2.5+i*CL2);if(cx<-30||cx>N+30){if(c.d){const k=DECO.indexOf(c.d);if(k>=0)DECO.splice(k,1)}return}placeCar(c,cx,t.y,c.rev?yawF+Math.PI:yawF)});
   const dist=Math.abs(me.y-t.y)+Math.max(0,Math.min(Math.abs(me.x-p.x),Math.abs(me.x-(p.x+t.dir*t.n*CL2))))*(me.x>Math.min(p.x,p.x+t.dir*t.n*CL2)&&me.x<Math.max(p.x,p.x+t.dir*t.n*CL2)?0:1);
   if(p.ph==2&&!t.honk){t.honk=1;horn(dist)}if(p.ph==0)t.honk=0;
   const l2=(p.ph==1?.08:Math.min(.6,.15+p.v*.05))/(1+dist*dist*.01);if(l2>lv){lv=l2;fr=250+p.v*40}
   if(mode==1&&p.v>.3){const tm=performance.now();for(const pl of players){if(!pl.on||!pl.al)continue;if(hitT(t,p,pl.x,pl.y,pl.z||0)&&!(pl._trn>tm)){pl._trn=tm+1500;hurtP(pl,p.v>3?200:60);if(pl!==me)pushT(pl,t)}}
    for(const e of E){if(!e.dead&&hitT(t,p,e.x,e.y,e.z||0))hurtE(e,p.v>3?999:80,-1,{x:e.x,y:e.y})}}
   if(hitT(t,p,me.x,me.y,me.z||0))pushT(me,t)}
  sound(lv*.5,fr)}
 const R0=window.render;window.render=function(){try{tick()}catch(e){if(typeof ERRS!='undefined'&&ERRS.length<20)ERRS.push('Zug: '+e.message)}return R0.apply(this,arguments)};
 window.HBFTR={TR,tpose};
})();
