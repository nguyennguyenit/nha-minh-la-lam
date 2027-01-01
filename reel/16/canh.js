// Reel 16: hai cái điện thoại dính vào má. Lấy lời tập 3, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,hold2,notes} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,tay,dinh,lung,doi,mayDinh,nghe,ngon,WC,cuaWC,nho,tamPhong,banDai,quatMuoi,yS,nB,yB,nR,LH} from '/tap-3/do-dung.js';
import * as D from '/tap-3/do-dung-doc.js';
const {ca,cachD,nhan,ngang,nhoD}=D;
export {SIZE};export const before=D.truoc;
const NGAT={...D.NGAT,MO:'Mẹ giận bố,|mà không|chịu nói.|Thế là|cái điện thoại,|dính chặt|vào má mẹ.'};
const {meD,boD,meM,hai,banDoDoc,haiMat}=D;
const naD=(b,o={})=>ca(-.9,.8,-.45,1.25,hai({},b),{az:-6,blur:4,...o});
export const SHOTS=[
['MO',0,meD({mood:'sad',mouth:'flat',look:[-.7,.4],turn:-.2,...nghe('me',-1)},{sfx:[['silence',0,1]]})],
['MO',7,meD({mood:'shock',look:[.7,.1],handL:[-46,10],modeL:'open',handR:[36,-20],modeR:'open',...mayDinh(-1)},{shake:.04,fx:[cachD(.12)],sfx:[['clonk',.12,1],['pop',.15,.5]]})],
['D15',0,meD({mood:'shock',brow:[-10,-.3],look:[-.8,.1],...nghe('me',-1)},{shake:.02,cam:ngam(.1,1.17,.1,1.1,{az:4,el:3,f:45}),sfx:[['creak',.2,.8],['creak',.9,.8]]},{a:t=>({p:{tilt:-.02+.07*Math.sin(t*12),lean:.03*Math.sin(t*12)}})})],
['D6',0,boD({mood:'shock',look:[.6,.2],...mayDinh(1),handR:[40,-20],modeR:'open'},{shake:.05,fx:[cachD(.9)],sfx:[['clonk',.9,1]]})],
['D7',0,boD({mood:'worry',look:[.7,.1],...mayDinh(1),frontR:1,modeR:'open',handR:[34,-34]},{sfx:[['creak',.2,.8]]},{a:t=>({p:{tilt:.07*Math.sin(t*11)}})})],
['D17',0,boD({mood:'worry',look:[-.6,-.1],...nghe('bo',1)},{cam:ngam(.2,1.2,-.5,1.1,{az:10,el:3,f:45})})],
['D17',4,boD({mood:'suspicious',brow:[-6,.2],look:[.9,.1],tilt:-.06,...nghe('bo',1)})],
['D12',0,{flat:banDoDoc,sfx:[['creak',.2,.6],['creak',1.4,.6]]}],
['D12',16,{flat:haiMat({mood:'deadpan'},{mood:'sweat'}),sfx:[['clonk',.1,.6],['crickets',.3,.5]]}],
['D13',0,boD({mood:'sweat',mouth:'wobble',look:[-.6,.1],tilt:.05,...mayDinh(1)},{cam:ngam(.2,.98,-.5,1.75,{az:10,el:3,f:45})},{a:t=>({y:Math.abs(Math.sin(t*9))*.03,p:{footL:[-6,-4-Math.max(0,Math.sin(t*9))*16],footR:[6,-4-Math.max(0,-Math.sin(t*9))*16]}})})],
['D14',0,meD({mood:'deadpan',mouth:'flat',look:[-.8,.1],turn:-.1,...mayDinh(-1)})],
['D14',4,meD({mood:'suspicious',mouth:'frown',look:[-.9,.1],tilt:.1,...mayDinh(-1)},{fx:[notes(330,520)],sfx:[['badsing',.05,1.2],['badsing',1.75,1.2]]})],
['M2',0,naD({mood:'worry',eye:'open',look:[-.8,-.5]},{fx:[nhan('TỐI HÔM SAU')],sfx:[['pop',.05,.5]]})],
['M4',0,meM({mood:'sad',look:[.6,.4]},{r1:1.15,sfx:[['silence',0,1]]})],
['M5',0,naD({mood:'worry',eye:'open',look:[-.8,-.6]})],
['M6',0,meM({mood:'open',mouth:'o',brow:[-5,-.2],look:[.8,.5]},{cam:ngam(-2.5,1.13,-1.0,1.15,{az:12,el:3,f:45})})],
['M7',0,naD({mood:'tender',look:[-.8,-.5]},{cam:ngam(-.8,.74,-.44,1.05,{az:-6,el:3,f:45}),cam2:ngam(-.8,.74,-.44,.85,{az:-6,el:3,f:45}),ease:'lin'})],
['M7','+0',meM({mood:'open',mouth:'flat',brow:[-9,-.3],look:[.8,.5]})],
['M8',0,ca(-2.85,.95,-.7,1.6,[C('me',-2.5,-1.0,{mood:'open',mouth:'flat',brow:[-9,-.3],turn:.4,look:[.8,.3],...mayDinh(-1)}),X('maykhau',-3.0,0,-.35,.95,{},{over:1,a:t=>({o:{t,run:t<.5?1:0}})})],{az:16,sfx:[['drawer',0,.6],['clonk',.5,.4]]})],
['M9',0,boD({mood:'sad',mouth:'flat',eye:'open',look:[-.4,.6],...mayDinh(1)},{r1:1.15,sfx:[['windlow',0,.5]]})],
['M9',6,boD({mood:'sad',mouth:'wobble',eye:'open',tear:.5,look:[0,.9],...mayDinh(1)},{cam:ngam(.18,1.2,-.5,1.05,{az:8,el:3,f:45}),blur:4})],
['M9','+0.7',{flat:haiMat({mood:'sad',mouth:'flat',eye:'open'},{mood:'sad',mouth:'flat',eye:'open',tear:.5}),fx:theKet('Rồi bố nói gì?','Xem trọn tập 3 nhé!'),sfx:[['shine',.05,.5]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
