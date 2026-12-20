// TAUBENGAME - Charakter-Editor: eigene Figur aus vielen Teilen, wird als Pixel-Sprite gezeichnet (auch als 3D-Figur nutzbar)
// Ein Entwurf ist ein Objekt mit Zahlen (Auswahl) und Farben. Fuers Netz wird er zu einem kurzen Text (designStr).
const DZ_SKIN=['#ffe3c8','#f8d2ad','#efc29a','#e3ad80','#d49a6c','#c6854a','#a96b3e','#8d5526','#6f4220','#57331a','#3e2413','#f1c27d'];
const DZ_HAIR=['#17161a','#3b2416','#6b4226','#9a6a3e','#e3c16f','#f3ecd6','#b5532a','#9e2420','#8e8e8e','#ededed','#2f6bff','#ff5fb2','#36c65a','#8e44ff','#ff8a1e','#21c6c6'];
const DZ_COL=['#111114','#ffffff','#9aa0a8','#4b4f57','#c0392b','#ff6b6b','#e67e22','#f1c40f','#2ecc71','#1e8449','#16a085','#3498db','#1f3a93','#9b59b6','#ff5fb2','#8b5a2b','#d2b48c','#556b2f','#7f1d1d','#0f766e','#facc15','#fb7185','#a3e635','#38bdf8'];
const DZ_EYE=['#3b2416','#1b4f9c','#2e8b57','#6b6b6b','#7a4a1c','#7d2ae8'];
// Optionen: [Schluessel, Name DE, Name EN, Anzahl oder Liste]
const DZ_OPT={
 bd:['Statur','Build',['Schmal','Normal','Sportlich','Breit','Kräftig'],['Slim','Normal','Athletic','Broad','Heavy']],
 ht:['Größe','Height',['Klein','Normal','Groß'],['Short','Normal','Tall']],
 hs:['Frisur','Hair',['Glatze','Buzzcut','Kurz','Seitenscheitel','Stachelig','Locken','Afro','Lang','Zopf','Irokese','Dutt','Dreads','Vokuhila','Undercut'],['Bald','Buzz','Short','Side part','Spiky','Curly','Afro','Long','Ponytail','Mohawk','Bun','Dreads','Mullet','Undercut']],
 bs:['Bart','Beard',['Kein','Stoppeln','Schnauzer','Kinnbart','Vollbart','Langer Bart'],['None','Stubble','Mustache','Goatee','Full','Long']],
 eb:['Augenbrauen','Brows',['Normal','Dick','Böse','Hoch'],['Normal','Thick','Angry','Raised']],
 mo:['Mund','Mouth',['Neutral','Lächeln','Grinsen','Traurig','Offen'],['Neutral','Smile','Grin','Sad','Open']],
 fm:['Gesicht','Face',['Nichts','Sommersprossen','Narbe','Rote Wangen','Augenringe'],['None','Freckles','Scar','Blush','Eye bags']],
 gl:['Brille','Glasses',['Keine','Rund','Eckig','Sonnenbrille','Skibrille'],['None','Round','Square','Shades','Goggles']],
 hat:['Kopfbedeckung','Headwear',['Keine','Cap','Cap verkehrt','Mütze','Fischerhut','Stirnband','Kapuze','Krone','Bandana'],['None','Cap','Backwards cap','Beanie','Bucket hat','Headband','Hood','Crown','Bandana']],
 top:['Oberteil','Top',['T-Shirt','Hoodie','Offene Jacke','Tanktop','Trikot','Anzug','Trainingsjacke','Weste','Polo','Bomberjacke','Hemd'],['T-shirt','Hoodie','Open jacket','Tank top','Jersey','Suit','Track jacket','Vest','Polo','Bomber','Shirt']],
 pat:['Muster','Pattern',['Kein','Streifen','Zwei Streifen','Tauben-Logo','Nummer','Karo','Tarn','Herz','Blitz'],['None','Stripe','Two stripes','Pigeon logo','Number','Check','Camo','Heart','Bolt']],
 pn:['Hose','Pants',['Jeans','Jogginghose','Shorts','Cargo','Anzughose','Skinny','Rock'],['Jeans','Joggers','Shorts','Cargo','Suit pants','Skinny','Skirt']],
 sh:['Schuhe','Shoes',['Sneaker','Stiefel','Schlappen','High-Tops','Barfuß'],['Sneakers','Boots','Slides','High-tops','Barefoot']],
 nk:['Hals','Neck',['Nichts','Goldkette','Schal','Krawatte','Halstuch'],['None','Gold chain','Scarf','Tie','Neckerchief']],
 ac:['Extra','Extra',['Nichts','Ohrring','Maske','Augenklappe','Kopfhörer','Zigarette'],['None','Earring','Face mask','Eyepatch','Headphones','Cigarette']],
 gv:['Handschuhe','Gloves',['Keine','Schwarz','Weiß','Boxhandschuhe'],['None','Black','White','Boxing']],
 bk:['Rücken','Back',['Nichts','Rucksack','Umhang','Gitarre','Flügel'],['None','Backpack','Cape','Guitar','Wings']],
 tt:['Tattoos','Tattoos',['Keine','Ein Arm','Beide Arme'],['None','One arm','Both arms']]};
// Farben: [Schluessel, Name DE, Name EN, Palette]
const DZ_COLS={sk:['Hautfarbe','Skin',DZ_SKIN],hc:['Haarfarbe','Hair color',DZ_HAIR],bc:['Bartfarbe','Beard color',DZ_HAIR],ec:['Augenfarbe','Eye color',DZ_EYE],
 htc:['Farbe Kopfbedeckung','Headwear color',DZ_COL],c1:['Oberteil Farbe','Top color',DZ_COL],c2:['Oberteil Akzent','Top accent',DZ_COL],pc:['Hosenfarbe','Pants color',DZ_COL],scl:['Schuhfarbe','Shoe color',DZ_COL],bkc:['Farbe Rücken','Back color',DZ_COL]};
const DZ_KEYS=Object.keys(DZ_OPT),DZ_CKEYS=Object.keys(DZ_COLS);
function defaultDesign(){return{bd:1,ht:1,hs:2,bs:0,eb:0,mo:1,fm:0,gl:0,hat:0,top:1,pat:3,pn:1,sh:0,nk:0,ac:0,gv:0,bk:0,tt:0,num:7,
 sk:'#efc29a',hc:'#3b2416',bc:'#3b2416',ec:'#3b2416',htc:'#111114',c1:'#3498db',c2:'#ffffff',pc:'#4b4f57',scl:'#ffffff',bkc:'#c0392b'}}
function randomDesign(seed){const R=seed!=null?(a=>()=>{a=(a*16807)%2147483647;return a/2147483647})(seed|0||7):Math.random,pick=a=>a[R()*a.length|0],d={};
 for(const k of DZ_KEYS){const n=DZ_OPT[k][2].length;d[k]=R()*n|0}
 d.hat=R()<.55?0:d.hat;d.gl=R()<.65?0:d.gl;d.bs=R()<.5?0:d.bs;d.nk=R()<.6?0:d.nk;d.ac=R()<.65?0:d.ac;d.gv=R()<.7?0:d.gv;d.bk=R()<.65?0:d.bk;d.tt=R()<.7?0:d.tt;d.sh=d.sh==4&&R()<.8?0:d.sh;d.fm=R()<.6?0:d.fm;d.hat=d.hat==7&&R()<.8?1:d.hat;
 d.num=R()*99|0;d.sk=pick(DZ_SKIN);d.hc=pick(DZ_HAIR.slice(0,R()<.8?10:16));d.bc=R()<.8?d.hc:pick(DZ_HAIR);d.ec=pick(DZ_EYE);
 for(const k of['htc','c1','c2','pc','scl','bkc'])d[k]=pick(DZ_COL);if(R()<.5)d.pc=pick(['#1f3a93','#111114','#4b4f57','#8b5a2b','#556b2f']);
 return designStr(d)}
// Kurzform fuers Netz: Werte als Buchstaben, Farben als 6 Hex-Zeichen
function designStr(d){let s='d1';for(const k of DZ_KEYS)s+=(d[k]|0).toString(36);s+=((d.num|0)%100).toString().padStart(2,'0');for(const k of DZ_CKEYS)s+=String(d[k]||'#888888').replace('#','').slice(0,6).padEnd(6,'0');return s}
function designParse(s){const d=defaultDesign();if(typeof s!='string'||!s.startsWith('d1'))return d;let i=2;for(const k of DZ_KEYS){const v=parseInt(s[i++],36);if(!isNaN(v))d[k]=Math.min(DZ_OPT[k][2].length-1,v)}
 d.num=parseInt(s.slice(i,i+2),10)||0;i+=2;for(const k of DZ_CKEYS){const h=s.slice(i,i+6);if(/^[0-9a-fA-F]{6}$/.test(h))d[k]='#'+h;i+=6}return d}

// ---------- Zeichnen ----------
const shd=(c,f)=>{const v=parseInt(c.slice(1),16);let r=v>>16,g=v>>8&255,b=v&255;r=Math.max(0,Math.min(255,r*f|0));g=Math.max(0,Math.min(255,g*f|0));b=Math.max(0,Math.min(255,b*f|0));return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
const DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
function drawDesign(d){
 const H=[142,152,162][d.ht],W=70,cx=W/2,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
 const P=(x,y,w,h,col)=>{if(w<=0||h<=0)return;g.fillStyle=col;g.fillRect(x|0,y|0,w|0,h|0)};
 // gerundete Flaeche mit Schatten links/rechts und Licht in der Mitte
 const blk=(x,y,w,h,col,r)=>{P(x,y,w,h,col);P(x,y,Math.max(1,w*.18),h,shd(col,.78));P(x+w-Math.max(1,w*.18),y,Math.max(1,w*.18),h,shd(col,.7));P(x+w*.38,y,Math.max(1,w*.14),h,shd(col,1.1));if(r){g.clearRect(x,y,1,1);g.clearRect(x+w-1,y,1,1)}};
 const f=H/152,bw=[24,28,30,34,36][d.bd],aw=[6,7,8,8,9][d.bd],lw=[10,11,12,13,14][d.bd];
 const headY=8,headH=25,neckY=headY+headH,shY=neckY+3,waist=Math.round(shY+50*f),foot=H-1,legTop=waist,tL=cx-bw/2,tR=cx+bw/2,hx=cx-12,hw=24;
 const handY=Math.round(shY+54*f),skin=d.sk,sD=shd(skin,.82);
 const longSl=[1,2,5,6,9,10].includes(d.top),noSl=d.top==3||d.top==7,top=d.c1,acc=d.c2;
 // Rueckseite: Umhang, Fluegel, Gitarre, Rucksack (hinter dem Koerper)
 if(d.bk==2){P(tL-3,shY+2,bw+6,Math.round((waist-shY)+30*f),shd(d.bkc,.75))}
 if(d.bk==4){g.fillStyle='#f4f4f4';for(let k=0;k<4;k++){P(tL-10+k,shY+2+k*3,6,14-k*2,'#ececec');P(tR+4-k,shY+2+k*3,6,14-k*2,'#ececec')}}
 if(d.bk==3){for(let k=0;k<22;k++)P(tR+2-k*.3,shY-14+k*2.4,2,3,'#5a3a1a');P(tR-6,shY+30,10,12,'#a0522d')}
 if(d.bk==1){P(tL-2,shY+4,2,26,shd(d.bkc,.7));P(tR,shY+4,2,26,shd(d.bkc,.7))}
 // Beine
 const gap=2,lx=cx-gap/2-lw,rx=cx+gap/2,skinny=d.pn==5,LW=skinny?lw-2:lw,lx2=skinny?lx+1:lx;
 const shoeH=d.sh==1?9:d.sh==3?8:d.sh==4?0:5,legBot=foot-shoeH+1,shortsY=Math.round(legTop+18*f);
 for(const X of[lx2,rx]){
  if(d.pn==6){/* Rock */}
  if(d.pn==2){blk(X,legTop,LW,shortsY-legTop,d.pc);blk(X+1,shortsY,LW-2,legBot-shortsY,skin)}
  else if(d.pn!=6)blk(X,legTop,LW,legBot-legTop,d.pc);
  if(d.pn==0){P(X+(X<cx?LW-2:1),legTop+2,1,legBot-legTop-4,shd(d.pc,1.25))}
  if(d.pn==1){P(X,legBot-4,LW,3,shd(d.pc,.75))}
  if(d.pn==3){P(X+(X<cx?0:LW-5),legTop+14,5,7,shd(d.pc,.82));P(X+(X<cx?0:LW-5),legTop+14,5,1,shd(d.pc,1.2))}
  if(d.pn==4){P(X+(LW>>1),legTop+2,1,legBot-legTop-3,shd(d.pc,.7))}
  // Schuhe
  const sc=d.scl;if(d.sh==0){blk(X-1,legBot,LW+2,shoeH-1,sc);P(X-1,foot-1,LW+2,1,'#f5f5f5');P(X,legBot+1,LW,1,shd(sc,1.15))}
  else if(d.sh==1){blk(X-1,legBot,LW+2,shoeH,shd(sc,.6));P(X-1,foot,LW+2,1,'#1a1a1a')}
  else if(d.sh==2){P(X,legBot+1,LW,shoeH-2,skin);P(X-1,foot-1,LW+2,2,shd(sc,.9));P(X,legBot+1,LW,2,sc)}
  else if(d.sh==3){blk(X-1,legBot,LW+2,shoeH,sc);P(X-1,foot-1,LW+2,1,'#f5f5f5');P(X+1,legBot+1,LW-2,1,'#ffffff');P(X+(LW>>1),legBot+2,1,3,shd(sc,.6))}
  else if(d.sh==4){P(X,legBot-2,LW,3,skin);P(X-1,foot-1,LW+2,2,sD)}}
 if(d.pn==6){blk(tL+1,legTop-2,bw-2,Math.round(20*f),d.pc);for(const X of[lx2,rx])blk(X+1,legTop+Math.round(18*f),LW-2,legBot-legTop-Math.round(18*f),skin)}
 // Rumpf
 const tH=waist-shY,belly=d.bd==4;
 if(d.top==3){blk(tL+2,shY+2,bw-4,tH-2,top);P(tL+3,shY,3,3,top);P(tR-6,shY,3,3,top);P(tL,shY,2,tH,skin);P(tR-2,shY,2,tH,skin)}
 else blk(tL,shY,bw,tH,top);
 if(belly){P(tL+3,shY+tH-16,bw-6,14,shd(top,1.06));P(tL+2,shY+tH-4,bw-4,2,shd(top,.8))}
 // Kragen / Schnitt
 if(d.top==1){P(cx-5,shY,10,3,shd(top,.75));P(cx-3,shY+3,1,10,acc);P(cx+2,shY+3,1,10,acc);P(tL+4,shY+tH-14,bw-8,8,shd(top,.85))}   // Hoodie: Kordeln, Bauchtasche
 if(d.top==2||d.top==9){P(cx-3,shY,6,tH,acc);P(cx-1,shY+2,2,tH-2,shd(top,.6));P(tL,shY+tH-3,bw,3,shd(top,.75))}   // offene Jacke: Shirt darunter
 if(d.top==9){P(tL,shY,bw,3,shd(top,.7))}
 if(d.top==4){P(cx-3,shY,6,3,acc);P(tL,shY,2,tH,acc);P(tR-2,shY,2,tH,acc)}
 if(d.top==5){P(cx-4,shY,8,14,'#f5f5f5');P(cx-1,shY+2,2,12,acc);P(cx-5,shY,2,10,shd(top,.6));P(cx+3,shY,2,10,shd(top,.6));P(cx-6,shY+18,1,1,'#ddd');P(cx-6,shY+24,1,1,'#ddd')}
 if(d.top==6){P(cx,shY,1,tH,'#dddddd');P(cx-4,shY,8,2,acc)}
 if(d.top==7){P(cx-3,shY,6,tH,shd(top,.6));P(cx-6,shY,3,tH,acc);P(cx+3,shY,3,tH,acc)}
 if(d.top==8){P(cx-4,shY,8,3,shd(top,1.2));P(cx-1,shY+3,2,5,shd(top,.7))}
 if(d.top==10){P(cx,shY+2,1,tH-2,shd(top,.7));for(let y=shY+5;y<waist-2;y+=6)P(cx+1,y,1,1,'#eee');P(cx-4,shY,8,2,shd(top,1.15))}
 // Muster (nur wo Platz ist)
 const mx=cx-7,my=shY+10;
 if(d.pat==1)P(tL+1,shY+14,bw-2,3,acc);
 if(d.pat==2){P(tL+1,shY+12,bw-2,2,acc);P(tL+1,shY+17,bw-2,2,acc)}
 if(d.pat==3){const L=['0011100','0111110','1111111','0011100','0010100'];L.forEach((r,j)=>[...r].forEach((v,i)=>{if(v=='1')P(cx-3+i,my+j,1,1,acc)}));P(cx+3,my+1,2,1,'#f39c12')}
 if(d.pat==4||d.top==4){const n=String(d.num|0).padStart(2,'0');[...n].forEach((ch,k)=>{const D=DIG[+ch];for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(D[j*3+i]=='1')P(cx-4+k*5+i,my+j*2,1,2,acc)})}
 if(d.pat==5){for(let y=shY+6;y<waist-4;y+=4)for(let x=tL+2;x<tR-2;x+=4)if(((x+y)>>2)&1)P(x,y,2,2,shd(top,.75))}
 if(d.pat==6){const R=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(11);for(let k=0;k<22;k++)P(tL+R()*(bw-4),shY+3+R()*(tH-6),2+R()*3,2,R()<.5?acc:shd(top,.7))}
 if(d.pat==7){['0110110','1111111','1111111','0111110','0011100','0001000'].forEach((r,j)=>[...r].forEach((v,i)=>{if(v=='1')P(cx-3+i,my+j,1,1,acc)}))}
 if(d.pat==8){[[2,0],[1,1],[0,2],[1,2],[2,2],[1,3],[0,4]].forEach(([i,j])=>P(cx-1+i,my+j*2,2,2,acc))}
 if(d.bk==1){P(tL+3,shY,2,tH-6,shd(d.bkc,.8));P(tR-5,shY,2,tH-6,shd(d.bkc,.8))}
 if(d.bk==3){for(let k=0;k<10;k++)P(tL+2+k*2.2,shY+k*3,2,2,'#3a2a1a')}
 if(d.bk==2){P(cx-6,shY,12,2,shd(d.bkc,.85))}
 // Arme
 const armTop=shY+1,slY=longSl?handY:noSl?armTop:Math.round(armTop+15*f);
 for(const[X,side]of[[tL-aw-1,0],[tR+1,1]]){
  if(slY>armTop){blk(X,armTop,aw,slY-armTop,top);if(d.top==6){P(X+(side?aw-2:0),armTop,1,slY-armTop,acc);P(X+(side?aw-3:1),armTop,1,slY-armTop,'#f5f5f5')}
   if(d.top==2||d.top==9||d.top==1)P(X,slY-3,aw,3,shd(top,.75))}
  if(slY<handY){blk(X,slY,aw,handY-slY,skin);if(d.tt==2||(d.tt==1&&side==1)){for(let y=slY+2;y<handY-2;y+=3)P(X+1+((y>>1)&1),y,aw-2,1,'#2b3a55');P(X+1,slY+4,2,2,'#7a1f1f')}}
  const hc=d.gv==1?'#1a1a1d':d.gv==2?'#f2f2f2':d.gv==3?'#c0392b':skin;blk(X-(d.gv==3?1:0),handY,aw+(d.gv==3?2:0),d.gv==3?8:6,hc)}
 // Hals
 blk(cx-3,neckY,6,shY-neckY+1,skin);P(cx-3,neckY,6,1,sD);
 if(d.top==1||d.top==9){P(cx-5,shY-1,10,2,shd(top,.8))}
 if(d.nk==1){for(let i=-4;i<=4;i++)P(cx+i,shY+3+Math.round(Math.abs(i)*-.5+3),1,1,'#f1c40f');P(cx-1,shY+7,2,2,'#f1c40f')}
 if(d.nk==2){P(cx-6,neckY+1,12,4,acc===top?shd(top,1.3):acc);P(cx+2,shY,3,10,acc===top?shd(top,1.3):acc)}
 if(d.nk==3){P(cx-1,shY,2,2,acc);P(cx-1,shY+2,2,12,acc);P(cx-2,shY+12,4,3,acc)}
 if(d.nk==4){P(cx-5,neckY+1,10,3,'#c0392b');P(cx-2,neckY+4,4,4,'#c0392b')}
 // Kopf
 const hy=headY;
 if(d.hs==6)blk(cx-15,hy-6,30,22,d.hc);    // Afro hinter dem Kopf
 if(d.hs==7||d.hs==11)blk(cx-12,hy+4,24,24+(d.hs==11?8:4),d.hc);   // langes Haar hinten
 if(d.hs==12){blk(cx-9,hy+16,18,16,d.hc)}
 blk(hx,hy,hw,headH,skin);g.clearRect(hx,hy+headH-1,1,1);g.clearRect(hx+hw-1,hy+headH-1,1,1);P(hx-1,hy+8,1,6,sD);P(hx+hw,hy+8,1,6,sD);   // Ohren
 P(hx+2,hy+headH-2,hw-4,1,sD);
 // Augen, Brauen, Nase, Mund
 const ey=hy+11;for(const ex of[cx-7,cx+3]){P(ex,ey,4,3,'#ffffff');P(ex+1,ey,2,3,d.ec);P(ex+1,ey+1,1,1,'#0b0b0b')}
 const bcl=shd(d.hc==='#ededed'||d.hc==='#f3ecd6'?'#9a8a70':d.hc,.85);
 if(d.eb==0){P(cx-6,ey-2,3,1,bcl);P(cx+3,ey-2,3,1,bcl)}
 if(d.eb==1){P(cx-7,ey-3,4,2,bcl);P(cx+3,ey-3,4,2,bcl)}
 if(d.eb==2){P(cx-6,ey-3,1,1,bcl);P(cx-5,ey-2,2,1,bcl);P(cx+3,ey-2,2,1,bcl);P(cx+5,ey-3,1,1,bcl)}
 if(d.eb==3){P(cx-6,ey-4,3,1,bcl);P(cx+3,ey-4,3,1,bcl)}
 P(cx-1,ey+3,2,3,shd(skin,.85));P(cx-1,ey+5,3,1,shd(skin,.72));
 const my2=hy+19;
 if(d.mo==0)P(cx-2,my2,5,1,'#7a3b32');
 if(d.mo==1){P(cx-3,my2,1,1,'#7a3b32');P(cx-2,my2+1,5,1,'#7a3b32');P(cx+3,my2,1,1,'#7a3b32')}
 if(d.mo==2){P(cx-3,my2,7,2,'#5a1f1a');P(cx-2,my2,5,1,'#ffffff')}
 if(d.mo==3){P(cx-2,my2,5,1,'#7a3b32');P(cx-3,my2+1,1,1,'#7a3b32');P(cx+3,my2+1,1,1,'#7a3b32')}
 if(d.mo==4){P(cx-1,my2-1,3,3,'#4a1410');P(cx,my2,1,1,'#c0392b')}
 if(d.fm==1){for(const[i,j]of[[-6,4],[-4,5],[-7,6],[4,4],[6,5],[5,6]])P(cx+i,ey+j,1,1,shd(skin,.7))}
 if(d.fm==2){P(cx+4,ey-3,1,7,'#b9665a');P(cx+3,ey,3,1,'#b9665a')}
 if(d.fm==3){P(cx-8,ey+4,3,2,'#ff8f8f');P(cx+5,ey+4,3,2,'#ff8f8f')}
 if(d.fm==4){P(cx-6,ey+2,3,1,shd(skin,.72));P(cx+3,ey+2,3,1,shd(skin,.72))}
 // Bart
 const bc=d.bc;
 if(d.bs==1){for(let y=hy+14;y<hy+headH-1;y+=2)for(let x=hx+2;x<hx+hw-2;x+=2)if(((x+y)&3)==0)P(x,y,1,1,shd(bc,.9))}
 if(d.bs==2||d.bs==4||d.bs==5)P(cx-4,my2-2,9,2,bc);
 if(d.bs==3){P(cx-2,my2+2,5,4,bc);P(cx-4,my2-2,9,1,bc)}
 if(d.bs==4){P(hx+1,hy+12,3,10,bc);P(hx+hw-4,hy+12,3,10,bc);P(hx+3,my2+2,hw-6,4,bc);P(cx-1,my2+1,3,1,'#7a3b32')}
 if(d.bs==5){P(hx+1,hy+12,3,10,bc);P(hx+hw-4,hy+12,3,10,bc);blk(hx+3,my2+2,hw-6,12,bc);P(cx-1,my2+1,3,1,'#7a3b32')}
 // Haare vorne / oben
 const hc=d.hc,hcD=shd(hc,.75);
 if(d.hs==1){P(hx,hy,hw,4,hcD);P(hx,hy+4,2,3,hcD);P(hx+hw-2,hy+4,2,3,hcD)}
 if(d.hs==2){blk(hx-1,hy-2,hw+2,6,hc);P(hx-1,hy+4,3,5,hc);P(hx+hw-2,hy+4,3,5,hc)}
 if(d.hs==3){blk(hx-1,hy-2,hw+2,6,hc);P(hx-1,hy+4,4,3,hc);P(hx+hw-3,hy+4,4,5,hc);P(hx+5,hy-2,1,6,hcD)}
 if(d.hs==4){blk(hx-1,hy-1,hw+2,5,hc);for(let k=0;k<6;k++)P(hx+k*4,hy-5+(k&1)*2,3,5,hc)}
 if(d.hs==5){for(let k=0;k<7;k++){P(hx-1+k*3,hy-3+(k&1),4,4,hc);P(hx-1+k*3,hy-1,4,4,hcD)}P(hx-2,hy+2,3,7,hc);P(hx+hw-1,hy+2,3,7,hc)}
 if(d.hs==6){P(hx,hy,hw,3,hc)}
 if(d.hs==7||d.hs==11){blk(hx-2,hy-2,hw+4,6,hc);P(hx-2,hy+4,3,18,hc);P(hx+hw-1,hy+4,3,18,hc);if(d.hs==11)for(let k=0;k<5;k++)P(hx-2+k*5,hy+1,2,8,hcD)}
 if(d.hs==8){blk(hx-1,hy-2,hw+2,6,hc);P(hx-1,hy+4,3,4,hc);P(hx+hw-2,hy+4,3,4,hc);blk(hx+hw,hy+6,3,12,hc)}
 if(d.hs==9){P(hx,hy+1,hw,2,hcD);blk(cx-3,hy-7,6,9,hc)}
 if(d.hs==10){blk(hx-1,hy-2,hw+2,6,hc);blk(cx-4,hy-8,8,7,hc)}
 if(d.hs==12){blk(hx-1,hy-2,hw+2,5,hc);P(hx-1,hy+3,3,4,hc);P(hx+hw-2,hy+3,3,4,hc)}
 if(d.hs==13){P(hx,hy+2,hw,3,hcD);blk(hx+2,hy-4,hw-4,7,hc)}
 // Brillen und Extras im Gesicht
 const gy2=ey-1;
 if(d.gl==1){g.strokeStyle='#222';g.lineWidth=1;g.strokeRect(cx-7.5,gy2+.5,4,3);g.strokeRect(cx+2.5,gy2+.5,4,3);P(cx-3,gy2+1,5,1,'#222')}
 if(d.gl==2){P(cx-8,gy2,6,4,'#1d1d1f');P(cx+2,gy2,6,4,'#1d1d1f');P(cx-7,gy2+1,4,2,'#cfe8ff');P(cx+3,gy2+1,4,2,'#cfe8ff');P(cx-2,gy2+1,4,1,'#1d1d1f')}
 if(d.gl==3){P(cx-8,gy2,16,4,'#0d0d10');P(cx-7,gy2+1,2,1,'#5a6a8a');P(cx+3,gy2+1,2,1,'#5a6a8a')}
 if(d.gl==4){P(hx-1,gy2-1,hw+2,6,'#222');P(cx-8,gy2,16,4,'#ff9f1a');P(cx-7,gy2+1,5,1,'#ffd27a')}
 if(d.ac==1)P(hx-1,hy+14,1,2,'#f1c40f');
 if(d.ac==2){blk(hx+2,ey+3,hw-4,9,d.c2);P(hx,ey+4,2,1,'#ddd');P(hx+hw-2,ey+4,2,1,'#ddd')}
 if(d.ac==3){P(cx+2,ey-1,5,4,'#111');P(hx,ey-3,hw,1,'#111')}
 if(d.ac==4){P(hx-3,hy+8,4,8,'#222');P(hx+hw-1,hy+8,4,8,'#222');P(hx-2,hy-3,hw+4,2,'#222');P(hx-3,hy+10,4,4,d.htc)}
 if(d.ac==5){P(cx+3,my2,6,1,'#f5f5f5');P(cx+9,my2,1,1,'#ff6a00')}
 // Kopfbedeckung
 const hcl=d.htc;
 if(d.hat==1){blk(hx-1,hy-4,hw+2,8,hcl);P(hx-3,hy+3,hw+6,2,shd(hcl,.7));P(cx-1,hy-4,2,1,shd(hcl,1.3))}
 if(d.hat==2){blk(hx-1,hy-4,hw+2,8,hcl);P(cx-3,hy+1,6,2,shd(hcl,.6))}
 if(d.hat==3){blk(hx-1,hy-6,hw+2,10,hcl);P(hx-1,hy+1,hw+2,3,shd(hcl,.75));P(cx-2,hy-8,4,2,shd(hcl,1.2))}
 if(d.hat==4){blk(hx,hy-5,hw,8,hcl);P(hx-4,hy+2,hw+8,3,shd(hcl,.8))}
 if(d.hat==5){P(hx-1,hy+1,hw+2,3,hcl);P(hx-1,hy+2,hw+2,1,shd(hcl,1.25))}
 if(d.hat==6){P(hx-3,hy-3,3,headH+2,top);P(hx+hw,hy-3,3,headH+2,top);blk(hx-3,hy-5,hw+6,6,top);P(hx-1,hy+1,hw+2,1,shd(top,.6))}
 if(d.hat==7){P(hx,hy-6,hw,5,'#f1c40f');for(let k=0;k<5;k++)P(hx+k*4+1,hy-9,2,3,'#f1c40f');P(cx-1,hy-4,2,2,'#e74c3c')}
 if(d.hat==8){blk(hx-1,hy-3,hw+2,6,hcl);for(let k=0;k<6;k++)P(hx+1+k*3,hy-1,1,1,'#ffffff');P(hx+hw,hy+2,4,3,hcl)}
 // Umriss: dunkle Kante um alles
 const im=g.getImageData(0,0,W,H),A=im.data,o=new Uint8ClampedArray(A);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(A[i+3]>0)continue;let n=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<W&&Y<H&&A[((Y*W+X)*4)+3]>0)n++}if(n){o[i]=22;o[i+1]=18;o[i+2]=20;o[i+3]=255}}
 g.putImageData(new ImageData(o,W,H),0,0);
 // Koerperteile fuer die 3D-Figur
 const parts=[{k:'head',r:[cx-16,0,cx+16,neckY+2],p:[cx,neckY+2]},{k:'torso',r:[tL,neckY+2,tR,waist],p:[cx,waist]},
  {k:'arm',s:'L',r:[tL-aw-2,shY,tL,handY+7],p:[tL-aw/2-1,shY+1]},{k:'arm',s:'R',r:[tR,shY,tR+aw+2,handY+7],p:[tR+aw/2+1,shY+1]},
  {k:'leg',s:'L',r:[lx-1,waist,cx,H],p:[lx+lw/2,waist]},{k:'leg',s:'R',r:[cx,waist,rx+lw+1,H],p:[rx+lw/2,waist]}];
 return{c,fig:{w:W,h:H,top:0,bot:H-1,cx,parts},sc:[.84,.9,.96][d.ht]}}
// Entwurf als Sprite-Typ anmelden (einmal pro Entwurf), gibt den Typ zurueck ('u...')
const DZREG={};
function regDesign(s){if(!s)return null;if(DZREG[s])return DZREG[s];let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;const t='u'+h.toString(36),n='dz_'+h.toString(36);
 try{const d=designParse(s),R=drawDesign(d),c=R.c,w=c.width,h2=c.height,mk=()=>{const q=document.createElement('canvas');q.width=w;q.height=h2;return q};
  const fl=mk(),g=fl.getContext('2d');g.drawImage(c,0,0);g.globalCompositeOperation='source-in';g.fillStyle='#fff';g.fillRect(0,0,w,h2);
  const sh={};for(let l=2;l<=8;l++){const q=mk(),gg=q.getContext('2d');gg.drawImage(c,0,0);gg.globalCompositeOperation='source-atop';gg.fillStyle='rgba(0,0,0,'+(1-l/8)+')';gg.fillRect(0,0,w,h2);sh[l]=q}
  const rd=mk(),q2=rd.getContext('2d');q2.drawImage(c,0,0);q2.globalCompositeOperation='source-in';q2.fillStyle='#f22';q2.fillRect(0,0,w,h2);
  RAW[n]=c;IMG[t]={sh,fl,rd,w,h:h2};ST[t]={s:R.sc,w:w/h2,z:0,f:()=>[],img:1,ok:1};SPR[t]=[n,R.sc];if(typeof FIGD!='undefined')FIGD[n]=R.fig}catch(e){console.error(e);return null}
 DZREG[s]=t;return t}

// ---------- Editor-Oberflaeche ----------
let ED=null;
const edEN=()=>typeof LANG!='undefined'&&LANG=='en';
const ED_TABS=[['body','Körper','Body',['bd','ht'],['sk']],['face','Gesicht','Face',['eb','mo','fm','gl'],['ec']],['hair','Haare','Hair',['hs','bs'],['hc','bc']],
 ['head','Kopf','Head',['hat','ac'],['htc']],['top','Oberteil','Top',['top','pat','nk'],['c1','c2']],['legs','Hose & Schuhe','Legs & shoes',['pn','sh'],['pc','scl']],['extra','Extras','Extras',['gv','bk','tt'],['bkc']]];
function edOpen(first){const s=(()=>{try{return localStorage.hfDesign}catch(e){return null}})();ED={d:designParse(s||randomDesign()),tab:0,turn:0,first:!!first};$('ed').classList.add('on');edRender();edDraw()}
function edClose(){$('ed').classList.remove('on');ED=null}
function edDraw(){if(!ED)return;const cv2=$('edPrev'),g=cv2.getContext('2d'),R=drawDesign(ED.d),k=Math.min((cv2.width-20)/R.c.width,(cv2.height-20)/R.c.height)|0||1;
 g.clearRect(0,0,cv2.width,cv2.height);const gr=g.createRadialGradient(cv2.width/2,cv2.height*.55,10,cv2.width/2,cv2.height*.55,cv2.height*.6);gr.addColorStop(0,'rgba(255,140,60,.28)');gr.addColorStop(1,'rgba(255,140,60,0)');g.fillStyle=gr;g.fillRect(0,0,cv2.width,cv2.height);
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(cv2.width/2,cv2.height-12,R.c.width*k*.42,6,0,0,7);g.fill();
 g.imageSmoothingEnabled=false;g.save();g.translate(cv2.width/2,0);if(ED.turn)g.scale(-1,1);g.drawImage(R.c,-R.c.width*k/2,cv2.height-12-R.c.height*k,R.c.width*k,R.c.height*k);g.restore()}
function edRender(){if(!ED)return;const EN=edEN(),T=ED_TABS[ED.tab];
 $('edTabs').innerHTML=ED_TABS.map((t,i)=>'<button class="'+(i==ED.tab?'on':'')+'" data-t="'+i+'">'+(EN?t[2]:t[1])+'</button>').join('');
 let h='';for(const k of T[3]){const o=DZ_OPT[k],L=EN?o[3]:o[2];h+='<div class="edrow"><span>'+(EN?o[1]:o[0])+'</span><div class="edopts">'+L.map((n,i)=>'<button class="'+(ED.d[k]==i?'on':'')+'" data-k="'+k+'" data-v="'+i+'">'+n+'</button>').join('')+'</div></div>';
  if(k=='pat'||k=='top'){if(k=='top'&&ED.d.top!=4&&ED.d.pat!=4)continue;if(k=='pat'&&ED.d.pat!=4)continue;h+='<div class="edrow"><span>'+(EN?'Number':'Nummer')+'</span><div class="edopts"><input type="number" min="0" max="99" id="edNum" value="'+(ED.d.num|0)+'"></div></div>'}}
 for(const k of T[4]){const o=DZ_COLS[k];h+='<div class="edrow"><span>'+(EN?o[1]:o[0])+'</span><div class="edcols">'+o[2].map(c=>'<button class="sw'+(ED.d[k]==c?' on':'')+'" style="background:'+c+'" data-c="'+k+'" data-v="'+c+'" aria-label="'+c+'"></button>').join('')+'<label class="cpick" title="'+(EN?'Any colour':'Eigene Farbe')+'"><input type="color" data-c="'+k+'" value="'+ED.d[k]+'">🎨</label></div></div>'}
 $('edBody').innerHTML=h;
 $('edTabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{ED.tab=+b.dataset.t;edRender()});
 $('edBody').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{ED.d[b.dataset.k]=+b.dataset.v;edRender();edDraw()});
 $('edBody').querySelectorAll('button[data-c]').forEach(b=>b.onclick=()=>{ED.d[b.dataset.c]=b.dataset.v;edRender();edDraw()});
 $('edBody').querySelectorAll('input[type=color]').forEach(b=>b.oninput=()=>{ED.d[b.dataset.c]=b.value;edDraw()});
 const n=$('edNum');if(n)n.oninput=()=>{ED.d.num=Math.max(0,Math.min(99,+n.value|0));edDraw()};
 $('edCancel').style.display=ED.first?'none':''}
function edInit(){$('edRnd').onclick=()=>{ED.d=designParse(randomDesign());edRender();edDraw()};$('edTurn').onclick=()=>{ED.turn^=1;edDraw()};$('edCancel').onclick=edClose;
 $('edSave').onclick=()=>{const s=designStr(ED.d);try{localStorage.hfDesign=s;if(ED.first||!localStorage.hfMyChar)localStorage.hfMyChar='u'}catch(e){}edClose();if(typeof charApply=='function')charApply();if(typeof accSave=='function')try{accSave()}catch(e){}}}
