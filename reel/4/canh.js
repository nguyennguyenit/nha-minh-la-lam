// Reel 4: úp rổ bằng nói dối. Lấy lời trận chung kết của tập 1, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {C,X,h,cl,lerp,eo,io,back,rise,boom,rays,speed,flash,dark,bubble,notes,crowd,cups,cross,hips,armsUp,hold2,walk,step,paperBg} from '/dung-canh.js';
import {SIZE,ngam,doc,to,lopDoc,theKet,phuDe} from '/khung-doc.js';
export {SIZE};
const bong={set:'court'},troi={set:'sky'};
const NGAT={H1:'Nếu mỗi lần|nói dối,|bạn lại bay lên|một mét thì sao?',K2:'Chung kết|bóng rổ.|Đội bạn|đang thua|hai mươi điểm.',K3:'Ê!|Mày có thích|học Toán không?',K4:'Thích lắm!',K5:'Úp rổ!',K6:'Hôm qua|mày ngủ|sớm không?',K7:'Chín giờ|tao ngủ rồi!',K8:'Úp rổ!',K9:'Trọng tài|lật hết|quyển luật.|Không có|điều nào|cấm nói dối.',K10:'Còn ba giây.|Thằng Bảo|hăng quá,|hét to hết cỡ.',K11:'Mày có|sợ độ cao|không?',K12:'Không hề!',K13:'Đấy là|lời nói dối|to nhất|đời bạn.',K14:'Ở độ cao|ba trăm mét,|một con chim|bay ngang.|Nó nhìn bạn.',K15:'Tao ổn.',K16:'Thêm mười mét.'};
const nay=(at,a,b)=>t=>({y:rise(t,at,a,b,.5),p:{float:cl((t-at)*4),tuftUp:cl((t-at)*4)}});
const up=(o,x,y,mau,rot)=>[flash('#fff',.12),doc(rays('rgba(255,240,160,.55)',30,330),700),boom('ÚP RỔ!',x,y,185,.02,mau,rot)].map((f,i)=>i?f:(g,t)=>{g.globalAlpha=cl(1-t/.12);g.fillStyle='#fff';g.fillRect(0,0,1080,1920);});
const roi=X('ball',6.04,2.6,.05,1,{},{a:t=>({y:2.78-eo(t/.3)*.65-t*t*2,o:{r:t*6}})});
const met=(a,b,d)=>(g,t)=>{const m=Math.floor(lerp(a,b,eo(t/d)));boom(m+' m',540,330,200,-1)(g,t);};
const khoi=(g,t,T,time,proj)=>{const q=proj(4.4,.1,.1);g.globalAlpha=cl(1-t*1.6);g.fillStyle='#fff';for(let i=0;i<9;i++){g.beginPath();g.arc(q.x+(i-4)*(40+t*170),q.y-(i%3)*30,60+t*60-(i%4)*12,0,7);g.fill();}};
const phong=ngam(4.3,1.3,.1,3.1,{az:-10,el:-3,f:56,cao:.5});
export const SHOTS=[
['H1',0,{...bong,cam:ngam(-2.35,.98,.4,1.35,{az:-12,el:4,cao:.4}),blur:4,ents:[C('youteam',-2.35,.4,{mood:'smug',turn:.2,look:[.4,0],handR:[36,30],holdR:h('ball')})],sfx:[['pop',.05,.6]]}],
['H1',5,{...bong,cam:ngam(-2.35,1.95,.4,1.85,{az:8,el:-9,f:46,cao:.45}),ents:[C('youteam',-2.35,.4,{mood:'shock',tuftUp:0,...armsUp},{a:t=>({y:rise(t,.12,0,1),p:{float:cl(t*3),tuftUp:cl(t*3)}})})],fx:[boom('+1 m',540,330,200,.2)],sfx:[['slideup',.08,1]]}],
['K2',0,{...bong,cam:ngam(.15,1.0,.4,2.3,{az:-4,el:9,cao:.42}),on:u=>u.score(41,61,'00:58'),ents:[...crowd(),C('o1',1.0,-1.4,{mood:'smug'}),C('youteam',.6,.2,{mood:'worry',holdR:h('ball'),handR:[30,48]}),C('bao',-.35,.6,{mood:'worry'})],sfx:[['crowd',0,.8],['whistle',.1,.7]]}],
['K2',5,{...bong,cam:ngam(4.4,3.95,-6.8,3.5,{az:-3,el:-6,cao:.38}),blur:0,on:u=>u.score(41,61,'00:58'),ents:[],shake:.02,sfx:[['buzzer',0,.5]]}],
['K3',0,{...bong,cam:ngam(1.3,.98,1.2,1.25,{az:8,el:3,cao:.4}),blur:4,ents:[C('bao',1.3,1.2,{mood:'yell',brow:[-6,-.1],...cups})],fx:[doc(rays('rgba(255,255,255,.5)',22,330),760)]}],
['K4',0,{...bong,cam:ngam(4.6,1.75,.1,1.75,{az:-14,el:-6,f:46,cao:.44}),blur:3,ents:[C('youteam',4.6,.1,{mood:'grin',turn:.3,look:[.6,-.4],handR:[34,30],holdR:h('ball')},{a:nay(.38,0,1.2)})],sfx:[['slideup',.34,1]]}],
['K5',0,{pre:.12,...bong,cam:ngam(5.72,2.6,.05,1.75,{az:-20,el:-3,cao:.42}),blur:2,shake:.09,shakeDecay:4,ents:[C('youteam',5.45,.12,{mood:'yell',float:1,tuftUp:1,handR:[44,-46],handL:[-40,-30],modeL:'open',frontR:1},{a:t=>({x:5.42,y:1.72+Math.sin(t*9)*.03})}),roi],fx:up(0,540,300),sfx:[['dunk',.03,1],['cheer',.15,.8]]}],
['K6',0,{...bong,cam:ngam(1.3,1.0,1.2,1.2,{az:-8,el:2,cao:.4}),blur:4,ents:[C('bao',1.3,1.2,{mood:'yell',brow:[-6,-.1],...cups},{a:t=>({y:Math.abs(Math.sin(t*9))*.05})})],fx:[doc(rays('rgba(255,255,255,.5)',22,330),760)]}],
['K7',0,{...bong,cam:ngam(4.3,1.65,-.1,2.05,{az:16,el:-8,f:48,cao:.42}),blur:3,ents:[C('o1',3.75,-.8,{mood:'shock',look:[.6,-1]}),C('youteam',4.6,.1,{mood:'yell',turn:.2,handR:[36,20],holdR:h('ball')},{a:nay(.55,0,1.3)})],sfx:[['slideup',.5,1]]}],
['K8',0,{pre:.12,...bong,cam:ngam(5.65,2.5,.05,1.9,{az:-12,el:-16,f:46,cao:.42}),blur:2,shake:.1,shakeDecay:4,on:u=>u.score(60,61,'00:12'),ents:[C('youteam',5.3,.12,{mood:'yell',float:1,tuftUp:1,rot:.25,handR:[48,-40],handL:[-40,-40],modeL:'open',frontR:1},{y:1.7}),roi],fx:up(0,540,300,'#ff8a5c',.06),sfx:[['dunk',.03,1],['cheer',.15,1]]}],
['K9',0,{...bong,cam:ngam(-1.2,1.18,.4,1.25,{az:8,el:4,cao:.4}),blur:4,ents:[C('ref',-1.2,.4,{mood:'worry',look:[0,1.1]},{a:t=>({p:{handL:[28,18],handR:[-18,22+Math.sin(t*20)*8],frontL:1,frontR:1,holdL:h('book'),sweat:1}})})],sfx:[['paper',0,.8],['paper',.4,.8],['paper',.8,.8]]}],
['K9',6,{...bong,cam:ngam(-1.32,1.18,.4,1.7,{az:0,el:3,cao:.4}),blur:4,ents:[C('ref',-1.2,.4,{mood:'deadpan',brow:[-8,-.2],tilt:.1,handL:[-62,34],handR:[56,10],modeR:'open',frontL:1,holdL:h('bookcover')})],sfx:[['whistle',.1,.6]]}],
['K10',0,{...bong,cam:ngam(4.4,3.95,-6.8,3.3,{az:-3,el:-6,cao:.38}),blur:0,on:(u,t)=>u.score(60,61,'00:0'+Math.max(0,3-Math.floor(t*1.3))),ents:[],sfx:[['tick',0,1],['tick',.5,1]]}],
['K10',3,{...bong,cam:ngam(1.3,.96,1.2,1.4,{az:6,el:-5,cao:.41}),blur:3,on:u=>u.score(60,61,'00:01'),ents:[C('bao',1.3,1.2,{mood:'evil'},{a:t=>({p:{squash:.1*Math.sin(cl(t/1.4)*3.14),lean:-.18*cl(t/1.2),handL:[-30,20],handR:[30,20]}})})],fx:[doc(dark(.4),760)],sfx:[['inhale',.3,.9]]}],
['K11',0,{...bong,cam:ngam(1.3,.98,1.2,1.35,{az:2,el:0,cao:.4}),cam2:ngam(1.3,.98,1.2,1.0,{az:0,el:0,cao:.4}),shake:.03,shakeDecay:.5,blur:5,ents:[C('bao',1.3,1.2,{mood:'yell',brow:[-8,-.2],...cups})],fx:[doc(rays('rgba(255,120,80,.5)',36,320),760)]}],
['K12',0,{...bong,cam:ngam(4.4,.98,.1,1.25,{az:-8,el:-3,cao:.4}),blur:4,ents:[C('youteam',4.4,.1,{mood:'smug',turn:-.2,tilt:-.06,...hips})]}],
['K12','+0.05',{...bong,cam:ngam(4.4,.95,.1,1.2,{az:-4,el:-4,cao:.4}),blur:4,shake:.03,shakeDecay:-1,ents:[C('youteam',4.4,.1,{mood:'worry',look:[0,1]},{a:t=>({x:4.4+Math.sin(t*60)*.012,y:.02+t*.1,p:{tuftUp:t*2,squash:.12*cl(t*2)}})})],sfx:[['rumble',0,1]]}],
['K13',0,{...bong,cam:phong,cam2:[...phong.slice(0,3),4.35,3.4,0,56],ease:'lin',blur:0,shake:.12,shakeDecay:2,ents:[C('bao',3.4,.7,{mood:'shock',look:[.3,-1.3],tilt:-.1}),C('o1',5.2,-.3,{mood:'shock',look:[-.2,-1.3]}),C('youteam',4.4,.1,{mood:'shock',float:1,tuftUp:1,...armsUp},{noShadow:1,a:t=>({y:.1+Math.pow(t*2.5,2)})})],fx:[khoi],sfx:[['launch',0,1],['gasp',.4,.8]]}],
['K13',4,{...troi,cam:ngam(0,.95,0,2.0,{az:0,el:-3,cao:.44}),wind:15,blur:1,ents:[C('youteam',0,0,{mood:'shock',float:1,tuftUp:1,...armsUp},{a:t=>({y:Math.sin(t*9)*.08,p:{rot:Math.sin(t*5)*.1,hairSwing:Math.sin(t*20)*.1}})})],fx:[doc(speed(1,34),960),met(20,300,1.0)],sfx:[['whoosh',0,1]]}],
['K14',0,{...troi,cam:ngam(0,.85,0,2.1,{az:18,el:48,f:46,cao:.4}),cam2:ngam(0,.85,0,1.9,{az:14,el:44,f:46,cao:.4}),ents:[C('youteam',0,0,{mood:'worry',float:.8,tuftUp:.4,look:[0,1]},{a:t=>({y:Math.sin(t*2)*.06})})],sfx:[['windlow',0,.8]]}],
['K14',6,{...troi,cam:ngam(.1,.95,0,2.05,{az:2,el:2,cao:.42}),ents:[C('youteam',-.42,0,{mood:'worry',float:.8,turn:.4,look:[1,0]},{a:t=>({y:Math.sin(t*2)*.05})}),X('bird',3,1.0,.2,.85,{},{a:t=>({x:lerp(2,.68,eo(t/.9)),y:1.05+Math.sin(t*5)*.05,o:{t}})})],sfx:[['bird',.2,.8]]}],
['K14',11,{...troi,cam:ngam(.68,1.05,.2,1.05,{az:0,el:2,cao:.42}),blur:4,ents:[X('bird',.68,1.05,.2,.85,{lx:-1,ly:0},{a:t=>({y:1.05+Math.sin(t*5)*.03})})],sfx:[['silence',0,1]]}],
['K15',0,{...troi,cam:ngam(-.42,.98,0,1.15,{az:3,el:2,cao:.4}),blur:4,ents:[C('youteam',-.42,0,{mood:'deadpan',float:.7,turn:.35,look:[.7,0],handL:[-24,-40],modeL:'thumb'},{a:t=>({y:Math.sin(t*2)*.04})})]}],
['K15','+0.1',{...troi,cam:ngam(.1,1.0,0,2.05,{az:2,el:2,cao:.46}),ents:[C('youteam',-.42,0,{mood:'deadpan',float:.8,turn:.35,look:[.7,0],handL:[-24,-40],modeL:'thumb'},{a:t=>({y:.02+Math.pow(Math.max(0,t-.22),2)*5})}),X('bird',.68,1.05,.2,.85,{},{a:t=>({o:{lx:-1,ly:-cl((t-.4)*3)*1.3,eye:t>.5?'wide':'dead'}})})],fx:[boom('+10 m',760,350,170,.3)],sfx:[['slideup',.22,1]]}],
['K16','+0.35',{...troi,cam:ngam(0,.95,0,1.85,{az:0,el:3,cao:.465}),blur:4,ents:[C('youteam',0,0,{mood:'sweat',mouth:'grin',float:.6,tuftUp:.5,...armsUp},{a:t=>({y:Math.sin(t*2.4)*.06})})],fx:theKet(),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
// Phim dựng song song nhiều phần, nên bảng điểm phải đặt lại ở mọi cảnh, không trông vào cảnh trước
export const before=(s,list,ud)=>{if(!ud.score)return;const n=list.indexOf(s),o=id=>list.findIndex(q=>q.id===id);ud.score(n>=o('K8')?60:41,61,n>o('K10')?'00:01':n===o('K10')?'00:03':n>=o('K8')?'00:12':'00:58');};
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
