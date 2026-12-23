import numpy as np,cv2,subprocess
from PIL import Image
R=np.asarray(Image.open('ref2x.png').convert('RGB')).copy();OUT='/tmp/spr2/';import os;os.makedirs(OUT,exist_ok=True)
INK=(62,38,28)
def L(n): return np.asarray(Image.open(f's-{n}.png')).copy()
def save(a,n): Image.fromarray(a.astype(np.uint8)).save(OUT+n+'.png')
def P(pts,ox,oy): return np.array([[(x-ox)*2,(y-oy)*2] for x,y in pts],np.int32)
def line(a,pts,ox,oy,w=3,c=INK):
    p=np.array([[(x-ox)*2*16,(y-oy)*2*16] for x,y in pts],np.int32); cv2.polylines(a,[p],False,c,w,cv2.LINE_AA,4)
def curve(p0,p1,p2,n=14): return [((1-t)**2*p0[0]+2*t*(1-t)*p1[0]+t*t*p2[0],(1-t)**2*p0[1]+2*t*(1-t)*p1[1]+t*t*p2[1]) for t in np.linspace(0,1,n)]
def trim(a):
    ys,xs=np.where(a[...,3]>20); return a[ys.min():ys.max()+1,xs.min():xs.max()+1]
def firm(m,lo=.35,hi=.75): return ((m/255.-lo)/(hi-lo)).clip(0,1)*255
def big(m):
    n,l,st,_=cv2.connectedComponentsWithStats((m>60).astype(np.uint8)); k=1+st[1:,4].argmax(); return np.where(cv2.dilate((l==k).astype(np.uint8),np.ones((3,3)))>0,m,0)
def mk(shape,polys,ox,oy):
    m=np.zeros(shape[:2],np.uint8)
    for p in polys: cv2.fillPoly(m,[P(p,ox,oy)],255)
    return cv2.GaussianBlur(m,(3,3),0)
def ell(cx,cy,rx,ry,a0=0,a1=360,n=50): return [(cx+rx*np.cos(np.radians(t)),cy+ry*np.sin(np.radians(t))) for t in np.linspace(a0,a1,n)]
def mir(im,ax,y0,src):  # copy one side over the other around column ax
    w=im.shape[1]
    for x in range(w):
        o=2*ax-1-x
        if 0<=o<w and ((src=='R' and x<ax) or (src=='L' and x>=ax)): im[y0:,x]=im[y0:,o]
# ---- mortar
a=L('mortar');ox,oy=84,415;rgb=a[...,:3];ax=int((161-ox)*2);y0=(533-oy)*2
old=rgb.copy();mir(rgb,ax,y0-44,'R')
for q in range(44): t=q/44;rgb[y0-44+q]=(old[y0-44+q]*(1-t)+rgb[y0-44+q]*t)
m=firm(a[...,3]);r=[(161,533),(220,533),(216,547),(209,560),(199,576),(196,581),(200,585),(199,595),(188,602),(161,604)]
lo=mk(a.shape,[r+[(322-x,y) for x,y in r[::-1]]],ox,oy);m[y0:]=lo[y0:];a[...,3]=m;save(trim(a),'mortar')
# ---- clay pot
a=L('clay');ox,oy=692,462;rgb=a[...,:3].copy();ax=(758-ox)*2;yc=(541-oy)*2
for y in range(yc,rgb.shape[0]):
    t=(y-yc)/(rgb.shape[0]-yc);rgb[y,:ax]=rgb[yc-1-(y-yc)//4,:ax]*(1-.38*t)
mir(rgb,ax,(507-oy)*2,'L')
m=firm(a[...,3],.12,.4);m[(480-oy)*2:(507-oy)*2,(808-ox)*2:]=0
l=[(712,506),(705,506),(697,508),(698,516),(703,524),(711,530),(709,540),(711,549),(717,557),(728,563),(742,566),(758,567)]
pl=l+[(1516-x,y) for x,y in l[::-1]];lo=mk(a.shape,[pl],ox,oy);y5=(507-oy)*2;m[y5:]=lo[y5:]
m=np.maximum(m,mk(a.shape,[[(789,506),(812,471),(818,471),(818,477),(797,506)]],ox,oy));m[:,(822-ox)*2:]=0
g=np.ascontiguousarray(rgb);line(g,pl[7:-7],ox,oy,4);save(trim(np.dstack([g,big(m)])),'pot')
# ---- larb pot -> raw pork pot for the "wok" gear
a=L('larbpot');ox,oy=706,540;m=firm(a[...,3])
m*=(1-mk(a.shape,[[(700,530),(790,530),(778,552),(745,556),(700,566)]],ox,oy)/255.)
a[...,3]=big(m);save(trim(a),'larbpot')
h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);food=mk(a.shape,[ell(784,578,46,22)],ox,oy)/255.
gr=(h[...,0]>28)&(h[...,0]<95)&(h[...,1]>60);lum=a[...,:3].mean(-1,keepdims=True)/255.
raw=np.array([150,62,58])*(1-lum)+np.array([255,206,196])*lum*1.05
b=a.copy();f=(food*(~gr))[...,None];b[...,:3]=(a[...,:3]*(1-f)+raw.clip(0,255)*f);save(trim(b),'wok')
# ---- steel ice-cream drum
ox,oy=1040,452;a=R[oy*2:606*2,ox*2:1186*2].copy();
y0=(548-oy)*2;a[y0:]=a[y0-14:y0-2].mean(0).astype(np.uint8);a=np.ascontiguousarray(a);line(a,ell(1112.5,584,61,12,0,180),ox,oy,3);line(a,ell(1112.5,588,61,12,0,180),ox,oy,4)
for xx in(1051,1174): line(a,[(xx,520),(xx,588)],ox,oy,4)
m=mk(a.shape,[ell(1112.5,482,63.5,20),[(1049,482),(1176,482),(1177,515),(1174,520),(1174,585)]+ell(1112.5,586,61.5,13,0,180)+[(1051,520),(1048,512)],[(1092,470),(1095,459),(1112,456.500),(1129,459),(1133,475)]],ox,oy)
save(trim(np.dstack([a,m])),'iceM')
# ---- tea glass
ox,oy=1172,472;a=R[oy*2:602*2,ox*2:1312*2].copy();ax=(1222-ox)*2;y0=(507-oy)*2
mir(a,ax,y0,'L')
m=mk(a.shape,[ell(1221,493,37,14),[(1186,497),(1258,497),(1249,580)]+ell(1222,581,27,11,0,180)+[(1195,580)]],ox,oy);save(trim(np.dstack([a,m])),'teaM')
# ---- people
def ink_inpaint(a,polys,ox,oy):
    m=np.zeros(a.shape[:2],np.uint8)
    for p in polys: cv2.fillPoly(m,[P(p,ox,oy)],255)
    return cv2.inpaint(np.ascontiguousarray(a).astype(np.uint8),m,5,cv2.INPAINT_TELEA)
def box(x0,y0,x1,y1): return [(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
def anger(a,x,y,ox,oy):
    for sx,sy in((1,1),(1,-1),(-1,1),(-1,-1)): line(a,curve((x+sx*1.5,y+sy*6),(x+sx*1.5,y+sy*1.5),(x+sx*6,y+sy*1.5)),ox,oy,5,(214,58,44))
def base(n,ox,oy,y1): a=L(n)[:(y1-oy)*2];a[...,3]=big(firm(a[...,3],.3,.7));return a
ppl={}
a=base('girl',196,215,450);ox,oy=196,215;a[(436-oy)*2:,:(208-ox)*2,3]=0;a[(395-oy)*2:,(346-ox)*2:,3]=0
c=np.ascontiguousarray(a[...,:3]);c2=ink_inpaint(c,[box(270,277,296.5,285),box(310.5,277.5,328,285),box(292,317.500,311,328)],ox,oy)
line(c2,curve((273,279.5),(284,281),(295,286)),ox,oy,5);line(c2,curve((312.5,286),(319,281),(326,279)),ox,oy,5);line(c2,curve((295,324),(302,318.5),(308,323.5)),ox,oy,3);anger(c2,322,262,ox,oy)
ppl['girl']=[a,a,np.dstack([c2,a[...,3]])]
a=base('boy',462,262,470);ox,oy=462,262;c=np.ascontiguousarray(a[...,:3])
c1=ink_inpaint(c,[ell(533,360,21,13),box(508,332,524,343),box(541,330,557,341)],ox,oy);c1=np.ascontiguousarray(c1)
skin=c[(347-oy)*2,(533-ox)*2].astype(float);k=cv2.GaussianBlur(mk(a.shape,[ell(533,360,19,11)],ox,oy),(9,9),0)[...,None]/255.;c1=np.ascontiguousarray((c1*(1-k)+skin*k).astype(np.uint8))
def eyes(im):
    for x,y in((516.5,338.5),(549,336.5)):
        cv2.ellipse(im,(int((x-ox)*2),int((y-oy)*2)),(11,12),0,0,360,(255,251,244),-1,cv2.LINE_AA);cv2.ellipse(im,(int((x-ox)*2),int((y-oy)*2)+1),(6,10),0,0,360,(48,30,24),-1,cv2.LINE_AA);cv2.circle(im,(int((x-ox)*2)-2,int((y-oy)*2)-4),3,(255,255,255),-1,cv2.LINE_AA);line(im,curve((x-6.5,y-2),(x,y-9.5),(x+6.500,y-2)),ox,oy,5)
n=c1.copy();eyes(n);line(n,curve((526,358),(533,361.5),(540,357.5)),ox,oy,4)
g=ink_inpaint(c1,[box(505.500,320,524,331),box(541,317,558,328)],ox,oy);g=np.ascontiguousarray(g);eyes(g);line(g,curve((507,323.5),(516,324.5),(523,330)),ox,oy,5);line(g,curve((542.5,328.500),(549,323),(557,321)),ox,oy,5);line(g,curve((526,363),(533,355.5),(540,362)),ox,oy,4);anger(g,548,306,ox,oy)
A=a[...,3];ppl['boy']=[a,np.dstack([n,A]),np.dstack([g,A])]
a=base('trav',676,195,452);ox,oy=676,195;c=np.ascontiguousarray(a[...,:3])
g=ink_inpaint(c,[box(743,262.500,763,270.500),box(777,261.5,797,269),box(757,296,788,304)],ox,oy);g=np.ascontiguousarray(g);line(g,curve((744,264),(754,264.5),(763,271)),ox,oy,6);line(g,curve((777,270.5),(786,264),(795,263)),ox,oy,6);line(g,curve((762,303),(771,297),(780,302)),ox,oy,4);anger(g,799,252,ox,oy)
ppl['trav']=[a,a,np.dstack([g,a[...,3]])]
a=L('grandpa');ox,oy=925,220;c=np.ascontiguousarray(a[...,:3]);m=firm(a[...,3],.3,.7)
fan=ell(1090.5,353.5,37,36);ff=mk(a.shape,[fan],ox,oy);top=np.zeros_like(ff);top[:(371-oy)*2]=255
d=c.copy();cv2.fillPoly(d,[P(fan,ox,oy)],(222,196,140));sh=mk(a.shape,[ell(1101,360,30,32)],ox,oy)[...,None]/255.;
d=(d*(1-.09*sh)).astype(np.uint8);d=np.ascontiguousarray(d)
for t in np.linspace(-172,-8,17): line(d,[(1091+9*np.cos(np.radians(t)),385+9*np.sin(np.radians(t))),(1090.5+34*np.cos(np.radians(t)),353.5+33*np.sin(np.radians(t))+3*0)],ox,oy,2,(168,138,88))
line(d,fan,ox,oy,4);k=(ff&top)[...,None]/255.;c=np.ascontiguousarray((c*(1-k)+d*k).astype(np.uint8))
m[:(345-oy)*2,(1056-ox)*2:]=0;m=np.maximum(m,ff);a=np.dstack([c,big(m)])[:(446-oy)*2]
c=np.ascontiguousarray(a[...,:3]);g=ink_inpaint(c,[box(984.5,273,1003,285),box(1020,272,1039,284)],ox,oy);g=np.ascontiguousarray(g)
for w,col in((13,INK),(8,(172,172,168))): line(g,curve((987,276),(996,276.500),(1003,283)),ox,oy,w,col);line(g,curve((1020.500,283),(1027,276.5),(1037,275)),ox,oy,w,col)
g=ink_inpaint(g,[box(996,315.500,1031,322)],ox,oy);g=np.ascontiguousarray(g);line(g,curve((1003,321),(1013,315.5),(1023,321)),ox,oy,4);anger(g,1034,256,ox,oy)
ppl['grandpa']=[a,a,np.dstack([g,a[...,3]])]
def tint(a,kind,oy):
    a=a.astype(np.uint8);b=a.copy();h=cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2HSV).astype(int);H,S_,V=h[...,0],h[...,1],h[...,2];yy=np.arange(a.shape[0])[:,None]/2+oy
    for what,y0,col in kind:
        if what=='shirt': w=((S_<75)&(V>120)&(yy>y0)).astype(np.float32)
        elif what=='hair': w=((V<105)&(yy<y0)).astype(np.float32)
        else:
            sk=(H>4)&(H<17)&(S_>70)&(S_<175)&(V>120);w=((S_>45)&(yy>y0)&~sk).astype(np.float32);h2=h.copy();h2[...,0]=(H+col)%180;rot=cv2.cvtColor(h2.astype(np.uint8),cv2.COLOR_HSV2RGB);w=cv2.GaussianBlur(w,(3,3),0)[...,None];b[...,:3]=b[...,:3]*(1-w)+rot*w;continue
        w=cv2.GaussianBlur(w,(5,5),0)[...,None]
        b[...,:3]=b[...,:3]*(1-w)+(b[...,:3]*np.array(col) if what=='shirt' else np.minimum(255,b[...,:3]*np.array(col))).clip(0,255)*w
    return b
V=[('girl',[],0),('boy',[],0),('trav',[],0),('grandpa',[],0),
('girl',[('shirt',324,(1,.72,.72)),('hair',300,(1.7,1.25,1.05))],1),('boy',[('shirt',372,(1,.87,.5))],1),('trav',[('hue',312,95),('hair',290,(.62,.62,.68))],1),('grandpa',[('shirt',322,(.62,.72,.92))],1),
('girl',[('shirt',324,(.55,.68,.9))],0),('boy',[('shirt',372,(.62,.86,.72)),('hair',334,(1.6,1.2,1))],0),('trav',[('hue',312,48),('hair',290,(1.5,1.12,.8))],0),('grandpa',[('shirt',322,(.74,.86,.62))],0)]
OY={'girl':215,'boy':262,'trav':195,'grandpa':220}
for i,(n,k,fl) in enumerate(V):
    for md in range(3):
        a=tint(ppl[n][md],k,OY[n]) if k else ppl[n][md];ys,xs=np.where(ppl[n][0][...,3]>40);x0,x1,y0=xs.min(),xs.max(),ys.min();a=a[y0:,x0:x1+1]
        c=np.zeros((500,420,4),np.uint8);
        if a.shape[1]>420: s=420/a.shape[1];a=cv2.resize(a,None,fx=s,fy=s,interpolation=cv2.INTER_AREA)
        h,w=a.shape[:2];h=min(h,500);X=(420-w)//2;c[500-h:,X:X+w]=a[-h:] if a.shape[0]<=500 else a[:h];
        if fl: c=c[:,::-1]
        save(c,f'p{i}-{md}')
# ---- plated food at 4x
F={'tam':(366,172,444,218),'chicken':(364,244,446,292),'rice':(382,316,426,366),'moo':(596,186,680,244),'tea':(612,264,660,340),'larb':(846,172,924,226),'tom':(1092,166,1168,224),'ice':(1098,250,1162,302)}
sheet=np.full((180*2,120*4*2,3),0,np.uint8);pos={}
sheet[:]=R[180*2,372*2]
for i,(n,(x0,y0,x1,y1)) in enumerate(F.items()):
    c=R[y0*2:y1*2,x0*2:x1*2];X,Y=(i%4)*240+8,(i//4)*180+8;sheet[Y:Y+c.shape[0],X:X+c.shape[1]]=c;pos[n]=(X*2,Y*2,c.shape[1]*2,c.shape[0]*2)
Image.fromarray(sheet).save('fs.png');subprocess.run(['/tmp/v/bin/python','-I','up.py','fs.png','fs2.png'],check=True)
Q=np.asarray(Image.open('fs2.png').convert('RGB'))
for n,(x,y,w,h) in pos.items():
    im=Q[y:y+h,x:x+w].copy();mm=np.zeros((h+2,w+2),np.uint8);g=cv2.GaussianBlur(im,(3,3),0)
    for i in range(0,w,6):
        for yy in(0,h-1):
            if not mm[yy+1,i+1] and g[yy,i].min()>215: cv2.floodFill(g,mm,(i,yy),0,(16,)*3,(16,)*3,4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
    for i in range(0,h,6):
        for xx in(0,w-1):
            if not mm[i+1,xx+1] and g[i,xx].min()>215: cv2.floodFill(g,mm,(xx,i),0,(16,)*3,(16,)*3,4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
    m=(255-mm[1:-1,1:-1]);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((5,5)));m=big(cv2.GaussianBlur(cv2.erode(m,np.ones((3,3))),(3,3),0));save(trim(np.dstack([im,m])),'food-'+n)
t=np.asarray(Image.open(OUT+'food-tea.png')).copy();h=cv2.cvtColor(t[...,:3],cv2.COLOR_RGB2HSV).astype(int);w=(h[...,1]>70)&(np.arange(t.shape[0])[:,None]>t.shape[0]*.3);h[...,0]=np.where(w,(h[...,0]-14)%180,h[...,0]);h[...,1]=np.where(w,(h[...,1]*1.12).clip(0,255),h[...,1]);h[...,2]=np.where(w,h[...,2]*.9,h[...,2]);t[...,:3]=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2RGB);save(t,'food-soda')
# ---- grill pieces
def states(a,n):
    save(a,f'grill-{n}-ok');l=(cv2.cvtColor(a[...,:3],cv2.COLOR_RGB2GRAY)/255.)[...,None];l=(l/np.percentile(l[a[...,3]>200],92)).clip(0,1.08)
    dk,md,lt=map(np.array,((120,48,44),(236,150,136),(255,222,210)));c=np.where(l<.5,dk+(md-dk)*l*2,md+(lt-md)*(l*2-1));b=a.copy();b[...,:3]=c.clip(0,255);save(b,f'grill-{n}-raw')
    c=np.array((22,16,15))+np.array((92,74,68))*l**1.5;b=a.copy();b[...,:3]=c.clip(0,255);save(b,f'grill-{n}-burnt')
a=L('gchick');a[...,3]=big(firm(a[...,3],.4,.8));states(trim(a),'chicken')
a=L('gmoo');al=firm(a[...,3],.4,.8);n_,l_,st_,_=cv2.connectedComponentsWithStats((al>60).astype(np.uint8));keep=np.isin(l_,[i for i in range(1,n_) if st_[i,4]>1500]);al=al*keep
c=np.zeros((a.shape[0]+20,a.shape[1],4),np.uint8);sk=np.ascontiguousarray(c.copy())
for i in range(1,n_):
    if st_[i,4]>1500:
        ys,xs=np.where(l_==i);t=ys<ys.min()+30;b_=ys>ys.max()-30;p0=(int(xs[t].mean()),ys.min()+10);p1=(int(xs[b_].mean()),ys.max());dx=(p1[0]-p0[0])/(p1[1]-p0[1]);p2=(int(p1[0]+dx*42),p1[1]+42)
        cv2.line(sk,p0,p2,INK+(255,),13,cv2.LINE_AA);cv2.line(sk,p0,p2,(226,182,120,255),8,cv2.LINE_AA)
H=a.shape[0];k=(al/255.)[...,None];sk[:H]=(np.dstack([a[...,:3],np.full(a.shape[:2],255)])*k+sk[:H]*(1-k)).astype(np.uint8);states(trim(sk),'moo')

# fan icon
a=L('grandpa');save(trim(np.asarray(Image.open(OUT+'p3-0.png'))[165:330,240:400]),'up-fan')
