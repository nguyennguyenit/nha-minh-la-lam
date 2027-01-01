// Reel 22: càng quát, em càng bé, rồi biến mất. Lấy lời tập 4, quay lại cho khung dọc.
import {P} from '/props.js';
import {OUT} from '/characters.js';
import {cl,lerp,eo,C,X,cross,armsUp,walk,step} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {q,co,quy,sau,song,bitMieng,veTranh} from '/tap-4/do-dung.js';
import {ca,be,nhan,KN,gian,truoc,quat,toi,phutD,nen,net} from '/tap-4/do-dung-doc.js';
export {SIZE};export const before=truoc;
const NGAT={MO:'Bạn càng quát,|em gái bạn|càng bé.|Bé đến mức,|bạn không|tìm thấy nó|nữa.',G4:'Ai cho em|động vào|vở của anh!',G6:'Na bé đi|một nấc.|Cây bút màu|rơi xuống đất.',G7:'Em chỉ…',G8:'Lúc nào|em cũng phá!',G11:'Bạn quay ra.|Không thấy Na|đâu nữa.',I3:'Na!|Em ở đâu!',I4:'Ở đâu đó,|có tiếng ai|giật mình.|Rất khẽ.',I5:'Na!|Ra đây ngay!',I6:'Lần này,|thì chẳng|nghe thấy gì|nữa.',I8:'Nó đang sợ.|Bạn càng|quát to,|nó càng bé.|Bạn đang|tự tay|làm mất|em mình.',I9:'Bạn bịt chặt|miệng lại.|Bạn nằm rạp|xuống sàn,|nghe.',T1:'Dưới gầm bàn,|có một|tờ giấy|gấp làm tư.|Tờ giấy|đang run.',I12:'Bạn mở ra,|nhẹ như|mở cánh bướm.|Trong nếp gấp,|có một|chấm màu hồng.|Bé bằng|cái cúc áo.',I13:'Anh quát|xong chưa?',I14:'Xong rồi.|Anh xong rồi.'};
const VM={s:KN,do:{vomo:1}},BT={s:KN,do:{ban:1}};
const yV=(x,z,p={},o={})=>q('you',x,z,.25,p,{y:.036,...o}),yI=(x,p={},o={})=>q('you',x,.45,.25,p,o),mau={handL:[-34,58],frontL:1,holdL:c=>P.butmau(c,{r:-.5})};
const tuan=(s,x,z,p,o={})=>be(KN,'you',x,z,.25,p,{...s,r:1.25,...o}),giay=(x=1.2,o={},e={})=>X('giaygap',x,.02,.32,.42,o,{a:t=>({o:{t,...o}}),...e});
const buon={mood:'sad',eye:'open',lid:.1,mouth:'flat'};
// Na co lại từng nấc theo mỗi vòng tiếng quát, Tuấn ở dưới, Na ở trên
const doan=(ts,n)=>(g,t)=>{nen(g,'#3a2f55','#241c3c');let i=0;for(const a of ts)if(t>=a)i++;const k=Math.max(.02,n[Math.min(i,n.length-1)]);net(g,'na',835,1000,2.4*k,{...buon,mouth:'wobble',turn:-.3,look:[-.7,.1]},t);
 g.save();for(let j=0;j<4;j++){const u=(t*1.6+j*.35)%1.4;g.globalAlpha=cl(1.4-u)*.6;g.lineWidth=24-u*10;g.strokeStyle='#ff6046';g.beginPath();g.arc(320,740,110+u*620,-.75,.45);g.stroke();}g.restore();net(g,'you',265,1130,2.5,{...gian,talk:.85,turn:.35,look:[.8,-.1],...armsUp},t);};
const giayTo=f=>(g,t,T,x)=>{nen(g,'#fffaf0','#efe4d2');g.lineWidth=7;g.strokeStyle='rgba(120,100,90,.35)';g.beginPath();g.moveTo(540,0);g.lineTo(540,1920);g.moveTo(0,860);g.lineTo(1080,860);g.stroke();f(g,t,T,x);};
const buc=(g,t,T)=>{nen(g,'#d9b48c','#b98a5e');const k=lerp(1,1.3,cl(t/T));g.save();g.translate(540,720);g.scale(4*k,4*k);g.rotate(-.02);veTranh(g,0);g.lineWidth=1.4;g.strokeStyle='rgba(120,100,90,.35)';g.beginPath();g.moveTo(0,-90);g.lineTo(0,90);g.moveTo(-120,0);g.lineTo(120,0);g.stroke();net(g,'na',4,16,.05,{...buon,look:[0,-.8]},t);g.restore();};
export const SHOTS=[
['MO',0,{flat:doan([.75,1.35,1.8],[1,.62,.36,.18]),sfx:[['sting',0,.5],['pop',.75,.7],['pop',1.35,.6],['pop',1.8,.5]]}],
['MO',8,ca(.5,.3,.3,1.7,[yI(.42,{mood:'worry',mouth:'flat'},{a:t=>({p:{turn:Math.sin(t*3)*.5,look:[Math.sin(t*3),-.1]}})})],{...BT,el:14,sfx:[['crickets',0,1]]})],
['G4',0,tuan(VM,-.1,.44,{...gian,turn:.4,look:[.8,-.4],handR:[60,-26],modeR:'point',frontR:1},{y:.036,r:1.45,shake:.05,shakeDecay:1.4,fx:[...quat(-.1,.28,.44),nhan('LÚC NÃY')],sfx:[['sting',0,.5]]})],
['G6',0,ca(.3,.55,.3,1.25,[co('na',.5,.25,1,.5,.1,{mood:'shock',turn:-.3,look:[-.7,.6],...mau},{}),yV(-.08,.44,{...gian,turn:.4,look:[.8,-.5]})],{...VM,fx:[phutD(.1)],sfx:[['pop',.1,1]]})],
['G6',5,ca(.45,.06,.55,.5,[X('butmau',.45,.05,.55,1.0,{},{a:t=>({y:.05+Math.max(0,.4-t*t*4),rot:t*5*(t<.32?1:0)+(t>=.32?1.6:0)})})],{...VM,el:14,sfx:[['clink',.32,.8],['silence',.6,1]]})],
['G7',0,be(KN,'na',.55,.25,.5,{...buon,mouth:'wobble',turn:-.25,look:[-.7,.5]},{r:1.15})],
['G8',0,tuan(VM,-.1,.44,{...gian,turn:.4,look:[.8,-.2],...armsUp},{y:.036,r:1.4,shake:.06,shakeDecay:1.3,fx:quat(-.1,.28,.44)})],
['G8','+0.0',tuan(VM,-.12,.44,{mood:'angry',eye:'open',turn:-.45,look:[-.9,0],...cross},{y:.036,sfx:[['paper',.15,.6]]})],
['G11',0,ca(.17,.2,.4,.85,[yV(-.08,.44,{mood:'worry',mouth:'flat',look:[.8,0]},{a:t=>({p:{turn:lerp(-.45,.45,eo(t/.4))}})}),X('butmau',.38,.03,.42,.5,{r:1.6})],{...VM,el:9,sfx:[['crickets',.3,.9]]})],
['I3',0,tuan(BT,.4,.45,{...gian,...armsUp},{r:1.4,shake:.05,shakeDecay:1.2,fx:quat(.4,.28,.45)})],
['I4',0,ca(.85,.2,.35,1.25,[yI(.5,{...sau,turn:0}),giay(1.2,{run:1})],{...BT,el:8,fx:[song(.5,.28,.45,'255,96,70',-.3,3)],sfx:[['gasp',.5,.35]]})],
['I4',8,ca(1.2,.08,.32,.42,[giay()],{...BT,el:8,fx:[toi(.5)],sfx:[['silence',.2,1]]})],
['I5',0,tuan(BT,.4,.45,{...gian,tear:.6,...armsUp},{r:1.15,shake:.07,shakeDecay:1.2,fx:quat(.4,.28,.45),sfx:[['sting',0,.4]]})],
['I6',0,ca(.6,.3,.3,1.5,[yI(.4,{mood:'worry',mouth:'flat',look:[.5,0]})],{...BT,el:24,r1:1.9,sfx:[['silence',0,1]]})],
['I8',0,{flat:doan([.62,1.24,1.86,2.48],[1,.62,.36,.18,.07]),sfx:[['pop',.62,.6],['pop',1.24,.5],['pop',1.86,.4],['pop',2.48,.3]]}],
['I8',10,tuan(BT,.4,.45,{mood:'shock',eye:'open',lid:0,mouth:'wobble',tear:.8,look:[.1,.3]},{r:1.15,r1:1.0,fx:[toi(.5)],sfx:[['heart',.1,.9],['heart',1,.9]]})],
['I9',0,tuan(BT,.4,.45,{mood:'worry',eye:'open',lid:0,look:[.4,.2],...bitMieng('you')},{sfx:[['silence',.1,1]]})],
['I9',5,ca(.52,.09,.45,.62,[q('you',.42,.45,.25,{mood:'worry',eye:'open',lid:.1,mouth:'flat',look:[.7,0]},{noShadow:1,a:t=>({y:-.12*eo(t/.6),p:{rot:1.35*eo(t/.6)}})})],{...BT,sfx:[['cloth',.2,.6],['silence',.8,1]]})],
['T1',0,ca(1.2,.12,.32,.95,[giay()],{...BT,el:6,r1:.55,sfx:[['tiptoe',.2,.5]]})],
['T1',10,ca(1.2,.08,.32,.38,[giay(1.2,{run:1})],{...BT,el:8,sfx:[['paper',.1,.35],['paper',.6,.35]]})],
['I12',0,ca(1.1,.14,.4,.55,[giay(1.2),yI(1.0,{mood:'tender',mouth:'flat',turn:.35,look:[.7,.4],handR:[42,24],modeR:'open',frontR:1})],{...BT,sfx:[['paper',.6,.4]]})],
['I12',8,{flat:buc,sfx:[['shine',.9,.4]]}],
['I12',16,{flat:giayTo((g,t,T)=>net(g,'na',540,860+110*(1+.1*t/T),1.1*(1+.12*t/T),{...buon,look:[0,-.8]},t)),sfx:[['silence',0,1]]}],
['I13',0,{flat:giayTo((g,t,T,x)=>net(g,'na',540,1180,4.2,{...buon,lid:.05,look:[0,-.9],talk:x.talkAt('na',x.time),tear:.5},t))}],
['I14',0,tuan(BT,.88,.45,{...buon,lid:.15,look:[.4,.9],turn:.15},{})],
['I14','+0.3',{flat:giayTo((g,t,T)=>net(g,'na',540,1060,2.1,{...buon,mouth:'smallsmile',look:[0,-.9]},t)),fx:theKet('Na có lớn lại không?','Xem trọn tập 4 nhé!'),sfx:[['note',.05,.6],['shine',.4,.4]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
