#!/bin/bash
# Xem các cảnh của vài câu, mỗi cảnh hai thời điểm:  TAP=tap-2 bash work/xem-ma-cau.sh ra.jpg "C7 C7b" [cột] [bề rộng]
T=$(node -e "const s=JSON.parse(require('fs').readFileSync(process.env.TAP+'/work/shots.json'));const q='$2'.split(' ');console.log(s.filter(x=>q.includes(x[1])).flatMap(x=>[.25,.85].map(u=>(x[2]+x[3]*u).toFixed(3))).join(','))")
node render.mjs times $1 $T ${3:-6} ${4:-330} 2>&1 | grep -v note
