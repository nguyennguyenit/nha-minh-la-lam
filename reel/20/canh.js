// Reel 20: Tuấn đi học trong hộp bút, cô giáo cúi xuống hỏi lại đúng câu mẹ quát, mà hỏi nhỏ. Lấy lời tập 4.
import {P} from '/props.js';
import {cl,lerp,eo,C,X,boom,armsUp} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {q,co,bitTai} from '/tap-4/do-dung.js';
import {ca,be,nhoD,L5,Y,gian,truoc,tia,tuHopD,ngam} from '/tap-4/do-dung-doc.js';
export {SIZE};export const before=truoc;
const NGAT={MO:'Sáng nay,|cô giáo bạn|cúi xuống,|nói chuyện|với một cái|hộp bút.',D2:'Tuấn đâu rồi|các em?',D3:'Thưa cô,|bạn ấy ở|trong hộp bút ạ.',D4:'Ôi, Tuấn!|Ai làm em|ra thế này?',D5:'Dạ,|em bị quát ạ.',D6:'Cô phải|cúi xuống,|thấp ngang|miệng hộp bút,|mới nghe được.|Cô không hỏi|ai quát.',D7:'Bạn bịt|tai lại.|Bạn biết|người lớn|sắp hỏi|câu gì.|Câu ấy,|sáng nay|mẹ vừa quát.',D8:'Bài tập đâu,|em?',D9:'Bạn bỏ|tay ra.|Chưa ai|hỏi bạn|câu ấy,|mà nhỏ|như thế.',D10:'Dạ…|em chưa làm ạ.',D11:'Ừ.|Thế tối nay|em làm,|mai em|đưa cô nhé.',D12:'Tách một cái.|Nắp hộp bút|bật tung.|Bạn thò|cả đầu,|cả chân|ra ngoài.',D13:'Thưa cô,|bạn ấy phá|hộp bút|của em ạ!'};
const BY=.752,BZ=.5,ban=[['k1',-.42,2.7],['k2',.45,2.7],['k3',-.4,4.0],['k4',.4,4.0]].map(([c,x,z],i)=>C(c,x,z,{noLegs:1,mood:'open',mouth:'flat',look:[0,.2],phase:i},{y:.1,mute:1}));
const baoL=(p={},o={})=>C('bao',.35,1.25,{noLegs:1,mood:'neutral',look:[-.4,.5],...p},{y:.1,...o}),manh=(p={})=>C('manh',-.45,1.25,{noLegs:1,mood:'neutral',look:[.4,.5],...p},{y:.1,mute:1});
const hopL=(o={},x=0)=>X('hopsau',x,BY,BZ+.04,.19,o),hopLT=(x=0)=>X('hoptruoc',x,BY,BZ-.05,.19),yL=(k,p={},o={})=>q('you',0,BZ,k,p,{y:BY+.03,...o});
const lop=(x,y,z,r,ents,o={})=>ca(x,y,z,r,ents,{s:L5,az:180,...o});
const trong=(p,o={},e={})=>lop(0,BY+.115,BZ,.36,[hopL(),yL(.125,p,e),hopLT()],{el:7,...o});
const coCui=(p={},a)=>C('co',-.36,.78,{noLegs:1,mood:'open',mouth:'flat',turn:.35,look:[.8,.8],handL:[-10,40],...p},{a});
const cui=(t,t0=.3)=>({y:lerp(.12,-.22,eo((t-t0)/1.2)),p:{lean:.24*eo((t-t0)/1.2)}});
const flat=(p,o,e={})=>({flat:tuHopD(p,o),...e});
export const SHOTS=[
['MO',0,lop(-.17,1.12,.7,1.5,[...ban,baoL({look:[-.6,.6]}),coCui({},t=>cui(t,.1)),hopL(),yL(.125,{mood:'worry',turn:-.2,look:[-.5,-.8]}),hopLT()],{sfx:[['bell',0,.6],['cloth',.3,.5]]})],
['MO',7,trong({mood:'worry',mouth:'flat',look:[0,-1]},{r1:.31,sfx:[['pop',.05,.5]]})],
['D2',0,ca(-.9,1.22,-2.1,1.3,[C('co',-.9,-2.1,{mood:'open',turn:.2,look:[.5,.2],handR:[30,20],holdR:c=>{c.scale(.5,.5);P.clip(c);},frontR:1},{y:.1})],{s:L5})],
['D3',0,lop(.16,1.03,.9,1.15,[...ban,baoL({mood:'open',look:[0,-.3],handL:[-22,-70],modeL:'open'}),manh(),hopL(),yL(.125,{mood:'shock',look:[.8,-.6],turn:.3}),hopLT()])],
['D4',0,flat({mood:'shock',eye:'open',lid:0,mouth:'o'},{s0:2.9,s1:3.5,y:t=>620*(1-eo(t/.6))},{sfx:[['gasp',.1,.6]]})],
['D5',0,trong({mood:'worry',mouth:'flat',look:[0,-1],handL:[14,30],handR:[-14,30],frontL:1,frontR:1})],
['D6',0,lop(-.18,1.06,.7,1.38,[...ban,baoL({look:[-.6,.6]}),coCui({},t=>cui(t)),hopL(),yL(.125,{mood:'worry',turn:-.2,look:[-.5,-.8]}),hopLT()],{sfx:[['cloth',.4,.5]]})],
['D6',12,flat({mood:'tender',mouth:'smallsmile'},{s0:3.5,s1:3.7},{sfx:[['heart',.3,.5]]})],
['D7',0,trong({mood:'worry',eye:'closed',mouth:'wobble',...bitTai},{r1:.32},{a:t=>({p:{tilt:Math.sin(t*18)*.025}})})],
['D7',12,ca(1,1.08,-.5,1.3,[X('cong',2.1,0,-1,1),C('me',1,-.5,{...gian,talk:.85,turn:-.4,look:[-.8,0],handL:[-40,-46],modeL:'open'},{mute:1})],{s:Y,fx:[tia(.3),nhoD],sfx:[['thunder',0,.35]]})],
['D8',0,flat({mood:'tender',mouth:'smallsmile'},{s0:3.7,s1:3.9},{sfx:[['silence',0,1]]})],
['D9',0,trong({mood:'open',mouth:'flat',look:[0,-.9]},{},{a:t=>{const u=eo((t-.15)/.5);return{p:{handL:[lerp(-34,-20,u),lerp(-42,40,u)],handR:[lerp(34,20,u),lerp(-42,40,u)],frontL:1,frontR:1}};}})],
['D9',4,trong({mood:'tender',eye:'open',lid:.1,mouth:'flat',look:[.1,-.9]},{r1:.29,sfx:[['note',.1,.5]]})],
['D10',0,trong({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[0,.8]})],
['D11',0,flat({mood:'happy',eye:'open',lid:.15,mouth:'smile'},{s0:3.6,s1:3.8})],
['D12',0,trong({mood:'open',mouth:'o'},{sfx:[['tick',.05,1],['creak',.3,.6]]},{a:t=>({p:{squash:Math.sin(t*50)*.05*cl(t*2)}})})],
['D12',3,lop(0,BY+.17,BZ,.62,[X('hopsau',0,BY,BZ+.04,.19,{nap:1},{a:t=>({rot:t>.1?.12*Math.sin(t*20)*Math.exp(-t*3):0,y:BY+Math.max(0,Math.sin(cl(t/.45)*Math.PI))*.08})}),co('you',0,BZ,.125,.25,.08,{mood:'shock',...armsUp},{},{y:BY+.03}),hopLT()],{shake:.03,el:6,fx:[boom('BẬT!',540,320,210,.1)],sfx:[['pop',.08,1],['clonk',.2,.8]]})],
['D12',8,lop(0,1.0,.8,1.3,[...ban,baoL({mood:'shock'}),manh({mood:'open',mouth:'o'}),hopL({nap:.3}),q('you',0,BZ-.02,.25,{noLegs:1,mood:'happy',mouth:'grin',handL:[-52,10],handR:[52,10],modeL:'open',modeR:'open'},{y:BY-.02}),hopLT(),X('feet',0,BY+.02,BZ-.09,.2,{dai:40})])],
['D13',0,lop(.18,1.02,.9,1.1,[...ban,baoL({mood:'angry',look:[0,-.3],handL:[-22,-70],modeL:'point'}),hopL({nap:.3}),q('you',0,BZ-.02,.25,{noLegs:1,mood:'smug',mouth:'smirk',look:[.7,-.4],turn:.3},{y:BY-.02}),hopLT()])],
['D13','+0.0',lop(0,BY+.2,BZ,.62,[hopL({nap:.3}),q('you',0,BZ-.02,.25,{noLegs:1,mood:'suspicious',mouth:'flat',look:[.6,-.8],tilt:.1,handR:[-22,-20],frontR:1},{y:BY-.02}),hopLT()],{el:6,fx:theKet('Vì sao lớn lại?','Xem trọn tập 4 nhé!'),sfx:[['hmm',.2,.7],['shine',.4,.5]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
