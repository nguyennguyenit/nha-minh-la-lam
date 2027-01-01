# Nghe riêng từng câu đáng ngờ:  TAP=tap-2 python work/nghe-rieng.py L7 W10
import sys,os;sys.path.insert(0,'.');import chon_tap,numpy as np
from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=8)
fir=np.sinc(np.arange(-48,49)/3)*np.hamming(97);fir/=fir.sum()
for i in sys.argv[1:]:
    a=np.load(f'audio/{i}.npy');x=np.pad(np.convolve(a,fir,'same')[::3].astype(np.float32),(8000,8000))
    s,_=m.transcribe(x,language='vi',word_timestamps=True,beam_size=5,condition_on_previous_text=False)
    n=2400;e=[np.sqrt(np.mean(a[k:k+n]**2)) for k in range(0,len(a),n)];mx=max(e)
    print(i,round(len(a)/48000,2),' '.join(f'{w.word.strip()}@{w.start-.5:.2f}' for g in s for w in g.words),'|',''.join(' .:-=+*#'[min(7,int(v/mx*8))] for v in e),flush=True)
