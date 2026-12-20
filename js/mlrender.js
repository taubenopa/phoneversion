// TAUBENGAME - Zeichnen der Mehrstockwerk-Welt (siehe js/ml.js)
// Pro Bildschirmspalte laeuft ein Strahl Feld fuer Feld durch die Karte. In jedem Feld werden zuerst die Waende (Eintrittsseite)
// und dann die waagerechten Flaechen (Boeden, Decken, Stufen) aller Ebenen gezeichnet, immer nur in noch leere Pixel.
// MLDP = Tiefe pro Pixel: damit werden danach Figuren, Modelle und Partikel richtig verdeckt.
let MLDP=null,SZB=0;
function mlRender(px,py,dx,dy,plx,ply,ang){
 const W=VW,H=VH,NP=W*H;if(!MLDP||MLDP.length!==NP)MLDP=new Float32Array(NP);
 MLDP.fill(1e9);F32.fill(0);
 const nl=ML.nl,TX=ML.TX,FK=FOG*1.25,amb=ML.amb,LVm=LVN-1,step=GQ==0?2:1,ey=EY,hz=HZ,pv=PV,MAXD=46,W2=N*MLLR,LL=ML.LL,SLs=ML.SL;
 const hzr=Math.max(0,Math.min(H-1,Math.round(hz)));
 for(let i=0;i<W;i+=step){
  const cm=2*(i+(step-1)*.5)/W-1,rdx=dx+plx*cm,rdy=dy+ply*cm;
  let mx=px|0,my=py|0;const ddx=Math.abs(1/(rdx||1e-9)),ddy=Math.abs(1/(rdy||1e-9)),sx=rdx<0?-1:1,sy=rdy<0?-1:1;
  let tdx=(rdx<0?px-mx:mx+1-px)*ddx,tdy=(rdy<0?py-my:my+1-py)*ddy,t0=0,side=-1,cov=0,prev=-1;const gl=[];
  for(let it=0;it<220;it++){
   if(mx<0||my<0||mx>=N||my>=N)break;
   const c=my*N+mx,t1=Math.min(tdx,tdy);
   if(it>0){   // Waende an der Eintrittsseite
    const wx=px+rdx*t0,wy=py+rdy*t0;let u=side==0?wy-Math.floor(wy):wx-Math.floor(wx);if((side==0&&rdx<0)||(side==1&&rdy>0))u=1-u;const ui=Math.min(63,(u*64)|0),sc=pv/t0;
    const lx=wx-rdx*.04,ly=wy-rdy*.04,li=((ly*MLLR)|0)*W2+((lx*MLLR)|0),fog=1/(1+t0*FK),sd=side==1?.84:1;
    const F=ML.faces[c];
    for(let q=0;q<F.length;q++){const f=F[q];let ya=Math.ceil(hz+(ey-f.z1)*sc-.5),yb=Math.floor(hz+(ey-f.z0)*sc-.5);if(ya<0)ya=0;if(yb>H-1)yb=H-1;if(ya>yb)continue;
     if(f.k==1){gl.push(ya,yb,t0,u);continue}
     const lp=li>=0&&li<LL[f.l].length?LL[f.l][li]/150:0,br=Math.min(1,(amb+lp*.85)*fog*sd),T=TX[f.t]||TX[1],base=((br*LVm+.5)|0)*4096+ui,l=f.l;
     for(let r=ya;r<=yb;r++){const id=r*W+i;if(MLDP[id]<1e9)continue;const z=ey-(r+.5-hz)/sc;let v=((1-(z-l))*64)|0;if(v<0)v=0;else if(v>63)v=63;F32[id]=T[base+v*64];MLDP[id]=t0;cov++}}
    if(prev>=0)for(let h=1;h<=nl;h++)if(SLs[h][c]&&!SLs[h][prev]){   // sichtbare Kante einer Decke/Bodenplatte
     let ya=Math.ceil(hz+(ey-h)*sc-.5),yb=Math.floor(hz+(ey-h+.09)*sc-.5);if(ya<0)ya=0;if(yb>H-1)yb=H-1;const T=TX[ML.EDGE]||TX[1],br=Math.min(1,(amb+.25)*fog),base=((br*LVm+.5)|0)*4096+ui;
     for(let r=ya;r<=yb;r++){const id=r*W+i;if(MLDP[id]<1e9)continue;F32[id]=T[base+((r-ya)*9&63)*64];MLDP[id]=t0;cov++}}
   }
   // waagerechte Flaechen: unter dem Auge von oben nach unten, ueber dem Auge von unten nach oben
   const P=ML.planes[c],ta=Math.max(t0,.03);let k0=0;while(k0<P.length&&P[k0].h<ey)k0++;
   for(let q=k0-1;q>=0;q--){const p=P[q];if(p.u)continue;const e=ey-p.h;let ya=Math.ceil(hz+e*pv/t1-.5),yb=Math.floor(hz+e*pv/ta-.5);if(ya<hzr)ya=hzr;if(yb>H-1)yb=H-1;if(ya>yb)continue;
    const T=TX[p.t]||TX[1],L=LL[p.l];
    for(let r=ya;r<=yb;r++){const id=r*W+i;if(MLDP[id]<1e9)continue;const dy2=r+.5-hz;if(dy2<=0)continue;const t=e*pv/dy2;if(t<t0-.002||t>t1+.002)continue;
     const wx=px+rdx*t,wy=py+rdy*t,li=((wy*MLLR)|0)*W2+((wx*MLLR)|0),lp=li>=0&&li<L.length?L[li]/150:0,br=Math.min(1,(amb+lp*.85)/(1+t*FK));
     F32[id]=T[((br*LVm+.5)|0)*4096+(((wy*64)|0)&63)*64+(((wx*64)|0)&63)];MLDP[id]=t;cov++}}
   for(let q=k0;q<P.length;q++){const p=P[q];if(!p.u)continue;const e=p.h-ey;let ya=Math.ceil(hz-e*pv/ta-.5),yb=Math.floor(hz-e*pv/t1-.5);if(ya<0)ya=0;if(yb>hzr)yb=hzr;if(ya>yb)continue;
    const T=TX[p.t]||TX[1],L=LL[p.l];
    for(let r=ya;r<=yb;r++){const id=r*W+i;if(MLDP[id]<1e9)continue;const dy2=hz-(r+.5);if(dy2<=0)continue;const t=e*pv/dy2;if(t<t0-.002||t>t1+.002)continue;
     const wx=px+rdx*t,wy=py+rdy*t,li=((wy*MLLR)|0)*W2+((wx*MLLR)|0),lp=li>=0&&li<L.length?L[li]/150:0,br=Math.min(1,(amb*.8+lp*.9)/(1+t*FK));
     F32[id]=T[((br*LVm+.5)|0)*4096+(((wy*64)|0)&63)*64+(((wx*64)|0)&63)];MLDP[id]=t;cov++}}
   if(cov>=H||t1>MAXD)break;
   prev=c;if(tdx<tdy){t0=tdx;tdx+=ddx;mx+=sx;side=0}else{t0=tdy;tdy+=ddy;my+=sy;side=1}
  }
  // Glas: dahinterliegende Pixel leicht blaeulich, mit Lichtreflex
  for(let g=0;g<gl.length;g+=4){const ya=gl[g],yb=gl[g+1],tg=gl[g+2],ug=gl[g+3],hl=((ug*7+ya*.03)%1)<.12;
   for(let r=ya;r<=yb;r++){const id=r*W+i;const d=MLDP[id];if(d<=tg)continue;const p=F32[id];
    if(d>=1e9){F32[id]=hl?0x50fff0e0:0x28ffd8b0;continue}
    let R=p&255,Gc=(p>>8)&255,Bc=(p>>16)&255;R=(R*.72+40)|0;Gc=(Gc*.78+52)|0;Bc=(Bc*.8+70)|0;if(hl){R=Math.min(255,R+60);Gc=Math.min(255,Gc+60);Bc=Math.min(255,Bc+60)}
    F32[id]=(255<<24)|(Bc<<16)|(Gc<<8)|R}}
  if(step==2&&i+1<W)for(let r=0;r<H;r++){const id=r*W+i;F32[id+1]=F32[id];MLDP[id+1]=MLDP[id]}
  Z[i]=MLDP[hzr*W+i];if(step==2&&i+1<W)Z[i+1]=Z[i];
 }
 x.putImageData(FI,0,0);
 // Himmel und Leere hinter alles Gezeichnete
 x.save();x.globalCompositeOperation='destination-over';
 const sk=SKYS[(OUT&&OUT.sky)||0],W2s=SKYW/ZF,o=(((ang/(2*Math.PI))%1+1)%1)*W2s|0;
 x.drawImage(sk,-o,hz-VH,W2s,VH);x.drawImage(sk,W2s-o,hz-VH,W2s,VH);x.fillStyle='#05060a';x.fillRect(0,0,VW,VH);x.restore();
}
// Sichtbarkeit eines Punktes (Figur in Tiefe t)
function mlVisPt(sx,sy,t){const i=sx|0,r=sy|0;if(i<0||r<0||i>=VW||r>=VH)return false;return MLDP[r*VW+i]>t}
// Zuschneiden: Pfad aus allen Pixeln im Rechteck, die weiter weg sind als t
function mlClip(x0,x1,y0,y1,t){x0=Math.max(0,Math.floor(x0));x1=Math.min(VW-1,Math.ceil(x1));y0=Math.max(0,Math.floor(y0));y1=Math.min(VH-1,Math.ceil(y1));if(x0>x1||y0>y1)return false;
 x.beginPath();let any=0,ps=-1,pe=-1,pi0=0;
 const flush=(i)=>{if(ps>=0){x.rect(pi0,ps,i-pi0,pe-ps);any=1}};
 for(let i=x0;i<=x1;i++){let r=y0,runs=0,s0=-1,e0=-1;
  while(r<=y1){while(r<=y1&&MLDP[r*VW+i]<=t)r++;if(r>y1)break;const s=r;while(r<=y1&&MLDP[r*VW+i]>t)r++;
   if(runs==0){s0=s;e0=r}else{x.rect(i,s,1,r-s);any=1}runs++}
  if(runs&&s0==ps&&e0==pe)continue;   // gleicher Abschnitt wie links daneben: zusammenfassen
  flush(i);if(runs){ps=s0;pe=e0;pi0=i}else{ps=-1;pe=-1}}
 flush(x1+1);return any}

// ---------- Mehrstockwerk: Hilfen fuer Spiellogik ----------
// Geschoss gegen Welt: Waende, Bruestungen, Decken (auch beim Durchfliegen), Glas zerspringt
function mlProjHit(j,jz){if(j.x<0||j.y<0||j.x>=N||j.y>=N||jz<0)return true;const pz=j.pz==null?jz:j.pz;j.pz=jz;const c=(j.y|0)*N+(j.x|0),l=Math.floor(jz);
 if(l<ML.nl&&ML.W[l][c]){const zl=jz-l,b=ML.PB[l][c],t=ML.PT[l][c];if(b>=1||zl<b||zl>=t||ML.GS[l][c]==3)return true;if(ML.GS[l][c]==1)mlBreak(l*ML.NN+c)}
 const lo=Math.min(pz,jz),hi=Math.max(pz,jz);for(let h=Math.ceil(lo-1e-6);h<=Math.floor(hi);h++)if(h>0&&h<=ML.nl&&ML.SL[h][c]&&lo<h&&hi>=h)return true;
 return false}
function mlPadAt(x,y,z){const l=Math.floor((z||0)+.05);if(l<0||l>=ML.nl||x<0||y<0||x>=N||y>=N)return 0;return ML.PAD[l][(y|0)*N+(x|0)]}
// Spawnpunkt fuer Gegner: nicht zu nah, nicht zu weit weg von den Spielern
function mlSpawnPick(){const L=ESP.filter(s=>{let d=1e9;for(const p of players)if(p.on&&p.al)d=Math.min(d,Math.hypot(p.x-s[0],p.y-s[1])+Math.abs((p.z||0)-(s[2]||0))*3);return d>7&&d<34});
 const A=L.length?L:ESP;return A[Math.random()*A.length|0]}
// Minimap: Waende der Ebene, auf der man gerade steht
const MLMINI={};function mlMini(){const l=Math.max(0,Math.min(ML.nl-1,Math.floor((me.z||0)+.1))),k=l+':'+ML.ver;if(MLMINI.k===k)return MLMINI.g;
 const g=new Uint8Array(N*N);for(let c=0;c<N*N;c++){const w=ML.W[l][c];if(w&&(ML.PB[l][c]>=1||ML.PB[l][c]>=.3))g[c]=1;else if(l>0&&!ML.SL[l][c]&&!(w&&ML.PB[l][c]>0))g[c]=0}
 MLMINI.k=k;MLMINI.g=g;return g}
(function(){
 const _mk=mk;mk=function(t,at){if(!ML)return _mk(t,at);if(t==90)t=20;else if(t==91)t=30;if(!at)at=mlSpawnPick();
  const n=E.length;_mk(t,at);const z0=at&&at[2]!=null?at[2]:(players[0].z||0);for(let k=n;k<E.length;k++){const e=E[k];if(e.z==null||e.z===0)e.z=mlGround(e.x,e.y,z0+.1,.1)}};
 const _sim=sim;let MLFT=0;sim=function(dt){if(ML){CZ=(me.z||0)+.5;MLFT-=dt;if(MLFT<=0){MLFT=.3;if(E.length&&E.some(e=>!e.dead))try{mlFlow()}catch(e){}}for(const k of PK)if(k.z==null){let bz=null,bd=.8;for(const e of E){const d=Math.hypot(e.x-k.x,e.y-k.y);if(d<bd){bd=d;bz=e.z||0}}k.z=bz!=null?bz:mlGround(k.x,k.y,9,.05)}}return _sim(dt)};
})();
