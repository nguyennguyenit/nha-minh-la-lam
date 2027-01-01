# Synthesised score + sound effects + voice mix (everything generated here, so no licensing questions).
import chon_tap,json,numpy as np,soundfile as sf,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;rng=np.random.default_rng(5);TL=json.load(open('work/timeline.json',encoding='utf-8'));SFX=json.load(open('work/sfx.json'));N=int((TL['total']+.6)*SR)
T=lambda d:np.arange(int(d*SR))/SR
def bp(x,lo,hi,o=2):return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2):return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2):return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
nz=lambda d:rng.standard_normal(int(d*SR))
def env(d,a=.005,r=.05):t=T(d);return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(d-t)/r))
def sweep(f0,f1,d,vib=0,curve=1):t=T(d);f=f0*(f1/f0)**((t/d)**curve)*(1+vib*np.sin(2*np.pi*7*t));return np.sin(2*np.pi*np.cumsum(f)/SR)
def tone(f,d,dec,h=(1,.3,.1)):t=T(d);return sum(a*np.sin(2*np.pi*f*(i+1)*t) for i,a in enumerate(h))*np.exp(-t*dec)*np.minimum(1,t/.003)
def cat(*p):n=max(int(o*SR)+len(x) for o,x in p);y=np.zeros(n)
def lay(*p):
    n=max(int(o*SR)+len(x) for o,x in p);y=np.zeros(n)
    for o,x in p:i=int(o*SR);y[i:i+len(x)]+=x
    return y
def thump(f,d=.3):t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+2.2*np.exp(-t*38)))/SR)*np.exp(-t*13)
snip=lambda:lay((0,hp(nz(.03),3000)*np.exp(-T(.03)*90)*.6),(.055,hp(nz(.05),4000)*np.exp(-T(.05)*80)),(.055,tone(5200,.09,50)*.25))
def crowd(d,b=1):x=sum(bp(nz(d),f*.8,f*1.25)*(1+.5*np.sin(2*np.pi*rng.uniform(1,5)*T(d)+i)) for i,f in enumerate((420,700,1000,1500,2300)));return x*np.minimum(1,T(d)/.12)*np.exp(-T(d)*b)*.6
def chirp(f):return sweep(f,f*1.45,.07)*env(.07,.01,.03)
FX={
'slideup':lambda:(sweep(360,1250,.55,.02,.8)+.25*sweep(720,2500,.55,.02,.8))*env(.55,.03,.12)*.55,'slidedown':lambda:(sweep(1250,300,.6,.025)+.25*sweep(2500,600,.6,.025))*env(.6,.03,.12)*.5,
'softrise':lambda:lay((0,sweep(330,520,1.1,.006)*env(1.1,.3,.5)*.22),(0,sweep(495,780,1.1,.006)*env(1.1,.3,.5)*.12)),'softfall':lambda:sweep(520,300,1.2,.006)*env(1.2,.25,.5)*.22,
'pop':lambda:sweep(320,950,.07)*env(.07,.004,.04)*.8,'boing':lambda:np.sin(2*np.pi*np.cumsum(230+150*np.exp(-T(.5)*6)*np.sin(2*np.pi*17*T(.5)))/SR)*np.exp(-T(.5)*7)*.7,
'whoosh':lambda:bp(nz(.45),400,2600)*np.sin(np.pi*T(.45)/.45)**2*.8,'zoom':lambda:bp(nz(.5),200,1400)*(T(.5)/.5)**2*.8,'bell':lambda:tone(1320,1.1,4,(1,.6,.35,.2))*.35,'ding':lambda:tone(1568,.9,5,(1,.4,.2))*.5,
'creak':lambda:bp(np.sign(sweep(90,150,.35,.1)),500,2500)*env(.35,.05,.1)*.25,'fan':lambda:lay(*[(k*.115,bp(nz(.09),200,900)*np.exp(-T(.09)*30)) for k in range(12)])*.9,'bubble':lambda:lay(*[(k*.17+rng.uniform(0,.05),sweep(300+k*60,800+k*70,.06)*env(.06,.005,.03)) for k in range(6)])*.4,
'gasp':lambda:bp(nz(.4),900,3200)*np.sin(np.pi*T(.4)/.4)**1.5*.55,'inhale':lambda:bp(nz(.75),700,3000)*(T(.75)/.75)**1.6*env(.75,.01,.04)*.6,'sting':lambda:lay((0,tone(110,.7,5,(1,.7,.5,.3))),(0,tone(155.6,.7,5,(1,.6,.4))))*.45,'tiptoe':lambda:lay(*[(k*.26,tone([392,466,440,523,494][k%5],.14,24,(1,.2))) for k in range(6)])*.45,
'shine':lambda:lay(*[(k*.05,tone(f,.8,6,(1,.2))) for k,f in enumerate((1568,1976,2349,3136))])*.22,'stamp':lambda:lay((0,thump(90)),(0,bp(nz(.06),300,3000)*np.exp(-T(.06)*60)))*.9,'munch':lambda:lay(*[(k*.17,bp(nz(.08),500,3600)*np.exp(-T(.08)*38)) for k in range(5)])*.6,'paper':lambda:bp(nz(.22),1800,8000)*np.abs(np.sin(2*np.pi*13*T(.22)))*env(.22,.01,.08)*.5,
'thunder':lambda:(lp(nz(1.8),180)*6+bp(nz(1.8),200,1500)*np.exp(-T(1.8)*9))*np.exp(-T(1.8)*2.2)*.75,'wind':lambda:bp(nz(1.5),250,900)*np.sin(np.pi*T(1.5)/1.5)*.7,'windlow':lambda:bp(nz(3),180,600)*np.sin(np.pi*T(3)/3)*.6,'giggle':lambda:np.zeros(10),'sub':lambda:sweep(75,38,1.1)*env(1.1,.02,.5)*.9,
'page':lambda:bp(nz(.3),1200,7000)*np.sin(np.pi*T(.3)/.3)*.5,'tick':lambda:lay((0,tone(1900,.05,80)),(0,hp(nz(.02),3000)*.3))*.6,'snip':snip,'street':lambda:lay((.2,chirp(3200)*.2),(.32,chirp(3600)*.2),(1.2,chirp(3000)*.2),(.6,tone(370,.18,6,(1,.8,.6))*.1),(.82,tone(370,.18,6,(1,.8,.6))*.1)),
'bird':lambda:lay((0,chirp(2600)),(.11,chirp(3100)),(.24,chirp(2700)))*.4,'birds':lambda:lay(*[(rng.uniform(0,2),chirp(rng.uniform(2300,4000))*rng.uniform(.3,1)) for _ in range(14)])*.28,'hmm':lambda:lay((0,tone(330,.16,14)),(.15,tone(415,.3,8)))*.35,'evil':lambda:lay(*[(k*.13,tone(f,.3,7,(1,.6,.4,.3))) for k,f in enumerate((147,139,147,175))])*.4,
'crowd':lambda:crowd(2.6,.6)*.6,'cheer':lambda:crowd(1.5,1.4)*1.1,'whistle':lambda:np.sin(2*np.pi*np.cumsum(2900+130*np.sign(np.sin(2*np.pi*32*T(.42))))/SR)*env(.42,.01,.05)*.3,'buzzer':lambda:lp(np.sign(sweep(196,196,.5)),1800)*env(.5,.01,.05)*.25,'dunk':lambda:lay((0,thump(75,.4)),(.02,bp(nz(.35),900,5000)*np.exp(-T(.35)*11)*.6),(.05,tone(620,.5,9,(1,.7,.5))*.25)),
'rumble':lambda:lp(nz(1.),110)*5*(T(1.)/1.)**1.2*.7,'launch':lambda:lay((0,thump(55,.6)*1.1),(0,bp(nz(1.5),200,2600)*np.exp(-T(1.5)*2.2)*.9),(.02,sweep(280,2300,1.0,.02,.7)*env(1.,.02,.3)*.35)),'smash':lambda:lay((0,hp(nz(.4),2500)*np.exp(-T(.4)*14)),*[(rng.uniform(0,.28),tone(rng.uniform(2200,5200),.3,18)*.3) for _ in range(14)])*.7,
'scribble':lambda:lay(*[(k*.12,bp(nz(.09),1500,6000)*np.sin(np.pi*T(.09)/.09)) for k in range(6)])*.45,'scratch':lambda:bp(nz(.35)*(1+np.sin(2*np.pi*np.cumsum(60+300*np.abs(np.sin(9*T(.35))))/SR)),600,4500)*env(.35,.005,.06)*.8,'thud':lambda:lay((0,thump(68,.35)*1.1),(0,lp(nz(.1),900)*np.exp(-T(.1)*40))),
'door':lambda:lay((0,thump(120,.2)*.7),(.12,thump(85,.3)*.8),(.1,bp(nz(.05),1500,5000)*.2)),'crickets':lambda:lay(*[(k*.42+j*.045,tone(4300,.03,60)*.5) for k in range(7) for j in range(4)])*.16,'clink':lambda:lay((0,tone(2480,.35,16,(1,.5,.3))),(.05,tone(3100,.3,20,(1,.4))))*.3,'cloth':lambda:bp(nz(.3),500,2500)*np.sin(np.pi*T(.3)/.3)**2*.35,'step':lambda:thump(110,.18)*.6,'hum':lambda:tone(120,1.2,.5,(1,.5,.8))*env(1.2,.3,.4)*.08,'pianohit':lambda:np.zeros(10),
'slide':lambda:bp(nz(.4),700,3000)*np.sin(np.pi*T(.4)/.4)*.35,'gulp':lambda:lay((0,sweep(260,120,.11)*env(.11,.01,.04)),(.12,sweep(150,330,.09)*env(.09,.01,.04)))*.8,'happy':lambda:np.zeros(10),'silence':lambda:np.zeros(10)}
edge=lambda x,a=.5:x*np.minimum(1,np.arange(len(x))/SR/a)*np.minimum(1,(len(x)-np.arange(len(x)))/SR/a)
FX.update({
'brush':lambda:lay(*[(k*.12,bp(nz(.09),2500,7000)*np.sin(np.pi*T(.09)/.09)) for k in range(9)])*.35,'splat':lambda:lay((0,lp(nz(.09),1200)*np.exp(-T(.09)*45)*1.4),(.01,sweep(420,130,.12)*env(.12,.004,.06)*.6)),
'tap':lambda:lay((0,thump(170,.12)*.6),(0,hp(nz(.02),2500)*.35)),'ring':lambda:lay(*[(k*.62+j*.07,tone((988,1319)[j%2],.12,16,(1,.3))) for k in range(2) for j in range(6)])*.32,
'badsing':lambda:edge(sum(np.sin(2*np.pi*h*np.cumsum(330*2**(np.interp(T(1.7),[0,.25,.3,.7,.8,1.2,1.3,1.7],[0,.3,-3,-2.4,5.4,4.6,1.2,-.7])/12)*(1+.03*np.sin(2*np.pi*6.5*T(1.7))))/SR)/h**.8 for h in (1,2,3,4,5)),.04)*.13,
'drawer':lambda:bp(nz(.45),250,1500)*np.sin(np.pi*T(.45)/.45)**.7*.55+np.pad(thump(130,.15)*.6,(int(.3*SR),0))[:int(.45*SR)],'clonk':lambda:lay((0,tone(410,.16,30,(1,.7,.4))*.5),(0,thump(105,.2)*.8),(0,bp(nz(.05),900,4000)*np.exp(-T(.05)*70)*.5)),
'twang':lambda:ks(147,.7,.3)*(1+.5*np.sin(2*np.pi*14*T(.7)))*.9,'coin':lambda:lay((0,tone(988,.08,12)),(.07,tone(1319,.45,8)))*.32,'meow':lambda:edge(sum(np.sin(2*np.pi*h*np.cumsum(np.interp(T(.55),[0,.18,.55],[560,830,480]))/SR)/h for h in(1,2,3)),.08)*.3,
'applause':lambda:edge(fftconvolve(np.bincount(rng.integers(0,int(2.4*SR),520),minlength=int(2.4*SR)).astype(float),bp(nz(.02),900,4200)*np.exp(-T(.02)*160))[:int(2.4*SR)],.35)*.55,
'heart':lambda:lay((0,thump(58,.22)),(.17,thump(50,.25)*.75))*1.0,'crash':lambda:lay((0,thump(60,.5)*1.2),(0,bp(nz(.9),300,5000)*np.exp(-T(.9)*5)),*[(rng.uniform(.05,.6),bp(nz(.06),400,3000)*np.exp(-T(.06)*50)*.7) for _ in range(9)])*.8,
'rain':lambda:edge(bp(nz(3.4),1200,8000),.7)*.16,'exhale':lambda:bp(nz(.8),500,2200)*np.sin(np.pi*T(.8)/.8)**1.2*.4,'splash':lambda:lay(*[(k*.13,sweep(500+90*k,900,.08)*env(.08,.01,.04)*.4) for k in range(5)],(0,bp(nz(.7),1500,6000)*np.sin(np.pi*T(.7)/.7)*.25)),
'note':lambda:lay((0,tone(110,1.6,2.4,(1,.45,.2))),(0,tone(220,1.6,2.8,(.6,.2))))*.4})
# ---- score
def ks(f,d,b=.5,dec=.996):
    n=int(SR/f);buf=lp(rng.uniform(-1,1,n),2500+f*4);out=np.empty(int(d*SR));p=buf.copy();i=0
    while i<len(out):
        m=min(n,len(out)-i);out[i:i+m]=p[:m];p=dec*((1-b)*p+b*np.roll(p,1));i+=n
    return out*np.minimum(1,(d-T(d))/.04)
midi=lambda m:440*2**((m-69)/12);cache={}
def pluck(m,d=.5):
    k=(m,d)
    if k not in cache:cache[k]=ks(midi(m),d)*.5
    return cache[k]
def piano(m,d=2.6):
    k=('p',m,d)
    if k not in cache:t=T(d);f=midi(m);cache[k]=sum(a*np.sin(2*np.pi*f*h*(1+.0004*h*h)*t)*np.exp(-t*(1.1+h*.75)) for h,a in enumerate((1,.45,.22,.1,.05),1))*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.1)*.3
    return cache[k]
def pad(ms,d):t=T(d);return lp(sum(np.sin(2*np.pi*midi(m)*(1+q)*t+m) for m in ms for q in(-.0025,.0025)),1400)*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)*.045
mus=np.zeros(N+SR*4)
def put(at,x,g=1.):
    i=int(at*SR)
    if i<0 or i>=len(mus):return
    x=x[:len(mus)-i];mus[i:i+len(x)]+=x*g
kick=thump(62,.22);hat=hp(nz(.04),7000)*np.exp(-T(.04)*90)*.25;clap=bp(nz(.13),900,3500)*np.exp(-T(.13)*32)*.4
LN={l['id']:l for l in TL['lines']};st=lambda i:LN[i]['start'];en=lambda i:LN[i]['start']+LN[i]['dur']
def comic(a,b,bpm,ch,mel,drums=1,g=1.,swing=.12):
    q=60/bpm;n=0;t=a
    while t<b-.05:
        c=ch[(n//8)%len(ch)];e=n%8;tt=t+(q/2*swing if e%2 else 0)
        if e in(0,4):put(tt,pluck(c[0]-(0 if e==0 else 5),.5),g*.85)
        if e in(2,6) or(e==3 and n%16>8):[put(tt+k*.008,pluck(m,.28),g*.36) for k,m in enumerate(c[1:])]
        m=mel[n%len(mel)]
        if m:put(tt,pluck(m,.42),g*.5)
        if drums:
            if e in(0,4):put(tt,kick,g*.35)
            if e in(2,6) and drums>1:put(tt,clap,g*.4)
            if e%2:put(tt,hat,g*.35)
        n+=1;t+=q/2
C=(48,64,67,72);A=(45,60,64,69);F=(41,60,65,69);G=(43,59,62,67);Dm=(50,62,65,69);Em=(40,59,64,67)
M1=[76,0,79,0,0,76,74,0,72,0,0,69,72,0,0,0,77,0,76,0,74,0,72,0,74,0,71,0,67,0,0,0];M2=[72,72,0,76,0,79,0,76,81,0,79,0,76,0,74,0,77,77,0,81,0,79,0,77,74,0,79,0,0,83,79,0];M3=[64,0,0,67,0,63,0,0,64,0,0,60,0,59,0,0]
def slow(a,b,ch,q,g):
    t=a;n=0
    while t<b-.4:
        c=ch[n%len(ch)];put(t,piano(c[0]),g*.8)
        for k,m in enumerate(c[1:]):put(t+q*(k+1)*.5,piano(m,2.2),g*.55)
        n+=1;t+=q*len(c)*.5
LOUD=();exec(compile(open('nhac.py',encoding='utf-8').read(),'nhac.py','exec'))
def rev(x,d=1.4,m=.18):ir=nz(d)*np.exp(-T(d)*4.2);ir=bp(ir,300,6000);ir/=np.sqrt(np.sum(ir**2));return x+m*fftconvolve(x,ir)[:len(x)]
mus=rev(mus)[:N];mus/=np.percentile(np.abs(mus),99.7)/.5
fx=np.zeros(N+SR*4)
for n,at,v in SFX:
    x=FX[n]();i=max(0,int(at*SR));x=x[:len(fx)-i]
    if len(x)<20:continue
    fx[i:i+len(x)]+=x*v*.5
fx=rev(fx,.7,.08)[:N];vo=np.zeros(N)
for l in TL['lines']:
    a=np.load(f"audio/{l['id']}.npy").astype(float);
    if l['id'] in LOUD:a=np.tanh(a*1.7)*.85;d=int(.19*SR);e=np.zeros(len(a)+2*d);e[:len(a)]+=a;e[d:d+len(a)]+=a*.2;e[2*d:2*d+len(a)]+=a*.08;a=e
    i=int(l['start']*SR);a=a[:N-i];vo[i:i+len(a)]+=a
k=int(.09*SR);e=np.sqrt(np.maximum(0,fftconvolve(vo**2,np.ones(k)/k,'same')));duck=1-.62*np.clip(e/.06,0,1);duck=lp(duck,5,1)
mix=vo*1.0+mus*duck*.34+fx*(.55+.45*duck)*.62
side=lp(np.roll(mus,int(.011*SR)),6000)*duck*.09;Y=np.stack([mix+side,mix-side],1);Y=np.tanh(Y*1.05)*.93;sf.write('work/mix.wav',Y.astype(np.float32),SR);print('mix',len(Y)/SR,'peak',abs(Y).max())

np.save('work/stems.npy',np.stack([vo,mus*duck*.34,fx*(.55+.45*duck)*.62]).astype(np.float32)[:,::4])
