# Local Vietnamese voices (VieNeu-TTS, Apache-2.0). Raw takes are cached by text+voice; "python make-voices.py ID ..." redoes takes.
import sys,os,json,subprocess,hashlib,numpy as np,soundfile as sf
sys.stdout.reconfigure(encoding='utf-8')
# voice, semitones, tempo
CAST={'N':('Hải Đăng',0,.97),'B':('Adam bựa',3,1.0),'BAO':('Minh Triết',4,.95),'CO':('Mai Anh',-.5,1.02),'NA':('Trúc Ly',2.5,.92),'CHU':('Thái Sơn',-1,1.0),'ME':('Ngọc Huyền',0,.98),'ONG':('Xuân Vĩnh',-1,.95),'BA':('Ngọc Linh',-3,1.0)}
L=json.load(open('loi.json',encoding='utf-8'));SAY=json.load(open('doc-the.json',encoding='utf-8')) if os.path.exists('say-as.json') else {}
os.makedirs('audio/raw',exist_ok=True);redo=set(sys.argv[1:]);tts=None
for id,v,t,g in L:
    voice,st,tp=CAST[v];t2=SAY.get(id,t);h=hashlib.md5((t2+voice).encode()).hexdigest()[:8];raw=f'audio/raw/{id}-{h}.wav'
    if not os.path.exists(raw) or id in redo:
        if tts is None:
            from vieneu import Vieneu;tts=Vieneu(backend='onnx')
        a=tts.infer(t2,voice=voice);sf.write(raw,a,48000);print('take',id,round(len(a)/48000,2),flush=True)
    if id[0]=='M' and v in 'NB':tp*=.95
    pcm=subprocess.run(['ffmpeg','-v','error','-i',raw,'-af',f'rubberband=pitch={2**(st/12)}:tempo={tp}:pitchq=quality,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(pcm,np.float32).copy();n=480;r=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a)-n,n)]);on=np.where(r>r.max()*.012)[0]
    a=a[max(0,on[0]*n-2400):min(len(a),(on[-1]+1)*n+2400)];a[-1200:]*=np.linspace(1,0,1200);a[:240]*=np.linspace(0,1,240)
    loud=np.sqrt(np.mean(np.sort(a**2)[len(a)//2:]));a*=.16/loud;a=np.tanh(a*1.05);np.save(f'audio/{id}.npy',a.astype(np.float32))
print('voices done')
