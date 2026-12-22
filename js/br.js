// TAUBENGAME - Battle Royale
// Alle Karten werden zu einer grossen Insel zusammengesetzt (jede Karte einmal normal gebaut, dann mit Versatz hineinkopiert).
// Ablauf: Flugzeug fliegt ueber die Insel, Leertaste = Absprung, Gleiten, Waffen/Munition/Heilung/Schild am Boden einsammeln,
// Sturmzone schrumpft in Phasen, wer zuletzt lebt, gewinnt. Bots fuellen auf 30 Teilnehmer auf. Der Host rechnet alles.
let BR=0,BRI=-1,BRW=null;
const BRN=232,BRNL=5,BRMAX=30;
// Karte, x, y (linke obere Ecke in der Welt)
const BRLAY=[[11,4,4],[10,106,4],[0,192,4],[1,192,42],[2,192,80],[6,4,106],[9,82,106],[7,152,118],[3,4,184],[4,42,184],[5,80,184],[8,118,186]];
function brRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

// ---------- Welt bauen ----------
function brSnapshots(){if(BRW)return BRW;const rnd0=Math.random;Math.random=brRng(20261220);const snaps=[];
 try{for(const[mi,ox,oy]of BRLAY){if(!MAPS[mi])continue;loadMap(mi);const M=MAPS[mi];
  const s={mi,ox,oy,n:N,nm:M.nm,ml:ML,deco:DECO.map(d=>{const o=Object.assign({},d);delete o.o;return o}),es:(ESP||[]).map(p=>p.slice()),ps:(M.ps||[]).map(p=>p.slice())};
  if(!ML){s.G=G.slice();s.FG=FG.slice()}snaps.push(s)}}finally{Math.random=rnd0}
 BRW={snaps};return BRW}
function brTexSig(a){let h=0;for(let i=0;i<a.length;i+=97)h=(h*31+a[i])>>>0;return h+':'+a.length}
function brBuild(){const W=brSnapshots();
 // globale Felder fuer die Weltgroesse neu anlegen (die Einzelkarten haben sie umgestellt)
 cur=BRI;N=BRN;G=new Uint8Array(N*N);B=new Uint8Array(N*N);FG=new Uint8Array(N*N);LMW=N*LMR;DECO=[];
 const NN=N*N,nl=BRNL,A=(T,v)=>{const a=new T(NN);if(v)a.fill(v);return a};
 ML={nl,NN,TOPDEF:1,CEILDEF:1,ROOFT:1,W:[],PB:[],PT:[],GS:[],FT:[],CT:[],TT:[],SL:[],PAD:[],LL:[],lights:[],gb:[],gbSet:new Set(),amb:.3,faces:null,planes:null,TX:{},EDGE:0,ver:0,LLready:1};
 for(let l=0;l<nl;l++){ML.W.push(A(Uint16Array));ML.PB.push(A(Float32Array));ML.PT.push(A(Float32Array,1));ML.GS.push(A(Uint8Array));ML.FT.push(A(Uint16Array));ML.CT.push(A(Uint16Array));ML.TT.push(A(Uint16Array));ML.PAD.push(A(Uint8Array))}
 for(let h=0;h<=nl;h++)ML.SL.push(A(Uint8Array));ML.SL[0].fill(1);
 // Texturen zusammenfuehren (gleiche Bilder teilen sich eine Nummer)
 const sig={};let nid=1;const addTex=a=>{const k=brTexSig(a);if(sig[k])return sig[k];const id=nid++;ML.TX[id]=a;sig[k]=id;return id};
 const conv2=L=>{const o=new Uint32Array(LVN*4096);for(let l=0;l<LVN;l++)o.set(L[l],l*4096);return o};
 const GRASS=addTex(conv2(FT[2])),ROAD=addTex(conv2(FT[4])),WALK=addTex(conv2(FT[1])),COB=addTex(conv2(FT[0]));
 const WALL2=TX[1]&&TX[1].length?addTex(conv2(TX[1])):ROAD;
 ML.TOPDEF=GRASS;ML.EDGE=WALL2;ML.ROOFT=ROAD;
 for(let l=0;l<nl;l++)ML.FT[l].fill(0);ML.FT[0].fill(GRASS);
 // Licht: alles unter freiem Himmel hell, Karten bringen ihr eigenes Licht mit
 const W2=N*MLLR;for(let l=0;l<nl;l++){const o=new Uint8Array(W2*W2);o.fill(150);ML.LL.push(o)}
 const rects=[],lootPts=[];
 for(const s of W.snaps){const{ox,oy,n}=s;rects.push([ox,oy,n,s.nm]);
  if(s.ml){const S=s.ml,tm={};for(const id in S.TX)tm[id]=addTex(S.TX[id]);const T=v=>v?(tm[v]||v):0;
   const top=T(S.TOPDEF),ceil=T(S.CEILDEF),roof=T(S.ROOFT||S.TOPDEF);
   for(let l=0;l<Math.min(S.nl,nl);l++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=y*n+x,d=(y+oy)*N+x+ox;let w=S.W[l][c],g=S.GS[l][c],pb=S.PB[l][c],pt=S.PT[l][c];
    if(g==3){w=0;g=0;pb=0;pt=1}   // unsichtbare Grenzen weg
    ML.W[l][d]=T(w);ML.PB[l][d]=pb;ML.PT[l][d]=pt;ML.GS[l][d]=g;ML.FT[l][d]=T(S.FT[l][c])||(l==0?top:top);ML.CT[l][d]=T(S.CT[l][c])||ceil;ML.TT[l][d]=T(S.TT[l][c]);ML.PAD[l][d]=S.PAD[l][c]}
   for(let h=0;h<=Math.min(S.nl,nl);h++)for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=y*n+x,d=(y+oy)*N+x+ox;ML.SL[h][d]=S.SL[h][c];if(h==S.nl&&h<nl&&S.SL[h][c])ML.FT[h][d]=roof}
   // Licht der Karte uebernehmen
   const w2=n*MLLR;for(let l=0;l<Math.min(S.nl,nl);l++){const src=S.LL[l];if(!src)continue;for(let j=0;j<w2;j++)for(let i=0;i<w2;i++)ML.LL[l][(j+oy*MLLR)*W2+i+ox*MLLR]=src[j*w2+i]}
   for(const L of S.lights)ML.lights.push(Object.assign({},L,{x:L.x+ox,y:L.y+oy}));
   if(S.LAVA){if(!ML.LAVA)ML.LAVA=new Uint8Array(NN);for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(S.LAVA[y*n+x])ML.LAVA[(y+oy)*N+x+ox]=1}}
  else{   // 2D-Karte (Hafen Grill): Waende werden Bloecke, Boden Kopfsteinpflaster
   for(let y=0;y<n;y++)for(let x=0;x<n;x++){const c=y*n+x,d=(y+oy)*N+x+ox;ML.FT[0][d]=COB;if(s.G[c]){ML.W[0][d]=WALL2;ML.PB[0][d]=1;ML.PT[0][d]=1;ML.W[1][d]=WALL2;ML.PB[1][d]=.25;ML.PT[1][d]=1}}}
  for(const d of s.deco){const o=Object.assign({},d,{x:d.x+ox,y:d.y+oy});DECO.push(o)}
  for(const p of[...s.es,...s.ps])lootPts.push([p[0]+ox,p[1]+oy,p[2]||0])}
 // Tueren in Aussenwaende schneiden (auf Ebene 0), damit man in jede Karte hineinkommt
 const full=(l,c)=>ML.W[l][c]&&(ML.PB[l][c]>=.9||ML.GS[l][c]==1),free=(l,c)=>!ML.W[l][c]||ML.PB[l][c]<.3;
 const clr=(l,c)=>{ML.W[l][c]=0;ML.PB[l][c]=0;ML.PT[l][c]=1;ML.GS[l][c]=0};
 for(const[ox,oy,n]of rects){const sides=[[0,1,0,0,1],[0,1,0,n-1,-1],[1,0,0,0,1],[1,0,n-1,0,-1]];
  for(const[ax,ay,fx,fy,inw]of sides){let last=-99,doors=0;for(let k=3;k<n-4&&doors<4;k++){if(k-last<9)continue;
   const cell=(k2,dep)=>{const x=ox+(ax?fx+(inw>0?dep:-dep):k2),y=oy+(ay?fy+(inw>0?dep:-dep):k2);return y*N+x};
   // Variante: Wand 1 oder 2 Felder dick, dahinter frei
   let th=0;for(let t=1;t<=2;t++){let ok=true;for(const k2 of[k,k+1]){for(let dd=0;dd<t;dd++)if(!full(0,cell(k2,dd)))ok=false;if(!free(0,cell(k2,t))||!free(0,cell(k2,t+1)))ok=false}if(ok){th=t;break}}
   if(!th)continue;for(const k2 of[k,k+1])for(let dd=0;dd<th;dd++)clr(0,cell(k2,dd));last=k;doors++}}}
 // Wege zwischen den Karten (Asphalt) und Gelaende drumherum
 const occ=(x,y)=>rects.some(([ox,oy,n])=>x>=ox-1&&y>=oy-1&&x<ox+n+1&&y<oy+n+1);
 for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){if(occ(x,y))continue;const c=y*N+x;const near=rects.some(([ox,oy,n])=>x>=ox-3&&y>=oy-3&&x<ox+n+3&&y<oy+n+3);ML.FT[0][c]=near?ROAD:GRASS}
 const R=brRng(77),VS=[];
 for(let k=0;k<900;k++){const x=2+R()*(N-4),y=2+R()*(N-4);if(occ(x|0,y|0)||occ((x+1)|0,(y+1)|0)||occ((x-1)|0,(y-1)|0))continue;const near=rects.some(([ox,oy,n])=>x>=ox-4&&y>=oy-4&&x<ox+n+4&&y<oy+n+4);
  const r=R();const t=near?(r<.35?-1:r<.6?56:r<.8?46:54):(r<.55?40:r<.75?48:r<.85?56:r<.93?47:-1);if(t==56&&R()<.5)continue;
  if(t<0){VS.push([x,y,R()*6.28,[41,42,43,44,45][R()*5|0]]);continue}DECO.push({x,y,z:0,t,r:R()*6.28})}
 // Rand der Insel: hohe Mauer
 for(let l=0;l<nl;l++)for(let i=0;i<N;i++)for(const c of[i,(N-1)*N+i,i*N,i*N+N-1]){ML.W[l][c]=WALL2;ML.PB[l][c]=1;ML.PT[l][c]=1;ML.GS[l][c]=l>1?3:0}
 // Loot-Punkte: Spawns der Karten + zufaellige freie Felder (auch in oberen Stockwerken)
 const pts=[];for(const p of lootPts)pts.push(p);
 for(const[ox,oy,n]of rects)for(let k=0;k<n*n/55;k++){const x=ox+1.5+R()*(n-3),y=oy+1.5+R()*(n-3),l=R()<.3?1+(R()*3|0):0;if(l>=nl)continue;const z=mlGround(x,y,l+.05);if(Math.abs(z-l)>.6&&l>0)continue;pts.push([x,y,z])}
 for(let k=0;k<70;k++){const x=4+R()*(N-8),y=4+R()*(N-8);if(occ(x|0,y|0))continue;pts.push([x,y,0])}
 MAPS[BRI].lp=pts;MAPS[BRI].rects=rects;MAPS[BRI].vs=VS;
 const ps=MAPS[BRI].ps;ps.length=0;ps.push([N/2,N/2,0]);for(const v of VS.slice(0,16))ps.push([v[0]+Math.cos(v[2]+1.57)*1.6,v[1]+Math.sin(v[2]+1.57)*1.6,0]);MAPS[BRI].es.length=0;for(let k=0;k<12;k++)MAPS[BRI].es.push(pts[(R()*pts.length)|0])}
function brFinish(){if(!ML)return;const{nl,NN}=ML;for(let c=0;c<NN;c++)if(ML.W[0][c]&&ML.PB[0][c]>=1)G[c]=1;mlBuildLists();ML.FD=new Int16Array(nl*NN);mlSurf()}
(function(){BRI=MAPS.length;(()=>{const sel=document.getElementById('mp');if(sel&&![...sel.options].some(o=>+o.value===BRI)){const o=document.createElement('option');o.value=BRI;o.textContent='Battle-Royale-Insel';o.dataset.en='Battle Royale island';o.dataset.de='Battle-Royale-Insel';sel.appendChild(o)}})();MAPS.push({nm:'Battle Royale',n:BRN,ml:1,bt:1,es:[],ps:[],jp:[],o:{sky:4,fog:.016},lights:[],br:1,b(){brBuild()}})})();

// ---------- Spielablauf (Host) ----------
const BRZP=[[45,28,.6],[32,24,.38],[28,20,.22],[24,17,.11],[20,14,.045],[16,12,0]];   // Warten, Schrumpfen, Radius (Anteil der Inselgroesse)
const BRDMG=[1,2,3,5,8,10,14];
const BRRAR=[{n:'Gewöhnlich',en:'Common',c:'#c8c8c8',w:[1,2,14,8,15,18]},{n:'Ungewöhnlich',en:'Uncommon',c:'#4cd964',w:[3,13,17,21,11,25]},{n:'Selten',en:'Rare',c:'#3aa0ff',w:[20,19,7,9,10,23,27,22]},{n:'Episch',en:'Epic',c:'#b45cff',w:[4,5,16,12,24,31,30]},{n:'Legendär',en:'Legendary',c:'#ffb02e',w:[6,28,29,26]}];
const BRNAMES=['TaubenTom','Gurrmeister','BrotKrümel','Federvieh','SturmTaube','Rucola','KoopKoop','Spatz99','Lowkey','Pixelpapa','DönerDieb','Kiezkönig','NoScope','Ottokar','HafenHeld','Bahnhofsboss','Turbo-Uwe','Mettigel','Kalle','Pommesgabel','Schnitzel','Gurke','Bratwurst','Keule','Krümelmonster','Brezelbaron','Sandkasten','Flaschenpfand','Taubenschlag','Gartenzwerg','Hupe','Rüdiger','Klopapier','Bierdeckel'];
let BRTS=1,BRNM=[],BRV=[],BRS=null,BRL=[],BRLV=0,BRLT=0;
const brEN=()=>typeof LANG!='undefined'&&LANG=='en';
function brPick(){const r=Math.random(),k=r<.4?0:r<.68?1:r<.86?2:r<.96?3:4,L=BRRAR[k].w.filter(w=>w<WP.length);return[L[Math.random()*L.length|0],k]}
function brPlane(){const a=Math.random()*6.283,cx=N/2+(Math.random()-.5)*50,cy=N/2+(Math.random()-.5)*50,dx=Math.cos(a),dy=Math.sin(a);
 // Gerade durch (cx,cy), auf das Inselrechteck [6,N-6] begrenzt
 let t0=-1e9,t1=1e9;for(const[p,d]of[[cx,dx],[cy,dy]]){if(Math.abs(d)<1e-6)continue;const a1=(6-p)/d,a2=(N-6-p)/d;t0=Math.max(t0,Math.min(a1,a2));t1=Math.min(t1,Math.max(a1,a2))}
 const x0=cx+dx*t0,y0=cy+dy*t0,x1=cx+dx*t1,y1=cy+dy*t1,len=Math.hypot(x1-x0,y1-y0);return{x0,y0,x1,y1,dur:len/12,z:7.6}}
function brPP(pl,t){const k=Math.max(0,Math.min(1,t/pl.dur));return[pl.x0+(pl.x1-pl.x0)*k,pl.y0+(pl.y1-pl.y0)*k,pl.z]}
function brBot(i){const ch=Math.random()*14|0,b={i,on:true,bot:1,x:N/2,y:N/2,z:0,a:0,al:true,hp:100,w:0,lo:1,f:0,cd:0,rt:0,sc:0,rc:0,ar:0,am:AM0(),ch,nm:BRNM.pop()||('Bot'+i),
 sk:Math.max(.05,Math.min(.95,(.25+Math.random()*.55)*(typeof dif=='number'?dif:1))),th:0,r:.25,ph:0,pt:0,
 toJSON(){return{i:this.i,on:1,bot:1,x:+this.x.toFixed(2),y:+this.y.toFixed(2),z:+(this.z||0).toFixed(2),a:+this.a.toFixed(2),pt:this.pt|0,al:this.al,hp:this.hp|0,ar:this.ar|0,w:this.w,ch:this.ch,nm:this.nm,f:this.f?1:0,sc:this.sc,kc:this.kc|0,pln:this.pln?1:0,cu:this.cu,dn:this.dn?1:0,tm:this.tm,rvp:+(this.rvp||0).toFixed(1),pc:this.pc|0}}};
 if(typeof randomDesign=='function'&&Math.random()<.6)b.cu=randomDesign();return b}
function brStart(){if(cur!==BRI)loadMap(BRI);BR=1;dm=1;E=[];J=[];PK=[];ZN.length=0;wave=0;toSpawn=0;waitT=1e9;
 players.length=MAXPL;BRNM=BRNAMES.slice().sort(()=>Math.random()-.5);const humans=players.filter(p=>p.on);let n=humans.length;for(let i=MAXPL;n<BRMAX;i++,n++)players.push(brBot(i));
 const ts=BRTS;let k=0;for(const p of players){if(!p.on)continue;p.tm=Math.floor(k/ts);k++}   // Menschen zuerst: Freunde landen im selben Team
 const pl=brPlane();BRS={rid:(BRS?BRS.rid:0)+1,ph:'plane',t:0,pl,z:{cx:N/2,cy:N/2,r:N*.75,ncx:N/2,ncy:N/2,nr:N*.75,k:-1,st:'wait',tm:0,dmg:0},al:players.filter(p=>p.on).length,n:players.filter(p=>p.on).length,win:-1,wt:-1,ts:BRTS,tl:0,feed:[],et:0};
 for(const p of players){if(!p.on)continue;p.vh=-1;p.dn=0;p.rv=-1;p.rvp=0;p.al=true;p.hp=100;p.ar=0;p.lo=1;p.w=0;p.am=AM0();p.sc=0;p.kc=0;p.pln=1;p.brr=BRS.rid;p.pl=0;p.rc=(p.rc|0)+1;const q=brPP(pl,0);p.x=q[0];p.y=q[1];p.z=q[2];p.vz=0;p.f=0;
  if(p.bot){p.dt=pl.dur*(.08+Math.random()*.84);p.fall=0;p.tgt=null;p.goal=null}}
 for(const p of players)if(p.bot&&p.on&&BRTS>1){const L=players.find(q=>q.on&&q.tm===p.tm);if(L&&L!==p){p.lead=L.i;p.dt=L.bot?L.dt+Math.random()*.3:1e9}}   // Team-Bots springen zusammen
 // Loot verteilen
 BRL=[];const P=MAPS[BRI].lp.slice();for(let i=P.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[P[i],P[j]]=[P[j],P[i]]}
 let id2=1;for(const p of P.slice(0,Math.min(P.length,460))){const r=Math.random();let it;if(r<.52){const[w,k]=brPick();it={k:'w',w,r:k}}else if(r<.74)it={k:'a'};else if(r<.88)it={k:'h'};else it={k:'s'};
  it.id=id2++;it.x=+p[0].toFixed(2);it.y=+p[1].toFixed(2);it.z=+(p[2]||0).toFixed(2);BRL.push(it)}
 BRLV++;BRLT=0;me.pln=1;me.brr=BRS.rid;me.vz=0;
 // Fahrzeuge: ein Teil der Parkplaetze bekommt ein fahrbares Auto
 BRV=[];const V=(MAPS[BRI].vs||[]).slice().sort(()=>Math.random()-.5);for(const[x,y,a,t]of V){if(BRV.length>=28)break;if(!can(x,y,.55,0))continue;BRV.push({id:BRV.length,t,x,y,z:0,a,v:0,d:-1,hp:100})}}
// Teams: Mitspieler, niedergeschlagen (am Boden kriechen) statt sofort tot, wenn noch ein Teammate steht
function brMate(a,b){return!!(a&&b&&BRS&&BRS.ts>1&&a!==b&&a.tm!=null&&a.tm===b.tm)}
function brDown(p){if(!BRS||BRS.ts<2||p.dn||BRS.ph!='play')return false;const up=players.some(q=>q.on&&q.al&&!q.dn&&q!==p&&q.tm===p.tm);if(!up)return false;
 p.dn=1;p.hp=80;p.ar=0;p.f=0;p.vh=-1;for(const v of BRV){if(v.d===p.i)v.d=-1;if(v.ps)v.ps=v.ps.filter(i=>i!==p.i)}return true}
function brTeams(dt){const B=BRS;if(!B||B.ts<2)return;
 for(const p of players){if(!p.on||!p.al||!p.dn)continue;p.hp-=dt*(Math.hypot(p.x-B.z.cx,p.y-B.z.cy)>B.z.r?6:3);if(p.hp<=0){p.hp=0;p.al=false;p.dn=0;p.rt=1e9}}
 // Wiederbeleben: Helfer haelt E neben dem Teammate (3 Sekunden)
 for(const p of players){if(!p.on||!p.dn)continue;let h=null;for(const q of players)if(q.on&&q.al&&!q.dn&&q.tm===p.tm&&q.rv===p.i&&Math.hypot(q.x-p.x,q.y-p.y)<1.6){h=q;break}
  if(h){p.rvp=(p.rvp||0)+dt;if(p.rvp>=3){p.dn=0;p.hp=35;p.rvp=0;h.rv=-1;ev(3)}}else p.rvp=Math.max(0,(p.rvp||0)-dt*2)}
 // ganzes Team liegt -> alle raus
 const up={};for(const p of players)if(p.on&&p.al&&!p.dn)up[p.tm]=1;for(const p of players)if(p.on&&p.al&&p.dn&&!up[p.tm]){p.al=false;p.dn=0;p.hp=0;p.rt=1e9}}
function brNextZone(){const Z=BRS.z;Z.k++;if(Z.k>=BRZP.length){Z.st='done';return}const[w,s,f]=BRZP[Z.k];
 Z.cx=Z.ncx;Z.cy=Z.ncy;Z.r=Z.nr;const nr=N*f*.75,room=Math.max(0,Z.r-nr)*.85,a=Math.random()*6.283,d=Math.sqrt(Math.random())*room;
 let nx=Z.cx+Math.cos(a)*d,ny=Z.cy+Math.sin(a)*d;nx=Math.max(nr+8,Math.min(N-nr-8,nx));ny=Math.max(nr+8,Math.min(N-nr-8,ny));if(nr<1){nx=Z.cx+Math.cos(a)*d;ny=Z.cy+Math.sin(a)*d}
 Z.ncx=nx;Z.ncy=ny;Z.nr=nr;Z.st='wait';Z.tm=w;Z.sw=s;Z.dmg=BRDMG[Z.k]}
function brTick(dt){if(!BRS)return;const B=BRS;B.t+=dt;BRLT+=dt;
 if(B.ph=='plane'&&B.t>=B.pl.dur+.5){B.ph='play';B.t=0;brNextZone();for(const p of players)if(p.on&&p.pln){if(p.bot){p.pln=0;p.fall=1}}}
 if(B.ph=='play'){const Z=B.z;if(Z.st=='wait'){Z.tm-=dt;if(Z.tm<=0){Z.st='shrink';Z.tm=Z.sw;Z.sx=Z.cx;Z.sy=Z.cy;Z.sr=Z.r}}
  else if(Z.st=='shrink'){Z.tm-=dt;const k=1-Math.max(0,Z.tm)/Z.sw;Z.cx=Z.sx+(Z.ncx-Z.sx)*k;Z.cy=Z.sy+(Z.ncy-Z.sy)*k;Z.r=Z.sr+(Z.nr-Z.sr)*k;if(Z.tm<=0)brNextZone()}
  // Sturmschaden
  for(const p of players){if(!p.on||!p.al||p.pln)continue;if(Math.hypot(p.x-Z.cx,p.y-Z.cy)>Z.r){p.sd=(p.sd||0)+dt;if(p.sd>=.5){p.sd=0;p.hp-=Math.max(1,Z.dmg||1)*.5*1;p.lk=-2;if(p.hp<=0){if(!brDown(p)){p.hp=0;p.al=false;p.dn=0;p.rt=1e9}}}}}}
 brTeams(dt);
 // Ausscheiden, Kill-Liste, Sieger
 let al=0,last=-1;for(const p of players){if(!p.on)continue;if(p.brr!==B.rid){p.al=false;p.rt=1e9;continue}
  if(p.wa&&!p.al){if(B.ts>1&&players.some(q=>q.on&&q.al&&q.tm===p.tm)){}else p.pc=0;const k=players[p.lk];B.feed.push({k:p.lk==-2?(brEN()?'Storm':'Sturm'):k?k.nm||('P'+(k.i+1)):'',v:p.nm||('P'+(p.i+1)),t:0,s:p.lk==-2?1:0});if(B.feed.length>6)B.feed.shift();if(B.ts<2)p.pc=B.al;else{const alive=new Set();for(const q of players)if(q.on&&q.al)alive.add(q.tm);if(!alive.has(p.tm)){for(const q of players)if(q.on&&q.tm===p.tm&&!q.al&&!q.pc)q.pc=alive.size+1}}
   if(!p.bot&&typeof achEvent=='function'&&p.i===id)achEvent('brdead',{place:B.al})}
  p.wa=p.al;if(p.al){al++;last=p.i}}
 for(const f of B.feed)f.t+=dt;B.feed=B.feed.filter(f=>f.t<7);
 B.al=al;const tl=new Set();for(const p of players)if(p.on&&p.al&&p.brr===B.rid)tl.add(B.ts>1?p.tm:p.i);B.tl=tl.size;
 if(B.ph=='play'&&(tl.size<=1)){B.ph='end';B.win=al>=1?last:-1;B.wt=al>=1?(players[last]||{}).tm:-1;B.et=0;for(const p of players)if(p.on&&p.al)p.pc=1}
 if(B.ph=='end'){B.et+=dt;if(B.et>12)brStart()}
 // Loot einsammeln
 for(const p of players){if(!p.on||!p.al||p.pln||p.fall)continue;for(let i=BRL.length-1;i>=0;i--){const it=BRL[i];if(Math.abs(it.x-p.x)>.7||Math.abs(it.y-p.y)>.7||Math.abs((it.z||0)-(p.z||0))>.9)continue;if(Math.hypot(it.x-p.x,it.y-p.y)>.65)continue;
  if(it.k=='w'){if(p.lo>>it.w&1){p.am[it.w]=Math.min(MX[it.w],(p.am[it.w]|0)+Math.ceil(MX[it.w]*.35));}else{p.lo|=1<<it.w;p.am[it.w]=Math.max(p.am[it.w]|0,Math.ceil(MX[it.w]*.6));if(p.bot)p.w=it.w}}
  else if(it.k=='a'){let any=0;for(let w=2;w<WP.length;w++)if(p.lo>>w&1){p.am[w]=Math.min(MX[w],(p.am[w]|0)+Math.ceil(MX[w]*.4));any=1}if(!any&&!p.bot)continue}
  else if(it.k=='h'){if(p.hp>=100)continue;p.hp=Math.min(100,p.hp+40)}else if(it.k=='s'){if(p.ar>=100)continue;p.ar=Math.min(100,p.ar+50)}
  BRREM.push(it.id);BRL.splice(i,1);BRLV++;ev(3)}}
 for(const p of players)if(p.bot&&p.on)brBotTick(p,dt);
 brVehTick(dt);}
function brVehTick(dt){
 for(const v of BRV){if(v.ps)v.ps=v.ps.filter(i=>{const q=players[i];if(q&&q.on&&q.al&&!q.dn&&q.vh===v.id)return true;if(q)q.vh=-1;return false});const d=v.d>=0?players[v.d]:null;if(v.d>=0&&(!d||!d.on||!d.al||d.vh!==v.id)){if(d)d.vh=-1;v.d=-1}if(v.d<0){v.v*=Math.max(0,1-dt*1.5);continue}
  if(Math.abs(v.v)<3)continue;for(const q of players){if(!q.on||!q.al||q.pln||q.i===v.d)continue;if(Math.abs(q.x-v.x)>1.2||Math.abs(q.y-v.y)>1.2||Math.abs((q.z||0)-(v.z||0))>.8)continue;const dd=Math.hypot(q.x-v.x,q.y-v.y);if(dd>.95||(q.rvT||0)>performance.now())continue;
   q.rvT=performance.now()+600;hitP(q,Math.abs(v.v)*7,v.d);const k=(1-dd)*.6+.4,ux=(q.x-v.x)/(dd||1),uy=(q.y-v.y)/(dd||1);for(let s2=1;s2<=4;s2++){const nx=q.x+ux*k*s2*.3,ny=q.y+uy*k*s2*.3;if(can(nx,ny,.25,q.z||0)){q.x=nx;q.y=ny}}ev(4)}
  if(!BR)for(const e of E){if(e.dead||Math.abs(e.x-v.x)>1.2||Math.abs(e.y-v.y)>1.2||Math.abs((e.z||0)-(v.z||0))>.9)continue;const dd=Math.hypot(e.x-v.x,e.y-v.y);if(dd>1||(e.rvT||0)>performance.now())continue;e.rvT=performance.now()+500;HITW=null;hurtE(e,Math.abs(v.v)*13,v.d);const ux=(e.x-v.x)/(dd||1),uy=(e.y-v.y)/(dd||1);if(can(e.x+ux*.5,e.y+uy*.5,.3,e.z||0)){e.x+=ux*.5;e.y+=uy*.5}ev(4)}}}
// Autos auf der Insel ausserhalb von Battle Royale (Sandbox, Deathmatch)
function brVehInit(){BRV=[];BRD.car=null;BRD.want=-2;BRD.pas=null;brEngine(false);for(const p of players)p.vh=-1;const V=(MAPS[BRI].vs||[]).slice();for(const[x,y,a,t]of V){if(BRV.length>=40)break;if(!can(x,y,.55,0))continue;BRV.push({id:BRV.length,t,x,y,z:0,a,v:0,d:-1,hp:100})}}
function brBV(){return BRV.map(v=>[v.id,v.t,+v.x.toFixed(2),+v.y.toFixed(2),+(v.z||0).toFixed(2),+v.a.toFixed(3),+v.v.toFixed(2),v.d,v.hp|0,v.ps||[]])}
const brIsle=()=>typeof BRI!='undefined'&&cur===BRI&&!BR;
// ---------- Bots ----------
function brBest(b){let best=0,bs=-1;for(let w=1;w<WP.length;w++){if(!(b.lo>>w&1))continue;const W=WP[w];if(W.am&&!(b.am[w]>0))continue;const r=BRRAR.findIndex(R=>R.w.includes(w));const s=(r<0?0:r)+(W.d||10)/200;if(s>bs){bs=s;best=w}}return best}
function brSee(a,b){return mlLos(a.x,a.y,(a.z||0)+.7,b.x,b.y,(b.z||0)+.7)}
function brBotTick(b,dt){const B=BRS;if(!b.al){b.f=0;return}
 if(b.pln){const Ld=players[b.lead];if(Ld&&!Ld.bot&&!Ld.pln&&b.dt>B.t)b.dt=B.t;
  if(B.ph=='plane'&&B.t>=b.dt){b.pln=0;b.fall=1;const q=brPP(B.pl,B.t);b.x=q[0];b.y=q[1];b.z=q[2];
   if(Ld&&!Ld.bot){b.lx=Ld.x+(Math.random()-.5)*4;b.ly=Ld.y+(Math.random()-.5)*4}else{let best=null,bd=1e9;for(let k=0;k<16;k++){const it=BRL[Math.random()*BRL.length|0];if(!it||it.cl)continue;const d=Math.hypot(it.x-b.x,it.y-b.y);if(d<bd&&d<40){bd=d;best=it}}if(best)best.cl=1;b.lx=best?best.x:b.x+(Math.random()-.5)*20;b.ly=best?best.y:b.y+(Math.random()-.5)*20}
   const Lb=players[b.lead];if(Lb&&Lb.bot&&Lb.lx!=null){b.lx=Lb.lx+(Math.random()-.5)*3;b.ly=Lb.ly+(Math.random()-.5)*3}}
  else if(B.ph=='plane'){const q=brPP(B.pl,B.t);b.x=q[0];b.y=q[1];b.z=q[2]}return}
 if(b.fall){const dx=(b.lx||b.x)-b.x,dy=(b.ly||b.y)-b.y,d=Math.hypot(dx,dy),g=groundAt(b.x,b.y,b.z),hs=d>.3?Math.min(5,d/(dt*8)+.1):0;if(d>.3){const nx=b.x+dx/d*hs*dt,ny=b.y+dy/d*hs*dt;if(nx>2&&ny>2&&nx<N-2&&ny<N-2){b.x=nx;b.y=ny}}
  b.a=Math.atan2(dy,dx);b.z-=(b.z-g>3?8:2.4)*dt;const g2=groundAt(b.x,b.y,b.z+.3);if(b.z<=g2){b.z=g2;b.fall=0;b.lt=18+Math.random()*12;if(!can(b.x,b.y,.2,b.z)){const s=freeSpot(b.x,b.y,b.z);if(s){b.x=s[0];b.y=s[1];b.z=s[2]}}}return}
 if(b.dn){b.f=0;b.th-=dt;if(b.th<=0){b.th=.5;let m=null,md=1e9;for(const p of players)if(p.on&&p.al&&!p.dn&&p.tm===b.tm&&p!==b){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<md){md=d;m=p}}b.goal=m&&md>1?[m.x,m.y,m.z||0]:null}
  if(b.goal){const dx=b.goal[0]-b.x,dy=b.goal[1]-b.y,d=Math.hypot(dx,dy)||1;move(b,dx/d,dy/d,1*dt);b.ph+=dt*3;b.mv=1}return}
 if(b.lt>0)b.lt-=dt;b.th-=dt;if(b.th<=0){b.th=.22+Math.random()*.15;brThink(b)}
 // bewegen
 let sp=3.5;if(b.goal){const dx=b.goal[0]-b.x,dy=b.goal[1]-b.y,d=Math.hypot(dx,dy);if(d>.35){if(b.det>0){b.det-=dt;move(b,Math.cos(b.da),Math.sin(b.da),sp*dt)}else{const ox=b.x,oy=b.y;let ux=dx/d,uy=dy/d;
   if(!b.vis||d>6){if(b.nav)b.nav.t-=dt;if(!b.nav||b.nav.gx!==(b.goal[0]|0)||b.nav.gy!==(b.goal[1]|0)||b.nav.t<=0)b.nav=brNavBuild(b,b.goal[0],b.goal[1],b.goal[2]);const st=brNavStep(b);if(st){ux=st[0];uy=st[1]}}
   move(b,ux,uy,sp*(b.run?1.25:1)*dt);
   if(Math.hypot(b.x-ox,b.y-oy)<sp*dt*.2){b.stk=(b.stk||0)+dt;if(b.stk>.5){b.stk=0;b.det=.5+Math.random()*.6;b.da=Math.atan2(uy,ux)+(Math.random()<.5?1:-1)*(1.2+Math.random());b.gs=(b.gs||0)+1;if(b.gs>3){b.goal=null;b.gs=0;b.nav=null}}}else{b.stk=0;b.gs=0}}
   b.ph+=sp*dt*4;b.mv=1}else{b.mv=0;b.goal=null}}
 // zielen und schiessen
 const t=b.tgt!=null?players[b.tgt]:null;
 if(t&&t.al&&!t.pln){const dx=t.x-b.x,dy=t.y-b.y,d=Math.hypot(dx,dy),want=Math.atan2(dy,dx)+(b.ae||0);let da=((want-b.a+Math.PI*3)%(Math.PI*2))-Math.PI;const tr=(2+b.sk*4)*dt;b.a+=Math.max(-tr,Math.min(tr,da));
  b.pt=Math.max(-60,Math.min(60,Math.atan2(((t.z||0)-(b.z||0)),d)*180/Math.PI*1.6));const W=WP[b.w]||WP[0],rg=b.w==0?1.1:W.rg||(W.sn?30:18);
  if(b.rd>0)b.rd-=dt;b.f=b.rd<=0&&Math.abs(da)<.18&&d<rg&&b.vis?1:0;if(b.burst>0){b.burst-=dt}else if(Math.random()<dt*1.1){b.burst=.4+Math.random()*.6;b.f=0}}
 else{b.f=0;if(b.goal){const w=Math.atan2(b.goal[1]-b.y,b.goal[0]-b.x);let da=((w-b.a+Math.PI*3)%(Math.PI*2))-Math.PI;b.a+=Math.max(-4*dt,Math.min(4*dt,da))}}}
// Wegsuche fuer Bots: Abstandsfeld vom Ziel in einem Kasten um Bot und Ziel (wie bei den Gegnern, aber lokal)
function brNavBuild(b,gx,gy,gz){const{nl,NN,H,CC}=ML;let tx=gx,ty=gy;const d=Math.hypot(tx-b.x,ty-b.y);if(d>42){tx=b.x+(tx-b.x)/d*42;ty=b.y+(ty-b.y)/d*42}
 const x0=Math.max(1,Math.min(b.x,tx)-10|0),y0=Math.max(1,Math.min(b.y,ty)-10|0),x1=Math.min(N-2,Math.max(b.x,tx)+10|0),y1=Math.min(N-2,Math.max(b.y,ty)+10|0),w=x1-x0+1,h=y1-y0+1,A=w*h,D=new Int16Array(nl*A).fill(-1),q=[];
 const tcx=tx|0,tcy=ty|0;let bl=-1,bd=9;for(let l=0;l<nl;l++){const h2=H[l*NN+tcy*N+tcx];if(h2>=0&&Math.abs(h2-(gz||0))<bd){bd=Math.abs(h2-(gz||0));bl=l}}
 if(bl<0)for(let l=0;l<nl;l++){const h2=H[l*NN+tcy*N+tcx];if(h2>=0){bl=l;break}}if(bl<0)return null;
 const L=(l,x,y)=>l*A+(y-y0)*w+(x-x0);const k0=L(bl,tcx,tcy);D[k0]=0;q.push(k0);
 for(let hq=0;hq<q.length;hq++){const k=q[hq],l=k/A|0,r=k%A,cx=x0+r%w,cy=y0+(r/w|0),gk=l*NN+cy*N+cx,hz=H[gk]<0?l:H[gk];
  for(const dd of D4){const nx=cx+dd[0],ny=cy+dd[1];if(nx<x0||ny<y0||nx>x1||ny>y1)continue;for(let l2=Math.max(0,l-1);l2<=Math.min(nl-1,l+1);l2++){const k2=L(l2,nx,ny);if(D[k2]>=0)continue;const g2=l2*NN+ny*N+nx,h2=H[g2];if(h2<0)continue;
   if(h2-hz>MLSTEP+.2||hz-h2>1.05)continue;const top=Math.max(h2,hz)+MLPH;if(CC[g2]<top||CC[gk]<top)continue;D[k2]=D[k]+1;q.push(k2)}}}
 return{x0,y0,x1,y1,w,A,D,gx:gx|0,gy:gy|0,t:3.5}}
function brNavStep(b){const n=b.nav,{nl,NN,H,CC}=ML;if(!n)return null;const cx=b.x|0,cy=b.y|0;if(cx<n.x0||cy<n.y0||cx>n.x1||cy>n.y1)return null;const z=b.z||0;
 let l0=Math.max(0,Math.min(nl-1,Math.floor(z+.05))),k0=l0*n.A+(cy-n.y0)*n.w+(cx-n.x0);if(n.D[k0]<0)for(const dl of[-1,1]){const l=l0+dl;if(l<0||l>=nl)continue;const k=l*n.A+(cy-n.y0)*n.w+(cx-n.x0);if(n.D[k]>=0){l0=l;k0=k;break}}
 if(n.D[k0]<0)return null;let bd=n.D[k0],bx=0,by=0,f=0;const zr=z;
 for(const dd of D4){const nx=cx+dd[0],ny=cy+dd[1];if(nx<n.x0||ny<n.y0||nx>n.x1||ny>n.y1)continue;for(let l2=Math.max(0,l0-1);l2<=Math.min(nl-1,l0+1);l2++){const v=n.D[l2*n.A+(ny-n.y0)*n.w+(nx-n.x0)];if(v<0||v>=bd)continue;const g2=l2*NN+ny*N+nx;if(H[g2]-zr>MLSTEP+.22||zr-H[g2]>1.07)continue;bd=v;bx=nx+.5-b.x;by=ny+.5-b.y;f=1}}
 if(!f)return null;const Ln=Math.hypot(bx,by)||1;return[bx/Ln,by/Ln]}
function brThink(b){const B=BRS,Z=B.z;b.w=brBest(b);b.run=0;
 // Gegner suchen
 const calm=(b.lt||0)>0,armed=b.w>0,rng=armed?(calm&&b.hp>=100?5:18):(b.hp<100?2.2:1.1);let tg=null,td=1e9;b.rv=-1;for(const p of players){if(!p.on||!p.al||p===b||p.pln||p.fall||brMate(p,b))continue;const d=Math.hypot(p.x-b.x,p.y-b.y);if(d>rng||d>=td)continue;if(Math.abs((p.z||0)-(b.z||0))>3)continue;if(!brSee(b,p))continue;tg=p;td=d}
 b.vis=!!tg;if(tg){if(b.tgt!==tg.i)b.rd=.7+Math.random()*.9*(1.3-b.sk);b.tgt=tg.i;b.ae=(Math.random()-.5)*((1-b.sk)*.55+.07);const W=WP[b.w]||WP[0],keep=b.w==0?.7:W.sn?14:(W.rg&&W.rg<8)?3:8,ux=(b.x-tg.x)/td,uy=(b.y-tg.y)/td,side=(b.side=b.side||1)*(Math.random()<.15?-1:1);b.side=side;
  b.goal=[tg.x+ux*keep-uy*side*2.2,tg.y+uy*keep+ux*side*2.2];if(!b.w&&td>1.2){b.goal=[tg.x,tg.y]}return}
 if(b.tgt!=null&&!(players[b.tgt]&&players[b.tgt].al))b.tgt=null;
 if(B.ts>1){let dn=null,dd=16;for(const p of players)if(p.on&&p.al&&p.dn&&p.tm===b.tm&&p!==b){const d=Math.hypot(p.x-b.x,p.y-b.y);if(d<dd){dd=d;dn=p}}
  if(dn){b.goal=[dn.x,dn.y,dn.z||0];b.run=1;if(dd<1.3)b.rv=dn.i;return}
  const L=players[b.lead];if(L&&L.al&&!L.dn&&L!==b&&Math.hypot(L.x-b.x,L.y-b.y)>9&&Math.random()<.6){b.goal=[L.x+(Math.random()-.5)*3,L.y+(Math.random()-.5)*3,L.z||0];return}}
 if(b.tgt!=null&&Math.random()<.3)b.tgt=null;
 // Zone
 const dz=Math.hypot(b.x-Z.ncx,b.y-Z.ncy),dc=Math.hypot(b.x-Z.cx,b.y-Z.cy);
 if(B.ph=='play'&&(dc>Z.r*.92||(dz>Z.nr*.85&&(Z.st=='shrink'||Z.tm<12)))){const tx=Z.ncx+(b.x-Z.ncx)/(dz||1)*Z.nr*.5,ty=Z.ncy+(b.y-Z.ncy)/(dz||1)*Z.nr*.5;b.goal=[tx,ty];b.run=1;return}
 // Loot
 const need=(b.lo&~1)==0||b.hp<70||b.ar<50||Math.random()<.5;if(need){let best=null,bd=1e9;for(const it of BRL){const d=Math.abs(it.x-b.x)+Math.abs(it.y-b.y);if(d>bd||d>26)continue;if(Math.abs((it.z||0)-(b.z||0))>1.2)continue;if(it.k=='w'&&(b.lo>>it.w&1))continue;if(it.k=='h'&&b.hp>=100)continue;if(it.k=='s'&&b.ar>=100)continue;bd=d;best=it}
  if(best){b.goal=[best.x,best.y,best.z||0];return}}
 if(!b.goal||Math.random()<.08){const a=Math.random()*6.283,r=Math.random()*Math.max(4,Z.r*.5);b.goal=[Math.max(3,Math.min(N-3,Z.cx+Math.cos(a)*r)),Math.max(3,Math.min(N-3,Z.cy+Math.sin(a)*r))]}}

// ---------- Client-Seite (Host und Mitspieler) ----------
let BRC={rt:0,lv:-1,L:[],img:null,lo:0,spec:-1};
function brRecv(){if(!S||!S.br){if(BR&&mode==2)BR=0;if(brIsle())return;if(BRD.eng)brEngine(false);BRD.car=null;const ub=document.getElementById('tb-use');if(ub)ub.classList.remove('show');return}BR=1}
function brMsg(m){if(!m.br)return;if(m.bl)BRC.L=m.bl;else if(m.blr){const R=new Set(m.blr);BRC.L=BRC.L.filter(it=>!R.has(it.id))}BRC.rt=performance.now()}
function brTime(){const B=S&&S.br;if(!B)return 0;return mode==1?B.t:B.t+(performance.now()-BRC.rt)/1000}
function brLocal(P){const B=S&&S.br;if(!B)return false;
 if(me.brr!==B.rid){me.brr=B.rid;me.pln=B.ph=='plane'?1:0;BRC.lo=0;BRC.spec=-1;BRD.car=null;BRD.want=-2;brEngine(false)}
 if(mode==2){me.lo=P.lo;if(P.lo!==BRC.lo){const nw=P.lo&~BRC.lo;BRC.lo=P.lo;if(nw>1){for(let w=WP.length-1;w>0;w--)if(nw>>w&1){me.w=w;break}}}if(!(me.lo>>me.w&1))me.w=0}
 else if(!(me.lo>>me.w&1))me.w=0;
 if(me.pln){if(B.ph!='plane'){me.pln=0}else{const t=brTime(),q=brPP(B.pl,t);me.x=q[0];me.y=q[1];me.z=q[2];me.vz=0;
   if(ky[KB.jump]||GP.jump||TC.jump||t>B.pl.dur-.3){me.pln=0;me.vz=-1;me.z=q[2]-.4;tone(500,160,.35,'sawtooth',.08);nz(.6,'bandpass',500,200,.12)}return true}}
 if(P.dn){me.f=0;me.ads=0}
 if(P.al&&brDrive(P))return true;else if(!P.al&&BRD.car){BRD.car=null;brEngine(false)}
 if(!P.al&&B.ph!='plane'){   // zuschauen
  let t=players.length&&mode==1?null:null;const L=S.p.filter(p=>p.on&&p.al&&!p.pln);if(!L.length)return true;
  if(!L.some(p=>p.i===BRC.spec)){const m=L.find(p=>p.tm===P.tm&&B.ts>1),k=L.find(p=>p.i===P.lk);BRC.spec=(m||k||L[0]).i}
  if((ky[KB.jump]||GP.jump)&&!BRC.sw){BRC.sw=1;const i=L.findIndex(p=>p.i===BRC.spec);BRC.spec=L[(i+1)%L.length].i}else if(!(ky[KB.jump]||GP.jump))BRC.sw=0;
  const s=L.find(p=>p.i===BRC.spec);if(s){me.x+=(s.x-me.x)*Math.min(1,dt*10);me.y+=(s.y-me.y)*Math.min(1,dt*10);me.z=s.z||0;let da=((s.a-me.a+Math.PI*3)%(Math.PI*2))-Math.PI;me.a+=da*Math.min(1,dt*8)}
  return true}
 return false}
function brGlide(vz){if(!BR||!S||!S.br)return vz;const g=groundAt(me.x,me.y,me.z||0),h=(me.z||0)-g;return h>3?Math.max(vz,-9):h>.15?Math.max(vz,-2.3):vz}
const brAir=()=>BR&&S&&S.br&&(me.z||0)>groundAt(me.x,me.y,me.z||0)+.4;
let BRREM=[];
function brState(){if(brIsle()&&BRV.length){S.bv=brBV();return}if(!BR||!BRS)return;S.br=BRS;S.bv=brBV();BRC.L=BRL;if(snapT-dt>0)return;   // nur in Bildern, die auch verschickt werden
 if(BRC.srid!==BRS.rid||BRLT>6){S.bl=BRL;BRC.srid=BRS.rid;BRLT=0;BRREM.length=0}else if(BRREM.length)S.blr=BRREM.splice(0)}

// ---------- Darstellung ----------
(function(){const mk=(f,w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
 const reg=(t,c,s,z)=>{const w=c.width,h=c.height,sh={};for(let l=2;l<=8;l++){const q=mk(g=>{g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(0,0,0,'+(1-l/8)*.6+')';g.fillRect(0,0,w,h)},w,h);sh[l]=q}
  IMG[t]={sh,fl:c,rd:c,w,h};ST[t]={s,w:w/h,z:z||0,f:()=>[],img:1}};
 BRRAR.forEach((R,k)=>reg('L'+k,mk((g,w,h)=>{const gr=g.createRadialGradient(w/2,h*.6,2,w/2,h*.6,w*.55);gr.addColorStop(0,R.c+'cc');gr.addColorStop(1,R.c+'00');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='#2b2b30';g.fillRect(8,h-20,w-16,14);g.fillStyle=R.c;g.fillRect(8,h-20,w-16,3);g.fillRect(8,h-9,w-16,3);g.fillStyle='#55555c';g.fillRect(14,h-28,w-28,8);g.fillStyle='#1a1a1e';g.fillRect(w-20,h-27,6,4);g.fillStyle=R.c;g.fillRect(w/2-2,4,4,h-34)},48,48),.42,0));
 reg('La',mk((g,w,h)=>{g.fillStyle='#2f5a24';g.fillRect(6,h-22,w-12,20);g.fillStyle='#4f8f3a';g.fillRect(6,h-22,w-12,5);g.fillStyle='#d9b13a';for(let k=0;k<4;k++)g.fillRect(10+k*7,h-30,4,9)},40,40),.32,0);
 reg('Lh',mk((g,w,h)=>{g.fillStyle='#f2f2f2';g.fillRect(6,h-24,w-12,22);g.fillStyle='#e02626';g.fillRect(w/2-3,h-21,6,16);g.fillRect(w/2-8,h-16,16,6)},40,40),.32,0);
 reg('Ls',mk((g,w,h)=>{g.fillStyle='#2b6cff';g.beginPath();g.ellipse(w/2,h-16,10,13,0,0,7);g.fill();g.fillStyle='#9fd0ff';g.beginPath();g.ellipse(w/2-3,h-20,4,6,0,0,7);g.fill()},40,40),.34,0)})();
const brLootType=it=>it.k=='w'?'L'+it.r:it.k=='a'?'La':it.k=='h'?'Lh':'Ls';
const brLootName=it=>{const EN=brEN();if(it.k=='w'){const R=BRRAR[it.r];return[(WP[it.w]||{}).nm||'?',EN?R.en:R.n,R.c]}return it.k=='a'?[EN?'AMMO':'MUNITION','',' #8fd16f']:it.k=='h'?[EN?'MEDKIT':'VERBANDSKASTEN','','#ff6b6b']:[EN?'SHIELD':'SCHILD','','#6fb0ff']};
function brSprites(sp,now){const B=S&&S.br;if(!B)return;const L=mode==1?BRL:BRC.L;
 for(const it of L){if(Math.abs(it.x-me.x)>26||Math.abs(it.y-me.y)>26)continue;sp.push({x:it.x,y:it.y,z:(it.z||0)+.04+Math.sin(now*2+it.id)*.04,t:brLootType(it),at:0,ph:0,mv:0,dd:0,f:0});if(it.k=='w'&&it.r>=2&&Math.random()<.25)WPT.push({x:it.x+(Math.random()-.5)*.2,y:it.y+(Math.random()-.5)*.2,z:(it.z||0)+.1,vx:0,vy:0,vz:.9,g:-.4,l:.8,m:.8,c:BRRAR[it.r].c,s:.035})}
 if(B.ph=='plane'&&!me.pln&&typeof planeParts=='function'){const t=brTime();if(t<B.pl.dur+4){const q=brPP(B.pl,t),yaw=Math.atan2(B.pl.y1-B.pl.y0,B.pl.x1-B.pl.x0),ex=q[0]+Math.cos(yaw)*Math.max(0,t-B.pl.dur)*12,ey=q[1]+Math.sin(yaw)*Math.max(0,t-B.pl.dur)*12;
  for(const d of planeParts('jumbo',ex,ey,yaw,q[2]+.4)){if(d.x<1||d.y<1||d.x>N-1||d.y>N-1)continue;const ca=Math.cos(d.r),sa=Math.sin(d.r),o={d,x:d.x,y:d.y,r:d.r,ca,sa,F:[],k:'m',z0:d.z};
   o.M=buildModel(d.t,(u,v)=>[d.x+u*ca-v*sa,d.y+u*sa+v*ca],d);sp.push({x:d.x,y:d.y,z:d.z,t:d.t,o})}}}
 brVehSprites(sp)}
// Sturmwand: pro Bildspalte Schnitt des Sehstrahls mit dem Zonenkreis
function brZone(){const B=S&&S.br;if(!B||B.ph!='play')return;const Z=B.z,C=CAM;if(!C)return;const out=Math.hypot(me.x-Z.cx,me.y-Z.cy)>Z.r,now=performance.now()/1000;
 const step=GQ==0?4:2;x.save();
 for(let i=0;i<VW;i+=step){const cm=2*(i+step/2)/VW-1,rx=C.dx+C.plx*cm,ry=C.dy+C.ply*cm,ox=C.px-Z.cx,oy=C.py-Z.cy,a=rx*rx+ry*ry,b=2*(ox*rx+oy*ry),c=ox*ox+oy*oy-Z.r*Z.r,D=b*b-4*a*c;if(D<0)continue;
  const sq=Math.sqrt(D),t1=(-b-sq)/(2*a),t2=(-b+sq)/(2*a);let t=out?(t1>0?t1:-1):t2;if(t<=0)continue;if(t>70)continue;
  let top=0;if(ML&&MLDP){const col=Math.min(VW-1,i);for(let y=0;y<VH;y+=3){if(MLDP[y*VW+col]<t){top=y;break}if(y+3>=VH)top=VH}}else top=VH;
  if(top<=0)continue;const al=Math.max(.12,.42-t*.004)*(1+.12*Math.sin(now*3+i*.05));x.fillStyle='rgba(140,60,255,'+al.toFixed(3)+')';x.fillRect(i,0,step,top)}
 if(out){x.fillStyle='rgba(110,40,200,'+(.22+.06*Math.sin(now*4)).toFixed(3)+')';x.fillRect(0,0,VW,VH)}x.restore()}
function brMapImg(){if(BRC.img&&BRC.img.n===N)return BRC.img;const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),d=g.createImageData(N,N);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const k=j*N+i,o=k*4;let r=58,gg=92,b=48;const w=ML.W[0][k]&&ML.PB[0][k]>=1,roof=ML.SL[1][k]||ML.SL[2][k];if(w){r=150;gg=150;b=158}else if(roof){r=96;gg=96;b=104}else{const f=ML.FT[0][k];if(f!==ML.TOPDEF){r=88;gg=88;b=92}}
  d.data[o]=r;d.data[o+1]=gg;d.data[o+2]=b;d.data[o+3]=255}g.putImageData(d,0,0);c.n=N;BRC.img=c;return c}
function brMini(sm,mx,my,ma){const B=S&&S.br;if(!B||!ML)return false;const img=brMapImg(),Z=B.z;
 if(sm==2||(B.ph=='plane'&&me.pln)){const sz=Math.min(VH-90,230),ox=VW-sz-8,oy=62,k=sz/N;x.save();x.globalAlpha=.9;x.drawImage(img,ox,oy,sz,sz);x.globalAlpha=1;x.strokeStyle='#fff6';x.strokeRect(ox+.5,oy+.5,sz-1,sz-1);
  if(B.ph=='plane'){x.strokeStyle='#fff';x.setLineDash([4,3]);x.beginPath();x.moveTo(ox+B.pl.x0*k,oy+B.pl.y0*k);x.lineTo(ox+B.pl.x1*k,oy+B.pl.y1*k);x.stroke();x.setLineDash([]);const q=brPP(B.pl,brTime());x.fillStyle='#ffd23f';x.beginPath();x.arc(ox+q[0]*k,oy+q[1]*k,4,0,7);x.fill()}
  else{x.strokeStyle='#b07cff';x.lineWidth=2;x.beginPath();x.arc(ox+Z.cx*k,oy+Z.cy*k,Z.r*k,0,7);x.stroke();x.strokeStyle='#fff';x.lineWidth=1;x.beginPath();x.arc(ox+Z.ncx*k,oy+Z.ncy*k,Z.nr*k,0,7);x.stroke()}
  for(const r of MAPS[BRI].rects||[]){x.fillStyle='#fffc';x.font='7px monospace';x.textAlign='center';x.fillText(String(r[3]).slice(0,12),ox+(r[0]+r[2]/2)*k,oy+(r[1]+r[2]/2)*k)}
  mArrow(ox+mx*k,oy+my*k,ma,3.6,'#fff','#000');x.restore();x.textAlign='left';return true}
 const RS=RADS,rx0=VW-RS-6,ry0=62,cx=rx0+RS/2,cy=ry0+RS/2,sc=4,rot=-ma-Math.PI/2;x.save();x.beginPath();x.rect(rx0,ry0,RS,RS);x.clip();x.fillStyle='#000';x.fillRect(rx0,ry0,RS,RS);
 x.translate(cx,cy);x.rotate(rot);x.globalAlpha=.85;x.imageSmoothingEnabled=false;x.drawImage(img,-mx*sc,-my*sc,N*sc,N*sc);x.globalAlpha=1;
 x.strokeStyle='#b07cff';x.lineWidth=2.5;x.beginPath();x.arc((Z.cx-mx)*sc,(Z.cy-my)*sc,Z.r*sc,0,7);x.stroke();x.strokeStyle='#ffffffaa';x.lineWidth=1;x.beginPath();x.arc((Z.ncx-mx)*sc,(Z.ncy-my)*sc,Z.nr*sc,0,7);x.stroke();
 if(B.ts>1){const P=S.p[id];for(const q of S.p){if(!q||!q.on||!q.al||q.i===id||!P||q.tm!==P.tm)continue;let X=(q.x-mx)*sc,Y=(q.y-my)*sc;const L=Math.hypot(X,Y),lim=RS/2/1.05;if(L>lim){X*=lim/L;Y*=lim/L}x.fillStyle=q.dn?'#ff9a3a':'#7dff8a';x.beginPath();x.arc(X,Y,3,0,7);x.fill()}}
 x.restore();mArrow(cx,cy,-Math.PI/2,3.4,'#fff','#000');x.strokeStyle='rgba(255,255,255,.35)';x.strokeRect(rx0+.5,ry0+.5,RS-1,RS-1);
 // Richtung zur sicheren Zone, wenn man draussen ist
 const d=Math.hypot(mx-Z.ncx,my-Z.ncy);if(d>Z.nr){const a=Math.atan2(Z.ncy-my,Z.ncx-mx)+rot;mArrow(cx+Math.cos(a)*(RS/2-8),cy+Math.sin(a)*(RS/2-8),a,3,'#b07cff','#000')}return true}
function brHud(P,now){const B=S&&S.br;if(!B)return;const EN=brEN(),Z=B.z,mm=s=>{s=Math.max(0,Math.ceil(s));return(s/60|0)+':'+String(s%60).padStart(2,'0')};
 x.save();x.textAlign='center';x.font='bold 13px monospace';
 const pill=(tx,y,c)=>{const w=x.measureText(tx).width+18;x.fillStyle='#000a';x.fillRect(VW/2-w/2,y-12,w,17);x.fillStyle=c||'#fff';x.fillText(tx,VW/2,y)};
 pill((EN?'ALIVE ':'ÜBRIG ')+B.al+(B.ts>1?'  ('+(B.tl|0)+' Teams)':'')+'   KILLS '+(P.kc|0),18);
 // Team-Anzeige links unten ueber der Lebensleiste
 if(B.ts>1){const M=S.p.filter(q=>q&&q.on&&q.tm===P.tm&&q.i!==id);let ty=VH-130;x.textAlign='left';x.font='bold 9px monospace';for(const q of M){x.fillStyle='#000a';x.fillRect(8,ty-9,120,14);x.fillStyle=q.al?(q.dn?'#ff9a3a':'#7dff8a'):'#777';x.fillText((q.nm||'?').slice(0,10),12,ty+1);
  if(q.al){x.fillStyle='#333';x.fillRect(78,ty-5,46,5);x.fillStyle=q.dn?'#ff6a3a':'#5fe36d';x.fillRect(78,ty-5,46*Math.max(0,Math.min(1,(q.hp||0)/100)),5)}else{x.fillStyle='#aaa';x.fillText('✖',112,ty+1)}ty-=16}x.textAlign='center';
  // eigene Lage
  if(P.dn&&P.al){x.font='bold 15px monospace';x.fillStyle='#ff9a3a';x.fillText(EN?'YOU ARE DOWN - a teammate can revive you':'DU BIST NIEDERGESCHLAGEN - ein Teammate kann dich aufheben',VW/2,VH*.36);x.fillStyle='#0008';x.fillRect(VW/2-80,VH*.36+8,160,7);x.fillStyle='#ff6a3a';x.fillRect(VW/2-80,VH*.36+8,160*Math.max(0,P.hp/80),7);
   if(P.rvp>0){x.fillStyle='#7dff8a';x.fillRect(VW/2-80,VH*.36+18,160*Math.min(1,P.rvp/3),5)}x.fillStyle='rgba(120,0,0,.25)';x.fillRect(0,0,VW,VH)}
  // Teammate wiederbeleben
  else if(P.al){for(const q of M){if(!q.al||!q.dn)continue;const d=Math.hypot(q.x-me.x,q.y-me.y);if(d<1.5){x.font='bold 11px monospace';x.fillStyle='#000b';x.fillRect(VW/2-110,VH*.58-12,220,30);x.fillStyle='#7dff8a';x.fillText((TC.on?(EN?'Hold E button: revive ':'E-Knopf halten: aufheben '):(EN?'Hold E: revive ':'E halten: aufheben '))+(q.nm||''),VW/2,VH*.58+1);x.fillStyle='#333';x.fillRect(VW/2-90,VH*.58+7,180,5);x.fillStyle='#7dff8a';x.fillRect(VW/2-90,VH*.58+7,180*Math.min(1,(q.rvp||0)/3),5);break}}}}
 if(B.ph=='play'&&Z.st!='done'){x.font='bold 10px monospace';pill(Z.st=='wait'?(EN?'Storm closes in ':'Sturm zieht zu in ')+mm(Z.tm):(EN?'STORM CLOSING ':'STURM ZIEHT ZU ')+mm(Z.tm),36,Z.st=='wait'?'#d6c2ff':'#ff8bff')}
 // Kill-Liste
 x.textAlign='left';x.font='9px monospace';let fy=84;for(const f of B.feed){const tx=f.s?f.v+(EN?' lost in the storm':' im Sturm verloren'):f.k+' ✖ '+f.v;x.fillStyle='#0008';x.fillRect(6,fy-9,x.measureText(tx).width+8,12);x.fillStyle=f.s?'#d6a7ff':'#fff';x.fillText(tx,10,fy);fy+=13}
 x.textAlign='center';brVehHud(P);x.textAlign='center';
 if(me.pln&&B.ph=='plane'){x.font='bold 18px monospace';const t=Math.max(0,B.pl.dur-brTime());x.fillStyle='#000a';x.fillRect(VW/2-170,VH*.62-20,340,48);x.fillStyle='#ffd23f';x.fillText(EN?'PRESS SPACE TO JUMP':'LEERTASTE: ABSPRINGEN',VW/2,VH*.62);x.font='11px monospace';x.fillStyle='#fff';x.fillText((EN?'Auto jump in ':'Automatischer Absprung in ')+Math.ceil(t)+' s',VW/2,VH*.62+18)}
 else if(brAir()){x.font='bold 11px monospace';x.fillStyle='#fff';x.fillText(EN?'Steer with WASD':'Mit WASD lenken',VW/2,VH*.75)}
 // Loot-Hinweis
 if(P.al&&!me.pln){const L=mode==1?BRL:BRC.L;let best=null,bd=2.6;for(const it of L){const d=Math.hypot(it.x-me.x,it.y-me.y);if(d<bd&&Math.abs((it.z||0)-(me.z||0))<1){bd=d;best=it}}
  if(best){const[n,r,c]=brLootName(best);x.font='bold 11px monospace';const tx=n+(r?'  '+r:'');const w=x.measureText(tx).width+20;x.fillStyle='#000b';x.fillRect(VW/2-w/2,VH*.7-12,w,18);x.fillStyle=c;x.fillText(tx,VW/2,VH*.7+1);x.font='8px monospace';x.fillStyle='#ccc';x.fillText(EN?'walk over it':'drüberlaufen zum Aufheben',VW/2,VH*.7+14)}}
 // Tod / Sieg
 if(B.ph=='end'){const win=B.ts>1?P.tm===B.wt:B.win===id,w=S.p.find(p=>p&&p.i===B.win);x.fillStyle=win?'rgba(255,200,40,.25)':'rgba(0,0,0,.45)';x.fillRect(0,0,VW,VH);x.font='bold 30px monospace';x.fillStyle=win?'#ffd23f':'#fff';
  x.fillText(win?(EN?'#1 PIGEON ROYALE!':'#1 TAUBEN-KÖNIG!'):(w?(B.ts>1?(EN?'Team of ':'Team von ')+(w.nm||'?'):(w.nm||'?'))+(EN?' wins':' gewinnt'):(EN?'Nobody survived':'Keiner hat überlebt')),VW/2,VH*.42);x.font='12px monospace';x.fillStyle='#fff';x.fillText((EN?'Next round in ':'Nächste Runde in ')+Math.max(0,Math.ceil(12-B.et))+' s',VW/2,VH*.42+24)}
 else if(!P.al&&B.ph=='play'){x.font='bold 22px monospace';x.fillStyle='#ff5a5a';x.fillText((EN?'You placed #':'Du bist Platz #')+(P.pc||B.al+1),VW/2,VH*.3);x.font='11px monospace';x.fillStyle='#fff';const s=S.p.find(p=>p.i===BRC.spec);if(s)x.fillText((EN?'Spectating ':'Du schaust zu: ')+(s.nm||'?')+(EN?'  (space = next)':'  (Leertaste = nächster)'),VW/2,VH*.3+20)}
 x.restore()}


// ---------- Fahrzeuge ----------
// Host verwaltet BRV, der Fahrer fährt selbst (wie beim Laufen) und schickt die Lage mit. E = ein-/aussteigen.
const BRCAR={41:{vm:13,ac:9,r:.55},42:{vm:14,ac:10,r:.55},43:{vm:15,ac:11,r:.55},44:{vm:13,ac:9,r:.55},45:{vm:11,ac:7,r:.62}};
const BRD={want:-2,vlk:0,lastA:null,eng:null,ek:0,cr:0,tp:(()=>{try{return localStorage.hfCarCam!=='0'}catch(e){return true}})()};
let CAMO=null;   // Kamera-Position, wenn sie nicht im Kopf des Spielers sitzt (Auto von hinten)
function brVehList(){if(mode==1)return BRV;return(S&&S.bv||[]).map(a=>({id:a[0],t:a[1],x:a[2],y:a[3],z:a[4],a:a[5],v:a[6],d:a[7],hp:a[8],ps:a[9]||[]}))}
function brMyVeh(){const L=brVehList();return L.find(v=>v.d===id)||null}
function brNetOut(){const v=BRD.car;return{rv:BRD.rv,ve:BRD.want,vh:v?[v.id,+v.x.toFixed(2),+v.y.toFixed(2),+(v.z||0).toFixed(2),+v.a.toFixed(3),+v.v.toFixed(2)]:0}}
function brNetIn(p,m){if(!(BR||brIsle())||!m)return;p.rv=m.rv==null?-1:m.rv;const want=m.ve;if(want!=null&&want!==-2)brEnter(p,want);
 if(m.vh&&p.vh===m.vh[0]){const v=BRV[m.vh[0]];if(v&&v.d===p.i){v.x=m.vh[1];v.y=m.vh[2];v.z=m.vh[3];v.a=m.vh[4];v.v=m.vh[5]}}}
function brEnter(p,want){if(want===-1){const v=BRV[p.vh];if(v){if(v.d===p.i)v.d=-1;if(v.ps)v.ps=v.ps.filter(i=>i!==p.i)}p.vh=-1;return}const v=BRV[want];if(!v||!p.al||p.dn)return;if(Math.hypot(v.x-p.x,v.y-p.y)>2.6)return;if(p.vh>=0&&BRV[p.vh])brEnter(p,-1);
 if(v.d<0){v.d=p.i;p.vh=v.id}else if(v.d!==p.i){v.ps=v.ps||[];if(v.ps.length<3&&!v.ps.includes(p.i)){v.ps.push(p.i);p.vh=v.id}}}
function brEngine(on,spd){try{if(!AC)return;if(on&&!BRD.eng){const o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='square';f.type='lowpass';f.frequency.value=420;g.gain.value=0;o.connect(f);o2.connect(f);f.connect(g);g.connect(mst);o.start();o2.start();BRD.eng={o,o2,g,f}}
 if(BRD.eng){const e=BRD.eng,t=AC.currentTime;if(!on){e.g.gain.setTargetAtTime(0,t,.08);const E=e;BRD.eng=null;setTimeout(()=>{try{E.o.stop();E.o2.stop()}catch(_){}},400);return}
  const vm=(arguments[2]&&arguments[2].vm)||13,s=Math.abs(spd),gw=vm*1.25/5,g=Math.min(4,Math.floor(s/gw)),rpm=Math.min(1.15,(s-g*gw)/gw),f=52+g*7+rpm*(95-g*8);e.o.frequency.setTargetAtTime(f,t,rpm<.08&&g>0?.012:.05);e.o2.frequency.setTargetAtTime(f*.5,t,.05);e.f.frequency.setTargetAtTime(380+rpm*500,t,.06);e.g.gain.setTargetAtTime(muted?0:.05+Math.min(.05,Math.abs(spd)*.004),t,.05)}}catch(e){}}
// lokales Fahren; gibt true zurueck, wenn man im Auto sitzt (dann kein normales Laufen)
function brDrive(P){CAMO=null;if(BRD.car)me.f=0;const L=brVehList(),mine=L.find(v=>v.d===id);const eK=ky.KeyE||ky.KeyF||GP.use||TC.use||TC.useP;TC.useP=0;const press=eK&&!BRD.ek;BRD.ek=!!eK;
 // Wiederbeleben: E gedrueckt halten neben einem niedergeschlagenen Teammate
 BRD.rv=-1;if(eK&&!mine&&!BRD.pas&&P.al&&!P.dn&&S.br&&S.br.ts>1){let t=null,td=1.5;for(const q of S.p){if(!q||!q.on||!q.al||!q.dn||q.i===id||q.tm!==P.tm)continue;const d=Math.hypot(q.x-me.x,q.y-me.y);if(d<td){td=d;t=q}}if(t){BRD.rv=t.i;if(mode==1)players[id].rv=t.i;return false}}
 if(mode==1&&!eK)players[id].rv=-1;
 // Beifahrer: sitzt mit, kann schiessen, nicht fahren
 const seat=L.find(v=>v.ps&&v.ps.includes(id));if(seat){if(BRD.want===seat.id)BRD.want=-2;if(press){BRD.want=-1;if(mode==1)brEnter(players[id],-1);return true}const k=seat.ps.indexOf(id),ox=[-.3,-.6,-.6][k]||-.5,oy=[.35,-.35,.35][k]||0,c=Math.cos(seat.a),sn=Math.sin(seat.a);
  me.x=seat.x+c*ox-sn*oy;me.y=seat.y+sn*ox+c*oy;me.z=seat.z||0;me.vz=0;BRD.pas=seat.id;return true}
 if(BRD.pas!=null){BRD.pas=null;if(BRD.want===-1)BRD.want=-2;const s=freeSpot(me.x+1,me.y,me.z||0);if(s){me.x=s[0];me.y=s[1];me.z=s[2]}}
 if(BRD.want!==-2&&(mine?BRD.want===mine.id:BRD.want===-1))BRD.want=-2;
 if(!mine){if(BRD.car){BRD.car=null;brEngine(false);BRD.lastA=null;const s=freeSpot(me.x+Math.cos(me.a+1.57)*1.1,me.y+Math.sin(me.a+1.57)*1.1,me.z||0);if(s){me.x=s[0];me.y=s[1];me.z=s[2]}}
  if(press&&P.al&&!P.dn&&!me.pln){let best=null,bd=2.4;for(const v of L){if(v.d>=0&&(v.ps||[]).length>=3)continue;const d=Math.hypot(v.x-me.x,v.y-me.y);if(d<bd&&Math.abs((v.z||0)-(me.z||0))<1){bd=d;best=v}}if(best){BRD.want=best.id;if(mode==1)brEnter(players[id],best.id)}}
  return false}
 // im Auto
 if(!BRD.car||BRD.car.id!==mine.id){BRD.car=Object.assign({},mine);BRD.ht=0;const c0=BRD.car;c0.vx=Math.cos(c0.a)*(c0.v||0);c0.vy=Math.sin(c0.a)*(c0.v||0);c0.sw=0;BRD.vlk=0;BRD.lastA=null;BRD.cd=null;BRD.sq=0;tone(90,160,.25,'sawtooth',.1)}
 const c=BRD.car,C=BRCAR[c.t]||BRCAR[41];if(press||!P.al){BRD.want=-1;if(mode==1)brEnter(players[id],-1);return true}
 // Kamera umschalten: V (oder CAM-Knopf am Handy) wechselt zwischen hinter dem Auto und Fahrersitz
 const ck=ky.KeyV||TC.camP;TC.camP=0;if(ck&&!BRD.ck){BRD.tp=!BRD.tp;try{localStorage.hfCarCam=BRD.tp?1:0}catch(e){}BRD.cd=null}BRD.ck=!!ck;
 // Blick: Maus dreht nur den Blick relativ zum Auto, kehrt langsam zur Mitte zurueck
 if(BRD.lastA!=null)BRD.vlk+=me.a-BRD.lastA;BRD.vlk*=Math.max(0,1-dt*(BRD.tp?2.2:1.2));BRD.vlk=Math.max(-2.2,Math.min(2.2,BRD.vlk));
 const fIn=Math.max(-1,Math.min(1,(ky[KB.fw]||ky.ArrowUp?1:0)-(ky[KB.bk]||ky.ArrowDown?1:0)+GP.f+TC.f)),stIn=Math.max(-1,Math.min(1,(ky[KB.rt]||ky.ArrowRight?1:0)-(ky[KB.lf]||ky.ArrowLeft?1:0)+GP.s+TC.s)),
  boost=ky[KB.run]||GP.run||TC.run?1.25:1,hb=ky[KB.jump]||GP.jump||TC.jump;
 // Lenkung wird weich eingeschlagen und schneller zurueckgedreht
 c.sw+=(stIn-c.sw)*Math.min(1,dt*(Math.abs(stIn)>Math.abs(c.sw)?6:11));
 // Geschwindigkeit in Fahrtrichtung (vf) und seitlich (vl): seitliches Rutschen wird von den Reifen abgebaut
 let ca=Math.cos(c.a),sa=Math.sin(c.a),vf=c.vx*ca+c.vy*sa,vl=-c.vx*sa+c.vy*ca;const top=C.vm*boost;
 if(fIn>0){if(vf<0)vf=Math.min(0,vf+C.ac*2.6*dt*fIn);else vf=Math.min(top,vf+C.ac*dt*fIn*(1-.55*Math.min(1,vf/top))+(vf>top?0:0))}
 else if(fIn<0){if(vf>0)vf=Math.max(0,vf+C.ac*2.6*dt*fIn);else vf=Math.max(-C.vm*.4,vf+C.ac*.7*dt*fIn)}
 else{vf*=Math.max(0,1-dt*.6);if(Math.abs(vf)<.4)vf*=Math.max(0,1-dt*4)}
 if(vf>top)vf=Math.max(top,vf-C.ac*dt);
 if(hb)vf*=Math.max(0,1-dt*1.5);
 // Lenken: bei Schritttempo wenig, mittel am staerksten, bei Vollgas ruhiger
 const sp=Math.abs(vf),steer=2.6*Math.min(1,sp/2.2)/(1+sp/15)*(hb?1.3:1);c.a+=c.sw*steer*(vf<0?-1:1)*dt;
 const grip=hb?1.7:9.5-Math.min(4,sp*.22);vl*=Math.exp(-grip*dt);
 c.vx=ca*vf-sa*vl;c.vy=sa*vf+ca*vl;
 // Bewegen in kleinen Schritten; an Waenden entlangrutschen statt stehen bleiben
 const ok=(nx,ny)=>{const gz=groundAt(nx,ny,(c.z||0)+.35);return gz-(c.z||0)<.36&&can(nx,ny,C.r,gz,.7)?gz:null};
 const spd=Math.hypot(c.vx,c.vy),sub=Math.ceil(spd*dt/.18)||1;let hit=0;
 for(let k=0;k<sub;k++){const mx=c.vx*dt/sub,my=c.vy*dt/sub;let g=ok(c.x+mx,c.y+my);
  if(g!=null){c.x+=mx;c.y+=my;c.z=g;continue}
  g=ok(c.x+mx,c.y);if(g!=null){hit=Math.max(hit,Math.abs(c.vy));c.x+=mx;c.z=g;c.vy*=-.15;c.vx*=.92;continue}
  g=ok(c.x,c.y+my);if(g!=null){hit=Math.max(hit,Math.abs(c.vx));c.y+=my;c.z=g;c.vx*=-.15;c.vy*=.92;continue}
  hit=Math.max(hit,spd);c.vx*=-.25;c.vy*=-.25;break}
 if(hit>4){shk=Math.max(shk,Math.min(6,hit*.4));tone(120,50,.25,'sawtooth',Math.min(.16,.05+hit*.01));nz(.25,'lowpass',800,200,Math.min(.22,.06+hit*.012))}
 ca=Math.cos(c.a);sa=Math.sin(c.a);c.v=c.vx*ca+c.vy*sa;
 // Reifenquietschen beim Driften
 const slip=Math.abs(-c.vx*sa+c.vy*ca);BRD.sq-=dt;if((slip>2.4||(hb&&Math.abs(c.v)>4))&&BRD.sq<=0){BRD.sq=.1;nz(.13,'bandpass',2700,2000,Math.min(.06,.015+slip*.006),0,6)}
 { const g=groundAt(c.x,c.y,(c.z||0)+.1);if(g<(c.z||0)-.05)c.z=Math.max(g,(c.z||0)-dt*6)}
 me.x=c.x;me.y=c.y;me.z=c.z||0;me.vz=0;me.a=c.a+BRD.vlk;BRD.lastA=me.a;brEngine(true,c.v,C);
 // Kamera hinter dem Auto: so weit zurueck wie Platz ist, naeher sofort, weiter weg langsam
 if(BRD.tp){const la=me.a,z0=c.z||0;let dd=.4;for(let s2=.5;s2<=2.9;s2+=.1){const cx=c.x-Math.cos(la)*s2,cy=c.y-Math.sin(la)*s2;if(!can(cx,cy,.12,z0,.5))break;if(ML&&mlCeilAt(cx,cy,z0,.12)<z0+.75)break;dd=s2}
  BRD.cd=BRD.cd==null?dd:Math.min(dd,BRD.cd+dt*2.5);CAMO={x:c.x-Math.cos(la)*BRD.cd,y:c.y-Math.sin(la)*BRD.cd,z:z0+1.05,zb:z0}}
 if(mode==1){const v=BRV[c.id];if(v&&v.d===id){v.x=c.x;v.y=c.y;v.z=c.z;v.a=c.a;v.v=c.v}}
 return true}
function brVehSprites(sp){const L=brVehList();for(let v of L){if(Math.abs(v.x-me.x)>40||Math.abs(v.y-me.y)>40)continue;if(v.d===id&&BRD.car){if(!CAMO)continue;v=Object.assign({},v,{x:BRD.car.x,y:BRD.car.y,z:BRD.car.z,a:BRD.car.a})}
  const ca=Math.cos(v.a),sa=Math.sin(v.a),d={x:v.x,y:v.y,z:v.z||0,t:v.t,r:v.a},o={d,x:v.x,y:v.y,r:v.a,ca,sa,F:[],k:'m',z0:v.z||0,hl:.8,hw:.4};
  try{o.M=buildModel(v.t,(u,w)=>[v.x+u*ca-w*sa,v.y+u*sa+w*ca],d)}catch(e){continue}sp.push({x:v.x,y:v.y,z:v.z||0,t:v.t,o})}}
function brVehHud(P){const EN=brEN(),L=brVehList(),mine=L.find(v=>v.d===id);
 {const ub=document.getElementById('tb-use');if(ub){const near=P.al&&!P.dn&&!me.pln&&(mine||L.some(v=>(v.ps||[]).includes(id))||L.some(v=>Math.hypot(v.x-me.x,v.y-me.y)<2.4)||(S.br&&S.br.ts>1&&S.p.some(q=>q&&q.al&&q.dn&&q.tm===P.tm&&q.i!==id&&Math.hypot(q.x-me.x,q.y-me.y)<1.5)));ub.classList.toggle('show',!!near);const cb=document.getElementById('tb-cam');if(cb)cb.classList.toggle('show',!!(mine&&BRD.car));ub.textContent=mine||L.some(v=>(v.ps||[]).includes(id))?(EN?'EXIT':'RAUS'):(EN?'USE':'E')}}x.save();x.textAlign='center';
 if(mine&&BRD.car){const col={41:'#b9bcc0',42:'#1d2238',43:'#b3242a',44:'#2b2b2e',45:'#e8e8e8'}[BRD.car.t]||'#888',sv=Math.sin(performance.now()/90)*Math.min(1,Math.abs(BRD.car.v)/10);
  // Motorhaube und Lenkrad (nur in der Fahrersicht)
  if(!CAMO){x.fillStyle=col;x.beginPath();x.moveTo(-10,VH+2);x.lineTo(VW*.18,VH*.8+sv);x.lineTo(VW*.82,VH*.8+sv);x.lineTo(VW+10,VH+2);x.fill();x.fillStyle='rgba(255,255,255,.18)';x.fillRect(VW*.3,VH*.8+sv,VW*.4,3);
  x.fillStyle='#151518';x.fillRect(0,VH*.92,VW,VH*.08);const wx=VW*.3,wy=VH*.95,st=(BRD.car.sw||0)*.9;x.save();x.translate(wx,wy);x.rotate(st);x.strokeStyle='#0c0c0e';x.lineWidth=9;x.beginPath();x.arc(0,0,VH*.13,Math.PI*1.05,Math.PI*1.95);x.stroke();x.restore()}
  // Tacho: unten rechts (am Handy oben in der Mitte, weil unten die Knoepfe sind)
  {const v=Math.hypot(BRD.car.vx||0,BRD.car.vy||0)||Math.abs(BRD.car.v),C=BRCAR[BRD.car.t]||BRCAR[41],kmh=v*12|0,top=C.vm*1.25,gw=top/5,g=v<.3?0:Math.min(5,1+Math.floor(v/gw)),tx=TC.on?44:VW-62,ty=TC.on?VH*.5:VH-40,R=26;
   x.fillStyle='#000a';x.beginPath();x.arc(tx,ty,R+6,0,7);x.fill();x.lineWidth=4;x.strokeStyle='#ffffff22';x.beginPath();x.arc(tx,ty,R,Math.PI*.75,Math.PI*2.25);x.stroke();
   x.strokeStyle=v>C.vm?'#ff4d6d':'#ffd23f';x.beginPath();x.arc(tx,ty,R,Math.PI*.75,Math.PI*(.75+1.5*Math.min(1,v/top)));x.stroke();
   x.fillStyle='#fff';x.font='bold 15px monospace';x.fillText(kmh,tx,ty+4);x.font='8px monospace';x.fillStyle='#bbb';x.fillText('km/h',tx,ty+14);x.fillStyle='#ffd23f';x.font='bold 9px monospace';x.fillText(BRD.car.v<-.3?'R':g?g+'':'N',tx,ty-11)}
  // Hinweise nur kurz nach dem Einsteigen
  BRD.ht=(BRD.ht==null?0:BRD.ht)+dt;if(BRD.ht<7){x.globalAlpha=Math.min(1,(7-BRD.ht)/1.5);x.font='9px monospace';const ht=TC.on?(EN?'EXIT: get out   JUMP: handbrake   stick far: boost':'RAUS: Aussteigen   SPRUNG: Drift   Stick weit: Turbo'):(EN?'E: get out   Space: handbrake/drift   Shift: boost   V: camera':'E: Aussteigen   Leertaste: Handbremse/Drift   Shift: Turbo   V: Kamera'),hw=x.measureText(ht).width+16;x.fillStyle='#000a';x.fillRect(VW/2-hw/2,33,hw,15);x.fillStyle='#ddd';x.fillText(ht,VW/2,44);x.globalAlpha=1}}
 else if(P.al&&!me.pln&&!P.dn&&!L.some(v=>(v.ps||[]).includes(id))){for(const v of L){if(v.d>=0&&(v.ps||[]).length>=3)continue;if(Math.hypot(v.x-me.x,v.y-me.y)<2.2){x.font='bold 11px monospace';x.fillStyle='#000b';x.fillRect(VW/2-80,VH*.62-12,160,18);x.fillStyle='#ffd23f';x.fillText(TC.on?(EN?'Tap E: get in':'E-Knopf: Einsteigen'):(EN?'E: get in':'E: Einsteigen'),VW/2,VH*.62+1);break}}}
 x.restore()}
// Teamgroesse im Menue
function brTeamUI(){const el=document.getElementById('brTeam');if(!el)return;let v=1;try{v=+(localStorage.hfBrTeam||1)||1}catch(e){}el.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',+b.dataset.ts===v);b.onclick=()=>{try{localStorage.hfBrTeam=b.dataset.ts}catch(e){}brTeamUI()}})}
function brDifUI(){const el=document.getElementById('brDif');if(!el)return;let v=1;try{if(localStorage.hfBrDif!=null)v=+localStorage.hfBrDif}catch(e){}el.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',+b.dataset.d===v);b.onclick=()=>{try{localStorage.hfBrDif=b.dataset.d}catch(e){}brDifUI()}})}
setTimeout(()=>{brTeamUI();brDifUI()},0);
