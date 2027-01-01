# Nhạc reel 3: hăng hái lúc đầu, hụt dần, đàn chậm từ lúc Na buồn.
comic(0,en('H1')+.25,120,[C,F,G,C],M1);comic(st('T1'),en('T2')-.35,120,[C,F,G,C],M1,1,.85);comic(st('T3'),en('T3')+.1,120,[F,G],M2,0,.7);comic(st('T6'),en('T6')+.1,112,[C,F],M1,1,.6);comic(st('T9'),en('T9'),104,[C,F],M1,0,.7)
slow(en('T10')+.05,en('T12')+.5,[(45,60,64,69),(41,57,60,65)],1.0,.85);put(st('T12')-.3,pad((53,57,60),5.4),.9)
for k,f in enumerate((60,64,67,72,76)):put(en('T12')+.55+k*.05,pluck(f,.6),.7)
