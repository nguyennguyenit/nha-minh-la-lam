// The candy tin, the busy Sunday, raising a grown-up, school.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,dark,bubble,cross,hips,armsUp,cu,walk,step,bob,hold2,txt,paperBg,HAND} from '/dung-canh.js';
import {sign,basic} from '/sets.js';
import {cam3,K,KN,phone2,tent,noTent,tentAt,fishy,tin,kinhTran,na,lon,cuNa,tuoi,ghe,read,menuR,skinLegs,big} from '/tap/do-dung.js';
const TU=[1.5,1.05,2.1,2.35,1.12,-1.5,42];
const post=(n,o={})=>({...KN,cam:[.98,1.12,-1.2,.76,1.1,-2.4,48],on:(u,t,T)=>{u.tent.position.x=-1.7;u.vach(typeof n==='function'?n(t,T):n);},ents:[],...o});
const nhacAnh=u=>{u.tent.position.x=-.4;};
// hanging on to the cupboard like a flag, feet to the left
const co=(y,p={},o={})=>C('you',1.5,-1.42,{rot:1.36,mood:'sweat',mouth:'grin',float:.6,handL:[-26,-142],handR:[22,-144],modeL:'grip',modeR:'grip',...p},{noShadow:1,a:t=>({y:y+Math.sin(t*3)*.03,p:{rot:1.36+Math.sin(t*3+.6)*.07}}),...o});
// this morning is a Monday
let bang;const thuHai=u=>{u.bang.material=bang||=basic(sign(1024,300,'#2f6b55',[['Thứ Hai — Tiết 1: TOÁN',512,70,48,'#f5fff5','Patrick Hand'],['Chào tuần mới!',512,160,62,'#ffe98a','Patrick Hand'],['3 + 8 = 11',830,250,44,'#ffffff','Patrick Hand']]));};
export const V=[
['V1',0,{...cu('khach','you',.4,.9,0,{mood:'suspicious',look:[.3,-.4]},{d:1.8,a:t=>({p:t>1.1?{mood:'smug',look:[.8,-.5]}:{}})}),sfx:[['hmm',.2,.7]]}],
['V1',8,{...K,on:tentAt(-1.1),cam:[2.3,1.55,.2,2.93,1.8,-2.05,34],cam2:[2.6,1.65,-.5,2.94,1.8,-2.05,32],blur:3,ents:[tin()],sfx:[['shine',.05,.9]]}],
['V2',0,{...K,on:tentAt(-1.1),cam:[.9,1.1,2.6,1.75,1.02,-.9,38],ents:[tin(),C('you',1.7,-.9,{mood:'grin',turn:-.2,look:[-.7,0],handR:[52,-70],modeR:'point',handL:[-34,-34],frontL:1,modeL:'open'})]}],
['V3',0,cuNa(10,.7,-.7,{mood:'happy',mouth:'smile',turn:.3,look:[.7,0]},{d:1.7,dx:.35,s:{on:tentAt(-1.1)}})],
['V4',0,cu('khach','you',1.7,-.9,0,{mood:'happy',mouth:'grin',turn:-.3,look:[-.7,0]},{d:1.6,dx:-.35})],
['V4',3,cu('khach','you',1.7,-.9,0,{mood:'evil',turn:-.2,look:[.7,-.9]},{d:1.3,dx:-.1,f:30})],
['V5',0,{...K,on:tentAt(-1.1),cam:TU,ents:[tin(),lon(10,11,.1,2.72,-1.45,{mood:'open',mouth:'smile',turn:.1,look:[0,-1]}),C('you',1.72,-1.0,{mood:'evil',turn:.4,look:[.8,-.7],float:.5},{a:t=>({y:rise(t,.2,0,.28,.6)})})],fx:[tuoi(11,560,250,.1)],sfx:[['slideup',.05,1]]}],
['V5',2,{...K,on:tentAt(-1.1),cam:[1.9,.6,1.7,2.4,1.18,-1.5,46],ents:[tin(),lon(11,12,.1,2.72,-1.45,{mood:'open',mouth:'o',look:[0,-1],handR:[22,-60],modeR:'open'}),C('you',1.72,-1.0,{mood:'shock',float:1,turn:.4,look:[.3,.9],...armsUp},{a:t=>({y:rise(t,.05,.28,.75,.5)})})],fx:[tuoi(12,1590,250,.1)],sfx:[['slideup',.05,1]]}],
['V5',4,{...K,on:tentAt(-1.1),cam:[2.35,1.7,-.1,2.86,1.72,-1.9,36],blur:3,ents:[tin(-2.0),C('nat',2.5,-1.5,{mood:'smug',look:[.6,-.7],frontR:1},{k:.924,a:t=>({y:.3*eo(t/.6),p:{handR:[64,lerp(-40,-124,eo(t/.6))],modeR:'open'}})})],sfx:[['shine',.4,.7]]}],
['V5',10,{...K,on:tentAt(-1.1),cam:[1.5,.8,1.9,1.95,.74,-1.5,42],blur:3,ents:[co(.28,{look:[.3,-.8]}),C('nat',2.9,-1.4,{mood:'suspicious',turn:-.35,look:[-.8,.6]},{k:.924})],sfx:[['whoosh',0,.6],['creak',.6,.5]]}],
['V5',16,{...K,on:tentAt(-1.1),cam:[1.65,.62,.5,1.86,.72,-1.42,36],cam2:[1.75,.62,.2,1.9,.72,-1.42,36],ease:'lin',blur:4,ents:[co(.28,{mood:'sweat',mouth:'teeth',look:[0,0]})],sfx:[['creak',.5,.4]]}],
['V6',0,{...K,on:tentAt(-1.1),cam:[2.3,1.5,.35,2.78,1.42,-1.6,34],blur:3,ents:[tin(-2.0),C('nat',2.72,-1.45,{mood:'neutral',look:[.3,-1.1]},{k:.924})]}],
['V6',4,{...K,on:tentAt(-1.1),cam:[1.75,.95,.5,2.7,1.28,-1.45,38],dutch:-.06,blur:3,ents:[C('nat',2.72,-1.45,{mood:'suspicious',turn:-.4},{k:.924,a:(t,T)=>({p:{look:[-.8,lerp(-.3,1.0,cl((t-.3)/(T*.6)))]}})})]}],
['V6',7,{...K,on:tentAt(-1.1),cam:[2.6,1.55,.6,1.6,.72,-1.42,38],blur:3,ents:[co(.28,{mood:'happy',mouth:'grin',sweat:1,look:[.2,-.9]})],sfx:[['creak',.1,.5]]}],
['V6',10,{...K,on:tentAt(-1.1),cam:[2.2,1.72,-.1,2.9,1.72,-2.0,34],blur:2,ents:[tin(-1.95,{a:(t,T)=>({z:lerp(-1.95,-2.28,eo((t-.25)/.8))})}),C('nat',2.45,-1.5,{mood:'smug',look:[.6,-.4],frontR:1},{y:.32,k:.924,a:t=>({p:{handR:[lerp(66,84,eo((t-.25)/.8)),-124],modeR:'open'}})})],sfx:[['slide',.25,1]]}],
['V7',0,{...K,on:tentAt(-1.1),cam:[1.5,1.0,2.2,2.1,1.0,-1.5,44],ents:[tin(-2.28),C('nat',2.95,-1.35,{mood:'smug',turn:-.35,look:[-.8,.7],...cross},{k:.924}),co(.28,{mood:'worry',mouth:'flat',look:[.2,-.8]})]}],
['V7','+0.05',{...K,on:tentAt(-1.1),cam:[1.3,.95,2.3,1.75,.9,-1.2,42],blur:3,shake:0,ents:[C('nat',2.75,-1.35,{mood:'smug',turn:-.35,look:[-.8,.5],...cross},{k:.924}),C('you',1.6,-1.0,{mood:'sad',mouth:'flat',look:[.2,.9]},{a:t=>({y:.55*(1-Math.pow(cl((t-.7)/.35),2)),p:{float:t<1.05?.5:0,squash:t>1.05?.18*Math.exp(-(t-1.05)*7):0}})})],fx:[bubble('Ừ… anh chỉ muốn lấy kẹo thôi.',620,250,.1,860,1)],sfx:[['pop',.1,.6],['softfall',.7,.6],['thud',1.05,.6]]}],
['V8',0,{set:'bedroom',night:1,cam:[.4,1.15,1.7,-.75,.92,-1.1,42],ents:[C('youpj',-1.05,-1.25,{noLegs:1,mood:'deadpan',look:[.5,-.8]},{y:.34}),X('blanket',-1.0,.62,-.95,1.1,{},{over:1,a:t=>({o:{t}})}),C('nat',-.3,-.75,{mood:'tender',turn:-.35,look:[-.8,.2],frontL:1},{k:.924,a:t=>({p:{handL:[-74+Math.sin(t*9)*9,-46]}})})],sfx:[['crickets',0,.6],['brush',.2,.4]]}],
['V9',0,{set:'bedroom',night:1,cam:[-.55,1.25,.75,-.3,1.06,-.75,33],blur:4,ents:[C('nat',-.3,-.75,{mood:'smug',turn:-.3,look:[-.7,.4],...hips},{k:.924})]}],
['V10',0,{set:'bedroom',night:1,cam:[-.85,1.2,.75,-1.05,1.1,-1.25,34],blur:4,ents:[C('youpj',-1.05,-1.25,{noLegs:1,mood:'suspicious',look:[.6,-.3]},{y:.34}),X('blanket',-1.0,.62,-.95,1.1,{},{over:1,a:t=>({o:{t}})})],fx:[bubble('Hạt Tiêu?!',1400,260,.3,420)],sfx:[['pop',.3,.6]]}],
['V10',6,{set:'bedroom',night:1,cam:[-1.0,1.28,.35,-1.05,1.25,-1.25,30],cam2:[-1.02,1.28,.05,-1.05,1.26,-1.25,28],ease:'lin',blur:5,ents:[C('youpj',-1.05,-1.25,{noLegs:1,mood:'deadpan',look:[0,0]},{y:.34})],sfx:[['silence',.2,1],['meow',1.1,.4]]}],
];
const meMay=(p={},o={})=>[C('me',-2.7,-1.42,{noLegs:1,mood:'neutral',look:[.1,.9],...p},{y:.05,...o}),X('blanket',-2.66,.66,-1.0,.72,{},{over:1})];
const ongTim=(p={},o={})=>C('ong',-2.85,-1.45,{noLegs:1,mood:'worry',mouth:'flat',look:[.2,.5],...kinhTran,...p},{y:-.02,...o});
const baRao=(p={},o={})=>C('ba',1.75,-4.75,{handL:[-36,56],handR:[36,56],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(38,28);c.scale(1.0,1.0);P.noi(c);},...p},o);
export const S=[
['S1',0,{set:'yard',cam:[.9,1.2,3.4,-.1,.95,-.8,40],ents:[C('nat',.2,-.6,{mood:'yell',handL:[-40,-30],handR:[40,-30],modeL:'open',modeR:'open'},{k:.924,a:t=>({x:-.9+t*.7,y:Math.abs(Math.sin(t*6))*.16,p:walk(t,6)})})],sfx:[['birds',0,.7],['happy',0,.4]]}],
['S1',6,{...K,cam:[-.8,.75,3.2,.05,.72,.4,38],ents:[na(12,.05,.5,{noLegs:1,mood:'happy',mouth:'smile',tilt:-.06,handL:[-26,24],frontL:1},{y:-.28}),X('bear',-.55,.04,.75,.85),X('bat',.6,.04,.75,.8,{ten:'Na',col:'#ffb3cb'})],sfx:[['giggle',.1,.5]]}],
['S2',0,{...K,on:tentAt(1.6),cam:[-1.0,1.15,2.0,-2.2,.95,-1.2,40],ents:[...meMay(),na(12,-1.75,-.75,{mood:'happy',mouth:'smile',turn:-.35,look:[-.8,.1],handR:[24,-46],frontR:1})],sfx:[['brush',0,.3]]}],
['S3',0,{...K,on:tentAt(1.6),cam:[-2.2,1.2,.9,-2.68,1.05,-1.42,36],blur:3,ents:meMay({mood:'tired',look:[.1,.95]}).map((e,i)=>i?e:{...e,a:t=>({p:{handR:[26,lerp(6,-22,.5+.5*Math.sin(t*5))],frontR:1,handL:[-20,24],frontL:1}})})}],
['S4',0,{...K,on:tentAt(1.6),cam:[-.85,.9,1.9,-1.75,.98,-.75,38],blur:3,ents:[lon(12,13,.05,-1.75,-.75,{mood:'open',mouth:'flat',look:[-.4,.4]})],fx:[tuoi(13,1420,300,.08)],sfx:[['slideup',0,1]]}],
['S5',0,{...K,on:tentAt(1.6),cam:[-1.7,1.05,1.4,-2.8,.92,-1.4,38],ents:[ongTim({},{a:t=>({p:{look:[Math.sin(t*3)*.9,.6],handL:[-34+Math.sin(t*6)*12,14],handR:[34+Math.cos(t*5)*12,14],modeL:'open',modeR:'open',frontL:1,frontR:1}})})],sfx:[['hmm',.1,.7]]}],
['S6',0,{...K,on:tentAt(1.6),cam:[-2.35,1.15,.9,-1.85,1.0,-.95,36],blur:3,ents:[na(13,-1.85,-1.0,{mood:'happy',mouth:'smile',turn:-.4,look:[-.8,0],...hold2('book',{},-4,16,18,.6)})]}],
['S7',0,{...K,on:tentAt(1.6),cam:[-2.5,1.1,.55,-2.85,1.0,-1.45,33],blur:4,ents:[ongTim({look:[.6,.3],handR:[40,-20],modeR:'open'})],sfx:[['ding',.9,.4]]}],
['S8',0,{...K,on:tentAt(1.6),cam:[-.85,.95,1.8,-1.85,1.02,-1,38],blur:3,ents:[lon(13,14,.05,-1.85,-1.0,{mood:'open',mouth:'smile',look:[-.6,.1]})],fx:[tuoi(14,1420,300,.08)],sfx:[['slideup',0,1]]}],
['S8',5,{...K,on:tentAt(1.6),cam:[-3.6,1.1,1.6,-2.55,.95,-1.4,40],ents:[ongTim({},{}),C('nat',-1.85,-1.0,{mood:'happy',turn:-.4,frontL:1},{k:.98,a:(t)=>({p:{handL:[-88,lerp(-20,-66,eo(t/.7))]}})})],sfx:[['clink',1.2,.7]]}],
['S8',14,{...K,on:tentAt(1.6),cam:[-1.3,1.05,1.7,-2.35,.88,-1.35,40],ents:[C('ong',-2.95,-1.45,{noLegs:1,mood:'happy',mouth:'smile',look:[.8,.2]},{y:-.02}),ghe('nat',-2.15,{mood:'neutral',mouth:'smallsmile',look:[0,.9],...hold2('book',{},-4,16,18,.6)},{k:.96})],sfx:[['page',.5,.6]]}],
['S8b',0,{...K,on:tentAt(1.6),cam:[-2.3,1.1,.9,-2.8,.98,-1.45,34],blur:4,ents:[C('ong',-2.95,-1.45,{noLegs:1,mood:'closed',mouth:'smallsmile',tilt:-.1,lean:-.06},{y:-.02}),ghe('nat',-2.15,{mood:'suspicious',mouth:'flat',turn:-.35,look:[-.8,0],...hold2('book',{},-4,16,18,.6)},{k:.96})],sfx:[['silence',.1,1]]}],
['S9',0,{set:'yard',cam:[1.35,1.25,-1.0,1.75,1.05,-4.75,34],ents:[baRao({mood:'yell'})],sfx:[['birds',0,.4]]}],
['S10',0,{set:'yard',cam:[1.55,.95,.1,1.75,1.28,-3.8,42],ents:[baRao({float:.6,mood:'sweat',mouth:'teeth'},{a:t=>({y:rise(t,.15,0,1.0,.6)})}),C('you',.85,-3.7,{mood:'open',mouth:'o',look:[.6,-1],...armsUp}),na(14,2.6,-3.75,{mood:'happy',look:[-.5,-.8]})],fx:[boom('+1 m',480,300,150,.35)],sfx:[['slideup',.1,1]]}],
['S10',10,{set:'yard',cam:[1.35,1.95,-2.4,1.75,1.92,-4.75,32],blur:3,ents:[baRao({float:.6,mood:'sweat',mouth:'grin',look:[-.8,.2]},{a:bob(1.0,.03,2)})],sfx:[['bubble',.2,.4]]}],
['S11',0,{set:'yard',cam:[2.15,1.35,-2.4,1.75,1.12,-4.75,32],blur:3,ents:[baRao({mood:'tender',mouth:'smile',look:[-.4,-.7]})]}],
['S12',0,{set:'yard',cam:[1.2,1.05,-.7,1.6,1.0,-3.75,34],blur:3,ents:[C('you',1.15,-3.7,{mood:'neutral',mouth:'smirk',look:[.5,-.5]}),na(14,2.1,-3.75,{mood:'tender',look:[-.3,-.6]})]}],
['S12',5,{set:'dorm',cam:[1.2,1.45,2.7,.1,1.05,-.6,42],cam2:[1.0,1.42,2.3,.1,1.05,-.6,42],ease:'lin',ents:[C('bo',.2,-.5,{mood:'tired',look:[.3,.4],handR:[20,34],holdR:c=>{c.translate(0,108);P.suitcase(c);}})],sfx:[['windlow',0,.5]]}],
['S13',0,{set:'yard',cam:[1.95,1.25,-1.95,2.4,1.12,-3.75,32],blur:3,ents:[na(14,2.4,-3.75,{mood:'happy',mouth:'smile',turn:-.35,look:[-.8,-.1],...{handL:[-10,0],handR:[10,0],frontL:1,frontR:1}})]}],
['S14',0,{set:'yard',cam:[1.5,1.2,-2.35,1.75,1.1,-4.75,32],blur:3,ents:[baRao({mood:'tired',mouth:'smallsmile',turn:.3,look:[.7,.3]})]}],
['S15',0,{set:'yard',cam:[1.7,.9,-1.2,2.4,1.05,-3.75,38],blur:3,ents:[lon(14,15,.05,2.4,-3.75,{mood:'neutral',look:[0,.5]})],fx:[tuoi(15,1420,300,.08)],sfx:[['slideup',0,.9]]}],
['S15b',0,{set:'yard',cam:[1.5,1.25,-2.0,1.75,1.12,-4.75,34],blur:3,ents:[baRao({mood:'shock',mouth:'o',turn:.3},{a:t=>({p:{look:t<.75?[.7,-.5]:t<1.35?[0,1]:[.7,-.5]}})})],sfx:[['gasp',0,.5]]}],
['S15b',4,{set:'yard',cam:[1.55,1.1,-.2,2.1,1.08,-4.1,40],blur:3,ents:[baRao({mood:'open',mouth:'o',turn:.3,look:[.7,-.4]}),na(15,2.5,-3.75,{mood:'neutral',mouth:'flat',look:[.1,.2]})],sfx:[['silence',.6,1]]}],
['S16',0,{...K,cam:[1.6,1.5,4.6,.2,.8,-.2,42],cam2:[1.35,1.4,4.1,.2,.8,-.2,42],ease:'lin',ents:[na(15,1.45,.1,{mood:'sad',mouth:'flat',eye:'open',lid:.3,look:[-.7,.4]})],sfx:[['windlow',0,.4]]}],
['S16',7,{...cuNa(15,1.45,.1,{mood:'sad',mouth:'flat',eye:'open',lid:.3,look:[-.6,.5]},{d:2.0,push:.4,f:30})}],
['S17',0,{...KN,on:tentAt(-1.7),cam:[1.6,1.25,1.4,.8,1.0,-2.0,42],ents:[na(15,1.45,-1.95,{mood:'neutral',turn:-.3,look:[-.6,0]},{a:t=>({x:lerp(2.2,1.36,eo(t/1.1)),y:t<1.1?step(t,8):0,p:t<1.1?walk(t,8):{}})}),C('me',.02,-1.9,{mood:'tired',turn:.4,look:[.8,0],handR:[60,-4],frontR:1,modeR:'open'})],sfx:[['step',.1,.4],['step',.5,.4],['step',.9,.4]]}],
['S17',8,{...post((t,T)=>.01+Math.min(6,Math.max(0,t-.2)/(T*.8)*6)),cam:[.95,.82,-1.0,.78,.76,-2.4,36],sfx:[['scribble',.3,.6],['scribble',1.4,.6]]}],
['S17',21,{...post(6),cam:[.9,.78,-1.25,.8,.78,-2.4,36],sfx:[['tick',.1,.5]]}],
['S18',0,{...KN,on:tentAt(-1.7,6),cam:[.75,1.18,.75,.72,1.02,-2.2,40],ents:[na(15,1.36,-2.0,{mood:'tender',mouth:'smile',turn:-.2,look:[-.6,-.4]}),C('me',.02,-1.9,{mood:'open',mouth:'o',turn:.4,look:[.8,-.5],handR:[66,-20],frontR:1,holdR:c=>{c.translate(16,-6);P.butchi(c);}})]}],
['S18',3,{...post((t,T)=>6+9*cl(t/(T*.72)),{cam:[.95,1.05,-1.1,.8,1.02,-2.4,40],cam2:[.95,1.25,-1.1,.8,1.22,-2.4,40],ease:'lin'}),sfx:[0,1,2,3,4,5,6,7,8].map(i=>['scratch',.05+i*.19,.45])}],
['S19',0,{...KN,on:tentAt(-1.7,15),cam:[.4,1.3,.35,.02,1.15,-1.9,31],blur:4,ents:[C('me',.02,-1.9,{mood:'sad',mouth:'flat',turn:.3,look:[.7,-.3],handR:[40,20],frontR:1,holdR:c=>{c.translate(16,-6);P.butchi(c);}})]}],
['S19b',0,{...KN,on:tentAt(-1.7,15),cam:[1.25,1.3,.35,1.36,1.16,-2.0,34],blur:4,ents:[na(15,1.36,-2.0,{mood:'worry',mouth:'smallsmile',turn:-.25,look:[-.5,.8],frontR:1},{a:t=>({p:{handL:[-34,8],handR:[-18+Math.sin(t*9)*6,2],tilt:.05}})})],sfx:[['cloth',.3,.5]]}],
['S19b','+0',{...KN,on:tentAt(-1.7,15),cam:[.75,1.2,1.0,.72,1.08,-2.0,40],cam2:[.75,1.2,.7,.72,1.08,-2.0,40],ease:'lin',ents:[na(15,1.2,-2.0,{mood:'tender',turn:-.25,look:[-.7,0]}),C('me',.42,-1.85,{mood:'sad',mouth:'flat',turn:.4,look:[.8,-.1],frontR:1,modeR:'open'},{a:t=>({p:{handR:[lerp(66,70,eo((t-.45)/.5)),lerp(-86,20,eo((t-.45)/.5))]}})})],sfx:[['heart',.7,.5]]}],
];
// ---- raising a grown-up
const CEIL=1.68;
const bam=(p,y,o={})=>({...KN,on:tentAt(-2.4),ents:[C('you',-1.15,.9,{mood:'neutral',mouth:'smile',float:.8,look:[0,.9],...phone2,...p},{a:t=>({y:rise(t,-.02,y-.42,y,.35)})})],...o});
const lop=[['k1',-2.6,1.1],['k2',-1.55,1.4],['k3',1.55,1.4],['k4',2.6,1.1],['k3',-2.2,3.2],['k2',2.1,3.2]].map(([c,x,z],i)=>C(c,x,z,{mood:'happy',mouth:'smile',...cross,look:[x<0?.6:-.6,-.6]},{k:.76,mute:1}));
const HL={set:'hall'};
const hall3=(a={},b={},c={})=>[C('co',1.45,.05,{mood:'suspicious',turn:-.3,look:[-.7,0],...a}),C('nal',.45,.05,{mood:'tender',mouth:'smile',turn:.3,look:[.6,0],...cross,...b},{k:.97}),C('you',-.3,.35,{mood:'sweat',look:[.7,-.8],...c})];
const cuNL=(p,o={})=>cu('hall','nal',.45,.05,0,{turn:.25,look:[.7,0],...p},{hh:1.2,d:1.75,dx:.3,...o,a:()=>({k:.97})});
const cuCo=(p,o={})=>cu('hall','co',1.45,.05,0,{turn:-.25,look:[-.7,0],...p},{d:1.75,dx:-.3,...o});
const hoc=(b,n,o={})=>({set:'bedroom',cam:[.95,1.4,.8,1.38,1.16,-.95,38],ents:[C('you',1.75,-1.05,{noLegs:1,mood:'worry',look:[-.3,.5],...b},{y:.22}),C('nal',.88,-1.0,{mood:'suspicious',turn:.35,look:[.8,.4],...hips,...n},{k:.97})],...o});
export const KK=[
['K1',0,{...cu('khach','you',-1.15,.9,0,{mood:'sweat',look:[-.6,-.2],...hold2('exam',{fix:0},0,22,0,.32)},{d:1.9,dy:-.05,night:1,s:{on:tentAt(-2.4)}})}],
['K1',9,{flat:big('exam',4.4,{fix:0}),sfx:[['paper',0,.7],['stamp',.5,.9]]}],
['K1',16,{flat:(g,t)=>{paperBg(g,'#fffef6','#f3ecd6');g.fillStyle='#a9c6e8';for(let y=150;y<1000;y+=110)g.fillRect(0,y,1920,5);txt(g,'Chữ ký của người lớn:',960,410,120,OUT,HAND);g.setLineDash([26,20]);g.beginPath();g.moveTo(480,700);g.lineTo(1440,700);g.lineWidth=11;g.strokeStyle=OUT;g.stroke();if(Math.sin(t*9)>0)txt(g,'?',960,670,190,'#e8503a');},sfx:[['tick',.1,.7],['tick',.6,.7],['tick',1.1,.7]]}],
['K2',0,{...cu('khach','you',-1.15,.9,0,{mood:'worry',look:[.1,.95],...hold2('exam',{fix:0},0,22,0,.32)},{d:1.8,dy:-.05,night:1,s:{on:tentAt(-2.4)}})}],
['K2',5,{...KN,on:tentAt(-2.4),cam:[-.2,1.15,2.3,.95,1.0,-.2,38],ents:[na(15,.95,-.2,{mood:'happy',mouth:'smile',look:[-.7,.2],...menuR})],sfx:[['ding',.05,.4]]}],
['K2',8,{...cu('khach','you',-1.15,.9,0,{mood:'evil',turn:.3,look:[.9,0]},{d:1.45,night:1,s:{on:tentAt(-2.4)},f:30}),fx:[dark(.6)],sfx:[['evil',0,.7]]}],
['K2',17,{...cu('khach','you',-1.15,.9,0,{},{d:1.9,night:1,s:{on:tentAt(-2.4)},f:32,a:t=>({p:t<1.35?{mood:'worry',mouth:'flat',look:[.3,-1]}:{mood:'smug',mouth:'smile',look:[-.5,0],handR:[52+Math.sin(t*13)*16,-26],modeR:'open'}})}),sfx:[['hmm',.1,.7],['whoosh',1.4,.5]]}],
['K3',0,{...KN,on:tentAt(-2.4),cam:[.3,1.15,2.2,.9,1.05,-.2,36],blur:3,ents:[na(15,.9,-.2,{mood:'tender',mouth:'smile',turn:-.35,look:[-.8,0],...menuR})]}],
['K4',0,{...bam({},0,{cam:[-.6,1.0,2.7,-1.15,1.0,.9,31],blur:4}),ents:[C('you',-1.15,.9,{mood:'evil',look:[.6,0],...phone2})]}],
['K4',2,{...KN,on:tentAt(-2.4),cam:[-.05,1.0,2.7,.9,1.0,-.2,40],ents:[lon(15,17,.05,.9,-.2,{mood:'open',mouth:'o',look:[0,.4]})],sfx:[['slideup',.02,.9]]}],
['K4',4,{...bam({},.85,{cam:[-.55,1.35,3.0,-1.15,1.6,.9,38]}),fx:[boom('+2 m',1430,320,150,.05)],sfx:[['slideup',0,.9]]}],
['K4',6,{...KN,on:tentAt(-2.4),cam:[.0,.8,2.8,.9,1.08,-.2,42],ents:[lon(17,19,.05,.9,-.2,{mood:'worry',mouth:'o',look:[0,.4]})],sfx:[['slideup',.02,.9]]}],
['K4',8,{...bam({mood:'open',mouth:'o',tuftUp:1},CEIL,{cam:[-.3,1.3,3.2,-1.15,2.15,.9,42],shake:.08}),fx:[boom('CỘP!',1430,330,170,.3)],sfx:[['slideup',0,.9],['thud',.3,1]]}],
['K5',0,{...KN,on:tentAt(-2.4),cam:[.2,.3,3.0,.9,.98,-.2,44],dutch:.05,ents:[lon(19,20,.1,.9,-.2,{mood:'neutral',look:[0,.2],...hips})],fx:[rays('rgba(255,179,209,.35)',30,480),tuoi(20,470,300,.3)],sfx:[['slideup',.05,1],['sting',.4,.7]]}],
['K6',0,{...KN,on:tentAt(-2.4),cam:[1.4,1.2,4.5,-.3,1.55,.3,46],ents:[C('you',-1.15,.9,{mood:'sweat',float:1,tuftUp:-.6,...armsUp},{y:CEIL}),na(20,.9,-.2,{mood:'neutral',turn:-.3,look:[-.7,-1]})],sfx:[['silence',.8,1]]}],
['K6',7,{...KN,on:tentAt(-2.4),cam:[-.85,2.35,2.4,-1.15,2.55,.9,34],blur:3,ents:[C('you',-1.15,.9,{mood:'deadpan',float:.8,look:[0,.5]},{a:bob(CEIL,.015,2)})]}],
['K7',0,{...KN,on:tentAt(-2.4),cam:[-.2,1.3,3.7,-1.05,1.15,.9,42],ents:[C('you',-1.15,.9,{mood:'sad',float:.6,look:[.5,.7]},{a:(t,T)=>({y:lerp(CEIL,0,cl(t/(T*.95))*cl(t/(T*.95)))})})],sfx:[['softfall',.4,.8]]}],
['K7',8,{...KN,on:(u,t)=>{u.tent.position.x=-2.4;u.lamp.intensity=t<.4?13:.6;u.bm.emissiveIntensity=t<.4?3:.1;u.tent.userData.pl.intensity=t<.4?3.2:0;},cam:[1.5,1.4,4.6,.1,.9,-.2,42],ents:[C('you',-1.15,.9,{mood:'open',look:[.8,0]})],sfx:[['tap',.38,.9]]}],
['K7',14,{...KN,on:u=>{u.tent.position.x=-2.4;u.lamp.intensity=1.2;u.bm.emissiveIntensity=.1;u.tent.userData.pl.intensity=0;},cam:[-.8,1.05,2.9,-1.15,.95,.9,32],cam2:[-.85,1.05,2.5,-1.15,.95,.9,32],ease:'lin',ents:[C('you',-1.15,.9,{mood:'sad',mouth:'flat',look:[.7,.3]})],sfx:[['crickets',0,.6]]}],
['K8',0,{set:'yard',cam:[1.3,1.3,3.9,.2,1.0,-.4,40],ents:[C('nal',0,-.4,{mood:'happy',mouth:'smile'},{k:.97,a:t=>({x:-.7+t*.5,y:step(t,6),p:walk(t,6)})}),C('you',-1,-.2,{mood:'worry',look:[.8,-.5]},{a:t=>({x:-1.7+t*.5,y:step(t+.2,7),p:walk(t+.2,7)})})],fx:[],sfx:[['birds',0,.6],['bell',1.1,.4]]}],
['K8',9,{set:'classroom',on:thuHai,cam:[.9,1.35,1.4,-.2,1.05,-2.0,44],ents:[C('nal',-.2,-2.0,{mood:'shock',mouth:'o',handL:[-26,-10],modeL:'open'},{k:.97})],fx:[bubble('Chúng em chào cô ạ!',1340,200,.55,700,1)],sfx:[['door',0,.7],['crowd',.5,.35]]}],
['K8','+0',{set:'classroom',on:thuHai,cam:[-.2,1.35,-1.6,-.05,1.05,2.6,46],fg:true,ents:[C('nal',0,2.0,{mood:'sweat',mouth:'teeth',handL:[-8,-40],modeL:'open',look:[-.5,.4]},{k:.97}),...lop],sfx:[['silence',0,1]]}],
['K8b',0,{...HL,cam:[-1.6,1.15,3.7,-1.9,1.02,0,42],cam2:[-.6,1.15,3.6,-.9,1.02,0,42],ease:'lin',ents:[C('nal',-2.6,.0,{mood:'happy',mouth:'smile',turn:.3,look:[.7,0],handR:[44,-20],frontR:1,holdR:cam3()},{k:.97,a:t=>({x:-2.6+t*.75,y:step(t,6),p:walk(t,6)})}),C('you',-3.8,.35,{mood:'shock',mouth:'yell',look:[.9,-.4],handR:[70,-30],modeR:'open',handL:[-20,-30],modeL:'open',lean:.1},{a:t=>({x:-3.9+t*.85,y:step(t,11),p:walk(t,11)})})],sfx:[['bell',0,.5],['step',.3,.4],['step',.7,.4],['step',1.1,.4],['step',1.5,.4],['step',1.9,.4]]}],
['K9',0,{...HL,cam:[.55,1.1,3.0,.5,1.08,0,42],ents:[C('manh',-1.35,-.7,{mood:'neutral',look:[.7,-.2],...hold2('book',{},-8,16,18,.6)}),...hall3({},{handL:[-6,36],handR:[24,18],frontL:1,frontR:1,holdR:cam3()})]}],
['K10',0,cuNL({mood:'happy',mouth:'smile'})],
['K10','+0',{...cuCo({mood:'suspicious',mouth:'o'},{d:1.55}),sfx:[['silence',0,1]]}],
['K11',0,cuCo({mood:'suspicious',lid:.5,tilt:.08})],
['K12',0,cuNL({mood:'happy',mouth:'smile',handR:[70,-24],modeR:'open'},{d:1.8})],
['K13',0,{...cuCo({mood:'open',look:[-.6,1]},{d:1.7}),sfx:[['hmm',0,.6]]}],
['K13',3,{...HL,cam:[.95,.4,1.55,.45,.16,.05,32],blur:4,fg:false,ents:[X('feet',.45,0,.05,1.05,{y:0,pants:skinLegs})],sfx:[['tick',.3,.6],['tick',.8,.6]]}],
['K14',0,{...HL,cam:[.35,1.12,2.6,.75,1.08,.05,40],blur:2,ents:[C('co',1.45,.05,{mood:'open',turn:-.3,look:[-.6,.6]}),C('nal',.45,.05,{mood:'happy',mouth:'smile',turn:.3,look:[.7,0],frontR:1,holdR:cam3(.36)},{k:.97,a:t=>({p:{handR:[lerp(30,78,eo(t/.5)),lerp(20,-14,eo(t/.5))]}})}),C('you',-.35,.35,{mood:'shock',look:[.8,-.4]},{a:t=>({p:t>.95?{mood:'tired',mouth:'flat',look:[0,.9],tuftUp:-1,squash:.12*eo((t-.95)/.4)}:{}})})],sfx:[['paper',.1,.8],['badsing',1.0,.35]]}],
['K14',7,{...HL,cam:[.2,1.1,2.4,.1,1.05,.1,38],blur:2,ents:[C('nal',.45,.05,{mood:'smug',turn:.2,look:[.7,0],handL:[-88,-58],frontL:1},{k:.97}),C('you',-.3,.35,{mood:'deadpan',look:[.4,-.6]})]}],
['K15',0,{...cu('hall','you',-.3,.35,0,{mood:'shock'},{d:1.6}),fx:[boom('NÓ',1440,360,220,.05)],sfx:[['stamp',.02,1]]}],
['K15',2,{...cu('hall','you',-.3,.35,0,{mood:'deadpan'},{d:1.2,dx:0,f:30}),sfx:[['silence',.5,1]]}],
['K16',0,{set:'court',cam:[-1.0,1.05,3.3,-1.6,.95,.4,36],ents:[C('bao',-2.0,.4,{mood:'grin',turn:.4,look:[.9,0],handR:[42,-20],modeR:'open'}),C('you',-1.15,.45,{mood:'neutral',turn:-.35,look:[-.8,0]})],sfx:[['bird',0,.4]]}],
['K16',9,cu('court','bao',-2.0,.4,0,{mood:'neutral',mouth:'smile',turn:.3,look:[.5,.4]},{d:1.7,dx:.3})],
['K17',0,cu('court','you',-1.15,.45,0,{mood:'open',turn:-.3,look:[-.8,0]},{d:1.7,dx:-.3})],
['K18',0,cu('court','bao',-2.0,.4,0,{mood:'grin',turn:.3,look:[.8,-.2]},{d:1.6,dx:.3})],
['K18','+0',{...cu('court','bao',-2.0,.4,0,{mood:'neutral',mouth:'flat',turn:.1,look:[-.3,.7]},{d:1.6,dx:.3}),sfx:[['silence',0,.6]]}],
['K19',0,cu('court','you',-1.15,.45,0,{mood:'happy',mouth:'smile',tilt:.06},{d:1.7})],
['K19',4,{...hoc({mood:'sweat'},{...cross}),sfx:[['sting',.1,.5]]}],
['K20',0,{...hoc({mood:'worry',handL:[-20,-10],handR:[20,-10],modeL:'open',modeR:'open'},{handR:[54,-30],modeR:'point'}),cam:[.75,1.35,1.1,1.4,1.1,-1,36]}],
['K20',3,{...hoc({mood:'sweat',...hold2('book',{},-4,16,18,.6)},{}),cam:[1.25,1.35,.7,1.1,1.2,-1,34],blur:3}],
['K20',6,{...hoc({mood:'shock',lean:0},{mood:'angry',handR:[54,-40],modeR:'point'},{shake:.03,sfx:[['stamp',.02,.7]]}),cam:[1.0,1.3,1.0,1.5,1.05,-1,36]}],
['K21',0,{...cu('khach','you',0,.9,0,{mood:'sad',look:[.3,.4]},{d:1.8,s:{on:noTent}})}],
['K21',6,{...K,on:noTent,cam:[.1,.62,3.6,0,1.05,0,40],ents:[C('nal',.62,.1,{mood:'suspicious',turn:-.3,look:[-.5,.8],...hips},{k:.97}),C('me',-.62,.1,{mood:'suspicious',turn:.3,look:[.5,.8],...hips}),C('you',0,.75,{mood:'deadpan'})],sfx:[['stamp',.1,.8],['silence',1.3,1]]}],
['K22',0,{...cu('khach','you',0,.9,0,{mood:'yell',handL:[-50,-30],modeL:'open',handR:[50,-30],modeR:'open'},{d:2.0,f:34,s:{on:noTent}}),fx:[(g,t)=>{const s=back((t-.5)/.25);if(t<.5)return;const hit=t>1.7&&t<1.85?.9:1;g.translate(960,900);g.scale(s*hit,s*hit);g.beginPath();g.roundRect(-330,-75,660,150,75);g.fillStyle=t>1.8?'#8b8b99':'#e8412f';g.fill();g.lineWidth=14;g.strokeStyle=OUT;g.stroke();txt(g,t>1.8?'ĐÃ ĐĂNG KÝ ✓':'ĐĂNG KÝ',0,28,80,'#fff');}],sfx:[['pop',.5,.8],['ding',1.8,.9]]}],
['K22',10,cu('khach','you',0,.9,0,{mood:'suspicious',handR:[64,-26],modeR:'point'},{d:1.6,dx:0,f:31,s:{on:noTent}})],
['K22',14,{...K,on:noTent,cam:[.3,1.05,3.3,.1,1.0,.5,36],ents:[C('ba',.55,.4,{mood:'happy',mouth:'smile',handR:[40,-40],modeR:'open'}),C('you',-.35,.6,{mood:'sweat',look:[.7,-.4],turn:.3})],fx:[bubble('Anh ơi, chơi đi…',1370,180,.15,600,-1),(g,t)=>{g.translate(1330,1000);g.beginPath();g.roundRect(-290,-55,580,96,24);g.fillStyle='#fffbd6';g.fill();g.lineWidth=9;g.strokeStyle=OUT;g.stroke();txt(g,'Bé Na, 90 tuổi',0,14,64,OUT,HAND);}],sfx:[['pop',.15,.7],['giggle',.6,.5]]}],
];
