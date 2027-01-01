# Nhạc reel 26: tưng tửng lúc viết quyết tâm, tắt khi mẹ bay, piano lúc mẹ nói thật, tưng tửng lại sáng hôm sau.
comic(0,en('MO')+.2,112,[C,A,F,G],M3,1,.8);comic(st('A1'),en('A2')+.05,104,[C,F],M3,0,.7)
comic(st('A3'),en('A5')+.05,118,[C,A,F,G],M1,1,.9);comic(st('A7'),en('A11')+.1,112,[C,F,G,C],M2,1,.75)
slow(st('A14')+.2,en('A18')+.3,[(45,60,64,69),(41,57,60,65),(48,60,64,67),(43,59,62,67)],1.05,.95);put(st('A15'),pad((53,57,60,65),en('A18')-st('A15')),.8)
comic(st('A19')+.1,en('A19')+.1,112,[F,G],M3,1,.7)
slow(st('A20'),en('A20')-.1,[(48,60,64,67),(41,57,60,65)],1.0,.8)
comic(st('A21'),TL['total']-.2,118,[C,F,G,C],M2,1,.85)
LOUD=()
