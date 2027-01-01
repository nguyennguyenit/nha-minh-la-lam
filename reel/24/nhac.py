# Nhạc reel 24: tưng tửng lúc ông cãi, tắt khi ông hé mắt, piano lúc ông đợi cửa, rồi tưng tửng lại ở câu cuối.
# tiếng ngáy: hít vào rung rung, thở ra xì nhẹ
def _ngay():
    a=T(.75);h=bp(nz(.75),110,900)*(.35+.65*(np.sin(2*np.pi*27*a)>0))*np.sin(np.pi*a/.75)**1.2*1.5+np.sin(2*np.pi*np.cumsum(78+16*a)/SR)*np.sin(np.pi*a/.75)*.25
    b=T(.6);p=bp(nz(.6),700,1900)*np.sin(np.pi*b/.6)**1.5*.35
    return lay((0,h),(.85,p))*1.6
FX['ngay']=_ngay
comic(0,en('MO')+.2,112,[C,A,F,G],M3,1,.8);comic(st('A1'),en('A2')+.15,96,[A,F],M3,0,.55)
comic(st('A4'),en('A9')+.05,118,[C,A,F,G],M1,1,.9);comic(st('A11'),en('A11')+.7,126,[F,G],M2,1,.9)
slow(st('A12')+.1,st('A17')-.1,[(45,60,64,69),(41,57,60,65),(48,60,64,67),(43,59,62,67)],1.05,.95);put(st('A14'),pad((53,57,60,65),st('A17')-st('A14')),.8)
slow(st('A18')+.1,en('A19')+.6,[(41,57,60,65),(48,60,64,67)],1.0,.9)
comic(st('A20')-.1,en('A21')+2.9,116,[C,F,G,C],M2,1,.85)
LOUD=()
