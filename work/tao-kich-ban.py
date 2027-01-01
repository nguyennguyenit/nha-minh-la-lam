# Bản đọc được của kịch bản, sinh từ loi.json để không bao giờ lệch.  python work/tao-kich-ban.py tap-2
import json,sys
tap=sys.argv[1];L=json.load(open(f'{tap}/loi.json',encoding='utf-8'));C=json.load(open(f'{tap}/canh-truyen.json',encoding='utf-8'))
WHO={'N':'','BE':'Bạn cùng lớp Na','B':'Tuấn','BAO':'Bảo','NA':'Na','NAT':'Na (12–15 tuổi)','NAL':'Na (20–22 tuổi)','ME':'Mẹ','BO':'Bố','ONG':'Ông','BA':'Bà','CO':'Cô Thảo'}
o=[f"# {C['ten']}","",C['gioi_thieu'],""];sec={c['tu']:c for c in C['canh']};assert set(sec)<={x[0] for x in L}
for i,v,t,g in L:
    if i in sec:c=sec[i];o+=["",f"## {c['ten']}","",f"*Hình: {c['hinh']}*",""]
    o.append(f"- **{WHO[v]}:** \"{t}\"" if WHO[v] else f"- {t}")
open(f"docs/kich-ban-{tap}.md",'w',encoding='utf-8',newline='\n').write('\n'.join(o)+'\n');print(len(o),'dòng')
