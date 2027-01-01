// Reel 21: bà nội nói to, ông nội bé bằng cái thìa và đọc báo bằng chân. Lấy lời tập 4, quay lại cho khung dọc.
import {P} from '/props.js';
import {cl,lerp,eo,C,X,cross,hips,armsUp,walk,step} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {q,co,ngoi} from '/tap-4/do-dung.js';
import {ca,be,nhan,Y,gian,truoc,quat,tia,phutD} from '/tap-4/do-dung-doc.js';
export {SIZE};export const before=truoc;
const NGAT={MO:'Ông nội bạn|đang đọc báo.|Bằng chân.',E16:'Chữ to.|Dễ đọc.',E2:'Ông kia!|Dép để đâu|mà mỗi nơi|một chiếc|thế này!',E3:'Tờ báo|rơi xuống đất.|Không thấy|ông đâu.',E4:'Ơ! Ông ơi!|Ông đi đâu|mất rồi?',E5:'Tờ báo|động đậy.|Ông chui ra.|Ông chỉ còn|cao bằng|cái ghế.',E6:'Ối giời ơi!|Ông làm sao|thế này!',E7:'Bà lo quá,|nên bà|nói to.|Và ông|lại bé đi|một nấc.',E9:'Bà có|quát đâu!|Giọng bà|nó thế!',E10:'Còn ông,|giờ nằm vừa|trong chiếc dép.',E22:'Bà đang nhìn|chiếc dép.|Tự nhiên,|bà đứng lại|một lúc.',E23:'Rồi bà|ngồi xuống đất.|Bà cúi|sát tờ báo.',E24:'Ông ơi…|Dép để đâu|thế?',E25:'Ông lớn lên|một nấc.|Bà trợn|tròn mắt.',E27:'Câu quát|làm người ta|bé đi.|Thì nói lại|câu ấy,|thật nhỏ,|là người ta|lớn lên.',E28:'Ông làm sao|thế này…|Giọng tôi|nó thế…',E29:'Ông lớn|bằng cũ rồi.|Mà ông|vẫn chưa chịu|đứng dậy.',E30:'Bà nói thêm|câu nữa đi.'};
const BX=-.62,BZ=.05,cam=c=>{c.save();c.scale(.36,.36);P.dede(c);P.dequai(c);c.restore();};
const ba=(p={},o={})=>C('ba',BX,BZ,{...gian,turn:.35,look:[.8,.2],handR:[58,-34],frontR:1,holdR:cam,...p},o),baG=(p,o={})=>be(Y,'ba',BX,BZ,1,p,o);
const ong=(p={},o={})=>C('ong',.32,-.12,{noLegs:1,mood:'neutral',look:[0,.6],handL:[-22,34],handR:[22,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(38,-4);P.paper(c);},...p},{y:.1,...o});
const ghe=X('ghe',.38,0,-.2,.86),leu=(o={},e={})=>X('paper',.3,.05,.1,1.15,o,e),san=(ents,o={})=>ca(-.15,1.0,0,1.8,ents,{s:Y,...o});
const oB=(p={},o={})=>q('ong',0,.32,.125,{mood:'neutral',look:[0,.9],...p},{y:.035,...o}),B={s:Y,do:{bao:1}};
const di=(o={})=>ca(0,.1,.3,.5,[oB({look:[.3,1]},{a:t=>({x:-.2+t*.17,z:.24,y:.035+step(t,6)*.3,p:walk(t,6)})})],{...B,el:26,...o});
export const SHOTS=[
['MO',0,di({sfx:[['birds',0,.7],['step',.3,.25],['step',.8,.25]]})],
['MO',6,ca(.04,.1,.3,.34,[oB({look:[.2,1]},{a:t=>({x:0+t*.08,z:.28,y:.035+step(t,6)*.3,p:walk(t,6)})})],{...B,el:16,sfx:[['step',.1,.3],['step',.5,.3]]})],
['E16',0,ca(0,.15,.32,.2,[oB({mood:'happy',eye:'open',lid:.2,look:[0,1]})],{...B,el:8})],
['E2',0,san([ghe,ong({mood:'shock',eye:'open',lid:0,mouth:'flat',look:[-.8,-.2]}),ba()],{shake:.05,shakeDecay:1.2,fx:[...quat(-.5,1.1,.05),nhan('NĂM PHÚT TRƯỚC')],sfx:[['sting',0,.5]]})],
['E2',5,baG({...gian,turn:.3,look:[.7,.2]},{r:1.05,shake:.04,shakeDecay:1,fx:[tia(.42)]})],
['E3',0,ca(.3,.78,-.1,1.6,[ghe,co('ong',.32,-.12,1,.5,.05,{noLegs:1,mood:'shock'},{},{a:t=>({y:lerp(.4,-.4,cl((t-.25)/.3)**2)})}),leu({},{a:t=>({y:lerp(.75,.05,cl((t-.1)/.35)**2),rot:Math.sin(cl(t/.45)*3)*.2})})],{s:Y,sfx:[['pop',.05,.9],['paper',.3,1]]})],
['E3',5,ca(.3,.4,0,1.0,[ghe,leu({h:.72})],{s:Y,sfx:[['silence',.1,1]]})],
['E4',0,san([ghe,leu({h:.72}),ba({mood:'shock',eye:'open',lid:0,look:[.6,.6]},{a:t=>({p:{turn:Math.sin(t*4)*.5,look:[Math.sin(t*4),.5]}})})],{})],
['E5',0,ca(.3,.35,.1,.95,[ghe,leu({h:.72},{a:t=>({rot:Math.sin(t*26)*.05*cl(t*3),y:.05+Math.abs(Math.sin(t*13))*.02})})],{s:Y,sfx:[['paper',.05,.8],['paper',.4,.6]]})],
['E5',4,ca(.18,.55,.1,1.3,[X('ghe',.6,0,-.1,.8),leu({h:.72}),q('ong',-.02,.3,.5,{mood:'deadpan',look:[0,0]},{a:t=>({x:lerp(.3,-.08,eo(t/.6))})})],{s:Y,sfx:[['step',.1,.3],['step',.4,.3]]})],
['E6',0,baG({mood:'shock',turn:.3,look:[.7,.8],...armsUp},{r:1.3,shake:.05,shakeDecay:1.2,fx:quat(-.55,1.0,.05)})],
['E7',0,ca(-.35,.86,.1,1.55,[ba({mood:'worry',mouth:'wobble',look:[.7,.8],handL:[-30,-20]}),q('ong',.05,.3,.5,{mood:'deadpan',look:[-.6,-.6]})],{s:Y})],
['E7',7,ca(.05,.36,.3,.95,[co('ong',.05,.3,.5,.25,.35,{mood:'deadpan',look:[0,0]})],{s:Y,fx:[phutD(.35)],sfx:[['pop',.35,1]]})],
['E9',0,baG({...gian,turn:.35,look:[.8,.1],...hips},{r:1.2,shake:.05,shakeDecay:1.2,fx:quat(-.55,1.0,.05)})],
['E10',0,ca(0,.1,.3,.5,[X('dede',0,.03,.28,.42),co('ong',.02,.3,.25,.125,.1,{rot:-1.45,mood:'deadpan',look:[0,0]},{},{y:0,noShadow:1}),X('dequai',0,.03,.33,.42)],{s:Y,el:14,fx:[phutD(.1)],sfx:[['pop',.1,1],['crickets',.7,.7]]})],
['E22',0,baG({mood:'neutral',mouth:'flat',turn:.1,look:[.3,.9],handR:[20,6],frontR:1,holdR:cam},{r:1.2})],
['E22',5,baG({mood:'sad',eye:'open',lid:.2,mouth:'flat',turn:.25,look:[.7,.6]},{r1:.95,sfx:[['note',.1,.7]]})],
['E23',0,ca(-.2,.62,.1,1.4,[C('ba',-.4,.1,{mood:'tender',mouth:'flat',turn:.3,look:[.6,.9]},{a:t=>({y:-.36*eo((t-.1)/.8),p:{noLegs:t>.4?1:0,lean:.18*eo((t-.7)/.7)}})}),oB({mood:'neutral',turn:-.3,look:[-.6,-.6]},{x:.08})],{...B,el:10,sfx:[['cloth',.3,.6]]})],
['E24',0,ca(-.14,.36,.2,.92,[C('ba',-.34,.12,{noLegs:1,mood:'tender',mouth:'smallsmile',turn:.35,look:[.7,.9],lean:.2},{y:-.62}),oB({mood:'open',turn:-.3,look:[-.6,-.8]},{x:.08})],{...B,r1:.82,sfx:[['silence',0,1]]})],
['E25',0,ca(0,.17,.3,.46,[co('ong',0,.32,.125,.25,.2,{mood:'open',look:[-.4,-.6]},{},{y:.035})],{...B,el:8,sfx:[['ding',.2,.9]]})],
['E25',5,ca(-.4,.62,.1,1.0,[C('ba',-.4,.1,{noLegs:1,mood:'shock',turn:.3,look:[.6,.9]},{y:-.36})],B)],
['E27',0,ca(0,.34,.3,.9,[co('ong',0,.32,.5,.25,.5,{mood:'shock',look:[-.3,-.3]},{mood:'sad'},{y:.035})],{...B,fx:[tia(.35)],sfx:[['pop',.5,.8]]})],
['E27',7,ca(0,.34,.3,.9,[co('ong',0,.32,.25,.5,1.3,{mood:'open',look:[-.3,-.3]},{mood:'happy',mouth:'smile'},{y:.035})],{...B,sfx:[['ding',1.3,1],['softrise',.9,.6]]})],
['E28',0,ca(-.15,.6,.1,1.35,[C('ba',-.45,.1,{noLegs:1,mood:'worry',mouth:'flat',turn:.35,look:[.8,.4],lean:.12},{y:-.36}),co('ong',.2,.3,.25,.5,.75,{mood:'open',turn:-.3,look:[-.7,-.3]})],{s:Y,sfx:[['ding',.75,.9]]})],
['E29',0,ca(-.1,.7,.1,1.6,[C('ba',-.48,.1,{noLegs:1,mood:'happy',mouth:'smile',turn:.35,look:[.8,0]},{y:-.36}),co('ong',.32,.1,.5,1,.1,{noLegs:1,mood:'happy',mouth:'smallsmile',turn:-.3,look:[-.7,0]},{},{a:t=>({y:lerp(-.18,-.36,cl(t/.4))})})],{s:Y,sfx:[['ding',.1,1],['pop',.1,.7]]})],
['E29',5,ca(.32,.72,.1,1.15,[ngoi('ong',.32,.1,1,{mood:'deadpan',look:[-.5,0],...cross})],{s:Y,sfx:[['birds',0,.5]]})],
['E30',0,ca(-.1,.7,.1,1.55,[ngoi('ba',-.48,.1,1,{mood:'suspicious',mouth:'smallsmile',turn:.35,look:[.8,0]}),ngoi('ong',.32,.1,1,{mood:'happy',eye:'open',lid:.3,mouth:'smile',turn:-.35,look:[-.8,0]})],{s:Y})],
['E30','+0.0',ca(-.1,.92,.1,1.62,[ngoi('ba',-.48,.1,1,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0]}),ngoi('ong',.32,.1,1,{mood:'grin',turn:-.35,look:[-.8,0]})],{s:Y,r1:1.55,fx:theKet('Xem trọn tập 4'),sfx:[['shine',.05,.5],['heart',.6,.5]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
