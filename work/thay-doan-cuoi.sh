#!/bin/bash
# Dựng lại đoạn cuối từ một khung hình rồi ghép vào phần hình đã có:
#   TAP=tap-2 bash work/thay-doan-cuoi.sh KHUNG_BAT_DAU TONG_SO_KHUNG phim-moi.mp4
set -e
s=$1; n=$2; f=$3; w=${TAP:?}/work
[ ! -e "$f" ] || { echo "Đã có tệp $f"; exit 1; }
rm -f $w/duoi[0-9].mp4
node render.mjs video x 30 3 $(awk "BEGIN{printf \"%.5f\",$s/30}") duoi $(awk "BEGIN{printf \"%.5f\",$n/30}")
for i in 0 1 2; do echo "file duoi$i.mp4"; done > $w/duoi.txt
ffmpeg -y -v error -f concat -safe 0 -i $w/parts.txt -f concat -safe 0 -i $w/duoi.txt -i $w/mix.wav -filter_complex "[0:v]trim=end_frame=$s,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1[v]" -map "[v]" -map 2:a -r 30 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart "$f"
echo GHÉP XONG
