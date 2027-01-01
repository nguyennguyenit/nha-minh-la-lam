// Reel 23: mẹ đi làm về, bé bằng chai nước mắm, vì ở xưởng cũng có người quát mẹ. Lấy lời tập 4.
import {P} from '/props.js';
import {cl,lerp,eo,C,X,armsUp,step,bob} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {q,co,sau} from '/tap-4/do-dung.js';
import {ca,be,nhan,KN,YN,XM,gian,truoc,quat} from '/tap-4/do-dung-doc.js';
export {SIZE};export const before=truoc;
const NGAT={MO:'Chín giờ tối,|mẹ bạn mới|về đến nhà.|Mẹ bé bằng|chai nước mắm.',J2:'Con ơi…|mở cửa|cho mẹ với.',J7:'Tuấn?|Ôi trời ơi,|sao con bé|thế này?|Con có đau|ở đâu không?',J8:'Mẹ cũng|bé mà!|Ai quát|mẹ thế?',J10:'Có ai|quát mẹ đâu.|Mẹ không sao.',J11:'Nhà bạn còn|một luật nữa.|Ai nói dối,|là bay lên|một mét.',J12:'Mẹ bé quá,|nên mẹ|bay lên|nhẹ tênh,|như cái túi|ni lông|gặp gió.|Na phải|giơ hai tay|ra giữ.',J13:'Mẹ ơi.|Có người|quát mẹ,|đúng không?',J14:'Ừ. Có.',K2:'Chị Mai!|Thế này|mà cũng|gọi là may à!',K4:'Mẹ bé đi,|ngay giữa|ba mươi người.|Mà ai cũng|cúi gằm|xuống|máy khâu.|Chẳng ai|dám nhìn.',K6:'Lúc ấy…|mẹ thấy|thế nào?',K7:'Thấy mình|nhỏ lắm|con ạ.|Nhỏ đến mức,|nói gì|cũng chẳng ai|nghe.',K9:'Mai con đến,|con quát lại|cho người ta|một trận!',K10:'Quát lại,|thì có ai|lớn lên|đâu con.'};
const meC=(p={},o={})=>q('me',-.36,-1.35,.25,{mood:'tired',mouth:'flat',look:[-.2,-1],...p},o),tuiC=X('bag',-.12,0,-1.3,.55),cua=(r,p,o={},e={},cao=.5)=>ca(-.3,.18,-1.35,r,[meC(p,e),tuiC],{s:YN,az:25,el:5,cao,...o});
const mJ=(x,p={},o={})=>q('me',x,.42,.25,{mood:'tired',mouth:'flat',turn:-.3,look:[-.7,0],...p},o),yJ=(x,p={},o={})=>q('you',x,.44,.25,{mood:'worry',mouth:'flat',turn:.35,look:[.7,0],...p},o);
const tui=X('bag',.36,0,.3,.55),hai=(ents,o={})=>ca(.02,.2,.43,.72,[tui,...ents],{s:KN,...o}),meG=(p,o={})=>be(KN,'me',.14,.42,.25,p,{r:1.25,...o}),tuanG=(p,o={})=>be(KN,'you',-.14,.44,.25,p,{r:1.25,...o});
const tho=(p={})=>[['w1',-3.0,-1.85],['hanh',-1.0,-1.85],['w2',3.0,-1.85],['w3',1.9,-2.0]].map(([c,x,z],i)=>C(c,x,z,{noLegs:1,mood:'worry',mouth:'flat',look:[0,1],hd:[0,8],handL:[-4,44],handR:[4,44],...p},{y:-.08,mute:1,phase:i}));
const lung=X0=>C('qd',X0,.55,{...sau,handL:[-30,-74],bendL:-1,modeL:'fist',holdL:c=>{c.save();c.translate(-10,0);c.scale(.95,.95);P.aotrang(c,{vet:1});c.restore();}},{mute:1,a:t=>({p:{tilt:Math.sin(t*9)*.03}})});
const naGiu=(p={})=>C('na',.32,.25,{mood:'worry',look:[-.1,-1],handL:[-66,-112],handR:[66,-112],frontL:1,frontR:1,modeL:'open',modeR:'open',...p});
export const SHOTS=[
['MO',0,cua(1.75,{},{fx:[],sfx:[['crickets',0,.7],['softfall',.3,.5]]})],
['MO',9,cua(.8,{mood:'worry',look:[0,-1]},{r1:.68,sfx:[['pop',.05,.5]]})],
['J2',0,cua(1.15,{mood:'worry',look:[.05,-1],handR:[24,-86],modeR:'fist',tilt:-.08},{sfx:[['tap',.05,.7],['tap',.25,.6],['step',1.0,.4]]},{a:t=>({y:Math.max(0,Math.sin(t*5))*.05})})],
['J7',0,hai([mJ(.2,{mood:'shock',eye:'open',lid:0,handL:[-46,-16],modeL:'open',frontL:1},{a:t=>({x:lerp(.28,.13,eo(t/.6))})}),yJ(-.14,{mood:'worry'})],{sfx:[['gasp',.05,.6]]})],
['J7',4,meG({mood:'shock',eye:'open',lid:0,turn:-.25,look:[-.7,.1]})],
['J7',9,hai([mJ(.11,{mood:'worry',frontL:1},{a:t=>({p:{handL:[-54,-22+Math.sin(t*7)*8],modeL:'open'}})}),yJ(-.13,{mood:'sad',eye:'open',lid:.15})],{sfx:[['cloth',.2,.4]]})],
['J8',0,tuanG({mood:'open',turn:.3,look:[.7,0],handR:[44,-24],modeR:'point',frontR:1})],
['J8',4,hai([mJ(.14,{mood:'open',mouth:'flat'}),yJ(-.14,{mood:'worry'})])],
['J10',0,meG({mood:'tired',mouth:'smallsmile',turn:-.2,look:[.5,.4],sweat:1})],
['J11',0,ca(.14,.05,.42,.34,[X('slippers',.14,0,.42,.25,{},{a:t=>({o:{t,y:0}})})],{s:KN,el:8,sfx:[['silence',0,1]]})],
['J11',6,ca(.02,.45,.43,1.1,[tui,mJ(.14,{mood:'shock',float:1,...armsUp},{a:t=>({y:lerp(0,.5,eo((t-.7)/1.0))})}),yJ(-.16,{mood:'deadpan',look:[.7,-.8]})],{s:KN,sfx:[['slideup',.7,.9]]})],
['J12',0,ca(.2,.95,.3,1.55,[C('na',.55,.2,{mood:'shock',turn:-.3,look:[-.6,-.8]}),mJ(.1,{mood:'shock',float:1,...armsUp},{a:t=>({x:.1+Math.sin(t*1.6)*.12,y:lerp(.6,1.1,cl(t/2))+Math.sin(t*2.2)*.05,p:{rot:Math.sin(t*1.7)*.4}})}),yJ(-.2,{mood:'worry',look:[.6,-1]})],{s:KN,sfx:[['windlow',0,.8],['whoosh',.8,.4]]})],
['J12',16,ca(.32,.84,.3,1.2,[naGiu({tilt:-.03}),mJ(.32,{mood:'worry',float:.6},{z:.3,a:t=>({x:.32+Math.sin(t*3)*.05,y:1.0+Math.sin(t*4)*.02})})],{s:KN,sfx:[['cloth',.3,.5]]})],
['J13',0,ca(.32,.88,.3,1.1,[naGiu({mood:'neutral',eye:'open',lid:.1,mouth:'flat',look:[0,-1]}),mJ(.32,{mood:'worry',float:.5,look:[0,.9],turn:0},{z:.3,a:bob(1.0,.02,3)})],{s:KN,r1:1.02})],
['J14',0,be(KN,'me',.32,.3,.25,{mood:'sad',eye:'open',lid:.3,mouth:'flat',float:.4,look:[0,.9]},{y:1.0,r:1.2})],
['K2',0,ca(-.4,1.05,-.2,2.2,[...tho(),co('me',-1.05,-.5,1,.5,1.35,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[.6,-.3],turn:.2},{mood:'sad',eye:'open'}),lung(.35)],{s:XM,shake:.05,shakeDecay:1,fx:[...quat(.35,1.2,.5),nhan('Ở XƯỞNG MAY')],sfx:[['sting',0,.6],['pop',1.35,.9]]})],
['K4',0,ca(-.85,.4,-.6,1.7,[...tho(),q('me',-1.05,-.5,.5,{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[.3,.9],hd:[0,5]})],{s:XM,el:22,r1:2.0,sfx:[['silence',0,1]]})],
['K4',8,ca(-1.0,.95,-1.85,1.15,tho({mood:'sad',eye:'open',lid:.4,look:[0,1]}),{s:XM,az:24,sfx:[['fan',.2,.4]]})],
['K4',16,be(XM,'me',-1.05,-.5,.5,{mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[.2,.8]},{r:1.3,r1:1.1})],
['K6',0,tuanG({mood:'worry',mouth:'flat',turn:.3,look:[.7,0]})],
['K7',0,meG({mood:'tired',mouth:'smallsmile',turn:-.2,look:[-.5,.3]},{r1:1.15})],
['K7',6,meG({mood:'sad',eye:'open',lid:.25,mouth:'flat',turn:-.05,look:[-.1,.8]},{r:1.1,r1:.98,sfx:[['note',.2,.4]]})],
['K9',0,tuanG({...gian,turn:.2,look:[.4,-.3],handL:[-30,-20],handR:[36,-40],modeR:'fist',modeL:'fist',frontR:1},{r:1.4,e:{a:t=>({y:Math.abs(Math.sin(t*8))*.012})}})],
['K10',0,meG({mood:'tender',mouth:'smallsmile',turn:-.25,look:[-.6,.1]})],
['K10','+0.2',hai([mJ(.13,{mood:'tender',mouth:'smallsmile'}),yJ(-.13,{mood:'sad',eye:'open',lid:.15,mouth:'flat'})],{r1:.64,fx:theKet('Mẹ lớn lại thế nào?','Xem trọn tập 4 nhé!'),sfx:[['note',.05,.6],['shine',.4,.4]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
