# Whisper nghe lại vài mảnh thu thử.  python work/nghe-manh.py tệp.wav ...
import sys;from faster_whisper import WhisperModel
m=WhisperModel('large-v3',device='cpu',compute_type='int8',cpu_threads=8)
for f in sys.argv[1:]:
    s,_=m.transcribe(f,language='vi',beam_size=2);print(f.split('/')[-1],'|',' '.join(x.text for x in s))
