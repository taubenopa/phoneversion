// TAUBENGAME - Karte 7 "Ultimative Kampf Arena Bonn": Nacht-Stadion am Rhein (64 x 64 Felder, echte Stockwerke)
// Innen: Ring mit LED-Würfel, Tribünen auf zwei Ebenen, Umlauf mit Kiosken, oberer Gang, Dachring.
// Außen: Vorplatz mit Kassen, Parkplatz, Backstage mit Tourbussen, Rheinpromenade mit Partyschiff.
// Alle 45 Sekunden Pyro-Show am Ring (wer im Feuer steht, nimmt Schaden).
(function(){
 const MI=7,NL=3;
 let sd=7;const RND=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const cv=(f,w,h)=>{const c=document.createElement('canvas');c.width=w||64;c.height=h||64;const g=c.getContext('2d');if(f)f(g);return c};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=RND()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+b+')';g.fillRect(RND()*64|0,RND()*64|0,1+(RND()*2|0),1)}};
 const txt=(g,t,x,y,sz,col,glow,font)=>{g.font=(font||'bold ')+sz+'px sans-serif';g.textAlign='center';g.textBaseline='middle';if(glow){g.shadowColor=glow;g.shadowBlur=6}g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0};
 const TEX={},T=(id,f,e)=>{TEX[id]=[cv(f),e?cv(e):null]};

 // ---------------- Wände ----------------
 T(1,g=>{g.fillStyle='#24262c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16){g.fillStyle='#1a1c21';g.fillRect(0,y,64,1)}g.fillStyle='#1a1c21';g.fillRect(31,0,1,64);noise(g,300,.12,.04)},
  g=>{g.fillStyle='rgba(255,30,60,.9)';g.fillRect(0,60,64,2);g.fillStyle='rgba(120,60,255,.5)';g.fillRect(0,2,64,1)});   // Fassade mit LED-Streifen
 T(2,g=>{g.fillStyle='#1d2440';g.fillRect(0,0,64,64);noise(g,250,.1,.03);g.fillStyle='#c8102e';g.fillRect(0,40,64,4);g.fillStyle='#e9e9ee';g.fillRect(0,44,64,1)});   // Umlauf-Wand
 T(3,g=>{g.fillStyle='#1d2440';g.fillRect(0,0,64,64);g.fillStyle='#0b0b10';g.fillRect(10,6,44,52);g.fillStyle='#c8102e';g.fillRect(12,8,40,48);txt(g,'UKA',32,20,13,'#fff');txt(g,'KAMPF',32,34,9,'#ffd23a');txt(g,'NACHT',32,44,9,'#ffd23a')});   // Plakat
 T(4,g=>{g.fillStyle='#2b2f38';g.fillRect(0,0,64,64);g.fillStyle='#8a8f99';g.fillRect(0,36,64,6);g.fillStyle='#14161b';g.fillRect(4,10,56,22);g.fillStyle='#55595f';g.fillRect(0,42,64,22)},
  g=>{g.fillStyle='rgba(255,210,60,.95)';g.font='bold 8px sans-serif';g.textAlign='left';g.fillText('CURRYWURST',7,17);g.fillText('POMMES',7,25);g.fillStyle='rgba(255,255,255,.9)';g.fillText('4,50',42,17);g.fillText('3,00',42,25);g.fillStyle='rgba(255,60,40,.9)';g.fillRect(0,4,64,3)});   // Kiosk
 T(5,g=>{g.fillStyle='#cfd3d8';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=0;x<64;x+=8){g.fillStyle=(x+y)/8&1?'#c3c7cc':'#d8dce0';g.fillRect(x,y,8,8)}g.fillStyle='#3c4a63';g.fillRect(18,16,28,48)},
  g=>{g.fillStyle='rgba(60,200,255,.95)';g.fillRect(22,4,20,10);g.fillStyle='#04121c';g.font='bold 8px sans-serif';g.textAlign='center';g.fillText('WC',32,12)});   // Toiletten
 T(6,g=>{g.fillStyle='#1d2440';g.fillRect(0,0,64,64);g.fillStyle='#0b0b10';g.fillRect(4,16,56,44);for(let k=0;k<3;k++){g.fillStyle=['#c8102e','#e9e9ee','#111'][k];g.beginPath();const x=12+k*20;g.moveTo(x-7,30);g.lineTo(x+7,30);g.lineTo(x+7,50);g.lineTo(x-7,50);g.fill();g.fillRect(x-10,30,20,5)}},
  g=>{g.fillStyle='rgba(255,40,80,.95)';g.font='bold 9px sans-serif';g.textAlign='center';g.fillText('FANSHOP',32,10)});   // Fanshop
 T(7,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);noise(g,200,.1,.04);for(let x=2;x<64;x+=8){g.fillStyle='#8e1022';g.fillRect(x,0,6,18);g.fillStyle='#6e0c1a';g.fillRect(x,14,6,4)}});   // Tribünen-Stufe mit Sitzlehnen
 T(8,g=>{g.fillStyle='#0a0a10';g.fillRect(0,0,64,64)},g=>{g.fillStyle='#0a0a10';g.fillRect(0,0,64,64);const q=g.createLinearGradient(0,0,64,0);q.addColorStop(0,'#ff1e3c');q.addColorStop(.5,'#7a3cff');q.addColorStop(1,'#00d8ff');g.fillStyle=q;g.fillRect(0,0,64,14);g.fillStyle='#fff';g.font='bold 10px sans-serif';g.textAlign='center';g.fillText('UKA BONN',32,8)});   // LED-Bande oben
 T(9,g=>{g.fillStyle='#0f1f5c';g.fillRect(0,0,64,64);g.fillStyle='#c8102e';g.fillRect(0,0,64,6);noise(g,150,.1,.03)},g=>{g.fillStyle='rgba(255,255,255,.85)';g.font='bold 14px sans-serif';g.textAlign='center';g.fillText('UKA',32,38)});   // Ringschürze
 T(10,g=>{g.fillStyle='#07070c';g.fillRect(0,0,64,64)},g=>{for(let x=4;x<64;x+=12){g.fillStyle=x%24?'rgba(160,60,255,.9)':'rgba(0,255,170,.9)';g.fillRect(x,0,3,64)}});   // Einlauf-Tunnel
 T(11,g=>{g.fillStyle='#05070d';g.fillRect(0,0,64,64);for(let k=0;k<9;k++){const x=k*7+(RND()*3|0),h=20+(RND()*34|0);g.fillStyle='#0b0f1a';g.fillRect(x,64-h,6,h)}g.fillStyle='#08130c';for(let x=0;x<64;x+=4)g.fillRect(x,52+(RND()*5|0),5,12)},
  g=>{for(let k=0;k<40;k++){g.fillStyle=RND()<.75?'rgba(255,205,120,.85)':'rgba(170,200,255,.8)';g.fillRect(RND()*64|0,10+RND()*40|0,1,1)}for(let x=0;x<64;x+=1)if(RND()<.3){g.fillStyle='rgba(255,190,90,.25)';g.fillRect(x,60,1,4)}});   // gegenüberliegendes Rheinufer (Beuel)
 T(12,g=>{g.fillStyle='#e8e2d6';g.fillRect(0,0,64,64);g.fillStyle='#c8102e';g.fillRect(0,0,64,10);g.fillStyle='#1a1c22';g.fillRect(8,18,48,22);g.fillStyle='#9a958c';g.fillRect(0,48,64,16)},
  g=>{g.fillStyle='rgba(255,255,255,.95)';g.font='bold 8px sans-serif';g.textAlign='center';g.fillText('TICKETS',32,7);g.fillStyle='rgba(255,220,140,.6)';g.fillRect(10,20,44,18)});   // Kasse
 T(13,g=>{g.fillStyle='#2e3238';g.fillRect(0,0,64,64);for(let x=0;x<64;x+=6){g.fillStyle='#24272c';g.fillRect(x,0,2,64)}g.fillStyle='#e8e2d6';g.font='bold 9px monospace';g.textAlign='center';g.fillText('BACKSTAGE',32,32)});   // Container
 T(14,g=>{g.fillStyle='rgba(0,0,0,0)';g.fillStyle='#24262b';g.fillRect(0,0,64,64);g.fillStyle='#b9bec6';g.fillRect(0,2,64,4);g.fillRect(0,58,64,4);for(let x=3;x<64;x+=7)g.fillRect(x,6,2,52)});   // Absperrgitter
 T(15,g=>{g.fillStyle='#24452a';g.fillRect(0,0,64,64);for(let k=0;k<500;k++){g.fillStyle=RND()<.5?'#2f5a36':'#1a3520';g.fillRect(RND()*64|0,RND()*64|0,2,2)}});   // Hecke
 T(16,g=>{g.fillStyle='#3a2a24';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*8-8;x<64;x+=16){g.fillStyle=['#6e3a2c','#7a4434','#5f3226'][RND()*3|0];g.fillRect(x+1,y+1,14,6)}noise(g,250,.12,.04)});   // Backstein
 T(17,g=>{g.fillStyle='#24262c';g.fillRect(0,0,64,64);g.fillStyle='#14161a';g.fillRect(0,18,64,3);g.fillRect(0,54,64,3)});   // Fenster-Rahmen (Glas dazwischen)
 T(18,g=>{g.fillStyle='#55585e';g.fillRect(0,0,64,64);noise(g,250,.1,.05);g.fillStyle='#6b6f76';g.fillRect(0,0,64,5)});   // Brüstung
 T(19,g=>{g.fillStyle='#1c1d22';g.fillRect(0,0,64,64);noise(g,150,.12,.03);for(const x of[6,36])for(const y of[6,36]){g.fillStyle='#0d0e12';g.fillRect(x,y,22,22)}},
  g=>{for(const x of[6,36])for(const y of[6,36])if(RND()<.55){g.fillStyle=RND()<.7?'rgba(255,200,120,.75)':'rgba(140,180,255,.7)';g.fillRect(x+2,y+2,18,18)}});   // Häuser am Rand
 // Schriftzug über dem Haupteingang: auf 12 Felder verteilt
 {const W=12*64,big=cv(g=>{g.fillStyle='#0a0a10';g.fillRect(0,0,W,64)},W,64),em=cv(g=>{g.font='bold 30px sans-serif';g.textAlign='center';g.textBaseline='middle';g.shadowColor='#ff1e3c';g.shadowBlur=10;g.fillStyle='#fff';g.fillText('ULTIMATIVE KAMPF ARENA BONN',W/2,34);g.shadowBlur=0;g.fillStyle='#ff1e3c';g.fillRect(0,4,W,3);g.fillRect(0,57,W,3)},W,64);
  for(let k=0;k<12;k++){TEX[20+k]=[cv(g=>g.drawImage(big,-k*64,0)),cv(g=>g.drawImage(em,-k*64,0))]}}
 // Pylon-Buchstaben U K A
 ['U','K','A'].forEach((ch,k)=>T(32+k,g=>{g.fillStyle='#0a0a10';g.fillRect(0,0,64,64)},g=>{g.fillStyle='rgba(200,16,46,.9)';g.fillRect(4,4,56,56);g.fillStyle='#0a0a10';g.fillRect(8,8,48,48);txt(g,ch,32,34,40,'#fff','#ff1e3c')}));

 // ---------------- Böden ----------------
 T(40,g=>{g.fillStyle='#0c0c12';g.fillRect(0,0,64,64);g.fillStyle='#15151f';for(let k=0;k<64;k+=16){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}noise(g,120,.15,.03)},g=>{g.fillStyle='rgba(122,60,255,.18)';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64)});   // Hallenboden
 T(41,g=>{g.fillStyle='#55585d';g.fillRect(0,0,64,64);noise(g,500,.08,.05);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(0,0,64,1)});   // Beton
 T(42,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);for(let x=2;x<64;x+=8){g.fillStyle='#b0142c';g.fillRect(x,10,6,40);g.fillStyle='#8e1022';g.fillRect(x,10,6,8)}});   // rote Sitze
 T(43,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);for(let x=2;x<64;x+=8){g.fillStyle='#22306e';g.fillRect(x,10,6,40);g.fillStyle='#1a2556';g.fillRect(x,10,6,8)}});   // blaue Sitze
 T(44,g=>{g.fillStyle='#d8d8d4';g.fillRect(0,0,64,64);noise(g,500,.06,.03)},g=>{g.fillStyle='rgba(200,16,46,.18)';g.fillRect(28,0,8,64)});   // Ringboden
 T(45,g=>{g.fillStyle='#0f1f5c';g.fillRect(0,0,64,64);noise(g,200,.1,.03)});   // Ringrand
 T(46,g=>{g.fillStyle='#26272b';g.fillRect(0,0,64,64);noise(g,900,.15,.06)});   // Asphalt
 T(47,g=>{g.fillStyle='#6a6a6c';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=16)for(let x=(y/16&1)*8;x<64;x+=16){g.fillStyle=['#727274','#5f5f62','#6d6b66'][RND()*3|0];g.fillRect(x+1,y+1,14,14)}});   // Platten
 T(48,g=>{g.fillStyle='#4a4743';g.fillRect(0,0,64,64);for(let y=0;y<64;y+=8)for(let x=(y/8&1)*4;x<64;x+=8){g.fillStyle=['#57534e','#45423e','#504c47'][RND()*3|0];g.fillRect(x+1,y+1,6,6)}});   // Kopfsteinpflaster
 T(49,g=>{g.fillStyle='#06101e';g.fillRect(0,0,64,64);for(let k=0;k<30;k++){g.fillStyle='rgba(40,70,120,.5)';g.fillRect(RND()*64|0,RND()*64|0,8+RND()*10|0,1)}},
  g=>{for(let k=0;k<16;k++){g.fillStyle=RND()<.6?'rgba(255,190,90,.35)':'rgba(120,160,255,.3)';g.fillRect(RND()*64|0,RND()*64|0,5+RND()*8|0,1)}});   // Rhein
 T(50,g=>{g.fillStyle='#2d4a26';g.fillRect(0,0,64,64);for(let k=0;k<400;k++){g.fillStyle=RND()<.5?'#36592e':'#22391d';g.fillRect(RND()*64|0,RND()*64|0,1,2)}});   // Rasen
 T(51,g=>{g.fillStyle='#26272b';g.fillRect(0,0,64,64);noise(g,900,.15,.06);g.fillStyle='#d8d8d0';g.fillRect(0,0,64,2)});   // Parkplatz-Linie
 T(52,g=>{g.fillStyle='#101014';g.fillRect(0,0,64,64);noise(g,300,.2,.03)},g=>{g.fillStyle='rgba(160,60,255,.7)';g.fillRect(0,0,2,64);g.fillRect(62,0,2,64)});   // Tunnelboden
 T(53,g=>{g.fillStyle='#2b2d32';g.fillRect(0,0,64,64);g.fillStyle='#4a4e56';for(let k=0;k<64;k+=4){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}});   // Gitterrost
 T(54,g=>{g.fillStyle='#3e3c38';g.fillRect(0,0,64,64);noise(g,1200,.2,.1)});   // Dach
 // ---------------- Decken ----------------
 T(60,g=>{g.fillStyle='#3a3d44';g.fillRect(0,0,64,64);noise(g,200,.1,.04)},g=>{g.fillStyle='rgba(240,246,255,.9)';g.fillRect(8,28,48,6)});   // Umlauf-Decke
 T(61,g=>{g.fillStyle='#15161b';g.fillRect(0,0,64,64);g.strokeStyle='#4a4e57';g.lineWidth=2;g.strokeRect(1,1,62,62);g.beginPath();g.moveTo(0,0);g.lineTo(64,64);g.moveTo(64,0);g.lineTo(0,64);g.stroke()},g=>{g.fillStyle='rgba(255,250,230,.9)';g.beginPath();g.arc(32,32,5,0,7);g.fill()});   // Dachträger mit Strahlern
 T(62,g=>{g.fillStyle='#07070c';g.fillRect(0,0,64,64)},g=>{g.fillStyle='rgba(160,60,255,.8)';g.fillRect(0,30,64,3);g.fillStyle='rgba(0,255,170,.6)';g.fillRect(30,0,3,64)});   // Tunneldecke
 T(63,g=>{g.fillStyle='#2e3036';g.fillRect(0,0,64,64);noise(g,200,.1,.04)},g=>{g.fillStyle='rgba(255,40,70,.6)';g.fillRect(0,30,64,2)});   // Gang-Decke

 // ---------------- Himmel: Nacht über Bonn (Siebengebirge mit Drachenfels, Post Tower) ----------------
 SKYS[5]=(()=>{const c=document.createElement('canvas');c.width=SKYW;c.height=VH;const g=c.getContext('2d'),w=c.width,h=VH;
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#02030a');q.addColorStop(.5,'#0b1030');q.addColorStop(.82,'#231a46');q.addColorStop(1,'#3a1f3a');g.fillStyle=q;g.fillRect(0,0,w,h);
  for(let k=0;k<260;k++){g.fillStyle='rgba(255,255,255,'+(.3+RND()*.6)+')';g.fillRect(RND()*w|0,RND()*h*.7|0,1,1)}
  g.fillStyle='rgba(255,245,220,.9)';g.beginPath();g.arc(w*.7,h*.22,9,0,7);g.fill();g.fillStyle='#0b1030';g.beginPath();g.arc(w*.7+4,h*.22-2,8,0,7);g.fill();   // Mondsichel
  // Siebengebirge
  g.fillStyle='#0a0b18';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4){const t=x/w*6.283;g.lineTo(x,h-14-Math.max(0,Math.sin(t*3)*10+Math.sin(t*7+1)*4+Math.sin(t*2)*6))}g.lineTo(w,h);g.fill();
  const dx=w*.18;g.beginPath();g.moveTo(dx-40,h);g.quadraticCurveTo(dx,h-44,dx+40,h);g.fill();g.fillRect(dx-4,h-46,8,8);g.fillRect(dx-7,h-42,3,6);   // Drachenfels mit Burgruine
  // Stadtsilhouette mit Post Tower
  for(let k=0;k<60;k++){const x=RND()*w,bw=6+RND()*14,bh=6+RND()*16;g.fillStyle='#07080f';g.fillRect(x,h-bh,bw,bh);g.fillStyle='rgba(255,200,120,.7)';for(let j=0;j<4;j++)if(RND()<.5)g.fillRect(x+1+RND()*(bw-2),h-bh+2+RND()*(bh-3),1,1)}
  const px=w*.45;g.fillStyle='#0c1426';g.fillRect(px-8,h-78,16,78);g.fillStyle='rgba(150,190,255,.55)';for(let y=h-76;y<h;y+=3)g.fillRect(px-7,y,14,1);g.fillStyle='rgba(255,40,40,.9)';g.fillRect(px-1,h-82,2,3);   // Post Tower
  return c})();

 // ---------------- 3D-Modelle ----------------
 const EM=(r,gg,b)=>{const a=[r,gg,b];a.e=1;return a};const M=MODELS;
 M.ukaring=()=>{const m=MB(),k=3.8;for(const[u,v,c]of[[-k,-k,[200,20,40]],[k,-k,[230,230,235]],[-k,k,[230,230,235]],[k,k,[20,60,200]]]){m.cy(u,v,0,.07,1.0,6,[180,184,190]);m.bx(u-.11,u+.11,v-.11,v+.11,.25,.85,c)}
  for(const z of[.35,.6,.85]){const c=z==.6?[200,20,40]:[235,235,240];m.bx(-k,k,-k-.02,-k+.02,z-.02,z+.02,c);m.bx(-k,k,k-.02,k+.02,z-.02,z+.02,c);m.bx(-k-.02,-k+.02,-k,k,z-.02,z+.02,c);m.bx(k-.02,k+.02,-k,k,z-.02,z+.02,c)}return m.F};
 M.pyrobase=()=>{const m=MB();m.bx(-.2,.2,-.2,.2,0,.14,[34,34,38],{top:[50,50,56]});m.cy(0,0,.14,.07,.04,8,[80,30,20]);m.bx(-.21,.21,-.21,.21,.05,.08,EM(255,60,20));return m.F};
 M.flame=(h,t)=>{const m=MB();if(h<.6){for(let k=0;k<7;k++){const a=t*7+k*2.4,r=.05+((k*37+t*90|0)%10)*.012,z=.16+((k*53+t*130|0)%10)*h*.08;m.bx(Math.cos(a)*r-.015,Math.cos(a)*r+.015,Math.sin(a)*r-.015,Math.sin(a)*r+.015,z,z+.03,EM(255,230,120))}return m.F}
  // Feuer aus gekreuzten, flackernden Zungen (drei senkrechte Ebenen), außen rot, innen gelb
  const C=[[255,40,10],[255,90,10],[255,150,20],[255,210,70],[255,245,190]];
  for(let pl=0;pl<3;pl++){const a=pl*1.047+t*.7,ca=Math.cos(a),sa=Math.sin(a);
   for(let k=0;k<5;k++){const w=.26-k*.045,o=Math.sin(t*13+k*3+pl*2)*.06,hh=h*(1-k*.16)*(.8+.25*Math.sin(t*17+k+pl*4)),bx=o-w,ex=o+w,tx=o+Math.sin(t*9+k*5)*.12;
    const P=(u,z)=>[u*ca,u*sa,z];m.q([P(bx,.12),P(ex,.12),P(tx,.12+hh)],EM(...C[k]));m.q([P(ex,.12),P(bx,.12),P(tx,.12+hh)],EM(...C[k]))}}
  return m.F};
 M.vip=()=>{const m=MB(),gd=[200,160,50],bk=[22,22,26];for(let k=0;k<4;k++){const u=-.72+k*.48;m.bx(u-.18,u+.18,-.18,.18,.38,.44,bk);m.bx(u-.18,u+.18,.15,.2,.44,.9,bk);m.decV(.149,-1,u-.15,u+.15,.6,.85,gd);for(const a of[-.16,.14])for(const b of[-.16,.15])m.bx(u+a,u+a+.03,b,b+.03,0,.38,gd)}return m.F};
 M.ukadesk=()=>{const m=MB();m.bx(-1.2,1.2,-.3,.3,0,.75,[18,18,22],{top:[40,40,46]});m.decV(-.301,-1,-1.15,1.15,.3,.55,EM(200,16,46));m.decV(-.302,-1,-.4,.4,.35,.5,EM(255,255,255));for(const u of[-.7,0,.7]){m.bx(u-.25,u+.25,.12,.17,.75,1.05,[14,14,16]);m.decV(.119,-1,u-.23,u+.23,.77,1.03,EM(70,140,255))}return m.F};
 M.truss=()=>{const m=MB(),s=[170,174,182];for(const u of[-.22,.22])for(const v of[-.22,.22])m.bx(u-.03,u+.03,v-.03,v+.03,0,2.4,s);for(let z=.3;z<2.4;z+=.5){m.bx(-.22,.22,-.235,-.205,z,z+.03,s);m.bx(-.22,.22,.205,.235,z,z+.03,s)}
  m.bx(-.3,.3,-.25,.25,1.6,2.3,[20,20,22]);for(const z of[1.78,2.1])m.cy(0,-.251,z,.14,.01,10,[50,50,56],'v');m.decV(-.253,-1,-.05,.05,2.22,2.26,EM(255,40,60));return m.F};
 M.belt=()=>{const m=MB();m.bx(-.35,.35,-.3,.3,0,.8,[30,30,36],{top:[60,60,70]});for(const u of[-.33,.33])for(const v of[-.28,.28])m.bx(u-.02,u+.02,v-.02,v+.02,.8,1.4,[200,204,210]);m.bx(-.35,.35,-.3,.3,1.4,1.43,[200,204,210]);
  m.bx(-.25,.25,-.04,.04,.9,1.08,[120,20,30]);m.bx(-.1,.1,-.05,.05,.92,1.12,EM(255,200,60));m.decV(-.301,-1,-.3,.3,.55,.7,EM(255,200,60));return m.F};
 const NEWM={280:'ukaring',282:'pyrobase',285:'vip',286:'ukadesk',287:'truss',290:'belt'};
 const HIT={280:{r:.001},282:{r:.15},285:{hl:.95,hw:.2},286:{hl:1.2,hw:.3},287:{r:.3},290:{r:.35},283:{r:.001},284:{r:.001},281:{r:.001}};
 const blank=cv(null,4,4);
 for(const k in HIT){const t=+k;if(NEWM[t])MODFOR[t]=()=>M[NEWM[t]]();D3[t]=Object.assign({k:'m'},HIT[t]);ST[t]={dec:1,s:1,a:1,c:blank,z:0,m3:1}}

 // ---------------- Karte ----------------
 MAPS[MI]={nm:'Ultimative Kampf Arena Bonn',n:64,ml:1,bt:1,es:[],ps:[],jp:[],o:{sky:5,fog:.03},lights:[],b(){
  sd=7;const L=mlInit(NL);for(const id in TEX)mlTex(+id,TEX[id][0],TEX[id][1]);
  Object.assign(L,{TOPDEF:41,CEILDEF:60,ROOFT:54,EDGE:18,WALLTOP:18,amb:.36});
  const MP=MAPS[MI],ES=MP.es,PS=MP.ps;ES.length=0;PS.length=0;
  const W=mlWall,P=mlPart,S=mlSlab,H=mlHole,F=mlFloor,C=mlCeil,CL=mlClear;
  const dc=(t,x,y,z,r)=>DECO.push({x,y,z:z||0,t,r:r||0});const li=(x,y,z,r,s)=>mlLight(x,y,z,r,s);
  const D=(x,y)=>Math.max(21-x,x-42,21-y,y-42);   // Ring-Abstand vom Hallenboden (x,y 22..41 = Boden)
  const side=(x,y)=>{const d=D(x,y);return y==21-d?'n':y==42+d?'s':x==21-d?'w':'e'};   // n/s zuerst, damit Ecken zu n/s gehören
  const corner=(x,y)=>{const d=D(x,y);return(x==21-d||x==42+d)&&(y==21-d||y==42+d)};
  const each=(d0,d1,f)=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){const d=D(x,y);if(d>=d0&&d<=d1)f(x,y,d)}};
  // Mundlöcher unten (Umlauf <-> Hallenboden), Einlauf Nord, Haupteingang Süd
  const walkout=(x,y)=>y<22&&(x==31||x==32),mainS=(x,y)=>y>41&&x>=30&&x<=33;
  const vomLow=(x,y)=>{if(walkout(x,y)||mainS(x,y))return true;if(corner(x,y))return false;const s=side(x,y);return(s=='n'||s=='s')?[25,26,37,38].includes(x):[25,26,31,32,37,38].includes(y)};
  const vomUp=(x,y)=>{if(corner(x,y))return false;const s=side(x,y);return(s=='n'||s=='s')?[26,27,36,37].includes(x):[26,27,36,37].includes(y)};
  const gate=(x,y)=>{if(walkout(x,y)||mainS(x,y))return true;const s=side(x,y);if(corner(x,y))return false;
   return s=='s'?[19,20,43,44].includes(x):s=='n'?[20,21].includes(x):[31,32].includes(y)};

  // --- Grund und Rand ---
  F(0,0,0,64,64,46);
  for(let l=0;l<NL;l++){W(l,0,0,64,1,19);W(l,0,63,64,1,19);W(l,0,0,1,64,19)}
  W(0,63,1,1,62,11);for(let l=1;l<NL;l++)mlBarrier(l,63,1,1,62);   // drüben: Beuel
  F(0,1,54,56,9,47);F(0,54,1,4,62,48);F(0,58,1,5,62,49);
  for(let y=10;y<54;y+=2)F(0,1,y,9,1,51);F(0,4,10,2,44,46);F(0,1,1,9,9,46);
  for(let l=0;l<NL;l++)mlBarrier(l,58,1,5,62);P(0,57,1,1,62,14,.45,1,0,18);   // Geländer und Rhein (unbetretbar)

  // --- Stadion ---
  each(0,11,(x,y,d)=>F(0,x,y,1,1,41));F(0,22,22,20,20,40);
  each(0,3,(x,y,d)=>{if(!vomLow(x,y))P(0,x,y,1,1,7,.2*(d+1),1,0,42)});                               // untere Tribüne
  each(4,4,(x,y,d)=>{if(!vomLow(x,y))W(0,x,y,1,1,8)});                                                 // LED-Bande / Innenwand Umlauf
  each(4,9,(x,y,d)=>S(1,x,y,1,1,41,60));                                                               // Decke Umlauf = Boden oben
  each(5,7,(x,y,d)=>{if(!vomUp(x,y))P(1,x,y,1,1,7,.25*(d-4),1,0,43)});                                 // obere Tribüne
  each(8,9,(x,y,d)=>S(2,x,y,1,1,53,63));                                                               // oberer Gang + Dachumgang
  // Außenwand zweilagig: innen Kioske/WC/Fanshop/Plakate, außen Fassade
  const IN=[2,4,2,3,5,2,6,2,3,4,2,5];let pi=0;
  each(10,10,(x,y,d)=>{const k=IN[((x+y)/3|0)%IN.length];if(!gate(x,y))W(0,x,y,1,1,k);W(1,x,y,1,1,2);P(2,x,y,1,1,18,.45,1,0,18)});
  each(11,11,(x,y,d)=>{if(!gate(x,y))W(0,x,y,1,1,1);W(1,x,y,1,1,1);W(2,x,y,1,1,1)});
  // Fenster im oberen Gang (Glas), nicht über dem Schriftzug
  each(10,11,(x,y,d)=>{if(corner(x,y)||(x+y)%4)return;if(side(x,y)=='s'&&x>=25&&x<=38)return;P(1,x,y,1,1,17,.35,.85,1,18)});
  for(let k=0;k<12;k++)W(1,26+k,53,1,1,20+k);                                                          // ULTIMATIVE KAMPF ARENA BONN
  for(const[x,y]of[[30,10],[30,11],[33,10],[33,11]])W(0,x,y,1,1,10);                                   // Einlauf-Portal
  for(let y=10;y<22;y++)for(const x of[31,32]){F(0,x,y,1,1,52);if(y<18)C(0,x,y,1,1,62)}
  each(5,11,(x,y,d)=>S(3,x,y,1,1,54,61));                                                              // Dachring
  // Ring
  P(0,27,27,10,10,9,.2,1,0,45);P(0,28,28,8,8,9,.4,1,0,44);dc(280,32,32,.4,0);
  // Treppen Umlauf -> oberer Gang (je Ecke)
  const stairs=(x,y,dx,dy)=>{const sx=dy?1:0,sy=dx?1:0;mlRamp(0,x,y,dx,dy,4,0,.8,18,41,2,sx,sy);for(let k=-1;k<4;k++)for(let q=0;q<2;q++){const i=x+dx*k+sx*q,j=y+dy*k+sy*q;H(1,i,j,1,1);CL(1,i,j,1,1)}};
  stairs(18,12,-1,0);stairs(50,18,0,-1);stairs(45,50,1,0);stairs(12,45,0,1);

  // --- Innenausstattung ---
  for(const[x,y]of[[28.6,24.2],[35.4,24.2],[28.6,25.4],[35.4,25.4],[28.6,38.6],[35.4,38.6],[28.6,39.8],[35.4,39.8]])dc(285,x,y,0,y<32?3.14159:0);
  dc(286,32,37.9,0,0);
  for(const[x,y]of[[23.4,26.6],[40.6,26.6],[23.4,37.4],[40.6,37.4]])dc(287,x,y,0,x<32?1.5708:-1.5708);
  const PY=[[22.7,22.7],[41.3,22.7],[22.7,41.3],[41.3,41.3],[26.5,26.5],[37.5,26.5],[26.5,37.5],[37.5,37.5]];for(const[x,y]of PY)dc(282,x,y,0,0);
  for(const[x,y]of[[23,29],[40,35],[29,23],[34,40]])mlPad(0,x,y,2);
  // Umlauf: Buden, Bars, Automaten, Mülleimer, der Gürtel
  for(const[x,y,r]of[[24,13.3,3.14159],[40,13.3,3.14159],[13.3,28,1.5708],[50.7,36,-1.5708],[24,50.7,0],[40,50.7,0],[13.3,40,1.5708],[50.7,26,-1.5708]])dc(237,x,y,0,r);
  for(const[x,y,r]of[[35,13.4,3.14159],[13.4,20,1.5708],[50.6,44,-1.5708],[16,50.6,0]])dc(129,x,y,0,r);
  for(const[x,y]of[[27.5,13.2],[13.2,35],[50.8,30],[37,50.8],[14,22],[49,42]])dc(112,x,y,0,0);
  for(const[x,y]of[[22,15.5],[42,15.5],[15.5,24],[48.5,40],[22,48.5],[42,48.5]])dc(46,x,y,0,0);
  dc(290,28.3,49.3,0,0);dc(290,35.7,49.3,0,0);
  // Dachumgang: Flutlichtmasten und Suchscheinwerfer
  for(const[x,y]of[[12.5,12.5],[51.5,12.5],[12.5,51.5],[51.5,51.5]])dc(209,x,y,2,0);
  for(const[x,y,r]of[[35,12.6,1.5708],[29,51.4,-1.5708],[12.6,35,0],[51.4,29,3.14159]])dc(267,x,y,2,r);

  // --- Außen: Vorplatz Süd ---
  W(0,22,56,3,2,12);W(0,39,56,3,2,12);
  for(const x of[26,28,35,37])P(0,x,55,1,3,14,.45,1,0,18);
  for(const[x,y,r]of[[9,57.5,0],[13,57.5,0],[46.5,58,0],[50.5,58,0]])dc(237,x,y,0,r);
  for(const[x,y]of[[11,60],[15,60],[48,60.5],[52,60.5],[7,60]])dc(55,x,y,0,0);
  W(0,17,58,1,1,34);W(1,17,58,1,1,33);W(2,17,58,1,1,32);
  for(const x of[12,22.5,41.5,51])dc(215,x,54.6,0,0);
  for(let x=3;x<56;x+=6)dc(40,x,61.6,0,0);
  for(const x of[6,19,29,35,45,56])dc(118,x,55,0,0);
  // Parkplatz West
  for(let y=11;y<53;y+=1.4){if(y>29&&y<34.5)continue;if(RND()<.78)dc(41+(RND()*5|0),2.5,y,0,0);if(RND()<.78)dc(41+(RND()*5|0),7.4,y,0,3.14159)}
  for(const y of[14,24,40,50])dc(118,5,y,0,0);dc(135,5,52.6,0,1.5708);
  // Backstage Nord
  dc(236,13,4,0,0);dc(236,13,7,0,0);dc(236,45,4.5,0,0);dc(56,40,2.5,0,0);dc(56,40,6.8,0,0);dc(45,50,7,0,1.5708);dc(206,27,6,0,0);dc(125,24,2,0,0);dc(125,36,2,0,0);
  W(0,2,2,3,2,13);W(0,51,2,2,1,13);for(const x of[8,22,42,54])dc(118,x,8.5,0,0);
  for(const x of[28,35])dc(47,x,9,0,1.5708);
  // Rheinpromenade Ost
  for(let y=4;y<62;y+=6){dc(122,56.4,y,0,-1.5708);dc(118,55,y+3,0,0)}for(let y=7;y<60;y+=9)dc(40,54.6,y,0,0);

  // --- Licht ---
  li(32,32,2.6,9,1.0);for(const[x,y]of[[28,28],[36,28],[28,36],[36,36]])li(x,y,1.4,4,.5);
  for(const[x,y]of[[24,24],[40,24],[24,40],[40,40],[32,23.5],[32,40.5],[23.5,32],[40.5,32]])li(x,y,1.5,5,.45);
  for(let k=13;k<=50;k+=6){li(k,16.5,2.8,6,.45);li(k,47.5,2.8,6,.45);li(16.5,k,2.8,6,.45);li(47.5,k,2.8,6,.45)}
  each(7,7,(x,y)=>{if((x+y)%5==0)li(x+.5,y+.5,.9,4,.5)});
  each(9,9,(x,y)=>{if((x+y)%6==0)li(x+.5,y+.5,1.9,3.5,.4)});
  for(let k=6;k<60;k+=7){li(k,58,.9,5,.45);li(55.5,k,.9,5,.45);li(k,5,.9,5,.4)}for(let y=12;y<54;y+=8)li(5,y,.9,5,.4);
  li(31.5,14,.8,3,.6);li(31.5,8,.8,4,.5);li(31.5,51,.8,4,.5);

  // --- Spawnpunkte ---
  PS.push([32,40.6,0],[30,30,.4],[24.5,32,0],[39.5,32,0],[32,23.6,0],[32,46.5,1],[17.5,29,1],[46.5,34,1],[29,17.5,1],[32,12.5,2],[51.5,36,2],[32,51,0],[14,33,0],[49.5,28,0]);
  ES.push([5,56.5,0],[32,60,0],[52,59,0],[5,20,0],[5,44,0],[10,4,0],[31.5,4,0],[50,4,0],[55,20,0],[55.6,46,0],[15,15,0],[48.5,48.5,0],[13,30,1],[50.5,33,1],[12.5,40,2],[51,22,2],[24,59.2,0],[44,59.5,0]);
 }};
 const sel=document.getElementById('mp');if(sel)for(const o of sel.options)if(+o.value===MI){o.textContent='Ultimative Kampf Arena Bonn';o.removeAttribute('data-en')}

 // ================= Bewegte Dinge: LED-Würfel, Pyro-Show, Partyschiff =================
 const DYN=[];
 function place(k,t,F,x,y,z,yaw){let d=k.d;if(!d){d=k.d={x,y,z,t,r:yaw,moving:1};d.o={d,k:'m',F:[],hl:.5,hw:.5,ca:1,sa:0,z0:z};DYN.push(k)}
  const co=Math.cos(yaw),si=Math.sin(yaw);let hz=0;
  d.o.M=F.map(f=>{const v=f.v.map(w=>[x+w[0]*co-w[1]*si,y+w[0]*si+w[1]*co,z+w[2]]);const a=v[0],b=v[1],q=v[2],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],wx=q[0]-a[0],wy=q[1]-a[1],wz=q[2]-a[2];
   let n=[uy*wz-uz*wy,uz*wx-ux*wz,ux*wy-uy*wx];const l=Math.hypot(...n)||1;n=n.map(c=>c/l);let cx=0,cy=0,cz=0;for(const w of v){cx+=w[0];cy+=w[1];cz+=w[2];if(w[2]>hz)hz=w[2]}return{v,c:f.c,e:f.e,n,cx:cx/v.length,cy:cy/v.length,cz:cz/v.length}});
  d.x=x;d.y=y;d.z=z;d.r=yaw;d.o.x=x;d.o.y=y;d.o.h=hz;if(DECO.indexOf(d)<0)DECO.push(d)}
 const hide=k=>{if(k.d){const i=DECO.indexOf(k.d);if(i>=0)DECO.splice(i,1)}};
 // LED-Würfel: Pixelschrift auf allen vier Seiten, Farbe wechselt
 const GL={U:['101','101','101','101','111'],K:['101','101','110','101','101'],A:['010','101','111','101','101'],B:['110','101','110','101','110'],O:['111','101','101','101','111'],N:['111','101','101','101','101'],
  '!':['010','010','010','000','010'],S:['111','100','111','001','111'],L:['100','100','100','100','111'],I:['111','010','010','010','111'],M:['101','111','101','101','101'],E:['111','100','110','100','111'],R:['110','101','110','101','101'],O2:['111','101','101','101','111']};
 const MSG=['UKA','BONN','KO!','SLIME'];
 function cubeF(msg,col){const m=MB(),H2=1.1,px=.12,dark=[8,8,14],fr=[30,30,36];m.bx(-H2,H2,-H2,H2,0,.06,fr);m.bx(-H2,H2,-H2,H2,1.04,1.1,fr);
  for(const[u,v]of[[-H2,-H2],[H2,-H2],[-H2,H2],[H2,H2]])m.bx(u-.03,u+.03,v-.03,v+.03,1.1,2.4,[60,60,66]);
  const cols=msg.length*4-1,x0=-cols*px/2,rows=[];for(let r=0;r<5;r++){let s='';for(let k=0;k<msg.length;k++){s+=GL[msg[k]][r];if(k<msg.length-1)s+='0'}rows.push(s)}
  const zt=.06,zb=1.04,ztx=.55+2.5*px,lit=EM(...col),bg=EM(...dark);
  // jede Seite: Ränder oben/unten als eine Fläche, Schriftzeilen als zusammengefasste Streifen
  const face=(put)=>{put(-H2,H2,ztx,zb,bg);put(-H2,H2,zt,ztx-5*px,bg);
   for(let r=0;r<5;r++){const z1=ztx-r*px,z0=z1-px;put(-H2,x0,z0,z1,bg);put(x0+cols*px,H2,z0,z1,bg);let k=0;while(k<cols){const on=rows[r][k]=='1';let e=k;while(e<cols&&(rows[r][e]=='1')==on)e++;put(x0+k*px,x0+e*px,z0,z1,on?lit:bg);k=e}}};
  face((a,b,z0,z1,c)=>m.decV(H2+.001,1,a,b,z0,z1,c));       // Süden (Blick nach Norden: rechts = +x)
  face((a,b,z0,z1,c)=>m.decV(-H2-.001,-1,-b,-a,z0,z1,c));   // Norden (rechts = -x)
  face((a,b,z0,z1,c)=>m.decU(H2+.001,1,-b,-a,z0,z1,c));     // Osten (rechts = -y)
  face((a,b,z0,z1,c)=>m.decU(-H2-.001,-1,a,b,z0,z1,c));     // Westen (rechts = +y)
  return m.F}
 const CUBE={},PYRO=[[22.7,22.7],[41.3,22.7],[22.7,41.3],[41.3,41.3],[26.5,26.5],[37.5,26.5],[26.5,37.5],[37.5,37.5]].map(p=>({x:p[0],y:p[1]})),SHIP={};let cubeK='',shipF=null,pyroT=0,lastPh=-1,horned=0;
 function shipModel(){const m=MB(),wh=[228,230,236],bl=[20,40,110];m.bx(-3.2,2.6,-.8,.8,-.1,.5,wh,{top:[150,120,90]});m.fr([2.6,3.3,-.45,.45],[2.6,3.9,-.8,.8],-.1,.5,wh);m.bx(-3.21,2.61,-.81,.81,.12,.2,bl);
  m.bx(-2.6,1.8,-.66,.66,.5,1.0,wh,{top:[200,200,206]});for(const v of[-.661,.661])for(let u=-2.4;u<1.7;u+=.4)m.decV(v,v<0?-1:1,u,u+.28,.62,.88,EM(255,210,130));
  m.bx(-2.1,.9,-.58,.58,1.0,1.38,wh,{top:[190,190,196]});for(const v of[-.581,.581])for(let u=-1.9;u<.8;u+=.45)m.decV(v,v<0?-1:1,u,u+.3,1.08,1.3,EM(255,80,200));
  m.bx(.5,1.2,-.48,.48,1.38,1.7,wh);m.decU(1.201,1,-.4,.4,1.45,1.62,EM(160,210,255));
  for(let u=-3;u<2.6;u+=.5)for(const v of[-.78,.78])m.bx(u,u+.06,v-.03,v+.03,.52,.58,EM(...[[255,60,60],[255,220,60],[60,255,120],[80,160,255]][Math.abs(Math.round(u*2))%4]));
  m.cy(-1.2,0,1.38,.12,.5,8,[200,20,40]);return m.F}
 function tick(){
  if(!ML||cur!==MI){if(DYN.length){for(const k of DYN)hide(k);DYN.length=0;for(const k of[CUBE,SHIP,...PYRO])k.d=null}return}
  const now=Date.now();
  // LED-Würfel
  const mi=(now/3500|0)%MSG.length,h=(now/1000)%6,ci=[[255,30,60],[255,210,40],[0,220,255],[150,70,255],[60,255,140],[255,255,255]][h|0],key=mi+':'+(h|0);
  if(key!==cubeK){cubeK=key;CUBE.F=cubeF(MSG[mi],ci)}place(CUBE,281,CUBE.F,32,32,2.3,0);
  // Pyro: 45 s Takt, ab 40 s Warnung (Funken), 42..45 s Feuersäulen
  const s=(now/1000)%45,ph=s<40?0:s<42?1:2;
  for(const p of PYRO){if(ph==0){hide(p);continue}const t=now/1000+p.x,fl=ph==1?.3:2.1+.35*Math.sin(t*9)+.2*Math.random();place(p,283,M.flame(fl,t),p.x,p.y,0,0)}
  if(ph!==lastPh){if(ph==1&&typeof tone=='function')tone(880,880,.18,'square',.04);if(ph==2&&typeof tone=='function'){tone(120,40,.9,'sawtooth',.16);tone(90,30,1.1,'triangle',.12)}lastPh=ph}
  if(ph==2&&mode==1){pyroT-=typeof dt=='number'?dt:.016;if(pyroT<=0){pyroT=.25;const hit=o=>PYRO.some(p=>Math.hypot(o.x-p.x,o.y-p.y)<.6&&(o.z||0)<2);
   for(const pl of players)if(pl.on&&pl.al&&hit(pl)){hurtP(pl,10);if(pl===me&&typeof hurtSnd=='function')hurtSnd()}for(const e of E)if(!e.dead&&hit(e))hurtE(e,40,-1,{x:e.x,y:e.y})}}
  // Partyschiff auf dem Rhein: fährt in 70 s von Süd nach Nord, dann 40 s Pause
  const ss=((now/1000)+20)%110;if(ss<70){if(!shipF)shipF=shipModel();const y=74-ss/70*84;place(SHIP,284,shipF,60.3,y,0,-1.5708);
   if(Math.abs(y-me.y)<6&&!horned){horned=1;if(typeof tone=='function'){const dd=Math.hypot(60.3-me.x,y-me.y),v=.1/(1+dd*.05);tone(196,194,1.4,'sawtooth',v);tone(147,146,1.4,'sawtooth',v*.8)}}}else{hide(SHIP);horned=0}
 }
 const R0=window.render;window.render=function(){try{tick()}catch(e){if(typeof ERRS!='undefined'&&ERRS.length<20)ERRS.push('Bonn: '+e.message)}return R0.apply(this,arguments)};
 window.BONN={PYRO};
})();
