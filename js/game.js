// TAUBENGAME - Engine (Raycaster, Waffen, Netzwerk, Rendering). Story-Modus: siehe story.js
const BG=new Audio();BG.loop=true;BG.volume=.15;
addEventListener('pointerdown',()=>{if(BG.paused&&BG.src&&!BG.error)BG.play().catch(()=>{})});
addEventListener('keydown',()=>{if(BG.paused&&BG.src&&!BG.error)BG.play().catch(()=>{})});
const $=i=>document.getElementById(i),cv=$('cv'),VW=480,VH=270;
// Einstellungen (js/settings.js): Blickfeld, Grafikstufe, FPS-Grenze, Tastenbelegung
const SET0=(()=>{try{return JSON.parse(localStorage.hfSet||'{}')||{}}catch(e){return{}}})();
let GQ=SET0.gq!=null?+SET0.gq:2,HS=GQ==0?1:2,FOVK=.77,PV=VH,FPSL=+SET0.fps||0,SFPS=SET0.sf?1:0;   // GQ: 0 niedrig, 1 mittel, 2 hoch
const KB0={fw:'KeyW',bk:'KeyS',lf:'KeyA',rt:'KeyD',run:'ShiftLeft',jump:'Space',ult:'KeyQ',map:'KeyM',mute:'KeyN',pause:'KeyP',sbx:'KeyB'};
const KB=Object.assign({},KB0,SET0.kb||{});
cv.width=VW*HS;cv.height=VH*HS;
const WCAP=()=>GQ==2?500:GQ==1?280:110;
// Zwei Zeichenflaechen: XW = 3D-Welt (480x270, pixelig), XH = Anzeige (doppelte Aufloesung, HUD und Texte scharf)
const XH=cv.getContext('2d'),wcv=document.createElement('canvas');wcv.width=VW;wcv.height=VH;const XW=wcv.getContext('2d');XW.imageSmoothingEnabled=false;
let x=XW;
for(const c of[XH,XW]){const f=c.fillText.bind(c);c.fillText=(s,a,b)=>f(LANG=='en'?trs(''+s):s,a,b)}
let SENS=1,pmOpen=0;   // Empfindlichkeit, Spielmenue offen
const toWorld=()=>{x=XW},toHud=()=>{XH.setTransform(HS,0,0,HS,0,0);XH.globalAlpha=1;XH.globalCompositeOperation='source-over';XH.imageSmoothingEnabled=false;XH.drawImage(wcv,0,0);x=XH};
// Negative Radien (z.B. Schatten von Spielern hoch in der Luft) werfen im Browser einen Fehler -> immer abfangen
{const P=CanvasRenderingContext2D.prototype,ar=P.arc,el=P.ellipse;P.arc=function(a,b,r,...q){return ar.call(this,a,b,r>0?r:0,...q)};P.ellipse=function(a,b,rx,ry,...q){return el.call(this,a,b,rx>0?rx:0,ry>0?ry:0,...q)}}
// ---------- Karte ----------
let N=24,G=new Uint8Array(N*N);   // N = Kartengroesse (pro Karte, Standard 24)
// B = unsichtbare Hindernisse (Autos, Baeume), FG = Bodenart pro Feld (nur Aussenkarten), DECO = Deko-Sprites
let B=new Uint8Array(N*N),FG=new Uint8Array(N*N);const DBLK={40:1,41:1,42:1,43:1,44:1,45:1,47:1,51:1};
let JP=[],DECO=[],OUT=null,FOG=.13,story=0,SS=null,storyLobby=0,myCh=0,EID=0;
const DC=(t,a,b,r)=>DECO.push({x:a,y:b,t,r:r||0}),FL=(a,b,w,h,t)=>{for(let j=b;j<b+h;j++)for(let i=a;i<a+w;i++)FG[j*N+i]=t};
const R=(a,b,w,h,t)=>{for(let j=b;j<b+h;j++)for(let i=a;i<a+w;i++)G[j*N+i]=t};
const MAPS=[
 {nm:'Arena',es:[[12,2],[2,12.5],[21.5,12.5],[12,21.5]],
  th:{f:[[70,58,46],[90,74,58],[40,32,26]],c:[[40,40,56],[48,48,66],[24,24,34]]},
  b:()=>{R(10,10,4,4,4);R(4,4,2,2,2);R(18,4,2,2,2);R(4,18,2,2,2);R(18,18,2,2,2);
   R(8,3,1,5,1);R(15,3,1,5,1);R(8,16,1,5,1);R(15,16,1,5,1);R(3,11,4,1,2);R(17,11,4,1,2)}},
 {nm:'Ringlabyrinth',es:[[12,2],[2,12.5],[21.5,12.5],[12,21.5]],
  th:{f:[[50,60,70],[66,78,90],[30,36,44]],c:[[30,34,44],[36,40,52],[18,20,28]]},
  b:()=>{R(4,4,16,1,2);R(4,19,16,1,2);R(4,4,1,16,2);R(19,4,1,16,2);
   R(11,4,2,1,0);R(11,19,2,1,0);R(4,11,1,2,0);R(19,11,1,2,0);
   R(8,8,8,1,3);R(8,15,8,1,3);R(8,8,1,8,3);R(15,8,1,8,3);
   R(8,8,2,1,0);R(14,15,2,1,0);R(8,14,1,2,0);R(15,8,1,2,0)}},
 {nm:'Pfeilerhalle',es:[[12,2],[2,12.5],[21.5,12.5],[12,21.5]],
  th:{f:[[80,30,20],[100,40,24],[40,14,10]],c:[[40,12,10],[50,16,12],[24,8,6]]},
  b:()=>{for(let a=4;a<=18;a+=7)for(let b=4;b<=18;b+=7)R(a,b,2,2,4)}},
 {nm:'Bunker',es:[[8.5,2.5],[15.5,2.5],[8.5,21.5],[15.5,21.5]],
  th:{f:[[60,70,56],[74,86,68],[34,42,32]],c:[[44,50,44],[54,60,54],[26,30,26]]},
  b:()=>{R(11,1,2,9,2);R(11,14,2,9,2);R(1,11,9,2,2);R(14,11,9,2,2);
   R(5,5,2,2,1);R(16,5,2,2,1);R(5,16,2,2,1);R(16,16,2,2,1)}},
 {nm:'Kathedrale',es:[[12,2],[2,12.5],[21.5,12.5],[12,21.5]],
  th:{f:[[90,84,70],[110,102,84],[50,46,38]],c:[[34,30,46],[44,38,58],[20,18,28]]},
  b:()=>{for(let y=4;y<=19;y+=3){R(7,y,1,1,3);R(16,y,1,1,3)}R(1,8,5,1,2);R(1,15,5,1,2);R(18,8,5,1,2);R(18,15,5,1,2)}},
 {nm:'Schlangenweg',es:[[12,2.5],[12,8.5],[12,13.5],[12,20.5]],
  th:{f:[[50,50,40],[64,64,52],[30,30,24]],c:[[30,36,30],[40,46,40],[18,22,18]]},
  b:()=>{R(1,6,18,1,2);R(5,11,18,1,3);R(1,16,18,1,2)}},
 // --- Praesidentenstrasse (Dortmund): zwei Kopfsteinpflaster-Spuren, gruener Mittelstreifen mit Baeumen, Backsteinhaeuser ---
 {nm:'Präsidentenstraße',bt:5,jp:[[5,11],[18,12],[11,1],[12,21],[2,7],[21,16]],es:[[12,2],[12,22],[5.5,11.5],[18.5,12.5]],o:{sky:0,fog:.035},
  th:{f:[[110,108,100],[120,118,110],[60,60,56]],c:[[120,170,230],[120,170,230],[120,170,230]]},
  b:()=>{
   for(const y of[3,7,11,15,19]){G[y*N]=6;G[y*N+N-1]=6}for(const a of[5,18]){G[a]=6;G[(N-1)*N+a]=6}
   FL(1,1,22,22,0);FL(1,1,22,2,4);FL(1,21,22,2,4);
   FL(1,3,2,18,2);FL(21,3,2,18,2);FL(3,3,1,18,1);FL(20,3,1,18,1);FL(7,3,1,18,3);FL(16,3,1,18,3);
   FL(8,3,8,8,2);FL(8,13,8,8,2);
   for(const[a,b]of[[9.5,4.5],[13.5,4.5],[11.5,6.5],[9.5,8.5],[13.5,9.5],[9.5,14.5],[13.5,14.5],[11.5,16.5],[9.5,18.5],[13.5,19.5],[1.5,6.5],[1.5,13.5],[22.5,9.5],[22.5,17.5]])DC(40,a,b);
   for(const[t,a,b]of[[41,7.5,4.5],[42,7.5,6.5],[43,7.5,9.5],[44,7.5,14.5],[41,7.5,16.5],[42,7.5,19.5],[45,16.5,4.5],[43,16.5,7.5],[41,16.5,9.5],[42,16.5,14.5],[44,16.5,17.5],[43,16.5,19.5]])DC(t,a,b,1.5708);
   for(const[a,b]of[[1.3,3.4],[1.7,3.4],[2.1,3.4],[22.6,20.5],[22.2,20.5],[1.4,20.4]])DC(46,a,b);
   for(const b of[5,8.5,10.5,12,15.5,17.5])DC(48,1.4,b);for(const b of[4.5,6.5,12,14,15.5,19])DC(48,22.6,b);
   for(const[a,b]of[[3.5,5.5],[20.5,10.5],[3.5,17.5],[20.5,18.5]])DC(49,a,b);
   DC(50,15.6,2.9);DC(50,8.4,21.1);DC(47,6.5,1.5,0);DC(47,17.5,22.5)}},
 // --- Ultimative Kampf Arena Bonn: Nacht-Stadion mit Ring, Tribuenen, LED-Waenden ---
 {nm:'Ultimative Kampf Arena Bonn',bt:8,jp:[[11,11],[3,11],[20,12],[11,3],[12,20]],es:[[12,2.5],[2.5,12],[21.5,12],[12,21.5]],o:{sky:1,fog:.06},
  th:{f:[[30,20,40],[40,26,52],[16,10,22]],c:[[10,6,20],[10,6,20],[10,6,20]]},
  b:()=>{R(10,0,4,1,10);R(10,23,4,1,10);R(0,10,1,4,10);R(23,10,1,4,10);
   FL(1,1,22,22,7);FL(8,8,8,8,6);FL(7,7,10,1,5);FL(7,16,10,1,5);FL(7,7,1,10,5);FL(16,7,1,10,5);
   FL(1,11,6,2,5);FL(17,11,6,2,5);FL(11,1,2,6,5);FL(11,17,2,6,5);
   for(const[a,b]of[[7,7],[16,7],[7,16],[16,16]])G[b*N+a]=9;
   R(4,4,3,1,11);R(4,5,1,2,11);R(17,4,3,1,11);R(19,5,1,2,11);R(4,19,3,1,11);R(4,17,1,2,11);R(17,19,3,1,11);R(19,17,1,2,11);
   for(const[a,b]of[[1.5,1.5],[22.5,1.5],[1.5,22.5],[22.5,22.5]])DC(51,a,b);
   for(const[a,b]of[[9.5,5.5],[14.5,5.5],[9.5,18.5],[14.5,18.5],[5.5,9.5],[5.5,14.5],[18.5,9.5],[18.5,14.5]])DC(52,a,b)}}];
let cur=0,th,PLT=null;
function loadMap(i){cur=i;const M=MAPS[i],t=M.bt||1;const n=M.n||24;if(n!==N){N=n;G=new Uint8Array(N*N);B=new Uint8Array(N*N);FG=new Uint8Array(N*N);LMW=N*LMR}G.fill(0);B.fill(0);FG.fill(0);DECO=[];R(0,0,N,1,t);R(0,N-1,N,1,t);R(0,0,1,N,t);R(N-1,0,1,N,t);if(typeof mlReset=='function')mlReset();M.b();ESP=M.es;th=M.th;OUT=M.o||null;FOG=OUT?OUT.fog:.13;PLT=null;if(typeof buildObj=='function')buildObj();else for(const d of DECO)if(DBLK[d.t])B[(d.y|0)*N+(d.x|0)]=1;JP=(M.jp||[]).filter(q=>!G[q[1]*N+q[0]]&&!B[q[1]*N+q[0]]);for(const q of JP)FG[q[1]*N+q[0]]=8;buildLight(M);if(typeof mlFinish=='function')mlFinish(M)}
// ---------- Nachtbeleuchtung (nur Karten mit o.nt): Lichtkarte mit 4x4 Feldern pro Kachel ----------
const LMR=4;let LMW=N*LMR;let LMI=null,LSRC=[],NTC=1;
function buildLight(M){LMI=null;LSRC=[];if(!M.o||!M.o.nt)return;NTC=M.o.nt;const f=new Float32Array(LMW*LMW);
 for(const L of M.lights){const[lx,ly,r,st,gz,gr,gc]=L;if(gz!=null)LSRC.push({x:lx,y:ly,z:gz,r:gr||.5,c:gc||'255,214,140'});
  for(let j=Math.max(0,(ly-r)*LMR|0);j<Math.min(LMW,(ly+r)*LMR+1);j++)for(let i=Math.max(0,(lx-r)*LMR|0);i<Math.min(LMW,(lx+r)*LMR+1);i++){const d=Math.hypot((i+.5)/LMR-lx,(j+.5)/LMR-ly)/r;if(d<1)f[j*LMW+i]+=st*(1-d)*(1-d*.5)}}
 LMI=new Uint8Array(LMW*LMW);for(let i=0;i<f.length;i++)LMI[i]=Math.min(LVN,Math.round(f[i]*LVN))}
const lightAt=(a,b)=>{if(!LMI)return 0;const i=a*LMR|0,j=b*LMR|0;return i<0||j<0||i>=LMW||j>=LMW?0:LMI[j*LMW+i]/LVN};
const nlv=(lv,a,b)=>ML?Math.max(1,Math.min(8,Math.round(lv*Math.min(1,mlBright(a,b,SZB+.3)*1.25)))):LMI?Math.max(1,Math.min(8,Math.round(Math.min(lv,8*NTC)+lightAt(a,b)*8))):lv;
const SP=[[2.5,2.5],[21.5,2.5],[2.5,21.5],[21.5,21.5]],A0=[.785,2.356,-.785,-2.356];
let ESP;loadMap(0);
const wl=(a,b)=>G[(b|0)*N+(a|0)]!=0;let CZ=.5;   // CZ = Hoehe fuer cast() auf Mehrstockwerk-Karten
const sol=(a,b,z)=>{if(ML)return mlSolidAt(a,b,(z==null?0:z)+.3);const k=(b|0)*N+(a|0);return G[k]!=0||(OBC?!!OBC[k]&&objAt(a,b,z):B[k]!=0)};
const can=(a,b,r,z,ph)=>ML?mlFree(a,b,r,z,ph)&&!(OBC&&objHit(a,b,r,z)):!sol(a-r,b-r,z)&&!sol(a+r,b-r,z)&&!sol(a-r,b+r,z)&&!sol(a+r,b+r,z)&&!(OBC&&objHit(a,b,r,z));
function cast(px,py,rx,ry){
 if(ML){const l=Math.hypot(rx,ry)||1,r=mlRay(px,py,CZ,rx/l,ry/l,0,60);return{d:r.d/l,t:1,side:0,wx:0}}
 let mx=px|0,my=py|0,ddx=Math.abs(1/rx),ddy=Math.abs(1/ry),sx,sy,sdx,sdy,side=0,t=1;
 if(rx<0){sx=-1;sdx=(px-mx)*ddx}else{sx=1;sdx=(mx+1-px)*ddx}
 if(ry<0){sy=-1;sdy=(py-my)*ddy}else{sy=1;sdy=(my+1-py)*ddy}
 for(let i=0;i<64;i++){
  if(sdx<sdy){sdx+=ddx;mx+=sx;side=0}else{sdy+=ddy;my+=sy;side=1}
  if(mx<0||my<0||mx>=N||my>=N)break;
  t=G[my*N+mx];if(t)break;
 }
 const d=side?sdy-ddy:sdx-ddx;let wx=side?px+d*rx:py+d*ry;
 return{d,side,t:t||1,wx:wx-Math.floor(wx)};
}
// ---------- Waffen ----------
const WP=[
 {nm:'FAUST',cd:.5,d:20,n:1,sp:0,rg:1.4,am:0},
 {nm:'PISTOLE',cd:.35,d:14,n:1,sp:.03,rg:40,am:0,ads:.25},
 {nm:'SHOTGUN',cd:.9,d:10,n:8,sp:.16,rg:40,am:1,ads:.65},
 {nm:'MASCHINENGEWEHR',cd:.09,d:9,n:1,sp:.06,rg:40,am:1,ads:.4},
 {nm:'RAKETENWERFER',cd:.9,pr:3,v:10,am:1},
 {nm:'PLASMA',cd:.12,pr:4,v:15,am:1},
 {nm:'BFG',cd:1.6,pr:12,v:8,am:1},
 {nm:'SNIPER',cd:1.1,d:90,n:1,sp:.06,rg:60,am:1,ads:0},
 {nm:'REVOLVER',cd:.5,d:38,n:1,sp:.035,rg:40,am:1,ads:.15},
 {nm:'FLAMMENWERFER',cd:.05,d:3.5,n:3,sp:.3,rg:4.5,am:1},
 {nm:'GRANATENWERFER',cd:.8,pr:18,v:9,am:1,l:1.1},
 {nm:'BLITZPISTOLE',cd:.45,d:22,n:1,sp:0,rg:12,am:1,ch:1},
 {nm:'RAILGUN',cd:1.4,d:70,n:1,sp:.04,rg:60,am:1,pi:1,ads:0},
 {nm:'STURMGEWEHR',cd:.12,d:17,n:1,sp:.045,rg:50,am:1,ads:.12},
 {nm:'MASCHINENPISTOLE',cd:.065,d:8,n:1,sp:.075,rg:30,am:1,ads:.5},
 {nm:'ARMBRUST',cd:.85,pr:72,v:24,am:1,pd:75},
 {nm:'MINIGUN',cd:.045,d:8,n:1,sp:.08,rg:40,am:1,su:1,ads:.6},
 // ---- 10 neue Waffen (17-26) ----
 {nm:'DESERT EAGLE',cd:.5,d:48,n:1,sp:.03,rg:50,am:1,ads:.12},
 {nm:'DOPPELFLINTE',cd:1.25,d:12,n:14,sp:.22,rg:25,am:1,ads:.8},
 {nm:'LMG',cd:.075,d:11,n:1,sp:.07,rg:50,am:1,ads:.35},
 {nm:'DMR',cd:.32,d:36,n:1,sp:.035,rg:60,am:1,ads:.04},
 {nm:'BURST-GEWEHR',cd:.42,d:18,n:1,sp:.03,rg:50,am:1,ads:.15,bu:3},
 {nm:'TESLA-GEWEHR',cd:.6,d:30,n:1,sp:0,rg:16,am:1,ch:1},
 {nm:'FROSTWERFER',cd:.06,d:3.5,n:3,sp:.28,rg:5,am:1,fr:1},
 {nm:'KREISSÄGE',cd:.7,pr:77,v:13,am:1,l:2,bm:1,pd:22},
 {nm:'MOLOTOW',cd:.9,pr:78,v:9,am:1,l:1,mo:1},
 {nm:'TAUBENWERFER',cd:.55,pr:60,v:11,am:1,l:3,hm:1,ex:2.2,xd:70},
 // ---- 5 weitere (27-31) ----
 {nm:'HARPUNE',cd:1.3,pr:72,v:22,am:1,l:2,pd:90},
 {nm:'RAKETENSCHWARM',cd:1.1,pr:3,v:10,am:1,l:3,hm:1,ex:1.5,xd:45,pn:4,ps:.5},
 {nm:'SCHWARZES LOCH',cd:2.4,pr:79,v:7,am:1,l:2.4,gv:1,ex:3.4,xd:160},
 {nm:'SHURIKEN',cd:.38,pr:81,v:18,am:1,l:1.4,pd:16,pn:3,ps:.22},
 {nm:'LASERGEWEHR',cd:.05,d:6,n:1,sp:0,rg:30,am:1,pi:1}];
const ALLW=WP.length>=32?-1:(1<<WP.length)-1;   // Bitmaske "alle Waffen" (32 Waffen = alle 32 Bits)   // Bitmaske "alle Waffen"
const SN=['FAUST','PISTOLE','SHOTGUN','MG','RAKETE','PLASMA','BFG','SNIPER','REVOLVER','FLAMME','GRANATE','BLITZ','RAIL','AK','UZI','ARMBRUST','MINIGUN','DEAGLE','DOPPELLAUF','LMG','DMR','BURST','TESLA','FROST','SÄGE','MOLOTOW','TAUBEN','HARPUNE','SCHWARM','LOCH','SHURIKEN','LASER'],
 DS=['','unendlich Munition','8 Schrot, nah stark','schnelles Dauerfeuer','Flächenschaden','schneller Strahl','riesige Explosion','1 Schuss, 90 Schaden','langsam, hart','kurze Reichweite','explodiert nach Flug','springt auf Gegner über','durchschlägt alle','präzise beim Zielen','sehr schnell, streut','Bolzen durchschlägt Gegner','muss erst anlaufen','schwere Pistole, hoher Schaden','14 Schrot, verheerend aus der Nähe','riesiges Magazin','halbautomatisch, Zielfernrohr','3 Schüsse pro Abzug','Blitz springt auf Gegner über','friert Gegner ein (langsam)','Säge fliegt hin und zurück, schneidet durch','setzt den Boden in Brand','Tauben suchen sich ihr Ziel','riesiger Schaden, durchbohrt alles','4 Mini-Raketen suchen Ziele','zieht Gegner an, dann Explosion','3 Wurfsterne, durchschlagen Gegner','Dauerstrahl durch alle Gegner'];
const owned=lo=>WP.map((_,i)=>i).filter(i=>lo>>i&1),firstW=lo=>{const L=owned(lo);return L.length>1?L[1]:0};
const MX=[0,0,50,200,25,200,10,20,60,300,20,80,12,180,300,30,400,35,30,400,60,90,50,300,20,12,20,15,40,6,120,300],AM0=()=>[0,0,8,40,3,50,0,5,24,100,5,30,3,60,90,10,150,14,8,150,20,30,15,100,6,4,6,5,12,2,40,100];
// ---------- Zustand (Host simuliert) ----------
const MAXPL=8;   // Spieler pro Lobby
const players=[...Array(MAXPL).keys()].map(i=>({i,on:i==0,x:SP[i%4][0],y:SP[i%4][1],a:A0[i%4],al:true,hp:100,w:1,lo:63,f:0,cd:0,rt:0,sc:0,rc:0,ar:0,am:AM0()}));
let E=[],J=[],PK=[],NJ=[],wave=0,toSpawn=0,spawnT=0,waitT=3,S=null,mode=0,id=0,me=players[0];
let dm=0,pkT=3,best=+(()=>{try{return localStorage.hfBest}catch(e){}})()||0,EV=[],bn=0,lastWv=-1,dif=1,dmg=1,hostCode='',JOINPR=null,bob=0,showMap=1,dt=.016,lc=0,fl=0,rec=0,hurtFl=0,lastHp=100,lost=0,snapT=0;
const chs=[];let pend=null,ch=null;
// Koop: alle 5 Wellen ein Boss, der Reihe nach (30-35 = Story-Bosse, 19 = Jxhn2K)
const bossT=t=>(t>=30&&t<40)||t==91,CB=[30,91,31,32,33,34,19,35],coopBoss=w=>CB[((w/5|0)+CB.length-1)%CB.length],bossName=t=>t==91?(typeof LANG!='undefined'&&LANG=='en'?'GIANT PIGEON':'RIESENTAUBE'):t==19?'Jxhn2K':t==10?'LIL M':BOSS[t-29].nm;
function LV(){return story?SS.lv:Math.min(6,1+(wave/5|0))}
function hurtP(p,d){if(!p.al||p.iv>0)return;d*=EMUL;if(d<=0)return;if(SBX&&!story&&SB.god)return;d*=dmg;if(p.ar>0){const a=Math.min(p.ar,d*.5);p.ar-=a;d-=a}p.hp-=d;if(p.hp<=0){if(BR&&typeof brDown=='function'&&brDown(p))return;p.hp=0;p.al=false;p.dn=0;p.rt=dm||story?3:5}}
let stuckT=0;
// freie Stelle in der Naehe suchen (Spirale bis 4 Felder), auf passender Hoehe und mit Platz zum Laufen
function spotOK(x,y,z){if(x<1||y<1||x>N-1||y>N-1||!can(x,y,.3,z))return false;if(ML&&ML.LAVA&&ML.LAVA[(y|0)*N+(x|0)]&&z<.1)return false;let n=0;for(let d=0;d<8;d++){const a=d*Math.PI/4;if(can(x+Math.cos(a)*.5,y+Math.sin(a)*.5,.25,z))n++}return n>=4}
function freeSpot(x,y,z){for(let r=.25;r<=4;r+=.25){const k=Math.max(8,Math.round(r*10));for(let i=0;i<k;i++){const a=i/k*6.283,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;
  for(const zz of ML?[z,z+.5,z-.5,z+1,z-1]:[0]){const g=ML?groundAt(px,py,Math.max(0,zz)+.3):0;if(Math.abs(g-z)>1.2)continue;if(spotOK(px,py,g))return[px,py,g]}}}
 const C=[...(MAPS[cur].ps||SP),...ESP];for(const c of C)if(spotOK(c[0],c[1],c[2]||0))return[c[0],c[1],c[2]||0];return null}
function spawnSpot(p){
 const C=[...(MAPS[cur].ps||SP),...ESP];for(let k=0;k<40;k++){const a=1.5+Math.random()*(N-3),b=1.5+Math.random()*(N-3);if(can(a,b,.4))C.push([a,b])}
 {const ok=C.filter(c=>spotOK(c[0],c[1],c[2]||0));if(ok.length){C.length=0;C.push(...ok)}}   // nur Punkte, an denen man auch weglaufen kann (keine Lava, nicht eingeklemmt)
 const sc=C.map(c=>{let d=99;for(const e of E)if(!e.dead)d=Math.min(d,Math.hypot(e.x-c[0],e.y-c[1]));for(const j of J)if(j.o<0)d=Math.min(d,Math.hypot(j.x-c[0],j.y-c[1])+1);
   if(dm)for(const q of players)if(q!==p&&q.on&&q.al)d=Math.min(d,Math.hypot(q.x-c[0],q.y-c[1]));
   if(p.lx!=null)d=Math.min(d,Math.hypot(p.lx-c[0],p.ly-c[1])+2);   // nicht wieder dort, wo man zuletzt erschienen ist
   return[d,c]}).sort((a,b)=>b[0]-a[0]);
 return sc[Math.random()*Math.min(4,sc.length)|0][1];   // einer der 4 sichersten Punkte, zufaellig
}
function resp(p){const c=spawnSpot(p);p.al=true;p.hp=100;p.x=c[0];p.y=c[1];p.z=c[2]||0;p.vz=0;p.lx=c[0];p.ly=c[1];p.a=Math.atan2(N/2-c[1],N/2-c[0]);p.rc++;p.ar=0;p.iv=story?2.5:2;if(story){storyAmmo(p);return}p.w=firstW(p.lo);p.am=AM0()}
// Bosse: kein Abtrennen, kein Kriechen, keine Schwaechung
function boss1(e){return e.t==10||e.t==19||(typeof bossT=='function'&&bossT(e.t))||(ST[e.t]&&ST[e.t].bird)}
let SIMN=0,EMUL=1;
// Starke Treffer (viel Schaden im selben Moment, z. B. Schrot aus der Naehe, Sniper, Explosion): Gegner wird schwaecher, Arme/Beine koennen abreissen
function gorePhys(e,d,o){if(e.fn!==SIMN){e.fn=SIMN;e.fd=0}e.fd+=d;if(boss1(e))return;const strong=e.fd>=30;
 if(strong&&!e.sw){e.sw=1;e.wk=Math.min(.5,(e.wk||0)+.12);e.stg=.3}
 if(strong||(BOOMING&&d>=35)){let bit=0;const hz=e.hz==null?1:e.hz,R=(e.hl||0)>0;
  if(BOOMING){if(Math.random()<.5)bit=[1,2,4,8][Math.random()*4|0]}
  else if(hz==0)bit=R?8:4;else if(hz==1&&Math.abs(e.hl||0)>.5&&Math.random()<.8)bit=R?2:1;
  if(bit&&!((e.lm|0)&bit)){e.lm=(e.lm|0)|bit;if((e.lm&12)==12)e.cw=1}}}
// Feuer setzt in Brand, Frost friert ein (gefrorene zerspringen beim naechsten normalen Treffer), Sniper/Armbrust/Harpune nageln an die Wand
function hurtE(e,d,o,q){if(e.dead)return;const W=HITW,frost=W&&W.fr,fire=W&&(W===FIREW||W.nm=='FLAMMENWERFER'||W.nm=='MOLOTOW');
 if(fire&&!e.fzT){e.bn=Math.max(e.bn||0,boss1(e)?1.5:3.5);e.hb=o}
 if(frost&&!boss1(e)){e.fz=Math.min(1.2,(e.fz||0)+.1);if(e.fz>=1&&!(e.fzT>0)){e.fzT=4.5;e.bn=0}}
 if(e.fzT>0&&!frost){if(fire){e.fzT=0;e.fz=0}else if(!boss1(e)){e.shat=1;d=Math.max(d,e.hp+5)}}
 e.pk=W&&(W.pin||(W.d>=70))?1:0;hurtE0(e,d,o,q)}
function hurtE0(e,d,o,q){{const ow=players[o];if(ow&&ow.ua>0){if(ow.uk==1)d*=2;else if(ow.uk==4&&ow.al)ow.hp=Math.min(100,ow.hp+Math.min(d,120)*.3)}}   // Jackpot / Wolfsrausch
 e.hp-=d;{const k=players[o];if(k){e.ha=Math.round(Math.atan2(e.y-k.y,e.x-k.x)*100)/100;e.hb=o}e.hz=e.hq!=null?e.hq:1;e.hq=null}if(!q){e.fl=.1;e.hn=(e.hn|0)+1;if(e.hp>0)ev(0)}gorePhys(e,d,o);if(e.hp<=0&&!e.cr&&!boss1(e)&&!BOOMING&&(e.fd||0)<60&&(e.lm&12)!=12&&Math.random()<.2){e.cr=1;e.cw=1;e.gt=(e.hz==1&&(e.fd||0)>=25)||Math.random()<.35?1:0;e.hp=Math.max(4,e.mh*.08);e.bo=4.5+Math.random()*2.5;e.at=0;return}   // Halbtot: kriecht noch blutend weiter
 if(e.hp<=0){e.dead=1;e.kd=Math.round(d);e.ov=Math.round(-e.hp);e.ka=e.ha;if(BOOMING)e.kx=1;ev(1);if(story)storyKill(e);if(players[o])players[o].kc=(players[o].kc|0)+1;if(GG)ggKill(o);if(players[o])players[o].sc+=bossT(e.t)?500:e.t==19?250:e.t==10?100:e.t==1?15:10;const q=Math.random();if(e.t==10||e.t==19||bossT(e.t))PK.push({x:e.x-.4,y:e.y,t:6},{x:e.x+.4,y:e.y,t:7},{x:e.x,y:e.y+.4,t:11});else if(q<.45)PK.push({x:e.x,y:e.y,t:q<.2?6:q<.35?7:11})}}
// Hoehe beim Zielen: Neigung (Hoch/Runter-Schauen) pro Einheit Entfernung, Boden/Decke, Koerperhoehe
function vAssist(dt){const L=mode==2&&S?S.e:E,rx=Math.cos(me.a),ry=Math.sin(me.a),z0=.5+(me.z||0);let bt=null,ba=25;
 for(const e of L){if(e.dead||e.br>0)continue;const vx=e.x-me.x,vy=e.y-me.y,al=vx*rx+vy*ry;if(al<.6||al>ba)continue;if(Math.abs(vx*ry-vy*rx)>(e.r||.35)*1.6)continue;CZ=(me.z||0)+.5;if(cast(me.x,me.y,rx,ry).d<al)continue;bt=e;ba=al}
 if(!bt)return;const want=Math.max(-95,Math.min(95,((bt.z||0)+eH(bt)*.55-z0)*PV/ba));me.pt+=(want-me.pt)*Math.min(1,dt*7)}
function aimS(p){return (p.pt||0)/PV}
function surf(z0,s){return s<-1e-4?z0/-s:(s>1e-4&&!OUT)?(1-z0)/s:1e9}
function eH(e){const T=ST[e.t];return T&&T.s?Math.min(2.2,T.bird?T.s*.75:T.s):.9}
// Trefferzone aus der Einschlagshoehe: 2 Kopf, 1 Rumpf, 0 Beine (Voegel immer Rumpf)
function hZone(e,zi){const T=ST[e.t];if(T&&T.bird)return 1;const r=(zi-(e.z||0))/eH(e);return r>.8?2:r>.44?1:0}
function zIn(z,lo,hi){return z>lo-.08&&z<hi+.1}
let HITW=null;const FIREW={nm:'FEUER'},PINW={pin:1};
function shoot(p,a,w){HITW=w;try{shoot0(p,a,w)}finally{HITW=null}}
function shoot0(p,a,w){
 const rx=Math.cos(a),ry=Math.sin(a),s=aimS(p),z0=.5+(p.z||0),MR=ML?mlRay(p.x,p.y,z0,rx,ry,s,w.rg):null;if(MR)for(const k of MR.gl)mlBreak(k);let bd=MR?MR.d:Math.min(cast(p.x,p.y,rx,ry).d,w.rg,surf(z0,s)),best=null;const wd=bd;
 try{shotTr(p,rx,ry,w)}catch(e){}
 for(const e of E){if(e.dead||e.br>0)continue;const vx=e.x-p.x,vy=e.y-p.y,al=vx*rx+vy*ry;
  if(al<0||al>bd)continue;if(Math.abs(vx*ry-vy*rx)<e.r&&zIn(z0+s*al,e.z||0,(e.z||0)+eH(e))){best=e;bd=al}}
 if(w.pi){for(const e of E){if(e.dead||e.br>0)continue;const vx=e.x-p.x,vy=e.y-p.y,al=vx*rx+vy*ry;if(al>0&&al<wd&&Math.abs(vx*ry-vy*rx)<e.r&&zIn(z0+s*al,e.z||0,(e.z||0)+eH(e))){const hz=hZone(e,z0+s*al);e.hq=hz;e.hl=(vx*ry-vy*rx)/(e.r||.35);hurtE(e,w.d*(hz==2?1.5:1),p.i)}}}
 else if(best){const bx=best.x,by=best.y,hz=hZone(best,z0+s*bd);best.hq=hz;best.hl=((bx-p.x)*ry-(by-p.y)*rx)/(best.r||.35);hurtE(best,w.d*(hz==2?1.5:1),p.i);if(w.fr)best.sl=Math.max(best.sl||0,2.5);if(w.ch){let c=0;for(const o of E){if(o===best||o.dead||c>=2)continue;if(Math.hypot(o.x-bx,o.y-by)<3.5){hurtE(o,w.d*.6,p.i);c++}}}}
 if(dm){let bp=null;for(const q of players){if(q===p||!q.on||!q.al)continue;if(BR&&brMate(q,p))continue;const vx=q.x-p.x,vy=q.y-p.y,al=vx*rx+vy*ry;if(al<0||al>bd)continue;if(Math.abs(vx*ry-vy*rx)<.3&&zIn(z0+s*al,q.z||0,(q.z||0)+.9)){bp=q;bd=al}}if(bp)hitP(bp,w.d,p.i)}
}
// Schuss-Spur fuer andere Spieler sichtbar machen (eigene Schuesse zeichnet jeder selbst, ohne Verzoegerung)
function shotTr(p,rx,ry,w){const wi=WP.indexOf(w);if(!TRS[wi])return;const z=.5+(p.z||0),d=hitDist(p.x,p.y,rx,ry,w,p,z,aimS(p)),b=[p.x,p.y,z,p.x+rx*d.d,p.y+ry*d.d,d.z,wi,p.i,d.h];
 BS.push(b);if(p.i!==id)addTr(b,0)}
// Wie weit fliegt ein Schuss: Wand, Reichweite oder erster Gegner (h=1)
function hitDist(x0,y0,rx,ry,w,p,z0,s){z0=z0==null?.5:z0;s=s||0;let d=ML?mlRay(x0,y0,z0,rx,ry,s,w.rg).d:Math.min(cast(x0,y0,rx,ry).d,w.rg,surf(z0,s)),h=0;const fz=()=>Math.max(0,Math.min(3,z0+s*d));if(w.pi)return{d,h,z:fz()};
 for(const e of (mode==2&&S?S.e:E)){if(e.dead||e.br>0)continue;const vx=e.x-x0,vy=e.y-y0,al=vx*rx+vy*ry;if(al<0||al>d)continue;if(Math.abs(vx*ry-vy*rx)<(e.r||.35)&&zIn(z0+s*al,e.z||0,(e.z||0)+eH(e))){d=al;h=1}}
 if(dm&&S&&S.p)for(const q of S.p){if(!q||q.i===(p?p.i:id)||!q.on||!q.al)continue;const vx=q.x-x0,vy=q.y-y0,al=vx*rx+vy*ry;if(al<0||al>d)continue;if(Math.abs(vx*ry-vy*rx)<.3&&zIn(z0+s*al,q.z||0,(q.z||0)+.9)){d=al;h=1}}
 return{d,h,z:fz()}}
function fire(p){
 const w=WP[p.w];if(!w)return;
 if(!(p.lo>>p.w&1)){p.cd=.2;return}
 if(w.su&&!(p.spn>=1)){p.cd=0;return}
 if(w.am&&p.am[p.w]<=0){p.cd=.3;return}
 if(w.am)p.am[p.w]--;p.cd=w.cd*(p.ua>0&&p.uk==1?.62:1);
 if(w.pr){const n=w.pn||1;for(let k=0;k<n;k++){const a=p.a+(n>1?(k/(n-1)-.5)*w.ps:0);J.push({x:p.x+Math.cos(a)*.4,y:p.y+Math.sin(a)*.4,vx:Math.cos(a)*w.v,vy:Math.sin(a)*w.v,zz:(p.z||0)+aimS(p)*.4,vz:aimS(p)*w.v,t:w.pr,o:p.i,l:w.l||3,pd:w.pd,pc:w.pd?1:0,rr:w.pd?(w.bm?.22:.15):0,bm:w.bm,mo:w.mo,hm:w.hm,ex:w.ex,xd:w.xd,gv:w.gv})}return}
 if(w.bu){p.bq=w.bu-1;p.bt=.07}
 const sp=w.sp*((p.ads||p.ad)?(w.ads!=null?w.ads:.3):1);   // beim Zielen genauer
 for(let k=0;k<w.n;k++)shoot(p,p.a+(Math.random()-.5)*sp*2,w);
}
let BOOMING=0;
function boom(j){BOOMING=1;try{boom2(j)}finally{BOOMING=0}}
function boom2(j){
 if(j.t==24){for(const q of players){if(!q.on||!q.al)continue;const d=Math.hypot(q.x-j.x,q.y-j.y);if(d<2.2)hurtP(q,(j.d||30)*(1-d/2.6)*(j.dm==null?1:j.dm))}ev(2);NJ.push({x:j.x,y:j.y,vx:0,vy:0,t:5,o:-1,l:.35});return}
 const R=j.ex||(j.t==12?6:j.t==18?3.2:2.5),D=j.ex?j.xd:j.t==12?400:j.t==18?95:110;
 const JZ=ML?(j.zz||0):0,dz3=o=>ML?Math.abs((o.z||0)-JZ)*1.3:0;
 for(const e of E){const d=Math.hypot(e.x-j.x,e.y-j.y)+dz3(e);if(d<R)hurtE(e,D*(1-d/R),j.o)}
 if(dm)for(const q of players){if(!q.on||!q.al)continue;const d=Math.hypot(q.x-j.x,q.y-j.y)+dz3(q);if(d<R)hitP(q,D*(1-d/R)*(q.i==j.o?.5:1),j.o)}
 ev(2);NJ.push({x:j.x,y:j.y,vx:0,vy:0,t:5,o:j.o,l:.35,zz:ML?(j.zz||0):undefined});
}
// Lava-Karte: Gegner laufen nicht freiwillig vom Boden in die Lava
const lavaBad=(e,nx,ny)=>ML&&ML.LAVA&&!e.bird&&!ML.LAVA[(e.y|0)*N+(e.x|0)]&&ML.LAVA[(ny|0)*N+(nx|0)]&&mlGround(nx,ny,(e.z||0)+.18,.04)<.08;
function move(e,ux,uy,s){
 if(e.sl>0)s*=.3;if(e.wk)s*=1-e.wk;if(e.cw)s*=e.cr?.22:.3;else if(e.lm&12)s*=.45;   // geschwaecht / humpelt / kriecht
 const b=Math.atan2(uy,ux);
 for(const k of[0,.7,-.7,1.4,-1.4]){const nx=e.x+Math.cos(b+k)*s,ny=e.y+Math.sin(b+k)*s;
  const ez=ML?(e.z||0)+.18:(e.z||0);   // Gegner klettern auf Mehrstockwerk-Karten auch ueber Kanten bis knapp ueber Kniehoehe
  if(can(nx,ny,e.r*.8,ez,.72)&&!lavaBad(e,nx,ny)){e.x=nx;e.y=ny;if(ML)e.z=mlGround(e.x,e.y,ez,.04);return}}
 if(ML){const ez=(e.z||0)+.18;for(const k of[0,1.57,-1.57]){const nx=e.x+Math.cos(b+k)*s,ny=e.y+Math.sin(b+k)*s;if(can(nx,ny,.13,ez,.72)&&!lavaBad(e,nx,ny)){e.x=nx;e.y=ny;e.z=mlGround(e.x,e.y,ez,.04);return}}
  if(!can(e.x,e.y,.13,ez,.72)){const q=Math.max(s,.09);for(const k of[0,.7,-.7,1.4,-1.4]){const nx=e.x+Math.cos(b+k)*q,ny=e.y+Math.sin(b+k)*q;if(can(nx,ny,.02,ez,.72)&&!lavaBad(e,nx,ny)){e.x=nx;e.y=ny;e.z=mlGround(e.x,e.y,ez,.04);return}}}}   // steckt schon mit dem Rand in etwas: Mittelpunkt frei genuegt   // klemmt an einer Ecke: mit kleinem Radius rausrutschen
}
function mk(t,at){if(t==90||t==91)return mkBird(t,at);const s=at||ESP[Math.random()*Math.min(4,ESP.length)|0]||(MAPS[cur].ps&&MAPS[cur].ps[0])||[N/2+.5,N/2+.5,0];if(t>=20){const o=storyEnemy(t,s);o.id=++EID;E.push(o);return}const w=wave,T={0:[40+w*3,.35,1.7],1:[90+w*5,.45,3],9:[25+w*2,.3,4.6],10:[500+w*45,.6,1.3],19:[800+w*70,.62,1.5],13:[70+w*4,.4,3.6],14:[35+w*2,.32,4.4],15:[65+w*4,.34,1.9],16:[80+w*4,.36,2.1],17:[130+w*7,.4,2.4]}[t];
 E.push({id:++EID,x:s[0],y:s[1],z:s[2]||0,t,hp:T[0]*dif,r:T[1],sp:T[2],fl:0,cd:1,dead:0,ph:Math.random()*6,mh:T[0]*dif})}
function sim(dt){
 if(BR&&typeof brTick=='function')brTick(dt);else if(typeof brIsle=='function'&&brIsle())brVehTick(dt);
 for(const p of players){if(!p.on)continue;p.cd-=dt;if(p.pb>0)p.pb-=dt;
  if(p.iv>0)p.iv-=dt;
  if(!p.al){if(BR)continue;p.rt-=dt;if(p.rt<=0){if(!story)resp(p);else if(SS.lives>0){SS.lives--;resp(p)}}continue}
  p.spn=WP[p.w]&&WP[p.w].su?(p.f?Math.min(1,(p.spn||0)+dt*1.7):Math.max(0,(p.spn||0)-dt*2)):0;   // Minigun dreht hoch
  if(p.bq>0){p.bt-=dt;if(p.bt<=0){p.bq--;p.bt=.07;const w=WP[p.w];if(w&&w.bu&&(!w.am||p.am[p.w]>0)){if(w.am)p.am[p.w]--;shoot(p,p.a+(Math.random()-.5)*w.sp*((p.ads||p.ad)?w.ads:1)*2,w)}else p.bq=0}}   // Burst: restliche Schuesse
  if(p.f&&p.cd<=0&&!p.dn)fire(p);
  p.qc=Math.max(0,(p.qc||0)-dt);if(p.qn!==p.qd){p.qd=p.qn;if(p.qc<=0)special(p)}
  PK=PK.filter(k=>{if(Math.hypot(k.x-p.x,k.y-p.y)>.6||(ML&&Math.abs((k.z||0)-(p.z||0))>.7))return true;
   if(k.t==25)storyCoin(p);else if(k.t==7){if(p.hp>=100)return true;p.hp=Math.min(100,p.hp+25)}else if(k.t==11){if(p.ar>=100)return true;p.ar=Math.min(100,p.ar+35)}
   else{const G=[0,0,6,30,2,30,Math.random()<.3?1:0,3,12,60,2,12,Math.random()<.4?1:0,30,50,4,80];for(let w=2;w<WP.length;w++)if(p.lo>>w&1)p.am[w]=Math.min(MX[w],p.am[w]+G[w])}ev(3);
   return false});
 }
 ultTick(dt);
 const np=players.filter(p=>p.on).length;
 if(dm&&!BR){pkT-=dt;if(pkT<=0&&PK.length<8){pkT=6;const s=ESP[Math.random()*4|0];PK.push({x:s[0]+Math.random()-.5,y:s[1]+Math.random()-.5,t:[6,7,11][Math.random()*3|0]})}}
 if(story)storyWaves(dt,np);else if(GG)ggTick(dt);else if(!dm&&!SBX&&!E.some(e=>!e.dead)&&toSpawn<=0){waitT-=dt;if(waitT<=0){wave++;toSpawn=2+wave*2+np*2;waitT=4;if(wave%5==0)mk(coopBoss(wave))}}
 if(toSpawn>0){spawnT-=dt;if(story)storySpawn();else if(spawnT<=0&&E.length<14){
  {const r=Math.random(),a=Math.min(.4,.08+wave*.05),b=Math.min(.25,.04+wave*.03);{const L=[16,14,20,21];if(wave>=2)L.push(13,22);if(wave>=4)L.push(17);if(wave>=2&&Math.random()<Math.min(.3,.12+wave*.015))mk(90);else mk(L[Math.random()*L.length|0])}}
  toSpawn--;spawnT=1.2}}
 SIMN++;
 for(const e of E){
  if(e.dead){e.dd=(e.dd||0)+dt;continue}
  e.fl-=dt;e.cd-=dt;e.sw=0;
  if(e.cr){e.bo-=dt;if(e.bo<=0){e.hp=0;e.cr=2;hurtE(e,1,e.hb!=null?e.hb:-1,true);continue}}   // verblutet
  if(e.stg>0){e.stg-=dt;e.mv=0;continue}   // taumelt nach starkem Treffer
  if(e.fzT>0){e.fzT-=dt;e.mv=0;if(e.fzT<=0)e.fz=0;continue}   // eingefroren
  if(e.bn>0){e.bn-=dt;e.ch=Math.min(1,(e.ch||0)+dt*.28);e.btk=(e.btk||0)-dt;if(e.btk<=0){e.btk=.25;hurtE0(e,2.6,e.hb!=null?e.hb:-1,true);if(e.dead)continue}   // brennt: Schaden, verkohlt
   if(!boss1(e)&&!e.cw){e.pa=(e.pa==null?Math.random()*6.28:e.pa)+(Math.random()-.5)*dt*9;const ox=e.x,oy=e.y;move(e,Math.cos(e.pa),Math.sin(e.pa),e.sp*1.35*dt);if(Math.hypot(e.x-ox,e.y-oy)<1e-4)e.pa+=2;e.ph+=Math.hypot(e.x-ox,e.y-oy)*4;e.mv=1;continue}}   // rennt panisch herum
  if(e.sn>0){e.sn-=dt;e.mv=0;continue}   // betaeubt (saesix)
  if(e.sl>0)e.sl-=dt;                    // verlangsamt (Cola-Pfuetze)
  if(e.br>0){bribeAI(e,dt);continue}     // bestochen (Sh1no)
  if(e.bl>0){blindAI(e,dt);continue}     // geblendet (Cinko)
  let tp=null,bd=1e9;
  for(const p of players)if(p.on&&p.al){const d=Math.hypot(p.x-e.x,p.y-e.y)+(ML?Math.abs((p.z||0)-(e.z||0))*4:0);if(d<bd){bd=d;tp=p}}
  if(!tp)continue;
  const d2=Math.hypot(tp.x-e.x,tp.y-e.y)||1e-6;let ux=(tp.x-e.x)/d2,uy=(tp.y-e.y)/d2;const los=ML?mlLos(e.x,e.y,(e.z||0)+.6,tp.x,tp.y,(tp.z||0)+.6):cast(e.x,e.y,ux,uy).d>bd;const nJ=J.length;
  if(ML&&(!los||ML.LAVA||Math.abs((tp.z||0)-(e.z||0))>.25)){const st=mlStep(e);if(st){ux=st[0];uy=st[1]}}   // Mehrstockwerk: Weg ueber Treppen
  const ox=e.x,oy=e.y,pcd=e.cd;e.at=Math.max(0,(e.at||0)-dt);EMUL=boss1(e)?1:(e.cr||e.hp<e.mh*.15)?0:(1-(e.wk||0)*.8)*((e.lm&1)?.6:1)*((e.lm&2)?.6:1);   // kurz vor dem Tod: Angriffe ohne Schaden
  if(e.bird)birdAI(e,tp,bd,ux,uy,los,dt);
  else if(e.t>=20)storyAI(e,tp,bd,ux,uy,los,dt);
  else if(e.t==0||e.t==15||e.t==16){
   if(!(los&&bd<(e.t==0?5:6)))move(e,ux,uy,e.sp*dt);
   if(los&&bd<12&&e.cd<=0){ev(4);
    if(e.t==15){for(const k of[-.12,.12]){const c=Math.cos(k),s=Math.sin(k);J.push({x:e.x,y:e.y,vx:(ux*c-uy*s)*6,vy:(ux*s+uy*c)*6,t:27,o:-1,l:4})}e.cd=1.6}
    else if(e.t==16){J.push({x:e.x,y:e.y,vx:ux*7,vy:uy*7,t:26,o:-1,l:4});e.cd=1.1}
    else{J.push({x:e.x,y:e.y,vx:ux*5,vy:uy*5,t:2,o:-1,l:4});e.cd=2}}
  }else if(e.t==14){
   const z=Math.sin(e.ph*.6)*.9,c=Math.cos(z),s2=Math.sin(z);
   if(bd>.9)move(e,ux*c-uy*s2,ux*s2+uy*c,e.sp*dt);else if(e.cd<=0){hurtP(tp,8);e.cd=.5}
  }else if(e.t==10||e.t==19){const B2=e.t==19;
   if(!(los&&bd<7))move(e,ux,uy,e.sp*dt);
   if(!e.en&&e.hp<e.mh*.5){e.en=1;e.sp*=1.4;e.at=.3;ev(5)}
   e.rb=(e.rb===undefined?5:e.rb)-dt;
   if(e.rb<=0&&los){const n=B2?(e.en?28:20):(e.en?18:12);for(let k=0;k<n;k++){const a=k/n*6.283+e.ph;J.push({x:e.x,y:e.y,vx:Math.cos(a)*4.5,vy:Math.sin(a)*4.5,t:2,o:-1,l:4})}
    if(BOSS_HELPERS&&E.length<14){if(B2){mk(13);mk(17);if(e.en)mk(22)}else{mk(14);if(e.en)mk(16)}}e.rb=B2?(e.en?3:5):(e.en?4:6.5);e.at=.3;ev(5)}
   if(los&&e.cd<=0){for(const k of(B2?[-.5,-.25,0,.25,.5]:[-.25,0,.25])){const c=Math.cos(k),s=Math.sin(k);J.push({x:e.x,y:e.y,vx:(ux*c-uy*s)*6,vy:(ux*s+uy*c)*6,t:B2?37:2,o:-1,l:4})}e.cd=1.4}
   if(bd<1.2&&e.cd<=.5){hurtP(tp,B2?35:25);e.cd=1}
  }else{if(bd>.9)move(e,ux,uy,e.sp*dt);else if(e.cd<=0){hurtP(tp,e.t==9?10:e.t==13?18:e.t==17?20:15);e.cd=e.t==13?.6:.8}}
  for(let k=nJ;k<J.length;k++)if(J[k].o<0){J[k].dm=EMUL;if(!EMUL)J[k].nd=1}EMUL=1;
  if(ML)for(let k=nJ;k<J.length;k++){const j=J[k];if(j.o<0&&j.zz==null)j.zz=e.z||0}
  const mvd=Math.hypot(e.x-ox,e.y-oy);e.ph+=mvd*4;e.mv=mvd>0?1:0;if(e.cd>pcd+.1)e.at=.3;
 }
 J=J.filter(j=>{
  if(j.t==5){j.l-=dt;return j.l>0}
  if(j.kill)return false;
  if(j.vis){j.x+=j.vx*dt;j.y+=j.vy*dt;j.l-=dt;return j.l>0}           // nur Effekt
  if(j.pp)return poopStep(j,dt);
  if(j.fz!=null){j.fz-=dt*7;if(j.fz>0)return true;boom(j);return false} // fallender Stein (Steinhagel)
  if(j.bm){const o=players[j.o];j.bt=(j.bt||0)+dt;                      // Bumerang (Kerimsi)
   if(!j.back&&(j.bt>.6||wl(j.x+j.vx*dt,j.y+j.vy*dt))){j.back=1;j.hs=[]}
   if(j.back){if(!o||!o.al)return false;const dx=o.x-j.x,dy=o.y-j.y,d=Math.hypot(dx,dy);if(d<.5)return false;j.vx=dx/d*15;j.vy=dy/d*15}}
  if(j.t==29){let tp=null,bd=9;for(const p of players)if(p.on&&p.al){const d=Math.hypot(p.x-j.x,p.y-j.y);if(d<bd){bd=d;tp=p}}   // Giftschaedel verfolgt
   if(tp){const v=Math.hypot(j.vx,j.vy),a=Math.atan2(j.vy,j.vx);let da=Math.atan2(tp.y-j.y,tp.x-j.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));const na=a+Math.max(-1.5*dt,Math.min(1.5*dt,da));j.vx=Math.cos(na)*v;j.vy=Math.sin(na)*v}}
  else if(j.t==36){j.w=(j.w||0)+dt*8;const v=Math.hypot(j.vx,j.vy)||1,k=Math.cos(j.w)*2.4*dt;j.x-=j.vy/v*k;j.y+=j.vx/v*k}   // Musiknoten fliegen in Schlangenlinie
  if(j.gv){j.bt=(j.bt||0)+dt;if(j.bt>.7){const k=Math.pow(.04,dt);j.vx*=k;j.vy*=k}   // Schwarzes Loch: fliegt kurz, bleibt stehen, zieht alles an
   for(const e of E){if(e.dead||isBoss(e))continue;const dx=j.x-e.x,dy=j.y-e.y,d=Math.hypot(dx,dy);if(d<5.5&&d>.25)move(e,dx/d,dy/d,dt*Math.min(6,9*(1-d/6)))}
   if(j.l<.05){boom(j);shk=Math.max(shk,4);return false}}
  if(j.hm){let tg=null,bd=9;for(const e of E)if(!e.dead){const d=Math.hypot(e.x-j.x,e.y-j.y);if(d<bd){bd=d;tg=e}}if(dm)for(const q of players)if(q.on&&q.al&&q.i!==j.o){const d=Math.hypot(q.x-j.x,q.y-j.y);if(d<bd){bd=d;tg=q}}
   if(tg){const v=Math.hypot(j.vx,j.vy),a=Math.atan2(j.vy,j.vx);let da=Math.atan2(tg.y-j.y,tg.x-j.x)-a;da=Math.atan2(Math.sin(da),Math.cos(da));const na=a+Math.max(-4*dt,Math.min(4*dt,da));j.vx=Math.cos(na)*v;j.vy=Math.sin(na)*v}}
  if(j.vz!=null){if(j.back)j.vz=(.05-j.zz)*4;else if(j.hm){let ht=.5;for(const e of E)if(!e.dead&&Math.hypot(e.x-j.x,e.y-j.y)<9){ht=eH(e)*.55;break}j.vz+=((ht-.45-j.zz)*5-j.vz)*Math.min(1,5*dt)}else if(j.gv&&j.bt>.7)j.vz*=Math.pow(.04,dt);j.zz+=j.vz*dt}   // Hoehe
  const jz=.45+(j.zz||0);
  j.x+=j.vx*dt;j.y+=j.vy*dt;j.l-=dt;let hit=ML?(!j.back&&mlProjHit(j,jz))||j.l<=0:(!j.back&&wl(j.x,j.y))||j.l<=0||(j.vz!=null&&!j.gv&&(jz<.02||(!OUT&&jz>1)));
  if(j.o<0){for(const p of players)if(p.on&&p.al&&!(airZ(p)>.25&&j.t!=24)&&Math.hypot(p.x-j.x,p.y-j.y)<.4&&(!ML||Math.abs((p.z||0)-(j.zz||0))<.65)){hurtP(p,(j.d||12)*(j.dm==null?1:j.dm));hit=1}}
  else if(!j.gv)for(const e of E)if(!e.dead&&!(e.br>0)&&Math.hypot(e.x-j.x,e.y-j.y)<e.r+(j.rr||.1)&&(j.vz==null||zIn(jz,e.z||0,(e.z||0)+eH(e)))){if(j.pc){if((j.hs=j.hs||[]).includes(e.id))continue;j.hs.push(e.id);hurtE(e,j.pd,j.o);if(j.br)bribe(e,j.o);continue}if(j.pd){HITW=j.t==72?PINW:null;hurtE(e,j.pd,j.o);HITW=null}else if(j.t==4)hurtE(e,16,j.o);hit=1;break}
  if(dm&&j.o>=0)for(const q of players)if(q.on&&q.al&&q.i!==j.o&&Math.hypot(q.x-j.x,q.y-j.y)<.4&&(j.vz==null||zIn(jz,q.z||0,(q.z||0)+.9))){if(j.pd)hitP(q,j.pd*.5,j.o);else if(j.t==4)hitP(q,16,j.o);hit=1}
  if(hit&&j.bb){if(sol(j.x,j.y)){j.x-=j.vx*.06;j.y-=j.vy*.06}bigBoom(j.x,j.y,j.o);return false}   // Bilderbombe
  if(hit&&j.gf){if(sol(j.x,j.y)){j.x-=j.vx*.06;j.y-=j.vy*.06}graffiti(j.x,j.y,j.o);return false}   // Graffiti-Schuss
  if(hit&&j.mo){if(sol(j.x,j.y)){j.x-=j.vx*.06;j.y-=j.vy*.06}ZN.push({x:j.x,y:j.y,r:2.2,l:5,k:8,o:j.o,tk:0});ev(2);NJ.push({x:j.x,y:j.y,vx:0,vy:0,t:5,o:j.o,l:.35});return false}   // Molotow
  if(hit&&j.pu){if(sol(j.x,j.y)){j.x-=j.vx*.06;j.y-=j.vy*.06}ZN.push({x:j.x,y:j.y,r:2.4,l:6,k:3,o:j.o,tk:0});ev(2);return false}   // Cola-Pfuetze
  if(hit){if(j.ex||j.t==3||j.t==12||j.t==18||j.t==24)boom(j);return false}
  return true});
 J.push(...NJ);NJ=[];E=E.filter(e=>!e.dead||(e.dd||0)<.9);
}
// ---------- Audio ----------
let AC,mst,nb,muted=0,paused=0,hm=0,shk=0;const TR=[],PT=[];
// ---------- Schuss-Spuren (Tracer) in 3D ----------
// Stil je Waffe: [Kernfarbe, Leuchtfarbe r,g,b, Breite, Tempo (Felder/s), Laenge der Spur, Nachleuchten in s, Art]
const TRS={31:['#ffd0d0','255,40,40',1.6,0,0,.07,'r'],1:['#fff6d0','255,190,80',1.4,260,2.4,0],2:['#ffe6b0','255,170,70',1,280,1.6,0],3:['#fff3b8','255,175,60',1.4,300,2.6,0],7:['#ffffff','170,220,255',2,420,6,.35],
 8:['#fff0c0','255,200,90',1.8,260,2.6,.06],11:['#e8fbff','90,200,255',1.8,0,0,.15,'z'],12:['#ffffff','70,230,255',2.4,0,0,.45,'r'],13:['#ffe9a0','255,185,70',1.5,300,2.6,0],
 14:['#fff1b5','255,200,90',1.3,290,2,0],16:['#ffd480','255,150,40',1.5,320,2.6,0],
 17:['#fff0c0','255,200,90',2,270,2.8,.06],18:['#ffe6b0','255,170,70',1,270,1.5,0],19:['#fff3b8','255,175,60',1.5,300,2.6,0],20:['#ffffff','190,225,255',1.7,380,4,.2],
 21:['#ffe9a0','255,185,70',1.4,300,2.4,0],22:['#e8fbff','90,200,255',2.2,0,0,.2,'z']};
const BT=[],BS=[],CAM={px:0,py:0,dx:1,dy:0,plx:0,ply:.77};
function addTr(b,own){if(typeof goreTrace=='function')try{goreTrace(b)}catch(e){}if(BT.length>140)BT.shift();const[x,y,z,ex,ey,ez,w,o,h]=b,L=Math.hypot(ex-x,ey-y)||.01;BT.push({x,y,z,ex,ey,ez,w,own,L,t:0,h});
 if(!h&&L>.3){const k=(L-.06)/L;puff(x+(ex-x)*k,y+(ey-y)*k,ez,own?4:3,['#fff','#ffe08a','#aaa','#777'],.9,{l:.25,m:.25,s:.025})}}
function prj(wx,wy,wz){const C=CAM,ax=wx-C.px,ay=wy-C.py,inv=1/(C.plx*C.dy-C.dx*C.ply);return[inv*(C.dy*ax-C.dx*ay),inv*(-C.ply*ax+C.plx*ay),wz]}
function drawTr(){
 const seg=(q,u0,u1,c,lw,al,glow)=>{   // Stueck der Spur von u0 bis u1 (Felder ab Start) zeichnen, mit Nahebene
  const P=u=>{const f=u/q.L;return prj(q.x+(q.ex-q.x)*f,q.y+(q.ey-q.y)*f,q.z+(q.ez-q.z)*f)};let a=P(u0),b=P(u1);const NZ=.06;
  if(a[1]<NZ&&b[1]<NZ)return;if(a[1]<NZ){const t=(NZ-a[1])/(b[1]-a[1]);a=a.map((v,i)=>v+(b[i]-v)*t);u0+=(u1-u0)*t}else if(b[1]<NZ){const t=(NZ-b[1])/(a[1]-b[1]);b=b.map((v,i)=>v+(a[i]-v)*t);u1+=(u0-u1)*t}
  const S2=p=>[VW/2*(1+p[0]/p[1]),HZ+(EY-p[2])*PV/p[1]];let A=S2(a),B=S2(b);

  if(glow){x.strokeStyle='rgba('+glow+','+(al*.42).toFixed(3)+')';x.lineWidth=lw*3.6;x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke()}
  x.strokeStyle=c;x.globalAlpha=al;x.lineWidth=lw;x.beginPath();x.moveTo(A[0],A[1]);x.lineTo(B[0],B[1]);x.stroke();x.globalAlpha=1};
 x.save();x.globalCompositeOperation='lighter';x.lineCap='round';
 for(let i=BT.length-1;i>=0;i--){const q=BT[i],T=TRS[q.w];q.t+=dt;if(!T){BT.splice(i,1);continue}const[c,g,lw,v,len,hold,kind]=T;
  if(kind=='z'){if(q.t>hold){BT.splice(i,1);continue}const al=1-q.t/hold,n=Math.max(3,q.L*1.5|0);let u0=0;for(let k=1;k<=n;k++){const u1=q.L*k/n,o=k<n?(Math.random()-.5)*.35:0,sv=q.ez;q.ez=sv+o;seg(q,u0,u1,c,lw,al,g);q.ez=sv;u0=u1}continue}
  if(kind=='r'){if(q.t>hold){BT.splice(i,1);continue}const al=(1-q.t/hold)**1.5;seg(q,0,q.L,c,lw*(1+q.t*3),al,g);continue}
  const head=Math.min(q.L,q.t*v),tail=Math.max(0,q.t*v-len),done=tail>=q.L;   // Ende der Spur laeuft weiter, bis sie am Ziel ankommt -> dann weg
  if(hold){const al=Math.max(0,1-q.t/hold)*.35;if(al>0)seg(q,0,head,'rgba(220,230,255,1)',lw*.5,al,null)}
  if(!done)seg(q,tail,head,c,lw,Math.max(.35,1-q.t*6),g);
  if((done&&(!hold||q.t>hold))||q.t>2)BT.splice(i,1)}   // Sicherheit: nach 2 s immer weg
 x.restore()}
function ac(){if(!AC){AC=new AudioContext();mst=AC.createGain();mst.gain.value=.85;const c=AC.createDynamicsCompressor();mst.connect(c);c.connect(AC.destination);
 nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 if(AC.state=='suspended')AC.resume();return AC}
function tone(f0,f1,d,ty,v,dl){if(muted)return;try{ac();const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type=ty;
 o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(mst);o.start(t);o.stop(t+d+.02)}catch(e){}}
function nz(d,ty,f0,f1,v,dl,q){if(muted)return;try{ac();const t=AC.currentTime+(dl||0),s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;f.type=ty;f.Q.value=q||1;
 f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 s.connect(f);f.connect(g);g.connect(mst);s.start(t,Math.random()*.5);s.stop(t+d+.02)}catch(e){}}
function gun(w){if(typeof sfx=='function'&&sfx(w))return;switch(w){
 case 0:nz(.12,'bandpass',600,200,.25);tone(120,50,.12,'sine',.35);break;
 case 1:nz(.06,'highpass',2800,2800,.35);nz(.12,'bandpass',1500,400,.25);tone(240,55,.14,'sine',.45);break;
 case 2:nz(.5,'lowpass',4200,180,.75);nz(.07,'highpass',1800,1800,.45);tone(110,28,.4,'sine',.8);tone(60,25,.45,'sawtooth',.2);nz(.25,'bandpass',700,200,.3,.12);break;
 case 3:nz(.05,'highpass',2200,2200,.3);nz(.08,'bandpass',1300,500,.22);tone(170,70,.06,'square',.14);break;
 case 4:nz(.7,'bandpass',300,2400,.4);tone(85,30,.45,'sawtooth',.4);nz(.1,'lowpass',2500,300,.5);break;
 case 5:tone(1700,170,.14,'square',.11);tone(950,120,.22,'sine',.22);nz(.05,'highpass',5000,5000,.08);break;
 case 6:tone(50,420,.55,'sawtooth',.3);tone(320,40,.9,'square',.14,.15);nz(.9,'lowpass',3200,100,.5,.1);break
 case 7:nz(.08,'highpass',3000,3000,.4);nz(.5,'lowpass',3500,150,.6);tone(140,30,.5,'sine',.7);tone(900,200,.25,'sawtooth',.1);break
 case 8:nz(.06,'highpass',2400,2400,.35);nz(.2,'lowpass',2500,200,.5);tone(130,40,.25,'sine',.6);break
 case 9:nz(.12,'bandpass',900,600,.18,0,.7);nz(.1,'lowpass',2500,500,.15);break
 case 10:tone(150,50,.2,'sine',.5);nz(.15,'lowpass',1800,200,.4);tone(500,250,.12,'square',.1);break
 case 11:tone(1200,200,.12,'sawtooth',.14);nz(.12,'highpass',4000,4000,.15);tone(60,60,.1,'square',.1);break
 case 12:tone(2000,100,.35,'sine',.3);tone(60,300,.2,'sawtooth',.2);nz(.35,'bandpass',3000,300,.3);break}}
function click(){tone(900,650,.03,'square',.08)}
function hurtSnd(){tone(150,45,.22,'sawtooth',.4);nz(.14,'lowpass',1300,200,.4)}
function jingle(b){if(b){tone(110,95,.6,'sawtooth',.3);tone(104,88,.6,'sawtooth',.18,.15);nz(.6,'lowpass',700,90,.4)}else{tone(440,440,.1,'square',.1);tone(660,660,.16,'square',.1,.1)}}
function spark(n,c){for(let k=0;k<n;k++){const a=Math.random()*6.28,s=40+Math.random()*90;PT.push({x:VW/2,y:VH/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,g:200,l:.2+Math.random()*.2,c:c||'#fd6'})}}
function shotFx(w){shk=Math.max(shk,([0,.6,2.4,.8,2.2,.3,3.6,3,1.4,.3,1.8,.6,3.2,1,.5,1.3,.6,2.2,4,1,2,1.1,1.4,.3,1.2,.8,1.6,2.6,2,3,.6,.15][w]||0));
 if(w==23)for(let k=0;k<4;k++)PT.push({x:VM.mx+(Math.random()-.5)*10,y:VM.my+8,vx:(Math.random()-.5)*60,vy:-(90+Math.random()*120),g:-20,l:.3+Math.random()*.15,c:['#bff','#8df','#fff'][Math.random()*3|0],s:2+Math.random()*3});
 if(TRS[w]){const W=WP[w],sp=W.sp*(me.ads?(W.ads!=null?W.ads:.3):1),z=.5+(me.z||0);
  const C=CAM,d0=.55,cx=VM.mx?(2*VM.mx/VW-1):.3,sx0=C.px+(C.dx+C.plx*cx)*d0,sy0=C.py+(C.dy+C.ply*cx)*d0,sz0=EY-((VM.my||VH*.7)-HZ)*d0/PV;
  for(let k=0;k<W.n;k++){const a=me.a+(Math.random()-.5)*sp*2,rx=Math.cos(a),ry=Math.sin(a),d=hitDist(me.x,me.y,rx,ry,W,null,z,aimS(me));
   // Spur folgt dem Fadenkreuz: endet am Gegner, an der Wand, im Boden oder an der Decke
   const dd=d.d,ez=d.z;
   const fx=me.x+rx*dd,fy=me.y+ry*dd;if(Math.hypot(fx-sx0,fy-sy0)>.3)addTr([sx0,sy0,sz0,fx,fy,ez,w,id,d.h],1)}
  return}
 if(w==9)for(let k=0;k<5;k++)PT.push({x:VM.mx+(Math.random()-.5)*10,y:VM.my+10,vx:(Math.random()-.5)*50,vy:-(120+Math.random()*120),g:-10,l:.25+Math.random()*.15,c:Math.random()<.5?'#f80':'#fd3',s:3+Math.random()*3});
}
function play(k){if(k==0){hm=.15;spark(6,'#c22')}
 if(k==1){tone(380,50,.35,'sawtooth',.25);nz(.3,'lowpass',1800,150,.35)}
 else if(k==0){nz(.07,'bandpass',900,300,.3);tone(260,90,.08,'triangle',.3)}
 else if(k==2){shk=Math.max(shk,4);nz(.8,'lowpass',1500,80,.8);tone(75,22,.7,'sine',.9);tone(120,30,.5,'sawtooth',.25)}
 else if(k==3){tone(660,660,.08,'sine',.2);tone(990,990,.08,'sine',.2,.07);tone(1320,1320,.14,'sine',.2,.14)}
 else if(k==4){tone(700,260,.1,'square',.08);nz(.05,'bandpass',2000,800,.1)}
 else if(k==5){shk=Math.max(shk,3);tone(90,45,1,'sawtooth',.35);tone(70,35,1,'square',.2);nz(.9,'lowpass',900,100,.5)}
 else if(k==7){[330,392,659,523,587,784].forEach((f,i)=>tone(f,f,.11,'square',.14,i*.1))}
 else if(k==8){[392,523,659,784,659,784,1047].forEach((f,i)=>tone(f,f,i==6?.6:.14,'square',.16,i*.14));[196,262,330,392].forEach((f,i)=>tone(f,f,.5,'triangle',.2,i*.28))}
 else if(k==9){[392,370,349,330,262,196].forEach((f,i)=>tone(f,f*.97,i==5?.9:.22,'triangle',.25,i*.22))}
 else if(k==10){tone(260,980,.2,'sawtooth',.11);tone(130,620,.28,'triangle',.12);nz(.18,'bandpass',1800,600,.12)}}
function star(cx,cy,r){const n=8;for(const[rr,c]of[[r,'#fa2'],[r*.55,'#fff']]){x.fillStyle=c;x.beginPath();for(let k=0;k<n*2;k++){const a=k*Math.PI/n+performance.now()%7,d=k&1?rr*.4:rr*(.7+.3*Math.random());x.lineTo(cx+Math.cos(a)*d,cy+Math.sin(a)*d)}x.closePath();x.fill()}}
function ev(k){EV.push(k);play(k)}
function hitP(q,d,o){if(BR&&typeof brMate=='function'&&q.i!==o&&brMate(q,players[o]))return;if(BR&&o>=MAXPL&&q.i<MAXPL)d*=.6*dmg;const was=q.al;if(o!=null)q.lk=o;hurtP(q,d);if(was&&!q.al&&q.i!==o&&players[o]){players[o].sc+=1;players[o].kc=(players[o].kc|0)+1}}
// ---------- Netzwerk (WebRTC, Codes per Copy&Paste) ----------
const cfg={iceServers:[]},enc=d=>btoa(JSON.stringify(d)),dec=s=>JSON.parse(atob(s.trim()));
const waitIce=pc=>new Promise(r=>{if(pc.iceGatheringState=='complete')return r();pc.onicegatheringstatechange=()=>pc.iceGatheringState=='complete'&&r();setTimeout(r,4000)});
const rnd=(k,v)=>typeof v=='number'?Math.round(v*100)/100:v;
const ul=()=>{$('pl').textContent=players.map(p=>'P'+(p.i+1)+': '+(p.on?'verbunden':'frei')).join(' | ');$('pl2').textContent=players.map(p=>'Spieler '+(p.i+1)+': '+(p.i==0?'du':p.on?'verbunden \u2714':'frei')).join('  |  ');const n=players.filter(p=>p.on&&!p.bot).length;if($('pl3'))$('pl3').textContent=(typeof LANG!='undefined'&&LANG=='en'?'Players connected: ':'Verbundene Spieler: ')+n+' / '+MAXPL};
const HC={set t(v){for(const k of['hc','hc2','hc3'])document.getElementById(k).textContent=v}};
function hostMode(){$('m0').style.display='none';$('mh').style.display='block';ul();mkPeer()}
function joinMode(){$('m0').style.display='none';$('mj').style.display='block'}
// Platz fuer einen neuen Mitspieler: frei und nicht gerade von einem anderen Beitritt reserviert (wichtig bei 3-4 Spielern)
const rsv=Array(MAXPL).fill(0),freeSlot=()=>{const i=players.findIndex((p,i)=>i&&!p.on&&rsv[i]<Date.now());if(i>0)rsv[i]=Date.now()+20000;return i};
async function invite(){
 const slot=freeSlot();if(slot<0){alert(trs('Alle Plätze belegt'));return}
 if(pend){try{pend.pc.close()}catch(e){}rsv[pend.slot]=0}
 const pc=new RTCPeerConnection(cfg),c=pc.createDataChannel('g');pend={pc,slot};
 c.onopen=()=>{if(pend&&pend.pc===pc)pend=null;players[slot].on=true;chs[slot]=c;c.send(JSON.stringify({t:'hi',id:slot}));ul()};
 c.onmessage=e=>{const m=JSON.parse(e.data),p=players[slot];
  if(p.al&&m.c===p.rc&&(m.tp|0)===(p.tp|0)&&(BR||can(m.x,m.y,.2,ML?+m.z||0:0))){p.x=m.x;p.y=m.y}if(BR)p.pln=m.pl|0;p.a=m.a;p.ad=m.ad|0;p.pt=Math.max(-95,Math.min(95,+m.pt||0));p.z=+m.z||0;p.f=m.f;p.w=m.w;if(!story&&!BR)p.lo=(m.l|1)&ALLW;p.nm=String(m.n||"").slice(0,10);p.ch=m.h|0;p.cu=typeof m.u=='string'&&m.u.length<140&&m.u.startsWith('d1')?m.u:null;if(BR&&m.bv&&typeof brNetIn=='function')brNetIn(p,m.bv);if(m.q)p.qn=m.q;if(m.k!==p.k){p.k=m.k;if(story&&SS)SS.cf=1}};
 c.onclose=()=>{players[slot].on=false;chs[slot]=null;rsv[slot]=0;ul()};
 await pc.setLocalDescription(await pc.createOffer());await waitIce(pc);$('oc').value=enc(pc.localDescription);
}
async function accept(){if(!pend){alert(trs('Erst auf „Mitspieler einladen“ klicken.'));return}try{await pend.pc.setRemoteDescription(dec($('ia').value));$('ia').value=''}catch(e){alert('Fehler: '+e.message)}}
async function join(){
 try{
  const pc=new RTCPeerConnection(cfg);
  pc.ondatachannel=e=>{ch=e.channel;ch.onmessage=ev=>{const m=JSON.parse(ev.data);
   if(m.t=='hi'){id=m.id;me={x:0,y:0,a:0,w:firstW(LO|1),lo:LO|1,f:0,rc:-1};mode=2;$('m').style.display='none';
    setInterval(()=>{if(ch.readyState=='open')ch.send(JSON.stringify({bv:(BR||(typeof brIsle=='function'&&brIsle()))&&typeof brNetOut=='function'?brNetOut():0,u:MYCU||0,pl:me.pln?1:0,x:me.x,y:me.y,a:me.a,f:me.f,w:me.w,c:me.rc,l:me.lo,n:$('nm').value.slice(0,10),h:myCh,k:me.k|0,z:me.z||0,q:me.qn|0,tp:me.tp|0,ad:me.ads|0,pt:me.pt||0},rnd))},33)}
   else if(m.t=='s'){S=m;if(typeof brMsg=='function')brMsg(m);if(ML&&m.gb)mlSync(m.gb);(m.ev||[]).forEach(play);for(const b of m.b||[])if(b[7]!==id)addTr(b,0)}};ch.onclose=()=>lost=1};
  await pc.setRemoteDescription(dec($('ic').value));await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc);
  $('oc2').value=enc(pc.localDescription);
 }catch(e){alert('Fehler: '+e.message)}
}
// Verbindungswege: STUN findet die eigene Adresse, TURN leitet die Daten weiter, wenn keine direkte Verbindung klappt
// (Handy-Netz, Firmen-/Schul-WLAN, manche Router). Eigener TURN-Zugang: js/turn-config.js
const ICE0=[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'},
 {urls:['turn:eu-0.turn.peerjs.com:3478','turn:us-0.turn.peerjs.com:3478'],username:'peerjs',credential:'peerjsp'}];
let ICE=null,ICEP=null;
function iceLoad(){if(ICE)return Promise.resolve(ICE);if(ICEP)return ICEP;
 ICEP=(async()=>{let L=ICE0.slice();
  try{const T=typeof TURN_CFG!='undefined'?TURN_CFG:null;
   if(T&&T.app&&T.key){const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),5000);
    const r=await fetch('https://'+T.app+'.metered.live/api/v1/turn/credentials?apiKey='+encodeURIComponent(T.key),{signal:ctl.signal});clearTimeout(tm);
    const a=await r.json();if(Array.isArray(a)&&a.length)L=a.concat(L)}
   if(T&&Array.isArray(T.servers))L=T.servers.concat(L)}catch(e){console.warn('TURN',e)}
  ICE=L;return L})();
 return ICEP}
const peerOpts=()=>({config:{iceServers:ICE||ICE0}});
async function mkPeer(){await iceLoad();
 if(typeof Peer=='undefined'){HC.t='(offline)';return}
 const A='ABCDEFGHJKLMNPQRSTUVWXYZ',code=[0,1,2,3].map(()=>A[Math.random()*A.length|0]).join('');
 const pr=new Peer('HFL-'+code,peerOpts());
 pr.on('open',()=>{hostCode=code;HC.t=code});
 pr.on('connection',hostConn);pr.on('disconnected',()=>{HC.t='...';setTimeout(()=>{try{if(!pr.destroyed)pr.reconnect()}catch(e){}},2500)});
 pr.on('error',e=>{if(e.type=='unavailable-id')mkPeer();else HC.t='Fehler: '+e.type});
}
function hostConn(c){
 const slot=freeSlot();
 if(slot<0){c.on('open',()=>{c.send(JSON.stringify({t:'full'}));setTimeout(()=>c.close(),300)});return}
 c.on('open',()=>{players[slot].on=true;chs[slot]=c;c.send(JSON.stringify({t:'hi',id:slot}));ul()});
 c.on('data',d=>{const m=JSON.parse(d),p=players[slot];
  if(p.al&&m.c===p.rc&&(m.tp|0)===(p.tp|0)&&(BR||can(m.x,m.y,.2,ML?+m.z||0:0))){p.x=m.x;p.y=m.y}if(BR)p.pln=m.pl|0;p.a=m.a;p.ad=m.ad|0;p.pt=Math.max(-95,Math.min(95,+m.pt||0));p.z=+m.z||0;p.f=m.f;p.w=m.w;if(!story&&!BR)p.lo=(m.l|1)&ALLW;p.nm=String(m.n||"").slice(0,10);p.ch=m.h|0;p.cu=typeof m.u=='string'&&m.u.length<140&&m.u.startsWith('d1')?m.u:null;if(BR&&m.bv&&typeof brNetIn=='function')brNetIn(p,m.bv);if(m.q)p.qn=m.q;if(m.k!==p.k){p.k=m.k;if(story&&SS)SS.cf=1}});
 c.on('close',()=>{players[slot].on=false;chs[slot]=null;rsv[slot]=0;ul()});
}
function onNet(m){
 if(m.t=='hi'&&!mode){id=m.id;me={x:0,y:0,a:0,w:firstW(LO|1),lo:LO|1,f:0,rc:-1};mode=2;$('m').style.display='none';
  setInterval(()=>{if(ch.open)ch.send(JSON.stringify({bv:(BR||(typeof brIsle=='function'&&brIsle()))&&typeof brNetOut=='function'?brNetOut():0,u:MYCU||0,pl:me.pln?1:0,x:me.x,y:me.y,a:me.a,f:me.f,w:me.w,c:me.rc,l:me.lo,n:$('nm').value.slice(0,10),h:myCh,k:me.k|0,z:me.z||0,q:me.qn|0,tp:me.tp|0,ad:me.ads|0,pt:me.pt||0},rnd))},33)}
 else if(m.t=='s'){S=m;if(typeof brMsg=='function')brMsg(m);if(ML&&m.gb)mlSync(m.gb);(m.ev||[]).forEach(play);for(const b of m.b||[])if(b[7]!==id)addTr(b,0)}else if(m.t=='full')$('js2').textContent='Spiel ist voll';
}
async function joinCode(tries){
 tries=tries||0;if(JOINPR&&!JOINPR.destroyed&&!tries)try{JOINPR.destroy()}catch(e){}
 const raw=$('jc').value.toUpperCase().replace(/[^A-Z]/g,''),code=raw.slice(-4),st=$('js2');
 if(raw.length<4){st.textContent='Bitte den 4-stelligen Raum-Code eingeben';return}
 if(typeof Peer=='undefined'){st.textContent='Bibliothek nicht geladen (kein Internet?) - nutze die manuellen Codes';return}
 st.textContent='Verbinde mit Raum '+code+'...';
 await iceLoad();
 const pr=new Peer(peerOpts());JOINPR=pr;
 pr.on('open',()=>{const c=pr.connect('HFL-'+code,{reliable:true});ch=c;
  c.on('open',()=>{st.textContent='Verbunden, warte auf Start...'});
  c.on('data',d=>onNet(JSON.parse(d)));c.on('close',()=>{if(mode)lost=1});
  c.on('error',e=>{st.textContent='Verbindungsfehler: '+e.type});
  setTimeout(()=>{if(!c.open&&!mode&&JOINPR===pr)st.textContent='Raum gefunden, aber noch keine Datenverbindung (Firewall/Netz?). Es wird weiter versucht...'},9000);
  // haengt die Verbindung, einmal komplett neu aufbauen (neue Wege, neue Relay-Zugaenge)
  setTimeout(()=>{if(!c.open&&!mode&&JOINPR===pr){if(tries<1){try{pr.destroy()}catch(e){}joinCode(tries+1)}
   else st.textContent='Keine Verbindung zum Raum '+code+'. Meist liegt es am Netz: Handy-Daten, Schul- oder Firmen-WLAN blockieren direkte Verbindungen. Probiert es in einem normalen WLAN zu Hause, oder schaltet beim Host das WLAN aus und nutzt Handy-Daten bzw. umgekehrt.'}},22000)});
 pr.on('error',e=>{
  if(e.type=='peer-unavailable'){
   if(tries<3){st.textContent='Raum '+code+' nicht gefunden, neuer Versuch...';pr.destroy();setTimeout(()=>joinCode(tries+1),2000)}
   else st.textContent='Raum '+code+' nicht gefunden. Der Host muss zuerst auf "Host / Solo" geklickt haben und seinen Code sehen. Code und Internet bei beiden prüfen.'}
  else st.textContent='Fehler: '+e.type+' '+(e.message||'')});
}
function startBR(){$('gm').value='4';try{$('df').value=String(localStorage.hfBrDif!=null?+localStorage.hfBrDif:1)}catch(e){}try{BRTS=+(localStorage.hfBrTeam||1)||1}catch(e){BRTS=1}startGame()}
function startGame(){if(typeof CAMO!='undefined')CAMO=null;if(typeof BRI!='undefined'&&+$('mp').value===BRI&&$('gm').value!='4'&&$('gm').value!='1')$('gm').value='2';loadMap(+$('mp').value);if(typeof brVehInit=='function')if(cur===BRI)brVehInit();else{BRV=[];BRD.car=null;BRD.pas=null;brEngine(false)}const D=+$('df').value;dif=[.7,1,1.5][D];dmg=[.6,1,1.4][D];dm=+$('gm').value;SBX=dm==2?1:0;if(SBX){dm=0;wave=0;waitT=1e9;E=[]}GG=dm==3?1:0;if(GG){dm=0;ggReset()}BR=0;players.length=MAXPL;const brm=dm==4;if(brm)dm=1;if(dm)dmg=1;players[0].nm=$('nm').value.slice(0,10);players[0].lo=LO|1;players[0].w=firstW(LO|1);players[0].ch=myCh;players[0].cu=MYCU;if(typeof achGameStart=='function')achGameStart();story=0;mode=1;if(brm)brStart();else if(typeof BRI!='undefined'&&cur===BRI){const c=spawnSpot(players[0]);players[0].x=c[0];players[0].y=c[1];players[0].z=c[2]||0;players[0].lx=c[0];players[0].ly=c[1];players[0].a=Math.atan2(N/2-c[1],N/2-c[0])}$('m').style.display='none';cv.requestPointerLock()}
// ---------- Eingabe ----------
$('mf').onchange=e=>{const f=e.target.files[0];if(!f)return;BG.src=URL.createObjectURL(f);BG.play().catch(()=>{})};
// Lautstaerke hoergerecht: der Regler wirkt quadratisch, so ist er auch bei leisen Werten fein einstellbar
const volCurve=v=>Math.pow(Math.max(0,Math.min(100,+v||0))/100,2);
function volLbl(){for(const[id,lb]of[['sv','svv'],['mv','mvv'],['pm-sv','pm-svv'],['pm-mv','pm-mvv']]){const r=$(id),l=$(lb);if(r&&l)l.textContent=(r.value|0)+' %'}}
const bgVol=()=>{BG.volume=Math.min(1,volCurve($('mv').value)*(story||(S&&S.st)?2.2:1));volLbl()};$('mv').oninput=bgVol;
let LO=(()=>{try{return +localStorage.hfInv||3}catch(e){return 3}})()|3;   // freigeschaltete Waffen (Bitmaske), kommt aus dem Case-Shop (js/shop.js)
function tab(n){for(let i=0;i<3;i++){$('t'+i).style.display=i==n?'block':'none';$('tb'+i).className='tab'+(i==n?' on':'')}}
const ky={};let KBW=0;   // KBW: gerade wird eine Taste neu belegt
addEventListener('keydown',e=>{ky[e.code]=1;if(/^Digit[1-9]$/.test(e.code)&&mode){const L=owned(me.lo||63),k=+e.code[5]-1;if(L[k]!==undefined)me.w=L[k]}const fe=document.activeElement,inUI=fe&&/^(INPUT|SELECT|TEXTAREA|BUTTON)$/.test(fe.tagName)&&(!mode||pmOpen);if(!inUI&&(e.code.startsWith('Arrow')||e.code=='Space'||(mode&&e.code==KB.jump)))e.preventDefault()});
addEventListener('keyup',e=>ky[e.code]=0);
addEventListener('keydown',e=>{if(pmOpen||document.activeElement&&document.activeElement.tagName=='INPUT'&&!mode)return;if(KBW)return;if(e.code==KB.ult&&mode)me.qn=(me.qn|0)+1;if(e.code==KB.map)mapCycle();if(e.code==KB.mute){muted^=1;BG.muted=!!muted}if(e.code==KB.pause&&mode==1)paused^=1});
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){const s2=SENS*(1-.45*VM.ak);me.a+=e.movementX*.0025*s2;me.pt=Math.max(-95,Math.min(95,(me.pt||0)-e.movementY*.3*s2))}});
addEventListener('mousedown',e=>{if(!mode||pmOpen||(typeof sbOpen!='undefined'&&sbOpen))return;if(document.pointerLockElement===cv){if(e.button==2)me.ads=1;else me.f=1}else cv.requestPointerLock()});
addEventListener('contextmenu',e=>{if(mode)e.preventDefault()});
addEventListener('mouseup',e=>{if(e.button==2)me.ads=0;else me.f=0});
addEventListener('wheel',e=>{if(mode&&!pmOpen){const L=owned(me.lo||63),k=Math.max(0,L.indexOf(me.w));me.w=L[(k+(e.deltaY>0?1:L.length-1))%L.length]}});
// ---------- Controller (Gamepad) ----------
// Linker Stick laufen, rechter Stick drehen/hoch-runter schauen, A springen, RT schiessen, LT/L3 rennen, RB/LB oder Steuerkreuz Waffe, A weiter, Y Minimap, Start Pause
const TC={f:0,s:0,run:0,jump:0,on:0};   // Touch-Steuerung (js/touch.js)
const GP={f:0,s:0,t:0,l:0,jump:0,run:0,on:0,fr:0,b:[],pad:null};
function padRumble(){try{const a=GP.pad&&GP.pad.vibrationActuator;if(a&&a.playEffect)a.playEffect('dual-rumble',{duration:140,strongMagnitude:.6,weakMagnitude:.4})}catch(e){}}
function padPoll(){
 let g=null;try{for(const q of navigator.getGamepads())if(q&&q.connected){g=q;break}}catch(e){}
 GP.pad=g;if(!g||pmOpen){GP.f=GP.s=GP.t=GP.l=GP.jump=GP.run=0;if(pmOpen&&me.f)me.f=0;return}
 const dz=v=>{v=v||0;return Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82},B=i=>{const q=g.buttons[i];return q&&(q.pressed||q.value>.4)?1:0},hit=i=>B(i)&&!GP.b[i];
 const rx=dz(g.axes[2]);GP.s=dz(g.axes[0]);GP.f=-dz(g.axes[1]);GP.t=rx*(.35+.65*Math.abs(rx));GP.run=B(10);{const ad=B(6);if(ad!==GP.ad){GP.ad=ad;me.ads=ad}}GP.l=dz(g.axes[3]);GP.jump=B(0);
 if(GP.s||GP.f||GP.t||g.buttons.some((q,i)=>B(i)))GP.on=1;
 const fr=B(7);if(fr!==GP.fr){GP.fr=fr;me.f=fr}
 const sw=d=>{const L=owned(me.lo||63),k=Math.max(0,L.indexOf(me.w));me.w=L[(k+d+L.length)%L.length]};
 if(hit(5)||hit(15))sw(1);if(hit(4)||hit(14))sw(-1);
 if(hit(0)||(hit(7)&&S&&S.st&&S.st.ph!='play'&&S.st.ph!='clear'))storyConfirm();
 if(hit(3))mapCycle();if(hit(2))me.qn=(me.qn|0)+1;if(hit(9)){for(let i=0;i<17;i++)GP.b[i]=B(i);gameMenu(1,1);return}
 for(let i=0;i<17;i++)GP.b[i]=B(i);
}
addEventListener('gamepadconnected',()=>{GP.on=1});
// ---------- Lokaler Spieler ----------
function local(){
 const P=S.p[id];if(!P)return;
 if(typeof brRecv=='function')brRecv();
 if(S.gg)ggClient(P,dt);
 if(typeof statTick=='function')statTick(P,dt);
 if(typeof achTick=='function')achTick(P,dt);
 if(mode==2&&P.rc!==me.rc){if(me.rc>=0)me.a=Math.atan2(N/2-P.y,N/2-P.x);me.rc=P.rc;me.x=P.x;me.y=P.y;me.z=P.z||0;me.vz=0;me.pt=0;if(!S.st)me.w=firstW(me.lo)}
 if(S.st){if(mode==2)me.lo=P.lo;if(!(me.lo>>me.w&1))me.w=1}
 if(mode==2)for(const j of S.j)if(j.t!=5){j.x+=j.vx*dt;j.y+=j.vy*dt;if(j.vz)j.zz=(j.zz||0)+j.vz*dt}   // Geschosse zwischen zwei Updates weiterfliegen lassen
 if(mode==2&&(P.tp|0)!==(me.tp|0)){me.tp=P.tp|0;me.x=P.x;me.y=P.y}
 if(P.al&&P.hp>lastHp+15&&lastHp>0)healFl=.4;
 shopTick(P);   // Punkte -> Shop-Coins
 if(P.hp<lastHp){padRumble();hurtFl=.3;hurtSnd();shk=Math.max(shk,2.5)}lastHp=P.hp;
 hm-=dt;shk=Math.max(0,shk-dt*14);fl-=dt;rec=Math.max(0,rec-dt*6);hurtFl-=dt;lc-=dt;landT=Math.max(0,landT-dt*5);flameTick(dt);
 {const wk=S.st?S.st.lv*1e3+S.st.wv+(S.st.boss?500:0):S.wv;if(wk!==lastWv){lastWv=wk;if(S.st?S.st.ph=='play'&&S.st.wv>0:S.wv>0){bn=3.5;jingle(S.st?S.st.boss:S.wv%5==0)}}}bn-=dt;
 if(BR&&!pmOpen&&brLocal(P))return;
 if(!BR&&!pmOpen&&typeof brIsle=='function'&&brIsle()&&brDrive(P))return;
 if(!P.al||pmOpen||(S.st&&S.st.ph!='play'&&S.st.ph!='clear'))return;
 me.a+=((ky.ArrowRight?1:0)-(ky.ArrowLeft?1:0))*2.5*dt+GP.t*3.3*SENS*(1-.45*VM.ak)*dt;
 me.pt=Math.max(-95,Math.min(95,(me.pt||0)+((ky.PageUp?1:0)-(ky.PageDown?1:0))*140*dt-GP.l*150*SENS*dt));
 if((TOUCH||GP.pad)&&(me.f||me.ads)&&P.al)vAssist(dt);   // Handy/Controller: Hoehe sanft auf Gegner im Fadenkreuz ziehen
 const f=(ky[KB.fw]||ky.ArrowUp?1:0)-(ky[KB.bk]||ky.ArrowDown?1:0)+GP.f+TC.f,sd=(ky[KB.rt]?1:0)-(ky[KB.lf]?1:0)+GP.s+TC.s,c=Math.cos(me.a),s=Math.sin(me.a);
 let vx=c*f-s*sd,vy=s*f+c*sd;const l=Math.hypot(vx,vy);if(l>1){vx/=l;vy/=l}
 const V=(ky[KB.run]||GP.run||TC.run?5:3.4)*(P.ua>0&&P.uk==4?1.45:1)*(me.ads&&me.w?.62:1)*(BR&&brAir()?1.6:1)*(BR&&P.dn?.3:1);bob+=l>0&&!(me.z>0)?dt*(V>4?13:9):0;const cx2=me.pad&&me.z>0?me.pad.x:0,cy2=me.pad&&me.z>0?me.pad.y:0,nx=me.x+(vx*V+cx2)*dt,ny=me.y+(vy*V+cy2)*dt;const mz=me.z||0,fr=can(me.x,me.y,.25,mz);if(can(nx,me.y,.25,mz)||(!fr&&can(nx,me.y,.1,mz,.6)))me.x=nx;if(can(me.x,ny,.25,mz)||(!fr&&can(me.x,ny,.1,mz,.6)))me.y=ny;
 if(l>0&&me.x===nx-(vx*V+cx2)*dt&&me.y===ny-(vy*V+cy2)*dt){const ox=me.x,oy=me.y;for(const r of[.6,-.6,1.15,-1.15]){const c3=Math.cos(r),s3=Math.sin(r),qx=ox+(vx*c3-vy*s3)*V*dt*.8,qy=oy+(vx*s3+vy*c3)*V*dt*.8;if(can(qx,qy,.25,mz)){me.x=qx;me.y=qy;break}}}   // Rutschhilfe an Ecken und Kanten
 // Notausgang: will man laufen, kommt aber in keine Richtung weg (eingeklemmt), nach 0,7 s an die naechste freie Stelle setzen
 if(l>0){const z0=me.z||0;let any=false;for(let d=0;d<8&&!any;d++){const a=d*Math.PI/4,qx=me.x+Math.cos(a)*.12,qy=me.y+Math.sin(a)*.12;if(can(qx,qy,.2,z0)||can(qx,qy,.1,z0,.6)||can(qx,qy,.2,z0+MLSTEP*.9))any=true}
  stuckT=any?0:stuckT+dt;if(stuckT>.7){stuckT=0;const sp=freeSpot(me.x,me.y,z0);if(sp){me.x=sp[0];me.y=sp[1];me.z=sp[2];me.vz=0}}}else stuckT=0;
 // Springen (Leertaste / A): ueber Geschosse am Boden kommt man so drueber
 const gz=groundAt(me.x,me.y,me.z||0),onG=!(me.vz>0)&&(me.z||0)<=gz+.001;   // steht auf Strasse oder Dach
 if(onG&&gz>(me.z||0)&&(!ML||can(me.x,me.y,.25,gz)||!can(me.x,me.y,.25,me.z||0)))me.z=gz;   // Stufe hoch (nur wenn der Kopf oben Platz hat: sonst klemmt man an Treppenecken unter der Decke fest)
 const pk=ML?(onG?mlPadAt(me.x,me.y,me.z||0):0):(OUT&&!(me.z>0)&&!(me.vz>0)&&FG[(me.y|0)*N+(me.x|0)]==8?1:0);
 if(pk){const pv=pk>2?8.4:pk>1?6.2:3.4;me.vz=pk>2?8.6:pk>1?7.2:5.6;me.pad={x:Math.cos(me.a)*pv,y:Math.sin(me.a)*pv};shk=Math.max(shk,1.5);tone(160,900,.4,'sawtooth',.12);tone(320,1500,.35,'triangle',.1);nz(.3,'highpass',1200,4000,.1)}   // Sprungfeld
 if((ky[KB.jump]||GP.jump||TC.jump)&&onG){me.vz=3.1;tone(200,340,.1,'triangle',.07)}
 if((me.z>0&&!onG)||me.vz>0){const v0=me.vz||0;me.vz=v0-9.8*dt;if(BR)me.vz=brGlide(me.vz);const zo=me.z||0;me.z=zo+me.vz*dt;if(ML&&me.vz>0){const cz=mlCeilAt(me.x,me.y,zo,.15);if(me.z+.9>cz){me.z=Math.max(zo,cz-.9);me.vz=0}}const g2=groundAt(me.x,me.y,Math.max(me.z,(me.z||0)-me.vz*dt));
  if(me.z<=g2){if(me.pad&&g2<=0)shk=Math.max(shk,2);me.z=g2;if(v0<-1.2){landT=1;nz(.06,'lowpass',500,150,.12)}me.vz=0;me.pad=null}}
 if(me.f&&lc<=0){const w=WP[me.w];if(w.su&&!(P.spn>=.98)){lc=.1;tone(70+(P.spn||0)*260,120+(P.spn||0)*420,.1,'sawtooth',.045)}
  else if(!w.am||P.am[me.w]>0){lc=w.cd*(P.ua>0&&P.uk==1?.62:1);fl=.08;rec=1;gun(me.w);shotFx(me.w);if(WP[me.w].bu)for(let k=1;k<WP[me.w].bu;k++)setTimeout(()=>{if(me.w==21){gun(21);shotFx(21);fl=.08;rec=1}},70*k);me.pt=Math.min(95,(me.pt||0)+(WKICK[me.w]||0)*.06*(me.ads?.5:1))}else{lc=.3;click()}}
}
// ---------- Rendering ----------
const TX=[0,1,2,3,4].map(t=>{if(!t)return 0;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),R=Math.random;
 if(t==1){ // Ziegel
  g.fillStyle='#2a1612';g.fillRect(0,0,64,64);for(let r=0;r<8;r++)for(let k=-1;k<4;k++){const a=k*16+(r&1?8:0),v=R();g.fillStyle=v<.3?'#7c4030':v<.6?'#8f4c39':v<.85?'#9c5741':'#6d3628';g.fillRect(a+1,r*8+1,15,7);g.fillStyle='#ffffff1c';g.fillRect(a+1,r*8+1,15,1);g.fillStyle='#00000038';g.fillRect(a+1,r*8+7,15,1)}}
 if(t==2){ // Metallplatten
  const q=g.createLinearGradient(0,0,64,64);q.addColorStop(0,'#566b80');q.addColorStop(1,'#34455a');g.fillStyle=q;g.fillRect(0,0,64,64);g.strokeStyle='#17202b';g.lineWidth=2;g.strokeRect(1,1,62,62);g.strokeRect(8,8,48,48);
  g.fillStyle='#ffffff22';g.fillRect(2,2,60,1);g.fillRect(9,9,46,1);g.fillStyle='#0b1118';g.fillRect(12,26,40,10);g.fillStyle='#7fd0ff';g.fillRect(14,28,36,6);g.fillStyle='#dff4ff';g.fillRect(14,28,36,1);
  g.fillStyle='#9fb2c6';for(const[a,b]of[[4,4],[58,4],[4,58],[58,58],[31,4],[31,58]]){g.fillRect(a-1,b-1,3,3);g.fillStyle='#17202b';g.fillRect(a,b+1,2,1);g.fillStyle='#9fb2c6'}
  g.fillStyle='#f6c945';for(let k=0;k<5;k++){g.beginPath();g.moveTo(10+k*10,54);g.lineTo(15+k*10,54);g.lineTo(11+k*10,48);g.lineTo(6+k*10,48);g.fill()}}
 if(t==3){ // bemooste Steinquader
  g.fillStyle='#1f2a1d';g.fillRect(0,0,64,64);for(const[a,b,w,h]of[[0,0,30,20],[32,0,32,20],[0,22,18,20],[20,22,26,20],[48,22,16,20],[0,44,34,20],[36,44,28,20]]){const v=R();g.fillStyle=v<.4?'#4a6646':v<.75?'#557350':'#3f5a3c';g.fillRect(a+1,b+1,w-1,h-1);g.fillStyle='#ffffff18';g.fillRect(a+1,b+1,w-1,1);g.fillStyle='#00000030';g.fillRect(a+1,b+h-1,w-1,1)}
  for(let k=0;k<70;k++){g.fillStyle=R()<.5?'#6f9a3e':'#86b24a';g.fillRect(R()*64|0,(R()*R()*64)|0,2+(R()*3|0),1+(R()*2|0))}}
 if(t==4){ // Hoellenstein mit gluehenden Rissen
  g.fillStyle='#3d100c';g.fillRect(0,0,64,64);for(let k=0;k<40;k++){g.fillStyle=R()<.5?'#5a1a14':'#2c0b08';g.fillRect(R()*64|0,R()*64|0,6+R()*8,4+R()*6)}
  for(const[c,w]of[['#ff5a00',3],['#ffd04a',1]]){g.strokeStyle=c;g.lineWidth=w;g.globalAlpha=w>1?.55:1;for(let k=0;k<5;k++){g.beginPath();let a=(k*13+7)%64,b=0;g.moveTo(a,b);for(let s=0;s<7;s++){a+=((k*7+s*5)%15)-7;b+=10;g.lineTo(a,b)}g.stroke()}}g.globalAlpha=1}
 for(let k=0;k<300;k++){g.fillStyle=R()<.5?'#0003':'#fff1';g.fillRect(R()*64|0,R()*64|0,1+(R()*2|0),1)}
 return c});
const FI=XW.createImageData(VW,VH),F32=new Uint32Array(FI.data.buffer);
const LVN=12;
function lvls(d){const L=[];for(let l=0;l<LVN;l++){const k=.1+.9*l/(LVN-1),a=new Uint32Array(4096);for(let i=0;i<4096;i++)a[i]=0xff000000|(d[i*4+2]*k|0)<<16|(d[i*4+1]*k|0)<<8|(d[i*4]*k|0);L.push(a)}return L}
// Boden und Decke der Innenkarten: Fliesen bzw. Deckenplatten mit Lampen in den Farben der Karte
function planeTex(){
 const rgb=c=>'rgb('+c.map(v=>Math.min(255,v*1.3|0)).join(',')+')',mk=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);return lvls(g.getImageData(0,0,64,64).data)},F=th.f,C=th.c;
 PLT={f:mk(g=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const a=i*32,b=j*32;g.fillStyle=rgb((i+j)&1?F[1]:F[0]);g.fillRect(a,b,32,32);g.fillStyle='#fff2';g.fillRect(a+1,b+1,30,1);g.fillRect(a+1,b+1,1,30);g.fillStyle='#0004';g.fillRect(a+1,b+30,30,1);g.fillRect(a+30,b+1,1,30)}
   g.fillStyle=rgb(F[2]);for(const k of[0,32]){g.fillRect(k,0,1,64);g.fillRect(0,k,64,1)}
   for(let k=0;k<420;k++){g.fillStyle=Math.random()<.5?'#0002':'#fff1';g.fillRect(Math.random()*64|0,Math.random()*64|0,1+(Math.random()*2|0),1)}
   g.strokeStyle='#0005';g.lineWidth=1;for(let k=0;k<3;k++){g.beginPath();let a=Math.random()*64,b=Math.random()*64;g.moveTo(a,b);for(let s=0;s<4;s++){a+=Math.random()*12-6;b+=Math.random()*12-6;g.lineTo(a,b)}g.stroke()}}),
  c:mk(g=>{g.fillStyle=rgb(C[0]);g.fillRect(0,0,64,64);g.fillStyle=rgb(C[1]);g.fillRect(3,3,58,58);g.fillStyle=rgb(C[2]);g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);g.fillRect(31,3,2,58);
   g.fillStyle='#fff3';for(const[a,b]of[[5,5],[57,5],[5,57],[57,57]])g.fillRect(a,b,2,2);
   g.fillStyle='#fff6';g.fillRect(11,25,12,14);g.fillStyle='#fffd';g.fillRect(13,27,8,10);
   for(let k=0;k<260;k++){g.fillStyle=Math.random()<.5?'#0002':'#fff1';g.fillRect(Math.random()*64|0,Math.random()*64|0,2,1)}})};
}
// Boden, Decke und Himmel. HZ = Horizontlinie (Hoch-/Runterschauen), EY = Augenhoehe (Springen)
function planes(px,py,dx,dy,plx,ply,ang){
 if(!OUT&&!PLT)planeTex();
 const hz=Math.max(0,Math.min(VH,Math.round(HZ)));
 for(let y=0;y<VH;y++){
  const ro=y*VW;let rd,T=null;
  if(y>hz)rd=EY*PV/(y-hz);else if(y<hz&&!OUT)rd=(1-EY)*PV/(hz-y);else{if(!OUT||y==hz)F32.fill(0xff000000,ro,ro+VW);continue}
  const lv=Math.max(0,Math.min(LVN-1,(LVN*1.15/(1+rd*FOG*1.6))|0));
  let fx=px+(dx-plx)*rd,fy=py+(dy-ply)*rd;const sx=2*plx*rd/VW,sy=2*ply*rd/VW;
  if(GQ==0){const sx2=sx*2,sy2=sy*2;let v;   // Grafik niedrig: Boden nur jedes zweite Pixel berechnen
   if(OUT){const nl=LMI?Math.min(lv,NTC*LVN|0):lv;for(let i=0;i<VW;i+=2){const ix=Math.floor(fx),iy=Math.floor(fy),ok=ix>=0&&iy>=0&&ix<N&&iy<N,ft=ok?FG[iy*N+ix]:4,l=LMI&&ok?Math.min(LVN-1,nl+LMI[((fy*LMR)|0)*LMW+((fx*LMR)|0)]):nl;
    v=FT[ft][l][(((fy-iy)*64)&63)*64+(((fx-ix)*64)&63)];F32[ro+i]=v;F32[ro+i+1]=v;fx+=sx2;fy+=sy2}}
   else{T=(y>hz?PLT.f:PLT.c)[lv];for(let i=0;i<VW;i+=2){v=T[((fy*64)&63)*64+((fx*64)&63)];F32[ro+i]=v;F32[ro+i+1]=v;fx+=sx2;fy+=sy2}}continue}
  if(OUT&&LMI){const nl=Math.min(lv,NTC*LVN|0);for(let i=0;i<VW;i++){const ix=Math.floor(fx),iy=Math.floor(fy),ok=ix>=0&&iy>=0&&ix<N&&iy<N,ft=ok?FG[iy*N+ix]:4,l=ok?Math.min(LVN-1,nl+LMI[((fy*LMR)|0)*LMW+((fx*LMR)|0)]):nl;
    F32[ro+i]=FT[ft][l][(((fy-iy)*64)&63)*64+(((fx-ix)*64)&63)];fx+=sx;fy+=sy}}
  else if(OUT){for(let i=0;i<VW;i++){const ix=Math.floor(fx),iy=Math.floor(fy),ft=ix>=0&&iy>=0&&ix<N&&iy<N?FG[iy*N+ix]:4;
    F32[ro+i]=FT[ft][lv][(((fy-iy)*64)&63)*64+(((fx-ix)*64)&63)];fx+=sx;fy+=sy}}
  else{T=(y>hz?PLT.f:PLT.c)[lv];for(let i=0;i<VW;i++){F32[ro+i]=T[((fy*64)&63)*64+((fx*64)&63)];fx+=sx;fy+=sy}}
 }
 x.putImageData(FI,0,0);
 if(OUT){const sk=SKYS[OUT.sky],W2=SKYW/ZF,o=(((ang/(2*Math.PI))%1+1)%1)*W2|0;x.save();x.beginPath();x.rect(0,0,VW,hz);x.clip();x.drawImage(sk,-o,hz-VH,W2,VH);x.drawImage(sk,W2-o,hz-VH,W2,VH);x.restore()}
}
// ---------- Aussenkarten: hohe Fassaden, Boden-Texturen, Himmel ----------
const WH={5:3,6:3,8:2.5,9:2.5,10:2.5,11:2.5},TXE={};
(function(){
 const mk=(h,f)=>{const c=document.createElement('canvas');c.width=64;c.height=h;f(c.getContext('2d'));return c};
 const brick=(g,h)=>{g.fillStyle='#6a3a30';g.fillRect(0,0,64,h);
  for(let r=0;r<h/4;r++)for(let k=0;k<5;k++){const v=Math.random();g.fillStyle=v<.25?'#5a2f27':v<.5?'#74423a':v<.75?'#633630':'#7c4a3e';g.fillRect(((r&1)*8+k*16)%64,r*4,15,3)}
  g.fillStyle='#3a211c';for(let r=0;r<h/4;r++)g.fillRect(0,r*4+3,64,1)};
 const win=(g,y,a,w,hh)=>{g.fillStyle='#f1f0ea';g.fillRect(a,y,w,hh);g.fillStyle='#2b3a4c';g.fillRect(a+3,y+3,w-6,hh-6);g.fillStyle='#7fa1c4';g.fillRect(a+4,y+4,(w-8)/2-1,5);
  g.fillStyle='#f1f0ea';g.fillRect(a+w/2-1,y,2,hh);g.fillRect(a,y+hh*.38|0,w,2);g.fillStyle='#d7d5cc';g.fillRect(a-1,y+hh,w+2,2)};
 const fac=door=>mk(192,g=>{brick(g,192);g.fillStyle='#2e1a16';g.fillRect(0,0,64,5);g.fillStyle='#4a2a24';g.fillRect(0,5,64,2);
  win(g,18,14,36,34);win(g,80,14,36,34);
  if(door){g.fillStyle='#d9d7cf';g.fillRect(16,134,32,58);g.fillStyle='#23402e';g.fillRect(20,140,24,52);g.fillStyle='#35604a';g.fillRect(23,144,8,18);g.fillRect(33,144,8,18);g.fillStyle='#cb9';g.fillRect(40,168,2,3);
   g.fillStyle='#c9c7be';g.fillRect(12,130,40,5);g.fillStyle='#fff';g.fillRect(50,146,10,10);g.fillStyle='#124';g.font='bold 9px monospace';g.fillText('7',52,154)}
  else win(g,142,14,36,32);
  g.fillStyle='#4b4640';g.fillRect(0,184,64,8)});
 TX[5]=fac(0);TX[6]=fac(1);
 // Tribuene mit Publikum
 TX[8]=mk(128,g=>{g.fillStyle='#120c1c';g.fillRect(0,0,64,128);for(let r=0;r<11;r++){g.fillStyle=r&1?'#1c1430':'#241a3c';g.fillRect(0,8+r*8,64,8);
   for(let k=0;k<10;k++){const C=['#f58','#fa3','#8cf','#fd6','#c7f','#eee','#6e8'];g.fillStyle=C[Math.random()*C.length|0];const a=(k*6.4+(r&1)*3)|0;g.fillRect(a+1,9+r*8,3,3);g.fillStyle='#0008';g.fillRect(a,12+r*8,5,3)}}
  g.fillStyle='#fff';for(let k=0;k<4;k++)g.fillRect(6+k*16,2,6,3);
  g.fillStyle='#2a2238';g.fillRect(0,96,64,32);const q=g.createLinearGradient(0,0,64,0);q.addColorStop(0,'#7b2ff7');q.addColorStop(.5,'#f1076b');q.addColorStop(1,'#ffb13d');g.fillStyle=q;g.fillRect(0,100,64,4);g.fillRect(0,122,64,2)});
 // Neon-Pfeiler
 TX[9]=mk(128,g=>{g.fillStyle='#0c0814';g.fillRect(0,0,64,128);const q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#7b2ff7');q.addColorStop(.5,'#f1076b');q.addColorStop(1,'#ffb13d');g.fillStyle=q;for(const a of[8,28,48])g.fillRect(a,4,8,120);g.fillStyle='#fff8';for(const a of[11,31,51])g.fillRect(a,4,2,120);g.fillStyle='#333';g.fillRect(0,0,64,4);g.fillRect(0,124,64,4)});
 // Arena-Barrikade
 TX[11]=mk(128,g=>{g.fillStyle='#1b1626';g.fillRect(0,0,64,128);g.strokeStyle='#0c0912';g.lineWidth=2;for(let y=0;y<128;y+=32)g.strokeRect(1,y+1,62,30);
  g.fillStyle='#f1076b';g.fillRect(0,60,64,3);g.fillStyle='#7b2ff7';g.fillRect(0,4,64,2);g.fillStyle='#ffb13d';g.fillRect(0,122,64,2);
  g.fillStyle='#fd4';for(let k=0;k<8;k++){g.beginPath();g.moveTo(k*16-16,112);g.lineTo(k*16-8,112);g.lineTo(k*16,100);g.lineTo(k*16-8,100);g.fill()}
  for(let k=0;k<200;k++){g.fillStyle=Math.random()<.5?'#0003':'#fff1';g.fillRect(Math.random()*64|0,Math.random()*128|0,2,1)}});
 // LED-Wand
 TX[10]=mk(128,g=>{g.fillStyle='#16101f';g.fillRect(0,0,64,128);const q=g.createLinearGradient(0,10,64,90);q.addColorStop(0,'#7b2ff7');q.addColorStop(.5,'#f1076b');q.addColorStop(1,'#ffb13d');g.fillStyle=q;g.fillRect(3,8,58,84);
  g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(20,16,24,24);g.beginPath();g.arc(32,28,6,0,7);g.stroke();g.fillStyle='#fff';g.fillRect(38,19,3,3);
  g.font='bold 11px monospace';g.textAlign='center';g.fillText('LIFE',32,56);g.fillText('STYLE',32,68);g.fillText('CRAZY',32,80);
  g.fillStyle='#0003';for(let y=8;y<92;y+=2)g.fillRect(3,y,58,1);g.fillStyle='#2a2238';g.fillRect(0,96,64,32);g.fillStyle='#fd4';g.font='bold 10px monospace';g.fillText('BONN',32,116)});
})();
// Boden-Texturen: 0 Kopfsteinpflaster, 1 Gehweg, 2 Rasen, 3 Parkbucht, 4 Asphalt, 5 Neon, 6 Ring, 7 Arena-Beton
const FT=(function(){
 const out=[];
 const gen=f=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');f(g);
  out.push(lvls(g.getImageData(0,0,64,64).data))};
 const noise=(g,n,a,b)=>{for(let k=0;k<n;k++){g.fillStyle=Math.random()<.5?a:b;g.fillRect(Math.random()*64|0,Math.random()*64|0,1+(Math.random()*2|0),1)}};
 const stones=(g,sz,C,gap)=>{g.fillStyle=gap;g.fillRect(0,0,64,64);for(let r=0;r<64/sz;r++)for(let k=-1;k<64/sz;k++){g.fillStyle=C[Math.random()*C.length|0];g.fillRect(k*sz+(r&1?sz/2:0)+1,r*sz+1,sz-1,sz-1)}};
 gen(g=>{stones(g,8,['#8a867e','#7c7972','#96928a','#6f6c66','#84807a'],'#4c4a45');noise(g,120,'#0002','#fff1');g.fillStyle='#4f7a3040';for(let k=0;k<14;k++)g.fillRect(Math.random()*64|0,Math.random()*64|0,2,1)});
 gen(g=>{g.fillStyle='#8f8d88';g.fillRect(0,0,64,64);g.fillStyle='#6c6a66';g.fillRect(0,0,64,1);g.fillRect(0,32,64,1);g.fillRect(0,0,1,64);g.fillRect(32,0,1,64);noise(g,260,'#0002','#fff2')});
 gen(g=>{g.fillStyle='#3f8a2c';g.fillRect(0,0,64,64);for(let k=0;k<700;k++){const C=['#2f7422','#4fa036','#5cb040','#377e28','#6abf4a'];g.fillStyle=C[Math.random()*5|0];g.fillRect(Math.random()*64|0,Math.random()*64|0,1,2+(Math.random()*2|0))}});
 gen(g=>{stones(g,16,['#9b978f','#8d8982','#a5a199'],'#5a5852');noise(g,160,'#0002','#fff1')});
 gen(g=>{g.fillStyle='#55555a';g.fillRect(0,0,64,64);noise(g,500,'#0003','#fff2')});
 gen(g=>{g.fillStyle='#160f24';g.fillRect(0,0,64,64);g.fillStyle='#f1076b';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64);g.fillStyle='#7b2ff7';g.fillRect(0,31,64,1);g.fillRect(31,0,1,64);noise(g,80,'#fff1','#0003')});
 gen(g=>{g.fillStyle='#e6e0ec';g.fillRect(0,0,64,64);g.fillStyle='#d3cadd';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64);g.fillStyle='#f1076b30';g.fillRect(8,8,48,48);g.fillStyle='#e6e0ec';g.fillRect(12,12,40,40);noise(g,150,'#0001','#fff3')});
 gen(g=>{g.fillStyle='#2c2636';g.fillRect(0,0,64,64);g.fillStyle='#1d1826';g.fillRect(0,0,64,1);g.fillRect(0,0,1,64);noise(g,300,'#0003','#fff1')});
 gen(g=>{g.fillStyle='#1b1f26';g.fillRect(0,0,64,64);g.fillStyle='#ffd23f';for(let k=0;k<8;k++){g.fillRect(k*8,0,4,3);g.fillRect(k*8+4,61,4,3);g.fillRect(0,k*8+4,3,4);g.fillRect(61,k*8,3,4)}   // 8 Sprungfeld
  const q=g.createRadialGradient(32,32,2,32,32,26);q.addColorStop(0,'#eaffff');q.addColorStop(.35,'#3df4ff');q.addColorStop(.75,'#0a6f8a');q.addColorStop(1,'#1b1f26');g.fillStyle=q;g.beginPath();g.arc(32,32,26,0,7);g.fill();
  g.strokeStyle='#0b2a33';g.lineWidth=3;for(const r of[10,18])g.beginPath(),g.arc(32,32,r,0,7),g.stroke();
  g.fillStyle='#fff';for(const y of[14,26,38]){g.beginPath();g.moveTo(32,y);g.lineTo(42,y+8);g.lineTo(37,y+8);g.lineTo(32,y+4);g.lineTo(27,y+8);g.lineTo(22,y+8);g.fill()}});
 return out})();
// Himmel-Panoramen (0 = Tag ueber Dortmund, 1 = Nacht ueber Bonn)
const FOV0=2*Math.atan(.77)*180/Math.PI;let SKYW=Math.round(VW*2*Math.PI/(2*Math.atan(.77)));
function setFov(deg){deg=Math.max(60,Math.min(110,+deg||FOV0));FOVK=Math.tan(deg*Math.PI/360);PV=VH*.77/FOVK;SKYW=Math.round(VW*2*Math.PI/(2*Math.atan(FOVK)))}
setFov(SET0.fov||FOV0);
const SKYS=[0,1].map(n=>{const c=document.createElement('canvas');c.width=SKYW;c.height=VH;const g=c.getContext('2d'),h=c.height,q=g.createLinearGradient(0,0,0,h);
 if(!n){q.addColorStop(0,'#3f86d8');q.addColorStop(.7,'#9cc9f0');q.addColorStop(1,'#d8ecf8');g.fillStyle=q;g.fillRect(0,0,SKYW,h);
  for(let k=0;k<44;k++){const cx=Math.random()*SKYW,cy=20+Math.random()*(h-80);for(let b=0;b<9;b++){g.fillStyle=b<6?'#ffffffcc':'#e9f1f8cc';const w=18+Math.random()*30,hh=5+Math.random()*7,ax=cx+(Math.random()-.5)*46,ay=cy+(Math.random()-.5)*9;g.fillRect(ax|0,ay|0,w|0,hh|0);if(ax+w>SKYW)g.fillRect((ax-SKYW)|0,ay|0,w|0,hh|0)}}
  for(let a=0;a<SKYW;a+=3){const t=10+6*Math.sin(a*.021)+5*Math.sin(a*.057+1)+3*Math.sin(a*.13);g.fillStyle='#3f7f33';g.fillRect(a,h-t,3,t);g.fillStyle='#2f6627';g.fillRect(a,h-t*.5,3,t*.5)}}
 else{q.addColorStop(0,'#05030c');q.addColorStop(.6,'#1a0b33');q.addColorStop(.88,'#5b1460');q.addColorStop(1,'#c2364f');g.fillStyle=q;g.fillRect(0,0,SKYW,h);
  for(let k=0;k<420;k++){g.fillStyle=Math.random()<.2?'#fff':'#ffffff80';g.fillRect(Math.random()*SKYW|0,Math.random()*h*.8|0,1,1)}
  for(let k=0;k<14;k++){const a=k*SKYW/14+40,w=g.createLinearGradient(a,h,a+(k&1?60:-60),0);w.addColorStop(0,'#ffffff50');w.addColorStop(1,'#ffffff00');g.fillStyle=w;g.beginPath();g.moveTo(a-3,h);g.lineTo(a+3,h);g.lineTo(a+(k&1?90:-90),0);g.lineTo(a+(k&1?50:-50),0);g.fill()}
  g.fillStyle='#0d0716';for(let a=0;a<SKYW;){const w=10+Math.random()*26|0,t=6+Math.random()*20|0;g.fillRect(a,h-t,w,t);g.fillStyle='#fd68';for(let j=0;j<3;j++)g.fillRect(a+2+Math.random()*(w-4)|0,h-t+2+Math.random()*(t-4)|0,1,1);g.fillStyle='#0d0716';a+=w+2}}
 return c});
function decSh(T){const o={};for(let l=1;l<=8;l++){const c=document.createElement('canvas');c.width=T.c.width;c.height=T.c.height;const q=c.getContext('2d');q.drawImage(T.c,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(0,0,0,'+(1-l/8)+')';q.fillRect(0,0,c.width,c.height);o[l]=c}return o}
function drawDeco(s,T,sz,gy){
 let c=T.c;if(LMI&&!T.em){T.sh=T.sh||decSh(T);c=T.sh[nlv(Math.max(1,Math.min(8,(8/(1+s.ty*FOG))|0)),s.x,s.y)]}
 const h=sz*T.s,w=h*T.a,cx=VW/2*(1+s.tx/s.ty),bot=gy-(T.z||0)*sz,top=bot-h,x0=Math.max(0,(cx-w/2)|0),x1=Math.min(VW-1,(cx+w/2)|0);
 for(let i=x0;i<=x1;i++){if(Z[i]<s.ty)continue;const u=(i-(cx-w/2))/w;if(u<0||u>=1)continue;x.drawImage(c,(u*c.width)|0,0,1,c.height,i,top,1,h)}
}
const vg=XW.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VW*.6);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');
// Minimap: 1 = Radar (du in der Mitte, oben = Blickrichtung), 2 = Uebersicht der ganzen Karte, 0 = aus
function mapCycle(){showMap=(showMap+1)%3;try{const o=JSON.parse(localStorage.hfSet||'{}')||{};o.map=showMap;localStorage.hfSet=JSON.stringify(o)}catch(e){}}
const RADS=104;
function miniBottom(){return showMap==1?62+RADS:showMap==2?62+N*Math.min(4,Math.floor(140/N)):0}
function mArrow(X,Y,a,sz,fill,line){const ca=Math.cos(a),sa=Math.sin(a);x.beginPath();x.moveTo(X+ca*sz*1.5,Y+sa*sz*1.5);
 x.lineTo(X-ca*sz+sa*sz*.95,Y-sa*sz-ca*sz*.95);x.lineTo(X-ca*sz*.45,Y-sa*sz*.45);x.lineTo(X-ca*sz-sa*sz*.95,Y-sa*sz+ca*sz*.95);x.closePath();
 x.fillStyle=fill;x.fill();x.lineWidth=.9;x.strokeStyle=line;x.stroke()}
function mLabel(t,X,Y,col){x.font='bold 6px monospace';x.textAlign='center';x.fillStyle='#000';x.fillText(t,X+.6,Y+.6);x.fillStyle=col;x.fillText(t,X,Y)}
function mini(){if(!showMap||!S)return;if(BR&&S.br&&brMini(showMap,mode==2?me.x:(S.p[id]||me).x,mode==2?me.y:(S.p[id]||me).y,me.a||0))return;const GM=ML?mlMini():G;const P=S.p[id],me2=P&&mode!=2?P:me,mx=(mode==2?me.x:P?P.x:me.x),my=(mode==2?me.y:P?P.y:me.y),ma=me.a||0,EN=typeof LANG!='undefined'&&LANG=='en';
 const ecol=e=>bossT(e.t)?'#f0f':e.t==10?'#fd4':e.t==19?'#f0f':'#f33';
 if(showMap==2){const c=Math.min(4,Math.floor(140/N)),ox=VW-N*c-6,oy=62;
  x.globalAlpha=.7;x.fillStyle='#000';x.fillRect(ox-1,oy-1,N*c+2,N*c+2);x.fillStyle='#889';
  for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(GM[j*N+i])x.fillRect(ox+i*c,oy+j*c,c,c);
  x.fillStyle='#454';for(let j=0;j<N;j++)for(let i=0;i<N;i++)if(B[j*N+i])x.fillRect(ox+i*c,oy+j*c,c,c);
  x.fillStyle='#3df4ff';for(const q of JP)x.fillRect(ox+q[0]*c+.5,oy+q[1]*c+.5,c-1,c-1);x.globalAlpha=1;
  S.e.forEach(e=>{if(e.dead)return;x.fillStyle=ecol(e);x.fillRect(ox+e.x*c-1,oy+e.y*c-1,2,2)});
  S.p.forEach(p=>{if(!p.on||!p.al||p.i===id)return;mArrow(ox+p.x*c,oy+p.y*c,p.a||0,2.6,PC[p.i]||'#fff','#000');mLabel((p.nm||'P'+(p.i+1)).slice(0,8),ox+p.x*c,oy+p.y*c-5)});
  if(P&&P.al){const X=ox+mx*c,Y=oy+my*c,half=Math.atan(FOVK),R=7*c,gr=x.createRadialGradient(X,Y,1,X,Y,R);gr.addColorStop(0,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');
   x.fillStyle=gr;x.beginPath();x.moveTo(X,Y);x.arc(X,Y,R,ma-half,ma+half);x.closePath();x.fill();mArrow(X,Y,ma,3.2,'#fff',PC[P.i]||'#000');mLabel(EN?'YOU':'DU',X,Y+10,'#fff')}
  x.textAlign='left';return}
 // Radar
 const RS=RADS,rx0=VW-RS-6,ry0=62,cx=rx0+RS/2,cy=ry0+RS/2,sc=6,rng=Math.ceil(RS/2/sc*1.45)+1,rot=-ma-Math.PI/2,cr=Math.cos(rot),sr=Math.sin(rot);
 const scr=(px,py)=>{const dx=(px-mx)*sc,dy=(py-my)*sc;return[cx+dx*cr-dy*sr,cy+dx*sr+dy*cr]};
 x.save();x.beginPath();x.rect(rx0,ry0,RS,RS);x.clip();
 x.globalAlpha=.72;x.fillStyle='#000';x.fillRect(rx0,ry0,RS,RS);
 x.save();x.translate(cx,cy);x.rotate(rot);x.translate(-mx*sc,-my*sc);
 const i0=Math.max(0,Math.floor(mx-rng)),i1=Math.min(N-1,Math.ceil(mx+rng)),j0=Math.max(0,Math.floor(my-rng)),j1=Math.min(N-1,Math.ceil(my+rng));
 x.fillStyle='#8a8fa0';for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(GM[j*N+i])x.fillRect(i*sc-.2,j*sc-.2,sc+.4,sc+.4);
 x.fillStyle='#4a5a48';for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(B[j*N+i]&&!GM[j*N+i])x.fillRect(i*sc+.5,j*sc+.5,sc-1,sc-1);
 x.fillStyle='#3df4ff';for(const q of JP)if(Math.abs(q[0]-mx)<rng&&Math.abs(q[1]-my)<rng)x.fillRect(q[0]*sc+1,q[1]*sc+1,sc-2,sc-2);
 x.restore();x.globalAlpha=1;
 // Sichtkegel nach oben
 const half=Math.atan(FOVK),R=RS*.62,gr=x.createRadialGradient(cx,cy,2,cx,cy,R);gr.addColorStop(0,'rgba(255,255,255,.38)');gr.addColorStop(1,'rgba(255,255,255,0)');
 x.fillStyle=gr;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R,-Math.PI/2-half,-Math.PI/2+half);x.closePath();x.fill();
 // Gegner
 S.e.forEach(e=>{if(e.dead)return;let[X,Y]=scr(e.x,e.y);const out=X<rx0+3||Y<ry0+3||X>rx0+RS-3||Y>ry0+RS-3;if(out){const dx=X-cx,dy=Y-cy,k=Math.min((RS/2-3)/Math.abs(dx||1e-6),(RS/2-3)/Math.abs(dy||1e-6));X=cx+dx*k;Y=cy+dy*k;x.globalAlpha=.75}x.fillStyle=ecol(e);x.beginPath();x.arc(X,Y,bossT(e.t)?3:out?1.4:1.8,0,6.3);x.fill();x.globalAlpha=1});   // ausserhalb: am Rand in seiner Richtung
 x.restore();
 // Mitspieler (ausserhalb: am Rand, damit man sieht, in welcher Richtung sie sind)
 S.p.forEach(p=>{if(!p.on||!p.al||p.i===id)return;let[X,Y]=scr(p.x,p.y);const out=X<rx0+4||Y<ry0+4||X>rx0+RS-4||Y>ry0+RS-4;
  if(out){const dx=X-cx,dy=Y-cy,k=Math.min((RS/2-5)/Math.abs(dx||1e-6),(RS/2-5)/Math.abs(dy||1e-6));X=cx+dx*k;Y=cy+dy*k}
  mArrow(X,Y,(p.a||0)+rot,out?2.2:2.8,PC[p.i]||'#fff','#000');mLabel((p.nm||'P'+(p.i+1)).slice(0,8),X,Y-5.5,PC[p.i]||'#fff')});
 // du
 if(P&&P.al){const pu=1+Math.sin(performance.now()/180)*.12;x.beginPath();x.arc(cx,cy,5.6*pu,0,6.3);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1;x.stroke();
  mArrow(cx,cy,-Math.PI/2,3.4,'#fff',PC[P.i]||'#000');mLabel(EN?'YOU':'DU',cx,cy+12,'#fff')}
 x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1;x.strokeRect(rx0+.5,ry0+.5,RS-1,RS-1);
 // Norden markieren
 const[nx,ny]=(()=>{const dx=0,dy=-1,X=dx*cr-dy*sr,Y=dx*sr+dy*cr,k=(RS/2-6)/Math.max(Math.abs(X),Math.abs(Y));return[cx+X*k,cy+Y*k]})();mLabel('N',nx,ny+2,'#9ab');
 x.textAlign='left'}

const Z=new Float32Array(VW),SC={};
function SH(c,l){const k=c+l;if(SC[k])return SC[k];const f=l/8,v=parseInt(c.length==4?c[1]+c[1]+c[2]+c[2]+c[3]+c[3]:c.slice(1,7),16);return SC[k]='rgb('+((v>>16)*f|0)+','+((v>>8&255)*f|0)+','+((v&255)*f|0)+')'}
const circ=(c,cy,r)=>u=>{const d=u-.5;if(Math.abs(d)>r)return[];const h=Math.sqrt(r*r-d*d);return[[cy-h,cy+h,c]]};
const hum=(c1,c2,c3,dk,hn,ey)=>(u,s)=>{const r=[],a=s.f?'#fff':c1,b=s.f?'#fff':c2,l=s.f?'#fff':c3,d=s.f?'#ddd':(dk||'#222');
 if(hn&&((u>.28&&u<.36)||(u>.64&&u<.72)))r.push([0,.12,'#eed']);
 if(u>.3&&u<.7)r.push([.04,.28,b]);
 if(u>.2&&u<.8){r.push([.28,.7,a]);if(u<.28||u>.72)r.push([.28,.7,d]);r.push([.58,.64,d])}
 if((u>.08&&u<.2)||(u>.8&&u<.92))r.push([.3,.62,u<.5?d:a]);
 if((u>.22&&u<.46)||(u>.54&&u<.78))r.push([.7,1,l]);
 if(!s.f&&((u>.4&&u<.46)||(u>.54&&u<.6)))r.push([.12,.17,ey||'#ff0']);
 return r};
const PC=['#d33','#36d','#3a3','#da3','#b4f','#2cc','#f7a','#eee'];
const ST={0:{s:.8,w:.8,z:0,f:hum('#a52','#c73','#531','#742',0,'#ff0')},1:{s:1,w:.95,z:0,f:hum('#d68','#e9a','#823','#a46',1,'#f00')},
 2:{s:.3,w:1,z:.4,f:u=>{const d=u-.5;if(Math.abs(d)>.5)return[];const h=Math.sqrt(.25-d*d);return[[.5-h,.5+h,'#f42'],[.5-h*.6,.5+h*.6,'#fd6'],[.5-h*.25,.5+h*.25,'#fff']]}},3:{s:.2,w:1.6,z:.4,f:circ('#bbb',.5,.4)},4:{s:.25,w:1,z:.4,f:circ('#4ef',.5,.5)},
 5:{s:1.2,w:1,z:.1,f:circ('#fb2',.5,.5)},
 6:{s:.3,w:1.2,z:0,f:u=>u>.1&&u<.9?(u>.4&&u<.6?[[0,1,'#3a3'],[.35,.65,'#fd3']]:[[0,1,'#3a3']]):[]},
 7:{s:.3,w:1.2,z:0,f:u=>u<.1||u>.9?[]:u>.4&&u<.6?[[0,1,'#eee'],[.15,.85,'#e22']]:[[0,1,'#eee'],...(u>.2&&u<.8?[[.4,.6,'#e22']]:[])]},
 8:{s:.8,w:.8,z:0,f:(u,s)=>hum(PC[s.i],'#fc9','#222','#222')(u,s)},
 9:{s:.45,w:1,z:.3,f:u=>{const d=u-.5;if(Math.abs(d)>.5)return[];const h=Math.sqrt(.25-d*d),r=[[.5-h,.5+h,'#ddd']];if((u>.3&&u<.42)||(u>.58&&u<.7))r.push([.38,.52,'#400']);if(u>.4&&u<.6)r.push([.7,.8,'#999']);return r}},
 10:{s:1.5,w:.9,z:0,f:hum('#722','#a33','#311','#511',1,'#fe0')},
 11:{s:.3,w:1.2,z:0,f:u=>u<.1||u>.9?[]:[[0,1,'#36d'],[.3,.7,'#8cf']]},
 12:{s:.7,w:1,z:.4,f:circ('#6f6',.5,.5)},18:{s:.3,w:1,z:.35,f:circ('#7a5',.5,.5)},
 23:{s:.26,w:1,z:.4,f:u=>{const d=u-.5;if(Math.abs(d)>.5)return[];const h=Math.sqrt(.25-d*d);return[[.5-h,.5+h,'#a4f'],[.5-h*.55,.5+h*.55,'#e9f']]}},
 24:{s:.5,w:1,z:.5,f:u=>{const d=u-.5;if(Math.abs(d)>.5)return[];const h=Math.sqrt(.25-d*d);return[[.5-h,.5+h,'#311'],[.5-h*.7,.5+h*.7,'#d31'],[.5-h*.3,.5+h*.3,'#fd6']]}},
 25:{s:.22,w:.8,z:.12,f:u=>{const d=u-.5;if(Math.abs(d)>.5)return[];const h=Math.sqrt(.25-d*d);return[[.5-h,.5+h,'#fc2'],...(Math.abs(d)<.12?[[.5-h*.6,.5+h*.6,'#a70']]:[[.5-h*.75,.5+h*.75,'#fe7']])]}}};
// ---------- Sprites (PNG-Dateien in assets/sprites) ----------
// Typ -> [Datei, Groesse]. 13-19/10: alte Gegner, 20-22: Story-NPCs, 30-35: Story-Bosse, c0-c5: spielbare Charaktere
const SPR={13:['werwlf',.88],14:['eurojunkie',.8],16:['adam',.86],17:['youngcola',.84],19:['jxhn2k',1.5],10:['lilm',1.4],
 20:['npc1',.84],21:['npc2',.86],22:['npc3',.9],
 30:['lilm',1.3],31:['drachenlord',1.45],32:['sehrjamal',1.4],33:['jermaine',1.5],34:['raphael',1.35],35:['slime',1.75],
 c0:['taubenopa',.9],c1:['eurojunkie',.84],c2:['jxhn2k',.92],c3:['youngcola',.86],c4:['werwlf',.88],c5:['adam',.86],c6:['kerimsi',.9],c7:['sh1no',.9],c8:['saesix',.92],c9:['joshie',.9],c10:['souf',.92],c11:['muro',.92],c12:['cinko',.9],c13:['wiktor12a',.9]};
const IMG={},RAW={};
(function(){const by={};for(const t in SPR){const[n,sc]=SPR[t];if(t!=10)ST[t]={s:sc,w:.4,z:0,f:()=>[],img:1};(by[n]=by[n]||[]).push(t)}
 for(const n in by){const im=new Image();im.onload=()=>{
  const w=im.width,h=im.height,mkc=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
  const fl=mkc(),g=fl.getContext('2d');g.drawImage(im,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,w,h);
  const sh={};for(let l=2;l<=8;l++){const c=mkc(),q=c.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(0,0,0,'+(1-l/8)+')';q.fillRect(0,0,w,h);sh[l]=c}
  const rd=mkc(),q2=rd.getContext('2d');q2.drawImage(im,0,0);q2.globalCompositeOperation='source-in';q2.fillStyle='#f22';q2.fillRect(0,0,w,h);
  RAW[n]=im;for(const t of by[n]){IMG[t]={sh,fl,rd,w,h};if(t==10)ST[10]={s:1.4,w:w/h,z:0,f:()=>[],img:1};else{ST[t].w=w/h;ST[t].ok=1}}};
  im.src='assets/sprites/'+n+'.png'}})();
// ---------- Deko-Sprites (prozedural gezeichnet) ----------
(function(){
 const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
 const dec=(t,s,c,z)=>{ST[t]={dec:1,s,a:c.width/c.height,c,z:z||0}};
 // Baum
 dec(40,3.3,mk(96,128,(g,w,h)=>{g.fillStyle='#4a3626';g.fillRect(44,62,8,66);g.fillStyle='#3a2a1c';g.fillRect(49,62,3,66);g.fillStyle='#4a3626';g.fillRect(36,70,10,3);g.fillRect(50,64,12,3);
  const C=['#1f4d1a','#2a6a22','#35822a','#4a9a34','#63b244'];for(let k=0;k<260;k++){const a=Math.random()*6.28,r=Math.sqrt(Math.random()),px=48+Math.cos(a)*r*44,py=42+Math.sin(a)*r*38,q=Math.min(4,Math.max(0,((1-(py/84))*3+Math.random()*2.4)|0));g.fillStyle=C[q];const z=4+Math.random()*7|0;g.fillRect(px-z/2|0,py-z/2|0,z,z)}}));
 // Autos (Seitenansicht)
 const car=(col,dk)=>mk(80,32,(g)=>{g.fillStyle=col;g.fillRect(4,14,72,11);g.fillRect(18,5,40,10);g.fillRect(12,9,8,6);g.fillRect(56,9,10,6);g.fillStyle=dk;g.fillRect(4,22,72,3);
  g.fillStyle='#223';g.fillRect(21,7,15,7);g.fillRect(39,7,16,7);g.fillStyle='#9bd';g.fillRect(22,8,5,3);g.fillRect(40,8,5,3);
  g.fillStyle='#111';for(const a of[12,56]){g.fillRect(a,20,13,12);g.fillStyle='#999';g.fillRect(a+4,24,5,4);g.fillStyle='#111'}g.fillStyle='#e33';g.fillRect(4,15,2,4);g.fillStyle='#ffd';g.fillRect(74,16,2,3)});
 dec(41,.6,car('#b9bcc0','#7c7f84'));dec(42,.6,car('#1d2238','#10131f'));dec(43,.6,car('#b3242a','#701418'));dec(44,.6,car('#2b2b2e','#161618'));
 // weisser Transporter
 dec(45,1,mk(96,50,(g)=>{g.fillStyle='#e8e8e4';g.fillRect(4,4,70,36);g.fillRect(74,16,18,24);g.fillRect(70,8,10,10);g.fillStyle='#b9b9b4';g.fillRect(4,36,88,4);g.fillStyle='#223';g.fillRect(72,10,12,10);g.fillStyle='#333';g.fillRect(30,22,22,2);
  g.fillStyle='#111';for(const a of[14,68]){g.fillRect(a,34,14,14);g.fillStyle='#aaa';g.fillRect(a+4,38,6,6);g.fillStyle='#111'}g.fillStyle='#e33';g.fillRect(4,24,2,6)}));
 // Muelltonne (gelber Deckel), Baustellen-Absperrung, Busch, Laterne, Schild
 dec(46,.48,mk(16,24,(g)=>{g.fillStyle='#26272b';g.fillRect(2,5,12,17);g.fillStyle='#e8c21a';g.fillRect(1,2,14,4);g.fillStyle='#ddd';g.fillRect(5,10,6,6);g.fillStyle='#111';g.fillRect(2,21,3,3);g.fillRect(11,21,3,3)}));
 dec(47,.6,mk(48,28,(g)=>{g.fillStyle='#eee';g.fillRect(2,2,44,9);g.fillRect(2,15,44,5);g.fillStyle='#d22';for(let k=0;k<4;k++)g.fillRect(4+k*12,2,6,9);g.fillStyle='#ccc';g.fillRect(4,0,3,28);g.fillRect(41,0,3,28)}));
 dec(48,.5,mk(40,22,(g)=>{const C=['#235a1e','#2f7426','#3f8f30','#58a83e'];for(let k=0;k<120;k++){const a=Math.random()*3.14,r=Math.sqrt(Math.random());g.fillStyle=C[Math.random()*4|0];g.fillRect(20+Math.cos(a)*r*18-2|0,22-Math.sin(a)*r*20-2|0,5,5)}}));
 dec(49,2.6,mk(12,104,(g)=>{g.fillStyle='#555a5e';g.fillRect(5,10,2,94);g.fillStyle='#d9d9d2';g.fillRect(1,2,10,9);g.fillStyle='#fffbe0';g.fillRect(2,8,8,3)}));
 dec(50,1.5,mk(20,60,(g)=>{g.fillStyle='#777';g.fillRect(9,14,2,46);g.fillStyle='#d22';g.beginPath();g.arc(10,9,9,0,7);g.fill();g.fillStyle='#fff';g.fillRect(4,7,12,4);g.fillStyle='#1b5fc4';g.fillRect(3,22,14,12);g.fillStyle='#fff';g.fillRect(7,24,2,8);g.fillRect(7,24,5,2);g.fillRect(11,24,2,5);g.fillRect(7,27,5,2)}));
 // Arena: Flutlicht-Turm, Feuerschale
 dec(51,3.2,mk(28,128,(g)=>{g.strokeStyle='#667';g.lineWidth=2;g.strokeRect(9,26,10,102);for(let y=26;y<128;y+=12){g.beginPath();g.moveTo(9,y);g.lineTo(19,y+12);g.moveTo(19,y);g.lineTo(9,y+12);g.stroke()}
  g.fillStyle='#223';g.fillRect(0,2,28,24);g.fillStyle='#fff';for(let j=0;j<3;j++)for(let i=0;i<4;i++)g.fillRect(2+i*7,4+j*7,4,4);g.fillStyle='#fdf6';g.fillRect(0,0,28,28)}));
 dec(52,.75,mk(24,40,(g)=>{g.fillStyle='#444';g.fillRect(10,22,4,16);g.fillRect(5,36,14,4);g.fillStyle='#777';g.fillRect(2,18,20,5);
  g.fillStyle='#f52';g.fillRect(5,6,14,12);g.fillStyle='#fa2';g.fillRect(7,3,10,13);g.fillRect(10,0,4,6);g.fillStyle='#fe8';g.fillRect(10,8,4,9)}));
})();
// ---------- Kamera (Hoch-/Runterschauen, Springen), Glaettung, Welt-Partikel ----------
let ZF=1,HZ=VH/2,EY=.5,frameN=0,landT=0,attractOn=0;const SMO={},FXS={},WPT=[],PAN={},SHOOTER={0:1,15:1,16:1,21:1,22:1};
// Mitspieler sehen Gegner nur 20x pro Sekunde -> Positionen weich nachziehen
function smo(k,o){if(mode!=2)return o;let q=SMO[k];if(!q||Math.hypot(q.x-o.x,q.y-o.y)>2.5)q=SMO[k]={x:o.x,y:o.y};const a=Math.min(1,dt*16);q.x+=(o.x-q.x)*a;q.y+=(o.y-q.y)*a;q.u=frameN;return q}
function puff(x0,y0,z0,n,c,sp,o){sp=sp||1.5;for(let k=0;k<n&&WPT.length<WCAP();k++){const a=Math.random()*6.283,v=sp*(.3+Math.random());WPT.push(Object.assign({x:x0,y:y0,z:z0,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(Math.random()*1.6+.4)*sp*.6,g:6,l:.35+Math.random()*.35,m:.7,c:c[Math.random()*c.length|0],s:.03+Math.random()*.03},o||{}))}}
function render(){
 toWorld();
 const now=performance.now()/1000,ja=me.a+(Math.random()-.5)*shk*.012,CO=typeof CAMO!='undefined'&&CAMO&&mode?CAMO:null,px=CO?CO.x:me.x,py=CO?CO.y:me.y,dx=Math.cos(ja),dy=Math.sin(ja),zf=attractOn?1:1-VM.ak*((VM.w==7||VM.w==12)?.62:.25),plx=-dy*FOVK*zf,ply=dx*FOVK*zf;ZF=zf;
 CAM.px=px;CAM.py=py;CAM.dx=dx;CAM.dy=dy;CAM.plx=plx;CAM.ply=ply;HZ=VH/2+(me.pt||0)+(Math.random()-.5)*shk*1.5-(CO?VH*.07:0);EY=CO?(ML?Math.min(mlCeilAt(px,py,CO.zb,.12)-.06,CO.z):CO.z):ML?Math.min(mlCeilAt(me.x,me.y,me.z||0,.12)-.06,.5+(me.z||0)+Math.sin(bob*2)*.008-landT*.06):Math.min(OUT?2.25:.94,.5+(me.z||0)+Math.sin(bob*2)*.008-landT*.06);frameN++;
 if(ML)mlRender(px,py,dx,dy,plx,ply,ja);else{planes(px,py,dx,dy,plx,ply,ja);
 for(let i=0;i<VW;i++){
  const cm=2*i/VW-1,rdx=dx+plx*cm,rdy=dy+ply*cm,r=cast(px,py,rdx,rdy);Z[i]=r.d;
  const tx=TX[r.t]||TX[1],l1=PV/r.d,lh=l1*(WH[r.t]||1),top=HZ+EY*l1-lh,u=((((r.side?rdy>0:rdx<0)?1-r.wx:r.wx)*64)|0)&63;let br=(r.side?(OUT?.82:.72):1)/(1+r.d*FOG);
  if(LMI)br=Math.min(br,NTC)+lightAt(px+rdx*r.d*.98,py+rdy*r.d*.98)*.85;const dk=1-Math.min(1,br);
  x.drawImage(tx,u,0,1,tx.height,i,top,1,lh);
  if(dk>.02){x.fillStyle='rgba(0,0,0,'+dk.toFixed(2)+')';x.fillRect(i,top,1,lh)}
  const te=TXE[r.t];if(te&&LMI){x.globalAlpha=Math.max(.45,1/(1+r.d*.025));x.drawImage(te,u,0,1,te.height,i,top,1,lh);x.globalAlpha=1}
 }}
 const sp=[];
 S.e.forEach(e=>{const q=smo('e'+e.id,e);let f=FXS[e.id];
  if(!f){f=FXS[e.id]={b:now,h:0,d:0};if(frameN>5&&!e.dead&&!attractOn)puff(e.x,e.y,.4,14,['#fff','#fd6','#f80'],1.1,{g:-1,l:.5})}
  f.u=frameN;
  if(f.hn==null)f.hn=e.hn|0;else if((e.hn|0)>f.hn){f.hn=e.hn|0;if(!attractOn)goreHit(e,q,f,now)}
  if(!attractOn&&typeof goreLive=='function')goreLive(e,q,f,now);
  if(e.dead){if(!f.d){f.d=1;if(!attractOn)goreDeath(e,q,now)}return}
  const hk=f.ht?Math.max(0,1-(now-f.ht)/.16):0,hx=hk?Math.cos(f.ha)*hk*.12:0,hy=hk?Math.sin(f.ha)*hk*.12:0,hk2=f.ht?Math.max(0,1-(now-f.ht)/.32):0;
  sp.push({hk:hk2*(2-hk2),ha:f.ha,hz:f.hz,wd:f.wd,lm:e.lm|0,cw:e.cw,cr:e.cr,ch:e.ch||0,bn:e.bn>0,ice:e.fzT>0,x:q.x+hx,y:q.y+hy,z:e.z||0,t:e.t,sn:e.sn>0,br:e.br>0,sl:e.sl>0,bl:e.bl>0,f:e.fl>0,ph:e.ph||0,mv:e.mv,at:e.at||0,dd:e.dd||0,en:e.en,age:now-f.b,id:e.id})});
 S.j.forEach(j=>{sp.push({x:j.x,y:j.y,t:j.t,l:j.l,z:j.fz||j.zz||0});if(j.t==92){poopFx(j);return}
  if(j.t==5){const k='x'+j.x.toFixed(1)+j.y.toFixed(1);if(!FXS[k]){puff(j.x,j.y,.45,26,['#fd6','#f80','#fff','#555'],3.4,{s:.04});puff(j.x,j.y,.3,10,['#444','#666'],1,{g:-1.2,l:.9,m:.9,s:.09})}(FXS[k]=FXS[k]||{}).u=frameN;return}
  const tr=TRL[j.t];if(tr&&Math.random()<tr[0]*dt*60)WPT.push({x:j.x,y:j.y,z:(tr[3]||.42)+(j.zz||0),vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,vz:tr[4]||.2,g:tr[5]||0,l:tr[2],m:tr[2],c:tr[1][Math.random()*tr[1].length|0],s:tr[6]||.035})});
 S.k.forEach(k=>sp.push({x:k.x,y:k.y,z:k.z||0,t:k.t,pk:1}));
 for(const d of DECO)sp.push(d);
 S.p.forEach(p=>{if(p.on&&p.i!=id&&!p.al&&GORE.al&&GORE.al[p.i]){GORE.al[p.i]=0;deathSnd(p.x,p.y,'back',0,0);if(!attractOn)goreDeathP(p)}if(!(p.on&&p.al&&p.i!=id)||p.pln||(S.bv&&S.bv.some(v=>v[7]===p.i||(v[9]||[]).includes(p.i))))return;const q=smo('p'+p.i,p);if(!attractOn)goreP(p,q);const a=PAN[p.i]||(PAN[p.i]={x:q.x,y:q.y,ph:0,t:0});
  const d=Math.hypot(q.x-a.x,q.y-a.y);a.x=q.x;a.y=q.y;a.ph+=d*4;if(d>.0015)a.t=.15;else a.t-=dt;
  sp.push({cw:p.dn,wd:GORE.pw&&GORE.pw[p.i],x:q.x,y:q.y,z:p.z||0,t:(p.cu&&typeof regDesign=='function'&&regDesign(p.cu))||(IMG['c'+p.ch]?'c'+p.ch:8),pl:1,c:S.br&&S.br.ts>1&&S.p[id]&&p.tm===S.p[id].tm?'#7dff8a':(PC[p.i]||'#fff'),ph:a.ph,mv:a.t>0?1:0,at:0,dd:0,f:0,i:p.i,n:p.nm||'P'+(p.i+1),w:p.w,a:p.a,pt:p.pt,fi:p.f})});
 ultRender(sp,now);goreSprites(sp,now);if(BR)brSprites(sp,now);else if(typeof brIsle=='function'&&brIsle())brVehSprites(sp);
 for(const q of JP)if(Math.random()<.7)WPT.push({x:q[0]+.15+Math.random()*.7,y:q[1]+.15+Math.random()*.7,z:q[2]||0,vx:0,vy:0,vz:1.2+Math.random()*1.2,g:-.5,l:.7,m:.7,c:Math.random()<.3?'#fff':'#3df4ff',s:.035});
 for(let i=WPT.length-1;i>=0;i--){const q=WPT[i];q.l-=dt;if(q.l<=0){WPT.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vz-=q.g*dt;q.z+=q.vz*dt;const qf=ML?mlGroundPt(q.x,q.y,q.z+.02):0;if(q.z<qf){q.z=qf;if(q.bl)bloodLand(q);q.vz*=-.3;q.vx*=.5;q.vy*=.5}sp.push({x:q.x,y:q.y,t:'P',q})}
 if(frameN%300==0){for(const k in FXS)if(FXS[k].u<frameN-200)delete FXS[k];for(const k in SMO)if(SMO[k].u<frameN-200)delete SMO[k]}
 drawDecals(px,py,dx,dy,plx,ply,now);
 const inv=1/(plx*dy-dx*ply);
 for(const s of sp){const ax=s.x-px,ay=s.y-py;s.tx=inv*(dy*ax-dx*ay);s.ty=inv*(-ply*ax+plx*ay)}
 sp.sort((a,b)=>b.ty-a.ty);
 if(ML){ZH.set(Z);Z.fill(1e9)}
 for(const s of sp){
  if(s.ty<.15)continue;
  if(ML)mlSprite(s,now);else drawSp(s,now)}
 if(ML)Z.set(ZH);
 if(LMI)nightFx(px,py,dx,dy,plx,ply,inv);
 if(attractOn){toHud();return}
 const lab=[];for(const s of sp)if(s.pl&&s.ty>.3&&Math.abs(s.tx/s.ty)<1){const cx=VW/2*(1+s.tx/s.ty),sz=PV/s.ty;{const ly=HZ+EY*sz-(s.z||0)*sz-sz*.92;if(ML?mlVisPt(cx,ly+sz*.4,s.ty-.2):Z[cx|0]>s.ty)lab.push([s.n,cx,ly,s.c])}}
 toHud();
 x.font='bold 7px monospace';x.textAlign='center';for(const[n,a,b,c]of lab){x.fillStyle='#000a';x.fillText(n,a+.5,b-2.5);x.fillStyle='#fff';x.fillText(n,a,b-3);x.fillStyle=c;x.beginPath();x.moveTo(a-3,b-1);x.lineTo(a+3,b-1);x.lineTo(a,b+3);x.fill()}
 hud();
}
// Eine Figur/ein Objekt zeichnen (SZB = Bodenhoehe, auf der es steht; nur Mehrstockwerk-Karten)
const ZH=new Float32Array(VW);
function drawSp(s,now){for(const _o of[0]){
  if(s.ty<.15)continue;
  const sz=PV/s.ty,cxr=VW/2*(1+s.tx/s.ty),gy=HZ+(EY-SZB)*sz;   // gy = Bodenlinie auf dem Bildschirm
  if(s.t==='C'){drawCorpse(s,sz,cxr,gy,now);continue}
  if(s.t==='G'){drawGib(s,sz,cxr,gy);continue}
  if(s.t==='W'){drawWallBlood(s);continue}
  if(s.t==='P'){const q=s.q,ci=cxr|0;if(ci<0||ci>=VW||Z[ci]<s.ty)continue;const d=Math.max(1,q.s*sz);x.globalAlpha=Math.min(1,q.l/q.m*1.6);x.fillStyle=q.c;x.fillRect(cxr-d/2,gy-q.z*sz-d/2,d,d);x.globalAlpha=1;continue}
  const T=ST[s.t];if(!T)continue;
  if(T.dec){if(s.o&&(GQ>0||T.m3)&&typeof drawObj=="function"&&drawObj(s))continue;drawDeco(s,T,sz,gy);continue}
  if(T.fx){drawFx(s,T,sz,cxr,gy,now);continue}
  if(T.img){
   if(typeof drawFig=='function'&&drawFig(s,now,sz,cxr,gy))continue;
   const I=IMG[s.t];if(!I)continue;
   const dd=s.dd||0,fa=Math.min(1,dd/.6),fe=fa*fa*(3-2*fa),mv=s.mv&&!dd?1:0,atk=Math.min(1,s.at/.3),ph=s.ph,gr=Math.min(1,(s.age==null?1:s.age)/.35);
   const br=.012*Math.sin(now*3+s.x*3),sq=1+br+.1*atk+(s.f?.05:0);
   const h=sz*T.s*sq*(.35+.65*gr)*(1-.74*fe),w=sz*T.s*T.w*(1+.08*atk)*(2-sq)*(1+.55*fe),cx=cxr+(s.f?Math.sin(now*90)*1.5:0),bot=gy-((s.z||0)-SZB)*sz,top=bot-h,ci=cxr|0,vis=ci>=0&&ci<VW&&Z[ci]>s.ty;
   if(vis){x.fillStyle='rgba(0,0,0,.36)';x.beginPath();x.ellipse(cxr,gy,Math.max(.5,w*.48*(1-Math.min(1,((s.z||0)-SZB)*.7))),Math.max(1,sz*.03),0,0,6.3);x.fill()}
   const lv=nlv(Math.max(2,Math.min(8,(8/(1+s.ty*FOG))|0)),s.x,s.y),src=s.f?I.fl:dd>.25?I.sh[Math.max(2,lv-2)]:I.sh[Math.max(2,lv)];
   const sw=Math.sin(ph),bb=Math.abs(Math.cos(ph))*sz*.04*mv,lean=sw*h*.05*mv-atk*h*.05+(s.f?h*.04:0),stride=sz*.11*mv,SPL=.62,uh=h*SPL,lh=h*(1-SPL),sy=I.h*SPL;
   const x0=Math.max(0,(cx-w/2)|0),x1=Math.min(VW-1,(cx+w/2)|0);
   if(s.en&&!dd&&I.rd){const k=1.1+.03*Math.sin(now*9),aw=w*k,ah=h*k;x.globalAlpha=.4+.2*Math.sin(now*7);   // Wut-Aura der Bosse
    for(let i=Math.max(0,(cx-aw/2)|0);i<=Math.min(VW-1,(cx+aw/2)|0);i++){if(Z[i]<s.ty)continue;const u=(i-(cx-aw/2))/aw;if(u<0||u>=1)continue;x.drawImage(I.rd,(u*I.w)|0,0,1,I.h,i,bot-ah,1,ah)}}
   x.globalAlpha=(1-.92*fe)*(.4+.6*gr);
   for(let i=x0;i<=x1;i++){if(Z[i]<s.ty)continue;const u=(i-(cx-w/2))/w;if(u<0||u>=1)continue;
    const sx=Math.min(I.w-1,(u*I.w)|0),lift=(u<.5?Math.max(0,sw):Math.max(0,-sw))*stride,off=(u-.5)*2;
    x.drawImage(src,sx,0,1,sy,i,top-bb+lean*off,1,uh+.5);
    x.drawImage(src,sx,sy,1,I.h-sy,i,top+uh-lift*(1-.35*Math.abs(off)),1,lh+.5+lift*.3)}
   x.globalAlpha=1;
   if(vis&&(s.sn||s.br||s.sl||s.bl))enemyMarks(s,cxr,top,sz,now);
   if(atk>.55&&SHOOTER[s.t]&&vis)star(cx+w*.3,top+h*.42,Math.max(2,sz*.07));
   continue}
  let h=sz*T.s,w=h*T.w,bot=gy-sz*T.z-((s.z||0)-SZB)*sz;
  if(s.pk){bot-=(.07+.04*Math.sin(now*3+s.x*5))*sz;if(s.t==25)w*=Math.max(.18,Math.abs(Math.cos(now*4+s.x)))}
  const cx=cxr,top=bot-h,x0=Math.max(0,(cx-w/2)|0),x1=Math.min(VW-1,(cx+w/2)|0),lv=nlv(Math.max(2,Math.min(8,(8/(1+s.ty*FOG))|0)),s.x,s.y);
  if((s.pk||s.pl||T.bird)&&cx>=0&&cx<VW&&Z[cx|0]>s.ty){x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(cx,gy,w*(T.bird?.3/(1+((s.z||0)-SZB)):.5),Math.max(1,sz*.025),0,0,6.3);x.fill()}
  for(let i=x0;i<=x1;i++){
   if(Z[i]<s.ty)continue;const u=(i-(cx-w/2))/w;
   for(const q of T.f(u,s)){x.fillStyle=(s.t>1&&s.t<6||s.t==12||(s.t>22&&!T.bird)||s.pk)?q[2]:SH(q[2],lv);x.fillRect(i,top+h*q[0],1,h*(q[1]-q[0])+.5)}
  }
}}
// Mehrstockwerk: Figur nur dort zeichnen, wo nichts Naeheres davor ist
function mlSprite(s,now){
 if(s.t==='W'){drawWallBlood(s);return}
 const sz=PV/s.ty,cxr=VW/2*(1+s.tx/s.ty);
 if(s.o&&s.o.M&&ST[s.t]&&(GQ>0||ST[s.t].m3)){const o=s.o;if(o.vx==null){let m=0;for(const f of o.M)for(const p of f.v){const q=Math.hypot(p[0]-o.x,p[1]-o.y);if(q>m)m=q}o.vx=m}
  if(s.ty>(GQ==0?22:30)+o.vx*6)return;   // kleine Dinge weit weg weglassen
  SZB=0;drawSp(s,now);return}   // 3D-Modelle verdecken sich selbst pro Flaeche (drawModel3)
 if(s.t==='P'){const q=s.q;if(!mlVisPt(cxr,HZ+(EY-q.z)*sz,s.ty))return;SZB=0;drawSp(s,now);return}
 const T=ST[s.t],stand=s.pl||s.pk||s.t==='C'||(T&&(T.img||T.dec))||(s.en!==undefined&&s.mv!==undefined);
 SZB=stand?(s.z||0):0;const gy=HZ+(EY-SZB)*sz;let w,h,dep=.3;
 if(s.o){const o=s.o;if(o.vx==null&&o.M){let m=0;for(const f of o.M)for(const p of f.v){const q=Math.hypot(p[0]-o.x,p[1]-o.y);if(q>m)m=q}o.vx=m}const ext=Math.max(o.vx||0,o.rr||Math.hypot(o.hl||.5,o.hw||.5));w=sz*ext*2.6+4;h=sz*((o.h||1)+.4);dep=ext+.15}
 else if(s.t==='C'){const Tc=ST[s.c.t]||{s:1};w=sz*Math.max(1.8,Tc.s*2.6)+4;h=sz*(Tc.s+.6)*1.35}
 else if(s.t==='G'){w=sz*1.8+4;h=sz*1.6}
 else{const ss=T?T.s:1,ww=T?(T.w||1):1;h=sz*(ss+((T&&T.z)||0)+.5)*1.35;w=Math.max(sz*ss*ww*1.9,sz*(T&&T.img?1.7:.8))+4}
 const top=gy-((s.z||0)-SZB)*sz-h,bot=gy+sz*.25;
 x.save();if(!mlClip(cxr-w/2,cxr+w/2,top,bot,s.ty-dep)){x.restore();SZB=0;return}x.clip();try{drawSp(s,now)}finally{x.restore();SZB=0}}
// Nacht: Welt blaeulich abdunkeln, dann Lichthoefe der Lampen und Schilder addieren
function nightFx(px,py,dx,dy,plx,ply,inv){
 x.globalCompositeOperation='multiply';x.fillStyle=OUT.tint||'#9aa6dc';x.fillRect(0,0,VW,VH);if(GQ==0){x.globalCompositeOperation='source-over';return}x.globalCompositeOperation='lighter';
 for(const L of LSRC){const ax=L.x-px,ay=L.y-py,tx=inv*(dy*ax-dx*ay),ty=inv*(-ply*ax+plx*ay);if(ty<.25)continue;
  const sz=PV/ty,sx=VW/2*(1+tx/ty),ci=sx|0;if(ci<-40||ci>VW+40)continue;const sy=HZ+EY*sz-L.z*sz;if(ML?!mlVisPt(sx,sy,ty-.4):(ci>=0&&ci<VW&&Z[ci]<ty-.4))continue;
  const r=Math.max(3,L.r*sz),q=x.createRadialGradient(sx,sy,0,sx,sy,r);q.addColorStop(0,'rgba('+L.c+',.55)');q.addColorStop(.35,'rgba('+L.c+',.18)');q.addColorStop(1,'rgba('+L.c+',0)');
  x.fillStyle=q;x.fillRect(sx-r,sy-r,2*r,2*r)}
 x.globalCompositeOperation='source-over'}
// Gegner-Finder: Pfeile um das Fadenkreuz zeigen zu den naechsten Gegnern, die man nicht sieht
// (sobald nur noch wenige uebrig sind oder man eine Weile keinen gesehen hat)
const EF={seen:0,t:0,vis:{},lst:[],a:0};
function enemyFinder(P,gx,now){if(!S||!S.e||!P||!P.al)return;
 const al=S.e.filter(e=>!e.dead);if(!al.length){EF.a=0;EF.seen=now;return}
 const ca=Math.cos(me.a),sa=Math.sin(me.a),mz=me.z||0,half=Math.atan(FOVK)*.95;
 if(now-EF.t>.25){EF.t=now;   // Sichtpruefung nur 4x pro Sekunde, nur fuer die 6 naechsten
  const L=al.map(e=>[Math.hypot(e.x-me.x,e.y-me.y),e]).sort((p,q)=>p[0]-q[0]).slice(0,6);EF.lst=[];let any=false;
  for(const[d,e]of L){const ez=e.z||0,dx=e.x-me.x,dy=e.y-me.y,f=dx*ca+dy*sa,sd=-dx*sa+dy*ca,rel=Math.atan2(sd,f);
   let see=false;if(d<22&&Math.abs(rel)<half){if(ML)see=mlLos(me.x,me.y,mz+.6,e.x,e.y,ez+.6);else{const r=cast(me.x,me.y,dx/(d||1e-6),dy/(d||1e-6));see=r.d>d-.3}}
   if(see)any=true;else EF.lst.push(e)}
  if(any)EF.seen=now}
 const need=al.length<=5||now-EF.seen>4;EF.a+=((need&&EF.lst.length?1:0)-EF.a)*Math.min(1,dt*4);if(EF.a<.03)return;
 const R=Math.min(VW,VH)*.24,cy=VH/2;x.save();x.textAlign='center';x.font='bold 9px monospace';
 for(const e of EF.lst.slice(0,3)){if(e.dead)continue;const dx=e.x-me.x,dy=e.y-me.y,d=Math.hypot(dx,dy),f=dx*ca+dy*sa,sd=-dx*sa+dy*ca,rel=Math.atan2(sd,f),ang=rel-Math.PI/2;
  const X=gx+Math.cos(ang)*R,Y=cy+Math.sin(ang)*R,col=bossT(e.t)?'#f4f':'#ff4040',pu=1+.12*Math.sin(now*6);
  x.globalAlpha=EF.a*(.55+.35*Math.max(0,1-d/30));mArrow(X,Y,ang,6*pu,col,'#000');
  const dz=(e.z||0)-(me.z||0),tx=X+Math.cos(ang)*-14,ty=Y+Math.sin(ang)*-14+3,lab=Math.round(d)+'m'+(dz>.8?' \u2191':dz<-.8?' \u2193':'');
  x.fillStyle='#000';x.fillText(lab,tx+.6,ty+.6);x.fillStyle='#fff';x.fillText(lab,tx,ty)}
 x.restore();x.globalAlpha=1}
function hud(){
 const P=S.p[id],w=WP[me.w],gx=VW/2,now=performance.now()/1000;
 x.fillStyle=vg;x.fillRect(0,0,VW,VH);if(fl>0){x.fillStyle='rgba(255,190,80,.08)';x.fillRect(0,0,VW,VH)}mini();
 for(let i=TR.length-1;i>=0;i--){const q=TR[i];q.l-=dt;if(q.l<=0){TR.splice(i,1);continue}x.globalAlpha=q.l/q.m;x.strokeStyle=q.c;x.lineWidth=q.w;x.beginPath();x.moveTo(VM.mx+q.ox*.3,VM.my);x.lineTo(gx+q.tx,VH/2+q.ty);x.stroke()}x.globalAlpha=1;
 for(let i=PT.length-1;i>=0;i--){const q=PT[i];q.l-=dt;if(q.l<=0){PT.splice(i,1);continue}q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;x.fillStyle=q.c;x.fillRect(q.x,q.y,q.s||2,q.s||2)}
 drawTr();
 drawWeapon(P,now);
 killMark(P,gx);
 enemyFinder(P,gx,now);
 if(BR){brZone();brHud(P,now)}else if(typeof brIsle=='function'&&brIsle()){x.save();x.textAlign='center';brVehHud(P)}
 if(typeof goreHud=='function')goreHud(P,gx,now);
 if(typeof achHud=='function')achHud();
 if(hm>0){x.strokeStyle='#f33';x.lineWidth=1.5;x.beginPath();for(const[a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.moveTo(gx+a*4,VH/2+b*4);x.lineTo(gx+a*9,VH/2+b*9)}x.stroke()}
 const DRV=typeof BRD!='undefined'&&BRD.car&&(BR||cur===BRI);if(DRV){}else if(VM.ak<.4){const g=(2.5+rec*4+(me.z>0?2:0))*(WP[me.w]&&WP[me.w].sp>.06?1.5:1);x.fillStyle='#000a';x.fillRect(gx-1,VH/2-g-4.5,2,5);x.fillRect(gx-1,VH/2+g-.5,2,5);x.fillRect(gx-g-4.5,VH/2-1,5,2);x.fillRect(gx+g-.5,VH/2-1,5,2);
  x.fillStyle='#fff';x.fillRect(gx-.5,VH/2-g-4,1,4);x.fillRect(gx-.5,VH/2+g,1,4);x.fillRect(gx-g-4,VH/2-.5,4,1);x.fillRect(gx+g,VH/2-.5,4,1);x.fillRect(gx-.5,VH/2-.5,1,1)}
 else if(!VM.sc){x.fillStyle='#000a';x.fillRect(gx-1.5,VH/2-1.5,3,3);x.fillStyle='#ff3b3b';x.fillRect(gx-1,VH/2-1,2,2)}
 if(hurtFl>0){x.fillStyle='rgba(255,0,0,'+hurtFl+')';x.fillRect(0,0,VW,VH)}
 poopHud(P,dt);
 if(healFl>0){healFl-=dt;x.fillStyle='rgba(80,255,140,'+(healFl*.5).toFixed(2)+')';x.fillRect(0,0,VW,VH)}
 ultHud(P,now);ggHud(P,now);fpsHud();
 if(P.al&&P.hp<30){const q=x.createRadialGradient(gx,VH/2,VH*.3,gx,VH/2,VW*.6);q.addColorStop(0,'rgba(200,0,0,0)');q.addColorStop(1,'rgba(200,0,0,'+(.3+.15*Math.sin(now*6)).toFixed(2)+')');x.fillStyle=q;x.fillRect(0,0,VW,VH)}
 // Statusleiste unten links: Leben, Ruestung, Waffe, Munition
 {const bx=8,by=VH-22,bw=104;x.fillStyle='#000b';x.fillRect(bx-2,by-2,bw+4,19);
  const q=x.createLinearGradient(bx,0,bx+bw,0);q.addColorStop(0,'#8e1414');q.addColorStop(1,P.hp<30?'#ff3b3b':'#e8482e');x.fillStyle='#2a0d0d';x.fillRect(bx,by,bw,10);x.fillStyle=q;x.fillRect(bx,by,bw*Math.max(0,P.hp)/100,10);x.fillStyle='#fff3';x.fillRect(bx,by,bw*Math.max(0,P.hp)/100,2);
  x.fillStyle='#0d1a2e';x.fillRect(bx,by+11,bw,4);x.fillStyle='#4aa3ff';x.fillRect(bx,by+11,bw*(P.ar||0)/100,4);
  x.font='bold 9px monospace';x.textAlign='left';x.fillStyle='#fff';x.fillText('HP '+(P.hp|0),bx+3,by+8.5);if(P.ar){x.textAlign='right';x.fillStyle='#bfe0ff';x.fillText('RÜSTUNG '+(P.ar|0),bx+bw-3,by+8.5);x.textAlign='left'}
  if(!DRV){x.font='bold 11px monospace';x.fillStyle='#000a';x.fillText(w.nm,bx+bw+9,by+5);x.fillStyle='#fd4';x.fillText(w.nm,bx+bw+8,by+4);
  x.font='bold 10px monospace';const am=w.am?P.am[me.w]:null;x.fillStyle=am===0?'#f55':'#fff';x.fillText(w.am?'Munition '+am+' / '+MX[me.w]:me.w?'Munition ∞':'',bx+bw+8,by+15);
  x.font='8px monospace';let xx=8;const OA=owned(me.lo||63),ci=Math.max(0,OA.indexOf(me.w)),o0=OA.length>13?Math.max(0,Math.min(OA.length-13,ci-6)):0,OL=OA.slice(o0,o0+13),cmp=OL.reduce((n,v,k)=>n+((k+1+o0)+' '+trs(SN[v])).length*4.9+8,0)>270;OL.forEach((v,k)=>{const t=cmp?''+(k+1+o0):(k+1+o0)+' '+trs(SN[v]),tw=t.length*4.9+6;x.fillStyle=v==me.w?'#fd4':'#000a';x.fillRect(xx,by-15,tw,10);x.fillStyle=v==me.w?'#000':'#bbb';x.fillText(t,xx+3,by-7.5);xx+=tw+2})}}
 // Spezialwaffe des Charakters (Q)
 if(CHARS[P.ch|0]){const qx=8,qy=VH-52,qw=96,on=P.ua>0,rdy=!(P.qc>0),k=on?P.ua/(P.um||1):rdy?1:1-P.qc/(CHARS[P.ch|0][3]||SPEC_CD);x.fillStyle='#000b';x.fillRect(qx-2,qy-11,qw+4,19);x.fillStyle='#2a1a0d';x.fillRect(qx,qy,qw,6);
  x.fillStyle=on?'#5ee8ff':rdy?(Math.sin(now*6)>0?'#ffd23f':'#ff9a2a'):'#8a5a2a';x.fillRect(qx,qy,qw*k,6);x.font='bold 8px monospace';x.textAlign='left';x.fillStyle=rdy||on?'#fff':'#bbb';x.fillText((TOUCH?'':GP.pad?'X':typeof keyName=='function'?keyName(KB.ult):'Q')+'  '+CHARS[P.ch|0][2]+(on?'  AKTIV':rdy?'':'  '+Math.ceil(P.qc)+'s'),qx+1,qy-3)}
 x.font='bold 12px monospace';x.textAlign='left';x.fillStyle='#fff';
 x.fillText(S.st?storyHudTop():S.gg?ggTop(P):S.br?'BATTLE ROYALE':S.dm?'DEATHMATCH':S.sb?'SANDBOX   Gegner '+S.e.filter(e=>!e.dead).length+'   B = Werkzeuge':'WELLE '+S.wv+'   Gegner '+S.e.filter(e=>!e.dead).length+(mode==1&&best?'  Rekord '+best:''),8,14);if(S.st)storyHud();if(hostCode&&mode==1)x.fillText('Raum-Code: '+hostCode,8,S.st?42:28);
 x.textAlign='right';
 if(!S.br)S.p.forEach((p,k)=>{if(p.on){x.fillStyle=PC[p.i];x.fillText((p.i==id?'> ':'')+(p.nm||'P'+(p.i+1))+'  '+(p.al?p.hp|0:'tot')+'  '+p.sc,VW-8,14+k*14)}});
 coinHud();
 x.textAlign='center';x.fillStyle='#fff';x.font='bold 16px monospace';
 {const B=S.e.find(e=>(e.t==10||e.t==19||bossT(e.t))&&!e.dead);if(B){const bw=220,bx0=gx-bw/2;x.fillStyle='#000a';x.fillRect(bx0-2,38,bw+4,14);x.fillStyle=B.hp<B.mh*.5?'#f80':B.t==19||B.t==35?'#a2c':'#c22';x.fillRect(bx0,40,bw*Math.max(0,B.hp/B.mh),10);x.fillStyle='#fff3';x.fillRect(bx0,40,bw*Math.max(0,B.hp/B.mh),2);x.font='bold 11px monospace';x.fillStyle='#fff';x.textAlign='center';x.fillText(bossName(B.t),gx,36);x.font='bold 16px monospace'}}
 if(!P.al&&!S.br){x.fillStyle='rgba(120,0,0,.5)';x.fillRect(0,0,VW,VH);x.fillStyle='#fff';x.fillText(S.st&&S.st.lives<=0&&P.rt<=0?'KEINE LEBEN MEHR - dein Team muss durchhalten!':'DU BIST TOT - Respawn in '+Math.max(0,Math.ceil(P.rt)),VW/2,VH/2)}
 else if(!S.dm&&!S.sb&&!S.gg&&!S.e.some(e=>!e.dead)&&(!S.st||S.st.ph=='play'))x.fillText(S.st&&S.st.wv>=S.st.wm?'Der Boss kommt...':'Nächste Welle kommt...',VW/2,50);
 if(bn>0){const bo=S.st?S.st.boss:S.wv%5==0,sc=1+Math.max(0,bn-3.2)*1.5;x.save();x.translate(VW/2,70);x.scale(sc,sc);x.globalAlpha=Math.min(1,bn);x.font='bold 26px monospace';const t=S.st?storyBanner():bo?'WELLE '+S.wv+' - BOSS: '+bossName(coopBoss(S.wv))+'!':'WELLE '+S.wv;x.fillStyle='#000a';x.fillText(t,1.5,1.5);x.fillStyle=bo?'#f44':'#fd4';x.fillText(t,0,0);x.restore();x.globalAlpha=1;x.font='bold 16px monospace'}
 if(document.pointerLockElement!==cv&&!GP.on&&!pmOpen){x.fillStyle='#fd4';x.fillText('KLICKEN ZUM STEUERN',VW/2,VH/2-40)}
 if(paused){x.fillStyle='rgba(0,0,0,.5)';x.fillRect(0,0,VW,VH);x.fillStyle='#fff';x.fillText('PAUSE  (P = weiter)',VW/2,VH/2)}
 if(muted){x.font='10px monospace';x.fillStyle='#aaa';x.textAlign='left';x.fillText('Ton aus (N)',8,VH-46);x.textAlign='center';x.font='bold 16px monospace'}
 if(lost){x.fillStyle='#f55';x.fillText('VERBINDUNG ZUM HOST VERLOREN',VW/2,VH/2)}
}
// ---------- Hauptschleife ----------
let last=performance.now();
// Fehler in einem einzelnen Bild duerfen das Spiel nicht einfrieren: naechstes Bild wird zuerst angefordert, Fehler nur gemeldet
const ERRS=[];
const FPSC={n:0,t:0,v:0,last:0};
function loop(t){
 requestAnimationFrame(loop);
 if(FPSL&&t-FPSC.last<1000/FPSL-2)return;FPSC.last=t;FPSC.n++;if(t-FPSC.t>=500){FPSC.v=Math.round(FPSC.n*1000/(t-FPSC.t));FPSC.n=0;FPSC.t=t}
 try{frame(t)}catch(e){if(ERRS.length<20){ERRS.push((e&&e.stack||String(e)).slice(0,400));console.error(e)}try{XW.globalCompositeOperation=XH.globalCompositeOperation='source-over';XW.globalAlpha=XH.globalAlpha=1}catch(_){}}
}
function frame(t){
 dt=Math.min(.05,Math.max(0,(t-last)/1000)||0);last=t;
 if(mode){if(inMenuCls!==0){inMenuCls=0;document.body.classList.remove('inmenu')}
  if(pmOpen)padMenu();padPoll();
  if(mode==1){
    if(SBX&&!story)sbTick(dt);if(story)storyTick(dt);else if(!paused)sim(dt);if(!dm&&!story&&!SBX&&!GG&&wave>best){best=wave;try{localStorage.hfBest=wave}catch(e){}}S={t:'s',m:cur,dm:dm,ev:EV,b:BS,p:players,e:E,j:J,k:PK,wv:wave,z:ZN,st:story?SS:undefined,sb:SBX&&!story?1:0,gg:GG&&!story?1:0,gw:GGW,gb:ML&&ML.gb.length?ML.gb:0};if(BR||(typeof brIsle=="function"&&brIsle()))brState();
   snapT-=dt;if(snapT<=0){snapT=.05;const m=JSON.stringify(S,rnd);chs.forEach(c=>{if(c&&(c.readyState=='open'||c.open))c.send(m)});EV=[];BS.length=0}
  }
   if(S&&S.p){if(mode==2&&S.m!==undefined&&S.m!==cur)loadMap(S.m);local();if(S.st)storyClient();if(S.st&&storyFull()){toHud();storyScreen()}else{render();if(S.st)storyOverlay()}}
   else if(mode==2){toHud();x.fillStyle='#0b0b0e';x.fillRect(0,0,VW,VH);x.fillStyle='#fd4';x.font='bold 14px monospace';x.textAlign='center';x.fillText('Verbunden! Warte, bis der Host startet...',VW/2,VH/2)}
 }else if(typeof attract=='function')attract(t);
}
function boot(){storyMenu();if(typeof menuInit=='function')menuInit();if(typeof edInit=='function')edInit();if(typeof achInit=='function')achInit();requestAnimationFrame(loop)}
