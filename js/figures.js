// TAUBENGAME - Figuren als 3D-Pixelmodelle (Gegner, Bosse, Mitspieler)
// Jede Figur wird aus ihrem Pixel-Sprite gebaut: Kopf, Rumpf, Arme und Beine sind Quader, deren Vorder- und
// Rückseite das Originalbild zeigen (Seiten = Randpixel gestreckt). Beine und Arme schwingen beim Laufen,
// Angriff hebt die Arme, beim Tod kippt die Figur um. Mitspieler halten ihre aktuelle Waffe.
// Weit entfernte Figuren bleiben flache Sprites (spart Leistung auf dem Handy).
(function(){
 const FS={};          // Zustand je Figur (Blickrichtung)
 const BH={};          // Rückseite des Kopfes (Haarfarbe) je Bild und Helligkeit
 const DEPTH={head:.85,torso:.55,arm:1,leg:.9};
 const lerpA=(a,b,t)=>{let d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return a+d*t};
 // Waffen als einfache Klötze: [Länge, Dicke, Farbe, Extra]
 const GUN=w=>{if(w==null||w==0)return null;
  if([1,8,11,17].includes(w))return[.17,.05,[40,40,44]];
  if([2,18].includes(w))return[.42,.055,[90,60,40],'pump'];
  if([4,10,26,28,29].includes(w))return[.46,.08,[60,80,50],'tube'];
  if([5,6,22].includes(w))return[.34,.07,[60,70,90],'glow'];
  if([9,23].includes(w))return[.4,.06,[110,110,116],'tank'];
  if(w==16)return[.46,.085,[50,50,54],'mini'];
  if(w==15)return[.3,.05,[110,80,50],'bow'];
  if(w==24||w==30)return[.16,.04,[180,180,190]];
  if(w==25)return[.14,.05,[60,140,60],'bottle'];
  if(w==27)return[.55,.04,[150,150,156]];
  if(w==7||w==12||w==20)return[.55,.05,[45,48,44],'scope'];
  return[.38,.055,[44,44,48]]};
 // Hilfsbilder je Sprite und Helligkeit: Hinterkopf in Haarfarbe, Seiten/Oberseiten aus den Umrisspixeln
 // Saubere Textur je Sprite: Pixel-Konturen durch Innenfarbe ersetzen, Farben 3 Pixel ueber den Rand ziehen (keine Loecher/Naehte)
 const CL={};
 function cleanData(n){if(CL[n]!==undefined)return CL[n];const im=RAW[n];if(!im)return null;let d;try{const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d');g.drawImage(im,0,0);d=g.getImageData(0,0,c.width,c.height)}catch(e){return CL[n]=null}
  const w=d.width,h=d.height,a=d.data,A=new Uint8Array(w*h);for(let i=0;i<w*h;i++)A[i]=a[i*4+3]>40?1:0;
  const L=i=>a[i*4]*.3+a[i*4+1]*.59+a[i*4+2]*.11;
  const edge=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!A[i])continue;if(x==0||y==0||x==w-1||y==h-1||!A[i-1]||!A[i+1]||!A[i-w]||!A[i+w])edge[i]=1}
  const out=new Uint8ClampedArray(a);
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!edge[i])continue;let R=0,G=0,B=0,n=0,lm=0;
   for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const j=yy*w+xx;if(A[j]&&!edge[j]){R+=a[j*4];G+=a[j*4+1];B+=a[j*4+2];lm+=L(j);n++}}
   if(n&&L(i)<lm/n*.62){out[i*4]=R/n;out[i*4+1]=G/n;out[i*4+2]=B/n}}
  for(let pass=0;pass<6;pass++){const add=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(A[i])continue;let R=0,G=0,B=0,n=0;
    for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy;if(xx<0||yy<0||xx>=w||yy>=h)continue;const j=yy*w+xx;if(A[j]){R+=out[j*4];G+=out[j*4+1];B+=out[j*4+2];n++}}
    if(n)add.push([i,R/n,G/n,B/n])}for(const[i,R,G,B]of add){out[i*4]=R;out[i*4+1]=G;out[i*4+2]=B;out[i*4+3]=255;A[i]=1}}
  return CL[n]=new ImageData(out,w,h)}
 // Helligkeitsstufen (12) der sauberen Textur
 const SHC={};
 function shadeMain(n,idx){const k=n+':'+idx;if(SHC[k]!==undefined)return SHC[k];const d=cleanData(n);if(!d)return SHC[k]=null;const b=idx/11,o=new ImageData(new Uint8ClampedArray(d.data),d.width,d.height),q=o.data;
  for(let i=0;i<q.length;i+=4){q[i]*=b;q[i+1]*=b;q[i+2]*=b}const c=document.createElement('canvas');c.width=d.width;c.height=d.height;c.getContext('2d').putImageData(o,0,0);return SHC[k]=c}
 const PD={};
 function pdata(n,src,lv){const k=n+':'+lv;if(PD[k])return PD[k];let d=null;try{const c=document.createElement('canvas');c.width=src.width;c.height=src.height;const g=c.getContext('2d');g.drawImage(src,0,0);d=g.getImageData(0,0,c.width,c.height)}catch(e){}return PD[k]=d}
 const AUX={};
 function aux(n,D,idx,pi,kind,DW){const key=n+':'+idx+':'+pi+':'+kind+':'+DW;if(AUX[key]!==undefined)return AUX[key];const d=cleanData(n);if(!d)return AUX[key]=null;const BR=idx/11;
  const P=D.parts[pi],r=P.r,w=d.width,a=d.data,px=(x,y)=>(y*w+x)*4,op=i=>a[i+3]>40,lum=i=>a[i]*.3+a[i+1]*.59+a[i+2]*.11;
  const hh=r[3]-r[1],ww=r[2]-r[0];
  // Farbe am Rand (ein paar Pixel nach innen, dunkle Kontur auslassen) je Zeile bzw. Spalte
  const edgeCol=(cells)=>{let R=0,G=0,B=0,n=0,all=[];for(const i of cells)if(op(i))all.push(i);if(!all.length)return null;const m=all.reduce((q,i)=>q+lum(i),0)/all.length;
   for(const i of all){if(lum(i)<m*.55&&all.length>1)continue;R+=a[i];G+=a[i+1];B+=a[i+2];n++}if(!n){for(const i of all){R+=a[i];G+=a[i+1];B+=a[i+2];n++}}return[R/n,G/n,B/n]};
  const smooth=(arr,rad)=>arr.map((c,k)=>{if(!c)return null;let R=0,G=0,B=0,n=0;for(let q=k-rad;q<=k+rad;q++){const e=arr[q];if(e){R+=e[0];G+=e[1];B+=e[2];n++}}return[R/n,G/n,B/n]});
  let cw,ch,col;
  if(kind=='L'||kind=='R'){col=[];for(let y=r[1];y<r[3];y++){const cells=[];const off=P.k=='torso'?Math.max(2,Math.round(ww*.18)):0,len=P.k=='torso'?Math.max(4,Math.round(ww*.15)):(P.k=='leg'?Math.max(4,Math.round(ww*.35)):4);   // Rumpf: Farbe weiter innen (Shirt statt Arm)
   if(kind=='L'){let f=-1;for(let x=r[0];x<r[2];x++)if(op(px(x,y))){f=x;break}if(f>=0)for(let x=f+off;x<Math.min(r[2],f+off+len);x++)cells.push(px(x,y))}else{let f=-1;for(let x=r[2]-1;x>=r[0];x--)if(op(px(x,y))){f=x;break}if(f>=0)for(let x=f-off;x>Math.max(r[0]-1,f-off-len);x--)cells.push(px(x,y))}col.push(edgeCol(cells))}
   {let f=col.findIndex(c=>c),l=col.length-1;while(l>=0&&!col[l])l--;if(f>=0){if(P.k=='arm'||P.k=='leg')for(let k=0;k<f;k++)col[k]=col[f];let last=col[f];for(let k=f;k<=l;k++){if(col[k])last=col[k];else col[k]=last}}}   // Luecken fuellen (Oberarm liegt im Bild ueber dem Rumpf)
   col=smooth(col,P.k=='leg'?4:2);if(P.k=='leg')col=smooth(col,3);cw=DW;ch=hh}
  else if(kind=='T'){col=[];for(let x=r[0];x<r[2];x++){const cells=[];let f=-1;for(let y=r[1];y<r[3];y++)if(op(px(x,y))){f=y;break}if(f>=0)for(let y=f;y<Math.min(r[3],f+4);y++)cells.push(px(x,y));col.push(edgeCol(cells))}col=smooth(col,1);cw=ww;ch=DW}
  else if(kind=='bh'){cw=w;ch=d.height}
  const c=document.createElement('canvas');c.width=cw;c.height=ch;const g=c.getContext('2d'),o=g.createImageData(cw,ch),b=o.data;
  const set=(x,y,cc,q)=>{const j=(y*cw+x)*4;b[j]=cc[0]*q;b[j+1]=cc[1]*q;b[j+2]=cc[2]*q;b[j+3]=255};
  if(kind=='L'||kind=='R'){for(let y=0;y<ch;y++){const cc=col[y];if(!cc)continue;const up=y>0&&col[y-1],dn=y<ch-1&&col[y+1];
    for(let x=0;x<cw;x++){const fr=kind=='L'?x/(cw-1):1-x/(cw-1);let q=(.8+.18*fr)+.03*(((x*5+y*3)%4)/4);if(x==0||x==cw-1)q=.6;else if(!up||!dn)q*=.8;set(x,y,cc,q)}}}
  else if(kind=='T'){for(let x=0;x<cw;x++){const cc=col[x];if(!cc)continue;for(let y=0;y<ch;y++){let q=1;if(y==0||y==ch-1||!col[x-1]||!col[x+1])q=.7;set(x,y,cc,q)}}}
  else if(kind=='bh'){   // Hinterkopf: Haarfarbe = Mittel der oberen Kopfzeilen, Rand dunkler
   let R=0,G=0,B=0,nn=0;const yH=r[1]+Math.max(2,((r[3]-r[1])*.3)|0);for(let y=r[1];y<yH;y++)for(let x=r[0];x<r[2];x++){const i=px(x,y);if(op(i)){R+=a[i];G+=a[i+1];B+=a[i+2];nn++}}
   if(nn){R/=nn;G/=nn;B/=nn}for(let y=r[1];y<r[3];y++)for(let x=r[0];x<r[2];x++){const i=px(x,y);if(!op(i))continue;const edge=!op(px(Math.max(0,x-1),y))||!op(px(Math.min(w-1,x+1),y))||!op(px(x,Math.max(0,y-1)));const q=edge?.6:.92+.08*(((x*7+y*13)%5)/5);const j=i;b[j]=R*q;b[j+1]=G*q;b[j+2]=B*q;b[j+3]=255}}
  for(let i=0;i<b.length;i+=4){b[i]*=BR;b[i+1]*=BR;b[i+2]*=BR}g.putImageData(o,0,0);return AUX[key]=c}
 // Runde Geometrie je Sprite: Ringe (Mitte, Breite, Tiefe) aus dem Umriss der Koerperteile
 const GEO={};
 function geo(n,D,I){if(GEO[n]!==undefined)return GEO[n];const d=cleanData(n);if(!d)return GEO[n]=null;
  const w=d.width,a=d.data,op=(x,y)=>a[(y*w+x)*4+3]>40;
  const ext=(P,y)=>{let l=1e9,r=-1e9;for(let yy=Math.max(P.r[1],y-1);yy<=Math.min(P.r[3]-1,y+1);yy++)for(let x=P.r[0];x<P.r[2];x++)if(op(x,yy)){if(x<l)l=x;if(x>r)r=x}
   return r<l?[(P.r[0]+P.r[2])/2,(P.r[2]-P.r[0])/2]:[(l+r+1)/2,(r-l+1)/2]};
  const avg=(P,y0,y1)=>{let R=0,G=0,B=0,n=0;for(let y=y0;y<y1;y++)for(let x=P.r[0];x<P.r[2];x++){const i=(y*w+x)*4;if(a[i+3]>40){R+=a[i];G+=a[i+1];B+=a[i+2];n++}}return n?[R/n,G/n,B/n]:[80,80,80]};
  const out=[];
  D.parts.forEach((P,pi)=>{const y0=P.r[1],y1=P.r[3]-1,h=y1-y0,row=f=>Math.round(y0+h*f);
   const segs=P.k=='head'?[[0,.16,.5,.84,1]]:P.k=='torso'?[[0,.1,.45,.8,1]]:[[0,.5],[.5,1]];
   const dr={head:.95,torso:.62,leg:.74,arm:.9}[P.k];
   const S=segs.map(fs=>fs.map(f=>{const y=row(f);let[cu,rx]=ext(P,y);if(P.k=='head'&&f==0)rx*=.55;if(P.k=='head'&&f==1)rx*=.78;if(P.k=='torso'&&f==0)rx*=.9;if(P.k=='arm')rx=Math.max(rx,1.5);
    return{y,cu,rx:Math.max(1,rx),ry:Math.max(1.5,rx*dr)}}));
   if(P.k=='torso'){const m=Math.max(...S[0].map(q=>q.ry));for(const q of S[0])q.ry=Math.max(q.ry,m*.8)}   // Rumpf gleichmaessiger tief
   if(P.k=='arm'){   // Arme gleichmaessig dick (typische Armbreite), Haende mit Becher/Zigarette machen den Arm nicht breit
    const ws=[];for(let y=y0+Math.round(h*.15);y<=y0+Math.round(h*.85);y+=2)ws.push(ext(P,y)[1]);ws.sort((p,q)=>p-q);const tw=Math.max(1.6,Math.min(ws[(ws.length*.4)|0]||2,6));
    const tor=D.parts.find(q=>q.k=='torso'),mx=tor?(tor.r[2]-tor.r[0])*.2:6;const R0=Math.min(tw,mx);
    S.forEach((rings,si)=>rings.forEach((q,ii)=>{const t=si==1?1-.15*(ii/(rings.length-1)):1;q.rx=R0*t;q.ry=R0*.95*t;if(ii==0&&si==0){q.cu=P.side=='L'?Math.min(q.cu,P.r[2]-R0):Math.max(q.cu,P.r[0]+R0)}}))}
   if(S.length==2){S[0][S[0].length-1].y+=2;S[1][0].y-=2}   // Knie/Ellbogen ueberlappen, damit beim Beugen kein Spalt aufgeht
   out.push({P,pi,S,top:avg(P,y0,Math.min(y1,y0+3)),jy:segs.length>1?row(.5):null})});
  return GEO[n]=out}
 // Dreieck mit Bildausschnitt (affine Abbildung)
 function tri(img,s0,s1,s2,d0,d1,d2){
  const du1=s1[0]-s0[0],dv1=s1[1]-s0[1],du2=s2[0]-s0[0],dv2=s2[1]-s0[1],den=du1*dv2-du2*dv1;if(Math.abs(den)<1e-9)return;
  const x1=d1[0]-d0[0],y1=d1[1]-d0[1],x2=d2[0]-d0[0],y2=d2[1]-d0[1];
  const a=(x1*dv2-x2*dv1)/den,b=(y1*dv2-y2*dv1)/den,c=(x2*du1-x1*du2)/den,d=(y2*du1-y1*du2)/den,e=d0[0]-a*s0[0]-c*s0[1],f=d0[1]-b*s0[0]-d*s0[1];
  const mx=(d0[0]+d1[0]+d2[0])/3,my=(d0[1]+d1[1]+d2[1])/3,G=p=>{const dx=p[0]-mx,dy=p[1]-my,l=Math.hypot(dx,dy)||1;return[p[0]+dx/l*1.0,p[1]+dy/l*1.0]};
  const p0=G(d0),p1=G(d1),p2=G(d2);
  x.save();x.beginPath();x.moveTo(p0[0],p0[1]);x.lineTo(p1[0],p1[1]);x.lineTo(p2[0],p2[1]);x.closePath();x.clip();x.transform(a,b,c,d,e,f);
  const su0=Math.max(0,Math.floor(Math.min(s0[0],s1[0],s2[0]))),sv0=Math.max(0,Math.floor(Math.min(s0[1],s1[1],s2[1]))),su1=Math.min(img.width,Math.ceil(Math.max(s0[0],s1[0],s2[0]))),sv1=Math.min(img.height,Math.ceil(Math.max(s0[1],s1[1],s2[1])));
  if(su1>su0&&sv1>sv0)x.drawImage(img,su0,sv0,su1-su0,sv1-sv0,su0,sv0,su1-su0,sv1-sv0);x.restore()}
 // Viereck mit Bildausschnitt in einem Zug (affin aus drei Ecken, Ausschnitt = ganzes Viereck)
 function quad(img,t,S){const s0=t[0],s1=t[1],s2=t[3],d0=S[0],d1=S[1],d2=S[3];
  const du1=s1[0]-s0[0],dv1=s1[1]-s0[1],du2=s2[0]-s0[0],dv2=s2[1]-s0[1],den=du1*dv2-du2*dv1;if(Math.abs(den)<1e-9)return;
  const x1=d1[0]-d0[0],y1=d1[1]-d0[1],x2=d2[0]-d0[0],y2=d2[1]-d0[1];
  const a=(x1*dv2-x2*dv1)/den,b=(y1*dv2-y2*dv1)/den,c=(x2*du1-x1*du2)/den,d=(y2*du1-y1*du2)/den,e=d0[0]-a*s0[0]-c*s0[1],f=d0[1]-b*s0[0]-d*s0[1];
  let mx=0,my=0;for(const p of S){mx+=p[0];my+=p[1]}mx/=S.length;my/=S.length;
  x.save();x.beginPath();S.forEach((p,i)=>{const dx=p[0]-mx,dy=p[1]-my,l=Math.hypot(dx,dy)||1,X=p[0]+dx/l*1.0,Y=p[1]+dy/l*1.0;if(i)x.lineTo(X,Y);else x.moveTo(X,Y)});x.closePath();x.clip();x.transform(a,b,c,d,e,f);
  let su0=1e9,sv0=1e9,su1=-1e9,sv1=-1e9;for(const q of t){if(q[0]<su0)su0=q[0];if(q[0]>su1)su1=q[0];if(q[1]<sv0)sv0=q[1];if(q[1]>sv1)sv1=q[1]}
  su0=Math.max(0,Math.floor(su0));sv0=Math.max(0,Math.floor(sv0));su1=Math.min(img.width,Math.ceil(su1));sv1=Math.min(img.height,Math.ceil(sv1));
  if(su1>su0&&sv1>sv0)x.drawImage(img,su0,sv0,su1-su0,sv1-sv0,su0,sv0,su1-su0,sv1-sv0);x.restore()}
 // Rund nur fuer die naechsten Figuren (Leistung): Grenze aus dem letzten Bild
 let NEAR=2.6,RF=-1,RD=[],RTH=6.5;
 // Wunden: dunkelrote Flecken auf der Koerperoberflaeche, darunter laeuft Blut herunter
 function wounds(s,P,rings,pt,now,faces){const Ih=rings[0]&&IMGH(s.t);if(!Ih)return;
  for(const w of s.wd){const wy=Ih*(1-w.z);if(wy<P.r[1]||wy>P.r[3])continue;if(P.k=='leg'&&(P.s=='L'?-1:1)!=Math.sign(w.u))continue;
   const ph0=P.k=='leg'?(Math.abs(w.u)-.5)*.9:w.u*.95,dh=Math.max(1.2,w.r*Ih),age=now-w.t,grow=Math.min(1,age/.25);
   const ring=y=>{for(let b=0;b<rings.length-1;b++){const A=rings[b],B=rings[b+1];if(y>=A.y-.01&&y<=B.y+.01){const t=(y-A.y)/Math.max(.01,B.y-A.y);return{cu:A.cu+(B.cu-A.cu)*t,rx:(A.rx+(B.rx-A.rx)*t)*1.05,ry:(A.ry+(B.ry-A.ry)*t)*1.05,y}}}return null};
   const blob=(y0,y1,dp,col,wb)=>{const a=ring(y0),b=ring(y1);if(!a||!b)return;faces.push({v:[pt(a,ph0-dp),pt(a,ph0+dp),pt(b,ph0+dp),pt(b,ph0-dp)],col,wb})};
   const oval=(yc,ry,dp,col,wb)=>{const v=[];for(let t=0;t<7;t++){const an=t/7*6.2832+.3,y=Math.max(ylo,Math.min(yhi,yc+ry*Math.sin(an))),q=ring(y);if(!q)return;v.push(pt(q,ph0+dp*Math.cos(an)*(1+.18*Math.sin(an*3+w.t))))}faces.push({v,col,wb})};
   const r0=dh*grow,dp=r0/Math.max(1.5,ring(wy)?ring(wy).rx:3);
   const ylo=Math.max(P.r[1],rings[0].y),yhi=Math.min(P.r[3],rings[rings.length-1].y);
   const drip=Math.min(dh*4.5,age*dh*1.6);if(drip>dh*.6)blob(Math.max(ylo,wy),Math.min(yhi,wy+drip),dp*.32,[105,0,0],.025);
   oval(wy,r0,dp,[100,0,0],.03);oval(wy-r0*.1,r0*.45,dp*.45,[175,14,14],.04)}}
 // abgerissenes Glied: kurzer roter Stumpf an Schulter / Huefte
 function stump(g,W,k,cxp,base,faces){const q=g.S[0][0],NS=8,TW=Math.PI*2/NS,ring=(y,f)=>{const o=[];for(let j=0;j<NS;j++){const a=(j-.5)*TW;o.push(W((q.cu+q.rx*f*Math.sin(a)-cxp)*k,q.ry*f*k*Math.cos(a),(base-y)*k))}return o};
  const A=ring(q.y,1),B=ring(q.y+4,.85);for(let j=0;j<NS;j++){const j2=(j+1)%NS;faces.push({v:[A[j],A[j2],B[j2],B[j]],col:[125,12,12]})}const cap=[];for(let j=NS-1;j>=0;j--)cap.push(B[j]);faces.push({v:cap.reverse(),col:[190,30,30],cap:1})}
 function IMGH(t){const I=IMG[t];return I?I.h:0}
 window.drawFig=function(s,now,sz,cxr,gy){
  if(typeof FIGD=="undefined")return false;
  const sp=SPR[s.t];if(!sp)return false;const D=FIGD[sp[0]],I=IMG[s.t],Tt=ST[s.t];if(!D||!I||!Tt)return false;
  if(s.ty>(GQ==0?8:14))return false;   // weiter weg: flaches Sprite (sauberer als Kloetze)
  const C=CAM,inv=1/(C.plx*C.dy-C.dx*C.ply),NZ=.12;
  const k=Tt.s/I.h,zb=(s.z||0),dd=s.dd||0;let fe;if(s.corpse&&s.cs=='prone')fe=1;else if(s.corpse&&s.cs=='pin')fe=0;else if(s.corpse&&s.cs=='pinfall'){const kk=Math.min(1,dd/.6);fe=kk*kk}else if(s.corpse){const kk=Math.min(1,dd/(s.cs=='crumple'?.75:.55));fe=kk<.8?(kk/.8)**2:1-.07*Math.sin((kk-.8)/.2*Math.PI)}else{const fa=Math.min(1,dd/.6);fe=fa*fa*(3-2*fa)}
  // Blickrichtung
  const key=s.pl?'p'+s.i:'e'+(s.id!=null?s.id:s.x.toFixed(0)+s.y.toFixed(0));let st=FS[key];
  if(!st)st=FS[key]={x:s.x,y:s.y,yaw:Math.atan2(C.py-s.y,C.px-s.x),u:0};
  if(s.corpse&&!st.cy){st.cy=1;if(s.ka!=null&&s.cs!='prone')st.yaw=s.cs=='crumple'?s.ka:s.ka+Math.PI}   // faellt vom Schuetzen weg
  const mdx=s.x-st.x,mdy=s.y-st.y,md=Math.hypot(mdx,mdy);st.u=frameN;
  let want=st.yaw;if(s.pl&&s.a!=null)want=s.a;else if(md>.004&&!s.at)want=Math.atan2(mdy,mdx);else want=Math.atan2(C.py-s.y,C.px-s.x);
  if(!dd)st.yaw=lerpA(st.yaw,want,Math.min(1,(typeof dt=='number'?dt:.016)*9));if(window.FIGDBG!=null)st.yaw=Math.atan2(C.py-s.y,C.px-s.x)+window.FIGDBG;st.x=s.x;st.y=s.y;
  const yaw=st.yaw,Fx=Math.cos(yaw),Fy=Math.sin(yaw),Lx=Math.sin(yaw),Ly=-Math.cos(yaw);
  const mv=window.FIGPH!=null?1:s.mv&&!dd?1:0,ph=window.FIGPH!=null?window.FIGPH:s.ph||0,sw=Math.sin(ph)*mv,atk=Math.min(1,(s.at||0)/.3),bob=Math.abs(Math.cos(ph))*.025*mv;
  const gun=s.pl?GUN(s.w):null,aimP=s.pl?-(s.pt||0)/95*.9:0;
  // Helligkeit
  const lv=Math.max(2,Math.min(8,nlv(Math.max(2,Math.min(8,(8/(1+s.ty*FOG))|0)),s.x,s.y)));
  const src=(d)=>s.f?I.fl:I.sh[Math.max(2,Math.min(8,lv-d))];
  const cxp=D.cx+.5,base=I.h;
  const faces=[];
  const T=p=>{const ax=p[0]-C.px,ay=p[1]-C.py;return[inv*(C.dy*ax-C.dx*ay),inv*(-C.ply*ax+C.plx*ay),p[2]]};
  // Modellpunkt (u seitlich, v vorwärts, z hoch) -> Welt, mit Umfallen (Leiche: vom Schuetzen weg) und Zucken bei Treffern
  const hk=s.hk>0&&!dd?s.hk:0,hsg=hk&&s.ha!=null?-(Fx*Math.cos(s.ha)+Fy*Math.sin(s.ha)):0,crum=s.corpse&&(s.cs=='crumple'||s.cs=='pinfall'),pinS=s.corpse&&s.cs=='pin',prone=(s.cw&&!s.corpse)||(s.corpse&&s.cs=='prone'),tw=s.tw?Math.max(0,1-(now-s.tw)/.3):0;
  let fall=prone?-1.42:s.corpse?(crum?-1:1)*fe*1.5:fe*1.45;if(tw)fall+=Math.sin(now*60)*.06*tw;if(pinS)fall=.1;if(hk)fall+=hk*(s.hz==2?.2:s.hz==0?.08:.32)*hsg;const cf=Math.cos(fall),sf=Math.sin(fall),lift=(pinS?.22:s.corpse&&s.cs=='pinfall'?.22*(1-fe):0)+Math.abs(sf)*(prone?.07:.09)*Tt.s+(tw?tw*.03:0)-(hk&&s.hz==0?hk*.05*Tt.s:0);
  const W=(u,v,z)=>{const v2=v*cf-z*sf,z2=v*sf+z*cf;return[s.x+Lx*u+Fx*v2,s.y+Ly*u+Fy*v2,zb+z2+bob+lift]};
  // Waffe in der rechten Hand: liegt entlang -z des (Unter-)Armes, R = Transformation dieses Armteils
  const addGun=(R,hu,hz)=>{const col=gun[2],ex=gun[3],L=gun[0]*.55*Tt.s/.9,t=gun[1]*.6*Tt.s/.9;
    const B=(a0,a1,b0,b1,c0,c1,cc,e)=>{const g=[[a0,b0,c0],[a1,b0,c0],[a1,b1,c0],[a0,b1,c0],[a0,b0,c1],[a1,b0,c1],[a1,b1,c1],[a0,b1,c1]].map(q=>R(q[0],q[1],q[2]));
     for(const ix of[[7,6,2,3],[5,4,0,1],[4,7,3,0],[6,5,1,2],[4,5,6,7],[3,2,1,0]])faces.push({v:ix.map(i=>g[i]),col:cc,e})};
    B(hu-t/2,hu+t/2,-t/2,t/2,hz-L,hz+.02,col);
    if(ex=='tube')B(hu-t*.7,hu+t*.7,-t*.7,t*.7,hz-L*.8,hz-L*.1,[70,90,60]);
    if(ex=='mini')for(const o of[-.025,.025])B(hu+o-.012,hu+o+.012,-.012,.012,hz-L-.08,hz-L,[80,80,84]);
    if(ex=='glow')B(hu-t*.3,hu+t*.3,-t*.6,-t*.4,hz-L*.7,hz-L*.2,[80,220,255],1);
    if(ex=='tank')B(hu-.05,hu+.05,t/2,t/2+.09,hz-L*.5,hz-L*.15,[180,60,40]);
    if(ex=='scope')B(hu-.018,hu+.018,t/2,t/2+.04,hz-L*.55,hz-L*.25,[20,20,22]);
    if(ex=='bow')B(hu-.18,hu+.18,-.015,.015,hz-L+.02,hz-L+.05,[120,90,60]);
    if(s.fi&&(now*30|0)%2==0)B(hu-.025,hu+.025,-.025,.025,hz-L-.06,hz-L,[255,210,90],1)};
  // Gelenkwinkel: Huefte/Schulter (th), Knie/Ellbogen (j)
  const ang=P=>{let th=0,j=0;const side=P.s=='L'?1:-1;
   if(prone&&!s.corpse){if(P.k=='arm'){const q=Math.sin(ph*1.6+(P.s=='L'?0:Math.PI));th=2.65+.45*q;j=.25+.35*Math.max(0,-q)}else if(P.k=='leg'){th=.12*side;j=-.15-.1*Math.sin(ph*1.6)}return[th,j]}
   if(P.k=='leg'){th=side*sw*.55;const ps=P.s=='L'?ph:ph+Math.PI;j=-mv*.75*Math.max(0,Math.sin(ps+1.1));if(hk&&s.hz==0){j-=hk*.7;th+=hk*.25}if(crum){const kc=Math.min(1,dd/.3);j-=1.3*kc;th+=.5*kc}}
   else if(P.k=='head'){if(hk&&s.hz==2)th=hk*.75*hsg;if(pinS)th=-.45}
   if(pinS){if(P.k=='leg'){th=side*.08;j=-.15}if(P.k=='arm'){th=.35;j=.25}return[th,j]}
   else if(P.k=='arm'){const right=P.s=='L';th=-side*sw*.45;j=.18+.25*mv*Math.max(0,-side*Math.sin(ph));
    if(gun){th=right?1.45+aimP:1.15+aimP;j=right?0:.35}
    else if(atk>0){th=th*(1-atk)+atk*(SHOOTER[s.t]?1.4:(right?2.2*Math.sin(Math.min(1,atk)*3.1):.6));j=j*(1-atk)+atk*.15}
    if(s.corpse){const kk=s.cs=='prone'?1:Math.min(1,dd/.5);th=th*(1-kk)+kk*(s.cs=='prone'?2.5:crum?.35:(right?2.95:.25))+(tw?Math.sin(now*50)*.3*tw:0);j=j*(1-kk)+kk*(right?.1:.4)}else if(hk)th+=hk*.5}
   return[th,j]};
  const rot=(th,pz)=>{const c=Math.cos(th),sn=Math.sin(th);return(u,v,z)=>{const dz=z-pz;return[u,v*c-dz*sn,pz+v*sn+dz*c]}};
  let bad=false;
  if(RF!==frameN){RF=frameN;const MAXR=GQ==0?3:5;RD.sort((p,q)=>p-q);RTH=Math.min(GQ==0?6:10,RD.length>MAXR?RD[MAXR-1]+.01:99);NEAR=Math.min(2.6,RD.length>1?RD[1]+.01:2.6);RD=[]}
  RD.push(s.ty);const G=s.ty<RTH?geo(sp[0],D,I):null;
  if(G){   // ---- nah: runde Koerperteile (Achteck-Querschnitt, Bild vorne herumgelegt), Knie und Ellbogen ----
   const NS=8,TW=Math.PI*2/NS;
   for(const g of G){if(s.nohead&&g.P.k=='head')continue;{const lb=g.P.k=='arm'?(g.P.s=='L'?1:2):g.P.k=='leg'?(g.P.s=='L'?4:8):0;if(lb&&(s.lm&lb)){stump(g,W,k,cxp,base,faces);continue}}const P=g.P,pi=g.pi,[th,jA]=ang(P),pz=(base-P.p[1])*k,R1=rot(th,pz),jz=g.jy!=null?(base-g.jy)*k:0,R2=rot(jA,jz);
    const dmax=Math.max(...g.S.flat().map(q=>q.ry)),DW=Math.max(2,Math.round(dmax*2));
    g.S.forEach((rings,si)=>{
     const RT=si==0?((u,v,z)=>W(...R1(u,v,z))):((u,v,z)=>W(...R1(...R2(u,v,z))));
     const pt=(q,ph2)=>RT((q.cu+q.rx*Math.sin(ph2)-cxp)*k,q.ry*k*Math.cos(ph2),(base-q.y)*k);
     for(let b=0;b<rings.length-1;b++){const A=rings[b],Bq=rings[b+1];
      for(let j=0;j<NS;j++){const fa=(j-.5)*TW,fb=(j+.5)*TW;let c=j*TW;if(c>Math.PI)c-=Math.PI*2;const ac=Math.abs(c);
       const v=[pt(A,fa),pt(A,fb),pt(Bq,fb),pt(Bq,fa)],X=(q,f)=>q.cu+q.rx*Math.sin(f);
       if(Math.abs(ac-Math.PI/2)<.01){const L=c<0,xx=f=>(L?(Math.cos(f)+1)/2:1-(Math.cos(f)+1)/2)*DW,y0=A.y-P.r[1],y1=Bq.y-P.r[1];
        faces.push({v,img:[L?'L':'R',pi,DW],tx:[[xx(fa),y0],[xx(fb),y0],[xx(fb),y1],[xx(fa),y1]],sh:1})}
       else{const back=ac>Math.PI/2;faces.push({v,img:back&&P.k=='head'?['bh',pi]:0,tx:[[X(A,fa),A.y],[X(A,fb),A.y],[X(Bq,fb),Bq.y],[X(Bq,fa),Bq.y]],sh:ac<.1?0:ac<1.6?1:2,ft:ac<1})}}}
     if(si==0&&(P.k=='head'||P.k=='torso')){const q=rings[0],cap=[];for(let j=NS-1;j>=0;j--)cap.push(pt(q,(j-.5)*TW));faces.push({v:cap,col:s.nohead&&P.k=='torso'?[150,8,8]:g.top.map(c=>c*(P.k=='head'?.85:.8)),cap:1});
      if(s.nohead&&P.k=='torso'){const st2=[];const q2={cu:q.cu,rx:q.rx*.4,ry:q.ry*.4,y:q.y-3};for(let j=NS-1;j>=0;j--)st2.push(pt(q2,(j-.5)*TW));faces.push({v:st2,col:[200,40,40],cap:1,wb:.02})}}
     if(s.wd&&s.wd.length&&P.k!='arm')wounds(s,P,rings,pt,now,faces);
     if(gun&&P.k=='arm'&&P.s=='L'&&si==g.S.length-1){const q=rings[rings.length-1];addGun(RT,(q.cu-cxp)*k,(base-q.y)*k+.02)}
    })}
  }else for(const P of D.parts){if(s.nohead&&P.k=='head')continue;{const lb=P.k=='arm'?(P.s=='L'?1:2):P.k=='leg'?(P.s=='L'?4:8):0;if(lb&&(s.lm&lb))continue}
   const r=P.r,wpx=r[2]-r[0];let dep=Math.max(3,wpx*DEPTH[P.k]);if(P.k=='torso')dep=Math.max(7,wpx*.62);if(P.k=='arm')dep=Math.max(3,Math.min(8,wpx));
   const u0=(r[0]-cxp)*k,u1=(r[2]-cxp)*k,zt=(base-r[1])*k,zbt=(base-r[3])*k,hv=dep*k/2,pu=(P.p[0]-cxp)*k,pz=(base-P.p[1])*k;
   let th=0;
   if(P.k=='leg')th=(P.s=='L'?1:-1)*sw*.55;
   else if(P.k=='arm'){const right=P.s=='L';   // Bild-links = rechte Hand der Figur
    th=-(P.s=='L'?1:-1)*sw*.45;
    if(gun){th=right?1.45+aimP:1.15+aimP}
    else if(atk>0)th=th*(1-atk)+atk*(SHOOTER[s.t]?1.4:(right?2.2*Math.sin(Math.min(1,atk)*3.1):.6))}
   const cth=Math.cos(th),sth=Math.sin(th);
   const R=(u,v,z)=>{const dz=z-pz;return W(u,v*cth-dz*sth,pz+v*sth+dz*cth)};
   const c=[[u0,-hv,zbt],[u1,-hv,zbt],[u1,hv,zbt],[u0,hv,zbt],[u0,-hv,zt],[u1,-hv,zt],[u1,hv,zt],[u0,hv,zt]].map(q=>R(q[0],q[1],q[2]));
   const add=(ix,img,tx,shade)=>faces.push({v:ix.map(i=>c[i]),img,tx,sh:shade});
   const x0=r[0],x1=r[2],y0=r[1],y1=r[3];
   const pi=D.parts.indexOf(P),hh=y1-y0,ww=x1-x0;
   add([7,6,2,3],0,[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],0);                                     // vorne
   if(P.k=='head')add([5,4,0,1],['bh',pi],[[x1,y0],[x0,y0],[x0,y1],[x1,y1]],1);               // Hinterkopf
   else add([5,4,0,1],0,[[x1,y0],[x0,y0],[x0,y1],[x1,y1]],1);                                // hinten
   const DW=Math.max(2,Math.round(dep));
   add([4,7,3,0],['L',pi,DW],[[0,0],[DW,0],[DW,hh],[0,hh]],1);                                 // links
   add([6,5,1,2],['R',pi,DW],[[0,0],[DW,0],[DW,hh],[0,hh]],1);                                 // rechts
   add([4,5,6,7],['T',pi,DW],[[0,0],[ww,0],[ww,DW],[0,DW]],-1);                                // oben
   if(P.k=='arm'&&gun&&P.s=='L')addGun(R,(u0+u1)/2,zbt+.02);
  }
  // Projektion, Rückseiten weg, Tiefe sortieren
  const vis=[];let X0=1e9,X1=-1e9,Y0=1e9,Y1=-1e9,mn=1e9;
  // Licht: von schraeg oben vorne-links (aus Sicht der Kamera), weiche Schattierung je Flaeche
  let lhx=C.px-s.x,lhy=C.py-s.y;{const l=Math.hypot(lhx,lhy)||1,c6=Math.cos(.6),s6=Math.sin(.6);const ax=lhx/l,ay=lhy/l;lhx=(ax*c6-ay*s6)*.62;lhy=(ax*s6+ay*c6)*.62}const lhz=.78,lvB=lv/8;
  for(const f of faces){const P=f.v.map(T);if(P.some(p=>p[1]<NZ)){bad=true;break}
   {let nx=0,ny=0,nz=1;if(!f.cap){const v=f.v,e1=[v[1][0]-v[0][0],v[1][1]-v[0][1],v[1][2]-v[0][2]],e2=[v[v.length-1][0]-v[0][0],v[v.length-1][1]-v[0][1],v[v.length-1][2]-v[0][2]];nx=e1[1]*e2[2]-e1[2]*e2[1];ny=e1[2]*e2[0]-e1[0]*e2[2];nz=e1[0]*e2[1]-e1[1]*e2[0];const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l}
    f.b=Math.max(.1,Math.min(1,lvB*(.42+.62*Math.max(0,nx*lhx+ny*lhy+nz*lhz))))}
   const S=P.map(p=>[VW/2*(1+p[0]/p[1]),HZ+(EY-p[2])*PV/p[1]]);
   const ar=(S[1][0]-S[0][0])*(S[2][1]-S[0][1])-(S[2][0]-S[0][0])*(S[1][1]-S[0][1]);if(ar<=0)continue;   // zeigt weg
   let d=0;for(const p of P){d+=p[1];if(p[1]<mn)mn=p[1]}for(const q of S){if(q[0]<X0)X0=q[0];if(q[0]>X1)X1=q[0];if(q[1]<Y0)Y0=q[1];if(q[1]>Y1)Y1=q[1]}
   f.S=S;f.d=d/P.length;vis.push(f)}
  if(bad)return false;   // ganz nah an der Kamera: Sprite zeichnen
  if(!vis.length||X1<0||X0>=VW)return true;
  vis.sort((a,b)=>(b.d-(b.wb||0))-(a.d-(a.wb||0)));
  x.save();
  if(ML){if(!mlClip(X0-1,X1+1,Y0-1,Y1+1,mn-.1)){x.restore();return true}x.clip()}else{if(!clipCols(X0-1,X1+1,s.ty)){x.restore();return true}x.clip()}
  // Schatten
  const sh0=gy-(zb-(typeof SZB=='number'?SZB:0))*sz;x.fillStyle='rgba(0,0,0,'+(.34*(1-fe*.5))+')';x.beginPath();x.ellipse(cxr,sh0,Math.max(1,sz*Tt.s*Tt.w*.5),Math.max(1,sz*.03),0,0,6.3);x.fill();
  if(s.en&&!dd){const cy=sh0-sz*Tt.s*.5,rr=sz*Tt.s*.75,g=x.createRadialGradient(cxr,cy,0,cxr,cy,rr);g.addColorStop(0,'rgba(255,40,40,'+(.35+.15*Math.sin(now*7))+')');g.addColorStop(1,'rgba(255,40,40,0)');x.fillStyle=g;x.fillRect(cxr-rr,cy-rr,rr*2,rr*2)}   // Wut-Schein der Bosse
  x.globalAlpha=s.corpse?(s.al==null?1:s.al):1-.85*Math.max(0,(dd-.9)/.6);
  const lvc=Math.max(.25,lv/8),ovl=s.ice?'rgba(150,215,255,.55)':(s.ch>.02?'rgba(18,10,6,'+Math.min(.88,s.ch*.88).toFixed(2)+')':null);
  const ov=f=>{if(!ovl)return;x.fillStyle=ovl;x.beginPath();x.moveTo(f.S[0][0],f.S[0][1]);for(let i=1;i<f.S.length;i++)x.lineTo(f.S[i][0],f.S[i][1]);x.closePath();x.fill()};
  for(const f of vis){
   if(f.col){const kk=f.e?1:f.b;x.fillStyle='rgb('+(f.col[0]*kk|0)+','+(f.col[1]*kk|0)+','+(f.col[2]*kk|0)+')';x.beginPath();x.moveTo(f.S[0][0],f.S[0][1]);for(let i=1;i<f.S.length;i++)x.lineTo(f.S[i][0],f.S[i][1]);x.closePath();x.fill();ov(f);continue}
   const idx=Math.max(1,Math.min(11,1+2*Math.round((f.b*11-1)/2)));let img;if(s.f)img=I.fl;else if(f.img)img=aux(sp[0],D,idx,f.img[1],f.img[0],f.img[2]||0);else img=shadeMain(sp[0],idx);if(!img)continue;
   if(f.ft&&s.ty<NEAR&&GQ>0){const t=f.tx,S=f.S;tri(img,t[0],t[1],t[2],S[0],S[1],S[2]);tri(img,t[0],t[2],t[3],S[0],S[2],S[3])}else quad(img,f.tx,f.S);ov(f)}
  x.globalAlpha=1;x.restore();
  // Mündungsfeuer schießender Gegner, Markierungen (Frost, Brand ...)
  const top=gy-(zb-(typeof SZB=='number'?SZB:0))*sz-sz*Tt.s;
  if(atk>.55&&SHOOTER[s.t]&&!dd&&typeof star=='function')star(cxr+Fx*0+((Lx*C.dx+Ly*C.dy)>0?-1:1)*sz*.12,top+sz*Tt.s*.42,Math.max(2,sz*.07));
  if((s.sn||s.br||s.sl||s.bl)&&typeof enemyMarks=='function')enemyMarks(s,cxr,top,sz,now);
  if(frameN%600==0)for(const q in FS)if(FS[q].u<frameN-300)delete FS[q];
  return true};
})();
