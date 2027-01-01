# Cắt tờ ảnh cảnh thành tờ nhỏ 10 cảnh, nhẹ để xem.  python work/chia-to.py 0 1 ...
import sys,os
from PIL import Image
for n in sys.argv[1:]:
    d=os.environ['TAP']+'/work/';I=Image.open(f'{d}to-{n}.jpg');h=I.height//6 if I.height>1100 else 214;h=round(380*9/16)
    for k in range((I.height+2*h-1)//(2*h)):
        p=f'{d}xem-{n}{"abc"[k]}.jpg';I.crop((0,k*2*h,I.width,min(I.height,(k+1)*2*h))).resize((1500,round(1500/I.width*min(2*h,I.height-k*2*h)))).save(p,quality=68);print(p,os.path.getsize(p)//1024)
