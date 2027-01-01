# Nghe từng tệp thu gốc, mỗi tệp một lần riêng.  python work/nghe-tep.py tệp.wav ...
import sys,os;from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=7)
for f in sys.argv[1:]:
    s,_=m.transcribe(f,language='vi',beam_size=3,condition_on_previous_text=False);print(os.path.basename(f),'|',' '.join(y.text for y in s),flush=True)
