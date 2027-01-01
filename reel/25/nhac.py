# Nhạc reel 25: tưng tửng lúc chụp hỏng, tắt khi Na hỏi, piano lúc nhìn chỗ trống, tưng tửng lại lúc hô thật, piano ở tấm ảnh của bố.
comic(0,en('MO')+.2,112,[C,A,F,G],M3,1,.8);comic(st('A1'),en('A2')+.05,104,[C,F,G,C],M2,0,.7)
comic(st('A4'),en('A9')+.1,118,[C,A,F,G],M1,1,.9);comic(st('A11'),en('A11')+.1,112,[F,G],M3,1,.8)
slow(st('A13')+.2,en('A15')+.1,[(45,60,64,69),(41,57,60,65),(48,60,64,67),(43,59,62,67)],1.05,.95);put(st('A14'),pad((53,57,60,65),en('A15')-st('A14')),.8)
comic(en('A16')+.1,en('A19')-.1,116,[C,F,G,C],M2,1,.85)
slow(st('A20')+.1,TL['total']-.2,[(41,57,60,65),(48,60,64,67),(45,60,64,69),(43,59,62,67),(48,60,64,67)],1.05,.95);put(st('A21'),pad((48,55,60,64),TL['total']-st('A21')),.8)
LOUD=()
