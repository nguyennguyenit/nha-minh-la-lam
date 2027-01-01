# Tìm cảnh quá ngắn hoặc quá dài sau khi có nhịp thật:  TAP=tap-2 python work/canh-ngan.py
import json,os
S=json.load(open(os.environ['TAP']+'/work/shots.json',encoding='utf-8'))
for n,x in enumerate(S):
    if x[3]<.55 or x[3]>7:print(n,x[0],x[1],round(x[2],2),round(x[3],2))
