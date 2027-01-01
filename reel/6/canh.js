// Reel 6: thử luật "lát nữa". Lấy lời đoạn đầu tập 2, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,dark,bubble,hips,armsUp,bob,txt,HAND} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,phone2,noTent,tentAt,na,lon,ghe,menuR,bowl2} from '/tap-2/do-dung.js';
import {canNa,canTuan,tuoiDoc,mot,nen} from '/tap-2/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Em gái bạn|sáu tuổi.|Bạn nói|bốn câu,|nó lên mười.',O15:'Nhà này,|ai bảo em|lát nữa,|thì em|lớn thêm|một tuổi luôn!',O16:'Rồi rồi,|lát nữa!',R5:'Thế anh|chơi với em|chưa?',R6:'Tí nữa.',R7:'Tám tuổi.',R8:'Để mai.',R9:'Chín tuổi.',R10:'Năm phút|nữa thôi!',R11:'Mười tuổi.|Bằng tuổi bạn.|Nói kiểu gì|cũng tính.|Cứ hẹn,|là lớn.',R12b:'Em bỏ dép|ra xem nào!'};
const game={mood:'neutral',mouth:'smile',look:[0,.9],...phone2};
const chop=t=>.3+.7*(Math.sin(t*37)>.1?1:0);
const hoi=(n,p={},o={})=>canNa(n,-.25,.95,{mood:'tender',mouth:'smile',turn:-.2,look:[-.5,-.4],...p},{on:tentAt(1.1),az:-8,...o});
const tuan=(p,o={})=>canTuan(-1.15,.95,{turn:.2,look:[.7,.2],...p},{on:tentAt(.95),az:10,...o});
const vot=(a,b,o={})=>({...K,on:tentAt(.75),cam:ngam(-.25,.78,.95,1.75,{az:8,cao:.42}),blur:3,ents:[lon(a,b,.1,-.25,.95,{mood:'open',mouth:'smile',look:[0,.6],handL:[-28,-8],handR:[28,-8],modeL:'open',modeR:'open'})],fx:[tuoiDoc(b)],sfx:[['slideup',.05,1],['pop',.2,.6]],...o});
const danhSach=(g,t)=>{nen(g,'#ffd9e6','#f7a8c4');g.translate(540,720);g.rotate(-.02);g.beginPath();g.roundRect(-440,-460,880,900,30);g.fillStyle='#fffdf4';g.fill();g.lineWidth=12;g.strokeStyle=OUT;g.stroke();['Lát nữa','Tí nữa','Để mai','Năm phút nữa'].forEach((s,i)=>{const at=.1+i*.3;if(t<at)return;g.save();g.translate(-70,-330+i*165);const u=back((t-at)/.2);g.scale(u,u);txt(g,s,0,30,104,OUT,HAND);g.beginPath();g.moveTo(290,-10);g.lineTo(325,34);g.lineTo(400,-64);g.lineWidth=24;g.lineCap=g.lineJoin='round';g.strokeStyle='#e8503a';g.stroke();g.restore();});if(t>1.5){const u=back((t-1.5)/.25);g.translate(0,350);g.scale(u,u);txt(g,'= +1 TUỔI',0,26,120,'#d6336c');}};
export const SHOTS=[
['MO',0,{...K,on:tentAt(1.2),cam:ngam(-.62,.86,.95,1.95,{az:-4,cao:.42}),blur:3,ents:[C('you',-1.05,.95,{mood:'smug',turn:.25,look:[.9,.4]}),na(6,-.2,.95,{mood:'happy',mouth:'smile',turn:-.1,look:[-.6,-.6]})],fx:[tuoiDoc(6,.3)],sfx:[['pop',.3,.7]]}],
['MO',5,{...K,on:tentAt(1.2),cam:ngam(-1.05,.98,.95,1.5,{az:6,cao:.46}),blur:4,ents:[C('you',-1.05,.95,game)],fx:[(g,t)=>{const n=Math.min(4,1+Math.floor(t/.17));boom(n+' CÂU',540,330,190,(n-1)*.17)(g,t);}],sfx:[['tick',0,.8],['tick',.17,.8],['tick',.34,.8],['tick',.51,.8]]}],
['MO',9,{...K,on:tentAt(1.2),cam:ngam(-.62,.9,.95,1.95,{az:-4,el:-2,cao:.43}),blur:3,ents:[C('you',-1.05,.95,{mood:'shock',turn:.25,look:[.9,0],handL:[-20,-30],modeL:'open'}),lon(6,10,.05,-.2,.95,{mood:'grin',look:[-.6,-.1],...hips})],fx:[doc(rays('rgba(255,179,209,.45)',30,470),800),tuoiDoc(10,.3)],sfx:[['slideup',.03,1],['sting',.35,.7]]}],
['O15',0,{...KN,cam:ngam(-.35,.74,.95,1.5,{az:4,cao:.42}),cam2:ngam(-.35,.74,.95,1.15,{az:2,cao:.42}),ease:'lin',blur:5,on:(u,t)=>{u.lamp.intensity=13*chop(t);},ents:[na(6,-.35,.95,{mood:'angry',look:[-.4,-.6],turn:-.15})],fx:[doc(dark(.8),760)],sfx:[['wind',0,.7]]}],
['O15',7,{...KN,cam:ngam(-.35,.82,.95,1.6,{az:12,el:3,f:46,cao:.45}),dutch:-.08,shake:.05,shakeDecay:2,blur:2,on:(u,t)=>{u.lamp.intensity=13*chop(t);},ents:[na(6,-.35,.95,{mood:'angry',look:[-.4,-.6],turn:-.15,pigUp:1.3,frontR:1,handR:[62,-80],modeR:'point',handL:[-40,20]})],fx:[doc(flash('#fff',.25)),doc(rays('rgba(255,179,209,.45)',34,430),760),doc(dark(.7),760)],sfx:[['thunder',0,1]]}],
['O16',0,{...K,on:tentAt(.8),cam:ngam(-1.55,.98,.4,1.4,{az:10,cao:.42}),blur:4,ents:[C('you',-1.55,.4,game)]}],
['O16','+0.05',vot(6,7,{fx:[tuoiDoc(7,.25)]})],
['R5',0,hoi(7)],
['R6',0,tuan({mood:'evil'})],
['R7',0,vot(7,8)],
['R8',0,tuan({mood:'smug',handR:[62,-34],modeR:'point'},{rong:1.45})],
['R9',0,vot(8,9,{cam:ngam(-.25,.8,.95,1.75,{az:-14,el:-3,cao:.42})})],
['R10',0,tuan({mood:'yell'},{rong:1.1})],
['R11',0,vot(9,10,{cam:ngam(-.25,.9,.95,1.8,{az:8,el:-8,f:46,cao:.43}),dutch:.05})],
['R11',2,{...K,on:tentAt(1.2),cam:ngam(-.62,.98,.95,1.95,{az:-4,cao:.42}),blur:3,ents:[C('you',-1.05,.95,{mood:'shock',turn:.25,look:[.9,0],handL:[-20,-30],modeL:'open'}),C('na10',-.2,.95,{mood:'grin',turn:-.1,look:[-.6,-.1],...hips})],sfx:[['sting',.05,.6]]}],
['R11',5,{flat:danhSach,sfx:[['page',0,.6],['stamp',.1,.6],['stamp',.4,.6],['stamp',.7,.6],['stamp',1.0,.6],['shine',1.5,.8]]}],
['R12b',0,{...K,on:tentAt(1.4),cam:ngam(-.55,.98,.95,1.8,{az:-4,cao:.43}),blur:3,ents:[C('you',-.92,1.0,{mood:'suspicious',turn:.3,look:[.7,.4],handR:[78,-96],frontR:1,modeR:'open'},{a:t=>({y:.075*eo((t-.2)/.4)})}),C('na10',-.24,.95,{mood:'open',mouth:'smallsmile',turn:-.25,look:[-.7,0]})],sfx:[['tiptoe',.1,.6]]}],
['R12b','+0.05',{...K,on:tentAt(1.4),cam:ngam(-.38,.72,.95,2.1,{az:-4,el:4,cao:.45}),blur:3,ents:[C('you',-.92,.95,{mood:'deadpan',turn:.3,look:[.7,.1]},{y:.075}),C('na10cd',-.24,.95,{mood:'grin',turn:-.25,look:[-.7,.1],...hips}),X('dep',.38,.03,1.1,.9)],sfx:[['boing',.05,.5],['silence',.4,1]]}],
['R12b','+1.15',{...K,on:tentAt(1.4),cam:ngam(-.42,.86,.95,2.2,{az:-2,el:3,cao:.47}),blur:4,ents:[C('you',-.92,.95,{mood:'sweat',mouth:'grin',turn:.2,look:[.7,0]}),C('na10cd',-.24,.95,{mood:'smug',turn:-.15,look:[-.6,0],...hips}),X('dep',.38,.03,1.1,.9)],fx:theKet('Xem trọn tập 2'),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
