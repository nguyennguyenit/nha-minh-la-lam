# Nhạc reel 2: vui ở tiệm cắt tóc, chậm lại khi chỉ còn mình chú không biết.
comic(0,en('H1')+.25,112,[C,F,G,C],M1);comic(st('B1'),en('B2'),108,[C,F,G,C],M1,1);comic(st('B5'),en('B8')+.3,112,[C,F,G,C],M1,1)
slow(st('B9')-.1,en('B9')+.5,[(45,60,64,69),(41,60,65,69)],1.0,.85);put(st('B9')-.1,pad((53,57,60),4.4),.9)
for k,f in enumerate((60,64,67,72,76)):put(en('B9')+.6+k*.05,pluck(f,.6),.7)
