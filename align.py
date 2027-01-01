# Whisper large-v3 listens back in packed 28 s windows: checks pronunciation, gives word times.
#   align.py k/n   transcribe share k of n      align.py   merge everything into work/timeline.json
# In a reel this covers only the lines recorded for that reel (work/loi-rieng.json); tao-reel.mjs joins them with the episode's lines.
import chon_tap,json,sys,re,os,unicodedata,difflib,hashlib,numpy as np
sys.stdout.reconfigure(encoding='utf-8')
L=json.load(open('loi.json',encoding='utf-8'));nz=lambda w:re.sub(r'[^\w]','',unicodedata.normalize('NFC',w.lower()))
NUM={'1':'một','2':'hai','3':'ba','8':'tám','9':'chín','10':'mười','20':'hai mươi','300':'ba trăm','1m':'một mét','10m':'mười mét','300m':'ba trăm mét','m':'mét'}
def num(w):
    # Whisper writes numbers as digits; the script spells them out
    if not re.fullmatch(r'\d{1,2}',w):return NUM.get(w,w)
    D='không một hai ba bốn năm sáu bảy tám chín'.split();t,u=divmod(int(w),10);u2={5:'lăm',1:'mốt' if t>1 else 'một',0:''}.get(u,D[u])
    return D[u] if not t else (('mười ' if t==1 else D[t]+' mươi ')+u2).strip()
SAY=json.load(open('doc-the.json',encoding='utf-8')) if os.path.exists('doc-the.json') else {}
A={l[0]:np.load(f'audio/{l[0]}.npy') for l in L};sig=lambda i:hashlib.md5(A[i].tobytes()).hexdigest()[:10]
def fresh(i):
    f=f'work/hear-{i}.json';return os.path.exists(f) and json.load(open(f,encoding='utf-8'))['sig']==sig(i)
if len(sys.argv)>1:
    from faster_whisper import WhisperModel
    k,n=map(int,sys.argv[1].split('/'));fir=np.sinc(np.arange(-48,49)/3)*np.hamming(97);fir/=fir.sum();G=.8;win=[[]];cur=0
    for l in L:
        if fresh(l[0]):continue
        d=len(A[l[0]])/48000+G
        if cur+d>27.5:win.append([]);cur=0
        win[-1].append((l[0],cur+G/2,d-G));cur+=d
    win=win[k::n]
    if any(win):m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=6)
    for w in filter(None,win):
        buf=np.zeros(int((w[-1][1]+w[-1][2]+G)*16000)+100,np.float32)
        for i,at,d in w:x=np.convolve(A[i],fir,'same')[::3].astype(np.float32);o=int(at*16000);buf[o:o+len(x)]+=x
        seg,_=m.transcribe(buf,language='vi',word_timestamps=True,beam_size=2,condition_on_previous_text=False);H=[(x.start,x.end,x.word.strip()) for s in seg for x in s.words]
        for i,at,d in w:json.dump(dict(sig=sig(i),w=[[max(0,a-at),b-at,t] for a,b,t in H if at-.3<=(a+b)/2<at+d+.4]),open(f'work/hear-{i}.json','w',encoding='utf-8'),ensure_ascii=False)
    sys.exit()
t=.15;out=[]
for id,v,text,gap in L:
    a=A[id];dur=len(a)/48000;W=text.split();N=[nz(w) for w in W];H=[]
    for s,e,w in json.load(open(f'work/hear-{id}.json',encoding='utf-8'))['w']:
        for p in num(nz(w)).split():H.append((s,p))
    hn=[h[1] for h in H];ts=[None]*len(W);sm=difflib.SequenceMatcher(None,N,hn,autojunk=False)
    for b in sm.get_matching_blocks():
        for k in range(b.size):ts[b.a+k]=H[b.b+k][0]
    ts[0]=0.;xs=[i for i,x in enumerate(ts) if x is not None];cum=np.cumsum([0]+[len(w)+(2.5 if w[-1] in '.,?!:' else 1) for w in W]);pos=cum[:-1]/cum[-1]*dur
    ts=np.maximum.accumulate(np.interp(pos,[pos[i] for i in xs]+[dur],[ts[i] for i in xs]+[dur]));r=sm.ratio()
    if isinstance(SAY.get(id),list):
        # joined from separate pieces: the longest silences give the exact start of each piece
        P=[x.split() for x in SAY[id] if isinstance(x,str)];h=480;q=np.array([np.sqrt(np.mean(a[k:k+h]**2)) for k in range(0,len(a),h)]);on=np.where(q>q.max()*.06)[0];B=[on[0]]+sorted(int(y) for g,y in sorted((int(y-x),int(y)) for x,y in zip(on,on[1:]) if y-x>15)[1-len(P):])
        if len(B)==len(P):
            at=0;K=[]
            for b,pc in zip(B,P):K.append((at,b*h/48000));at+=len(pc)
            for j,(k,b) in enumerate(K):
                e=K[j+1][0] if j+1<len(K) else len(W);end=K[j+1][1]-.2 if j+1<len(K) else dur
                ts[k:e]=np.maximum.accumulate(np.clip(ts[k:e],b,end));ts[k]=b
            ts[0]=0.
        else:print(id,'số đoạn không khớp',len(B),len(P))
    n=1600;env=np.array([np.sqrt(np.mean(a[k:k+n]**2)) for k in range(0,len(a),n)]);env=np.clip(env/np.percentile(env,92),0,1)
    out.append(dict(id=id,v=v,text=text,gap=gap,dur=dur,start=round(t,3),words=[[round(float(x),3),0,w] for x,w in zip(ts,W)],env=[round(float(x),2) for x in env],score=round(r,2)));t+=dur+gap
    # the voice server sometimes reads words that are not in the script; the score alone hides them in a long line
    X=[' '.join(hn[c:d]) for op,_,_,c,d in sm.get_opcodes() if op=='insert']
    if X:print(f'{id} ĐỌC THỪA {X} | {text}')
    if r<.85:print(f'{id} {r:.2f} {dur:.1f}s | {text} | {" ".join(hn)}')
json.dump(dict(total=round(t,2),lines=out),open('work/loi-rieng.json' if chon_tap.TAP.startswith('reel') else 'work/timeline.json','w',encoding='utf-8'),ensure_ascii=False);print('total',round(t,1),'mean score',round(np.mean([o['score'] for o in out]),3))
