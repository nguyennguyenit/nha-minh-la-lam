# Imported first by every python step: moves into the folder of the episode named in TAP.
import os,re,sys
sys.stdout.reconfigure(encoding='utf-8');sys.stderr.reconfigure(encoding='utf-8')
TAP=os.environ.get('TAP','')
if not(re.fullmatch(r'(tap-|reel/)\d+',TAP) and os.path.isdir(TAP)):sys.exit('Chưa chọn tập. Ví dụ: TAP=tap-2 python '+os.path.basename(sys.argv[0]))
os.chdir(TAP)
