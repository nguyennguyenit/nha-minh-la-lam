#!/bin/bash
# Xem lại vài cảnh theo số thứ tự:  TAP=tap-2 bash work/xem-lai.sh ra.jpg "3 17 40" [cột]
T=$(node -e "const s=JSON.parse(require('fs').readFileSync(process.env.TAP+'/work/shots.json'));console.log('$2'.split(' ').map(i=>s[i]).map(x=>(x[2]+Math.max(.05,x[3]*(+process.argv[1]||.7))).toFixed(3)).join(','))" "${4:-.7}")
node render.mjs times $1 $T ${3:-5} 380
