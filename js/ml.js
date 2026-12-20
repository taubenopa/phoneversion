// TAUBENGAME - Mehrstockwerk-Engine (nur fuer Karten mit "ml", z. B. Taubenstudios)
// Die Welt besteht aus mehreren Ebenen (Stockwerken) uebereinander, jede 1 Einheit hoch. Pro Ebene und Feld:
//   W  = Wand-Textur (0 = frei), PB = fester Teil unten (0..1, 1 = ganze Wand), PT = fester Teil oben ab (1 = nichts)
//        -> Stufen, Bruestungen, Fenster (Bruestung unten, Sturz oben, dazwischen Glas)
//   GS = Glas: 0 keins, 1 heil (blockiert, durchsichtig), 2 kaputt (offen)
//   SL = Decke/Boden auf Hoehe h (h = 1..NL), FT = Bodentextur der Ebene, CT = Deckentextur (Unterseite), TT = Textur oben auf Teilbloecken
// Gezeichnet wird spaltenweise von vorne nach hinten mit Tiefenpuffer (DP); Figuren werden per Tiefenpuffer zugeschnitten.
let ML=null;
const MLSTEP=.27,MLPH=.86,MLLR=2;
function mlReset(){ML=null}
// ---------- Aufbau (wird von der Karte benutzt) ----------
function mlInit(nl){const NN=N*N,A=(T,v)=>{const a=new T(NN);if(v)a.fill(v);return a};
 ML={nl,NN,TOPDEF:1,CEILDEF:1,ROOFT:1,W:[],PB:[],PT:[],GS:[],FT:[],CT:[],TT:[],SL:[],PAD:[],LL:[],lights:[],gb:[],gbSet:new Set(),amb:.2,
  faces:null,planes:null,TX:{},EDGE:0,ver:0};
 for(let l=0;l<nl;l++){ML.W.push(A(Uint8Array));ML.PB.push(A(Float32Array));ML.PT.push(A(Float32Array,1));ML.GS.push(A(Uint8Array));ML.FT.push(A(Uint8Array));ML.CT.push(A(Uint8Array));ML.TT.push(A(Uint8Array));ML.PAD.push(A(Uint8Array))}
 for(let h=0;h<=nl;h++)ML.SL.push(A(Uint8Array));ML.SL[0].fill(1);
 return ML}
const mlR=(x,y,w,h,f)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<N&&j<N)f(j*N+i,i,j)};
function mlWall(l,x,y,w,h,t){mlR(x,y,w,h,c=>{ML.W[l][c]=t;ML.PB[l][c]=1;ML.PT[l][c]=1;ML.GS[l][c]=0})}
// unsichtbare Grenze (Kartenrand oben): blockiert alles, ist aber nicht zu sehen und nicht zerstoerbar
function mlBarrier(l,x,y,w,h){mlR(x,y,w,h,c=>{ML.W[l][c]=1;ML.PB[l][c]=0;ML.PT[l][c]=1;ML.GS[l][c]=3})}
function mlClear(l,x,y,w,h){mlR(x,y,w,h,c=>{ML.W[l][c]=0;ML.PB[l][c]=0;ML.PT[l][c]=1;ML.GS[l][c]=0})}
// Teilblock: unten fest bis b, oben fest ab t, Glas dazwischen (g=1), tt = Textur oben drauf
function mlPart(l,x,y,w,h,t,b,top,g,tt){mlR(x,y,w,h,c=>{ML.W[l][c]=t;ML.PB[l][c]=b;ML.PT[l][c]=top==null?1:top;ML.GS[l][c]=g?1:0;if(tt)ML.TT[l][c]=tt})}
function mlSlab(h,x,y,w,hh,ft,ct){mlR(x,y,w,hh,c=>{ML.SL[h][c]=1;if(h<ML.nl&&ft)ML.FT[h][c]=ft;if(h>0&&ct)ML.CT[h-1][c]=ct})}
function mlHole(h,x,y,w,hh){mlR(x,y,w,hh,c=>{ML.SL[h][c]=0})}
function mlFloor(l,x,y,w,h,t){mlR(x,y,w,h,c=>{ML.FT[l][c]=t})}
function mlCeil(l,x,y,w,h,t){mlR(x,y,w,h,c=>{ML.CT[l][c]=t})}
// Treppe/Rampe: n Felder ab (x,y) in Richtung (dx,dy), steigt von b0 bis b1 innerhalb der Ebene l
function mlRamp(l,x,y,dx,dy,n,b0,b1,t,tt,wide,sx,sy){for(let k=0;k<n;k++){const b=b0+(b1-b0)*(k+1)/n;for(let q=0;q<(wide||1);q++){const i=x+dx*k+(sx||0)*q,j=y+dy*k+(sy||0)*q;mlPart(l,i,j,1,1,t,b,1,0,tt)}}}
function mlLight(x,y,z,r,s,lv){ML.lights.push({x,y,z,r,s,lv:lv==null?Math.floor(z):lv})}
function mlPad(l,x,y,k){ML.PAD[l][y*N+x]=k||1}
// Texturen: Leinwand 64x64 (+ Leuchtebene) -> Farbtabellen pro Helligkeitsstufe
function mlTex(id,cv,em){const g=cv.getContext('2d').getImageData(0,0,64,64).data,e=em?em.getContext('2d').getImageData(0,0,64,64).data:null,LV=LVN,out=new Uint32Array(LV*4096);
 for(let lv=0;lv<LV;lv++){const f=Math.max(.04,lv/(LV-1));for(let p=0;p<4096;p++){const o=p*4;let r=g[o]*f,gg=g[o+1]*f,b=g[o+2]*f;
  if(e&&e[o+3]>10){const a=e[o+3]/255;r=Math.max(r,e[o]*a);gg=Math.max(gg,e[o+1]*a);b=Math.max(b,e[o+2]*a)}
  out[lv*4096+p]=(255<<24)|((b|0)<<16)|((gg|0)<<8)|(r|0)}}
 ML.TX[id]=out}
// ---------- Nach dem Aufbau: Listen fuer den Renderer, Licht, Wegsuche ----------
function mlFinish(M){if(!ML)return;const{nl,NN}=ML;
 // Ebene 0 fuer alte Systeme (Minimap-Uebersicht, Zufallspunkte): volle Waende
 for(let c=0;c<NN;c++)if(ML.W[0][c]&&ML.PB[0][c]>=1)G[c]=G[c]||(ML.W[0][c]&255)||1;
 mlBuildLists();if(!ML.LLready)mlBuildLight();ML.FD=new Int16Array(nl*NN);mlSurf()}
function mlBuildLists(){const{nl,NN}=ML;ML.faces=new Array(NN);ML.planes=new Array(NN);ML.ver++;
 for(let c=0;c<NN;c++){const F=[],P=[];
  P.push({h:0,t:ML.FT[0][c]||ML.TOPDEF,l:0,u:0});
  for(let l=0;l<nl;l++){const w=ML.W[l][c],b=ML.PB[l][c],t=ML.PT[l][c],g=ML.GS[l][c];
   if(w&&l>0&&!ML.SL[l][c]&&b>0)P.push({h:l,t:w,l,u:1});   // haengender Block: Unterseite
   if(w){if(b>=1)F.push({z0:l,z1:l+1,t:w,l,k:0});else{if(b>0){F.push({z0:l,z1:l+b,t:w,l,k:0});P.push({h:l+b,t:ML.TT[l][c]||w,l,u:0})}
     if(t<1){F.push({z0:l+t,z1:l+1,t:w,l,k:0});P.push({h:l+t,t:w,l,u:1})}
     if(g==1)F.push({z0:l+b,z1:l+t,t:0,l,k:1})}}
   const h=l+1;if(h<=nl){const full=w&&b>=1,above=h<nl?(ML.W[h][c]&&ML.PB[h][c]>=1):false;
    if(ML.SL[h][c]){if(!full)P.push({h,t:ML.CT[l][c]||ML.CEILDEF,l,u:1});if(h<nl){if(!above)P.push({h,t:ML.FT[h][c]||ML.TOPDEF,l:h,u:0})}else P.push({h,t:ML.ROOFT||ML.TOPDEF,l:nl-1,u:0})}
    else if(full&&!above)P.push({h,t:ML.WALLTOP||w,l:Math.min(h,nl-1),u:0})}}
  P.sort((a,b)=>a.h-b.h);
  ML.faces[c]=F;ML.planes[c]=P}}
// Licht pro Ebene (2x2 pro Feld), Waende werfen Schatten
function mlBuildLight(){const{nl}=ML,W2=N*MLLR;ML.LL=[];
 for(let l=0;l<nl;l++){const f=new Float32Array(W2*W2);
  for(const L of ML.lights){if(L.lv!==l&&!(L.all&&L.lv<=l))continue;const r=L.r;
   for(let j=Math.max(0,(L.y-r)*MLLR|0);j<Math.min(W2,(L.y+r)*MLLR+1);j++)for(let i=Math.max(0,(L.x-r)*MLLR|0);i<Math.min(W2,(L.x+r)*MLLR+1);i++){
    const px=(i+.5)/MLLR,py=(j+.5)/MLLR,d=Math.hypot(px-L.x,py-L.y)/r;if(d>=1)continue;
    if(!mlSeeFlat(l,L.x,L.y,px,py))continue;f[j*W2+i]+=L.s*(1-d)*(1-d*.4)}}
  if(ML.sun){   // Tageslicht: Felder unter freiem Himmel hell, weich auslaufend durch Tueren und Fenster
   const o=new Float32Array(W2*W2);for(let j=0;j<W2;j++)for(let i=0;i<W2;i++){const c=((j/MLLR)|0)*N+((i/MLLR)|0);let op=1;for(let h=l+1;h<=nl;h++)if(ML.SL[h][c]){op=0;break}if(op&&ML.W[l][c]&&ML.PB[l][c]>=1&&!ML.GS[l][c])op=0;o[j*W2+i]=op}
   const t=new Float32Array(W2*W2),R=2;for(let p=0;p<2;p++){for(let j=0;j<W2;j++){let a=0;for(let i=-R;i<W2+R;i++){if(i+R<W2)a+=o[j*W2+i+R];if(i-R-1>=0)a-=o[j*W2+i-R-1];if(i>=0&&i<W2)t[j*W2+i]=a/(2*R+1)}}
    for(let i=0;i<W2;i++){let a=0;for(let j=-R;j<W2+R;j++){if(j+R<W2)a+=t[(j+R)*W2+i];if(j-R-1>=0)a-=t[(j-R-1)*W2+i];if(j>=0&&j<W2)o[j*W2+i]=a/(2*R+1)}}}
   for(let i=0;i<f.length;i++)f[i]+=ML.sun*o[i]}
  const o=new Uint8Array(W2*W2);for(let i=0;i<f.length;i++)o[i]=Math.min(255,Math.round(Math.min(1.6,f[i])*150));ML.LL.push(o)}}
function mlSeeFlat(l,x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d*3);for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n,c=(y|0)*N+(x|0);if(ML.W[l][c]&&ML.PB[l][c]>=1&&!(Math.abs(x-x1)<.6&&Math.abs(y-y1)<.6))return false}return true}
const mlLL=(l,x,y)=>{if(!ML||l<0||l>=ML.nl)return 0;const W2=N*MLLR,i=x*MLLR|0,j=y*MLLR|0;return i<0||j<0||i>=W2||j>=W2?0:ML.LL[l][j*W2+i]/150};
// Helligkeit 0..1 fuer Figuren und Modelle an (x,y,z)
function mlBright(x,y,z){return Math.min(1,ML.amb+mlLL(Math.max(0,Math.min(ML.nl-1,Math.floor(z+.05))),x,y)*.85)}

// ---------- Abfragen fuer Physik, Schuesse, KI ----------
function mlCellSolid(l,c,zl){   // zl = Hoehe innerhalb der Ebene (0..1)
 const w=ML.W[l][c];if(!w)return false;const b=ML.PB[l][c];if(b>=1||zl<b)return true;if(zl>=ML.PT[l][c])return true;return ML.GS[l][c]==1||ML.GS[l][c]==3}
function mlSolidAt(x,y,z){if(x<0||y<0||x>=N||y>=N)return true;if(z<0)return true;const l=Math.floor(z);if(l>=ML.nl)return false;return mlCellSolid(l,(y|0)*N+(x|0),z-l)}
// Ist der Bereich z0..z1 an (x,y) blockiert (Wand, Glas, Bruestung, Decke dazwischen)?
function mlBlocked(x,y,z0,z1){if(x<0||y<0||x>=N||y>=N)return true;const c=(y|0)*N+(x|0);
 for(let l=Math.max(0,Math.floor(z0));l<=Math.min(ML.nl-1,Math.floor(z1));l++){const w=ML.W[l][c];if(w){const b=ML.PB[l][c],t=ML.PT[l][c],a=Math.max(z0,l)-l,e=Math.min(z1,l+1)-l;
   if(b>=1)return true;if(a<b)return true;if(e>t)return true;if((ML.GS[l][c]==1||ML.GS[l][c]==3)&&e>b&&a<t)return true}}
 for(let h=Math.ceil(z0+1e-4);h<=Math.floor(z1-1e-4);h++)if(h>0&&h<=ML.nl&&ML.SL[h][c])return true;return false}
// hoechste begehbare Flaeche an (x,y) unterhalb z+STEP
function mlGroundPt(x,y,z){if(x<0||y<0||x>=N||y>=N)return 0;const c=(y|0)*N+(x|0),lim=z+MLSTEP;
 for(let l=Math.min(ML.nl-1,Math.floor(lim));l>=0;l--){const w=ML.W[l][c],b=ML.PB[l][c];
  if(w&&b>=1){if(l+1<=lim+1e-6)return l+1;continue}
  if(w&&b>0&&l+b<=lim+1e-6&&!(ML.GS[l][c]==1&&ML.PT[l][c]<=b+.05))return l+b;
  if((l==0||ML.SL[l][c])&&l<=lim+1e-6)return l}
 return 0}
function mlGround(x,y,z,r){r=r==null?.17:r;return Math.max(mlGroundPt(x-r,y-r,z),mlGroundPt(x+r,y-r,z),mlGroundPt(x-r,y+r,z),mlGroundPt(x+r,y+r,z))}
// Decke ueber z an (x,y)
function mlCeilPt(x,y,z){if(x<0||y<0||x>=N||y>=N)return 99;const c=(y|0)*N+(x|0);
 for(let l=Math.max(0,Math.floor(z));l<ML.nl;l++){const w=ML.W[l][c];if(w){const b=ML.PB[l][c],t=ML.PT[l][c];if(b>=1&&l>z)return l;if(t<1&&l+t>z+.01)return l+t}
  if(l+1<=ML.nl&&ML.SL[l+1]&&ML.SL[l+1][c]&&l+1>z)return l+1}
 return 99}
function mlCeilAt(x,y,z,r){r=r==null?.17:r;return Math.min(mlCeilPt(x-r,y-r,z),mlCeilPt(x+r,y-r,z),mlCeilPt(x-r,y+r,z),mlCeilPt(x+r,y+r,z))}
// Kann ein Koerper (Radius r, Fuesse bei z) hier stehen?
function mlFree(a,b,r,z,ph){z=z||0;const z0=z+MLSTEP,z1=z+(ph||MLPH);return!mlBlocked(a-r,b-r,z0,z1)&&!mlBlocked(a+r,b-r,z0,z1)&&!mlBlocked(a-r,b+r,z0,z1)&&!mlBlocked(a+r,b+r,z0,z1)}
// 3D-Strahl: von (x,y,z) in Richtung (rx,ry) (normiert), Steigung s (dz pro Einheit), bis maxd. Gibt Entfernung, Endhoehe und durchquerte Scheiben zurueck
function mlRay(x,y,z,rx,ry,s,maxd,glassStop){
 let mx=x|0,my=y|0;const ddx=Math.abs(1/(rx||1e-9)),ddy=Math.abs(1/(ry||1e-9)),sx=rx<0?-1:1,sy=ry<0?-1:1;let tdx=(rx<0?x-mx:mx+1-x)*ddx,tdy=(ry<0?y-my:my+1-y)*ddy,t0=0;const gl=[];
 for(let it=0;it<400;it++){if(mx<0||my<0||mx>=N||my>=N)return{d:t0,z:z+s*t0,gl};const c=my*N+mx,t1=Math.min(tdx,tdy,maxd),za=z+s*t0,zb=z+s*t1;
  // Eintritt: steckt der Strahl hier in etwas Festem?
  if(it>0){const l=Math.floor(za);if(za<0)return{d:t0,z:za,gl};if(l<ML.nl&&ML.W[l][c]){const zl=za-l,b=ML.PB[l][c],t=ML.PT[l][c];
    if(b>=1||zl<b||zl>=t||ML.GS[l][c]==3)return{d:t0,z:za,gl};if(ML.GS[l][c]==1){if(glassStop)return{d:t0,z:za,gl,glass:l*ML.NN+c};gl.push(l*ML.NN+c)}}}
  // waagerechte Flaechen innerhalb des Feldes
  if(Math.abs(zb-za)>1e-6){let best=1e9;const lo=Math.min(za,zb),hi=Math.max(za,zb);
   const tryH=h=>{if(h>lo&&h<hi||(h==0&&lo<0)){const t=t0+(h-za)/s;if(t>=t0-1e-6&&t<best)best=t}};
   if(lo<0)tryH(0);for(let h=Math.ceil(lo);h<=Math.floor(hi);h++){if(h>0&&h<=ML.nl&&ML.SL[h][c])tryH(h);if(h>=1&&h-1<ML.nl&&ML.W[h-1][c]&&ML.PB[h-1][c]>=1)tryH(h)}
   for(let l=Math.max(0,Math.floor(lo));l<=Math.min(ML.nl-1,Math.floor(hi));l++){const w=ML.W[l][c];if(!w)continue;const b=ML.PB[l][c],t=ML.PT[l][c];if(b>0&&b<1)tryH(l+b);if(t<1)tryH(l+t)}
   if(best<1e9)return{d:Math.max(t0,best),z:z+s*Math.max(t0,best),gl}}
  if(t1>=maxd)return{d:maxd,z:z+s*maxd,gl};
  if(tdx<tdy){t0=tdx;tdx+=ddx;mx+=sx}else{t0=tdy;tdy+=ddy;my+=sy}}
 return{d:t0,z:z+s*t0,gl}}
// Sichtlinie zwischen zwei Punkten (Augenhoehe)
function mlLos(x0,y0,z0,x1,y1,z1){const d=Math.hypot(x1-x0,y1-y0);if(d<.05)return Math.abs(z1-z0)<1;const r=mlRay(x0,y0,z0,(x1-x0)/d,(y1-y0)/d,(z1-z0)/d,d,1);return r.d>=d-.05}
// ---------- Glas ----------
function mlBreak(k,fx){if(!ML||ML.gbSet.has(k))return;const l=Math.floor(k/ML.NN),c=k%ML.NN;if(ML.GS[l][c]!==1)return;ML.GS[l][c]=2;ML.gbSet.add(k);ML.gb.push(k);mlBuildCell(c);if(ML.H)mlSurfCell(l,c);
 if(fx!==0){const x0=c%N+.5,y0=(c/N|0)+.5,z0=l+(ML.PB[l][c]+ML.PT[l][c])/2;try{puff(x0,y0,z0,26,['#cfe8ff','#9fd0ff','#ffffff','#7fb5e6'],1.6,{g:7,l:.9,m:1,s:.03});glassSnd(x0,y0)}catch(e){}}}
function mlBuildCell(c){const keep=ML.faces;mlBuildLists()}
function glassSnd(x0,y0){try{const d=Math.hypot(x0-me.x,y0-me.y),v=Math.max(.05,1-d/22);nz(.25,'highpass',2500,6000,.22*v);for(let k=0;k<5;k++)tone(2400+Math.random()*3000,1800+Math.random()*2000,.05+Math.random()*.08,'triangle',.05*v,.02+k*.04)}catch(e){}}
// Client: kaputte Scheiben vom Host uebernehmen
function mlSync(gb){if(!ML||!gb)return;for(const k of gb)if(!ML.gbSet.has(k))mlBreak(k)}

// ---------- Wegsuche ueber alle Ebenen (Treppen, Rampen) ----------
function mlSurfCell(l,c){const NN=ML.NN,x=c%N+.5,y=(c/N|0)+.5;let h=-1;const w=ML.W[l][c],b=ML.PB[l][c],g=ML.GS[l][c];ML.H[l*NN+c]=-1;
 if(l==0&&ML.LAVA&&ML.LAVA[c])return;   // Lava meiden
 if(w&&b>=1)return;if(w&&(g==3||g==1))return;   // Wand, unsichtbare Grenze, heile Scheibe
 if(w&&b>0)h=l+b;else if(l==0||ML.SL[l][c])h=l;if(h<0)return;
 if(mlCeilPt(x,y,h)-h<.8)return;if(typeof objHit=="function"&&objHit(x,y,.25,h))return;ML.H[l*NN+c]=h;ML.CC[l*NN+c]=mlCeilPt(x,y,h)}
function mlSurf(){const{nl,NN}=ML;ML.H=new Float32Array(nl*NN).fill(-1);ML.CC=new Float32Array(nl*NN);
 for(let l=0;l<nl;l++)for(let c=0;c<NN;c++)mlSurfCell(l,c)}
function mlFlow(){const{nl,NN,H}=ML;const FD3=ML.FD;FD3.fill(-1);const q=[];
 for(const p of players)if(p.on&&p.al){const l=Math.max(0,Math.min(nl-1,Math.floor((p.z||0)+.05))),c=(p.y|0)*N+(p.x|0),k=l*NN+c;if(FD3[k]<0){FD3[k]=0;q.push(k)}}
 const cap=N>120?64:1e9;for(let h=0;h<q.length;h++){const k=q[h];if(FD3[k]>=cap)continue;const l=k/NN|0,c=k%NN,cx=c%N,cy=c/N|0,hz=H[k]<0?l:H[k];
  for(const d of D4){const nx=cx+d[0],ny=cy+d[1];if(nx<0||ny<0||nx>=N||ny>=N)continue;const n=ny*N+nx;
   for(let l2=Math.max(0,l-1);l2<=Math.min(nl-1,l+1);l2++){const k2=l2*NN+n;if(FD3[k2]>=0)continue;const h2=H[k2];if(h2<0)continue;
    if(hz-h2>MLSTEP+.2||h2-hz>1.05)continue;   // Gegner klettert bis ~.47 hoch und springt bis eine Etage runter
   const top=Math.max(h2,hz)+MLPH;if(ML.CC[k2]<top||ML.CC[k]<top)continue;FD3[k2]=FD3[k]+1;q.push(k2)}}}}
// Gegner folgt dem Abstandsfeld; gibt Richtung oder null
function mlStep(e){const{nl,NN,H}=ML,FD3=ML.FD,z=e.z||0,cx=e.x|0,cy=e.y|0;let bd=1e9,bx=0,by=0,f=0;
 let l0=Math.max(0,Math.min(nl-1,Math.floor(z+.05))),k0=l0*NN+cy*N+cx;
 if(FD3[k0]<0)for(const dl of[-1,1]){const l=l0+dl;if(l<0||l>=nl)continue;const k=l*NN+cy*N+cx;if(FD3[k]>=0&&H[k]>=0&&Math.abs(H[k]-z)<.45){l0=l;k0=k;break}}   // am Rand eines Lochs: Feld der Ebene darunter/darueber
 if(FD3[k0]>=0)bd=FD3[k0];const zr=H[k0]>=0&&Math.abs(H[k0]-z)<.45?H[k0]:z;
 for(const d of D4){const nx=cx+d[0],ny=cy+d[1];if(nx<0||ny<0||nx>=N||ny>=N)continue;const n=ny*N+nx;
  for(let l2=Math.max(0,l0-1);l2<=Math.min(nl-1,l0+1);l2++){const k2=l2*NN+n,v=FD3[k2];if(v<0||v>=bd)continue;if(H[k2]-zr>MLSTEP+.22||zr-H[k2]>1.07)continue;if(ML.CC[k2]<Math.max(H[k2],zr)+MLPH)continue;bd=v;bx=nx+.5-e.x;by=ny+.5-e.y;f=1}}
 if(!f)return null;const L=Math.hypot(bx,by)||1;return[bx/L,by/L]}
