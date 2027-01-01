#!/bin/bash
# Dựng bản v3 của reel 6 đến 10, hai reel một lúc
one(){ n=$1; TAP=reel/$n bash build-video.sh phim/reel/reel-$n-$2-v3.mp4 > reel/$n/work/dung.log 2>&1; echo "reel-$n xong mã $?"; tail -1 reel/$n/work/dung.log; }
export -f one; printf '%s\n' "6 thu-luat-lat-nua" "7 nuoi-nguoi-lon" "8 phu-huynh" "9 bo-goi-ve" "10 nua-cau" | xargs -P 2 -L 1 bash -c 'one $0 $1'
