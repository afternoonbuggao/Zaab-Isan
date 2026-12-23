import numpy as np,onnxruntime as rt,cv2
from PIL import Image
R=np.asarray(Image.open('ref2x.png').convert('RGB'))
S={k:rt.InferenceSession(f'/tmp/dl/seg/isnet-{k}.onnx',providers=['CPUExecutionProvider']) for k in('anime','general-use')}
def seg(im,k):
    h,w,_=im.shape;s=1024/max(h,w);nh,nw=int(h*s),int(w*s);c=np.zeros((1024,1024,3),np.float32);oy,ox=(1024-nh)//2,(1024-nw)//2
    c[oy:oy+nh,ox:ox+nw]=cv2.resize(im,(nw,nh))/255.
    c=c if k=='anime' else c-.5
    o=S[k].run(None,{S[k].get_inputs()[0].name:c.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]
    if k!='anime': o=(o-o.min())/(o.max()-o.min())
    return cv2.resize(o[oy:oy+nh,ox:ox+nw],(w,h)).clip(0,1)
B={'girl':(196,215,362,500,'anime'),'boy':(462,262,606,500,'anime'),'trav':(676,195,870,478,'anime'),'grandpa':(925,220,1140,460,'anime'),
'mortar':(84,415,230,612,'general-use'),'clay':(692,462,836,566,'general-use'),'larbpot':(706,540,858,646,'general-use'),'steel':(1040,452,1186,606,'general-use'),'teaglass':(1172,472,1312,602,'general-use'),
'gchick':(560,508,680,608,'general-use'),'gmoo':(412,522,560,628,'general-use')}
F={'tam':(366,172,444,218),'chicken':(364,244,446,292),'rice':(382,316,426,366),'moo':(596,186,680,244),'tea':(612,264,660,340),'larb':(846,172,924,226),'tom':(1092,166,1168,222),'ice':(1098,250,1162,302)}
out={}
for n,(a,b,c,d,k) in B.items():
    im=R[b*2:d*2,a*2:c*2];m=seg(im,k);Image.fromarray(np.dstack([im,(m*255).astype(np.uint8)])).save(f's-{n}.png')
for n,(a,b,c,d) in F.items():
    im=R[b*2:d*2,a*2:c*2].copy();h,w,_=im.shape;bg=np.median(im[:3].reshape(-1,3),0)
    m=np.zeros((h+2,w+2),np.uint8);g=im.copy()
    for p in[(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(0,h//2),(w-1,h//2)]:
        if not m[p[1]+1,p[0]+1]: cv2.floodFill(g,m,p,0,(7,)*3,(7,)*3,4|cv2.FLOODFILL_MASK_ONLY|cv2.FLOODFILL_FIXED_RANGE|(255<<8))
    a_=255-m[1:-1,1:-1];n_,l,st,_=cv2.connectedComponentsWithStats((a_>0).astype(np.uint8));a_=np.where(l==1+st[1:,4].argmax(),255,0).astype(np.uint8)
    a_=cv2.GaussianBlur(cv2.erode(a_,np.ones((2,2))),(3,3),0);Image.fromarray(np.dstack([im,a_])).save(f's-f-{n}.png')
