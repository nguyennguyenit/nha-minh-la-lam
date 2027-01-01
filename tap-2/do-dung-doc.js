// Hàm dựng cảnh khung dọc dùng chung cho các reel lấy từ tập 2.
import {OUT,drawChar} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,hips,armsUp,bob,txt,HAND,hold2} from '/dung-canh.js';
import {ngam,doc} from '/khung-doc.js';
import {K,KN,phone2,tentAt,na,lon,age,tuoi,game} from '/tap-2/do-dung.js';
const MAT={na:.69,na10:.93,nat:1.09,nal:1.24};
export const mat=a=>{const q=age(a);return MAT[q.c]*q.k;};
export const bai={...hold2('exam',{fix:0},0,22,0,.32)};
export const tuoiDoc=(n,t0=.15)=>tuoi(n,540,330,t0);
export const mot=(s='+1 m',t0=.2,y=330)=>boom(s,540,y,190,t0);
// cận mặt Na ở tuổi a, cận mặt Tuấn (y: chân cách sàn bao nhiêu)
export const canNa=(a,x,z,p,{rong=1.3,az=0,el=3,f=40,cao=.4,...s}={})=>({...K,cam:ngam(x,mat(a),z,rong,{az,el,f,cao}),blur:4,ents:[na(a,x,z,p)],...s});
export const canTuan=(x,z,p,{rong=1.3,az=0,el=3,f=40,cao=.4,y=0,...s}={})=>({...K,cam:ngam(x,y+.98,z,rong,{az,el,f,cao}),blur:4,ents:[C('you',x,z,p,{y})],...s});
// tờ giấy, đồ vật phóng to trên nền màu
export const nen=(g,a,b)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,0,1080,1920);};
export const toDoc=(prop,k,o={},a='#f7d9a8',b='#eeb983',y=720)=>(g,t)=>{nen(g,a,b);g.save();g.translate(540,y);const s=k*(1+t*.015);g.scale(s,s);P[prop](g,{t,...o});g.restore();};
// Màn hình trò chơi nằm ngang trong chiếc điện thoại
export const choi=(o,tren)=>(g,t,T,x)=>{nen(g,'#2a1a55','#5a3596');g.save();g.beginPath();g.roundRect(14,400,1052,650,56);g.fillStyle='#2b2b38';g.fill();g.lineWidth=12;g.strokeStyle=OUT;g.stroke();g.beginPath();g.roundRect(40,426,1000,598,34);g.clip();g.translate(-8,426);g.scale(.555,.555);game(o)(g,t,T,x);g.restore();if(tren){g.save();boom(tren,540,270,150,.05)(g,t);g.restore();}};
// Khung gọi hình dọc: tên người gọi góc trái, hình mình góc phải
const CAO={nal:386,nat:340,na:215,you:305};
export const goi=(ten,c,p,k=1)=>(g,t)=>{g.beginPath();g.rect(0,0,1080,1920);g.roundRect(22,22,1036,1876,90);g.fillStyle='#2b2b38';g.fill('evenodd');g.beginPath();g.roundRect(22,22,1036,1876,90);g.lineWidth=10;g.strokeStyle=OUT;g.stroke();
 g.beginPath();g.roundRect(80,200,300,100,50);g.fillStyle='rgba(20,14,36,.6)';g.fill();txt(g,ten,230,270,60,'#fff');
 if(c){g.beginPath();g.roundRect(700,190,310,350,40);g.save();g.clip();g.fillStyle='#b9ddc4';g.fillRect(700,190,310,350);g.translate(855,190+185+CAO[c]);g.scale(1.45*k,1.45*k);drawChar(g,c,{noLegs:1,...p},t);g.restore();g.beginPath();g.roundRect(700,190,310,350,40);g.lineWidth=10;g.strokeStyle='#fff';g.stroke();}};
// Năm câu "lát nữa": Tuấn bay dần lên trần, Na từ mười lăm lên hai mươi
export const TRAN=1.68;
const bam=(p,y,o)=>({...KN,on:tentAt(-2.4),ents:[C('you',-1.15,.9,{mood:'neutral',mouth:'smile',float:.8,look:[0,.9],...phone2,...p},{a:t=>({y:rise(t,-.02,y-.42,y,.35)})})],...o});
export const namCau=[
['K4',0,{...KN,on:tentAt(-2.4),cam:ngam(-1.15,1,.9,1.3,{az:6,cao:.4}),blur:4,ents:[C('you',-1.15,.9,{mood:'evil',look:[.6,0],...phone2})]}],
['K4',2,{...KN,on:tentAt(-2.4),cam:ngam(.9,.95,-.2,1.9,{az:-10,cao:.42}),ents:[lon(15,17,.05,.9,-.2,{mood:'open',mouth:'o',look:[0,.4]})],sfx:[['slideup',.02,.9]]}],
['K4',4,{...bam({},.85,{cam:ngam(-1.15,1.75,.9,1.8,{az:8,el:-4,cao:.44})}),fx:[mot('+2 m',.05)],sfx:[['slideup',0,.9]]}],
['K4',6,{...KN,on:tentAt(-2.4),cam:ngam(.9,1.05,-.2,2.0,{az:-12,el:-6,cao:.42}),ents:[lon(17,19,.05,.9,-.2,{mood:'worry',mouth:'o',look:[0,.4]})],sfx:[['slideup',.02,.9]]}],
['K4',8,{...bam({mood:'open',mouth:'o',tuftUp:1},TRAN,{cam:ngam(-1.15,2.4,.9,2.0,{az:8,el:-8,f:46,cao:.42}),shake:.08}),fx:[boom('CỘP!',540,330,190,.3)],sfx:[['slideup',0,.9],['thud',.3,1]]}],
['K5',0,{...KN,on:tentAt(-2.4),cam:ngam(.9,1.1,-.2,2.1,{az:-12,el:-8,cao:.44}),dutch:.05,ents:[lon(19,20,.1,.9,-.2,{mood:'neutral',look:[0,.2],...hips})],fx:[doc(rays('rgba(255,179,209,.35)',30,480),800),tuoiDoc(20,.3)],sfx:[['slideup',.05,1],['sting',.4,.7]]}],
];
