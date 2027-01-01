// Reel 8: em gái lớp một thành phụ huynh của anh. Lấy lời tập 2, quay lại cho khung dọc.
import {C,X,cl,lerp,eo,back,boom,rays,flash,dark,bubble,cross,hips,armsUp,walk,step,hold2} from '/dung-canh.js';
import {SIZE,ngam,doc,to,lopDoc,theKet,phuDe} from '/khung-doc.js';
import {cam3,K,noTent,tentAt,phone2,lon,menuR} from '/tap-2/do-dung.js';
import {tuoiDoc,bai} from '/tap-2/do-dung-doc.js';
import {sign,basic} from '/sets.js';
export {SIZE};
// Bảng lớp của tập 1 ghi thứ Sáu, đoạn này là sáng thứ Hai
let bang;const taoBang=()=>basic(sign(1024,300,'#2f6b55',[['Thứ Hai — Tiết 1: TOÁN',512,70,48,'#f5fff5','Patrick Hand'],['Chào tuần mới!',512,160,62,'#ffe98a','Patrick Hand'],['3 + 8 = 11',830,250,44,'#ffffff','Patrick Hand']]));
export const before=(s,list,ud)=>{if(ud.bang)ud.bang.material=bang||=taoBang();};
const NGAT={MO:'Cô giáo|vừa chào|phụ huynh|của bạn.|Phụ huynh ấy|học lớp một.|Tại bạn|cứ bảo nó:|lát nữa.',H2:'Sáng thứ bảy,|em gái bạn|sáu tuổi.',K4:'Lát nữa!|Lát nữa!|Lát nữa!|Lát nữa!|Lát nữa!',K5:'Năm câu.|Na hai mươi|tuổi.',K8:'Sáng thứ hai,|Na vẫn đi học|lớp một.|Nó vừa|bước vào,|cả lớp|đứng dậy|chào cô.',K9:'Chị là|phụ huynh|của em Tuấn ạ?',K10:'Dạ,|em là|em gái ạ.',K11:'Em gái,|năm nay em|mấy tuổi?',K12:'Dạ,|hôm thứ bảy|em sáu tuổi.',K8b:'Ra chơi,|Na cầm bài|điểm ba|của bạn,|sang gặp|cô giáo|lớp bạn.',K14:'Bài này|để mẹ em|ký ạ.|Từ hôm nay,|em sẽ|trông nó|học bài.',K15:'Nó.|Bạn vừa|thành nó.'};
const HL={set:'hall'},nalS=(x,z,p,o={})=>C('nal',x,z,p,{k:.97,...o});
const cam={handL:[-6,36],handR:[24,18],frontL:1,frontR:1,holdR:cam3()};
const cuNa=(p,o={})=>({...HL,cam:ngam(.35,1.2,.05,1.35,{az:6,el:3,cao:.4}),blur:4,ents:[nalS(.35,.05,{turn:.2,look:[.6,0],...p})],...o});
const cuCo=(p,o={})=>({...HL,cam:ngam(1.3,1.22,.05,1.35,{az:-6,el:3,cao:.4}),blur:4,ents:[C('co',1.3,.05,{turn:-.2,look:[-.6,0],...p})],...o});
const cuT=(p,o={})=>({...HL,cam:ngam(-.45,.98,.35,1.25,{az:4,el:4,cao:.4}),blur:4,ents:[C('you',-.45,.35,p)],...o});
const lop=[['k1',-.6,0],['k2',.02,.1],['k4',.62,0]].map(([c,x,z],i)=>C(c,x,z,{mood:'happy',mouth:'smile',...cross},{k:.8,mute:1,a:t=>({p:{squash:.1*Math.max(0,Math.sin(cl((t-.3)/.8)*3.14)),lean:.12*Math.max(0,Math.sin(cl((t-.3)/.8)*3.14)),look:[0,.2]}})}));
export const SHOTS=[
['MO',0,{...HL,cam:ngam(.72,1.12,.05,2.05,{az:0,el:3,cao:.42}),blur:3,ents:[C('co',1.15,.05,{mood:'happy',mouth:'smile',turn:-.3,look:[-.7,0]},{a:t=>({p:{squash:.1*Math.max(0,Math.sin(cl((t-.35)/.7)*3.14)),lean:-.16*Math.max(0,Math.sin(cl((t-.35)/.7)*3.14))}})}),nalS(.28,.05,{mood:'smug',turn:.3,look:[.6,0],...cross})],sfx:[['bell',0,.4],['ding',.4,.5]]}],
['MO',8,{set:'classroom',cam:ngam(0,1.0,1.25,2.25,{az:180,el:5,f:46,cao:.43}),blur:3,ents:[C('nal',.37,1.25,{noLegs:1,mood:'happy',mouth:'smile',look:[0,.1]},{k:.97,y:.1}),C('k1',-.4,1.25,{noLegs:1,mood:'open',turn:-.4,look:[-.9,-.8]},{y:.1,mute:1}),...lopDoc({mood:'deadpan'}).slice(2)],fx:[boom('LỚP 1',540,330,190,.75,'#ffe14d')],sfx:[['pop',.75,.9]]}],
['MO',14,{...K,cam:ngam(-1.15,1.0,.9,1.4,{az:6,cao:.43}),on:tentAt(-2.4),blur:4,ents:[C('you',-1.15,.9,{mood:'neutral',mouth:'smile',look:[0,.9],...phone2})],fx:[to(bubble('Lát nữa nhé!',0,0,.7,470),540,330,1.45)],sfx:[['pop',.7,.7]]}],
['MO','+0',{...K,on:noTent,cam:ngam(0,.95,.3,1.9,{az:-6,el:2,cao:.43}),blur:3,ents:[lon(6,20,.02,0,.3,{mood:'open',mouth:'o',look:[0,-.3],handL:[-30,-10],handR:[30,-10],modeL:'open',modeR:'open'},{},.35)],fx:[doc(rays('rgba(255,179,209,.5)',30,470),800)],sfx:[['slideup',0,1]]}],
['H2',0,{...K,cam:ngam(.1,.72,.6,1.6,{az:-10,cao:.42}),blur:3,ents:[C('na',.1,.65,{mood:'happy',mouth:'smile',handL:[-46,-26],modeL:'open',...menuR})],fx:[tuoiDoc(6,.9)],sfx:[['birds',0,.4],['pop',.9,.6]]}],
['K8',0,{set:'yard',cam:ngam(-.1,1.1,-.4,2.3,{az:10,el:3,cao:.43}),ents:[nalS(0,-.4,{mood:'happy',mouth:'smile'},{a:t=>({x:-.35+t*.4,y:step(t,6),p:walk(t,6)})}),C('you',-1,-.2,{mood:'worry',look:[.8,-.5]},{a:t=>({x:-1.1+t*.4,y:step(t+.2,7),p:walk(t+.2,7)})})],sfx:[['birds',0,.6],['bell',1.1,.4]]}],
['K8',9,{set:'classroom',cam:ngam(-.2,1.12,-2.0,1.7,{az:6,cao:.42}),blur:3,ents:[nalS(-.2,-2.0,{mood:'happy',mouth:'smile',handL:[-26,-10],modeL:'open'},{a:t=>({x:-.75+Math.min(.55,t*.8),y:t<.7?step(t,6):0,p:t<.7?walk(t,6):{}})})],sfx:[['door',0,.7]]}],
['K8',13,{set:'classroom',cam:ngam(0,.92,0,2.0,{az:180,el:4,f:46,cao:.43}),blur:3,ents:lop,fx:[to(bubble('Chúng em chào cô ạ!',0,0,.25,660,1),540,330,1.35)],sfx:[['crowd',.25,.35],['step',.05,.5]]}],
['K8','+0',{set:'classroom',cam:ngam(-.2,1.18,-2.0,1.3,{az:4,cao:.42}),blur:4,ents:[nalS(-.2,-2.0,{mood:'sweat',mouth:'teeth',handL:[-20,-40],modeL:'open'})],sfx:[['silence',0,1]]}],
['K8b',0,{...HL,cam:ngam(-1.95,1.08,.1,2.0,{az:0,el:3,cao:.42}),cam2:ngam(.05,1.08,.1,2.0,{az:0,el:3,cao:.42}),ease:'lin',blur:2,ents:[nalS(-1.5,0,{mood:'happy',mouth:'smile',turn:.3,look:[.7,0],handR:[44,-20],frontR:1,holdR:cam3()},{a:t=>({x:-1.6+t*.6,y:step(t,6),p:walk(t,6)})}),C('you',-2.4,.35,{mood:'shock',mouth:'wobble',sweat:1,brow:[-12,-.4],look:[.9,-.4],handR:[70,-30],modeR:'open',handL:[-20,-30],modeL:'open',lean:.1},{a:t=>({x:-2.5+t*.63,y:step(t,11),p:walk(t,11)})})],sfx:[['bell',0,.5],['step',.3,.4],['step',.7,.4],['step',1.1,.4],['step',1.5,.4],['step',1.9,.4]]}],
['K9',0,{...HL,cam:ngam(.72,1.12,.05,2.05,{az:0,el:3,cao:.42}),blur:3,ents:[C('co',1.15,.05,{mood:'suspicious',turn:-.3,look:[-.7,0]}),nalS(.28,.05,{mood:'tender',mouth:'smile',turn:.3,look:[.6,0],...cam})]}],
['K10',0,cuNa({mood:'happy',mouth:'smile'})],
['K10','+0',cuCo({mood:'suspicious',mouth:'o'},{cam:ngam(1.3,1.22,.05,1.15,{az:-4,el:2,cao:.4}),sfx:[['silence',0,1]]})],
['K11',0,cuCo({mood:'suspicious',lid:.5,tilt:.08})],
['K12',0,cuNa({mood:'happy',mouth:'smile',handR:[62,-24],modeR:'open'},{cam:ngam(.38,1.18,.05,1.5,{az:8,cao:.4})})],
['K12','+0.05',{...cuCo({mood:'open',mouth:'o'},{cam:ngam(1.3,1.22,.05,1.15,{az:-4,el:2,cao:.4})}),sfx:[['hmm',.1,.6]]}],
['K14',0,{...HL,cam:ngam(.72,1.12,.05,2.05,{az:0,el:3,cao:.42}),blur:3,ents:[C('co',1.2,.05,{mood:'open',turn:-.3,look:[-.6,.6]}),nalS(.22,.05,{mood:'happy',mouth:'smile',turn:.3,look:[.7,0],frontR:1,holdR:cam3(.36)},{a:t=>({p:{handR:[lerp(30,72,eo(t/.5)),lerp(20,-14,eo(t/.5))]}})})],sfx:[['paper',.1,.8]]}],
['K14',7,{...HL,cam:ngam(0,1.12,.1,1.9,{az:0,el:3,cao:.42}),blur:2,ents:[nalS(.4,.05,{mood:'smug',turn:.2,look:[.7,0],handL:[-80,-62],frontL:1}),C('you',-.42,.3,{mood:'deadpan',look:[.4,-.6]})]}],
['K15',0,{...cuT({mood:'shock'}),fx:[boom('NÓ',540,330,250,.05)],sfx:[['stamp',.02,1]]}],
['K15',1,{...cuT({mood:'deadpan'},{cam:ngam(-.45,.98,.35,1.0,{az:0,el:2,cao:.42})}),sfx:[['silence',.5,1]]}],
['K15','+0.4',{...HL,cam:ngam(-.02,1.12,.15,2.0,{az:0,cao:.46}),blur:4,ents:[nalS(.38,.05,{mood:'smug',turn:-.2,look:[-.5,.6],handL:[-78,-58],frontL:1}),C('you',-.45,.3,{mood:'sweat',mouth:'grin',turn:.2,look:[.7,-.7],...bai})],fx:theKet('Xem trọn tập 2'),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
