# Trộn giọng cả nhà vào ba câu hô chung. Chạy ở thư mục film, sau make-voices.py và align.py:  python reel/25/tron-giong.py
# Chạy make-voices.py lại thì ba câu trở về một giọng Tuấn, phải chạy lại lệnh này.
import numpy as np
D='reel/25/audio/'
TRE={'NA':(.02,.42),'ME':(.0,.4),'BA':(.04,.34),'ONG':(.1,.36)}  # vào trễ mấy giây, to bao nhiêu; nhỏ và sát nhau để chữ không nhòe
for k in('3','10','16'):
    a=np.load(f'{D}A{k}.npy').astype(float);P=[(0,a)]
    for v,(t,g) in TRE.items():P.append((int(t*48000),np.load(f'{D}X{k}{v}.npy').astype(float)*g))
    y=np.zeros(max(i+len(x) for i,x in P))
    for i,x in P:y[i:i+len(x)]+=x
    np.save(f'{D}A{k}.npy',(np.tanh(y*1.1)*.9).astype(np.float32));print('A'+k,len(y)/48000)
