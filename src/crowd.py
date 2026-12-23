# ลูกค้าใหม่ 8 แบบ ตัดจากภาพตัวอย่างที่ 3
import numpy as np,cv2,subprocess,onnxruntime as rt
from PIL import Image
OUT='/tmp/spr2/';X0,Y0,X1,Y1=230,264,1170,446
Image.open('ref2b.png').convert('RGB').crop((X0*2,Y0*2,X1*2,Y1*2)).save('cr.png');import os
if not os.path.exists('cr4.png'): subprocess.run(['/tmp/v/bin/python','-I','up.py','cr.png','cr4.png'],check=True)
A=np.asarray(Image.open('cr4.png').convert('RGB')).copy();INK=(62,38,28)
PAN={1:(235,265,0),2:(490,275,985),3:(715,265,0),4:(960,275,1000)}
def T(pan,pts): a,b,o=PAN[pan];return np.array([[(a+(x-o)/3.5-X0)*4,(b+y/3.5-Y0)*4] for x,y in pts],np.float32)
def line(im,p,w,c=INK): cv2.polylines(im,[(p*16).astype(np.int32)],False,c,w,cv2.LINE_AA,4)
def curve(p0,p1,p2): t=np.linspace(0,1,14)[:,None];return ((1-t)**2*np.array(p0)+2*t*(1-t)*np.array(p1)+t*t*np.array(p2)).astype(np.float32)
s=rt.InferenceSession('/tmp/dl/seg/isnet-anime.onnx',providers=['CPUExecutionProvider'])
def seg(im):
    h,w,_=im.shape;q=1024/max(h,w);nh,nw=int(h*q),int(w*q);c=np.ones((1024,1024,3),np.float32)*.9;oy,ox=(1024-nh)//2,(1024-nw)//2;c[oy:oy+nh,ox:ox+nw]=cv2.resize(im,(nw,nh))/255.
    o=s.run(None,{s.get_inputs()[0].name:c.transpose(2,0,1)[None]})[0][0,0];return cv2.resize(o[oy:oy+nh,ox:ox+nw],(w,h)).clip(0,1)
C={
'nurse':(1,[[(85,122),(125,75),(200,32),(270,45),(330,95),(322,112),(328,170),(312,240),(290,290),(330,345),(343,420),(392,415),(392,490),(392,635),(20,635),(20,590),(30,500),(28,480),(70,370),(120,345),(170,310),(115,275),(116,225),(136,205),(125,170)]],[((185,178,234,197),(258,162,302,183))],[(214,252,268,286)],.85),
'aunty':(2,[[(1040,270),(1048,200),(1085,150),(1170,126),(1245,140),(1292,215),(1302,300),(1275,365),(1240,375),(1312,403),(1347,450),(1374,550),(1374,610),(985,610),(990,520),(1006,480),(1008,425),(1035,422),(1050,450),(1072,403),(1125,370),(1060,345)]],[((1106,230,1150,249),(1193,230,1234,249))],[(1114,312,1214,368)],.85),
'rider':(2,[[(1480,130),(1508,83),(1590,50),(1672,68),(1716,130),(1708,230),(1678,285),(1760,297),(1808,308),(1812,400),(1814,480),(1820,610),(1408,610),(1400,560),(1412,480),(1433,440),(1463,358),(1518,318),(1558,295),(1512,262),(1488,185)]],[((1524,180,1564,199),(1588,178,1630,199))],[(1554,254,1622,294)],.82),
'police':(3,[[(108,110),(150,58),(205,30),(267,48),(315,120),(294,162),(297,220),(268,242),(264,285),(330,303),(377,340),(402,420),(418,560),(418,635),(52,635),(42,600),(46,450),(63,350),(100,318),(160,288),(153,246),(128,226),(128,180),(143,142)]],[],[(172,232,248,260)],.85),
'doctor':(3,[[(418,100),(448,50),(500,33),(562,53),(592,110),(584,180),(562,215),(545,247),(600,268),(657,308),(642,370),(612,412),(612,445),(566,520),(572,580),(590,605),(592,635),(417,635),(402,430),(374,335),(395,288),(460,260),(468,246),(438,200),(422,160)]],[((443,130,482,147),(512,126,560,145))],[(470,206,530,224)],.85),
'lady':(3,[[(634,235),(655,160),(698,113),(750,98),(822,118),(858,180),(873,240),(853,312),(805,332),(882,368),(908,430),(928,560),(930,635),(636,635),(636,572),(590,577),(562,542),(598,450),(609,408),(645,330),(690,305),(643,294),(636,250)]],[((688,205,728,224),(742,200,790,216))],[(714,283,756,310)],.85),
'couple':(4,[[(1028,130),(1068,88),(1083,43),(1140,28),(1187,48),(1202,78),(1244,95),(1238,117),(1197,140),(1190,200),(1168,225),(1215,243),(1235,275),(1240,300),(1200,330),(1165,430),(1170,470),(1066,470),(1062,430),(1045,372),(1000,330),(1000,250),(1060,215),(1100,212),(1100,192),(1080,184),(1068,164),(1036,158)],[(1201,200),(1213,168),(1250,162),(1262,130),(1300,120),(1345,120),(1385,150),(1390,175),(1430,215),(1425,250),(1398,270),(1393,330),(1422,345),(1440,390),(1452,470),(1160,470),(1163,430),(1190,330),(1232,300),(1240,250),(1203,225)]],[],[(1117,172,1176,204),(1280,266,1332,303)],.8),
'school':(4,[[(1432,170),(1452,118),(1500,103),(1552,123),(1564,180),(1562,240),(1590,275),(1606,330),(1610,385),(1598,475),(1438,475),(1413,360),(1438,288),(1472,265),(1448,232)],[(1624,180),(1648,143),(1700,133),(1748,153),(1762,220),(1759,272),(1724,285),(1763,298),(1763,475),(1622,475),(1600,400),(1612,325),(1628,288),(1662,284),(1628,262),(1620,220)]],[],[(1477,225,1521,251),(1657,247,1696,270)],1.05)}
FORCE={'couple':[[(1046,395),(1062,262),(1108,235),(1180,235),(1212,262),(1200,330),(1170,430),(1185,470),(1068,470)],[(1080,150),(1093,128),(1190,128),(1190,205),(1160,222),(1112,212),(1098,186),(1082,180)]],'school':[[(1632,190),(1660,155),(1700,148),(1745,160),(1750,265),(1712,278),(1680,280),(1632,262),(1628,215)],[(1470,170),(1540,170),(1540,240),(1500,262),(1468,235)]]}
NECK={'nurse':335,'aunty':372,'rider':150,'police':215,'doctor':175,'lady':330,'couple':80,'school':262}
HEAD={'nurse':(322,60),'aunty':(1290,150),'rider':(1700,80),'police':(322,80),'doctor':(592,70),'lady':(858,130),'couple':(1240,70),'school':(1590,130)}
for i,(n,(pan,polys,brows,mouths,sc)) in enumerate(C.items()):
    P=[T(pan,p) for p in polys];al=np.concatenate(P);x0,y0=np.floor(al.min(0)).astype(int).clip(0)-0;x1,y1=np.ceil(al.max(0)).astype(int);x1=min(x1,A.shape[1]);y1=min(y1,A.shape[0]);x0=max(0,x0-12);y0=max(0,y0-12)
    im=A[y0:y1,x0:x1].copy();o=np.array([x0,y0],np.float32);m=np.zeros(im.shape[:2],np.uint8)
    for p in P: cv2.fillPoly(m,[(p-o).astype(np.int32)],255)
    k=(cv2.GaussianBlur(m,(5,5),0)/255.)[...,None];flat=(im*k+np.array([190,205,215])*(1-k)).astype(np.uint8)
    raw=seg(flat);a=((raw-.3)/.4).clip(0,1);inner=cv2.erode(m,np.ones((21,21)))/255.;fo=np.zeros_like(m)
    for f in FORCE.get(n,[]): cv2.fillPoly(fo,[(T(pan,f)-o).astype(np.int32)],255)
    a=np.maximum(np.maximum(a,inner*(raw>.42)),(fo>0)*1.)*(cv2.GaussianBlur(cv2.dilate(m,np.ones((3,3))),(5,5),0)/255.);a=(a*255).astype(np.uint8)
    dk=im.astype(int)@np.array([.3,.59,.11])<118;dk=cv2.dilate(dk.astype(np.uint8),np.ones((3,3),np.uint8))>0;ny=int((T(pan,[(0,NECK[n])])-o)[0][1]);out=(m==0).astype(np.uint8);K=cv2.getStructuringElement(cv2.MORPH_CROSS,(3,3))
    pas=((~dk)&(fo==0)&(np.arange(m.shape[0])[:,None]<ny)).astype(np.uint8);cur=cv2.dilate(out,K)&pas|out
    for _ in range(26): cur=(cv2.dilate(cur,K)&pas)|cur
    cur=cv2.dilate(cur,np.ones((3,3),np.uint8))&((np.arange(m.shape[0])[:,None]<ny)|(m==0)).astype(np.uint8)
    a=(a*(1-cv2.GaussianBlur((cur*255).astype(np.uint8),(3,3),0)/255.)).astype(np.uint8)
    nl,l,st,_=cv2.connectedComponentsWithStats((a>60).astype(np.uint8));a=np.where(np.isin(l,[q for q in range(1,nl) if st[q,4]>4000])|(cv2.dilate((l>0).astype(np.uint8),np.ones((3,3)))>0)&(a>0),a,0).astype(np.uint8)
    pad=70 if n=='doctor' else 0
    if n=='rider':
        for b in[(1618,396,1674,446),(1758,410,1800,454)]:
            q=T(pan,[(b[0],b[1]),(b[2],b[3])])-o;x,y,X,Y=[int(v) for v in(*q[0],*q[1])];h=im[y:Y,x:X].astype(int);w=((h.min(-1)>150)).astype(np.uint8);w=cv2.dilate(w,np.ones((9,9)));mm=np.zeros(im.shape[:2],np.uint8);mm[y:Y,x:X]=w;im=cv2.inpaint(im,mm,7,cv2.INPAINT_TELEA)
        h=cv2.cvtColor(im,cv2.COLOR_RGB2HSV).astype(int);g=(h[...,0]>32)&(h[...,0]<95)&(h[...,1]>45);h[...,0]=np.where(g,(h[...,0]+48)%180,h[...,0]);im=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2RGB)
    if n=='doctor':
        H,W=im.shape[:2];big=np.zeros((H,W+2*pad,4),np.uint8);c=np.zeros((H,W+2*pad,3),np.uint8);mk=np.zeros((H,W+2*pad),np.uint8)
        off=np.array([pad,0],np.float32);L=T(pan,[(400,288),(374,330),(355,420),(343,520),(338,640),(425,640),(420,430)])-o+off;Rr=T(pan,[(620,275),(657,308),(680,400),(692,520),(696,640),(560,640),(560,500),(610,410)])-o+off
        for p in(L,Rr): cv2.fillPoly(c,[p.astype(np.int32)],(240,238,236));cv2.fillPoly(mk,[p.astype(np.int32)],255)
        for q in([(400,288),(374,330),(355,420),(343,520),(338,640)],[(620,275),(657,308),(680,400),(692,520),(696,640)]): line(c,T(pan,q)-o+off,6)
        for q in([(396,470),(398,560),(394,640)],[(628,440),(640,540),(638,640)]): line(c,T(pan,q)-o+off,4)
        line(c,T(pan,[(370,430),(384,442)])-o+off,3,(190,184,190));line(c,T(pan,[(664,440),(650,456)])-o+off,3,(190,184,190))
        ka=(a/255.)[...,None];c[:,pad:pad+W]=(im*ka+c[:,pad:pad+W]*(1-ka));mk[:,pad:pad+W]=np.maximum(mk[:,pad:pad+W],a);im,a=c,mk;o=o-off
    def fin(im):
        g=np.dstack([im,a]);ys,xs=np.where(a>40);g=g[ys.min():,xs.min():xs.max()+1];f=min(sc,412/g.shape[1]);pm=g.astype(np.float32);pm[...,:3]*=pm[...,3:]/255;pm=cv2.resize(pm,None,fx=f,fy=f,interpolation=cv2.INTER_AREA);pm[...,:3]/=np.maximum(pm[...,3:],1)/255;g=pm.clip(0,255).astype(np.uint8);h=min(560,g.shape[0]);c=np.zeros((560,420,4),np.uint8);x=(420-g.shape[1])//2;c[560-h:,x:x+g.shape[1]]=g[:h];return c
    ang=im.copy();mm=np.zeros(im.shape[:2],np.uint8)
    for b in [q for t in brows for q in t]: q=(T(pan,[(b[0],b[1]),(b[2],b[3])])-o).astype(int);mm[q[0][1]:q[1][1],q[0][0]:q[1][0]]=255
    ang=np.ascontiguousarray(cv2.inpaint(np.ascontiguousarray(ang),mm,7,cv2.INPAINT_TELEA));bl_=ang.copy()
    for b in mouths:
        q=T(pan,[((b[0]+b[2])/2,(b[1]+b[3])/2),((b[0]+b[2])/2,b[1]-3)])-o;c_=q[0].astype(int);r_=(int((b[2]-b[0])/3.5*2),int((b[3]-b[1])/3.5*2));rg=ang[int(q[1][1])-6:int(q[1][1])+2*r_[1]+6,c_[0]-r_[0]-6:c_[0]+r_[0]+6].reshape(-1,3);sk=np.percentile(rg[rg.sum(1)>np.percentile(rg.sum(1),35)],50,axis=0);e=np.zeros(im.shape[:2],np.uint8);cv2.ellipse(e,(int(c_[0]),int(c_[1])),r_,0,0,360,255,-1);e=cv2.GaussianBlur(e,(0,0),2.2)[...,None]/255.;ang=np.ascontiguousarray((ang*(1-e)+sk*e).astype(np.uint8))
    bl_=cv2.GaussianBlur(ang,(0,0),7);k_=cv2.GaussianBlur(mm,(0,0),3)[...,None]/255.;ang=np.ascontiguousarray((ang*(1-k_)+bl_*k_).astype(np.uint8));F=lambda *p:T(pan,p)-o
    for bl,br in brows:
        c=F((bl[0]+2,bl[1]+1),((bl[0]+bl[2])/2,bl[1]+5),(bl[2]+1,bl[3]+3));line(ang,curve(*c),7);c=F((br[0]-1,br[3]+3),((br[0]+br[2])/2,br[1]+5),(br[2]-2,br[1]+1));line(ang,curve(*c),7)
    for b in mouths: w=(b[2]-b[0]);cx=(b[0]+b[2])/2;cy=(b[1]+b[3])/2;d=min(18,w*.28);line(ang,curve(*F((cx-d,cy+5),(cx,cy-7),(cx+d,cy+5))),5,(120,40,34) if n!='lady' else (190,40,44))
    hx,hy=HEAD[n]
    for sx,sy in((1,1),(1,-1),(-1,1),(-1,-1)): line(ang,curve(*F((hx+sx*4,hy+sy*16),(hx+sx*4,hy+sy*4),(hx+sx*16,hy+sy*4))),8,(214,58,44))
    ys,xs=np.where(cv2.dilate(((ang!=im).any(-1)&(a<40)).astype(np.uint8),np.ones((3,3)))>0)
    for md,v in((0,im),(1,im)): Image.fromarray(fin(v)).save(f'{OUT}p{12+i}-{md}.png')
    a0=a.copy();h=np.array(F((hx,hy))[0]).astype(int);cv2.circle(a,(int(h[0]),int(h[1])),1,255,-1);red=(ang[...,0].astype(int)-ang[...,1]>120)&(ang[...,1]<75);yy,xx=np.mgrid[:a.shape[0],:a.shape[1]];a[red&(abs(xx-h[0])<24)&(abs(yy-h[1])<24)]=255
    Image.fromarray(fin(ang)).save(f'{OUT}p{12+i}-2.png');a[:]=a0
o=Image.new('RGB',(1720,1160),(150,185,170))
for i in range(16):
    m=Image.open(f'{OUT}p{12+i//2}-{(i%2)*2}.png').resize((212,283));o.paste(m,((i%8)*215,(i//8)*290),m)
m=Image.open(OUT+'p18-0.png');o.paste(m,(0,590),m);m=Image.open(OUT+'p13-2.png');o.paste(m,(430,590),m);m=Image.open(OUT+'p16-0.png');o.paste(m,(860,590),m);m=Image.open(OUT+'p19-0.png');o.paste(m,(1290,590),m)
o.save('/tmp/t/S.png')
