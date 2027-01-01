#!/bin/bash
# full rebuild: audio mix + picture + mux.  TAP=tap-2 bash build-video.sh output.mp4
set -e
export PYTHONUTF8=1 TAP
[ -d "${TAP:?Chưa chọn tập, ví dụ TAP=tap-2}" ]
: "${1:?Thiếu tên tệp phim mới}"
[ ! -e "$1" ] || { echo "Đã có tệp $1, hãy đặt tên khác"; exit 1; }
node render.mjs meta
tts-env/Scripts/python make-audio.py
node render.mjs video x 30 3
ffmpeg -y -v error -f concat -safe 0 -i $TAP/work/parts.txt -i $TAP/work/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -af loudnorm=I=-14:TP=-1.2:LRA=9 -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart "$1"
echo BUILD OK
