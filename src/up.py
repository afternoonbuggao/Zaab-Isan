import sys,numpy as np,onnxruntime as rt
from PIL import Image
s=rt.InferenceSession('/tmp/dl/sr/m/noise1_scale2x.onnx',providers=['CPUExecutionProvider'])
im=np.asarray(Image.open(sys.argv[1]).convert('RGB'));T=256
o=s.run(None,{s.get_inputs()[0].name:np.zeros((1,3,T,T),np.float32)})[0];off=(T*2-o.shape[2])//4;st=T-2*off;print(o.shape,off)
H,W,_=im.shape;ny=-(-H//st);nx=-(-W//st);p=np.pad(im,((off,ny*st-H+off),(off,nx*st-W+off),(0,0)),'edge')
out=np.zeros((ny*st*2,nx*st*2,3),np.uint8)
for y in range(ny):
  for x in range(nx):
    t=p[y*st:y*st+T,x*st:x*st+T].transpose(2,0,1)[None].astype(np.float32)/255
    r=s.run(None,{s.get_inputs()[0].name:t})[0][0].clip(0,1);out[y*st*2:(y+1)*st*2,x*st*2:(x+1)*st*2]=(r.transpose(1,2,0)*255+.5).astype(np.uint8)
Image.fromarray(out[:H*2,:W*2]).save(sys.argv[2])
