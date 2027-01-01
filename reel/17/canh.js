// Reel 17: thằng Bảo đòi dính thử, rồi về gõ cửa phòng bố. Lấy lời tập 3, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,hold2,notes} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,tay,dinh,lung,doi,mayDinh,nghe,ngon,WC,cuaWC,nho,tamPhong,banDai,quatMuoi,yS,nB,yB,nR,LH} from '/tap-3/do-dung.js';
import * as D from '/tap-3/do-dung-doc.js';
const {ca,cachD,nhan,ngang,nhoD}=D;
export {SIZE};export const before=D.truoc;
const NGAT={...D.NGAT,MO:'Nhà bạn,|ai giận nhau|là dính|vào nhau.|Thằng Bảo|sang chơi,|nó đòi|dính thử.'};
const bao=(p,o={},e={})=>ca(-1.0,.94,.3,1.2,[C('bao',-1.0,.3,p,e)],{s:K,az:6,blur:4,...o});
const baoZ=(p,o={},e={})=>ca(.55,.94,.2,1.2,[C('bao',.55,.2,p,e)],{s:K,az:-4,blur:4,...o});
const thu=(p,o={},e={})=>ca(-.42,.84,.3,1.85,[C('bao',-1.0,.3,p,e),...dinh(2,0,.32,o.a||{},o.b||{})],{s:K,az:-4,...(o.o||{})});
export const SHOTS=[
['MO',0,ca(0,.82,.3,1.75,dinh(2,0,.3,{mood:'angry',look:[.7,.2],turn:.1},{mood:'angry',look:[-.7,-.1],turn:-.1},{a:{a:t=>({p:t>1.35&&t<1.9?{mood:'shock'}:{}})}}),{s:K,shake:.0,fx:[cachD(1.36)],sfx:[['creak',.2,.6],['creak',.7,.6],['clonk',1.36,1],['pop',1.4,.5]]})],
['MO',9,ca(-.42,.84,.3,2.0,[C('bao',-1.05,.25,{mood:'open',mouth:'grin',turn:.4,look:[.8,.2]},{a:t=>({x:lerp(-2.2,-1.02,eo(t/.7)),y:t<.7?step(t,11):0,p:t<.7?walk(t,11):{handL:[-46,-8],modeL:'open'}})}),...dinh(2,.02,.3,{mood:'worry',look:[-.7,.1]},{mood:'deadpan',look:[-.6,.1]})],{s:K,az:-4,sfx:[['step',.1,.5],['step',.35,.5],['step',.6,.5]]})],
['T22',0,bao({mood:'open',mouth:'grin',turn:.25,look:[.7,0],handR:[40,-50],modeR:'point',frontR:1},{sfx:[['ding',.05,.5]]})],
['T22',5,thu({mood:'angry',mouth:'frown',turn:.35,look:[.7,0],handR:tay('bao',-1.0,0,'R',-.62,.66),frontR:1},{a:{mood:'neutral',turn:-.3,look:[-.7,.1],handL:tay('you',-.35,0,'L',-.62,.66),frontL:1},b:{mood:'deadpan',look:[-.7,.1]}})],
['T12',0,thu({mood:'deadpan',turn:.35,look:[.7,.6],modeR:'open',frontR:1},{a:{mood:'deadpan',turn:-.3,look:[-.7,.5]},b:{mood:'deadpan',look:[-.7,.1]},o:{sfx:[['crickets',.1,1]]}},{a:t=>({p:{handR:[lerp(56,36,eo((t-.5)/.4)),lerp(-10,-34,eo((t-.5)/.4))]}})})],
['T13',0,bao({mood:'neutral',mouth:'smallsmile',turn:.15,look:[.4,.4]})],
['T13',10,{flat:ngang(tamPhong,'#2b3a6b','#24472f',.66,740),sfx:[['crickets',.1,.8]]}],
['T23',0,ca(-.05,.84,.3,1.55,dinh(2,0,.3,{mood:'grin',brow:[-10,-.1],turn:-.2,look:[-.7,.1]},{mood:'suspicious',look:[-.8,-.2]}),{s:K})],
['T15',0,bao({mood:'sad',eye:'open',lid:.2,mouth:'flat',turn:.2,look:[.7,.6]},{r1:1.05,sfx:[['silence',0,1]]})],
['T15',4,ca(0,.66,.3,1.35,dinh(2,0,.3,{mood:'deadpan'},{mood:'deadpan'}),{s:K,sfx:[['heart',.3,.5]]})],
['Z16',0,baoZ({mood:'neutral',turn:-.25,look:[-.7,.1]},{fx:[nhan('MẤY HÔM SAU')],sfx:[['pop',.05,.6]]})],
['Z16',6,baoZ({mood:'open',turn:-.15,look:[-.6,.2],modeL:'fist',frontL:1},{sfx:[['tap',.1,.8],['tap',.45,.8]]},{a:t=>({p:{handL:[-62+Math.max(0,Math.sin(t*13))*9*(t<1),-14]}})})],
['Z4',0,ca(-.45,.95,.3,1.2,[C('you',-.45,.3,{mood:'open',mouth:'o',turn:.3,look:[.8,0]})],{s:K,blur:4})],
['Z5',0,baoZ({mood:'sad',mouth:'flat',turn:-.1,look:[.2,.8]},{r1:1.05,sfx:[['silence',1.2,1]]})],
['Z6',0,baoZ({mood:'tender',mouth:'smallsmile',turn:-.2,look:[-.7,0]},{cam:ngam(.55,.95,.2,1.05,{az:-4,el:3,f:45})})],
['Z6','0.42',{flat:ngang(banDai,'#5b5f8f','#2a2c52',1.5,760,975),sfx:[['clink',.4,.6],['shine',.9,.4]]}],
['Z6','+1.0',{flat:ngang(banDai,'#5b5f8f','#2a2c52',1.5,860,975),fx:theKet('Xem trọn tập 3'),sfx:[['pop',.35,.5]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
