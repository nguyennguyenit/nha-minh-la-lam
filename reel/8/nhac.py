# Nhạc reel 8: vui ở câu mở, nhẹ nhàng lúc gặp cô, ngừng một nhịp khi cô nghe "sáu tuổi", tắt hẳn ở chữ "Nó".
comic(0,en('H2')+.1,116,[C,A,F,G],M1)
comic(st('K8'),en('K8b')+.05,112,[C,F,G,C],M1,1,.8);comic(st('K9'),en('K10'),100,[F,C,G,C],M3,1,.75);comic(st('K11'),en('K12')+.05,108,[F,G,C,A],M1,1,.8)
for k,f in enumerate((60,64,67,72,76)):put(en('K15')+.45+k*.05,pluck(f,.6),.7)
comic(st('K14'),en('K14')+.05,108,[F,G],M1,1,.8)
LOUD=()
