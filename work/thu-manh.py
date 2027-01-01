# Thu thử vài cách viết của một mảnh lời ngắn rồi chọn bản sạch.  TAP=tap-3 python work/thu-manh.py N "Quả đầu." "quả đầu,"
import sys,os,ast,re;sys.path.insert(0,'.');import saydi
src=open('make-voices.py',encoding='utf-8').read();ns={};import json,hashlib,subprocess
cast=re.search(r'^CAST=(.*?)\n(?=[a-zA-Z#])',src,re.S|re.M);exec('CAST='+cast.group(1),ns);v=ns['CAST'][sys.argv[1]][0];d='tap-3/work/thu-manh' if os.path.isdir('tap-3/work') else 'work/thu-manh'
for k,x in enumerate(sys.argv[2:]):
    b,n=saydi.speak(x,v);f=f"{d}/{re.sub(r'[^0-9a-zà-ỹ]+','-',x.lower())}{k}.wav";open(f,'wb').write(b);print(f,n)
