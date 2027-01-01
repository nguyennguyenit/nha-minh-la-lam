# Vietnamese voices from SaydiVoice. Raw takes are cached by text+voice, so only changed lines cost characters.
#   python make-voices.py [ID ...]   IDs are taken again.   Offline voices of the first cut: make-voices-local.py
import chon_tap,sys,os,json,subprocess,hashlib,numpy as np
from concurrent.futures import ThreadPoolExecutor
import saydi
# voice, semitones, tempo
CAST={'N':('vi-hn-minh-quan',0,.92),'B':('vi-hn-viet-bach',0,1),'BAO':('vi-hn-ngan-ha',-3,1.07),'CO':('vi-hn-mai-phuong',0,1),'NA':('vi-hn-ngan-ha',0,1),'NAT':('vi-hn-ngan-ha',-1.8,1),'NAL':('vi-hn-ngoc-huyen',0,1),'CHU':('vi-trung-caha-clear-firm-and-informative',0,1),'ME':('vi-hn-ngoc-lan',0,1),'ONG':('vi-hn-anh-khoi-2',-1,1),'BO':('vi-hieu-tran-deep-warm-and-trustworthy',0,1),'MC':('vi-hn-manh-dung',0,1.03),'BS':('vi-hn-anh-khoi',0,1),'BA':('vi-lan-phuong-vietnamese-narrator-hanoi',-2.5,.97)}
# an episode may keep its own casting in giong.json (episode 1: Bao's first voice)
if os.path.exists('giong.json'):CAST.update({k:tuple(v) for k,v in json.load(open('giong.json',encoding='utf-8')).items()})
L=json.load(open('loi.json',encoding='utf-8'));SAY=json.load(open('doc-the.json',encoding='utf-8')) if os.path.exists('doc-the.json') else {}
# scenes (first letter of the id) read a little slower: cham = narrator and Tuan, ke = narrator only
SLOW=json.load(open('nhip.json',encoding='utf-8')) if os.path.exists('nhip.json') else {}
# cach-doc.json: {id: way}, for lines that must not sound like plain speech. The voice itself has no emotion setting.
#   quat = shout, to = loud but friendly, nho = hushed, be = the tiny voice of someone who shrank
# More than +2 semitones, echo, or default rubberband blur the consonants of a shout.
WAY=json.load(open('cach-doc.json',encoding='utf-8')) if os.path.exists('cach-doc.json') else {}
WAYS={'quat':(2,1,2.4,.26),'to':(1,1.03,1.2,.21),'nho':(-.26,.92,0,.075),'be':(3,1.02,0,.085)}  # semitones, tempo, drive, loudness
os.makedirs('audio/raw-saydi',exist_ok=True);redo=set(sys.argv[1:])
def raw_of(id,v,t):t2=SAY.get(id,t);return t2,f"audio/raw-saydi/{id}-{hashlib.md5((str(t2)+CAST[v][0]).encode()).hexdigest()[:8]}.wav"
def fetch(id,t2,v,raw):
    b,n=saydi.speak(t2,CAST[v][0]);open(raw+'.tmp','wb').write(b);os.replace(raw+'.tmp',raw);print('take',id,n,flush=True);return n
def pcm_of(raw):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',raw,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
def take(l):
    id,v,t,g=l;t2,raw=raw_of(id,v,t)
    if os.path.exists(raw) and id not in redo:return 0
    if isinstance(t2,str):return fetch(id,t2,v,raw)
    # a list in doc-the.json, ["words", seconds of silence, "words", ...]: record the pieces apart and join them
    n=0;out=[]
    for k,x in enumerate(t2):
        if not isinstance(x,str):out.append(np.zeros(int(x*48000),np.float32));continue
        f=raw[:-4]+f'-{k}.wav'
        if not os.path.exists(f) or id in redo:n+=fetch(id,x,v,f)
        a=pcm_of(f);w=480;r=np.array([np.sqrt(np.mean(a[i:i+w]**2)) for i in range(0,len(a)-w,w)]);on=np.where(r>r.max()*.012)[0]
        a=a[max(0,on[0]*w-960):(on[-1]+1)*w+960].copy();a/=np.sqrt(np.mean(np.sort(a**2)[len(a)//2:]))/.12;a[:240]*=np.linspace(0,1,240);a[-960:]*=np.linspace(1,0,960);out.append(a)
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-c:a','pcm_f32le',raw],input=np.concatenate(out).astype(np.float32).tobytes(),check=True);return n
try:
    # three at once is what the Creator plan allows
    with ThreadPoolExecutor(3) as ex:print('characters charged:',sum(ex.map(take,L)))
except saydi.SaydiError as e:sys.exit(str(e))
for id,v,t,g in L:
    st,tp=CAST[v][1:];raw=raw_of(id,v,t)[1]
    if id[0] in SLOW.get('cham','') and v in 'NB':tp*=.95
    if id[0] in SLOW.get('ke','') and v=='N':tp*=.93
    way=WAY.get(id);af=None
    if way:
        ws,wt,drive,level=WAYS[way];k=2**((st+ws)/12);af=f'aresample=48000,asetrate={round(48000*k)},aresample=48000,atempo={tp*wt/k:.5f},'
        af+={'nho':'highpass=f=80,equalizer=f=3000:t=q:w=1:g=-3,lowpass=f=7500,acompressor=threshold=-26dB:ratio=2','be':'highpass=f=320,equalizer=f=2600:t=q:w=1:g=4,acompressor=threshold=-24dB:ratio=3'}.get(way,'highpass=f=110,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=2800:t=q:w=1:g=6,acompressor=threshold=-24dB:ratio=5:attack=3:release=70,lowpass=f=11000')
    pcm=subprocess.run(['ffmpeg','-v','error','-i',raw,'-af',af or f'rubberband=pitch={2**(st/12)}:tempo={tp}:pitchq=quality,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(pcm,np.float32).copy();n=480;r=np.array([np.sqrt(np.mean(a[i:i+n]**2)) for i in range(0,len(a)-n,n)]);on=np.where(r>r.max()*.012)[0]
    if len(t)<=15 and ',' not in t:
        # very short lines come back with a hole between the words: keep at most .1 s of it
        q=r<r.max()*.03;keep=np.ones(len(a),bool);k=on[0]
        while k<on[-1]:
            e=k
            while e<on[-1] and q[e]:e+=1
            if e-k>10:keep[(k+5)*n:(e-5)*n]=False
            k=max(e,k+1)
        cut=int((~keep).sum());a=a[keep];on=np.array([on[0],on[-1]-cut//n])
    a=a[max(0,on[0]*n-2400):min(len(a),(on[-1]+1)*n+2400)];a[-1200:]*=np.linspace(1,0,1200);a[:240]*=np.linspace(0,1,240)
    loud=np.sqrt(np.mean(np.sort(a**2)[len(a)//2:]));a*=.16/loud
    if way:
        if drive:a=np.tanh(a*drive)
        a*=level/np.sqrt(np.mean(np.sort(a**2)[len(a)//2:]))
    a=np.tanh(a*1.05);np.save(f'audio/{id}.npy',a.astype(np.float32))
print('voices done')
