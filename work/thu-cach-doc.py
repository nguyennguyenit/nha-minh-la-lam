# Thu thử vài cách viết cho một câu khó đọc, nghe lại, in chỗ nghỉ. Kết quả nằm ở <tập>/work/thu-doc/
import sys,os;sys.path.insert(0,'.');import chon_tap,subprocess,numpy as np,saydi
from concurrent.futures import ThreadPoolExecutor
N='vi-hn-minh-quan';B='vi-hieu-tran-deep-warm-and-trustworthy'
V={'l1':(N,'Ông, bà, bố, mẹ, Na, anh.'),'l2':(N,'Ông... Bà... Bố... Mẹ... Na... Anh.'),'l3':(N,'Ông.\nBà.\nBố.\nMẹ.\nNa.\nAnh.'),'la':(N,'Bên trong có sáu cái bát. Mỗi cái dán một cái tên.'),
 'd1':(N,'Hai mươi. Mười lăm. Mười.'),'d2':(N,'Hai bàn chân thụt dần vào trong chăn.'),'e1':(B,'Để, để...'),'e2':(B,'Để lát nữa, bố...'),'e3':(B,'Để...'),'e4':(B,'Ừ, để...')}
os.makedirs('work/thu-doc',exist_ok=True)
def go(k):
    f=f'work/thu-doc/{k}.wav'
    if not os.path.exists(f):b,n=saydi.speak(V[k][1],V[k][0]);open(f,'wb').write(b)
with ThreadPoolExecutor(3) as ex:list(ex.map(go,V))
from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=8)
for k in V:
    sr=16000;a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'work/thu-doc/{k}.wav','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32);x=np.pad(a,(8000,8000))
    s,_=m.transcribe(x,language='vi',word_timestamps=True,beam_size=5,condition_on_previous_text=False);n=sr//20;e=[np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a),n)];mx=max(e)
    print(k,round(len(a)/sr,2),V[k][1].replace('\n','/'),'=>',' '.join(f'{w.word.strip()}@{w.start-.5:.2f}' for g in s for w in g.words),'|',''.join(' .:-=+*#'[min(7,int((v/mx)**.6*8))] for v in e),flush=True)
