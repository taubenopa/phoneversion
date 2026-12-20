// TAUBENGAME - Erfolge, Charakter-Freischaltung (Erfolg -> Itemshop kaufen), Charakterwahl, Startseite
// Erfolge: [id, Name DE, Name EN, Beschreibung DE, Beschreibung EN, Statistik, Ziel, Coins, Charakter-Index (oder -1)]
const ACHS=[
 ['k1','Erster Kill','First blood','Töte deinen ersten Gegner','Kill your first enemy','kills',1,25,-1],
 ['hs1','Volltreffer','Bullseye','Ein Kopftreffer','Land a headshot','hs',1,25,-1],
 ['s1','Anfang der Story','Story begins','Schaffe Story-Level 1','Beat story level 1','story',1,60,0],
 ['c500','Jackpot','Jackpot','Verdiene insgesamt 500 Coins','Earn 500 coins in total','coins',500,0,1],
 ['k50','Aufgewärmt','Warmed up','50 Kills','50 kills','kills',50,60,-1],
 ['w10','Wellenreiter','Wave rider','Erreiche Welle 10 im Koop','Reach wave 10 in co-op','wave',10,100,3],
 ['limb1','Zerlegt','Dismembered','Schieß ein Glied ab','Shoot off a limb','limbs',1,25,-1],
 ['limb25','Metzger','Butcher','Schieß 25 Glieder ab','Shoot off 25 limbs','limbs',25,120,7],
 ['hs100','Kopfjäger','Head hunter','100 Kopftreffer','100 headshots','hs',100,150,2],
 ['boom50','Sprengmeister','Demolition expert','50 Kills mit Explosionen','50 explosion kills','boom',50,150,12],
 ['boss3','Bossbezwinger','Boss slayer','Besiege 3 Bosse','Defeat 3 bosses','boss',3,150,11],
 ['k250','Werwolf-Jäger','Werewolf hunter','250 Kills','250 kills','kills',250,150,4],
 ['gg1','Gun-Game-Sieger','Gun Game winner','Gewinne eine Runde Gun Game','Win a round of Gun Game','gg',1,150,8],
 ['on10','Teamplayer','Team player','10 Spiele mit anderen Spielern','10 games with other players','online',10,150,9],
 ['br5','Fallschirmspringer','Skydiver','Spiele 5 Runden Battle Royale','Play 5 rounds of Battle Royale','brgames',5,100,-1],
 ['brtop5','Fast ganz oben','Almost there','5x unter die letzten 5 in Battle Royale','Reach the top 5 in Battle Royale 5 times','brtop5',5,200,10],
 ['brk10','Killmaschine','Kill machine','10 Kills in einer Battle-Royale-Runde','10 kills in one Battle Royale round','brk',10,250,13],
 ['br1','Tauben-König','Pigeon king','Gewinne eine Runde Battle Royale','Win a round of Battle Royale','brwin',1,300,6],
 ['s6','Slimee besiegt','Slimee defeated','Spiel die Story komplett durch','Finish the whole story','story',6,400,5],
 ['w20','Unaufhaltsam','Unstoppable','Erreiche Welle 20 im Koop','Reach wave 20 in co-op','wave',20,250,-1],
 ['play60','Stammgast','Regular','Spiele 60 Minuten','Play for 60 minutes','min',60,150,-1],
 ['k1000','Legende','Legend','1000 Kills','1000 kills','kills',1000,500,-1]];
const CHPRICE=[600,1200,1500,900,1000,2500,2000,1500,1500,1200,1800,1500,1300,2000];
let ACH=(()=>{try{return JSON.parse(localStorage.hfAch||'{}')||{}}catch(e){return{}}})();ACH.st=ACH.st||{};ACH.done=ACH.done||{};
let OWNCH=(()=>{try{return JSON.parse(localStorage.hfChars||'[]')||[]}catch(e){return[]}})();
const ACHQ=[];let MYCU=null;
const aEN=()=>typeof LANG!='undefined'&&LANG=='en';
function achSave(){try{localStorage.hfAch=JSON.stringify(ACH);localStorage.hfChars=JSON.stringify(OWNCH)}catch(e){}}
function achUnlocked(ci){return ACHS.some(a=>a[8]===ci&&ACH.done[a[0]])}
function achCheck(){for(const a of ACHS){if(ACH.done[a[0]])continue;if((ACH.st[a[5]]||0)>=a[6]){ACH.done[a[0]]=Date.now();if(a[7]>0&&typeof COINS!='undefined'){COINS+=a[7];try{saveShop();lsu()}catch(e){}}
  ACHQ.push({a,t:0});try{tone(660,990,.12,'triangle',.12);tone(990,1320,.18,'triangle',.1,.12)}catch(e){}}}achSave();if(!mode)achUI()}
function achAdd(k,n){ACH.st[k]=(ACH.st[k]||0)+(n==null?1:n);achCheck()}
function achMax(k,v){if(v>(ACH.st[k]||0)){ACH.st[k]=v;achCheck()}}
function achEvent(k,d){if(k=='hs'||k=='limbs'||k=='boom'||k=='boss')achAdd(k)}
// laufende Werte aus dem Spiel (pro Bild)
const AW={kc:null,coins:null,t:0,brr:-1,on:0,ggw:0,sl:0};
function achTick(P,dt){if(!P||!S)return;
 const kc=P.kc|0;if(AW.kc==null||kc<AW.kc)AW.kc=kc;if(kc>AW.kc){if(!S.sb)achAdd('kills',kc-AW.kc);AW.kc=kc}
 if(typeof COINS!='undefined'){if(AW.coins==null)AW.coins=COINS;if(COINS>AW.coins+.01){const d=COINS-AW.coins;ACH.st.coins=(ACH.st.coins||0)+d;AW.coins=COINS;achCheck()}else if(COINS<AW.coins)AW.coins=COINS}
 AW.t+=dt;if(AW.t>=60){AW.t=0;achAdd('min',1)}
 if(!S.dm&&!S.st&&!S.sb&&!S.gg&&!S.br&&S.wv)achMax('wave',S.wv);
 if(S.st&&S.st.ph=='case')achMax('story',S.st.lv);
 if(S.gw&&S.gw.i===id&&!AW.ggw){AW.ggw=1;achAdd('gg')}else if(!S.gw)AW.ggw=0;
 if(!AW.on&&S.p.filter(p=>p&&p.on&&!p.bot).length>1){AW.on=1;achAdd('online')}
 const B=S.br;if(B&&B.ph=='end'&&AW.brr!==B.rid){AW.brr=B.rid;achAdd('brgames');const won=B.ts>1?P.tm===B.wt:B.win===id;if(won)achAdd('brwin');const pl=won?1:(P.pc||99);if(pl<=5)achAdd('brtop5');achMax('brk',P.kc|0)}}
function achGameStart(){AW.on=0;AW.kc=null}
// Erfolgs-Banner im Spiel und im Menue
function achHud(){if(!ACHQ.length)return;const q=ACHQ[0];q.t+=dt;if(q.t>4.5){ACHQ.shift();return}const a=q.a,EN=aEN(),al=Math.min(1,q.t*4,(4.5-q.t)*3),ci=a[8];
 x.save();x.globalAlpha=al;const w=Math.min(VW-20,300),X=VW/2-w/2,Y=VH*.12;x.fillStyle='rgba(20,14,30,.92)';x.fillRect(X,Y,w,ci>=0?44:34);x.fillStyle='#ffd23f';x.fillRect(X,Y,4,ci>=0?44:34);
 x.textAlign='left';x.font='bold 9px monospace';x.fillStyle='#ffd23f';x.fillText((EN?'ACHIEVEMENT':'ERFOLG')+(a[7]?'  +'+a[7]+' Coins':''),X+12,Y+12);x.font='bold 12px monospace';x.fillStyle='#fff';x.fillText(EN?a[2]:a[1],X+12,Y+27);
 if(ci>=0){x.font='9px monospace';x.fillStyle='#9fe0ff';x.fillText((EN?'Unlocked in the item shop: ':'Im Itemshop freigeschaltet: ')+CHARS[ci][0],X+12,Y+39)}x.restore()}
// ---------- Charakterwahl ----------
function myCharSel(){let v;try{v=localStorage.hfMyChar}catch(e){}if(v==null||v=='u')return'u';const i=+v;return OWNCH.includes(i)?i:'u'}
function charApply(){const sel=myCharSel();let ds=null;try{ds=localStorage.hfDesign}catch(e){}
 if(sel=='u'){MYCU=ds||null;myCh=0}else{MYCU=null;myCh=sel}try{localStorage.hfCh=myCh}catch(e){}
 if(players&&players[0]){players[0].ch=myCh;players[0].cu=MYCU}
 if(typeof chDesc=='function')try{chDesc()}catch(e){}achUI()}
function charPick(v){try{localStorage.hfMyChar=String(v)}catch(e){}charApply();try{accSave()}catch(e){}}
function charBuy(i){const p=CHPRICE[i]||1000;if(!achUnlocked(i)||OWNCH.includes(i))return;if(COINS<p){alert(aEN()?'Not enough coins':'Nicht genug Coins');return}
 COINS-=p;OWNCH.push(i);achSave();try{saveShop();lsu()}catch(e){}charPick(i);try{tone(520,1040,.2,'square',.1)}catch(e){}}
// Bild eines Charakters (Canvas oder Bild) fuer Karten
function chImg(i){if(i=='u'){let s;try{s=localStorage.hfDesign}catch(e){}const t=s&&regDesign(s);return t?RAW[SPR[t][0]]:null}return RAW[CHARS[i][1]]||null}
function chThumb(i,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const im=chImg(i);if(im){const g=c.getContext('2d'),k=Math.min(w/im.width,h/im.height);g.imageSmoothingEnabled=false;g.drawImage(im,(w-im.width*k)/2,h-im.height*k,im.width*k,im.height*k)}return c}
function achUI(){const EN=aEN(),own=OWNCH,sel=myCharSel();
 const ct=$('coinTop');if(ct)ct.textContent=(COINS|0)+' Coins';const cs=$('coinShop');if(cs)cs.textContent=(COINS|0)+' Coins';
 // Startseite: eigener Charakter gross
 const pv=$('chPrev');if(pv){const g=pv.getContext('2d'),im=chImg(sel);g.clearRect(0,0,pv.width,pv.height);const gr=g.createRadialGradient(pv.width/2,pv.height*.62,10,pv.width/2,pv.height*.62,pv.width*.7);gr.addColorStop(0,'rgba(255,120,50,.35)');gr.addColorStop(1,'rgba(255,120,50,0)');g.fillStyle=gr;g.fillRect(0,0,pv.width,pv.height);
  if(im){const k=Math.min((pv.width-30)/im.width,(pv.height-24)/im.height);g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(pv.width/2,pv.height-12,im.width*k*.45,7,0,0,7);g.fill();g.imageSmoothingEnabled=sel!=='u'&&k<2;g.drawImage(im,(pv.width-im.width*k)/2,pv.height-12-im.height*k,im.width*k,im.height*k)}
  const n=$('chName');if(n)n.textContent=sel=='u'?(EN?'Your own character':'Dein eigener Charakter'):CHARS[sel][0]}
 // Charakter-Liste
 const cl=$('charList');if(cl){cl.innerHTML='';const add=(v,name,sub)=>{const b=document.createElement('button');b.className='chc'+(sel===v?' on':'');b.appendChild(chThumb(v,64,96));const s=document.createElement('span');s.textContent=name;b.appendChild(s);const i=document.createElement('i');i.textContent=sub;b.appendChild(i);b.onclick=()=>charPick(v);cl.appendChild(b)};
  add('u',EN?'My character':'Mein Charakter',EN?'Ultimate: Pigeon guard':'Ulti: Taubenwächter');for(const i of own)if(CHARS[i])add(i,CHARS[i][0],(EN?'Ultimate: ':'Ulti: ')+CHARS[i][2]);
  const e=document.createElement('button');e.className='chc add';e.innerHTML='<b>+</b><span>'+(EN?'More in the item shop':'Mehr im Itemshop')+'</span>';e.onclick=()=>go('shop');cl.appendChild(e)}
 // Itemshop
 const sl=$('shopList');if(sl){sl.innerHTML='';CHARS.forEach((c,i)=>{const a=ACHS.find(q=>q[8]===i),un=achUnlocked(i),ow=own.includes(i),d=document.createElement('div');d.className='shc'+(ow?' own':un?' un':' lock');
  d.appendChild(chThumb(i,90,130));const h=document.createElement('b');h.textContent=c[0];d.appendChild(h);const u=document.createElement('i');u.textContent=(EN?'Ultimate: ':'Ulti: ')+c[2];d.appendChild(u);
  if(ow){const b=document.createElement('button');b.textContent=sel===i?(EN?'Selected':'Ausgewählt'):(EN?'Select':'Auswählen');b.disabled=sel===i;b.onclick=()=>charPick(i);d.appendChild(b)}
  else if(un){const b=document.createElement('button');b.className='pri';b.textContent=(EN?'Buy ':'Kaufen ')+CHPRICE[i]+' Coins';b.onclick=()=>charBuy(i);d.appendChild(b)}
  else if(a){const p=document.createElement('p');const v=Math.min(a[6],ACH.st[a[5]]||0);p.innerHTML='🔒 '+(EN?a[4]:a[3])+'<br><small>'+(v|0)+' / '+a[6]+'</small>';d.appendChild(p)}
  sl.appendChild(d)})}
 // Erfolge
 const al=$('achList');if(al){al.innerHTML='';let n=0;for(const a of ACHS){const done=!!ACH.done[a[0]];if(done)n++;const v=Math.min(a[6],ACH.st[a[5]]||0),d=document.createElement('div');d.className='acc'+(done?' done':'');
   d.innerHTML='<div class="ai">'+(done?'★':'☆')+'</div><div><b>'+(EN?a[2]:a[1])+'</b><p>'+(EN?a[4]:a[3])+'</p><div class="bar"><i style="width:'+(v/a[6]*100).toFixed(1)+'%"></i></div><small>'+(v|0)+' / '+a[6]+(a[7]?' · +'+a[7]+' Coins':'')+(a[8]>=0?' · '+(EN?'Character: ':'Charakter: ')+CHARS[a[8]][0]:'')+'</small></div>';al.appendChild(d)}
  const sm=$('achSum');if(sm)sm.textContent=n+' / '+ACHS.length+(EN?' achievements done':' Erfolge geschafft')}}
function achInit(){if(typeof ACC_KEYS!='undefined')for(const k of['hfDesign','hfAch','hfChars','hfMyChar'])if(!ACC_KEYS.includes(k))ACC_KEYS.push(k);
 charApply();let ds;try{ds=localStorage.hfDesign}catch(e){}if(!ds)setTimeout(()=>edOpen(1),400)}
