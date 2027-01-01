# Làm câu quát nghe gắt hơn, câu nói nhỏ nhẹ hơn, rồi ghép thành một phim nghe thử có chữ.
import subprocess,numpy as np,os
D='tap-4/thu-giong/';SR=48000;os.makedirs(D+'ra',exist_ok=True)
def ff(a,af):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','48000','-ac','1','-i','-','-af',af,'-ac','1','-ar','48000','-f','f32le','-'],input=a.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,np.float32).copy()
def rd(k):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{D}raw/{k}.wav','-ac','1','-ar','48000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
    return trim(a)
def env(a):return np.array([np.sqrt(np.mean(a[i:i+480]**2)) for i in range(0,len(a)-480,480)])
def trim(a):
    r=env(a);on=np.where(r>r.max()*.015)[0];a=a[max(0,on[0]*480-960):(on[-1]+1)*480+1440].copy();a[:240]*=np.linspace(0,1,240);a[-960:]*=np.linspace(1,0,960);return a
def split(a):
    # chỗ lặng dài nhất trong 1,1 giây đầu: ranh giới sau tiếng "Tuấn!"
    r=env(a);q=r<r.max()*.06;best=(0,0);k=8
    while k<min(110,len(q)):
        e=k
        while e<len(q) and q[e]:e+=1
        if e-k>best[0]:best=(e-k,k)
        k=max(e,k+1)
    n,k=best;print('chỗ lặng',n*10,'ms tại',k*10,'ms');m=(k+n//2)*480;return trim(a[:m]),trim(a[m:])
def rms(a):return np.sqrt(np.mean(np.sort(a**2)[len(a)//2:]))
def lv(a,x):return a*x/rms(a)
def sil(s):return np.zeros(int(s*SR),np.float32)
BASE='highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5'
def thuong(a):return np.tanh(lv(ff(a,BASE),.16)*1.05)
# Nâng quá 2 nấc, thêm vang, hay dùng rubberband mặc định đều làm nhòe phụ âm (máy nghe sai câu của Tuấn).
def quat(a,st,tp,drive,g):
    a=lv(a,.16);a=ff(a,f'asetrate={round(48000*2**(st/12))},aresample=48000,atempo={tp/2**(st/12):.4f},highpass=f=110,equalizer=f=250:t=q:w=1:g=-3,equalizer=f=2800:t=q:w=1:g=6,acompressor=threshold=-24dB:ratio=5:attack=3:release=70')
    a=np.tanh(lv(a,.16)*drive);a=ff(a,'lowpass=f=11000');return np.clip(np.tanh(lv(a,g)*1.05),-.98,.98)
def nho(a):return lv(ff(lv(a,.12),'rubberband=pitch=0.985:tempo=0.92:pitchq=quality:formant=preserved,highpass=f=80,equalizer=f=3000:t=q:w=1:g=-3,lowpass=f=7500,acompressor=threshold=-26dB:ratio=2'),.075)
t2,r2=split(rd('me2-a'));_,r1=split(rd('me1-a'));b=rd('b1-c')
def cau(f,g):return np.concatenate([f(t2,1),sil(g),f(r1,0)]),np.concatenate([f(t2,1),sil(g),f(r2,0)]),f(b,2)
A=cau(lambda a,k:thuong(a),.15)
B=cau(lambda a,k:quat(a,[1.3,1.5,1.3][k],[1.05,1.0,1.03][k],1.5,.21),.12)
C=cau(lambda a,k:quat(a,[2,2,2][k],[1.08,1.0,1.05][k],2.4,.26),.1)
n1,n2=nho(rd('nho1')),nho(rd('nho2'))
L=['Tuấn! Mẹ đã bảo bao nhiêu lần rồi!','Tuấn! Bảy giờ rồi!','Tuấn quát Na: Đi! Đi ra chỗ khác!']
S=[]
for ten,X in(('1. ĐỂ NGUYÊN',A),('2. QUÁT VỪA',B),('3. QUÁT MẠNH',C)):S+=[(ten,l,x) for l,x in zip(L,X)]
S+=[('4. NÓI NHỎ','Mẹ đã bảo bao nhiêu lần rồi… con nhé.',n1),('4. NÓI NHỎ','Tuấn ơi. Bảy giờ rồi con.',n2),('5. SO LIỀN NHAU','Quát vừa, rồi nói nhỏ',np.concatenate([B[1],sil(.9),n2])),('5. SO LIỀN NHAU','Quát mạnh, rồi nói nhỏ',np.concatenate([C[1],sil(.9),n2]))]
out=[];vf=[];t=0;F="fontfile='C\\:/Windows/Fonts/arialbd.ttf'"
for i,(h,l,x) in enumerate(S):
    x=np.concatenate([sil(.7),x,sil(.8)]);d=len(x)/SR
    x.astype(np.float32).tofile(f'{D}ra/{i:02d}.f32')
    for j,(s,y,z) in enumerate(((h,380,84),(l,540,46))):
        p=f'{D}ra/{i}-{j}.txt';open(p,'w',encoding='utf-8').write(s);vf.append(f"drawtext={F}:textfile='{p}':fontsize={z}:fontcolor=white:x=(w-tw)/2:y={y}:enable='between(t,{t:.3f},{t+d-.001:.3f})'")
    out.append(x);t+=d
    print(f'{i:02d} {h} | {l} | {d:.1f}s | to {20*np.log10(rms(x)):.1f} dB | đỉnh {abs(x).max():.2f}')
a=np.concatenate(out).astype(np.float32)
subprocess.run(['ffmpeg','-y','-v','error','-f','lavfi','-i',f'color=0x2b2f4a:s=1280x960:r=15:d={t}','-f','f32le','-ar','48000','-ac','1','-i','-','-vf',','.join(vf),'-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest',D+'nghe-thu-v3.mp4'],input=a.tobytes(),check=True)
