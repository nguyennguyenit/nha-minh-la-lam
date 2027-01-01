# Với các từ thu lẻ: thu vài bản, in các khối có tiếng, để chọn bản sạch (đúng một khối cho mỗi từ).
import sys,os;sys.path.insert(0,'.');import chon_tap,subprocess,numpy as np,saydi
from concurrent.futures import ThreadPoolExecutor
N='vi-hn-minh-quan';W=['Ông.','Bà.','Bố.','Mẹ.','Na.','Anh.','Mười hai.','Mười một.','Tay Na chạm tới hộp kẹo.'];V=lambda w:[w,w[:-1]+'!',w[:-1]+'...']
J=[(i,j,t) for i,w in enumerate(W) for j,t in enumerate(V(w)+[w])];os.makedirs('work/thu-doc',exist_ok=True);F=lambda i,j:f'work/thu-doc/m{i}-{j}.wav'
def go(x):
    if not os.path.exists(F(x[0],x[1])):b,n=saydi.speak(x[2],N);open(F(x[0],x[1]),'wb').write(b)
with ThreadPoolExecutor(3) as ex:list(ex.map(go,J))
def blocks(a,sr=16000):
    w=sr//100;r=np.array([np.sqrt(np.mean(a[k:k+w]**2)) for k in range(0,len(a)-w,w)]);on=r>r.max()*.06;B=[]
    for k in np.where(on)[0]:
        if B and k-B[-1][1]<=6:B[-1][1]=k
        else:B.append([k,k])
    return [(p/100,round((q-p+1)/100,2)) for p,q in B]
from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=8)
for i,j,t in J:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',F(i,j),'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    s,_=m.transcribe(np.pad(a,(8000,8000)),language='vi',beam_size=1,condition_on_previous_text=False);print(f'm{i}-{j}',t,'=>',' '.join(g.text.strip() for g in s),blocks(a),flush=True)
