# Lấy khung hình từ phim đã xuất thành tờ ảnh nhỏ.  python work/soi-phim.py phim.mp4 ra "giây giây ..."
import sys,subprocess,io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
f,o,ts=sys.argv[1],sys.argv[2],[float(x) for x in sys.argv[3].split()]
def g(t):
    b=subprocess.run(['ffmpeg','-v','error','-ss',str(t),'-i',f,'-frames:v','1','-vf','scale=480:-2','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout
    i=Image.open(io.BytesIO(b)).convert('RGB');ImageDraw.Draw(i).text((4,4),f'{t:.1f}',fill=(255,255,0),stroke_width=2,stroke_fill=0);return i
with ThreadPoolExecutor(6) as p:im=list(p.map(g,ts))
for k in range(0,len(im),12):
    s=Image.new('RGB',(1440,1080));[s.paste(x,((j%3)*480,j//3*270)) for j,x in enumerate(im[k:k+12])]
    q=70
    while 1:
        n=f'{o}-{k//12}.jpg';s.save(n,quality=q)
        import os
        if os.path.getsize(n)<95000 or q<30:break
        q-=8
    print(n,os.path.getsize(n)//1000,q)
