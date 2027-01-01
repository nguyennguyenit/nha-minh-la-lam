# Ghép bản nghe thử giọng quản đốc và giọng bé tí từ các câu đã qua make-voices.py.
import numpy as np,subprocess,os
D='tap-4/thu-giong/';S=[('QUẢN ĐỐC: GIỌNG 1','Mạnh Dũng',901,('K2','K3')),('QUẢN ĐỐC: GIỌNG 2','Anh Khôi',902,('K2','K3')),('QUẢN ĐỐC: GIỌNG 3','Trung Caha',903,('K2','K3')),('MẸ LÚC BÉ TÍ','Con ơi… mở cửa cho mẹ với.',901,('H3',)),('TUẤN LÚC BÉ TÍ','Mẹ ơi! Mẹ ơi, con làm sao thế này?',901,('B5',)),('QUÁT MẠNH, RỒI NÓI NHỎ','Đã qua khâu thu thật của tập',901,('A4','L11'))]
sil=lambda s:np.zeros(int(s*48000),np.float32);t=0;out=[];vf=[];F="fontfile='C\\:/Windows/Fonts/arialbd.ttf'"
for i,(h,l,n,ids) in enumerate(S):
    x=np.concatenate([sil(.8)]+[y for k in ids for y in(np.load(f'{D}ra/cau/tap-{n}/{k}.npy'),sil(.5))]+[sil(.5)]);d=len(x)/48000
    for j,(s,y,z) in enumerate(((h,380,72),(l,520,44))):
        p=f'{D}ra/q{i}-{j}.txt';open(p,'w',encoding='utf-8').write(s);vf.append(f"drawtext={F}:textfile='{p}':fontsize={z}:fontcolor=white:x=(w-tw)/2:y={y}:enable='between(t,{t:.3f},{t+d-.001:.3f})'")
    out.append(x);t+=d;print(h,f'{d:.1f}s')
subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-i',f'color=0x2b2f4a:s=1280x960:r=15:d={t}','-f','f32le','-ar','48000','-ac','1','-i','-','-vf',','.join(vf),'-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',D+'nghe-quan-doc-v1.mp4'],input=np.concatenate(out).astype(np.float32).tobytes(),check=True);print(f'{t:.1f}s')
