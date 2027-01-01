# Nghe riêng từng câu, không ghép chung: python work/nghe-cau.py tap-3 M18 L10
import sys,numpy as np;from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=12);f=np.sinc(np.arange(-48,49)/3)*np.hamming(97);f/=f.sum()
for i in sys.argv[2:]:
    a=np.load(f'{sys.argv[1]}/audio/{i}.npy');x=np.concatenate([np.zeros(6000),np.convolve(a,f,'same')[::3],np.zeros(9000)]).astype(np.float32)
    s,_=m.transcribe(x,language='vi',beam_size=3,condition_on_previous_text=False);print(i,round(len(a)/48000,2),'|',' '.join(y.text for y in s),flush=True)
