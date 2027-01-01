# Đo từng mảnh giọng ghép: độ dài và đường to nhỏ, 10 ms một ô.  python work/do-manh.py mẫu-glob ...
import sys,glob,subprocess,numpy as np
for q in sys.argv[1:]:
    for f in sorted(glob.glob(q)):
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32);n=960
        e=[np.sqrt(np.mean(a[k:k+n]**2)) for k in range(0,len(a)-n,n)];m=max(e);print(f.split('\\')[-1].split('/')[-1],round(len(a)/48000,2),''.join(' .:-=+*#'[min(7,int(v/m*8))] for v in e))
