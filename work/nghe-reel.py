# Máy nghe lại phần đầu các reel đã xuất (cả nhạc), để biết lời có bị nhạc lấn không:  python work/nghe-reel.py tep.mp4 ...
import sys,subprocess,numpy as np
from faster_whisper import WhisperModel
sys.stdout.reconfigure(encoding='utf-8');m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=12)
for f in sys.argv[1:]:
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
    s,_=m.transcribe(a,language='vi',beam_size=1,condition_on_previous_text=False);print('##',f,'\n'," ".join(x.text.strip() for x in s),flush=True)
