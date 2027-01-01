# So phụ đề với tiếng trong phim đã xuất:  python work/khop-phu-de.py reel/6 phim.mp4
import sys,json,difflib,statistics as S,re
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=8);cl=lambda w:re.sub(r'[^\w]','',w.lower())
for r,f in zip(sys.argv[1::2],sys.argv[2::2]):
    L=json.load(open(f'{r}/work/timeline.json',encoding='utf8'))['lines'];a=[(cl(w[2]),l['start']+w[0]) for l in L for w in l['words']]
    b=[(cl(w.word),w.start) for s in m.transcribe(f,language='vi',word_timestamps=True,condition_on_previous_text=False)[0] for w in s.words]
    M=difflib.SequenceMatcher(None,[x[0] for x in a],[x[0] for x in b],autojunk=False);d=[];ok=set()
    for i,j,n in M.get_matching_blocks():
        for k in range(n):d.append(abs(a[i+k][1]-b[j+k][1]));ok.add(i+k)
    d.sort();print(r,f'khớp {len(ok)}/{len(a)} từ, lệch giữa {S.median(d):.2f}s, 95% {d[int(len(d)*.95)]:.2f}s; không khớp:',' '.join(a[i][0] for i in range(len(a)) if i not in ok))
