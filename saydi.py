# SaydiVoice client (https://voice.saydi.ai/docs/). The key lives in the Windows user variable SAYDI_API_KEY and is never printed.
#   python saydi.py key     paste the key (hidden) and store it
#   python saydi.py check   ask the server whether the key works (no characters charged)
import sys,os,re,json,time,http.client,urllib.request,urllib.error,winreg
sys.stdout.reconfigure(encoding='utf-8');sys.stderr.reconfigure(encoding='utf-8')
VAR='SAYDI_API_KEY';BASE=os.environ.get('SAYDI_BASE','https://voice.saydi.ai/api')
class SaydiError(Exception):pass
def key():
    k=os.environ.get(VAR,'').strip()
    if not k:
        # programs that were already open do not see a new variable, so look at the stored one
        try:
            with winreg.OpenKey(winreg.HKEY_CURRENT_USER,'Environment') as r:k=winreg.QueryValueEx(r,VAR)[0].strip()
        except FileNotFoundError:pass
    if not k:raise SaydiError('Chưa có khóa SaydiVoice. Chạy: python saydi.py key')
    return k
def call(path,body=None,tries=5):
    k=key()
    for n in range(tries):
        q=urllib.request.Request(BASE+path,data=json.dumps(body).encode() if body else None,headers={'Authorization':'Bearer '+k,'Content-Type':'application/json','User-Agent':'film-voice/1.0'})
        try:
            with urllib.request.urlopen(q,timeout=180) as r:return r.read(),r.headers
        except urllib.error.HTTPError as e:
            raw=e.read().decode('utf-8','replace')
            try:j=json.loads(raw);err=j.get('error') or {};msg=err.get('message') or str(j.get('detail',raw));code=err.get('code')
            except (ValueError,AttributeError):msg,code=raw[:200],None
            if e.code==401:raise SaydiError('SaydiVoice không nhận khóa này (sai, đã thu hồi hoặc hết hạn): '+msg)
            out=code=='insufficient_quota' or e.headers.get('X-OV-Limit')=='usage-limit'
            if out or e.code not in(429,500,502,503,504,520,522,524) or n==tries-1:raise SaydiError(f'SaydiVoice báo lỗi {e.code}: {msg}')
            ra=e.headers.get('Retry-After') or '';time.sleep(min(60,max(1,int(ra) if ra.isdigit() else 2)*2**n))
        except urllib.error.URLError as e:
            if n==tries-1:raise SaydiError(f'Không kết nối được SaydiVoice: {e.reason}')
            time.sleep(2**n)
        except (http.client.IncompleteRead,ConnectionError,TimeoutError) as e:
            # the server sometimes drops the line in the middle of a file
            if n==tries-1:raise SaydiError(f'SaydiVoice ngắt kết nối giữa chừng: {e}')
            time.sleep(2**n)
def speak(text,voice,speed=1.0):
    """WAV bytes, characters charged."""
    b,h=call('/v1/audio/speech',{'model':'tts-1-hd','voice':voice,'input':text,'response_format':'wav','speed':speed})
    if b[:4]!=b'RIFF':raise SaydiError('Máy chủ không trả về file WAV: '+b[:200].decode('utf-8','replace'))
    used=h.get('X-OV-Voice')
    if used and used!=voice:raise SaydiError(f'Giọng {voice} không dùng được, máy chủ tự đổi sang {used}')
    return b,int(h.get('X-OV-Chars') or 0)
def check():call('/v1/models',tries=2);print('Khóa hoạt động. SaydiVoice đã nối được.')
def save():
    import getpass
    k=re.sub(r'[^\x21-\x7e]','',getpass.getpass('Dán khóa SaydiVoice (sv_live_...) rồi nhấn Enter, chữ sẽ không hiện ra: '))
    if not re.fullmatch(r'sv_live_[\w-]{8,}',k):raise SaydiError(f'Khóa phải bắt đầu bằng sv_live_ (vừa nhận {len(k)} ký tự). Chưa lưu gì, anh chạy lại nhé.')
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER,'Environment',0,winreg.KEY_SET_VALUE) as r:winreg.SetValueEx(r,VAR,0,winreg.REG_SZ,k)
    os.environ[VAR]=k;print('Đã lưu khóa trên máy này.');check()
if __name__=='__main__':
    try:{'key':save,'check':check}[sys.argv[1] if len(sys.argv)>1 else 'check']()
    except SaydiError as e:sys.exit(str(e))
