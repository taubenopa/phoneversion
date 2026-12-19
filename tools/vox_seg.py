# Zerlegt die Pixel-Sprites automatisch in Koerperteile (Kopf, Rumpf, Arme, Beine) und schreibt js/figdata.js
import json,sys,os
from PIL import Image,ImageDraw
import numpy as np
SP='/home/claude/phoneversion/assets/sprites/'
NAMES=['werwlf','eurojunkie','adam','youngcola','jxhn2k','lilm','npc1','npc2','npc3','drachenlord','sehrjamal','jermaine','raphael','slime','taubenopa','kerimsi','sh1no','saesix','joshie','souf','muro','cinko','wiktor12a']
OV=json.load(open(os.path.join(os.path.dirname(__file__),'vox_over.json'))) if os.path.exists(os.path.join(os.path.dirname(__file__),'vox_over.json')) else {}
def runs(row):
    r=[];s=None
    for i,v in enumerate(row):
        if v and s is None:s=i
        if not v and s is not None:r.append((s,i-1));s=None
    if s is not None:r.append((s,len(row)-1))
    return r
def seg(name):
    im=Image.open(SP+name+'.png').convert('RGBA');a=np.array(im);H,W=a.shape[:2];A=a[:,:,3]>40
    rows=[np.where(A[y])[0] for y in range(H)];ys=[y for y in range(H) if len(rows[y])];top,bot=ys[0],ys[-1];hh=bot-top+1
    o=OV.get(name,{})
    wid=[(rows[y].max()-rows[y].min()+1) if len(rows[y]) else 0 for y in range(H)]
    # Hals: schmalste Zeile zwischen 12% und 32% der Hoehe
    lo,hi=top+int(hh*.12),top+int(hh*.34)
    neck=o.get('neck',min(range(lo,hi),key=lambda y:(wid[y],-y)))
    # Schritt: erste Zeile ab 45%, ab der zwei Laeufe getrennt bleiben
    cx=int(np.median(np.concatenate([rows[y] for y in range(neck,bot) if len(rows[y])])))
    crotch=None
    for y in range(top+int(hh*.45),bot-3):
        ok=True
        for yy in range(y,min(bot,y+4)):
            rr=[r for r in runs(A[yy]) if r[1]-r[0]>=1]
            # zwei Laeufe links und rechts der Mitte
            if not(any(r[1]<cx+2 and r[0]<cx for r in rr) and any(r[0]>cx-2 and r[1]>cx for r in rr) and not any(r[0]<cx-1 and r[1]>cx+1 for r in rr)):ok=False;break
        if ok:crotch=y;break
    if crotch is None or crotch>top+int(hh*.68):crotch=top+int(hh*.6)
    crotch=o.get('crotch',crotch)
    # Rumpf-Kern: Medianbreite des Laufs durch die Mitte in den unteren Rumpfzeilen
    L=[];R=[]
    for y in range(neck+int((crotch-neck)*.45),crotch):
        for r in runs(A[y]):
            if r[0]<=cx<=r[1]:L.append(r[0]);R.append(r[1])
    cl=int(np.percentile(L,60)) if L else cx-4;cr=int(np.percentile(R,40)) if R else cx+4
    cl=o.get('cl',cl);cr=o.get('cr',cr)
    sh=neck+max(1,int((crotch-neck)*.08))   # Schulter
    parts=[]
    hx=[x for y in range(top,neck) for x in rows[y]];parts.append(dict(k='head',r=[min(hx),top,max(hx)+1,neck],p=[(min(hx)+max(hx)+1)/2,neck]))
    tx=[x for y in range(neck,crotch) for x in rows[y] if cl<=x<=cr]
    parts.append(dict(k='torso',r=[cl,neck,cr+1,crotch],p=[(cl+cr+1)/2,crotch]))
    abot=min(bot,crotch+int(hh*.16))
    for side,cond in(('L',lambda x:x<cl),('R',lambda x:x>cr)):
        px=[(x,y) for y in range(sh,abot) for x in rows[y] if cond(x)]
        if len(px)<12:continue
        xs=[q[0] for q in px];yy=[q[1] for q in px]
        x0,x1=int(np.percentile(xs,8)),int(np.percentile(xs,92))+1
        if side=='L':x1=cl
        else:x0=cr+1
        if x1-x0<2:continue
        parts.append(dict(k='arm',s=side,r=[x0,min(min(yy),sh),x1,max(yy)+1],p=[(x0+x1)/2,sh+1]))
    lx=[x for y in range(crotch,bot+1) for x in rows[y]];l0,l1=min(lx),max(lx)+1;mid=o.get('mid',cx)
    parts.append(dict(k='leg',s='L',r=[l0,crotch,mid,bot+1],p=[(l0+mid)/2,crotch]))
    parts.append(dict(k='leg',s='R',r=[mid,crotch,l1,bot+1],p=[(mid+l1)/2,crotch]))
    if o.get('rigid'):   # schraege Pose: Oberkoerper steif, nur Beine
        ux=[x for y in range(top,crotch) for x in rows[y]]
        parts=[p for p in parts if p['k']=='leg']+[dict(k='torso',r=[min(ux),top,max(ux)+1,crotch],p=[(min(ux)+max(ux)+1)/2,crotch])]
    return dict(w=W,h=H,top=top,bot=bot,cx=cx,parts=parts)
D={}
for n in NAMES:
    if os.path.exists(SP+n+'.png'):D[n]=seg(n)
open('/home/claude/phoneversion/js/figdata.js','w').write('// automatisch erzeugt (tools/vox/seg.py): Koerperteile je Sprite in Bildpixeln\nconst FIGD='+json.dumps(D,separators=(',',':'),default=lambda v:v.item() if hasattr(v,'item') else float(v))+';\n')
# Vorschau
ims=[]
for n,d in D.items():
    im=Image.open(SP+n+'.png').convert('RGBA');S=3;big=Image.new('RGBA',(im.width*S,im.height*S),(70,70,70,255));big.alpha_composite(im.resize((im.width*S,im.height*S),Image.NEAREST));g=ImageDraw.Draw(big)
    C={'head':(255,255,0),'torso':(0,255,255),'arm':(255,0,255),'leg':(0,255,0)}
    for p in d['parts']:r=p['r'];g.rectangle([r[0]*S,r[1]*S,r[2]*S-1,r[3]*S-1],outline=C[p['k']]);g.ellipse([p['p'][0]*S-3,p['p'][1]*S-3,p['p'][0]*S+3,p['p'][1]*S+3],fill=(255,0,0))
    g.text((2,2),n,fill=(255,255,255));ims.append(big)
Hh=max(i.height for i in ims);row=[];sheet=[];x=0
cols=8
for k in range(0,len(ims),cols):
    grp=ims[k:k+cols];w=sum(i.width for i in grp)+5*len(grp);h=max(i.height for i in grp);s=Image.new('RGB',(w,h),(40,40,40));xx=0
    for i in grp:s.paste(i,(xx,0));xx+=i.width+5
    sheet.append(s)
W=max(s.width for s in sheet);T=Image.new('RGB',(W,sum(s.height for s in sheet)+10*len(sheet)),(20,20,20));yy=0
for s in sheet:T.paste(s,(0,yy));yy+=s.height+10
T.save('/tmp/seg.png');print(len(D),'Figuren', T.size)
