#!/bin/bash
# Xem vài khung của nhiều reel cùng lúc:  bash work/xem-luoi.sh "0,1,2" 6 7   (ảnh ở reel/N/work/luoi.jpg)
export T=$1; shift; printf '%s\n' "$@" | xargs -P 5 -I{} bash -c 'TAP=reel/{} node render.mjs times reel/{}/work/luoi.jpg $T 12 160'
