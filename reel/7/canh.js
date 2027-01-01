// Reel 7: nuôi một người lớn để ký bài điểm ba. Lấy lời tập 2, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,dark,bubble,hips,armsUp,bob,txt,HAND} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,phone2,noTent,tentAt,na,lon,menuR} from '/tap-2/do-dung.js';
import {canNa,canTuan,tuoiDoc,mot,nen,toDoc,bai,namCau,TRAN} from '/tap-2/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Bạn được|ba điểm Toán,|cần chữ ký|người lớn.|Nên bạn|nuôi luôn|một người.',K2:'Bạn nhìn|bài kiểm tra.|Bạn nhìn Na.|Người lớn|ấy à?|Nhà mình|tự nuôi được.|Còn làm sao|cho nó|bé lại,|thì tính sau.',K3:'Anh ơi,|chơi với em|một tí thôi|cũng được.',K4:'Lát nữa!|Lát nữa!|Lát nữa!|Lát nữa!|Lát nữa!',K5:'Năm câu.|Na hai mươi|tuổi.',K6:'Còn bạn thì|dính trên|trần nhà.|Vì cả|năm câu,|chẳng câu nào|là thật.'};
const L={on:tentAt(-2.4),set:'khach',night:1};
const tuan=(p,o={})=>canTuan(-1.15,.9,p,{...L,...o});
const chuKy=(g,t)=>{nen(g,'#fffef6','#f3ecd6');g.fillStyle='#a9c6e8';for(let y=130;y<1900;y+=110)g.fillRect(0,y,1080,5);txt(g,'Chữ ký của',540,470,150,OUT,HAND);txt(g,'người lớn:',540,630,150,OUT,HAND);g.setLineDash([26,20]);g.beginPath();g.moveTo(170,960);g.lineTo(910,960);g.lineWidth=12;g.strokeStyle=OUT;g.stroke();if(Math.sin(t*9)>0)txt(g,'?',540,930,230,'#e8503a');};
export const SHOTS=[
['MO',0,{flat:toDoc('exam',4.6,{fix:0}),sfx:[['paper',0,.7],['stamp',.3,.9]]}],
['MO',5,{flat:chuKy,sfx:[['tick',.1,.7],['tick',.6,.7]]}],
['MO',10,{...KN,on:noTent,cam:ngam(0,1.0,.3,2.0,{az:-6,el:-5,cao:.43}),blur:3,ents:[lon(6,20,.5,.35,.2,{mood:'suspicious',...hips},{},.7),C('you',-.45,.4,{mood:'evil',turn:.35,look:[.8,-.7]})],fx:[doc(rays('rgba(255,179,209,.4)',30,470),800),boom('+1 NGƯỜI LỚN',540,330,120,1.0,'#ffb3d1')],sfx:[['evil',0,.6],['slideup',.45,1],['sting',1.0,.7]]}],
['K2',0,tuan({mood:'worry',look:[.1,.95],...bai},{rong:1.35,az:-8})],
['K2',5,{...L,cam:ngam(.95,1.0,-.2,1.75,{az:-14,cao:.42}),ents:[na(15,.95,-.2,{mood:'happy',mouth:'smile',look:[-.7,.2],...menuR})],fx:[to(bubble('Quán mở cửa!',0,0,.25,520),540,330,1.4)],sfx:[['ding',.05,.4],['pop',.25,.5]]}],
['K2',8,{...tuan({mood:'evil',turn:.25,look:[.8,0]},{rong:1.1,az:10}),fx:[doc(dark(.6),760)],sfx:[['evil',0,.7]]}],
['K2',17,{...L,cam:ngam(-1.15,.98,.9,1.35,{az:4,el:3,cao:.4}),blur:4,ents:[C('you',-1.15,.9,{},{a:t=>({p:t<1.35?{mood:'worry',mouth:'flat',look:[.3,-1]}:{mood:'smug',mouth:'smile',look:[-.5,0],handR:[46+Math.sin(t*13)*14,-30],modeR:'open',frontR:1}})})],sfx:[['hmm',.1,.7],['whoosh',1.4,.5]]}],
['K3',0,canNa(15,.9,-.2,{mood:'tender',mouth:'smile',turn:-.3,look:[-.7,0],...menuR},{...L,rong:1.4,az:-14,fx:[tuoiDoc(15,.3)]})],
...namCau.map(([id,w,s],i)=>[id,w,i===1?{...s,fx:[tuoiDoc(17,.25)]}:i===3?{...s,fx:[tuoiDoc(19,.25)]}:s]),
['K6',0,{...L,cam:ngam(-.45,1.75,.5,2.7,{az:10,el:-3,f:50,cao:.44}),ents:[C('you',-1.05,.9,{mood:'sweat',float:1,tuftUp:-.6,...armsUp},{y:TRAN}),na(20,.35,.2,{mood:'neutral',turn:-.3,look:[-.7,-1]})],sfx:[['silence',.8,1]]}],
['K6',7,{...L,cam:ngam(-1.15,TRAN+.95,.9,1.35,{az:6,el:-10,f:46,cao:.43}),blur:3,ents:[C('you',-1.15,.9,{mood:'deadpan',float:.8,look:[0,.5]},{a:bob(TRAN,.015,2)})]}],
['K6','+0.4',{...L,cam:ngam(-.1,1.12,.4,2.0,{az:0,cao:.46}),blur:4,ents:[na(20,.3,.3,{mood:'suspicious',turn:-.25,look:[-.6,.7],...hips}),C('you',-.5,.5,{mood:'sweat',mouth:'grin',turn:.25,look:[.7,-.8],...bai})],fx:theKet('Xem trọn tập 2'),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
