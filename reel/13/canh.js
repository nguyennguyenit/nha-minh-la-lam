// Reel 13: ông bà dính nhau, kẹt ở cửa. Lấy lời tập 3, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,hold2,notes} from '/dung-canh.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,tay,dinh,lung,doi,mayDinh,nghe,ngon,WC,cuaWC,nho,tamPhong,banDai,quatMuoi,yS,nB,yB,nR,LH} from '/tap-3/do-dung.js';
import * as D from '/tap-3/do-dung-doc.js';
const {ca,cachD,nhan,ngang,nhoD}=D;
export {SIZE};export const before=D.truoc;
const NGAT={...D.NGAT,MO:'Ông bà nội|giận nhau,|là dính chặt|vào nhau.|Nên tối nay,|hai người|kẹt ở cửa|nhà bạn.'};
const {ongG,baG,ket,bao}=D;
const haiDua=(a={},b={},o={})=>dinh(3,-1.05,-.3,{mood:'neutral',mouth:'flat',look:[-.8,.1],turn:-.2,...a},{mood:'neutral',look:[-.9,.1],turn:-.25,...b},o);
const kid=(a,b,o={})=>ca(-1.03,.8,-.3,1.55,haiDua(a,b),{az:6,...o});
const cuaKet=(a,b,o={})=>ca(.4,1.1,-.97,1.35,ket(a,b),{az:-3,el:4,khung:1,...o});
const ong=(p,o={},e)=>ca(-2.62,1.12,-1.45,1.25,[baG(),ongG(p,e)],{az:6,blur:4,...o});
const ba=(p,o={})=>ca(-3.12,1.08,-1.42,1.25,[baG(p),ongG({look:[0,.9]})],{az:10,blur:4,...o});
export const SHOTS=[
['MO',0,ca(0,1.05,.1,1.95,[C('ba',-.75,.1,{mood:'suspicious',mouth:'frown',turn:-.35,look:[-.8,0],...cross},{a:t=>({x:lerp(-.75,-.31,eo((t-.95)/.2)),p:t>1.12&&t<1.7?{mood:'shock'}:{}})}),C('ong',.75,.08,{mood:'deadpan',look:[0,.9],turn:.2,...bao()},{a:t=>({x:lerp(.75,.31,eo((t-.95)/.2))})})],{fx:[cachD(1.12)],sfx:[['whoosh',.85,.6],['clonk',1.12,1],['pop',1.15,.5]]})],
['MO',10,cuaKet({},{},{r1:1.2,shake:.05,shakeDecay:.8,sfx:[['tiptoe',.05,.7],['creak',.7,.8]]})],
['Q2',0,kid({mood:'open',mouth:'o',look:[.8,-.4],turn:.3},{mood:'neutral',look:[.8,-.4],turn:.3})],
['Q24',0,cuaKet({mood:'suspicious',turn:-.2,look:[-.7,.4]},{},{rong:1})],
['Q24',7,kid({mood:'sweat',look:[.7,-.4],turn:.25},{mood:'neutral',look:[.8,-.4],turn:.3})],
['Q25',0,ca(0,1.05,.1,1.85,[C('ba',-.45,.1,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0],...hold2('bowl',{},8,26,18,.7)}),C('ong',.45,.1,{mood:'neutral',turn:-.2,look:[-.4,.6]})],{s:K,fx:[nhoD],sfx:[['note',0,.5]]})],
['Q25',8,ca(.15,1.08,.1,1.6,[C('ba',-.4,.1,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0]},{a:t=>({p:t>1.5?{mood:'suspicious',mouth:'frown'}:{}})}),C('ong',.42,.1,{mood:'deadpan',look:[0,0]},{a:(t,T)=>({p:hold2('paper',{},lerp(20,-116,eo((t-T*.42)/.4)),30,20,1.15)})})],{s:K,fx:[nhoD],sfx:[['page',1.0,1]]})],
['Q26',0,ca(-.2,1.08,.1,1.6,[C('ba',-.5,.1,{mood:'suspicious',mouth:'frown',turn:-.3,look:[-.8,0]}),C('ong',.3,.08,{mood:'deadpan',look:[0,.9],...bao()})],{sfx:[['page',.5,.8]]})],
['Q26',5,ca(-.2,1.05,.1,1.6,[C('ba',-.5,.1,{mood:'shock',turn:-.3,look:[.6,.4]}),C('ong',.12,.08,{mood:'deadpan',look:[-.5,.2],...bao()})],{shake:.05,fx:[cachD(.3)],sfx:[['clonk',.3,1],['pop',.33,.5]]})],
['Q26',8,ca(-.15,1.0,.1,2.2,[C('ba',.1,.1,{mood:'suspicious',mouth:'frown',turn:-.4,look:[-.8,0],...cross},{a:t=>({x:lerp(.25,-.7,cl((t-.1)/1.3)),y:t>.1&&t<1.4?step(t,9):0,p:t>.1&&t<1.4?walk(t,9):{}})}),C('ong',.72,.08,{mood:'deadpan',look:[0,.9],...bao()},{a:t=>({x:lerp(.87,-.08,cl((t-.1)/1.3)),p:{lean:t>.1&&t<1.4?.2:.2*Math.exp(-(t-1.4)*8)*(t>1)}})})],{sfx:[['step',.2,.5],['step',.6,.5],['step',1.0,.5],['slide',.3,.8],['slide',.9,.8]]})],
['Q7',0,ong({mood:'neutral',look:[.7,.1]})],
['Q8',0,kid({},{mouth:'smallsmile'},{})],
['Q27',0,ong({mood:'neutral',look:[.6,.2]},{},{a:t=>({p:{tilt:.09*Math.sin(cl(t/.9)*6.28)}})})],
['Q27',3,ca(-2.85,1.06,-1.45,1.6,[baG({mood:'suspicious',look:[.7,0]}),ongG({look:[0,.9]},{a:t=>({p:hold2('paper',{},lerp(10,-60,eo((t-.2)/.3))+lerp(0,60,eo((t-1.1)/.4)),30,20,.95)})})],{az:8,sfx:[['page',.2,1],['crickets',.7,.6]]})],
['Q27',7,ong({mood:'neutral',look:[.7,.1]})],
['Q10',0,ong({mood:'neutral',look:[.7,.1]},{f:42})],
['Q11',0,ca(-.85,.72,-.28,1.1,haiDua({look:[.5,.4]},{mood:'tender',mouth:'smallsmile'}),{az:4})],
['Q28',0,ba({mood:'neutral',mouth:'flat',look:[.7,-1.0]},{sfx:[['tick',.1,.7],['tick',.6,.7],['tick',1.1,.7]]})],
['Q28',8,ba({mood:'neutral',mouth:'flat',look:[-.7,-.2]})],
['Q13',0,ca(-3.18,1.1,-1.42,1.05,[baG({mood:'neutral',brow:[-3,0],look:[-.6,-.1],turn:-.2}),ongG({look:[0,.9]})],{az:12,blur:4})],
['Q14',0,ong({mood:'tender',mouth:'smallsmile',look:[-.7,0],turn:-.2},{sfx:[['heart',.05,.6]]})],
['Q29',0,ca(-2.1,1.0,-.7,2.1,[C('ba',-2.3,-.7,{mood:'neutral',mouth:'smallsmile',turn:.4,look:[.7,0]},{a:t=>({x:-2.3+Math.max(0,t-.4)*.55,y:t>.4?step(t,8):0,p:t>.4?walk(t,8):{}})}),C('ong',-2.85,-.75,{mood:'tender',mouth:'smallsmile',turn:.4,look:[.7,0],handL:[-14,40],holdL:c=>{c.scale(.55,.55);P.paper(c,{});}},{a:t=>({x:-2.85+Math.max(0,t-.75)*.45,y:t>.75?step(t,7):0,p:t>.75?walk(t,7):{}})})],{az:6,sfx:[['softrise',0,.4],['step',.7,.4],['step',1.2,.4],['step',1.7,.4]]})],
['Q16',0,kid({mood:'open',mouth:'o',brow:[-5,.2],look:[.8,-.4],turn:.3},{look:[.8,-.3]},{})],
['Q17',0,ca(.1,1.14,.1,1.3,[C('me',.1,.1,{mood:'tender',mouth:'smile',look:[-.7,.5],turn:-.25})],{az:6})],
['Q17','+0.45',ca(-1.03,.86,-.3,1.9,haiDua({mood:'suspicious',mouth:'flat',look:[.8,.2],turn:.15},{mood:'suspicious',mouth:'flat',look:[-.8,-.2],turn:-.15}),{az:4,cao:.47,fx:theKet('Xem trọn tập 3'),sfx:[['shine',.05,.8],['pop',.35,.6]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
