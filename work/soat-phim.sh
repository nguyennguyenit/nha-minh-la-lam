#!/bin/bash
# Soát phim đã xuất:  TAP=tap-2 bash work/soat-phim.sh phim.mp4
f=$1; o=$TAP/work/soat; mkdir -p $o
ffprobe -v error -show_entries stream=codec_type,width,height,avg_frame_rate,nb_frames,duration -of compact $f
(ffmpeg -hide_banner -nostats -i $f -an -vf "scale=480:-2,blackdetect=d=0.3:pix_th=0.06,freezedetect=n=0.0003:d=2.5" -f null - 2>&1 | grep -E "black_start|freeze_(start|duration)" | sed 's/.*] //' > $o/hinh.txt) &
(ffmpeg -hide_banner -nostats -i $f -vn -af "ebur128=peak=true" -f null - 2>&1 | grep -E "^ +(I|LRA|Peak):" > $o/am.txt; ffmpeg -hide_banner -nostats -i $f -vn -af "silencedetect=n=-50dB:d=1.2" -f null - 2>&1 | grep silence_ | sed 's/.*] //' >> $o/am.txt) &
wait; echo "== hình"; cat $o/hinh.txt; echo "== âm"; cat $o/am.txt
