# รวมภาพเป็น webp ลงโฟลเดอร์ img
from PIL import Image
import glob,os
I=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img')
def w(src,name,mx,q=86):
    m=Image.open(src);m=m.convert('RGBA' if m.mode in('RGBA','P') else 'RGB');m.thumbnail(mx,Image.LANCZOS);m.save(f'{I}/{name}.webp',quality=q,method=5)
for k in 'lotus,khmer,ayut,arun,float,doi,phuket,sea'.split(','):
    m=Image.open(f'/tmp/bg/{k}.png').convert('RGB');m.save(f'{I}/bg-{k}.webp',quality=82,method=5);m.resize((640,400),Image.LANCZOS).save(f'{I}/th-{k}.webp',quality=80)
Image.open('/tmp/bg/wood.png').convert('RGB').resize((1200,750)).save(f'{I}/wood.webp',quality=78)
Image.open('/tmp/bg/awning.png').crop((0,0,1600,120)).save(f'{I}/awning.webp',quality=88)
for f in glob.glob('/tmp/spr2/*.png'): w(f,os.path.basename(f)[:-4],(420,500) if os.path.basename(f)[0]=='p' and '-' in f[-7:] else (300,300))
for f in ['food-sausage','food-fish']+[f'grill-{k}-{s}' for k in('sausage','fish') for s in('raw','ok','burnt')]+['up-fire','up-price']: w(f'/tmp/spr/{f}.png',f,(300,300))
