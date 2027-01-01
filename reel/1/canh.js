// Reel 1: đoạn mở đầu của tập 1, quay lại cho khung dọc.
import {C,X,cl,lerp,back,rise,boom,rays,bubble,kids,up,cross,hips,armsUp} from '/dung-canh.js';
import {SIZE,ngam,doc,to,lopDoc,theKet,phuDe} from '/khung-doc.js';
export {SIZE};
const lop={set:'classroom'},quat=(a,v)=>(u,t)=>{u.fan.rotation.y=a+t*v;};
const troi={set:'sky'},lo=(a,s=1.8)=>t=>Math.sin(t*s)*a;
const NGAT={H1:'Nếu mỗi lần|nói dối,|bạn lại bay lên|một mét thì sao?',H2:'Sáng nay,|cô giáo hỏi|bài tập|của bạn đâu.',H3:'Dạ, con chó|nhà em|ăn mất rồi ạ.',H4:'Chân bạn,|rời khỏi sàn.',H5:'Thật không?',H6:'Dạ thật ạ.',H7:'Thêm một|mét nữa.|Tóc bạn mắc|vào quạt trần.',H8:'Thế nhà em|nuôi chó|giống gì?',H9:'Nhà bạn nuôi|một con cá vàng.',H10:'Cả lớp|ngước lên.|Thằng Bảo|giơ tay.',H11:'Thưa cô,|em cũng muốn|học ở trên đó.',R3:'Còn bạn,|hôm nay|bạn đang ở|độ cao mấy mét?|Bình luận đi.|Nhớ nói thật,|không là|bay đấy.'};
export const SHOTS=[
['H1',0,{set:'court',cam:ngam(-2.35,.98,.4,1.3,{az:10,el:4,cao:.4}),blur:4,ents:[C('you',-2.35,.4,{mood:'smug',turn:.2,look:[.4,0],handR:[26,-58],modeR:'point'})],sfx:[['pop',.05,.6]]}],
['H1',5,{set:'court',cam:ngam(-2.35,1.95,.4,1.8,{az:-6,el:-7,f:46,cao:.45}),ents:[C('you',-2.35,.4,{mood:'shock',tuftUp:0,...armsUp},{a:t=>({y:rise(t,.12,0,1),p:{float:cl(t*3),tuftUp:cl(t*3)}})})],fx:[boom('+1 m',540,330,200,.2)],sfx:[['slideup',.08,1]]}],
['H2',0,{...lop,cam:ngam(-.3,1.15,-1.75,1.95,{az:40,el:6,f:44,cao:.37}),ents:[C('co',-1.15,-2.1,{mood:'suspicious',turn:.6,handR:[52,18],modeR:'open'}),C('you',.35,-1.35,{mood:'sweat',turn:-.6,look:[-.6,-.3],handL:[10,62],handR:[-6,60]})],sfx:[['bell',0,.5]]}],
['H2',5,{...lop,cam:ngam(-1.15,1.22,-2.1,1.15,{az:22,el:3,cao:.39}),blur:4,ents:[C('co',-1.15,-2.1,{mood:'suspicious',turn:.35,look:[.6,0],...cross})]}],
['H3',0,{...lop,cam:ngam(.35,.95,-1.35,1.25,{az:180,el:7,f:52,cao:.4}),blur:4,fg:false,ents:[...kids({mood:'deadpan'}).filter(k=>k.c!=='bao'),C('you',.35,-1.35,{mood:'sweat',turn:.2,look:[.4,-.2],handL:[-30,14],handR:[30,14],modeL:'open',modeR:'open'},{over:1})]}],
['H4',0,{...lop,cam:ngam(.35,.24,-1.35,.8,{az:0,el:7,f:52,cao:.3}),blur:4,ents:[X('feet',.35,0,-1.35,1,{},{a:t=>({o:{y:rise(t,.35,0,62,.7),t,dai:300}})})],sfx:[['creak',.05,.5],['slideup',.35,.9]]}],
['H5',0,{...lop,cam:ngam(-1.15,1.24,-2.1,1.2,{az:30,el:-6,cao:.4}),blur:4,ents:[C('co',-1.15,-2.1,{mood:'suspicious',lid:.5,turn:.4,look:[.7,-.7],tilt:.08,...hips})]}],
['H6',0,{...lop,cam:ngam(.35,1.95,-1.35,1.25,{az:180,el:-3,f:52,cao:.4}),blur:4,ents:[C('you',.35,-1.35,{mood:'sweat',mouth:'grin',float:1,tuftUp:.5,handL:[-46,20],handR:[46,14],modeL:'open',modeR:'open'},{y:1.0})]}],
['H7',0,{...lop,cam:ngam(-.3,2.7,-1.7,2.1,{az:38,el:-9,f:56,cao:.34}),on:quat(0,5),ents:[C('co',-1.15,-2.1,{mood:'open',turn:.4,look:[.5,-1.2],tilt:-.1}),C('you',.35,-1.35,{mood:'shock',float:1,tuftUp:1},{a:t=>({y:rise(t,.1,1,1.72,.6)})})],fx:[boom('+1 m',250,640,160,.2)],sfx:[['slideup',.08,1]]}],
['H7',6,{...lop,cam:ngam(.35,2.75,-1.35,1.5,{az:-8,el:-12,f:48,cao:.44}),dutch:.06,on:quat(2,7),ents:[C('you',.35,-1.35,{mood:'shock',float:1,tuftUp:1,...armsUp},{a:t=>({y:1.78,p:{spin:t*7,look:[Math.sin(t*9),0]}})})],sfx:[['fan',0,1]]}],
['H8',0,{...lop,cam:ngam(-1.15,1.22,-2.1,1.15,{az:20,el:-5,f:54,cao:.4}),blur:3,ents:[C('co',-1.15,-2.1,{mood:'deadpan',turn:.25,...cross},{a:t=>({p:{look:[.4+Math.sin(t*7)*.3,-1.1]}})})]}],
['H9',0,{set:'home',cam:ngam(0,1.2,.4,1.25,{az:-2,el:4,f:30,cao:.37}),blur:6,fg:false,ents:[X('fish',0,1.25,.4,.95)],sfx:[['bubble',.1,.9]]}],
['H10',0,{...lop,cam:ngam(-.02,1.0,2,1.95,{az:180,el:20,f:52,cao:.345}),ents:lopDoc(up).map((k,i)=>({...k,a:t=>({p:{tilt:-.08+Math.sin(t*1.5+i)*.02}})})),sfx:[['gasp',.05,.6]]}],
['H10',4,{...lop,cam:ngam(.28,1.02,1.25,1.25,{az:177,el:4,cao:.4}),blur:4,ents:[C('bao',.35,1.25,{noLegs:1,mood:'grin',look:[0,-.7]},{y:.1,a:t=>({p:{handR:[lerp(20,90,back((t-.05)/.3)),lerp(30,-108,back((t-.05)/.3))],modeR:'open'}})})],sfx:[['pop',.1,.6]]}],
['H11',5,{...lop,cam:ngam(.35,2.75,-1.35,1.4,{az:6,el:-16,f:48,cao:.44}),on:quat(1,3),ents:[C('you',.35,-1.35,{mood:'sweat',mouth:'grin',float:1,tuftUp:1,handL:[-46,20],handR:[46,-40],modeR:'open'},{a:t=>({y:1.78,p:{spin:Math.sin(t*3)*.5}})})]}],
['H11','+0',{...lop,cam:ngam(-1.15,1.24,-2.1,1.05,{az:24,el:3,cao:.4}),blur:4,ents:[C('co',-1.15,-2.1,{mood:'angry',turn:.35,look:[.6,.1],...cross,glasses:1})],fx:[doc(rays('rgba(227,52,43,.4)',30,330),760)],sfx:[['sting',0,.7]]}],
['R3',0,{...troi,cam:ngam(.05,.95,0,1.6,{az:4,el:4}),ents:[C('you',0,0,{mood:'smug',rot:-.3,float:.6,look:[.3,.1],handL:[22,-62],bendL:1.6,handR:[34,-34],modeR:'point'},{a:t=>({y:lo(.08)(t)})})],sfx:[['ding',.05,.5]]}],
['R3',10,{...troi,cam:ngam(0,.95,0,1.4,{az:-4,el:2,cao:.465}),blur:3,ents:[C('you',0,0,{mood:'grin',float:.5,handL:[-26,-52],modeL:'point'},{a:t=>({y:lo(.05)(t)-.02})})],fx:[to(bubble('Tôi đang ở: ___ mét',0,0,.05,640,-1),540,310,1.3)],sfx:[['pop',.05,.8]]}],
['R3',14,{...troi,cam:ngam(0,.98,0,1.15,{az:0,el:2,cao:.4}),blur:4,ents:[C('you',0,0,{mood:'suspicious',float:.4},{a:t=>({y:lo(.04)(t),p:{handR:[18+Math.sin(t*14)*9,-50],modeR:'point',tilt:.06}})})],sfx:[['tick',.1,.7],['tick',.4,.7],['tick',.7,.7]]}],
['R3','+0.15',{...troi,cam:ngam(0,.95,0,1.85,{az:0,el:3,cao:.465}),blur:4,ents:[C('you',0,0,{mood:'happy',mouth:'grin',float:.6,tuftUp:.5,...armsUp},{a:t=>({y:lo(.06,2.4)(t)})})],
 fx:theKet(),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
