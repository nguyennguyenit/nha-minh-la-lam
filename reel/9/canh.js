// Reel 9: bố gọi về mà không nhận ra Na. Lấy lời tập 2, quay lại cho khung dọc.
import {C,X,h,cl,lerp,eo,rays,dark,bubble,walk,step} from '/dung-canh.js';
import {P} from '/props.js';
import {SIZE,ngam,doc,to,theKet,phuDe} from '/khung-doc.js';
import {K,KN,noTent,tentAt,na,lon,menuR} from '/tap-2/do-dung.js';
import {canNa,mat,tuoiDoc,goi} from '/tap-2/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Bố đi|công trình|ít hôm.|Ở nhà,|con gái bố|từ sáu tuổi|lên hai mươi.',C1:'Chập tối,|bố gọi về.',C2:'Na đâu rồi?|Ra thơm bố|cái nào!',C3:'Con đây bố.',C4:'Ơ… Cháu|là ai đấy?',C5:'Con là Na|mà, bố.',C7:'Ôi, Na|bé bỏng|của bố!|Sao con|lớn thế kia?',C7b:'Ai bảo con|lát nữa,|là con|lớn thêm|một tuổi.|Mà cả nhà,|ai cũng bảo.',C7c:'Thế con|có đau đâu|không?|Có cách nào|bé lại|không con?',C7d:'Không đau ạ.|Con cũng|không biết.',C7f:'Bố ơi,|bố kể chuyện|cho con|nghe đi.',C8:'Ừ, lát nữa|bố kể nhé!',C9:'Hai mươi mốt.',C9b:'Thôi chết…|Thế này thì|ai cõng|ai đây?',C10:'Con nặng|lắm rồi.|Bố không|cõng được|nữa đâu.',C11:'Bố cười.|Rồi bố|nghĩ mãi,|không ra|thêm câu nào|để đùa.'};
const NAVE={mood:'tender',mouth:'smallsmile',look:[-.4,.2]},may={handL:[-70,8],frontL:1,holdL:h('phone',{call:1})};
const bo=(p,ins=NAVE,o={})=>({set:'dorm',night:1,blur:3,nopop:1,still:1,cam:ngam(.2,1.27,-.5,o.r0||1.5,{az:4,el:3,cao:.42}),cam2:ngam(.2,1.27,-.5,o.r1||o.r0||1.42,{az:4,el:3,cao:.42}),ease:'lin',ents:[C('bo',.2,-.5,{handR:[50,30],...p},{noShadow:1})],fx:[goi('Bố ♥',o.c||'nal',ins)],sfx:o.sfx||[]});
const con=(p,o={})=>canNa(o.tuoi||20,-.2,.95,{turn:-.1,look:[-.5,-.1],...may,...p},{night:1,rong:1.45,az:6,...o});
const phong=(p,r0,r1)=>({set:'dorm',night:1,cam:ngam(.2,1.0,-.5,r0,{az:20,el:7,cao:.43}),cam2:ngam(.2,1.0,-.5,r1,{az:20,el:7,cao:.43}),ease:'lin',ents:[C('bo',.2,-.5,{mood:'sad',mouth:'flat',handR:[34,0],frontR:1,holdR:h('phone',{call:1}),...p})],sfx:[['rain',0,.5]]});
const LO={mood:'sad',eye:'open',lid:0,brow:[-12,-.4]},GAU={handR:[56,-18],frontR:1,holdR:c=>{c.translate(6,-6);c.scale(.62,.62);P.bear(c);}};
const nhanh=(d,m=.45)=>({...d,ease:0,move:m});
const vuot=d=>{d.ents[0].a=t=>({p:{frontL:1,modeL:'open',handL:[-46+Math.sin(t*5)*9,-44]}});return d;};
export const SHOTS=[
['MO',0,{set:'yard',cam:ngam(.05,1.05,-.4,2.3,{az:8,el:3,cao:.43}),ents:[C('bo',.45,-.4,{mood:'happy',mouth:'smile',turn:-.2,look:[-.6,.5],handR:[60,-60],modeR:'open',handL:[-10,66],holdL:c=>{c.translate(0,104);P.suitcase(c);}},{a:t=>({x:.35+t*.12,y:step(t,5),p:{...walk(t,5),handR:[56+Math.sin(t*12)*9,-62],handL:[-10,66]}})}),na(6,-.62,-.2,{mood:'happy',mouth:'smile',turn:.3,look:[.7,-.8],modeR:'open'},{a:t=>({p:{handR:[40+Math.sin(t*13)*8,-52]}})})],sfx:[['birds',0,.5],['step',.2,.4],['step',.7,.4]]}],
['MO',8,{...K,cam:ngam(.1,.74,.65,1.5,{az:-8,cao:.42}),blur:3,ents:[C('na',.1,.65,{mood:'happy',mouth:'smile',handL:[-46,-26],modeL:'open',...menuR})],fx:[tuoiDoc(6,.75)],sfx:[['pop',.75,.7]]}],
['MO',14,{...KN,on:noTent,cam:ngam(0,.95,.3,1.9,{az:-6,el:2,cao:.43}),blur:3,ents:[lon(6,20,.02,0,.3,{mood:'open',mouth:'o',look:[0,-.3],handL:[-30,-10],handR:[30,-10],modeL:'open',modeR:'open'},{},.4)],fx:[doc(rays('rgba(255,179,209,.4)',30,470),800),tuoiDoc(20,.25)],sfx:[['slideup',0,1],['shine',.35,.6]]}],
['C1',0,{...KN,cam:ngam(-2.55,.8,-1.5,1.0,{az:16,el:9,cao:.4}),blur:3,ents:[X('phone',-2.55,.78,-1.5,1.35,{call:1},{rot:.12,a:t=>({x:-2.55+Math.sin(t*70)*.008*(Math.sin(t*7)>0?1:0)})})],sfx:[['ring',0,.9]]}],
['C2',0,bo({mood:'happy',mouth:'smile'},{mood:'worry',look:[-.4,.2]},{c:'you'})],
['C2',3,bo({mood:'closed',turn:.75,tilt:.16,lean:.04},{mood:'sweat',mouth:'teeth',look:[-.4,.2]},{c:'you',r0:1.35,r1:1.15})],
['C3',0,con({mood:'happy',mouth:'smile'})],
['C3','+0',bo({mood:'closed',mouth:'smile',turn:.75,tilt:.16},{mood:'happy',mouth:'smile',look:[-.4,.2]},{r0:1.15,r1:1.1,sfx:[['silence',0,1]]})],
['C4',0,nhanh(bo({mood:'shock',mouth:'o',blink:0,tilt:-.08,look:[.4,-.2]},NAVE,{r0:1.1,r1:1.75,sfx:[['zoom',0,.6]]}))],
['C4','+0',{...con({mood:'sad',eye:'open',lid:.15,mouth:'flat'},{rong:1.3}),sfx:[['silence',0,1]]}],
['C5',0,con({mood:'tender',eye:'open',lid:0,mouth:'smallsmile',...GAU},{rong:1.6})],
['C5','+0',bo({mood:'open',mouth:'flat',brow:[-9,-.25],look:[.4,-.4]},{...NAVE,...GAU},{r0:1.45,r1:1.25,sfx:[['silence',0,1]]})],
['C7',0,nhanh(bo({mood:'shock',mouth:'wobble',blink:0,brow:[-10,-.35],look:[.1,0]},NAVE,{r0:1.4,r1:.98,sfx:[['zoom',.02,.6]]}),.6)],
['C7',6,bo({...LO,mouth:'o',look:[.2,-.2]},NAVE,{r0:1.1,r1:1.0})],
['C7b',0,con({mood:'open',mouth:'smallsmile'},{rong:1.35})],
['C7b',11,con({mood:'open',mouth:'flat',look:[-.5,-.2],tilt:.08},{rong:1.15})],
['C7b','+0',bo({mood:'suspicious',turn:-.35,look:[-.9,.1]},{mood:'sweat',mouth:'teeth',look:[-.7,0]},{c:'you',r0:1.35,r1:1.3,sfx:[['silence',0,1],['crickets',.25,.7]]})],
['C7c',0,bo({...LO,mouth:'o',look:[.3,-.2]},NAVE,{r0:1.3,r1:1.2})],
['C7c',6,vuot(bo({...LO,mouth:'wobble',look:[.4,-.1]},{mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[-.4,.2]},{r0:1.45,sfx:[['heart',.3,.4]]}))],
['C7d',0,con({mood:'tender',eye:'open',lid:0,mouth:'smallsmile'},{rong:1.3})],
['C7d',3,{...KN,cam:ngam(.18,.98,.95,2.2,{az:4,el:3,cao:.42}),blur:3,ents:[na(20,-.12,.95,{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[-.4,.5],...may}),C('you',.6,1.35,{mood:'sad',mouth:'flat',look:[0,1],tuftUp:-.7,tilt:.06})],sfx:[['silence',.7,1]]}],
['C7f',0,con({mood:'happy',mouth:'smile',tilt:.14,look:[-.5,-.5],pigUp:.5},{rong:1.25})],
['C7f','+0',bo({mood:'tender',mouth:'smile',look:[.4,-.2]},{mood:'happy',mouth:'smile',look:[-.4,.2]},{r0:1.4})],
['C7f','+0.35',(()=>{const q=bo({mood:'open',mouth:'flat',turn:.7,look:[.9,-.2]},{mood:'happy',mouth:'smile',look:[-.4,.2]},{r0:1.4,sfx:[['tap',0,.9],['tap',.18,.9],['pop',.05,.5]]});q.fx.push(to(bubble('Anh Dũng ơi!',0,0,.05,470),350,430,1.15));return q;})()],
['C8',0,bo({mood:'open',mouth:'smile',turn:.6,look:[.9,-.1]},{mood:'happy',mouth:'smile',look:[-.4,.2]},{r0:1.4})],
['C9',0,{...KN,cam:ngam(-.2,1.1,.95,1.75,{az:6,cao:.42}),blur:4,ents:[lon(20,21,.1,-.2,.95,{mood:'tender',mouth:'flat',look:[-.6,.1],...may})],fx:[tuoiDoc(21,.35)],sfx:[['softrise',.05,.8]]}],
['C9b',0,bo({mood:'shock',blink:0,handL:[32,-20],frontL:1,modeL:'open',bendL:-1.2,look:[.3,-.1]},{mood:'tender',mouth:'flat',look:[-.4,.3]},{r0:1.3,r1:1.2,sfx:[['splat',0,.4]]})],
['C9b',2,bo({mood:'sweat',mouth:'grin',tilt:.07,look:[.4,-.2]},NAVE,{r0:1.4})],
['C10',0,con({mood:'tender',mouth:'smallsmile'},{tuoi:21,rong:1.3})],
['C11',0,bo({mood:'happy',mouth:'smile'},NAVE,{r0:1.35})],
['C11',2,phong({mouth:'flat',look:[.1,.6]},2.2,1.7)],
['C11','+0.55',{...KN,cam:ngam(0,1.02,1.15,1.9,{az:0,el:3,cao:.46}),blur:4,ents:[na(21,0,1.2,{mood:'tender',mouth:'smallsmile',look:[-.5,.3],...may})],fx:theKet('Xem trọn tập 2'),sfx:[['shine',.05,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
