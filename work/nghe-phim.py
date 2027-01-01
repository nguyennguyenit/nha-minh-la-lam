# Nghe lời ngay trong phim đã xuất (có nhạc nền):  python work/nghe-phim.py phim.mp4 lời.json đầu cuối
import sys,subprocess,json,re,difflib,numpy as np
from faster_whisper import WhisperModel
f,tl,a,b=sys.argv[1],sys.argv[2],float(sys.argv[3]),float(sys.argv[4])
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',str(a),'-t',str(b-a),'-i',f,'-vn','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,np.float32)
s,_=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=5).transcribe(x,language='vi',beam_size=3,condition_on_previous_text=False)
for g in s:print(f'{a+g.start:.1f}',g.text.strip(),flush=True)
