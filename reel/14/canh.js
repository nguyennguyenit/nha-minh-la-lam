// Reel 14: nửa đêm đi vệ sinh, tay còn dính. Lấy lời tập 3, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,hold2,notes} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,tay,dinh,lung,doi,mayDinh,nghe,ngon,WC,cuaWC,nho,tamPhong,banDai,quatMuoi,yS,nB,yB,nR,LH} from '/tap-3/do-dung.js';
import * as D from '/tap-3/do-dung-doc.js';
const {ca,cachD,nhan,ngang,nhoD}=D;
export {SIZE};export const before=D.truoc;
const NGAT={...D.NGAT,MO:'Bạn với em gái|giận nhau,|thế là|dính tay|vào nhau.|Rồi nửa đêm,|nó lay bạn.'};
const {nam2,giuong}=D,gian={mood:'angry',...cross};
const W=(p,o={},e)=>WC(p,{cam:ngam(.2,.95,-1.3,1.55,{az:-5,el:4,f:52,cao:.43}),...o},e),WG=(p,o={},e)=>WC(p,{cam:ngam(.02,1.04,-1.29,1.1,{az:-4,el:3,f:50,cao:.42}),blur:3,...o},e);
const trong=(o={})=>cuaWC({cam:ngam(.42,.95,-1.3,1.05,{az:-6,el:3,f:50,cao:.42}),...o});
export const SHOTS=[
['MO',0,ca(0,.86,.3,1.75,[C('you',-.7,.3,{...gian,turn:-.35,look:[-.8,0]},{a:t=>({x:lerp(-.7,-.36,eo((t-1.2)/.2)),p:t>1.35?{mood:'shock',look:[.7,.5],handR:tay('you',-.36,0,'R',0,.5),frontR:1,bendR:-1,handL:undefined,frontL:0}:{}})}),C('na',.7,.32,{...gian,turn:.35,look:[.8,0]},{a:t=>({x:lerp(.7,.34,eo((t-1.2)/.2)),p:t>1.35?{mood:'shock',look:[-.7,.4],handL:tay('na',.34,0,'L',0,.5),frontL:1,bendL:1,handR:undefined,frontR:0}:{}})})],{s:K,fx:[cachD(1.36)],sfx:[['whoosh',1.1,.6],['clonk',1.36,1],['pop',1.4,.5]]})],
['MO',12,giuong(nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'flat',look:[.8,.2],turn:.4,tilt:-.05},{a:{a:t=>({p:{tilt:.1+.09*Math.sin(t*11)}})}}),{shake:.02,shakeDecay:.6,sfx:[['crickets',0,.6],['cloth',.5,.7],['cloth',1.0,.6]]})],
['L17',0,giuong(nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'wobble',look:[.8,-.1],turn:.35,tilt:-.03}),{cam:ngam(-1.55,1.05,-1.27,1.0,{az:-6,el:7,f:52})})],
['L18',0,giuong(nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'flat',eye:'open',look:[.2,-.7],turn:.1,tilt:0}),{cam:ngam(-1.45,1.05,-1.27,1.2,{az:-4,el:7,f:52}),sfx:[['windlow',0,.6]]})],
['L18',12,giuong(nam2({mood:'closed',mouth:'smallsmile',turn:.2,look:[-.8,.1]},{mood:'worry',look:[.8,.1],turn:.4},{a:{a:t=>({p:t>.9&&t<1.7?{mood:'suspicious',eye:'open',lid:.55}:{}})}}),{cam:ngam(-1.1,1.1,-1.3,1.05,{az:10,el:7,f:52})})],
['L20',0,W({mood:'deadpan',mouth:'frown',look:[0,.1]},{sfx:[['door',.05,.5]]})],
['L20',6,W({mood:'deadpan',look:[.8,.5]},{cam:ngam(.28,.8,-1.3,1.05,{az:-8,el:4,f:50,cao:.42}),blur:2})],
['L21',0,trong()],
['L22',0,WG({mood:'angry',mouth:'flat',look:[.7,.2],turn:.25})],
['V1',0,giuong(nam2({mood:'closed',tilt:.1,turn:.1},{mood:'worry',mouth:'flat',look:[.8,.2],turn:.4,tilt:-.05}),{fx:[nhan('ĐÊM HÔM SAU')],sfx:[['pop',.05,.6],['crickets',0,.6],['cloth',.5,.6]]})],
['V1',5,giuong(nam2({mood:'neutral',mouth:'smallsmile',look:[-.8,.1],turn:-.2,tilt:0},{mood:'tender',mouth:'smallsmile',look:[.8,0],turn:.3}))],
['V2',0,W({mood:'neutral',mouth:'flat',look:[0,-.2]},{tayTrong:0,sfx:[['crickets',0,.6]]})],
['V3',0,trong({ents:[]})],
['V4',0,WG({mood:'smug',mouth:'smirk',look:[.7,.1],turn:.2},{tayTrong:0})],
['V4',9,W({mood:'open',mouth:'o',look:[0,.9],handL:[-30,-8],handR:[30,-8],modeL:'open',modeR:'open',frontL:1,frontR:1},{tayTrong:0,sfx:[['silence',0,1]]})],
['V5',0,{flat:ngang(ngon({calm:1,bg:['#3b2f5e','#6a4a78'],d:()=>330,ao:'#8fbfe6'}),'#3b2f5e','#6a4a78',.75)}],
['V5',10,{set:'dem',night:1,cam:ngam(-.75,.82,-.6,1.75,{az:-3,el:3,f:52}),ents:doi(0,-.6,.8,.5,{mood:'tired',mouth:'smallsmile',look:[.5,.1]},{mood:'neutral',mouth:'smallsmile',turn:.3,look:[.8,0]},{c:'youpj',a:{a:t=>({x:-1.5+t*.3,y:step(t,6),p:walk(t,6)})},b:{a:t=>({x:-.7+t*.3,y:step(t+.2,7),p:walk(t+.2,7)})}}),fx:[nhoD],sfx:[['heart',.4,.5]]}],
['V6',0,W({mood:'neutral',mouth:'flat',look:[0,.7],handL:[-24,30],handR:[24,30],modeL:'open',modeR:'open'},{tayTrong:0})],
['V6',7,WG({mood:'tired',mouth:'flat',look:[-.9,0],turn:-.35},{tayTrong:0})],
['V7',0,WG({mood:'tender',mouth:'smile',look:[.8,.2],turn:.3},{tayTrong:0,sfx:[['heart',.7,.5]]})],
['V7','+0.6',W({mood:'tender',mouth:'smile',look:[.8,.2],turn:.3},{tayTrong:0,cam:ngam(.25,.9,-1.3,1.75,{az:-5,el:4,f:52,cao:.48}),fx:theKet('Xem trọn tập 3'),sfx:[['shine',.05,.6]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
