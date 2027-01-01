# Nhạc reel 1: nhạc vui mở đầu tập 1, dừng một nhịp trước tiếng quạt, rồi đoạn kết trên trời.
comic(0,en('H7')-1.0,116,[C,A,F,G],M1);comic(st('H8'),en('H11')+.4,116,[C,A,F,G],M1,1,.8)
comic(st('R3')-.1,en('R3')+1.0,120,[F,G,C,A],M2,2)
for k,f in enumerate((60,64,67,72,76)):put(en('R3')+1.15+k*.05,pluck(f,.6),.7)
