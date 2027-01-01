# Nhạc reel 7: rón rén lúc tính kế, dồn lên ở năm câu "lát nữa".
comic(0,en('MO')+.3,116,[C,A,F,G],M1);comic(st('K2'),en('K3')+.1,100,[(45,57,60,64),(44,56,59,64)],M3,1,.9)
comic(st('K4'),en('K5')+.2,140,[A,F,C,G],M2,2,.9);comic(st('K6')+2.0,en('K6')+.2,96,[(45,57,60,64),(44,56,59,64)],M3,0,.7)
for k,f in enumerate((60,64,67,72,76)):put(en('K6')+.45+k*.05,pluck(f,.6),.7)
LOUD=('K4',)
