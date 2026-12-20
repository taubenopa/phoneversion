// TAUBENGAME - Karte "Taubenflughafen": riesige Tageskarte mit echten Stockwerken (js/ml.js)
// Terminal mit Läden (Kaffee, Presse, Burger, Duty Free, Bar, Lounge), Sicherheitskontrolle, Check-in, Gepäckband,
// Gates mit Fluggastbrücken, begehbarer Jumbo, Vorfeld mit Fahrzeugen, Rollweg, Startbahn, Tower, Hangar mit Privatjet,
// Frachthalle, Straße mit Taxis, großer Parkplatz. Alle 2 Minuten rollt ein Flugzeug zur Startbahn und hebt ab.
(function(){
 const RND=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(424242);
 const cv=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};
 const txt=(g,t,x,y,sz,col,glow)=>{g.font='bold '+sz+'px monospace';g.textAlign='center';g.textBaseline='middle';if(glow){g.shadowColor=glow;g.shadowBlur=5}g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0};
 const sign=(bg,t,col,sz)=>g=>{g.fillStyle='#e9ebee';g.fillRect(0,0,64,64);g.fillStyle=bg;g.fillRect(0,6,64,22);txt(g,t,32,17,sz||11,col)};
 // ---------- Wände ----------
 T(1,g=>{g.fillStyle='#9a9c9e';g.fillRect(0,0,64,64);noise(g,500,.1,.06);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(0,31,64,1)});
 T(2,g=>{g.fillStyle='#dfe3e8';g.fillRect(0,0,64,64);g.fillStyle='#b9bfc7';g.fillRect(0,0,64,2);g.fillRect(0,31,64,2);g.fillRect(0,0,2,64);g.fillRect(31,0,2,64);noise(g,120,.04,.05)});   // Terminal-Fassade
 T(4,g=>{g.fillStyle='#eceae4';g.fillRect(0,0,64,64);noise(g,200,.03,.04);g.fillStyle='#9a968c';g.fillRect(0,60,64,4)});
 const corr=(c1,c2)=>g=>{g.fillStyle=c1;g.fillRect(0,0,64,64);for(let x=0;x<64;x+=8){g.fillStyle=c2;g.fillRect(x,0,3,64);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+3,0,1,64)}noise(g,200,.08,.03)};
 T(5,corr('#8d99a6','#6f7a87'));T(6,corr('#77808a','#5d656e'));T(7,corr('#b0673a','#8c4e2a'));
 T(9,g=>{g.fillStyle='#55705a';g.fillRect(0,0,64,64);g.strokeStyle='#c9cdd2';g.lineWidth=1;for(let k=-64;k<64;k+=6){g.beginPath();g.moveTo(k,0);g.lineTo(k+64,64);g.stroke();g.beginPath();g.moveTo(k+64,0);g.lineTo(k,64);g.stroke()}g.fillStyle='#8a9096';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64)});   // Zaun
 T(10,g=>{g.fillStyle='#b9bec5';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='#a2a8b0';g.fillRect(0,y,64,2)}g.fillStyle='#3a4658';g.fillRect(10,18,44,22)},g=>{g.fillStyle='rgba(170,210,255,.5)';g.fillRect(12,20,40,4)});   // Brücke
 T(11,g=>{g.fillStyle='#ece6d8';g.fillRect(0,0,64,64);g.fillStyle='#d8d0c0';g.fillRect(0,0,64,14);g.fillStyle='#bfb6a4';g.fillRect(0,14,64,2);g.fillStyle='#8f8a80';g.beginPath();g.ellipse(32,34,10,13,0,0,7);g.fill()},
  g=>{g.fillStyle='rgba(150,200,255,.95)';g.beginPath();g.ellipse(32,34,8,11,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.fillRect(28,26,4,10)});   // Kabinenwand mit Fenster
 T(12,g=>{g.fillStyle='#d7d9dc';g.fillRect(0,0,64,64);g.strokeStyle='#8a8e94';g.lineWidth=2;g.strokeRect(14,6,36,58);g.fillStyle='#a7abb1';g.fillRect(42,34,4,8)},g=>{g.fillStyle='#14a34a';g.fillRect(20,1,24,7);txt(g,'EXIT',32,5,7,'#dfffe8')});
 T(13,g=>{g.fillStyle='#1f4f8f';g.fillRect(0,0,64,64);noise(g,100,.08,.03)},g=>{txt(g,'SECURITY',32,16,9,'#ffffff');g.fillStyle='rgba(255,215,60,.9)';g.fillRect(6,26,52,3)});
 T(14,sign('#5a3420','KAFFEE','#ffe2b8'),g=>{g.fillStyle='rgba(255,200,140,.35)';g.fillRect(0,30,64,30)});
 T(15,sign('#1d3f8a','PRESSE','#ffffff'));T(16,sign('#c8281e','BURGER','#ffd23a'));
 T(17,g=>{g.fillStyle='#1b1b1f';g.fillRect(0,0,64,64);g.fillStyle='#c9a13a';g.fillRect(0,0,64,2);g.fillRect(0,62,64,2)},g=>{txt(g,'DUTY',32,22,13,'#f3d27a');txt(g,'FREE',32,40,13,'#f3d27a')});
 T(18,g=>{g.fillStyle='#2a1a12';g.fillRect(0,0,64,64)},g=>{txt(g,'BAR',32,30,18,'#ff6ad5','#ff2bd6')});
 T(19,g=>{g.fillStyle='#16181d';g.fillRect(0,0,64,64);g.fillStyle='#0b0c0f';g.fillRect(3,3,58,58)},g=>{const R=[['ABFLUG',''],['PARIS','A1'],['BERLIN','A2'],['ROM','A3'],['TOKIO','A2'],['NEW YORK','A3'],['OSLO','A1']];g.font='bold 6px monospace';g.textBaseline='top';R.forEach((r,i)=>{g.fillStyle=i?'#ffc53a':'#ffffff';g.textAlign='left';g.fillText(r[0],5,5+i*8);g.textAlign='right';g.fillText(r[1],59,5+i*8)})});   // Abflugtafel
 ['A1','A2','A3'].forEach((n,k)=>T(20+k,g=>{g.fillStyle='#2b2f36';g.fillRect(0,0,64,64);g.fillStyle='#ffcc00';g.fillRect(4,8,56,30)},g=>{txt(g,'GATE',32,16,9,'#1a1a1a');txt(g,n,32,30,15,'#1a1a1a')}));
 T(23,g=>{g.fillStyle='#e9ebee';g.fillRect(0,0,64,64);g.fillStyle='#ffcc00';g.fillRect(0,6,64,22)},g=>{txt(g,'GEPÄCK',32,17,10,'#1a1a1a')});
 T(24,g=>{g.fillStyle='#3a2a1e';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=6){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,0,1,64)}},g=>{txt(g,'LOUNGE',32,20,10,'#f3d27a')});
 T(25,g=>{g.fillStyle='#e8e6e0';g.fillRect(0,0,64,64);for(let y=4;y<64;y+=15){g.fillStyle='#9a958c';g.fillRect(0,y+11,64,2);for(let x=2;x<62;x+=5){g.fillStyle=['#c8281e','#1d3f8a','#f2c200','#2e9a4a','#7a3cb4','#e86a1a'][RND()*6|0];g.fillRect(x,y+1+(RND()*3|0),4,10-(RND()*3|0))}}});   // Regal
 T(26,g=>{g.fillStyle='#22252c';g.fillRect(0,0,64,64)},g=>{const q=g.createLinearGradient(0,0,0,64);q.addColorStop(0,'#7a3cb4');q.addColorStop(1,'#ff5ac8');g.fillStyle=q;g.fillRect(4,4,56,56);txt(g,'FLIEG',32,22,11,'#fff');txt(g,'TAUBEN',32,34,10,'#fff');txt(g,'AIR',32,46,11,'#ffe14a')});   // Werbung
 T(27,g=>{g.fillStyle='#d9d6cf';g.fillRect(0,0,64,64);g.strokeStyle='rgba(120,110,100,.25)';for(let k=0;k<6;k++){g.beginPath();g.moveTo(RND()*64,0);g.quadraticCurveTo(RND()*64,32,RND()*64,64);g.stroke()}});   // Marmor
 T(28,g=>{for(let x=0;x<64;x+=8){g.fillStyle=['#7a5030','#86593a','#6e4628'][x/8%3];g.fillRect(x,0,8,64);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+7,0,1,64)}});   // Holz
 T(29,g=>{g.fillStyle='#c9ccd0';g.fillRect(0,0,64,64);noise(g,300,.07,.05);g.fillStyle='#d23c2a';g.fillRect(0,0,64,6);g.fillStyle='#fff';g.fillRect(0,6,64,2)});   // Tower
 T(30,g=>{g.fillStyle='#9a9c9e';g.fillRect(0,0,64,64);g.fillStyle='#1b4fa8';g.fillRect(14,10,36,36)},g=>{txt(g,'P',32,29,28,'#ffffff')});
 T(33,g=>{g.fillStyle='#a9bccb';g.fillRect(0,0,64,64);g.fillStyle='rgba(255,255,255,.25)';for(let k=-64;k<64;k+=20){g.beginPath();g.moveTo(k,64);g.lineTo(k+30,0);g.lineTo(k+36,0);g.lineTo(k+6,64);g.fill()}g.fillStyle='#d9dde2';g.fillRect(0,0,64,6);g.fillStyle='#7d8790';g.fillRect(0,6,64,2);for(let x=0;x<64;x+=32)g.fillRect(x,8,2,56)});   // Geländer
 T(34,g=>{g.fillStyle='#a9adb3';g.fillRect(0,0,64,64);noise(g,200,.08,.05);g.fillStyle='#c8ccd2';g.fillRect(0,0,64,5)});   // Brüstung
 T(35,g=>{g.fillStyle='#d1d6dc';g.fillRect(0,0,64,64);g.fillStyle='#7a3cb4';g.fillRect(0,52,64,6);g.fillStyle='#ff5ac8';g.fillRect(0,58,64,2)});   // Rumpf-Unterseite / Lintel
 T(36,g=>{g.fillStyle='#e7e9ec';g.fillRect(0,0,64,64);g.fillStyle='#1b1d22';g.fillRect(6,10,52,18)},g=>{g.fillStyle='#ffc53a';g.font='bold 7px monospace';g.textAlign='center';g.fillText('ANKUNFT',32,21)});
 const LET='TAUBENFLUGHAFEN ';for(let k=0;k<8;k++){const s2=LET.substr(k*2,2);T(100+k,g=>{g.fillStyle='#2b1d4a';g.fillRect(0,0,64,64);g.fillStyle='#ff5ac8';g.fillRect(0,58,64,3)},g=>{txt(g,s2[0],18,30,36,'#ffffff','#ff5ac8');txt(g,s2[1]||'',46,30,36,'#ffffff','#ff5ac8')})}
 T(39,g=>{g.fillStyle='#b7a58c';g.fillRect(0,0,64,64);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#2b3440';g.fillRect(x,y,22,22);g.fillStyle='#e9e3d6';g.fillRect(x-1,y+22,24,2)}},g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<.4){g.fillStyle='rgba(255,220,160,.55)';g.fillRect(x+2,y+2,18,18)}});   // Hotel
 T(40,g=>{g.fillStyle='#5b6068';g.fillRect(0,0,64,64);for(let y=2;y<64;y+=6){g.fillStyle='#6d737c';g.fillRect(2,y,60,4)}g.fillStyle='#f2c200';g.fillRect(0,0,64,3)});   // Rolltor
 T(42,g=>{g.fillStyle='#1c1d20';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8){g.fillStyle='#2c2d31';g.fillRect(0,y,64,1)}g.fillStyle='#8e949c';g.fillRect(0,0,64,6)});   // Gepäckband-Sockel
 T(43,g=>{g.fillStyle='#e6e8eb';g.fillRect(0,0,64,64);g.fillStyle='#7a3cb4';g.fillRect(0,40,64,24)},g=>{txt(g,'CHECK-IN',32,18,8,'#2a2a2e');txt(g,'TAUBEN AIR',32,52,7,'#ffffff')});
 // ---------- Böden ----------
 T(50,g=>{g.fillStyle='#d8d6d0';g.fillRect(0,0,64,64);noise(g,700,.06,.08);g.fillStyle='rgba(0,0,0,.08)';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // Terrazzo
 T(51,g=>{g.fillStyle='#2f4b7a';g.fillRect(0,0,64,64);noise(g,800,.15,.05);for(let k=0;k<64;k+=16){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(k,0,2,64)}});   // Teppich
 T(52,g=>{g.fillStyle='#9a9c9f';g.fillRect(0,0,64,64);noise(g,500,.08,.06)});
 T(53,g=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,64,64);noise(g,900,.15,.05)});   // Startbahn
 T(54,g=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(8,28,48,8)});
 T(55,g=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,64,64);noise(g,600,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(0,12,64,14);g.fillRect(0,40,64,14)});
 T(56,g=>{g.fillStyle='#45464a';g.fillRect(0,0,64,64);noise(g,800,.14,.05);g.fillStyle='#f2c200';g.fillRect(0,62,64,4)});   // Rollweg (Linie unten)
 T(57,g=>{g.fillStyle='#b4b5b3';g.fillRect(0,0,64,64);noise(g,500,.06,.06);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // Vorfeld
 T(58,g=>{g.fillStyle='#b4b5b3';g.fillRect(0,0,64,64);noise(g,500,.06,.06);g.fillStyle='#f2c200';g.fillRect(0,0,64,3)});
 T(59,g=>{g.fillStyle='#4f7f37';g.fillRect(0,0,64,64);for(let k=0;k<500;k++){g.fillStyle=RND()<.5?'#5f9442':'#3f6a2b';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});
 T(60,g=>{g.fillStyle='#a8a49c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=((y/16)&1)*8;x<64;x+=16){g.fillStyle=['#b3afa7','#9d9991','#aaa69e'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});
 T(61,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05)});
 T(62,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(8,61,28,3)});
 T(63,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(0,0,3,64)});
 T(64,g=>{g.fillStyle='#7e7b74';g.fillRect(0,0,64,64);noise(g,1500,.2,.12)});   // Kies
 T(65,g=>{g.fillStyle='#a3a5a8';g.fillRect(0,0,64,64);noise(g,300,.08,.05);g.fillStyle='#f2c200';g.fillRect(0,0,64,4)});
 T(66,g=>{g.fillStyle='#2a2c30';g.fillRect(0,0,64,64);g.fillStyle='#6b7078';for(let k=0;k<64;k+=4){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});
 T(67,g=>{g.fillStyle='#3d4a63';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*4;x<64;x+=8){g.fillStyle='#4b5a78';g.fillRect(x,y,3,3)}});
 T(68,g=>{for(let y=0;y<64;y+=8)for(let x=((y/8)&1)*16-16;x<64;x+=32){g.fillStyle=['#8a5f3a','#966a42','#7d5533'][RND()*3|0];g.fillRect(x,y,32,8);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,y+7,32,1)}});
 T(69,g=>{g.fillStyle='#8b9096';g.fillRect(0,0,64,64);noise(g,300,.05,.07);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(0,0,64,20)});
 T(70,g=>{g.fillStyle='#4a4d54';g.fillRect(0,0,64,64);g.fillStyle='#3e4148';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});
 T(71,g=>{g.fillStyle='#3b3c3f';g.fillRect(0,0,64,64);noise(g,600,.15,.05);g.fillStyle='#e9e9e4';for(let x=4;x<64;x+=16)g.fillRect(x,0,8,64)});
 T(72,g=>{g.fillStyle='#24324a';g.fillRect(0,0,64,64);noise(g,400,.15,.04)});
 T(73,g=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(0,0,64,4)});
 T(74,g=>{g.fillStyle='#3a3b3e';g.fillRect(0,0,64,64);noise(g,900,.15,.05);g.fillStyle='#e9e9e4';g.fillRect(0,60,64,4)});
 T(75,g=>{g.fillStyle='#c9c4b8';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=0;x<64;x+=16){g.fillStyle=(x+y)/16&1?'#2b2d33':'#e9e6de';g.fillRect(x,y,16,16)}});   // Schachbrett (Mitte Halle)
 // ---------- Decken ----------
 T(80,g=>{g.fillStyle='#e8e8e6';g.fillRect(0,0,64,64);g.fillStyle='#c9c9c6';for(let k=0;k<64;k+=32){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}},g=>{g.fillStyle='rgba(255,252,240,.95)';g.fillRect(8,8,16,16);g.fillRect(40,40,16,16)});
 T(81,g=>{g.fillStyle='#8f9194';g.fillRect(0,0,64,64);noise(g,300,.08,.04)},g=>{g.fillStyle='rgba(240,248,255,.9)';g.fillRect(6,30,52,3)});
 T(82,g=>{g.fillStyle='#3d4148';g.fillRect(0,0,64,64);g.strokeStyle='#6b717a';g.lineWidth=2;for(let k=0;k<64;k+=16){g.beginPath();g.moveTo(k,0);g.lineTo(k+16,64);g.stroke();g.beginPath();g.moveTo(k+16,0);g.lineTo(k,64);g.stroke()}},g=>{g.fillStyle='rgba(255,250,230,.9)';g.beginPath();g.arc(32,32,5,0,7);g.fill()});
 T(83,g=>{g.fillStyle='#f1efe8';g.fillRect(0,0,64,64);g.fillStyle='#d9d5ca';g.fillRect(0,0,64,8);g.fillRect(0,56,64,8)},g=>{g.fillStyle='rgba(255,250,235,.85)';g.fillRect(0,28,64,6)});
 T(84,g=>{g.fillStyle='#b5b8bc';g.fillRect(0,0,64,64);noise(g,200,.08,.05)});
 T(85,g=>{g.fillStyle='#55595f';g.fillRect(0,0,64,64);noise(g,200,.12,.04)});
 T(86,g=>{for(let x=0;x<64;x+=6){g.fillStyle=['#8a5f3a','#7d5533'][x/6&1];g.fillRect(x,0,4,64)}g.fillStyle='#222';for(let x=4;x<64;x+=6)g.fillRect(x,0,2,64)});

 // ======================= Flugzeuge =======================
 const E=(r,g,b)=>{const a=[r,g,b];a.e=1;return a};
 const WH=[236,238,242],BEL=[186,190,197],PUR=[122,60,180],PIN=[255,90,200],WGC=[198,202,208],DRK=[34,38,48],WIN=[40,52,74];
 // Fläche mit Außenseite weg von einem Innenpunkt
 const qi=(m,P,c,ins)=>{const a=P[0],b=P[1],d=P[P.length-1],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=P[2][0]-a[0],wy=P[2][1]-a[1],wz=P[2][2]-a[2];
  const n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];let cx=0,cy=0,cz=0;for(const p of P){cx+=p[0];cy+=p[1];cz+=p[2]}cx/=P.length;cy/=P.length;cz/=P.length;
  if(n[0]*(cx-ins[0])+n[1]*(cy-ins[1])+n[2]*(cz-ins[2])<0)P=P.slice().reverse();m.q(P,c)};
 // Rumpf als Ringe [u, Halbbreite, Halbhöhe, Mitte z], nur Ringe in [u0,u1]; o = Verschiebung (Teil-Mitte), skip = Türausschnitte
 function loft(m,R,n,u0,u1,o,colF,skip){for(let i=0;i<R.length-1;i++){const A=R[i],B=R[i+1];const ua=Math.max(A[0],B[0]),ub=Math.min(A[0],B[0]);if(ub<u0-1e-6||ua>u1+1e-6)continue;
   for(let k=0;k<n;k++){const a0=k/n*6.2832,a1=(k+1)/n*6.2832,am=(a0+a1)/2,p=(Rr,a)=>[Rr[0]-o[0],Math.cos(a)*Rr[1]-o[1],Rr[3]+Math.sin(a)*Rr[2]];
    const P=[p(A,a0),p(A,a1),p(B,a1),p(B,a0)];const um=(A[0]+B[0])/2,vm=Math.cos(am)*(A[1]+B[1])/2,zm=(A[3]+B[3])/2+Math.sin(am)*(A[2]+B[2])/2;
    if(skip&&skip(um,vm,zm))continue;qi(m,P,colF(Math.sin(am),um),[um-o[0],-o[1],(A[3]+B[3])/2])}}
  for(const Rr of [R[0],R[R.length-1]])if(Rr[1]>.15&&Rr[0]>=u0-1e-6&&Rr[0]<=u1+1e-6){const P=[];for(let k=0;k<n;k++){const a=k/n*6.2832;P.push([Rr[0]-o[0],Math.cos(a)*Rr[1]-o[1],Rr[3]+Math.sin(a)*Rr[2]])}qi(m,P,DRK,[Rr[0]-o[0]-(Rr===R[0]?-1:1)*.3,-o[1],Rr[3]])}}
 // Tragfläche/Leitwerk als Platte zwischen Wurzel und Spitze; s = Seite (+1/-1), dicke th
 function slab(m,r,t,c,o,th){   // r/t: [uLE,uTE,v,z]
  const P=(q,dz)=>[[q[0]-o[0],q[2]-o[1],q[3]+dz],[q[1]-o[0],q[2]-o[1],q[3]+dz]];const rt=P(r,th/2),rb=P(r,-th/2),tt=P(t,th*.2),tb=P(t,-th*.2);
  const ins=[(r[0]+r[1]+t[0]+t[1])/4-o[0],(r[2]+t[2])/2-o[1],(r[3]+t[3])/2];
  qi(m,[rt[0],rt[1],tt[1],tt[0]],c,ins);qi(m,[rb[0],rb[1],tb[1],tb[0]],shadeC(c,.8),ins);qi(m,[rt[0],tt[0],tb[0],rb[0]],c,ins);qi(m,[rt[1],tt[1],tb[1],rb[1]],shadeC(c,.85),ins);qi(m,[tt[0],tt[1],tb[1],tb[0]],c,ins)}
 // senkrechte Platte (Seitenleitwerk): r/t: [uLE,uTE,z]
 function fin(m,r,t,c,o,th,logo){const P=(q,v)=>[[q[0]-o[0],v-o[1],q[2]],[q[1]-o[0],v-o[1],q[2]]];const a=P(r,th),b=P(r,-th),A=P(t,th*.4),B=P(t,-th*.4),ins=[(r[0]+r[1])/2-o[0],-o[1],(r[2]+t[2])/2];
  qi(m,[a[0],a[1],A[1],A[0]],c,ins);qi(m,[b[0],b[1],B[1],B[0]],c,ins);qi(m,[a[0],A[0],B[0],b[0]],c,ins);qi(m,[A[0],A[1],B[1],B[0]],c,ins);qi(m,[a[1],A[1],B[1],b[1]],c,ins);
  if(logo){const zc=(r[2]*.4+t[2]*.6),uc=(r[0]+r[1]+t[0]+t[1])/4+.2,s=(t[2]-r[2])*.18;for(const sd of[1,-1]){const v=(th*.75+.01)*sd-o[1],ins2=[uc-o[0],-o[1],zc];
   const P2=[];for(let k=0;k<8;k++){const an=k/8*6.2832;P2.push([uc-o[0]+Math.cos(an)*s,v,zc+Math.sin(an)*s])}qi(m,P2,PIN,ins2);qi(m,[[uc-o[0]-s*.45,v+sd*.005,zc-s*.1],[uc-o[0]+s*.5,v+sd*.005,zc-s*.1],[uc-o[0]+s*.2,v+sd*.005,zc+s*.45]],[255,255,255],ins2)}}}
 // Triebwerk entlang u
 function engine(m,e,o,sc){const R=[[e.u1,e.r*.95,e.r*.95,e.z],[e.u1-.15*sc,e.r,e.r,e.z],[e.u0+.4*sc,e.r*.9,e.r*.9,e.z],[e.u0,e.r*.45,e.r*.45,e.z]];
  loft(m,R,10,-99,99,[o[0],o[1]-e.v],(s,u)=>u>e.u1-.6*sc?PUR:[220,223,228]);
  const P=[];for(let k=0;k<10;k++){const a=k/10*6.2832;P.push([e.u1-o[0]+.01,e.v-o[1]+Math.cos(a)*e.r*.8,e.z+Math.sin(a)*e.r*.8])}qi(m,P,[22,22,26],[e.u1-o[0]-1,e.v-o[1],e.z]);
  m.bx(e.u0+.3*sc-o[0],e.u1-.3*sc-o[0],e.v-o[1]-.05*sc,e.v-o[1]+.05*sc,e.z+e.r*.8,e.pz,[200,204,210])}
 function gear(m,u,v,h,o,sc){m.cy(u-o[0],v-o[1],.15*sc,.04*sc,h-.15*sc,6,[60,62,66]);for(const s of[-1,1])m.cy(u-o[0]+s*.12*sc,v-o[1]-.08*sc,.15*sc,.15*sc,.16*sc,8,[22,22,24],'v',[90,90,96])}
 const fusCol=(s,u)=>s<-.55?BEL:s<-.28&&s>=-.42?PUR:s<-.2&&s>=-.28?PIN:WH;
 // Bauplan: kleines Verkehrsflugzeug (sc=1), Privatjet (sc=.55), Jumbo (eigener Plan)
 function smallSpec(sc){const k=v=>v*sc;return{sc,n:12,
  R:[[6.3,.05,.05,1.35],[6.0,.33,.35,1.36],[5.4,.57,.6,1.42],[4.6,.72,.74,1.45],[3,.73,.76,1.45],[0,.73,.76,1.45],[-3,.73,.76,1.45],[-4.5,.6,.62,1.6],[-5.6,.36,.38,1.85],[-6.3,.1,.12,2.05]].map(r=>r.map(k)),
  wing:{r:[k(1.3),k(-1.3),k(.6),k(.95)],t:[k(-1.6),k(-2.4),k(6),k(1.3)],th:k(.1)},eng:[{v:k(2.3),u0:k(0),u1:k(1.9),z:k(.72),r:k(.34),pz:k(1.05)}],
  fin:{r:[k(-3.8),k(-6.2),k(2.0)],t:[k(-5.4),k(-6.4),k(4.0)],th:k(.07)},stab:{r:[k(-4.9),k(-6.2),k(.3),k(1.95)],t:[k(-5.9),k(-6.6),k(2.4),k(2.0)],th:k(.06)},
  win:{u0:k(-4),u1:k(4.2),st:k(.45),z:k(1.5),w:k(.16),h:k(.14)},cock:{u0:k(5.25),u1:k(5.85),z:k(1.55)},door:[k(3.6),k(-4.4)],
  gear:[[k(-.4),k(1.1),k(.7)],[k(-.4),k(-1.1),k(.7)],[k(5),0,k(.7)]],
  parts:{nose:[k(3),k(6.3),k(4.6)],f1:[0,k(3),k(1.5)],f2:[k(-3),0,k(-1.5)],tail:[k(-6.3),k(-3),k(-4.6)]},eu:k(.95),ev:k(2.3)}}
 const JS={sc:1.6,n:16,R:[[13.1,.2,.25,2.2],[12.5,.95,1.0,2.25],[11.5,1.7,1.6,2.25],[10,2.25,1.95,2.15],...[8,7,6,5,4,3,2,1,0,-1,-2,-3,-4,-5,-6,-7,-8].map(u=>[u,2.4,2.05,2.1]),[-10,2.0,1.8,2.35],[-12,1.2,1.15,2.8],[-13.3,.3,.35,3.3]],
  hump:[[10.6,.15,.15,3.45],[9.8,1.0,.7,3.55],[7.5,1.35,.95,3.55],[3,1.35,.95,3.5],[1.6,.5,.45,3.3]],
  wing:{r:[2.0,-3.0,2.0,1.05],t:[-7,-8.5,10,2.1],th:.25},eng:[{v:4.2,u0:-.6,u1:2.4,z:.8,r:.55,pz:1.3},{v:7.3,u0:-4.3,u1:-1.5,z:1.25,r:.5,pz:1.75}],
  fin:{r:[-8.5,-13.0,3.6],t:[-11.6,-13.6,8.4],th:.14},stab:{r:[-10.3,-12.8,1.0,3.2],t:[-12.6,-13.8,5.5,3.35],th:.12},
  win:{u0:-11,u1:11,st:.6,z:1.5,w:.22,h:.2},cock:{u0:11.4,u1:12.2,z:2.75},gear:[[-1,1.4,.35],[-1,-1.4,.35],[11,0,.5]],
  cut:[[5,7,1],[-7,-5,-1]],parts:{nose:[8,13.1,10.5],f1:[0,8,4],f2:[-8,0,-4],tail:[-13.3,-8,-10.5]}};
 // Ein Teil des Flugzeugs bauen (Koordinaten relativ zur Teil-Mitte)
 function plPart(S,part,side){const m=MB(),sc=S.sc;
  const skip=S.cut?(u,v,z)=>S.cut.some(c=>u>c[0]&&u<c[1]&&Math.sign(v)==c[2]&&z>.95&&z<2.1):null;
  if(part=='wing'||part=='engO'){const e=part=='wing'?S.eng[0]:S.eng[1],o=[e.u0/2+e.u1/2,side*e.v];
   if(part=='wing'){const w=S.wing,r=[w.r[0],w.r[1],side*w.r[2],w.r[3]],t=[w.t[0],w.t[1],side*w.t[2],w.t[3]];slab(m,r,t,WGC,o,w.th);
    m.bx(w.t[1]-o[0]+.05,w.t[0]-o[0]-.1,side*w.t[2]-o[1]-.03,side*w.t[2]-o[1]+.03,w.t[3],w.t[3]+.5*sc,PUR);   // Winglet
    m.bx(w.t[0]-o[0]-.25,w.t[0]-o[0]-.05,side*w.t[2]-o[1]-.05,side*w.t[2]-o[1]+.05,w.t[3]-.05,w.t[3]+.08,side<0?E(255,40,40):E(40,255,90));
    if(S.n<=12)for(const g of S.gear)if(Math.sign(g[1])==side)gear(m,g[0],g[1],g[2],o,sc)}
   engine(m,{...e,v:side*e.v},o,sc);return m.F}
  const pr=S.parts[part],o=[pr[2],0];loft(m,S.R,S.n,pr[0],pr[1],o,fusCol,skip);
  if(S.hump&&part=='f1')loft(m,S.hump,12,-99,99,o,s=>s<-.3?WH:WH);
  // Fenster
  const W=S.win;for(let u=W.u0;u<=W.u1;u+=W.st){if(u<pr[0]+.1||u>pr[1]-.1)continue;if(S.cut&&S.cut.some(c=>u>c[0]-.2&&u<c[1]+.2))continue;
   let rr=null;for(let i=0;i<S.R.length-1;i++){const A=S.R[i],B=S.R[i+1];if(u<=A[0]&&u>=B[0]){const f=(u-B[0])/(A[0]-B[0]||1);rr=[B[1]+(A[1]-B[1])*f,B[2]+(A[2]-B[2])*f,B[3]+(A[3]-B[3])*f];break}}
   if(!rr)continue;const dz=W.z-rr[2];if(Math.abs(dz)>=rr[1])continue;const vv=rr[0]*Math.sqrt(1-(dz/rr[1])**2)+.012;
   for(const s of[1,-1])qi(m,[[u-o[0]-W.w/2,s*vv,W.z-W.h/2],[u-o[0]+W.w/2,s*vv,W.z-W.h/2],[u-o[0]+W.w/2,s*vv,W.z+W.h/2],[u-o[0]-W.w/2,s*vv,W.z+W.h/2]],WIN,[u-o[0],0,W.z])}
  if(S.hump&&part=='f1')for(let u=3.4;u<9.4;u+=.6)for(const s of[1,-1])qi(m,[[u-o[0]-.1,s*1.33,3.62],[u-o[0]+.1,s*1.33,3.62],[u-o[0]+.1,s*1.33,3.8],[u-o[0]-.1,s*1.33,3.8]],WIN,[u-o[0],0,3.6]);
  if(part=='nose'){const c=S.cock;for(const s of[1,-1])qi(m,[[c.u0-o[0],s*.33*sc*(S.n>12?2.6:1),c.z],[c.u1-o[0],s*.2*sc*(S.n>12?2.6:1),c.z+.05*sc],[c.u1-o[0]-.1,s*.18*sc*(S.n>12?2.6:1),c.z+.2*sc],[c.u0-o[0],s*.3*sc*(S.n>12?2.6:1),c.z+.18*sc]],WIN,[c.u0-o[0],0,c.z-.5*sc]);
   for(const g of S.gear)if(g[1]==0)gear(m,g[0],0,g[2],o,sc)}
  if(S.door&&!S.cut)for(const du of S.door){if(du<pr[0]||du>pr[1])continue;for(const s of[1,-1]){const rr=S.R[4],vv=rr[1]*.985+.012;qi(m,[[du-o[0]-.17*sc,s*vv,1.05*sc],[du-o[0]+.17*sc,s*vv,1.05*sc],[du-o[0]+.17*sc,s*vv,1.85*sc],[du-o[0]-.17*sc,s*vv,1.85*sc]],[205,208,214],[du-o[0],0,1.45*sc])}}
  if(part=='tail'){fin(m,S.fin.r,S.fin.t,PUR,o,S.fin.th,1);for(const s of[1,-1]){const st=S.stab;slab(m,[st.r[0],st.r[1],s*st.r[2],st.r[3]],[st.t[0],st.t[1],s*st.t[2],st.t[3]],WGC,o,st.th)}
   m.bx(S.fin.t[1]-o[0],S.fin.t[1]-o[0]+.15,-.04,.04,S.fin.t[2]-.15,S.fin.t[2],E(255,255,255))}
  if(part=='f2'&&S.n>12)for(const g of S.gear)if(g[1]!=0)gear(m,g[0],g[1],g[2],o,sc);
  if(part=='f1'&&S.n<=12)m.bx(-.3,.3,-.06,.06,S.R[4][3]+S.R[4][2]-.02,S.R[4][3]+S.R[4][2]+.08,E(255,40,40));   // Blinklicht oben
  return m.F}
 const SM=smallSpec(1),PJ=smallSpec(.55);
 const PARTS=[['nose',0],['f1',0],['f2',0],['tail',0],['wing',-1],['wing',1]];
 const PLT={small:{S:SM,id:160},jet:{S:PJ,id:166},jumbo:{S:JS,id:172}};
 // Teile-Mittelpunkte im Flugzeug-System
 const partCtr=(S,p,s)=>p=='wing'?[(S.eng[0].u0+S.eng[0].u1)/2,s*S.eng[0].v]:p=='engO'?[(S.eng[1].u0+S.eng[1].u1)/2,s*S.eng[1].v]:[S.parts[p][2],0];
 const M=MODELS;
 for(const k in PLT){const P=PLT[k],S=P.S,list=k=='jumbo'?[...PARTS,['engO',-1],['engO',1]]:PARTS;
  list.forEach(([p,s],i)=>{const t=P.id+i;MODFOR[t]=()=>plPart(S,p,s);const sc=S.sc;
   D3[t]=Object.assign({k:'m'},p=='wing'?{r:S.eng[0].r*1.05}:p=='engO'?{r:S.eng[1].r*1.05}:k=='jumbo'?(p=='f1'||p=='f2'?{r:.001}:{hl:2.5,hw:1.6}):{hl:1.55*sc,hw:.72*sc});
   ST[t]={dec:1,s:1,a:1,c:cv(()=>{}),z:0,m3:1}});P.list=list}
 // Flugzeug als Deko-Teile hinstellen
 window.planeParts=(kind,X,Y,yaw,z)=>{const P=PLT[kind],S=P.S,c=Math.cos(yaw),s=Math.sin(yaw);return P.list.map(([p,sd],i)=>{const q=partCtr(S,p,sd);return{x:X+q[0]*c-q[1]*s,y:Y+q[0]*s+q[1]*c,z:z||0,t:P.id+i,r:yaw}})};   // fuer das Battle-Royale-Flugzeug
 function placePlane(kind,X,Y,yaw,z){const P=PLT[kind],S=P.S,c=Math.cos(yaw),s=Math.sin(yaw),out=[];
  P.list.forEach(([p,sd],i)=>{const q=partCtr(S,p,sd);const d={x:X+q[0]*c-q[1]*s,y:Y+q[0]*s+q[1]*c,z:z||0,t:P.id+i,r:yaw};DECO.push(d);out.push(d)});return out}

 // ======================= weitere 3D-Modelle =======================
 const wh=[236,238,242];
 M.seats=()=>{const m=MB(),f=[40,62,140],h=[235,235,232],k=[40,40,44];for(const u of[-.3,.3])for(const v of[-.18,.18]){m.bx(u-.18,u+.14,v-.15,v+.15,.12,.24,f);m.bx(u-.22,u-.14,v-.15,v+.15,.24,.66,f,{top:h});m.bx(u-.21,u-.15,v-.15,v+.15,.56,.66,h);m.bx(u-.1,u+.1,v-.03,v+.03,0,.12,k)}
  for(const u of[-.3,.3])for(const v of[-.34,.34])m.bx(u-.18,u+.12,v-.02,v+.02,.24,.36,k);return m.F};
 M.galley=()=>{const m=MB(),s=[190,194,200];m.bx(-.45,.45,-.22,.22,0,.9,s,{top:[160,164,170]});for(let k=0;k<4;k++)m.decV(-.221,-1,-.42+k*.21,-.24+k*.21,.08,.5,[150,154,160]);m.decV(-.222,-1,-.4,.4,.62,.85,[60,64,70]);return m.F};
 M.checkin=()=>{const m=MB();m.bx(-.5,.5,-.22,.22,0,.5,[122,60,180],{top:[226,228,232]});m.decV(-.221,-1,-.45,.45,.06,.1,E(255,90,200));m.bx(-.2,.2,.05,.1,.5,.78,[30,30,34]);m.decV(.049,-1,-.18,.18,.53,.76,E(80,160,230));m.bx(.25,.5,.25,.55,0,.12,[60,62,66]);return m.F};
 M.carousel=()=>{const m=MB(),st=[170,175,182],bl=[28,28,30];m.bx(-1.6,1.6,-.5,.5,0,.32,st,{top:bl});m.cy(-1.6,0,0,.5,.32,10,st,0,bl);m.cy(1.6,0,0,.5,.32,10,st,0,bl);m.bx(-1.5,1.5,-.18,.18,.32,.55,[200,204,210],{top:[150,154,160]});
  const C=[[200,40,40],[30,60,160],[240,200,40],[40,140,70],[30,30,30],[230,110,30]];for(let k=0;k<9;k++){const u=-1.7+k*.42,v=(k%2?.36:-.36);m.bx(u-.13,u+.13,v-.1,v+.1,.32,.5,C[k%6])}return m.F};
 M.abelt=()=>{const m=MB();for(const u of[-.55,.55])m.cy(u,0,0,.035,.48,6,[200,204,210]);m.bx(-.55,.55,-.01,.01,.4,.46,[200,40,60]);return m.F};
 M.xray=()=>{const m=MB(),c=[218,220,224];m.bx(-.6,.6,-.38,.38,0,.85,c,{top:[200,202,206]});m.decU(-.601,-1,-.28,.28,.32,.7,[20,20,24]);m.decU(.601,1,-.28,.28,.32,.7,[20,20,24]);for(const s of[-1,1])m.bx(s>0?.6:-1.5,s>0?1.5:-.6,-.3,.3,0,.4,[90,92,96],{top:[40,40,44]});
  m.bx(-.2,.2,-.48,-.38,.7,.95,[30,30,34]);m.decV(-.481,-1,-.18,.18,.72,.93,E(120,200,255));m.decV(-.382,-1,-.55,.55,.5,.58,E(255,200,60));return m.F};
 M.detector=()=>{const m=MB(),c=[200,204,210];for(const v of[-.42,.42])m.bx(-.12,.12,v-.06,v+.06,0,.86,c);m.bx(-.12,.12,-.48,.48,.86,.95,c);m.decU(-.121,-1,-.3,.3,.88,.93,E(60,255,120));return m.F};
 M.gseat=()=>{const m=MB(),b=[70,84,110],s=[96,112,140];m.bx(-.95,.95,-.05,.05,.15,.22,[120,124,130]);for(const u of[-.95,.95])m.bx(u-.04,u+.04,-.2,.2,0,.15,[120,124,130]);for(let k=0;k<4;k++){const u=-.72+k*.48;m.bx(u-.2,u+.2,-.22,.18,.22,.3,s);m.bx(u-.2,u+.2,.18,.26,.3,.68,b)}return m.F};
 M.fids=()=>{const m=MB();m.bx(-.1,.1,-.1,.1,0,.45,[60,64,70]);m.bx(-.4,.4,-.08,.08,.45,.92,[22,24,28]);for(const s of[-1,1]){m.decV(s*.081,s,-.36,.36,.48,.89,E(...(s>0?[255,197,58]:[120,190,255])));for(let k=0;k<4;k++)m.decV(s*.082,s,-.34,.2,.54+k*.08,.55+k*.08,[20,20,20])}return m.F};
 M.planter=()=>{const m=MB();m.bx(-.45,.45,-.45,.45,0,.35,[90,92,96],{top:[70,50,35]});m.cy(0,0,.35,.06,.3,6,[90,64,40]);for(let k=0;k<3;k++)m.ball(Math.cos(k*2.1)*.16,Math.sin(k*2.1)*.16,.7+k*.06,.26,[60+k*10,130,60]);return m.F};
 M.info=()=>{const m=MB();m.cy(0,0,0,.6,.5,14,[236,238,242],0,[200,204,210]);m.cy(0,0,.5,.04,.9,6,[90,94,100]);m.bx(-.18,.18,-.04,.04,1.35,1.7,E(40,110,220));m.decV(-.041,-1,-.05,.05,1.42,1.62,E(255,255,255));return m.F};
 M.abin=()=>{const m=MB();m.cy(0,0,0,.14,.5,8,[120,124,130],0,[40,40,44]);return m.F};
 M.shelf=()=>{const m=MB();m.bx(-.6,.6,-.2,.2,0,.95,[220,218,212]);for(let k=0;k<4;k++){const z=.08+k*.22;for(let j=0;j<8;j++){const u=-.55+j*.14;m.bx(u,u+.11,-.24,-.05,z,z+.16+((j*7+k)%3)*.03,[[200,40,40],[30,60,160],[240,200,40],[40,140,70],[120,60,180],[230,110,30]][(j+k*3)%6])}}return m.F};
 M.ctable=()=>{const m=MB(),w=[120,84,52];m.cy(0,0,0,.04,.45,6,[40,40,44]);m.cy(0,0,.45,.26,.04,10,w);for(const s of[-1,1]){m.bx(s*.42-.13,s*.42+.13,-.13,.13,.26,.3,[40,40,44]);m.bx(s*.55-.03,s*.55+.03,-.13,.13,.3,.62,[40,40,44]);m.bx(s*.42-.02,s*.42+.02,-.02,.02,0,.26,[40,40,44])}return m.F};
 M.counter=()=>{const m=MB();m.bx(-.95,.95,-.25,.25,0,.55,[90,60,40],{top:[210,205,195]});m.bx(-.7,-.3,-.05,.2,.55,.85,[180,184,190]);m.decV(-.051,-1,-.65,-.35,.65,.75,E(255,140,60));m.bx(.2,.85,-.2,.2,.55,.75,[220,224,230]);m.decV(-.201,-1,.25,.8,.58,.72,E(255,230,190));return m.F};
 M.suitcase=()=>{const m=MB();m.bx(-.16,.16,-.1,.1,.04,.5,[40+RND()*180|0,40+RND()*120|0,60+RND()*150|0]);m.bx(-.05,.05,-.02,.02,.5,.6,[30,30,30]);return m.F};
 M.trolley=()=>{const m=MB(),k=[150,154,160];m.bx(-.35,.35,-.2,.2,.12,.16,k);m.bx(.3,.35,-.2,.2,.16,.75,k);m.bx(-.25,.15,-.15,.15,.16,.5,[30,60,160]);m.bx(-.2,.1,-.12,.12,.5,.72,[200,40,40]);return m.F};
 M.tug=()=>{const m=MB(),y=[242,194,0];m.bx(-.45,.45,-.28,.28,.12,.42,y,{top:[220,176,0]});m.bx(-.4,0,-.25,.25,.42,.85,[40,44,52]);m.decU(.001,1,-.22,.22,.5,.8,[100,150,190]);for(const u of[-.3,.3])for(const v of[-.29,.23])m.cy(u,v,.13,.13,.06,8,[22,22,24],'v');return m.F};
 M.bcart=()=>{const m=MB(),k=[90,96,104];m.bx(-.5,.5,-.3,.3,.15,.22,k);for(const u of[-.5,.5])for(const v of[-.3,.3])m.cy(u,v,0,.03,.95,5,k);m.bx(-.52,.52,-.32,.32,.95,1.0,[0,90,160]);for(let k2=0;k2<5;k2++)m.bx(-.45+k2*.19,-.3+k2*.19,-.22,.22,.22,.45+(k2%2)*.1,[[200,40,40],[30,60,160],[240,200,40],[40,40,44],[40,140,70]][k2]);for(const u of[-.35,.35])for(const v of[-.31,.25])m.cy(u,v,.08,.08,.06,8,[22,22,24],'v');return m.F};
 M.fuel=()=>{const m=MB(),w=[236,238,242];m.bx(.7,1.3,-.4,.4,.15,1.0,w,{top:[220,224,230]});m.decU(1.301,1,-.35,.35,.55,.9,[80,120,160]);loft(m,[[.6,.38,.4,.62],[-1.3,.38,.4,.62]],10,-9,9,[0,0],()=>[230,230,226]);m.bx(-1.3,1.3,-.06,.06,.12,.22,[60,60,64]);m.decV(-.41,-1,-1,.3,.55,.7,E(230,60,40));
  for(const u of[-1,-.4,1])for(const v of[-.4,.34])m.cy(u,v,.15,.15,.06,8,[22,22,24],'v');return m.F};
 M.stairs=()=>{const m=MB(),y=[242,194,0],w=[220,222,226];m.bx(-1.2,1.2,-.35,.35,.12,.4,y);m.bx(.8,1.2,-.33,.33,.4,.85,[40,44,52]);for(let k=0;k<8;k++){const u=-1.1+k*.22;m.bx(u,u+.22,-.25,.25,.4,.5+k*.17,w)}for(const s of[-1,1])m.bx(-1.15,.6,s*.27-.02,s*.27+.02,1.6,1.66,w);for(const u of[-.9,.9])for(const v of[-.36,.3])m.cy(u,v,.12,.12,.06,8,[22,22,24],'v');return m.F};
 M.uld=()=>{const m=MB();m.fr([-.4,.4,-.35,.35],[-.4,.4,-.35,.2],0,.65,[180,186,194],{top:[160,166,174]});m.decV(-.351,-1,-.35,.35,.05,.55,[150,156,164]);m.decV(-.352,-1,-.3,.3,.45,.52,E(242,194,0));return m.F};
 M.pushback=()=>{const m=MB(),y=[242,194,0];m.bx(-.7,.7,-.42,.42,.1,.38,y,{top:[220,176,0]});m.bx(.3,.65,-.3,.3,.38,.7,[40,44,52]);for(const u of[-.5,.5])for(const v of[-.43,.37])m.cy(u,v,.15,.15,.06,8,[22,22,24],'v');return m.F};
 M.gpu=()=>{const m=MB();m.bx(-.35,.35,-.25,.25,.1,.6,[242,194,0]);m.decV(-.251,-1,-.25,.25,.2,.5,[40,40,44]);m.decV(-.252,-1,.15,.25,.45,.5,E(60,255,120));return m.F};
 M.bleg=()=>{const m=MB(),k=[120,126,134];for(const v of[-.25,.25])m.cy(0,v,.25,.08,.75,8,k);m.bx(-.3,.3,-.4,.4,.12,.28,[40,44,52]);for(const v of[-.42,.36])m.cy(0,v,.13,.13,.06,8,[22,22,24],'v');return m.F};
 M.sock=()=>{const m=MB();m.cy(0,0,0,.04,2.2,6,[200,204,210]);loft(m,[[0,.18,.18,2.1],[.4,.16,.16,2.06],[.8,.13,.13,2.02],[1.2,.09,.09,1.98]],8,-9,9,[0,0],(s,u)=>((u*2.5)|0)%2?[255,255,255]:[255,110,20]);return m.F};
 M.mast=()=>{const m=MB();m.cy(0,0,0,.09,4.6,6,[150,154,160]);m.bx(-.45,.45,-.12,.12,4.6,4.85,[60,64,70]);for(const u of[-.3,0,.3])m.decV(-.121,-1,u-.12,u+.12,4.63,4.82,E(255,250,225));return m.F};
 M.forklift=()=>{const m=MB(),o=[242,140,0];m.bx(-.45,.3,-.3,.3,.1,.55,o);m.bx(-.4,.1,-.28,.28,.55,1.05,[40,44,52]);m.bx(.32,.38,-.25,.25,.05,1.3,[60,60,64]);for(const v of[-.15,.15])m.bx(.38,.85,v-.04,v+.04,.05,.1,[60,60,64]);m.bx(.4,.8,-.3,.3,.1,.5,[180,186,194]);for(const u of[-.3,.2])for(const v of[-.31,.25])m.cy(u,v,.12,.12,.06,8,[22,22,24],'v');return m.F};
 M.arack=()=>{const m=MB(),b=[30,80,160],o=[242,140,0];for(const u of[-1,1])for(const v of[-.3,.3])m.bx(u-.04,u+.04,v-.04,v+.04,0,1.8,b);for(const z of[.5,1.1,1.7]){m.bx(-1,1,-.3,.3,z-.04,z,o);for(let k=0;k<3;k++)m.bx(-.9+k*.62,-.4+k*.62,-.25,.25,z,z+.35,[150+k*20,110,70])}return m.F};
 M.tconsole=()=>{const m=MB();m.bx(-.8,.8,-.3,.3,0,.5,[50,54,62],{top:[70,74,82]});for(const u of[-.5,0,.5]){m.bx(u-.2,u+.2,.15,.2,.5,.8,[20,20,24]);m.decV(.149,-1,u-.18,u+.18,.53,.78,E(...(u?[60,220,120]:[80,160,255])))}return m.F};
 M.radar=()=>{const m=MB();m.cy(0,0,0,.15,.6,8,[200,204,210]);m.fr([-.08,.08,-.9,.9],[-.08,.08,-1,1],.6,1.0,[230,232,236]);m.bx(-.02,.02,-.02,.02,1.0,1.2,E(255,40,40));return m.F};
 M.taxi=()=>{const F=M.car('#f2c200'),m=MB();m.bx(-.12,.12,-.18,.18,.58,.66,E(255,250,220));return F.concat(m.F)};
 M.flagpole=()=>{const m=MB();m.cy(0,0,0,.03,2.6,6,[200,204,210]);m.bx(0,.8,-.01,.01,2.1,2.55,[122,60,180]);m.bx(.2,.6,-.015,.015,2.22,2.42,[255,90,200]);return m.F};
 const NEWM={180:'seats',181:'galley',182:'checkin',183:'carousel',184:'abelt',185:'xray',186:'detector',187:'gseat',188:'fids',189:'planter',190:'info',191:'abin',192:'shelf',193:'ctable',194:'counter',195:'suitcase',196:'trolley',
  200:'tug',201:'bcart',202:'fuel',203:'stairs',204:'uld',205:'pushback',206:'gpu',207:'bleg',208:'sock',209:'mast',210:'forklift',211:'arack',212:'tconsole',213:'radar',214:'taxi',215:'flagpole'};
 const HIT={180:{hl:.5,hw:.36},181:{hl:.45,hw:.22},182:{hl:.5,hw:.22},183:{hl:2.1,hw:.5},184:{hl:.55,hw:.04},185:{hl:1.45,hw:.38},186:{r:.001},187:{hl:.95,hw:.25},188:{r:.15},189:{hl:.45,hw:.45},190:{r:.6},191:{r:.14},192:{hl:.6,hw:.2},193:{r:.34},194:{hl:.95,hw:.25},195:{r:.15},196:{hl:.35,hw:.2},
  200:{hl:.45,hw:.28},201:{hl:.5,hw:.3},202:{hl:1.3,hw:.4},203:{hl:1.2,hw:.35},204:{hl:.4,hw:.35},205:{hl:.7,hw:.42},206:{hl:.35,hw:.25},207:{hl:.25,hw:.4},208:{r:.05},209:{r:.1},210:{hl:.5,hw:.3},211:{hl:1,hw:.3},212:{hl:.8,hw:.3},213:{r:.15},214:{hl:.82,hw:.38},215:{r:.04}};
 for(const k in NEWM){const t=+k;MODFOR[t]=()=>M[NEWM[k]]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:cv(()=>{}),z:0,m3:1}}
 Object.assign(BIGB,{183:1,185:1,202:1,203:1,211:1});

 // ---------- Himmel: Tag mit Wolken ----------
 SKYS[4]=(()=>{const c=document.createElement('canvas');c.width=SKYW;c.height=VH;const g=c.getContext('2d'),w=c.width,h=VH;const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#3f86d6');q.addColorStop(.45,'#7db5ec');q.addColorStop(.62,'#cfe6fb');q.addColorStop(1,'#e8f2fb');g.fillStyle=q;g.fillRect(0,0,w,h);
  const sx=w*.3;const sg=g.createRadialGradient(sx,h*.18,2,sx,h*.18,60);sg.addColorStop(0,'rgba(255,255,235,1)');sg.addColorStop(.2,'rgba(255,250,210,.6)');sg.addColorStop(1,'rgba(255,250,210,0)');g.fillStyle=sg;g.fillRect(sx-60,0,120,h*.5);
  for(let k=0;k<26;k++){const cx=RND()*w,cy=h*(.08+RND()*.38),s=10+RND()*26;for(let j=0;j<7;j++){g.fillStyle='rgba(255,255,255,'+(.35+RND()*.4)+')';g.beginPath();g.ellipse(cx+(RND()-.5)*s*2.4,cy+(RND()-.5)*s*.4,s*(.5+RND()*.6),s*(.25+RND()*.25),0,0,7);g.fill()}}
  let x0=0;while(x0<w){const bw=14+RND()*40,bh=6+RND()*26;g.fillStyle='rgba(120,140,165,.55)';g.fillRect(x0,h*.62-bh,bw,bh+h);x0+=bw+RND()*20}
  g.fillStyle='rgba(150,170,190,.5)';for(let x=0;x<w;x+=2){const y=h*.62-6-Math.sin(x*.01)*5-Math.sin(x*.037)*3;g.fillRect(x,y,2,8)}return c})();

 // ======================= Karte =======================
 const MI=MAPS.length;
 MAPS.push({nm:'Taubenflughafen',n:80,ml:1,air:1,bt:1,es:[],ps:[],jp:[],o:{sky:4,fog:.02},lights:[],
 b(){
  let sd=4242;const R2=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const L=mlInit(4);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  L.TOPDEF=57;L.CEILDEF=81;L.ROOFT=64;L.EDGE=84;L.WALLTOP=34;L.amb=.46;L.sun=1.0;
  const MP=MAPS[MI],ES=MP.es,PS=MP.ps;ES.length=0;PS.length=0;
  const W=mlWall,P=mlPart,S=mlSlab,H=mlHole,F=mlFloor,C=mlCeil,CL=mlClear,NL=4;
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});
  const li=(x,y,z,r,s)=>mlLight(x,y,z,r,s);
  const roomL=(l,x,y,w,h,s,st)=>{st=st||4;for(let j=y+1;j<y+h;j+=st)for(let i=x+1;i<x+w;i+=st)mlLight(i+.5,j+.5,l+.9,st+1.5,s||.5)};
  // Grundboden: Gras; Rand: Mauer auf allen Ebenen
  F(0,0,0,80,80,59);P(0,0,0,80,1,9,.95,1,0,9);P(0,0,79,80,1,9,.95,1,0,9);P(0,0,0,1,80,9,.95,1,0,9);P(0,79,0,1,80,9,.95,1,0,9);   // Rand: Zaun, darüber unsichtbare Grenze
  for(let l=1;l<NL;l++){mlBarrier(l,0,0,80,1);mlBarrier(l,0,79,80,1);mlBarrier(l,0,0,1,80);mlBarrier(l,79,0,1,80)}
  // ---------- Startbahn (y 2..10), Rollweg (y 11..12), Vorfeld (y 16..33) ----------
  F(0,1,2,78,9,53);F(0,1,2,78,1,73);F(0,1,10,78,1,74);for(let x=12;x<70;x+=4)F(0,x,6,2,1,54);for(const x of[3,4,5,73,74,75])for(let y=3;y<10;y++)if(y!=6)F(0,x,y,1,1,55);
  F(0,4,6,6,7,53);F(0,1,11,78,2,53);for(let x=9;x<79;x++)F(0,x,11,1,1,56);
  for(const x of[30,56])F(0,x,13,5,3,53);
  F(0,11,16,68,18,57);F(0,12,24,13,1,58);F(0,56,24,13,1,58);F(0,27,23,27,1,58);
  // Windsack, Masten
  dc(208,2.5,14.2,0,0);for(const[x,y]of[[12,32.5],[30,32.6],[53,32.6],[75,30]]){dc(209,x,y,0,0);li(x,y-.8,.9,7,.25)}
  // ---------- Hangar (x 1..10, y 16..33), 3 Ebenen hoch, mit Privatjet ----------
  for(let l=0;l<3;l++){W(l,1,16,10,1,5);W(l,1,33,10,1,5);W(l,1,16,1,18,5);W(l,10,16,1,18,5)}for(let l=0;l<2;l++)CL(l,10,18,1,14);
  S(3,1,16,10,18,64,82);F(0,2,17,8,16,69);placePlane('jet',5.9,24.5,0);
  dc(211,2.6,18,0,1.5708);dc(211,2.6,31,0,1.5708);dc(210,8.5,18.5,0,2.4);dc(204,8.6,31.3,0,0);dc(204,7.7,31.5,0,.3);dc(206,3,28,0,1.5708);dc(132,9.2,20,0);dc(132,9.2,29,0);
  for(let l=0;l<3;l++)for(const y of[19,24.5,30])li(5.5,y,l+.9,6,l?.35:.6);
  // ---------- Zaun Vorfeld / Landseite ----------
  for(let x=1;x<10;x++)if(x<4||x>6)P(0,x,34,1,1,9,.95,1,0,9);for(let x=70;x<79;x++)if(x<73||x>75)P(0,x,34,1,1,9,.95,1,0,9);
  // ---------- Terminal x 10..69, y 35..57 ----------
  const TX0=10,TX1=69,TY0=35,TY1=57;
  for(let l=0;l<2;l++){W(l,TX0,TY0,60,1,2);W(l,TX0,TY1,60,1,2);W(l,TX0,TY0,1,23,2);W(l,TX1,TY0,1,23,2)}
  S(1,TX0,TY0,60,23,50,80);S(2,TX0,TY0,60,23,64,80);
  H(1,11,46,58,11);   // Halle über zwei Etagen
  // Glasfassaden (Scheiben zerschießbar)
  for(let x=11;x<=68;x++){if(x%4==0)continue;P(1,x,TY0,1,1,34,.1,1,1,34);P(0,x,TY1,1,1,34,.1,1,1,34);P(1,x,TY1,1,1,34,.1,1,1,34)}
  for(const x of[12,13,16,17,50,51,54,55,62,63,66,67])P(0,x,TY0,1,1,34,.35,.85,1,34);
  for(const x of[18,31,47,60])CL(0,x,TY1,2,1);   // Eingänge
  for(let k=0;k<8;k++)W(1,36+k,TY1,1,1,100+k);   // Schriftzug TAUBENFLUGHAFEN
  // Vordach über der Vorfahrt
  S(1,12,58,56,2,34,81);for(let x=15;x<68;x+=10)W(0,x,58,1,1,1);for(let x=15;x<68;x+=6)li(x,58.9,.9,4,.35);
  // --- Erdgeschoss: Zeile Läden / Sicherheit / Gepäck (y 36..44), Wand y 45 ---
  W(0,11,45,58,1,4);
  // Kaffee x 11..18
  for(const x of[11,12,18])P(0,x,45,1,1,4,.35,.9,1,34);W(0,13,45,1,1,14);W(0,17,45,1,1,14);CL(0,14,45,3,1);W(0,19,36,1,9,4);
  F(0,11,36,8,9,68);C(0,11,36,8,9,86);dc(194,15,37.2,0,3.14159);dc(193,12.6,40.5);dc(193,15,41);dc(193,17.4,40.2);dc(193,12.8,43.3);dc(193,16.8,43.2);dc(189,11.6,36.6,0,0);roomL(0,11,36,8,9,.55,3);
  // Presse x 20..25
  W(0,20,45,1,1,15);P(0,21,45,1,1,4,.35,.9,1,34);CL(0,22,45,2,1);W(0,24,45,1,1,15);P(0,25,45,1,1,4,.35,.9,1,34);W(0,26,36,1,9,25);W(0,20,36,6,1,25);
  F(0,20,37,6,8,50);C(0,20,36,6,9,80);dc(192,22.9,38.4,0,0);dc(192,22.9,41.2,0,0);dc(194,24.6,43.4,0,1.5708);dc(112,20.5,37.2,0,1.5708);roomL(0,20,36,6,9,.55,3);
  // Burger x 27..31
  W(0,27,45,1,1,16);CL(0,28,45,2,1);W(0,30,45,1,1,16);P(0,31,45,1,1,4,.35,.9,1,34);W(0,32,36,1,9,4);
  F(0,27,36,5,9,53);C(0,27,36,5,9,80);dc(194,29.5,37.2,0,3.14159);dc(193,28,41);dc(193,30.6,41.4);dc(193,28.4,43.6);dc(191,31.5,44.4);roomL(0,27,36,5,9,.55,3);
  // Sicherheitskontrolle x 33..46
  CL(0,33,45,13,1);W(0,33,45,1,1,13);W(0,46,45,1,1,13);W(0,47,36,1,9,13);F(0,33,36,14,9,70);C(0,33,36,14,9,81);
  for(const x of[35,38,41]){dc(185,x,40.3,0,1.5708);dc(186,x+1.05,40.3,0,1.5708);dc(195,x,39.6,0,0)}
  for(const y of[42.2,43.4])for(const x of[34.4,36.6,38.8])dc(184,x,y,0,0);for(const x of[35.4,37.6,39.8])dc(184,x,44.6,0,0);
  mlRamp(0,43,41,0,-1,4,0,.8,34,65,2,1,0);H(1,43,38,2,5);for(let y=38;y<=42;y++){P(1,42,y,1,1,33,.45,1,0,34);P(1,45,y,1,1,33,.45,1,0,34)}P(1,43,43,2,1,33,.45,1,0,34);
  roomL(0,33,36,14,9,.6,3);
  // Gepäckausgabe x 48..68
  W(0,48,45,9,1,23);CL(0,57,45,2,1);W(0,59,45,10,1,23);for(const x of[50,51,53,54,62,63,65,66])P(0,x,45,1,1,4,.35,.9,1,34);
  F(0,48,36,21,9,50);C(0,48,36,21,9,80);dc(183,53,40,0,0);dc(183,62,40.5,0,0);dc(196,57.5,43,0,.4);dc(196,49.5,43.5,0,1.2);dc(195,56.3,37,0);dc(195,59.8,38,0);dc(188,57.5,37.2,0,0);dc(191,48.6,44.3);
  mlRamp(0,66,42,0,-1,4,0,.8,34,65,2,1,0);H(1,66,39,2,5);for(let y=39;y<=43;y++){P(1,65,y,1,1,33,.45,1,0,34);P(1,68,y,1,1,33,.45,1,0,34)}P(1,66,44,2,1,33,.45,1,0,34);
  roomL(0,48,36,21,9,.55,4);
  // --- Halle (y 46..56), zwei Etagen hoch ---
  F(0,11,46,58,11,50);F(0,34,48,12,7,75);C(1,11,46,58,11,80);
  for(const x of[23,35,47,59])for(let l=0;l<2;l++)W(l,x,51,1,1,27);   // Säulen
  for(const y of[48,53]){P(0,13,y,17,1,42,.38,1,0,42);for(let x=13.6;x<30;x+=1.15)dc(182,x,y+1.42,0,3.14159);for(const x of[14,29])W(0,x,y,1,1,43)}   // Check-in-Inseln
  dc(190,40,51.5,0,0);for(const x of[32,48])dc(188,x,47.5,0,0);for(const[x,y]of[[51,49],[51,52.6],[55,49],[55,52.6],[63,48.8],[63,52.8]])dc(187,x,y,0,0);
  for(const[x,y]of[[12,55.6],[33,55.6],[46,55.6],[67,55.6],[67,46.6],[12,46.6]])dc(189,x,y,0,0);for(const[x,y]of[[58,55.4],[30,46.6],[45,46.6]])dc(191,x,y);dc(196,24,55.5,0,.3);dc(196,26,55.2,0,1.9);dc(112,68.4,49,0,-1.5708);dc(112,68.4,50.2,0,-1.5708);
  for(let x=12;x<68;x+=4)for(const y of[47.5,50.5,54])li(x,y,1.85,4.5,.45);
  // --- Obergeschoss: Gates (y 36..44), Glasgeländer y 45 ---
  F(1,11,36,58,9,51);F(1,11,43,58,2,50);C(1,11,36,58,10,80);
  for(let x=11;x<=68;x++)P(1,x,45,1,1,33,.45,1,1,34);
  // Lounge x 11..17
  W(1,18,36,1,9,28);CL(1,18,41,1,2);W(1,18,40,1,1,24);F(1,11,36,7,9,68);C(1,11,36,7,9,86);dc(103,12.6,38,1,1.5708);dc(103,12.6,41.5,1,1.5708);dc(136,15.5,37.4,1,3.14159);dc(129,16.5,43,1,1.5708);dc(189,11.6,44.3,1);dc(189,17.3,36.6,1);roomL(1,11,36,7,9,.5,3);
  // Duty Free x 26..32, y 37..41
  W(1,26,37,7,1,25);W(1,26,37,1,5,25);W(1,32,37,1,5,25);for(const x of[26,27,31,32])P(1,x,41,1,1,17,.35,.92,1,34);CL(1,28,41,3,1);W(1,27,41,1,1,17);W(1,31,41,1,1,17);
  F(1,27,38,5,3,50);dc(192,29.5,38.6,1,0);dc(192,29.5,40.1,1,0);mlLight(29.5,39.5,1.9,3,.6);
  // Bar x 52..57, y 37..41
  W(1,52,37,6,1,28);W(1,52,37,1,5,28);W(1,57,37,1,5,28);for(const x of[52,53,56,57])P(1,x,41,1,1,18,.35,.92,1,34);CL(1,54,41,2,1);W(1,53,41,1,1,18);W(1,56,41,1,1,18);
  F(1,53,38,4,3,68);dc(129,54.5,38.6,1,0);dc(193,55.5,40.2,1);mlLight(54.5,39.5,1.9,3,.6);
  // Gates: Sitzreihen, Schalter, Schilder
  const gate=(x,n,sx,fx,fy)=>{dc(182,x+3.3,36.7,1,3.14159);for(const y of[38.5,40.5])for(const xx of sx)dc(187,xx,y,1,0);W(1,x-1,TY0,1,1,20+n);dc(188,fx,fy,1,0)};
  gate(21,0,[20,24],24,42.5);gate(45,1,[47.5,49.7],48,42.5);gate(65,2,[59.5,61.7],63,43);for(const x of[36,40])for(const y of[38.5,40.5])dc(187,x,y,1,0);dc(191,34,44.4,1);dc(191,58,44.4,1);dc(189,24.6,44.4,1);dc(189,49.6,44.4,1);
  W(1,33,36,1,1,26);W(1,49,36,1,1,26);
  for(let x=12;x<69;x+=4)for(const y of[37.5,41.5])li(x,y,1.9,4.5,.42);
  // Fluggastbrücken (Ebene 1)
  const bridge=(x,yEnd,endWall)=>{CL(1,x,TY0,2,1);for(let y=yEnd;y<TY0;y++){S(1,x-1,y,4,1,51,85);S(2,x-1,y,4,1,34,83);
    for(const wx of[x-1,x+2])if((y-yEnd)%2)P(1,wx,y,1,1,10,.3,.85,1,34);else W(1,wx,y,1,1,10)}
   if(endWall){W(1,x-1,yEnd-1,4,1,10);W(1,x,yEnd-1,2,1,12);S(2,x-1,yEnd-1,4,1,34,83)}dc(207,x+1,yEnd+.6,0,1.5708);for(let y=yEnd+1;y<TY0;y+=3)mlLight(x+1,y,1.85,3,.5)};
  bridge(21,27,1);bridge(65,27,1);bridge(45,26,0);
  // --- Dach ---
  for(let x=TX0;x<=TX1;x++){P(2,x,TY0,1,1,34,.45);P(2,x,TY1,1,1,34,.45)}for(let y=TY0;y<=TY1;y++){P(2,TX0,y,1,1,34,.45);P(2,TX1,y,1,1,34,.45)}
  for(const[x,y]of[[16,40],[24,52],[52,40],[60,52],[40,38]])dc(115,x,y,2,R2()*3);dc(117,30,48,2,2.2);dc(117,48,48,2,.6);dc(215,39.5,55.5,2,0);dc(215,41.5,55.5,2,0);
  mlPad(2,40,37,2);for(let x=16;x<68;x+=10)mlLight(x,46,2.5,6,.2);
  // ---------- Feuertreppe außen am Westende (x 8..9) zum Dach ----------
  F(0,7,35,3,23,60);mlRamp(0,8,52,0,-1,5,0,.84,33,66,2,1,0);S(1,8,46,2,2,66,85);mlRamp(1,8,45,0,-1,5,0,.84,33,66,2,1,0);S(2,8,39,2,2,66,85);
  for(let y=41;y<=47;y++)P(1,7,y,1,1,33,.45);for(let y=38;y<=40;y++)P(2,7,y,1,1,33,.45);P(2,8,38,2,1,33,.45);CL(2,TX0,40,1,1);
  // ---------- Jumbo am Mittel-Gate, begehbar über die Brücke und die Heck-Treppe ----------
  const JX=40,JY=24;placePlane('jumbo',JX,JY,0);placePlane('small',18,25,0);placePlane('small',62,25,0);
  W(1,32,22,16,1,11);W(1,32,25,16,1,11);W(1,32,22,1,4,12);W(1,47,22,1,4,12);S(1,32,22,16,4,67,35);S(2,32,22,16,4,34,83);P(0,32,22,16,4,35,0,.35,0,35);
  CL(1,45,25,2,1);CL(1,33,22,2,1);
  for(let k=0;k<8;k++)dc(180,35.6+k*1.2,23.35,1,0);dc(181,33.45,24.7,1,3.14159);dc(181,46.6,23.3,1,0);
  for(let x=33.5;x<47;x+=2.5)mlLight(x,24,1.9,3.2,.55);
  mlRamp(0,33,17,0,1,5,0,.84,33,65,2,1,0);
  // Vorfeld-Fahrzeuge
  dc(205,25.7,25,0,3.14159);dc(205,69.6,25,0,3.14159);dc(205,54.8,24,0,3.14159);dc(206,26,27,0,0);dc(206,70,27.5,0,0);
  dc(200,13.5,29.5,0,0);dc(201,14.8,29.5,0,0);dc(201,16,29.5,0,0);dc(203,13.6,22.2,0,0);dc(203,57.6,22.2,0,0);
  dc(202,33,32.4,0,0);dc(202,62,31.8,0,3.14159);dc(200,47.8,30.5,0,1.5708);dc(201,47.8,31.8,0,1.5708);
  for(let k=0;k<5;k++)dc(204,24.5+k*.95,32.4,0,0);for(let k=0;k<4;k++)dc(204,50.5+k*.95,32.6,0,0);
  for(const[x,y]of[[25.4,26.2],[25.4,23.8],[69.4,26.2],[69.4,23.8],[54,22.4],[54,25.6],[34,14.6],[34,33.4],[18.3,19.3],[18.3,30.7],[62.3,19.3],[62.3,30.7]])dc(132,x,y,0);
  // ---------- Tower (x 71..76, y 37..44) mit Kanzel auf Ebene 3 ----------
  F(0,70,35,9,12,60);
  for(let l=0;l<3;l++){W(l,71,37,6,1,29);W(l,71,44,6,1,29);W(l,71,37,1,8,29);W(l,76,37,1,8,29)}
  for(let h=1;h<=2;h++)S(h,71,37,6,8,65,81);S(3,70,36,8,10,72,81);S(4,70,36,8,10,64,81);
  mlRamp(0,72,42,0,-1,4,0,.8,1,65,2,1,0);H(1,72,39,2,5);mlRamp(1,74,39,0,1,4,0,.8,1,65,2,1,0);H(2,74,38,2,5);mlRamp(2,72,42,0,-1,4,0,.8,1,65,2,1,0);H(3,72,39,2,5);
  CL(0,71,43,1,1);CL(2,71,43,1,1);for(let l=0;l<3;l++)mlLight(74,40.5,l+.9,4,.6);
  for(let x=70;x<=77;x++){P(3,x,36,1,1,29,.4,.95,1,29);P(3,x,45,1,1,29,.4,.95,1,29)}for(let y=36;y<=45;y++){P(3,70,y,1,1,29,.4,.95,1,29);P(3,77,y,1,1,29,.4,.95,1,29)}
  for(const[x,y]of[[70,36],[77,36],[70,45],[77,45]])W(3,x,y,1,1,29);
  dc(212,74.6,37.6,3,0);dc(212,71.4,41.5,3,-1.5708);dc(212,75.6,41,3,1.5708);dc(212,75.2,43.6,3,3.14159);dc(213,73.5,40.5,4,0);mlLight(74,41,3.9,5,.7);
  S(2,70,43,1,1,66,85);CL(2,TX1,43,1,1);P(2,70,42,1,1,33,.45);P(2,70,44,1,1,33,.45);
  // ---------- Frachthalle (x 71..78, y 47..56) ----------
  for(let l=0;l<2;l++){W(l,71,47,8,1,7);W(l,71,56,8,1,7);W(l,71,47,1,10,7);W(l,78,47,1,10,7)}S(2,71,47,8,10,64,82);F(0,72,48,6,8,69);
  CL(0,71,49,1,2);CL(0,71,53,1,2);W(1,71,49,1,2,40);W(1,71,53,1,2,40);
  dc(211,76.6,49.5,0,1.5708);dc(211,76.6,53.5,0,1.5708);dc(210,73.8,51.3,0,.5);for(let k=0;k<3;k++)dc(204,73+k*.95,55,0,0);dc(133,72.6,48.4);dc(133,73.2,48.6);for(let l=0;l<2;l++)for(const y of[49.5,53.5])li(75,y,l+.9,5,l?.3:.6);
  // ---------- Landseite: Hotel, Taxis, Straße, Parkplatz ----------
  F(0,1,35,6,23,61);for(let l=0;l<NL;l++)W(l,1,35,1,23,39);for(let y=37;y<56;y+=2.4)dc(214,4.6,y,0,1.5708);dc(122,2.5,40,0,1.5708);dc(122,2.5,50,0,1.5708);
  F(0,1,58,78,2,60);for(let x=1;x<79;x++)P(0,x,59,1,1,58,.06,1,0,58);F(0,1,60,78,4,61);for(let x=1;x<79;x++)F(0,x,61,1,1,62);for(const x of[31,32,47,48]){F(0,x,60,1,4,71);CL(0,x,59,1,1)}
  F(0,1,64,78,1,60);for(let x=1;x<79;x++)P(0,x,64,1,1,58,.06,1,0,58);for(const x of[31,32,47,48])CL(0,x,64,1,1);
  F(0,1,65,78,14,61);for(const y of[66,67,70,71,74,75])for(let x=3;x<77;x++)F(0,x,y,1,1,63);
  for(let x=4;x<78;x+=8){dc(118,x,64.6,0,-1.5708);li(x,63.9,2.1,5,.3)}for(const x of[12,32,52,72])for(const y of[68.5,72.5]){dc(209,x,y,0,0);li(x,y,.9,6,.2)}
  for(const x of[20,60])W(0,x,68,1,1,30);dc(134,39.4,65.6,0,0);dc(135,39.9,65.7,0,0);dc(120,22,58.7,0,0);dc(120,57,58.7,0,0);
  const CARS=[41,42,43,44,45,214];for(const y of[66.5,70.5,74.5])for(let x=4;x<77;x+=1.6){if(R2()<.62&&!(x>11&&x<13)&&!(x>31&&x<33)&&!(x>51&&x<53)&&!(x>71&&x<73))dc(CARS[(R2()*CARS.length)|0],x+.3,y+(y==70.5||y==74.5?.4:0)+((R2()<.5)?-.15:.15),0,1.5708+(R2()<.5?0:3.14159))}
  for(const[x,y,r]of[[10,61,0],[27,62.6,3.14159],[44,61,0],[64,62.6,3.14159],[70,61,0]])dc(CARS[(R2()*6)|0],x,y,0,r);for(const x of[24,40,56])dc(214,x,60.9,0,0);
  // ---------- Spawnpunkte ----------
  PS.push([22,50,0],[40,48,0],[58,50,0],[15,40,1],[30,43,1],[55,43,1],[40,27,0],[60,28,0],[25,62,0],[50,70,0],[74,40,3],[5,23,0],[40,24.5,1],[50,62,0]);
  ES.push([3,4,0],[76,4,0],[40,8,0],[20,14,0],[60,14,0],[3,22,0],[76,20,0],[76,32,0],[3,70,0],[40,77,0],[76,72,0],[20,72,0],[60,72,0],[75,51,0],[4,45,0],[40,54,0],[22,39.5,1],[64,37.6,1],[30,30,0],[50,40,2],[20,46,2]);
  // keine Autos/Fahrzeuge auf Spawnpunkten
  const SPN=[...PS,...ES];DECO=DECO.filter(d=>!((d.t>=41&&d.t<=45||d.t==214)&&SPN.some(p=>Math.hypot(p[0]-d.x,p[1]-d.y)<1.6&&Math.abs((p[2]||0)-(d.z||0))<.5)));
 }});
 const sel=document.getElementById('mp');if(sel){const o=document.createElement('option');o.value=MI;o.textContent='Taubenflughafen';sel.appendChild(o)}
 window.AIRPL={PLT,partCtr,MI};
})();

// ---------- Startendes Flugzeug: alle 2 Minuten rollt eins über den Rollweg zur Startbahn und hebt ab ----------
// Läuft über die Uhrzeit, damit alle Spieler es gleichzeitig sehen. Wer im Weg steht, wird überrollt.
(function(){
 const A=window.AIRPL;if(!A)return;const SP=A.PLT.small.S,ID=A.PLT.small.id;
 const parts=A.PLT.small.list.map(([p,s],i)=>({t:ID+i,c:A.partCtr(SP,p,s),F:null,d:null}));
 const CYC=120;
 function pose(now){const s=((now/1000)%CYC+CYC)%CYC;
  if(s<34){const f=s/34;return{x:77-69*f,y:12,z:0,yaw:Math.PI,pitch:0,v:2,ph:0}}
  if(s<41){const th=Math.PI/2+Math.PI*(s-34)/7;return{x:8+2.75*Math.cos(th),y:9.25+2.75*Math.sin(th),z:0,yaw:th+Math.PI/2,pitch:0,v:1.3,ph:0}}
  if(s<45)return{x:8,y:6.5,z:0,yaw:0,pitch:0,v:0,ph:1};
  const t=s-45;if(t>16)return null;const a=1.35,tc=10.4,vm=a*tc,t0=7.5;
  const x=8+(t<tc?.5*a*t*t:.5*a*tc*tc+vm*(t-tc)),v=Math.min(a*t,vm),pitch=Math.max(0,Math.min(1,(t-6.8)/1.2))*.2,z=t>t0?.55*(t-t0)**2+.9*(t-t0):0;
  return{x,y:6.5,z,yaw:0,pitch,v,ph:2,t}}
 // Geräusch: gefiltertes Rauschen + Turbinenpfeifen, wird leiser, wenn keine Bilder mehr kommen
 let snd=null;
 function sound(p){if(typeof muted!='undefined'&&muted)return;try{if(!snd){ac();const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=AC.createGain();g.gain.value=0;
   const o=AC.createOscillator();o.type='sawtooth';o.frequency.value=900;const og=AC.createGain();og.gain.value=0;s.connect(f);f.connect(g);o.connect(og);g.connect(mst);og.connect(mst);s.start();o.start();snd={f,g,o,og}}
  const t=AC.currentTime;let lv=0,fr=500,wh=0;if(p){const d=Math.hypot(p.x-me.x,p.y-me.y,(p.z||0)-(me.z||0));const at=1/(1+d*d*.006);
   lv=(p.ph==2?Math.min(1,.35+p.v*.06)*(p.t>11?Math.max(0,1-(p.t-11)/5):1):p.ph==1?.4:.28)*at*.55;fr=p.ph==2?500+p.v*90:420;wh=(p.ph==2?.05:.03)*at}
  snd.g.gain.setTargetAtTime(lv,t,.08);snd.f.frequency.setTargetAtTime(fr,t,.1);snd.og.gain.setTargetAtTime(wh,t,.08);snd.o.frequency.setTargetAtTime(p?900+p.v*40:900,t,.1);
  snd.g.gain.setTargetAtTime(0,t+.25,.15);snd.og.gain.setTargetAtTime(0,t+.25,.15)}catch(e){}}
 function hide(){if(!parts[0].d)return;for(const q of parts){const i=DECO.indexOf(q.d);if(i>=0)DECO.splice(i,1)}}
 function place(p){const cy=Math.cos(p.yaw),sy=Math.sin(p.yaw),cp=Math.cos(p.pitch),sp=Math.sin(p.pitch),pu=-.4;
  for(const q of parts){if(!q.F)q.F=MODFOR[q.t]();
   if(!q.d)q.d={x:0,y:0,z:0,t:q.t,r:0,moving:1};const d=q.d;if(!d.o)d.o={d,k:'m',F:[],hl:2,hw:1.2,ca:1,sa:0};
   const tr=(a,b,c)=>{const u=q.c[0]+a,v=q.c[1]+b,uu=pu+(u-pu)*cp-c*sp,zz=(u-pu)*sp+c*cp;return[p.x+uu*cy-v*sy,p.y+uu*sy+v*cy,p.z+zz]};
   let hz=0;d.o.M=q.F.map(f=>{const v=f.v.map(w=>tr(w[0],w[1],w[2]));const a=v[0],b=v[1],c=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=c[0]-a[0],wy=c[1]-a[1],wz=c[2]-a[2];
    let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const l=Math.hypot(...n)||1;n=n.map(k=>k/l);let cx=0,cy2=0,cz=0;for(const w of v){cx+=w[0];cy2+=w[1];cz+=w[2];if(w[2]>hz)hz=w[2]}
    return{v,c:f.c,e:f.e,n,cx:cx/v.length,cy:cy2/v.length,cz:cz/v.length}});
   const ctr=tr(0,0,0);d.x=ctr[0];d.y=ctr[1];d.z=p.z;d.r=p.yaw;d.o.x=d.x;d.o.y=d.y;d.o.z0=p.z;d.o.h=hz;
   if(DECO.indexOf(d)<0)DECO.push(d)}}
 // Kollision: Rumpf und Triebwerke (nur am Boden bzw. knapp darüber)
 function hits(p,x,y,z){const dx=x-p.x,dy=y-p.y,c=Math.cos(p.yaw),s=Math.sin(p.yaw),u=dx*c+dy*s,v=-dx*s+dy*c,zb=p.z;
  if(Math.abs(u)<6.4&&Math.abs(v)<.95&&z<zb+2.2&&z+.86>zb+.6)return{v,w:.95};
  if(Math.abs(u-.95)<1.2&&Math.abs(Math.abs(v)-2.3)<.5&&z<zb+1.15&&z+.86>zb+.3)return{v,w:.5,e:1};
  return null}
 const push=(e,p,h)=>{const s=Math.sign(h.v)||1,c=Math.cos(p.yaw),sn=Math.sin(p.yaw),dv=h.e?(s*(2.3+.55)-h.v)*(Math.abs(h.v)>2.3?1:-1):(s*(h.w+.2)-h.v);const nx=e.x-sn*dv,ny=e.y+c*dv;if(typeof can!='function'||can(nx,ny,.15,e.z||0)){e.x=nx;e.y=ny}};
 function tick(){if(!ML||cur!==A.MI){hide();if(snd)sound(null);return}
  const p=pose(Date.now());if(!p){hide();sound(null);return}place(p);sound(p);
  if(mode==1&&p.v>.4&&p.z<1.5){const now=performance.now();   // Host: wer im Weg steht, wird erwischt
   for(const pl of players){if(!pl.on||!pl.al)continue;const hh=hits(p,pl.x,pl.y,pl.z||0);if(hh&&!(pl._pln>now)){pl._pln=now+1500;hurtP(pl,p.v>4?200:60);if(pl!==me)push(pl,p,hh)}}
   for(const e of E){if(e.dead)continue;const hh=hits(p,e.x,e.y,e.z||0);if(hh)hurtE(e,p.v>4?999:80,-1,{x:e.x,y:e.y})}}
  const h=hits(p,me.x,me.y,me.z||0);if(h)push(me,p,h)}
 const R0=window.render;window.render=function(){try{tick()}catch(e){if(typeof ERRS!='undefined'&&ERRS.length<20)ERRS.push('Flugzeug: '+e.message)}return R0.apply(this,arguments)};
 window.AIRPOSE=pose;
})();
