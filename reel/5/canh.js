// Reel 5: ông nội khen canh. Lấy lời đoạn ông ngồi giữa trời của tập 1, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {C,X,h,cl,lerp,eo,io,back,rise,boom,rays,speed,flash,dark,bubble,notes,crowd,cups,cross,hips,armsUp,hold2,walk,step,paperBg} from '/dung-canh.js';
import {SIZE,ngam,doc,to,lopDoc,theKet,phuDe} from '/khung-doc.js';
export {SIZE};
const san={set:'yard'};
const NGAT={H1:'Nếu mỗi lần|nói dối,|bạn lại bay lên|một mét thì sao?',E6:'Ngoài cửa sổ,|cao ngang|ngọn cây,|ông nội|đang ngồi|đọc báo.|Giữa trời.',E7:'Ông ơi!|Sao ông lại|ở trên đó?',E8:'Tối qua,|bà mày hỏi|canh có ngon|không.',E9:'Từ trong bếp,|bà nội|thò đầu ra.',E10:'Thế rốt cuộc|là có ngon|không?',E11:'Ông nhìn bà.|Bà đang cầm|cái chảo.',E12:'Ngon!'};
const bao=(y,k=1)=>({handL:[34,y],handR:[-6,y],frontL:1,frontR:1,holdR:c=>{c.translate(-12,k<1?6:-6);P.paper(c,{h:k});}});
const ong=(p,o={})=>C('ong',.55,-1.2,{sit:1,footL:[34,-44],footR:[66,-40],...p},{a:t=>({y:2.9+Math.sin(t*1.6)*.06}),...o});
const ba=(p,o={})=>C('ba',-3.42,-2.75,{noLegs:1,look:[.6,-1],handL:[-66,6],frontL:1,gripL:1,holdL:h('pan'),...p},{y:.42,...o});
const sao=(x,y,at)=>(g,t)=>{g.globalAlpha=cl(1-Math.abs(t-at)*4);g.translate(x,y);g.rotate(t);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const r=i%2?18:110;g.lineTo(Math.cos(i*.785)*r,Math.sin(i*.785)*r);}g.fill();};
const vut=ngam(.55,4.0,-1.2,3.0,{az:-4,el:-6,f:50,cao:.45});
export const SHOTS=[
['H1',0,{set:'home',cam:ngam(.6,.98,1.3,1.3,{az:-8,el:4,cao:.4}),blur:4,ents:[C('you',.6,1.3,{mood:'smug',turn:-.15,look:[.3,0],handR:[26,-58],modeR:'point'})],sfx:[['pop',.05,.6]]}],
['H1',5,{set:'home',cam:ngam(.6,1.95,1.3,1.8,{az:4,el:-7,f:50,cao:.45}),ents:[C('you',.6,1.3,{mood:'shock',tuftUp:0,...armsUp},{a:t=>({y:rise(t,.12,0,1),p:{float:cl(t*3),tuftUp:cl(t*3)}})})],fx:[boom('+1 m',540,330,200,.2)],sfx:[['slideup',.08,1]]}],
['E6',0,{...san,cam:ngam(.9,3.8,-1.2,3.6,{az:-8,el:-3,f:46,cao:.44}),cam2:ngam(.7,3.9,-1.2,2.6,{az:-5,el:-2,f:46,cao:.41}),ents:[ong({mood:'neutral',turn:.2,...bao(14)})],sfx:[['birds',0,.8]]}],
['E6',9,{...san,cam:ngam(.6,4.05,-1.2,1.4,{az:6,el:2,cao:.4}),blur:2,ents:[ong({mood:'tired',look:[0,.9],...bao(20)})],sfx:[['paper',.2,.7]]}],
['E7',0,{...san,cam:ngam(-3.55,1.55,-2.6,1.5,{az:6,el:3,cao:.4}),blur:1,ents:[C('you',-3.55,-2.75,{mood:'yell',brow:[-8,-.3],look:[.5,-1],noLegs:1,...cups},{y:.55})]}],
['E8',0,{...san,cam:ngam(.55,4.08,-1.2,1.3,{az:-8,el:0,cao:.4}),blur:2,ents:[ong({mood:'tired',turn:-.4,look:[-.7,.8],...bao(44,.8)})]}],
['E9',0,{...san,cam:ngam(-3.55,1.55,-2.6,1.75,{az:4,el:3,cao:.41}),blur:1,ents:[ba({mood:'suspicious',turn:.2},{a:t=>({y:lerp(-.9,.42,back((t-.1)/.35))})})],sfx:[['pop',.12,.9]]}],
['E10',0,{...san,cam:ngam(-3.62,1.58,-2.6,1.45,{az:-3,el:2,cao:.4}),blur:2,ents:[ba({mood:'suspicious',turn:.2})]}],
['E11',0,{...san,cam:ngam(.55,4.1,-1.2,1.15,{az:-6,el:0,cao:.4}),blur:3,ents:[ong({mood:'open',turn:-.4,look:[-.8,.9],...bao(50,.7)})]}],
['E11',3,{...san,cam:ngam(-3.66,1.58,-2.6,1.45,{az:0,el:1,cao:.4}),blur:3,ents:[ba({mood:'happy',mouth:'smile',turn:-.1,tilt:.08},{a:t=>({p:{handL:[-84+Math.sin(t*9)*5,4],holdL:c=>{c.rotate(Math.sin(t*9)*.12);P.pan(c);}}})})],fx:[sao(260,560,.45)],sfx:[['shine',.35,.9]]}],
['E11','+0.05',{...san,cam:ngam(.55,4.12,-1.2,1.0,{az:3,el:1,cao:.4}),blur:4,ents:[ong({mood:'sweat',mouth:'flat',turn:-.2,look:[-.5,.6],noLegs:1})],sfx:[['gulp',.15,1]]}],
['E12',0,{...san,cam:ngam(.55,4.12,-1.2,1.05,{az:0,el:0,cao:.4}),blur:4,ents:[ong({mood:'yell',brow:[-9,-.3],sweat:1,noLegs:1,handL:[-80,-24],modeL:'thumb'})]}],
['E12','+0.02',{...san,cam:vut,cam2:[...vut.slice(0,3),.55,6.6,-1.2,54],ease:'lin',blur:0,shake:.1,shakeDecay:4,ents:[C('ong',.55,-1.2,{mood:'shock',float:1,...armsUp},{noShadow:1,a:t=>({y:2.9+Math.pow(t*2.9,2)})}),X('paper',.65,3.6,-1.1,1,{},{a:t=>({y:3.5-t*.8,x:.65+Math.sin(t*4)*.3,rot:Math.sin(t*4)*.4})})],sfx:[['launch',0,1]]}],
['E12','+1.0',{set:'sky',still:1,nopop:1,cam:ngam(.1,.95,0,2.1,{az:2,el:2,cao:.44}),ents:[X('bird',.62,.95,.2,.85,{},{a:t=>({y:.95+Math.sin(t*5)*.04,o:{lx:t<.9?-1:-.6,ly:t<.62?1:lerp(1,-1.4,cl((t-.62)/.3)),eye:t>.6&&t<1.35?'wide':'dead'}})}),C('ong',-.45,0,{mood:'shock',float:1,...armsUp},{a:t=>({y:lerp(-3.8,4.4,cl((t-.42)/.62)),p:{look:[1,0],rot:Math.sin(t*6)*.1}})})],sfx:[['slideup',.4,1],['bird',1.3,.8]]}],
['E12','+2.7',{set:'sky',cam:ngam(0,1.1,0,2.0,{az:0,el:3,cao:.46}),blur:4,ents:[C('ong',0,0,{mood:'happy',mouth:'smile',float:.6,...armsUp},{a:t=>({y:Math.sin(t*2.4)*.06})})],fx:theKet(),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
