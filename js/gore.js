// TAUBENGAME - Treffer- und Todes-Effekte (nur Optik, jeder Spieler berechnet sie selbst)
// - Treffer: Gegner zuckt nach hinten, Blut spritzt in Schussrichtung, Tropfen bleiben am Boden liegen
// - Tod: wird nach hinten geschleudert und faellt um, sackt zusammen, oder zerplatzt in Stuecke (bei viel Ueberschaden / Explosion)
// - Leichen bleiben ein paar Sekunden liegen, Blutlachen und Spritzer bleiben laenger am Boden
const GORE={dec:[],corp:[],gib:[],hp:{}};
const BLOOD=['#7a0000','#9b0a0a','#b81212','#5a0000','#c41e1e'];
const MAXDEC=320,DECLIFE=75,CORPLIFE=16;
// Blutflecken liegen als echte Form flach auf dem Boden (Weltkoordinaten), sie drehen und verzerren sich mit der Perspektive
function decZ(x,y,z){return typeof ML!='undefined'&&ML?mlGroundPt(x,y,(z==null?(me.z||0)+.5:z)+.05):0}
function decShape(s){const R=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(1+((s*1e3)|0)%2147483646),B=[];
 const blob=(cx,cy,rr,n,j)=>{const p=[],ph=R()*7;for(let k=0;k<n;k++){const a=k/n*6.2832,q=rr*(1-j/2+j*R())*(1+.12*Math.sin(a*3+ph));p.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q])}return p};
 B.push(blob(0,0,1,14,.35));const m=2+(R()*3|0);for(let k=0;k<m;k++){const a=R()*6.28,d=.55+R()*.5;B.push(blob(Math.cos(a)*d,Math.sin(a)*d,.22+R()*.25,8,.4))}
 const t=3+(R()*4|0);for(let k=0;k<t;k++){const a=R()*6.28,d=1.15+R()*.6;B.push(blob(Math.cos(a)*d,Math.sin(a)*d,.06+R()*.07,5,.3))}
 return{B,hi:blob(-.12,-.1,.5,10,.4)}}
function decal(x,y,r,a,z){const D=GORE.dec;if(D.length>=MAXDEC)D.shift();const s=Math.random()*1e3;D.push({x,y,z:decZ(x,y,z),r,g:r,a:a==null?.85:a,b:performance.now()/1000,s,sh:decShape(s),rot:Math.random()*6.28,grow:0})}
function pool(x,y,r,z){const D=GORE.dec;if(D.length>=MAXDEC)D.shift();const s=Math.random()*1e3;D.push({x,y,z:decZ(x,y,z),r:.05,g:r,a:.9,b:performance.now()/1000,s,sh:decShape(s),rot:Math.random()*6.28,grow:1})}
// Blutspritzer in Richtung ang (Weltwinkel), landende Tropfen werden zu Flecken
function spray(x0,y0,z0,ang,n,sp){for(let k=0;k<n&&WPT.length<WCAP()+100;k++){const a=ang+(Math.random()-.5)*1.1,v=sp*(.35+Math.random()*.9);
  WPT.push({x:x0,y:y0,z:z0+(Math.random()-.5)*.15,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(Math.random()*1.4+.2)*sp*.45,g:7,l:.6+Math.random()*.5,m:.8,c:BLOOD[Math.random()*BLOOD.length|0],s:.03+Math.random()*.035,bl:1})}}
// Bild einer Figur: PNG-Gegner direkt, gezeichnete Gegner (Typ 0/1 usw.) einmal in ein Bild umrechnen
const GIMG={};
function goreImg(t){if(IMG[t])return IMG[t];if(GIMG[t])return GIMG[t];const T=ST[t];if(!T||!T.f)return null;const H=64,W=Math.max(8,Math.round(H*T.w)),c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 for(let i=0;i<W;i++)for(const q of T.f((i+.5)/W,{f:0,i:0}))if(q){g.fillStyle=q[2];g.fillRect(i,H*q[0],1,H*(q[1]-q[0])+.5)}
 const sh={};for(let l=2;l<=8;l++){const k=document.createElement('canvas');k.width=W;k.height=H;const q=k.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='source-atop';q.fillStyle='rgba(0,0,0,'+(1-l/8)+')';q.fillRect(0,0,W,H);sh[l]=k}
 return GIMG[t]={sh,w:W,h:H}}
// Wird beim Aktualisieren der Partikel aufgerufen, wenn ein Tropfen den Boden erreicht
function bloodLand(q){if(q.bl==1){q.bl=2;if(Math.random()<.45)decal(q.x,q.y,.025+Math.random()*.05,.8,q.z)}}
// Treffer am Gegner (neuer Treffer erkannt ueber e.hn)
function goreHit(e,q,f,now){if(ST[e.t]&&ST[e.t].bird){birdHit(e,q,f,now);return}const ha=e.ha!=null?e.ha:Math.atan2(q.y-me.y,q.x-me.x),big=bossT(e.t)||e.t==10||e.t==19;
 const hz=e.hz==null?1:e.hz,H=eH(e),zb=e.z||0,zh=zb+H*(hz==2?.88:hz==1?.62:.28);f.ht=now;f.ha=ha;f.hz=hz;
 // Wunde am Koerper (bleibt sichtbar, Blut laeuft runter)
 const W=f.wd||(f.wd=[]);W.push({z:hz==2?.84+Math.random()*.1:hz==1?.5+Math.random()*.26:.14+Math.random()*.24,u:hz==0?(Math.random()<.5?-1:1)*(.3+Math.random()*.35):(Math.random()-.5)*(hz==2?1:1.4),r:.03+Math.random()*.025,t:now});if(W.length>14)W.shift();
 spray(q.x,q.y,zh,ha,big?26:hz==2?30:20,hz==2?2.3:1.9);if(typeof painSnd=='function')painSnd(q.x,q.y,e.t);
 // Austrittsspritzer nach hinten + feiner Nebel
 for(let k=0;k<(hz==2?16:8)&&WPT.length<WCAP()+140;k++){const a=ha+(Math.random()-.5)*.7,v=.6+Math.random()*1.2;WPT.push({x:q.x,y:q.y,z:zh+(Math.random()-.5)*.1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:.2+Math.random()*.8,g:2.5,l:.35+Math.random()*.3,m:.5,c:k%3?'#b01010':'#e03030',s:.02+Math.random()*.03})}
 for(let k=0;k<4&&WPT.length<WCAP()+100;k++)WPT.push({x:q.x,y:q.y,z:zh,vx:Math.cos(ha+Math.PI+(Math.random()-.5))*.6,vy:Math.sin(ha+Math.PI+(Math.random()-.5))*.6,vz:.6,g:5,l:.25,m:.3,c:'#ff4a3a',s:.05});
 decal(q.x+Math.cos(ha)*(.3+Math.random()*.6),q.y+Math.sin(ha)*(.3+Math.random()*.6),.06+Math.random()*.08,null,e.z);if(Math.random()<.5)decal(q.x+(Math.random()-.5)*.3,q.y+(Math.random()-.5)*.3,.04+Math.random()*.04,null,e.z);
 if(Math.random()<(hz==2?.9:.6))wallSplat(q.x,q.y,zh,ha+(Math.random()-.5)*.3,1.9,.12+Math.random()*.1);
 {const dd=Math.hypot(q.x-me.x,q.y-me.y);if(e.hb===id&&dd<1.6)bloodyGun(.12)}
 // eigener Kopftreffer: Marker + Ton
 if(hz==2&&e.hb===id){GORE.hs=.4;hsSnd();if(typeof achEvent=='function')achEvent('hs')}}
function hsSnd(){if(typeof tone!='function')return;tone(2600,1400,.05,'square',.07);tone(700,180,.16,'sawtooth',.09,.01);if(typeof nz=='function')nz(.14,'bandpass',2200,500,.18,0,1.5)}
// Blut auf dem Bildschirm (Kill direkt vor einem)
function screenBlood(n,pw){const L=GORE.scr||(GORE.scr=[]);for(let k=0;k<n;k++){const side=Math.random();let px,py;if(side<.35){px=Math.random()*VW;py=Math.random()*VH*.35}else if(side<.7){px=(Math.random()<.5?Math.random()*.25:1-Math.random()*.25)*VW;py=Math.random()*VH}else{px=VW*(.3+Math.random()*.4);py=VH*(.15+Math.random()*.6)}
  L.push({x:px,y:py,r:(3+Math.random()*9)*pw,a:.85,b:performance.now()/1000,dr:Math.random()<.6?6+Math.random()*26:0,s:Math.random()*1e3})}if(L.length>40)L.splice(0,L.length-40)}
// Tod: Art waehlen und Leiche / Stuecke erzeugen
function goreDeath(e,q,now){if(ST[e.t]&&ST[e.t].bird){birdDeath(e,q,now);return}
 const I=goreImg(e.t),T=ST[e.t],ka=e.ka!=null?e.ka:Math.atan2(q.y-me.y,q.x-me.x),boss=bossT(e.t)||e.t==10||e.t==19;
 const style=boss?'boss':(e.kx||(!e.pk&&((e.ov||0)>=35||(e.kd||0)>=60))||(e.pk&&(e.ov||0)>=140))?'gib':((e.id*7)%3==0?'crumple':'back'),F=FXS[e.id]||{},hz=e.hz==null?1:e.hz,H=eH(e);
 const pop=style!='gib'&&!boss&&hz==2&&((e.kd||0)>=30||(e.ov||0)>=8||Math.random()<.4);
 {const dd=Math.hypot(q.x-me.x,q.y-me.y);if(dd<2.2&&e.hb===id)screenBlood(style=='gib'||pop?9:4,Math.max(.6,2.2-dd));if(dd<1.7&&e.hb===id)bloodyGun(me.w==0?.6:.35)}
 for(let k=0;k<(style=='gib'?6:pop?3:2);k++)wallSplat(q.x,q.y,(e.z||0)+H*(.3+Math.random()*.6),ka+(Math.random()-.5)*(style=='gib'?2.4:.6),style=='gib'?2.6:1.9,.09+Math.random()*.1);
 if(pop&&I&&T){headPop(e,q,I,T,ka,H)}
 if(e.hb===id&&typeof achEvent=='function'){if(e.kx)achEvent('boom');if(boss)achEvent('boss')}
 if(e.shat&&I&&T){iceShards(e,q,I,T,ka);spray(q.x,q.y,(e.z||0)+H*.5,ka,24,2.2);pool(q.x,q.y,.45,e.z);if(e.hb===id)screenBlood(3,.8);return}
 if(style=='gib'){guts(q.x,q.y,e.z||0,ka,4);bloodRain(q.x,q.y,e.z||0,e.kx?70:40)}
 else if((e.fd||0)>=40&&hz==1&&!boss){guts(q.x,q.y,e.z||0,ka,2)}
 spray(q.x,q.y,.5,ka,boss?50:style=='gib'?40:22,boss?2.4:style=='gib'?3:2);if(typeof deathSnd=='function')deathSnd(q.x,q.y,style,boss,e.t);
 if(style=='gib'&&I&&T){gibs(e,q,I,T,ka);for(let k=0;k<7;k++)decal(q.x+Math.cos(ka+(Math.random()-.5)*2)*Math.random()*1.4,q.y+Math.sin(ka+(Math.random()-.5)*2)*Math.random()*1.4,.08+Math.random()*.14,null,e.z);pool(q.x,q.y,.5);shk=Math.max(shk,1.5);return}
 if(!I||!T)return;
 let pin=null;if(e.pk&&!e.cw&&!boss&&style!='gib'){const dx=Math.cos(ka),dy=Math.sin(ka),zz=(e.z||0)+.6,dw=ML?mlRay(q.x,q.y,zz,dx,dy,0,4.5).d:cast(q.x,q.y,dx,dy).d;if(dw<4.5&&dw>.35)pin=[q.x+dx*(dw-.2),q.y+dy*(dw-.2)]}
 const C={pin,ch:e.ch||0,bt:e.bn>0?now+4:0,t:e.t,x:q.x,y:q.y,z:e.z||0,x0:q.x,y0:q.y,ka,style:e.cw?'prone':pin?'pin':style,b:now,side:Math.random()<.5?-1:1,s:e.id,wd:F.wd?F.wd.slice():[],nohead:pop?1:0,lm:e.lm|0};GORE.corp.push(C);if(GORE.corp.length>30)GORE.corp.shift();
 setTimeout(()=>pool(C.x,C.y,boss?1.1:.55,C.z),style=='back'?450:250)}
// Kopfschuss-Kill: Kopf platzt (Kopfstueck fliegt weg, Blutfontaene, Hirnmasse-Brocken)
function headPop(e,q,I,T,ka,H){const zh=(e.z||0)+H*.9;spray(q.x,q.y,zh,ka,34,2.6);spray(q.x,q.y,zh,ka+Math.PI,10,1.2);
 for(let k=0;k<26&&WPT.length<WCAP()+160;k++){const a=Math.random()*6.28,v=.4+Math.random()*1.6;WPT.push({x:q.x,y:q.y,z:zh,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:.5+Math.random()*2.2,g:6,l:.5+Math.random()*.6,m:.7,c:BLOOD[Math.random()*5|0],s:.025+Math.random()*.04,bl:1})}
 const hh=I.h*.24;{const a=ka+(Math.random()-.5)*.8,v=2+Math.random()*1.5;GORE.gib.push({t:e.t,sx:0,sy:0,sw:I.w,sh:hh,x:q.x,y:q.y,gz:e.z||0,z:zh,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:2+Math.random()*1.5,rot:0,vr:(Math.random()-.5)*20,hh:T.s*.24,ww:T.s*T.w,l:CORPLIFE,b:performance.now()/1000,tr:0})}
 for(let k=0;k<9;k++){const a=ka+(Math.random()-.5)*2.4,v=1.2+Math.random()*2.6;GORE.gib.push({blob:1,pink:k%3==0,x:q.x,y:q.y,gz:e.z||0,z:zh,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:1+Math.random()*2.2,rot:0,vr:0,sc:.025+Math.random()*.035,l:CORPLIFE,b:performance.now()/1000,tr:0})}
 for(let k=0;k<4;k++)decal(q.x+Math.cos(ka)*(.5+Math.random()*1.2),q.y+Math.sin(ka)*(.5+Math.random()*1.2),.07+Math.random()*.1,null,e.z);shk=Math.max(shk,.8)}
// Zerplatzen: Bild in 6 Stuecke schneiden, die wegfliegen, sich drehen und liegen bleiben
// Koerperteile einer Figur (Kopf, Rumpf, Arme, Beine) als Bildausschnitte; ohne Daten: 3x2-Raster
function partRects(t,I){const sp=typeof SPR!='undefined'&&SPR[t],D=sp&&typeof FIGD!='undefined'&&FIGD[sp[0]];
 if(D&&IMG[t]&&IMG[t].h==I.h)return D.parts.map(P=>({k:P.k,s:P.s,r:[P.r[0],P.r[1],P.r[2]-P.r[0]+1,P.r[3]-P.r[1]+1]}));
 const L=[];for(let r=0;r<3;r++)for(let c=0;c<2;c++)L.push({k:'x',r:[c*I.w/2,r*I.h/3,I.w/2,I.h/3]});return L}
function limbGib(e,q,I,T,P,a,v,vz){const k=T.s/I.h,[sx,sy,sw,sh]=P.r,zc=(e.z||0)+(I.h-(sy+sh/2))*k;
 GORE.gib.push({t:e.t,sx,sy,sw,sh,x:q.x,y:q.y,gz:e.z||0,z:zc,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz,rot:0,vr:(Math.random()-.5)*18,hh:sh*k,ww:sw*k,l:CORPLIFE,b:performance.now()/1000,tr:0})}
function gibs(e,q,I,T,ka){
 for(const P of partRects(e.t,I)){const a=ka+(Math.random()-.5)*2.4,v=1.6+Math.random()*2.8;limbGib(e,q,I,T,P,a,v,1.5+Math.random()*2.5)}
 for(let k=0;k<6;k++){const a=ka+(Math.random()-.5)*2.6,v=1.5+Math.random()*3;GORE.gib.push({blob:1,x:q.x,y:q.y,gz:e.z||0,z:(e.z||0)+.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:1+Math.random()*2.5,rot:0,vr:0,sc:.035+Math.random()*.04,l:CORPLIFE,b:performance.now()/1000,tr:0})}
 if(GORE.gib.length>90)GORE.gib.splice(0,GORE.gib.length-90)}
// Physik der Stuecke + Leichen-Bewegung; Sprite-Eintraege fuer die Tiefensortierung
function goreSprites(sp,now){
 wallSprites(sp,now);goreSelf();
 const G=GORE.gib;for(let i=G.length-1;i>=0;i--){const g=G[i];g.l-=dt;if(g.l<=0){G.splice(i,1);continue}
  if(g.z>(g.gz||0)||g.vz>0){const nx=g.x+g.vx*dt,ny=g.y+g.vy*dt;if(sol(nx,g.y,g.z-.25))g.vx*=-.4;else g.x=nx;if(sol(g.x,ny,g.z-.25))g.vy*=-.4;else g.y=ny;g.vz-=9*dt;g.z+=g.vz*dt;g.rot+=g.vr*dt;
   g.tr-=dt;if(g.tr<=0&&WPT.length<WCAP()+100){g.tr=.03;WPT.push({x:g.x,y:g.y,z:g.z,vx:0,vy:0,vz:0,g:6,l:.5,m:.5,c:BLOOD[Math.random()*5|0],s:.03,bl:1})}
   if(g.z<(g.gz||0)){g.z=g.gz||0;if(Math.abs(g.vz)>1.2){g.vz*=-.3;g.vx*=.5;g.vy*=.5;decal(g.x,g.y,.05+Math.random()*.05,null,g.gz)}else{g.vz=0;g.vx=g.vy=0;g.vr=0;decal(g.x,g.y,.09+Math.random()*.06,null,g.gz)}}}
  sp.push({x:g.x,y:g.y,z:g.z,t:'G',g})}
 const C=GORE.corp;for(let i=C.length-1;i>=0;i--){const c=C[i],a=now-c.b;if(a>CORPLIFE){C.splice(i,1);continue}
  if(c.style=='pin'&&c.pin){const k=Math.min(1,a/.16);c.x=c.x0+(c.pin[0]-c.x0)*k;c.y=c.y0+(c.pin[1]-c.y0)*k;if(k>=1&&!c.ws){c.ws=1;wallSplat(c.x,c.y,(c.z||0)+.7,c.ka,1,.3);wallSplat(c.x,c.y,(c.z||0)+.45,c.ka,1,.22);shk=Math.max(shk,.5)}
   if(a>2.4){c.style='pinfall';c.b=now;c.x0=c.x;c.y0=c.y}}
  if(c.bt&&now<c.bt)fireFx(c.x+Math.cos(c.ka)*.4,c.y+Math.sin(c.ka)*.4,c.z||0,.4,2);else if(c.ch>.3&&Math.random()<.2)smokeFx(c.x+Math.cos(c.ka)*.4,c.y+Math.sin(c.ka)*.4,c.z||0);
  if(c.style=='back'||c.style=='boss'){const k=Math.min(1,a/.45),e=1-(1-k)*(1-k),d=c.style=='boss'?.3:.75;c.x=c.x0+Math.cos(c.ka)*d*e;c.y=c.y0+Math.sin(c.ka)*d*e;if(sol(c.x,c.y,c.z||0)){c.x=c.x0;c.y=c.y0}}
  if(c.nohead&&a<1.8&&WPT.length<WCAP()+100&&Math.random()<.8){const T=ST[c.t],H=T?Math.min(2.2,T.s):.9,k=Math.min(1,a/.5),dir=c.style=='crumple'?c.ka:c.ka,nx=c.x+Math.cos(dir)*H*.85*k,ny=c.y+Math.sin(dir)*H*.85*k,nz=(c.z||0)+H*.85*(1-k)+.08*k,p=1-a/1.8;
   for(let i=0;i<2;i++){const an=dir+(Math.random()-.5)*1.2,v=(.4+Math.random()*.8)*p;WPT.push({x:nx,y:ny,z:nz,vx:Math.cos(an)*v,vy:Math.sin(an)*v,vz:(1+Math.random()*1.6)*p+.3,g:6,l:.5,m:.6,c:BLOOD[Math.random()*5|0],s:.025+Math.random()*.03,bl:1})}}
  sp.push({x:c.x,y:c.y,z:c.z||0,t:'C',c})}}
// Liste der sichtbaren Spalten einer Breite als Clip-Pfad (damit Waende davor die Figur verdecken)
function clipCols(x0,x1,ty){let any=0,st=-1;x.beginPath();for(let i=Math.max(0,x0|0);i<=Math.min(VW-1,x1|0)+1;i++){const vis=i<=Math.min(VW-1,x1|0)&&Z[i]>ty;if(vis&&st<0)st=i;if(!vis&&st>=0){x.rect(st,0,i-st,VH);any=1;st=-1}}return any}
function goreLv(s){return nlv(Math.max(2,Math.min(8,(8/(1+s.ty*FOG))|0)),s.x,s.y)}
function drawCorpse(s,sz,cxr,gy,now){const c=s.c,I=goreImg(c.t),T=ST[c.t];if(!I||!T)return;const a=now-c.b,h=sz*T.s,w=h*T.w;
 if(typeof drawFig=='function'&&IMG[c.t]&&s.ty<10){const q={x:c.x,y:c.y,z:c.z||0,t:c.t,id:c.s,ty:s.ty,tx:s.tx,dd:Math.max(.001,a),corpse:1,ka:c.ka,cs:c.style,wd:c.wd,nohead:c.nohead,lm:c.lm,tw:c.tw,ch:c.ch,bn:c.bt&&now<c.bt,al:a>CORPLIFE-1?Math.max(0,CORPLIFE-a):1,f:0,ph:0,mv:0,at:0};if(drawFig(q,now,sz,cxr,gy))return}
 let ang=0,sy=1,dz=0;
 if(c.style=='crumple'){const k=Math.min(1,a/.35);sy=1-.62*k*k;ang=c.side*.35*k}
 else{const k=Math.min(1,a/.5),e=k<.7?(k/.7)**2:1-.12*Math.sin((k-.7)/.3*Math.PI);ang=c.side*1.5708*Math.min(1,e);sy=1-.35*Math.min(1,k*1.4)}
 const fade=a>CORPLIFE-1?CORPLIFE-a:1,R=Math.max(w,h);if(!clipCols(cxr-R,cxr+R,s.ty))return;
 x.save();x.clip();x.globalAlpha=Math.max(0,fade);x.translate(cxr,gy-dz);x.rotate(ang);x.scale(1,sy);
 const src=I.sh[Math.max(2,goreLv(s)-1)]||I.sh[8];x.drawImage(src,-w/2,-h,w,h);x.restore()}
function drawGib(s,sz,cxr,gy){const g=s.g;if(Z[Math.max(0,Math.min(VW-1,cxr|0))]<s.ty)return;const fade=Math.min(1,g.l);
 x.save();x.globalAlpha=fade;x.translate(cxr,gy-g.z*sz);x.rotate(g.rot);
 if(g.gut){const r=Math.max(1,g.sc*sz),n=g.n;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#6a1a24';x.lineWidth=r*2.3;x.beginPath();for(let i=0;i<n;i++){const u=(i-n/2)*r*1.5,v=Math.sin(i*1.3+g.ph)*r*1.6;i?x.lineTo(u,v):x.moveTo(u,v)}x.stroke();x.strokeStyle='#c45a68';x.lineWidth=r*1.6;x.stroke();x.strokeStyle='rgba(255,170,180,.5)';x.lineWidth=r*.5;x.stroke();x.restore();return}
 if(g.blob){const r=Math.max(1,g.sc*sz);x.fillStyle=g.ice?'#cfeeff':g.pink?'#c86a6a':'#8a0a0a';x.beginPath();x.ellipse(0,0,r,r*.8,0,0,7);x.fill();x.fillStyle=g.ice?'#ffffff':'#c42020';x.beginPath();x.arc(-r*.25,-r*.25,r*.4,0,7);x.fill()}
 else{const I=goreImg(g.t);if(I){const h=g.hh*sz,w=g.ww*sz;x.drawImage(I.sh[Math.max(2,goreLv(s)-1)]||I.sh[8],g.sx,g.sy,g.sw,g.sh,-w/2,-h/2,w,h);x.fillStyle='rgba(150,0,0,.55)';x.fillRect(-w/2,h/2-Math.max(1,h*.18),w,Math.max(1,h*.18));if(g.ice){x.globalAlpha*=.5;x.fillStyle='#9fd8ff';x.fillRect(-w/2,-h/2,w,h)}}}
 x.restore()}
// Blutflecken auf dem Boden (vor allen Figuren gezeichnet)
function drawDecals(px,py,dx,dy,plx,ply,now){const D=GORE.dec;if(!D.length)return;const inv=1/(plx*dy-dx*ply),NEAR=.06;
 const proj=(pts,d,cr,sr,sc,ox,oy)=>{const cam=[];for(const p of pts){const u=ox+p[0]*sc,v=oy+p[1]*sc,wx=d.x+u*cr-v*sr-px,wy=d.y+u*sr+v*cr-py;cam.push([inv*(dy*wx-dx*wy),inv*(-ply*wx+plx*wy)])}
  const c2=[];for(let k=0;k<cam.length;k++){const A=cam[k],B=cam[(k+1)%cam.length],ia=A[1]>=NEAR,ib=B[1]>=NEAR;if(ia)c2.push(A);if(ia!=ib){const t=(NEAR-A[1])/(B[1]-A[1]);c2.push([A[0]+(B[0]-A[0])*t,NEAR])}}
  return c2};
 for(let i=D.length-1;i>=0;i--){const d=D[i],age=now-d.b;if(age>DECLIFE){D.splice(i,1);continue}if(d.grow)d.r=Math.min(d.g,d.r+dt*d.g*.7);
  if(!d.sh){d.sh=decShape(d.s);d.rot=d.s%6.28;d.z=d.z||0}
  const ax=d.x-px,ay=d.y-py,ty=inv*(-ply*ax+plx*ay),R=d.r*1.9;if(ty<-R||ty>40||d.r<.004)continue;
  const zz=d.z||0;if(EY<=zz+.02||EY-zz>4.5)continue;   // Boden sieht man nur von oben
  const cr=Math.cos(d.rot),sr=Math.sin(d.rot),ez=(EY-zz-.002)*PV;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,tmin=1e9;const polys=[];
  for(const b of d.sh.B){const c=proj(b,d,cr,sr,d.r,0,0);if(c.length<3)continue;const pp=[];for(const q of c){const sx=VW/2*(1+q[0]/q[1]),sy=HZ+ez/q[1];pp.push(sx,sy);if(sx<x0)x0=sx;if(sx>x1)x1=sx;if(sy<y0)y0=sy;if(sy>y1)y1=sy;if(q[1]<tmin)tmin=q[1]}polys.push(pp)}
  if(!polys.length||x1<0||x0>=VW||y1<0||y0>=VH||(x1-x0)*(y1-y0)<.3)continue;
  if(ML){if(!mlClip(x0-1,x1+1,y0-1,y1+1,tmin-.05))continue;SZB=zz}else{const tc=Math.max(NEAR,ty);if(!clipCols(x0-1,x1+1,tc))continue}
  x.save();x.clip();
  const lv=goreLv({ty:Math.max(.3,ty),x:d.x,y:d.y})/8,al=d.a*Math.min(1,(DECLIFE-age)/4);x.globalAlpha=al;
  x.fillStyle=d.pk?'rgb('+(150*lv|0)+','+(58*lv|0)+','+(68*lv|0)+')':'rgb('+(95*lv|0)+','+(4*lv|0)+','+(4*lv|0)+')';x.beginPath();for(const pp of polys){x.moveTo(pp[0],pp[1]);for(let k=2;k<pp.length;k+=2)x.lineTo(pp[k],pp[k+1]);x.closePath()}x.fill();
  const h=proj(d.sh.hi,d,cr,sr,d.r,0,0);if(h.length>2&&x1-x0>3){x.fillStyle='rgb('+(135*lv|0)+','+(10*lv|0)+','+(8*lv|0)+')';x.beginPath();h.forEach((q,k)=>{const sx=VW/2*(1+q[0]/q[1]),sy=HZ+ez/q[1];k?x.lineTo(sx,sy):x.moveTo(sx,sy)});x.closePath();x.fill()}
  x.restore()}
 x.globalAlpha=1}
// Deathmatch: Spieler, die getroffen werden, bluten auch
function goreP(p,q){const o=GORE.hp[p.i];if(o!=null&&p.hp<o-1&&p.al){const dmg=o-p.hp,ha=Math.atan2(q.y-me.y,q.x-me.x),r=Math.random(),hz=r<.2?2:r<.75?1:0;spray(q.x,q.y,(p.z||0)+(hz==2?.8:hz==1?.55:.25),ha,14+Math.min(20,dmg/2),1.8);if(typeof painSnd=='function')painSnd(q.x,q.y,0);
  const W=(GORE.pw||(GORE.pw={}))[p.i]||(GORE.pw[p.i]=[]);W.push({z:hz==2?.84+Math.random()*.1:hz==1?.5+Math.random()*.26:.14+Math.random()*.24,u:hz==0?(Math.random()<.5?-1:1)*(.3+Math.random()*.35):(Math.random()-.5)*1.3,r:.03+Math.random()*.025,t:performance.now()/1000});if(W.length>14)W.shift();
  if(Math.random()<.7)wallSplat(q.x,q.y,(p.z||0)+.5,ha,1.9,.1+Math.random()*.1);decal(q.x+Math.cos(ha)*.4,q.y+Math.sin(ha)*.4,.06+Math.random()*.06,null,p.z);GORE.pd=GORE.pd||{};GORE.pd[p.i]=dmg}
 if(p.al&&o!=null&&o<=0)GORE.pw&&(GORE.pw[p.i]=[]);
 if(GORE.al&&GORE.al[p.i]&&!p.al&&typeof deathSnd=='function')deathSnd(q.x,q.y,'back',0,0);(GORE.al||(GORE.al={}))[p.i]=p.al;GORE.hp[p.i]=p.hp}
// Kill-Anzeige am Fadenkreuz (eigene Kills)
let killM=0,lastSc0=-1;
function killMark(P,gx){if(lastSc0>=0&&(P.sc|0)>lastSc0&&!S.dm){killM=.32}lastSc0=P.sc|0;if(killM<=0)return;killM-=dt;const a=Math.min(1,killM/.15),r=6+(.32-killM)*14;
 x.save();x.globalAlpha=a;x.strokeStyle='#ff2020';x.lineWidth=2;x.beginPath();for(const[u,v]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.moveTo(gx+u*r*.45,VH/2+v*r*.45);x.lineTo(gx+u*r,VH/2+v*r)}x.stroke();x.restore()}

// Kopftreffer-Marker und Blut auf dem Bildschirm
function goreHud(P,gx,now){
 goreSelfHud(P,now);
 if(GORE.hs>0){GORE.hs-=dt;const a=Math.min(1,GORE.hs/.15),r=5+(.4-GORE.hs)*10,cy=VH/2;x.save();x.globalAlpha=a;x.strokeStyle='#fff';x.lineWidth=1.5;x.beginPath();x.arc(gx,cy,r+3,0,6.3);x.stroke();
  x.strokeStyle='#ff1a1a';x.lineWidth=2.4;x.beginPath();for(const[u,v]of[[-1,-1],[1,-1],[-1,1],[1,1]]){x.moveTo(gx+u*r*.35,cy+v*r*.35);x.lineTo(gx+u*r,cy+v*r)}x.stroke();
  x.font='bold 8px monospace';x.textAlign='center';x.fillStyle='#000';x.fillText('KOPFTREFFER',gx+.7,cy-r-6.3);x.fillStyle='#ff3030';x.fillText('KOPFTREFFER',gx,cy-r-7);x.restore()}
 const L=GORE.scr;if(!L||!L.length)return;x.save();
 for(let i=L.length-1;i>=0;i--){const b=L[i],age=now-b.b,al=b.a*Math.max(0,1-age/2.8);if(al<=0){L.splice(i,1);continue}x.globalAlpha=al;
  const R0=(k=>()=>(k=(k*16807)%2147483647)/2147483647)(1+((b.s*1e3)|0)%2147483646);x.fillStyle='#6e0000';x.beginPath();x.arc(b.x,b.y,b.r,0,6.3);
  for(let k=0;k<5;k++){const an=R0()*6.28,d=b.r*(.8+R0()*.9);x.moveTo(b.x+Math.cos(an)*d,b.y+Math.sin(an)*d);x.arc(b.x+Math.cos(an)*d,b.y+Math.sin(an)*d,b.r*(.15+R0()*.3),0,6.3)}x.fill();
  if(b.dr){const len=Math.min(b.dr,age*14);x.fillRect(b.x-b.r*.18,b.y,b.r*.36,len);x.beginPath();x.arc(b.x,b.y+len,b.r*.26,0,6.3);x.fill()}
  x.fillStyle='rgba(200,30,30,.55)';x.beginPath();x.arc(b.x-b.r*.3,b.y-b.r*.3,b.r*.35,0,6.3);x.fill()}
 x.restore()}

// ---- Lebende Gegner: abgerissene Glieder, Stumpf-Blut, Blutspur beim Kriechen, blutige Fussspuren ----
const LMB={1:['arm','L'],2:['arm','R'],4:['leg','L'],8:['leg','R']};
function goreLive(e,q,f,now){if(f.lm==null)f.lm=e.lm|0;const T=ST[e.t];if(!T||T.bird)return;const I=goreImg(e.t),H=eH(e),zb=e.z||0;
 if((e.lm|0)!==f.lm){const nw=(e.lm|0)&~f.lm;f.lm=e.lm|0;const ka=e.ha!=null?e.ha:Math.atan2(q.y-me.y,q.x-me.x);
  for(const b of[1,2,4,8])if(nw&b){const[kk,sd]=LMB[b],P=I&&partRects(e.t,I).find(p=>p.k==kk&&p.s==sd),zz=zb+H*(kk=='arm'?.62:.3);
   if(P)limbGib(e,q,I,T,P,ka+(Math.random()-.5)*1.2,2+Math.random()*2,1.5+Math.random()*1.5);spray(q.x,q.y,zz,ka,26,2.4);
   for(let k=0;k<3;k++)decal(q.x+Math.cos(ka)*(.3+Math.random()*.9),q.y+Math.sin(ka)*(.3+Math.random()*.9),.07+Math.random()*.08,null,e.z);if(e.hb===id){if(typeof tone=='function')tone(160,60,.18,'sawtooth',.12);if(typeof achEvent=='function')achEvent('limbs')}}}
 if(e.bn>0&&Math.random()<.9)fireFx(q.x,q.y,zb,H,3);else if((e.ch||0)>.3&&Math.random()<.15)smokeFx(q.x,q.y,zb+H*.6);
 // Stumpf blutet, Kriecher ziehen eine Blutspur
 if((e.lm|0)&&Math.random()<.35&&WPT.length<WCAP()+60){const b=[1,2,4,8].filter(b=>e.lm&b)[Math.random()*4|0];if(b){const arm=b<4;WPT.push({x:q.x,y:q.y,z:zb+(e.cw?.12:H*(arm?.62:.32)),vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,vz:arm?.4:.1,g:6,l:.6,m:.6,c:BLOOD[Math.random()*5|0],s:.025+Math.random()*.03,bl:1})}}
 const dx=q.x-(f.px==null?q.x:f.px),dy=q.y-(f.py==null?q.y:f.py),mv=Math.hypot(dx,dy);f.px=q.x;f.py=q.y;if(mv>.5)return;f.wd2=(f.wd2||0)+mv;
 if(e.cw||e.cr){if(f.wd2>.18){f.wd2=0;decal(q.x+(Math.random()-.5)*.15,q.y+(Math.random()-.5)*.15,.08+Math.random()*.06,.8,e.z);if(e.gt){const D=GORE.dec;if(D.length>=MAXDEC)D.shift();const s2=Math.random()*1e3;D.push({x:q.x,y:q.y,z:decZ(q.x,q.y,e.z),r:.05,g:.05,a:.9,b:performance.now()/1000,s:s2,sh:decShape(s2),rot:Math.random()*6.28,grow:0,pk:1})}}return}
 footStep(f,q.x,q.y,zb,dx,dy)}
// Fussspuren: wer durch eine frische Blutlache laeuft, hinterlaesst rote Abdruecke
function inBlood(x,y,z){const D=GORE.dec,now=performance.now()/1000;for(let i=D.length-1;i>=0;i--){const d=D[i];if(d.r<.1||d.ft||now-d.b>DECLIFE-5)continue;if(Math.abs((d.z||0)-(z||0))>.3)continue;if(Math.hypot(d.x-x,d.y-y)<d.r*1.1)return 1}return 0}
function footStep(f,x,y,z,dx,dy){if(f.wd2<.2)return;f.wd2=0;if(inBlood(x,y,z))f.fb=10;if(!(f.fb>0))return;f.st=(f.st||0)+1;if(f.st%2==0)return;
 const a=Math.atan2(dy,dx),sd=(f.st%4==1)?1:-1;f.fb--;foot(x-Math.sin(a)*.07*sd,y+Math.cos(a)*.07*sd,a,z,.25+.6*f.fb/10)}
const FOOTSH={B:[[[-.5,-.32],[-.1,-.4],[.35,-.36],[.62,-.22],[.7,0],[.62,.22],[.35,.36],[-.1,.4],[-.5,.32]],[[-1,-.3],[-.72,-.36],[-.62,0],[-.72,.36],[-1,.3],[-1.08,0]]],hi:[]};
function foot(x,y,a,z,al){const D=GORE.dec;if(D.length>=MAXDEC)D.shift();D.push({x,y,z:decZ(x,y,z),r:.075,g:.075,a:al,b:performance.now()/1000,s:1,sh:FOOTSH,rot:a,grow:0,ft:1})}
// eigene Fussspuren + blutige Waffe abklingen lassen
const MYF={};
function goreSelf(){if(!me)return;const dx=me.x-(MYF.px==null?me.x:MYF.px),dy=me.y-(MYF.py==null?me.y:MYF.py),mv=Math.hypot(dx,dy);MYF.px=me.x;MYF.py=me.y;if(mv<.5){MYF.wd2=(MYF.wd2||0)+mv;footStep(MYF,me.x,me.y,me.z||0,dx,dy)}
 if(VM.bl>0)VM.bl=Math.max(0,VM.bl-dt/30)}
function bloodyGun(a){VM.bl=Math.min(1,(VM.bl||0)+a)}

// ---- Blut an Waenden: Spritzer hinter dem Gegner kleben an der Wand und laufen herunter ----
const WALLB=[];
function wallSplat(x,y,z,ang,maxd,r){const dx=Math.cos(ang),dy=Math.sin(ang);let d;
 if(ML){d=mlRay(x,y,z,dx,dy,0,maxd).d}else{d=cast(x,y,dx,dy).d}
 if(!(d<maxd)||d<.15)return;const hx=x+dx*d,hy=y+dy*d,fx=Math.abs(hx-Math.round(hx)),fy=Math.abs(hy-Math.round(hy));let nx=0,ny=0;if(fx<fy)nx=dx>0?-1:1;else ny=dy>0?-1:1;
 if(WALLB.length>90)WALLB.shift();const sd=Math.random()*1e3;WALLB.push({x:hx+nx*.012,y:hy+ny*.012,z:Math.max(.08,Math.min(1.4,z)),nx,ny,r:r*(1+d*.25),b:performance.now()/1000,s:sd,sh:decShape(sd),dr:[0,1,2].map(()=>[(Math.random()-.5)*1.4,.6+Math.random()*1.6,.06+Math.random()*.08])})}
function wallSprites(sp,now){for(let i=WALLB.length-1;i>=0;i--){const w=WALLB[i];if(now-w.b>DECLIFE){WALLB.splice(i,1);continue}sp.push({x:w.x,y:w.y,z:w.z,t:'W',w})}}
function drawWallBlood(s){const w=s.w,C=CAM;if((C.px-w.x)*w.nx+(C.py-w.y)*w.ny<=0)return;const inv=1/(C.plx*C.dy-C.dx*C.ply),now=performance.now()/1000,age=now-w.b;
 const tx=-w.ny,ty=w.nx,P=(u,v)=>{const X=w.x+tx*u-C.px,Y=w.y+ty*u-C.py,a=inv*(C.dy*X-C.dx*Y),b=inv*(-C.ply*X+C.plx*Y);return b<.06?null:[VW/2*(1+a/b),HZ+(EY-(w.z+v))*PV/b,b]};
 const polys=[];let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,tm=1e9;
 const add=pts=>{const pp=[];for(const[u,v]of pts){const q=P(u,v);if(!q)return;pp.push(q);if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1];if(q[2]<tm)tm=q[2]}polys.push(pp)};
 for(const b of w.sh.B)add(b.map(p=>[p[0]*w.r,p[1]*w.r*1.1]));
 const gr=Math.min(1,age/4);for(const[du,len,wd]of w.dr){const u=du*w.r,L=len*w.r*gr+w.r*.3,ww=wd*w.r;add([[u-ww,0],[u+ww,0],[u+ww*.7,-L],[u,-L-ww],[u-ww*.7,-L]])}
 if(!polys.length||x1<0||x0>=VW||y1<0||y0>=VH)return;
 x.save();if(ML){if(!mlClip(x0-1,x1+1,y0-1,y1+1,tm-.2)){x.restore();return}SZB=0}else if(!clipCols(x0-1,x1+1,tm-.2)){x.restore();return}x.clip();
 const lv=goreLv({ty:Math.max(.3,tm),x:w.x,y:w.y})/8;x.globalAlpha=.88*Math.min(1,(DECLIFE-age)/4);x.fillStyle='rgb('+(110*lv|0)+','+(6*lv|0)+','+(6*lv|0)+')';
 x.beginPath();for(const pp of polys){x.moveTo(pp[0][0],pp[0][1]);for(let k=1;k<pp.length;k++)x.lineTo(pp[k][0],pp[k][1]);x.closePath()}x.fill();x.restore();x.globalAlpha=1}

// ---- Schuesse auf Leichen: zucken, bluten, platzen irgendwann ----
function goreTrace(b){const[x0,y0,z0,x1,y1,z1,wi]=b,L=Math.hypot(x1-x0,y1-y0)||.01,ux=(x1-x0)/L,uy=(y1-y0)/L,W=WP[wi],dmg=W&&W.d?W.d*(W.n||1):40,now=performance.now()/1000;
 for(let i=GORE.corp.length-1;i>=0;i--){const c=GORE.corp[i],T=ST[c.t];if(!T)continue;const H=Math.min(2.2,T.s),age=now-c.b;if(age<.4)continue;
  const fd=c.style=='crumple'||c.style=='prone'?1:-1,cx=c.x+Math.cos(c.ka||0)*H*.45*(c.style=='boss'?0:1)*(fd>0?1:1),cy=c.y+Math.sin(c.ka||0)*H*.45;
  const al=(cx-x0)*ux+(cy-y0)*uy;if(al<0||al>L+.3)continue;const lat=Math.abs((cx-x0)*uy-(cy-y0)*ux);if(lat>.42)continue;const zz=z0+(z1-z0)*Math.min(1,al/L);if(zz-(c.z||0)>.55)continue;
  c.tw=now;c.hp=(c.hp==null?90:c.hp)-dmg;spray(cx,cy,(c.z||0)+.15,Math.atan2(uy,ux),10,1.4);if(Math.random()<.6)decal(cx+ux*.3,cy+uy*.3,.05+Math.random()*.06,null,c.z);
  if(c.hp<=0&&c.style!='boss'){const I=goreImg(c.t);if(I){gibs({t:c.t,z:c.z},{x:cx,y:cy},I,T,Math.atan2(uy,ux));pool(cx,cy,.5,c.z)}GORE.corp.splice(i,1)}
  break}}

// ---- Spieler sterben als 3D-Leiche (andere Spieler, nicht man selbst) ----
function goreDeathP(p){const t=(p.cu&&typeof regDesign=='function'&&regDesign(p.cu))||(IMG['c'+p.ch]?'c'+p.ch:8),T=ST[t],I=goreImg(t);if(!T||!I)return;const q={x:p.x,y:p.y},ka=Math.atan2(p.y-me.y,p.x-me.x)+(Math.random()-.5)*.6,dmg=(GORE.pd&&GORE.pd[p.i])||20,now=performance.now()/1000;
 spray(q.x,q.y,(p.z||0)+.5,ka,40,2.6);pool(q.x,q.y,.7,p.z);for(let k=0;k<3;k++)wallSplat(q.x,q.y,(p.z||0)+.3+Math.random()*.6,ka+(Math.random()-.5)*.8,2,.12+Math.random()*.12);
 const e={t,z:p.z||0,id:'P'+p.i+'_'+now};
 if(dmg>=70){gibs(e,q,I,T,ka);guts(q.x,q.y,p.z||0,ka,4);bloodRain(q.x,q.y,p.z||0,40);pool(q.x,q.y,.8,p.z);return}
 const pop=dmg>=35&&Math.random()<.45;if(pop)headPop(e,q,I,T,ka,Math.min(2.2,T.s));
 GORE.corp.push({t,x:q.x,y:q.y,z:p.z||0,x0:q.x,y0:q.y,ka,style:Math.random()<.5?'back':'crumple',b:now,side:1,s:e.id,wd:(GORE.pw&&GORE.pw[p.i]||[]).slice(),nohead:pop?1:0,lm:0});if(GORE.corp.length>30)GORE.corp.shift();
 if(GORE.pw)GORE.pw[p.i]=[]}
// ---- Gedaerme: rosa Schlingen fliegen raus und bleiben liegen ----
function guts(x0,y0,z0,ka,n){for(let k=0;k<n;k++){const a=ka+(Math.random()-.5)*2,v=1+Math.random()*2.2;GORE.gib.push({gut:1,x:x0,y:y0,gz:z0,z:z0+.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:1+Math.random()*1.8,rot:Math.random()*6,vr:(Math.random()-.5)*8,sc:.016+Math.random()*.012,n:6+(Math.random()*5|0),ph:Math.random()*6,l:CORPLIFE,b:performance.now()/1000,tr:0})}
 for(let k=0;k<3;k++){const D=GORE.dec;if(D.length>=MAXDEC)D.shift();const s=Math.random()*1e3;D.push({x:x0+Math.cos(ka)*(.2+k*.3),y:y0+Math.sin(ka)*(.2+k*.3),z:decZ(x0,y0,z0),r:.1+Math.random()*.08,g:.18,a:.9,b:performance.now()/1000,s,sh:decShape(s),rot:Math.random()*6.28,grow:0,pk:1})}}
// ---- Blutregen: nach grossen Explosionen faellt Blut von oben ----
function bloodRain(x0,y0,z0,n){for(let k=0;k<n&&WPT.length<WCAP()+300;k++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*2.6;WPT.push({x:x0+Math.cos(a)*r,y:y0+Math.sin(a)*r,z:z0+1.6+Math.random()*1.6,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,vz:-Math.random()*.5,g:5,l:1.6,m:1.2,c:BLOOD[Math.random()*5|0],s:.03+Math.random()*.04,bl:1})}}
// ---- Feuer/Eis auf Figuren ----
function fireFx(x,y,z,H,n){for(let k=0;k<n&&WPT.length<WCAP()+120;k++)WPT.push({x:x+(Math.random()-.5)*.35,y:y+(Math.random()-.5)*.35,z:z+Math.random()*H*.9,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,vz:.6+Math.random()*.8,g:-1.5,l:.35+Math.random()*.3,m:.6,c:['#ffd24a','#ff8a1e','#ff5a10','#fff1a0'][Math.random()*4|0],s:.04+Math.random()*.05})}
function smokeFx(x,y,z){if(WPT.length<WCAP()+60)WPT.push({x:x+(Math.random()-.5)*.4,y:y+(Math.random()-.5)*.4,z:z+.1,vx:0,vy:0,vz:.4+Math.random()*.3,g:-.6,l:1.1,m:1.1,c:['#333','#555','#444'][Math.random()*3|0],s:.07+Math.random()*.06})}
function iceShards(e,q,I,T,ka){const H=eH(e);for(let k=0;k<22;k++){const a=ka+(Math.random()-.5)*3,v=1.2+Math.random()*3;GORE.gib.push({blob:1,ice:1,x:q.x,y:q.y,gz:e.z||0,z:(e.z||0)+Math.random()*H,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:1+Math.random()*2.5,rot:0,vr:0,sc:.025+Math.random()*.045,l:CORPLIFE,b:performance.now()/1000,tr:0})}
 for(const P of partRects(e.t,I)){const a=ka+(Math.random()-.5)*2.6,v=1.4+Math.random()*2.4;limbGib(e,q,I,T,P,a,v,1.2+Math.random()*2.2);GORE.gib[GORE.gib.length-1].ice=1}
 for(let k=0;k<12&&WPT.length<WCAP()+150;k++){const a=Math.random()*6.28,v=.5+Math.random()*1.5;WPT.push({x:q.x,y:q.y,z:(e.z||0)+H*.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:.5+Math.random()*1.5,g:6,l:.6,m:.5,c:['#dff4ff','#a8dcff','#ffffff'][k%3],s:.03+Math.random()*.03})}
 if(typeof tone=='function'){tone(2400,900,.12,'triangle',.1);tone(1600,500,.2,'square',.05,.02)}}
// ---- eigenes Blut: Treffer spritzen auf den Bildschirm, bei wenig Leben pulsiert der Rand rot ----
function goreSelfHud(P,now){if(GORE.mh==null)GORE.mh=P.hp;const d=GORE.mh-P.hp;GORE.mh=P.hp;
 if(d>.5&&P.al){screenBlood(Math.min(12,2+d/5|0),Math.min(1.6,.6+d/30));GORE.fl=Math.min(.45,(GORE.fl||0)+.12+d/150);spray(me.x,me.y,(me.z||0)+.45,me.a+Math.PI+(Math.random()-.5),6,1.2)}
 if(GORE.fl>0){GORE.fl-=dt;x.fillStyle='rgba(170,0,0,'+Math.max(0,GORE.fl*.6)+')';x.fillRect(0,0,VW,VH)}
 if(P.al&&P.hp<45){const k=(1-P.hp/45),a=k*(.5+.2*Math.sin(now*(4+k*5))),g=x.createRadialGradient(VW/2,VH/2,Math.min(VW,VH)*.28,VW/2,VH/2,Math.max(VW,VH)*.62);g.addColorStop(0,'rgba(90,0,0,0)');g.addColorStop(1,'rgba(110,0,0,'+a.toFixed(3)+')');x.fillStyle=g;x.fillRect(0,0,VW,VH);
  if(P.hp<25&&Math.random()<dt*1.5)screenBlood(1,.9)}}
