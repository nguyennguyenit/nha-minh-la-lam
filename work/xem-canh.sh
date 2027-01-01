#!/bin/bash
# Bảng ảnh mọi cảnh của một tập, 30 cảnh một tờ:  TAP=tap-2 bash work/xem-canh.sh [tờ đầu] [tờ cuối]
N=$(node -e "console.log(Math.ceil(JSON.parse(require('fs').readFileSync(process.env.TAP+'/work/shots.json')).length/30))")
one(){ T=$(node -e "const s=JSON.parse(require('fs').readFileSync(process.env.TAP+'/work/shots.json')).slice($1*30,$1*30+30);console.log(s.map(x=>(x[2]+Math.max(.05,x[3]*.7)).toFixed(3)).join(','))"); node render.mjs times $TAP/work/to-$1.jpg $T 5 380; }
export -f one; seq ${1:-0} ${2:-$((N-1))} | xargs -P 3 -I{} bash -c 'one {}'
