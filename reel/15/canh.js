// Reel 15: lớp năm ngồi lớp một, trả lời tranh của em. Lấy lời tập 3, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,hold2,notes} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,tay,dinh,lung,doi,mayDinh,nghe,ngon,WC,cuaWC,nho,tamPhong,banDai,quatMuoi,yS,nB,yB,nR,LH} from '/tap-3/do-dung.js';
import * as D from '/tap-3/do-dung-doc.js';
const {ca,cachD,nhan,ngang,nhoD}=D;
export {SIZE};export const before=D.truoc;
const NGAT={...D.NGAT,MO:'Bạn học|lớp năm,|mà sáng nay|ngồi lớp một.|Tại bạn với|em gái,|dính lưng|vào nhau.'};
const {bangXuong,cuoiLop,co,ban,lopT,vo,muoi,gioB,dui,dem,bangDoc}=D;
const goi={mood:'tender',mouth:'smile',turn:.2,look:[.4,.2]};
export const SHOTS=[
['MO',0,bangXuong([...lopT({mood:'open',mouth:'o'}),yS({mood:'sweat',mouth:'teeth',lean:.05,handL:[-24,20],handR:[24,20]},{y:.3}),nB()],{cam:ngam(-.1,1.02,2.1,2.1,{az:180,el:5,f:58}),blur:2,sfx:[['bell',0,.6],['creak',1.1,.7]]})],
['MO',10,ca(0,.86,.3,1.7,lung(0,.3,{mood:'angry',...cross},{mood:'angry',...cross},{free:1,a:{a:t=>({x:lerp(-.72,-.29,eo((t-.85)/.2)),p:{mood:t>1.0?'shock':'angry'}})},b:{a:t=>({x:lerp(.72,.29,eo((t-.85)/.2)),p:{mood:t>1.0?'shock':'angry'}})}}),{s:K,fx:[cachD(1.02)],sfx:[['whoosh',.75,.6],['clonk',1.02,1]]})],
['K20',0,ban({mood:'open',mouth:'smallsmile',look:[.7,-.1],turn:.25})],
['K40',0,dui({sfx:[['brush',.1,.4]]})],
['K40',4,dem({sfx:[['tap',.1,.5],['tap',.34,.5],['tap',.58,.5],['tap',.82,.5]]})],
['K40',9,co({mood:'shock',look:[.1,.3]},{cam:ngam(-.2,1.18,-2.2,1.15,{az:6,el:3,f:50}),shake:.03,sfx:[['sting',0,.4]]})],
['K41',0,bangXuong([yS({mood:'sweat',look:[0,-.4],handL:[-34,-86],frontL:1,modeL:'open'}),nB()])],
['K7',0,bangXuong([...lopT({},vo),yS({mood:'smug',mouth:'smirk',look:[0,-.1],...muoi}),nB({tilt:-.08})],{cam:ngam(-.15,1.08,2.1,1.9,{az:180,el:4,f:55}),blur:2,sfx:[['stamp',.55,.7],['applause',.2,.6]]})],
['K7',4,cuoiLop([yB({tilt:.05}),nR({mood:'suspicious',mouth:'frown',look:[-.6,-.1]})],{sfx:[['stamp',.45,.7],['applause',.2,.4]]})],
['K7',8,{flat:ngang(quatMuoi,'#ffe9a8','#ffc84a',.68,700),sfx:[['page',.05,.7],['page',.35,.7],['page',.65,.7],['stamp',1.15,.9]]}],
['K24',0,co({mood:'happy',mouth:'smile',handR:[56,-30],modeR:'point'},{bang2:1})],
['K24',5,{flat:bangDoc('7 + 2 = ?'),sfx:[['scratch',0,.4]]}],
['K25',0,co({...goi,eye:'happy'},{cam:ngam(-.2,1.18,-2.2,1.15,{az:6,el:3,f:50}),bang2:1,sfx:[['shine',.4,.4]]})],
['K25',8,bangXuong([yS({mood:'smug',mouth:'smirk',look:[.2,-.4],turn:.05}),nB({},{a:t=>({p:gioB(t)})})])],
['K13',0,bangXuong([yS({mood:'yell',look:[0,-.3],handL:[-74,-66],modeL:'open',frontL:1}),nB({},{a:t=>({p:gioB(t)})})],{cam:ngam(-.2,1.17,2.02,1.3,{az:180,el:3,f:50})})],
['K26',0,bangXuong([...lopT({mood:'neutral',mouth:'flat'}),yS({mood:'grin',look:[.4,0]},{a:(t,T)=>({p:t>T*.55?{mood:'worry',mouth:'flat',look:[-.6,0]}:{}})}),nB({},{a:t=>({p:gioB(t)})})],{cam:ngam(-.1,1.05,2.1,2.0,{az:180,el:5,f:58}),blur:2,sfx:[['silence',0,1],['crickets',.4,.9]]})],
['K27',0,ban({mood:'worry',mouth:'flat',look:[.8,-.1],turn:.25})],
['K28',0,bangXuong([yS({mood:'suspicious',mouth:'flat',look:[-.8,.1],turn:-.25}),nB({},{a:t=>({p:gioB(t)})})])],
['K29',0,ban({mood:'neutral',mouth:'flat',look:[.8,-.1],turn:.25,handR:[52,-26],modeR:'point',frontR:1})],
['K30',0,co(goi,{cam:ngam(-.2,1.18,-2.2,1.15,{az:6,el:3,f:50}),bang2:1})],
['K30',6,bangXuong([yS({mood:'worry',mouth:'flat',look:[-.8,-.2]}),nB({},{a:t=>({p:gioB(t)})})],{cam2:ngam(.28,1.28,2.24,1.0,{az:182,el:5,f:50}),ease:'lin',sfx:[['softrise',.6,.7]]})],
['K11',0,ca(.1,.74,-.6,1.35,[C('na',.1,-.6,{mood:'worry',mouth:'flat',look:[0,-.3],modeL:'open',frontL:1},{a:t=>({p:{handL:[-62,lerp(24,-86,.5-.5*Math.cos(t*3.6))]}})}),X('bear',-.42,0,-.85,.8),X('cat',.6,0,-.85,.9)],{s:{set:'bedroom'},f:55,fx:[nhoD],sfx:[['tick',.4,.4],['tick',1.6,.4]]})],
['K11',7,cuoiLop([yB(),nR({mood:'worry',mouth:'flat',eye:'open',look:[-.2,-.6],modeR:'open',frontR:1},{a:t=>({p:{handR:[50+Math.sin(t*23)*1.6,-78+Math.sin(t*29)*1.6]}})})])],
['K31',0,co({mood:'open',mouth:'smallsmile',turn:.2,look:[.5,.2],handR:[58,-14],modeR:'open'},{bang2:1})],
['K31',7,bangXuong([yS({mood:'worry',mouth:'flat',look:[-.8,-.1],turn:-.2}),nB({},{a:(t,T)=>{const u=eo((t-.4)/(T*.8));return{p:{...gioB(t),handL:[lerp(-52,-20,u),lerp(-92,44,u)]}};}})],{cam:ngam(.2,1.26,2.24,1.1,{az:182,el:5,f:50}),blur:4,sfx:[['softfall',.5,.8]]})],
['K15',0,cuoiLop([yB(),nR({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[-.3,.7]})],{cam:ngam(.1,1.14,2.24,1.0,{az:4,el:3,f:62})})],
['K15','+0.6',bangXuong([yS({mood:'worry',mouth:'flat',look:[-.8,.4],turn:-.15}),nB({tilt:.08})],{cam:ngam(-.12,1.15,2.05,1.75,{az:180,el:3,f:52,cao:.47}),fx:theKet('Rồi hai đứa','có làm hòa không?'),sfx:[['shine',.05,.5]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
