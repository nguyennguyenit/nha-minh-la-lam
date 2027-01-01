# Tìm từ bị đọc thừa hoặc đọc sai: so lời Whisper nghe được với kịch bản.  python work/tu-thua.py tap-3 [tap-2 ...]
import sys,json,re,os,unicodedata,difflib
nz=lambda w:re.sub(r'[^\w]','',unicodedata.normalize('NFC',w.lower()));D='không một hai ba bốn năm sáu bảy tám chín'.split()
def num(w):
    if not re.fullmatch(r'\d{1,2}',w):return w
    t,u=divmod(int(w),10);return D[u] if not t else (('mười ' if t==1 else D[t]+' mươi ')+('' if not u else D[u])).strip()
for t in sys.argv[1:]:
    L=json.load(open(f'{t}/loi.json',encoding='utf-8'));n=0;miss=0
    for id,v,x,*_ in L:
        f=f'{t}/work/hear-{id}.json'
        if not os.path.exists(f):miss+=1;continue
        H=[p for *_,w in json.load(open(f,encoding='utf-8'))['w'] for p in num(nz(w)).split()];N=[nz(w) for w in x.split() if nz(w)]
        bad=[]
        for op,a,b,c,d in difflib.SequenceMatcher(None,N,H,autojunk=False).get_opcodes():
            if op=='insert' or (op=='replace' and (d-c>b-a or any(re.search(r'\d{2}',h) for h in H[c:d]))):bad.append(f"[{' '.join(N[a:b])} → {' '.join(H[c:d])}]")
        if bad:n+=1;print(t,id,v,' '.join(bad),'|',x[:90])
    print('==',t,len(L),'câu,',n,'câu ngờ, thiếu tệp nghe',miss)
