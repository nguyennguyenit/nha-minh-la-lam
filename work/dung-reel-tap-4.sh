#!/bin/bash
# Dựng năm reel của tập 4 (reel 19 đến 23), ba reel một lúc:  bash work/dung-reel-tap-4.sh <hậu tố> [số reel ...]
# Tiếng tăng đều một mức rồi chặn đỉnh, không dùng loudnorm, để câu quát và câu nói nhỏ còn cách nhau.
v=$1; shift
one(){ set -e; export PYTHONUTF8=1 TAP=reel/$1; o=phim/reel/reel-$1-$2-$3.mp4; [ ! -e $o ] || { echo "Đã có tệp $o"; exit 1; }
 node render.mjs meta; tts-env/Scripts/python make-audio.py; node render.mjs video x 30 3
 I=$(ffmpeg -hide_banner -nostats -i $TAP/work/mix.wav -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | awk '{print $2}'); G=$(python -c "print(round(-13.7-($I),2))"); echo "tiếng gốc $I LUFS, tăng $G dB"
 ffmpeg -y -v error -f concat -safe 0 -i $TAP/work/parts.txt -i $TAP/work/mix.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -af "volume=${G}dB,alimiter=limit=0.86:attack=3:release=60:level=disabled" -ar 48000 -c:a aac -b:a 256k -shortest -movflags +faststart $o; }
run(){ one $1 $2 $3 > reel/$1/work/dung.log 2>&1; echo "reel-$1 xong mã $?"; grep 'LUFS' reel/$1/work/dung.log; tail -1 reel/$1/work/dung.log; }
export -f one run; printf '%s\n' "19 tron-con-meo" "20 hop-but" "21 doc-bao-bang-chan" "22 cang-quat-cang-be" "23 me-be-ti" | grep -E "^($(echo ${*:-19 20 21 22 23} | tr ' ' '|')) " | xargs -P 3 -L 1 bash -c 'run $0 $1 '$v
