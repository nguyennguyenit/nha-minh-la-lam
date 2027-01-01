# Nhạc reel 10: nhạc trận đấu tắt dần khi Na dừng ở cửa, chỉ còn piano, rồi lặng ở chữ "Lát".
comic(0,en('H2')+.1,116,[C,A,F,G],M1);slow(st('H3'),en('H3')+.4,[(45,60,64,69)],.8,.8);comic(st('W1'),en('W2')+.2,146,[A,F,C,G],M2,2,.95);comic(st('W3'),st('W3')+1.4,146,[A,F],M2,1,.45)
slow(st('W5')+.4,en('W6')+.3,[(45,60,64,69),(41,57,60,65)],1.05,.8)
put(st('W8')+.1,piano(52,4),.6);put(st('W8')+1.5,piano(57,4),.6);slow(en('W8')+.6,en('W8')+2.3,[(48,64,67,72)],.85,.95);put(en('W8')+.4,pad((52,55,60,64),2.1),.9)
LOUD=('W1',)
