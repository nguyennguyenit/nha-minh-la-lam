# Nhạc reel 6: lời tuyên bố của Na chỉ có nền trầm, rồi nhanh dần khi thử luật.
comic(0,en('MO')+.3,116,[C,A,F,G],M1);put(st('O15')-.2,pad((45,52,57,60),en('O15')-st('O15')+.7),1.2)
comic(st('O16'),st('R5')-.1,118,[A,F,G,C],M2,1,.8);comic(st('R5'),en('R12b')+.05,126,[F,G,Em,A],M2,2,.9)
for k,f in enumerate((60,64,67,72,76)):put(en('R12b')+1.2+k*.05,pluck(f,.6),.7)
LOUD=('O15',)
