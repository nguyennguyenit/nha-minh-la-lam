# Nghe và đo quãng lặng của các mảnh thu thử: python work/nghe-thu-manh.py tệp...
import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=8)
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    e=np.array([np.sqrt(np.mean(a[k:k+800]**2)) for k in range(0,len(a),800)]);s,_=m.transcribe(np.concatenate([np.zeros(8000,np.float32),a,np.zeros(8000,np.float32)]),language='vi',beam_size=2)
    print(f.split('/')[-1],''.join('#' if x>e.max()*.12 else '.' for x in e),'|',' '.join(x.text for x in s))
