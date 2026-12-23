# สวมเครื่องแต่งกายให้สไปรต์ลูกค้า -> บอสและลูกค้าพิเศษ
from PIL import Image
import os
S='/tmp/spr2/';X='/tmp/spr/x-';I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img')
# จุดอ้างอิงหัวในกรอบ 420x500 (ก่อนพลิก): กลางหัว x, ยอดหัว y, ตา y, กว้างหัว, คอ y
H={0:(234,68,190,165,268),1:(200,124,236,172,300),2:(207,24,150,185,214),3:(180,80,193,168,268)}
FL={4,5,6,7}
def acc(c,n,cx,cy,w,rot=0):
    a=Image.open(f'{X}{n}.png').convert('RGBA');a=a.resize((int(w),int(w*a.height/a.width)),Image.LANCZOS).rotate(rot,Image.BICUBIC,expand=True);c.alpha_composite(a,(max(0,int(cx-a.width/2)),max(0,int(cy-a.height/2))))
def make(name,p,items):
    b=p%4;cx,top,eye,hw,neck=H[b]
    if p in FL: cx=420-cx
    for m in range(3):
        src=Image.open(f'{S}p{p}-{m}.png').convert('RGBA');c=Image.new('RGBA',(420,560));c.alpha_composite(src,(0,60))
        for n,k in items:
            y=60
            if n=='chef': acc(c,n,cx,y+top+2,hw*1.02)
            elif n in('capY','capR'): acc(c,n,cx,y+top+24,hw*1.06)
            elif n=='captain': acc(c,n,cx,y+top+18,hw*1.12)
            elif n=='beanie': acc(c,n,cx,y+top+22,hw*1.06)
            elif n=='beret': acc(c,n,cx-10,y+top+18,hw*1.12,8)
            elif n=='straw': acc(c,n,cx,y+top+22,hw*1.45)
            elif n=='band': acc(c,n,cx,y+eye-(46 if b==1 else 54),hw*.99)
            elif n=='shades': acc(c,n,cx+(8 if b==0 else 0),y+eye+2,hw*.74)
            elif n=='garland': acc(c,n,cx,y+neck+75,hw*.86)
            elif n=='medal': acc(c,n,cx-(62 if p not in FL else -62),y+neck+95,78)
            elif n in('flag','mic','phone'): acc(c,n,k[0],k[1],k[2],k[3] if len(k)>3 else 0)
        c.save(f'{I}/{name}-{m}.webp',quality=86,method=5)
make('boss0',3,[('band',0),('medal',0)]);make('boss1',4,[('capR',0),('flag',(335,345,92))]);make('boss2',1,[('band',0),('medal',0)]);make('boss3',6,[('chef',0)])
make('boss4',8,[('straw',0),('garland',0)]);make('boss5',7,[('beanie',0)]);make('boss6',2,[('beret',0),('shades',0)]);make('boss7',11,[('captain',0)])
make('rev',0,[('shades',0),('phone',(120,400,64,10))]);make('old',3,[('garland',0)])
for i,p in enumerate((0,1,2,3)): make(f'tour{i}',p,[('capY',0)])
for n in('cat','truck'):
    m=Image.open(f'{X}{n}.png');m.save(f'{I}/{n}.webp',quality=86)
o=Image.new('RGB',(1750,1000),(150,185,170));L=[f'boss{i}' for i in range(8)]+['rev','old']+[f'tour{i}' for i in range(4)]
for i,n in enumerate(L):
    m=Image.open(f'{I}/{n}-{[0,2,1][i%3]}.webp').resize((245,327));o.paste(m,((i%7)*250,(i//7)*335),m)
for i,n in enumerate(('cat','truck')): m=Image.open(f'{I}/{n}.webp');o.paste(m,(i*400,690),m)
o.save('/tmp/t/S.png')
