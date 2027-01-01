#!/bin/bash
# Bảng ảnh mọi cảnh của nhiều reel, lưu ở reel/N/work/xem.jpg:  bash work/xem-reel.sh 6 7 8 9 10
one(){ export TAP=reel/$1; node render.mjs meta; T=$(node -e "const s=JSON.parse(require('fs').readFileSync(process.env.TAP+'/work/shots.json'));console.log(s.map(x=>(x[2]+Math.max(.05,x[3]*.7)).toFixed(3)).join(','))"); node render.mjs times $TAP/work/xem.jpg $T 8 240; }
export -f one; printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'one {}'
