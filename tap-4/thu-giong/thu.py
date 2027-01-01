# Thu thử câu quát và câu nói nhỏ của tập 4, mỗi câu vài cách viết. Bản đã thu thì không thu lại.
import sys,os;sys.path.insert(0,'.');import saydi
from concurrent.futures import ThreadPoolExecutor
ME='vi-hn-ngoc-lan';B='vi-hn-viet-bach'
T={
'me1-a':(ME,'Tuấn! Mẹ đã bảo bao nhiêu lần rồi!'),
'me1-b':(ME,'TUẤN!!! MẸ ĐÃ BẢO BAO NHIÊU LẦN RỒI!!!'),
'me1-c':(ME,'Tuấn!! Mẹ đã bảo, bao nhiêu lần rồi hả!!'),
'me2-a':(ME,'Tuấn! Bảy giờ rồi!'),
'me2-b':(ME,'TUẤN!!! BẢY GIỜ RỒI!!!'),
'me2-c':(ME,'Tuấn!! Dậy! Bảy giờ rồi!!'),
'b1-a':(B,'Đi ra chỗ khác!'),
'b1-b':(B,'ĐI RA CHỖ KHÁC!!!'),
'b1-c':(B,'Đi! Đi ra chỗ khác!!'),
'nho1':(ME,'Mẹ đã bảo bao nhiêu lần rồi… Uống nước thì ngồi xuống bàn, con nhé.'),
'nho2':(ME,'Tuấn ơi… Bảy giờ rồi con.'),
}
def f(k):
    v,t=T[k];p=f'tap-4/thu-giong/raw/{k}.wav'
    if os.path.exists(p):return 0
    b,n=saydi.speak(t,v);open(p,'wb').write(b);print(k,n,flush=True);return n
try:
    with ThreadPoolExecutor(3) as ex:print('ký tự:',sum(ex.map(f,T)))
except saydi.SaydiError as e:sys.exit(str(e))
