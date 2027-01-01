#!/bin/bash
# Dựng năm reel của tập 3 (reel 13 đến 17), ba reel một lúc:  bash work/dung-reel-tap-3.sh <hậu tố>
v=$1
one(){ n=$1; TAP=reel/$n bash build-video.sh phim/reel/reel-$n-$2-$3.mp4 > reel/$n/work/dung.log 2>&1; echo "reel-$n xong mã $?"; tail -1 reel/$n/work/dung.log; }
export -f one; printf '%s\n' "15 ngoi-lop-mot" "14 anh-con-day-khong" "16 dinh-dien-thoai" "13 ra-an-com" "17 bao-doi-dinh" | xargs -P 3 -L 1 bash -c 'one $0 $1 '$v
