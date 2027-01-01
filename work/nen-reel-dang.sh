#!/bin/bash
# Nén reel xuống dưới 10 MB để tải lên trang:  bash work/nen-reel-dang.sh v3 6 7 8 9 10
v=$1; shift
one(){ n=$1; f=$(ls phim/reel/reel-$n-*-$2.mp4); o=fanpage/dang/reel-$n-$2.mp4; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f | tr -d '\r'); K=$(python -c "print(int(9.55e6*8/$D/1000-165))")
ffmpeg -y -v error -i $f -c:v libx264 -preset slow -b:v ${K}k -pass 1 -passlogfile reel/$n/work/2p -an -f null /dev/null && ffmpeg -y -v error -i $f -c:v libx264 -preset slow -b:v ${K}k -pass 2 -passlogfile reel/$n/work/2p -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart $o
echo $o $(stat -c %s $o) $(ffmpeg -hide_banner -i $o -i $f -lavfi '[0:v][1:v]ssim' -f null - 2>&1 | grep -o 'All:[0-9.]*'); }
export -f one; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c "one {} $v"
