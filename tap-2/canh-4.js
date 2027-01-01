// The soup, shrinking back, everyone in the house, the marks that stay.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,fade,dark,bubble,cross,hips,armsUp,cu,walk,step,bob,hold2,notes,txt,HAND,phoneFrame,dadCall} from '/dung-canh.js';
import {K,KN,phone2,tent,noTent,tentAt,tin,na,lon,cuNa,tuoi,ghe,menuR,bowl2,six,game,baoHome,inset} from '/tap/do-dung.js';
const legs=(x,z=1.0,l=1,e={})=>X('chanduoi',x,.05,z,1.0,{},{a:t=>({o:{t,l}}),...e});
const nalIn=(p={},o={})=>C('nal',.28,.08,{noLegs:1,mood:'tender',mouth:'smile',tilt:-.12,look:[-.6,.1],...p},{y:-.36,...o});
const youIn=(p={},o={})=>C('you',-.42,.3,{noLegs:1,mood:'happy',turn:.25,look:[.7,-.1],...p},{y:-.2,...o});
const IN=[.25,.95,3.9,0,.62,.3,36];
const bay=tent((G,t)=>{G.position.y=.62+Math.sin(t*2.4)*.02;G.rotation.z=Math.sin(t*3)*.05;});
const youBay=(o={})=>C('you',-.2,.35,{mood:'shock',float:1,tuftUp:1,handL:[-60,-20],handR:[60,-20],modeL:'open',modeR:'open'},{y:.5,a:t=>({y:.5+Math.sin(t*2.4)*.02}),...o});
const spill=[['Ông','#8fb7e0',-1.0],['Bà','#d98aa5',-.55],['Anh','#ffd45c',.05]].map(([ten,col,x])=>X('bat',x,.04,.95,.85,{ten,col}));
// seated on the floor beside the flying house; one puppet whose legs shorten as her age drops
const cuoi=(a,b,t0,d,o={})=>{const f=t=>lerp(a,b,eo((t-t0)/d));return[lon(a,b,t0,.95,1.05,{noLegs:1,mood:'yell',mouth:'yell',turn:-.3,tilt:-.1,handL:[-10,30],handR:[10,30]},{a:t=>{const n=f(t);return{y:lerp(.02,-.36,cl((n-6)/14)),p:{tilt:-.1+Math.sin(t*13)*.04}};}},d),X('chanduoi',.95,.05,1.65,.9,{},{a:t=>({o:{t,l:.8*cl((f(t)-6)/14)}})})];};
export const D=[
['D1',0,{...KN,cam:[1.2,1.15,4.2,.3,.8,.4,40],ents:[youIn({look:[.9,-.3]}),na(22,1.2,1.05,{mood:'tender',mouth:'smile',turn:-.35,look:[-.8,.2],lean:-.2},{a:t=>({x:lerp(1.7,.95,eo(t/.8)),p:{squash:.14*eo(t/.8),lean:-.25*eo(t/.8)}})})],sfx:[['cloth',.3,.9]]}],
['D1',3,{...KN,cam:IN,ents:[nalIn({mouth:'wobble'}),legs(.28),youIn()],sfx:[['creak',.2,.5]]}],
['D1',7,{...KN,cam:[.75,.55,3.2,.28,.12,1.2,34],blur:3,ents:[legs(.28,1.0,1)],sfx:[['pop',.1,.5]]}],
['D2',0,{...KN,cam:[-.15,.9,2.1,.2,.82,.05,38],ents:[nalIn({mood:'tender',mouth:'smile',tilt:0,look:[-.7,0],...menuR,handR:[30,2]})],sfx:[['ding',.05,.5]]}],
['D3',0,{...KN,cam:[.35,.85,2.2,-.4,.78,.3,36],ents:[youIn({mood:'happy',mouth:'smile'})]}],
['D3',4,{...KN,cam:[.15,.85,1.8,-.4,.8,.3,33],blur:3,ents:[youIn({mood:'tender',eye:'open',lid:.05,mouth:'smile',look:[.8,-.2]})]}],
['D4',0,{...KN,cam:[.15,.85,2.0,-.4,.74,.3,36],ents:[youIn({mood:'closed',mouth:'o',turn:0,...bowl2()},{a:t=>({p:{handL:[-20,lerp(34,6,eo(t/.6))],handR:[20,lerp(34,6,eo(t/.6))]}})})],sfx:[['munch',.5,.8],['gulp',1.1,.9]]}],
['D4','+0',{...KN,cam:[.75,.55,3.2,.28,.12,1.2,34],blur:3,ents:[X('chanduoi',.28,.05,1.0,1.0,{},{a:t=>({o:{t,l:lerp(1,.8,back((t-.08)/.35))}})})],sfx:[['shine',.05,.8]]}],
['D5',0,{...KN,cam:[-.05,.82,1.75,-.4,.8,.3,32],blur:3,ents:[youIn({mood:'yell',turn:0,handR:[30,-30],modeR:'thumb'})],fx:[boom('NGON!',1420,250,150,.05,'#ffe14d')],sfx:[['pop',.05,.8]]}],
['D6',0,{...KN,cam:[.2,.9,4.5,.05,.95,.3,40],shake:.04,on:tent((G,t)=>{const y=rise(t,.05,0,.62,.6);G.position.y=Math.max(0,y);G.rotation.z=Math.sin(t*4)*.06;}),ents:[C('you',-.2,.35,{mood:'shock',float:1,tuftUp:1,handL:[-60,-20],handR:[60,-20],modeL:'open',modeR:'open'},{a:t=>({y:Math.max(0,rise(t,.05,0,.62,.6))-.12})}),na(22,.95,1.05,{noLegs:1,mood:'shock',turn:-.3,look:[-.7,-1]},{y:-.36}),X('chanduoi',.95,.05,1.65,.9,{},{a:t=>({o:{t,l:.8}})}),...spill],fx:[boom('+1 m',1500,250,150,.25)],sfx:[['slideup',.03,1],['cloth',.1,.8]]}],
['D6',3,{...KN,cam:[-.9,.55,4.2,.05,1.1,.3,42],on:bay,ents:[youBay(),...spill,na(22,.95,1.05,{noLegs:1,mood:'open',mouth:'o',turn:-.3,look:[-.7,-1]},{y:-.36}),X('chanduoi',.95,.05,1.65,.9,{},{a:t=>({o:{t,l:.8}})})],sfx:[['creak',.2,.5]]}],
['D7',0,{...KN,on:bay,cam:[.6,1.1,3.25,.95,.82,1.05,34],blur:3,ents:cuoi(22,22,9,1),sfx:[['giggle',0,.9]]}],
['D7',2,{...KN,on:bay,cam:[.2,.95,4.1,.4,.85,.5,40],ents:[youBay(),...spill,...cuoi(22,20,1.2,.6)],sfx:[['giggle',.1,.8],['slidedown',1.2,.7]]}],
['D8',0,{...KN,on:bay,cam:[.5,.95,3.6,.85,.75,.6,38],ents:[youBay(),...cuoi(20,20,9,1)],fx:[tuoi(20,1530,250,.05)],sfx:[['pop',.05,.8]]}],
['D8',2,{...KN,on:bay,cam:[.5,.95,3.6,.85,.75,.6,38],ents:[youBay(),...cuoi(20,15,.05,.45)],fx:[tuoi(15,1530,250,.1)],sfx:[['slidedown',.03,.8],['pop',.1,.8]]}],
['D8',4,{...KN,on:bay,cam:[.5,.95,3.6,.85,.75,.6,38],ents:[youBay(),...cuoi(15,10,.05,.45)],fx:[tuoi(10,1530,250,.1)],sfx:[['slidedown',.03,.8],['pop',.1,.8]]}],
['D8',5,{...KN,on:tent((G,t)=>{G.position.y=.3+Math.sin(t*2.4)*.02;G.rotation.z=Math.sin(t*3)*.03;}),cam:[.55,.5,3.3,.25,.2,1.1,34],cam2:[.45,.48,3.0,.25,.22,1.0,34],ease:'lin',blur:2,ents:[X('chanduoi',.28,.05,1.0,.9,{},{a:(t,T)=>({o:{t,l:lerp(.75,.02,eo((t-.3)/(T*.7)))}})})],sfx:[['slide',.3,.9],['shine',1.5,.6]]}],
['D9',0,{...KN,on:bay,cam:[.35,.75,2.9,.28,.72,.3,38],blur:2,ents:[youBay({p:0}),C('na',.45,.45,{noLegs:1,mood:'yell',turn:-.25,look:[-.6,-.9],handL:[-30,-40],handR:[30,-40],modeL:'open',modeR:'open'},{y:.02,a:t=>({p:{tilt:Math.sin(t*12)*.04,pigUp:Math.abs(Math.sin(t*9))*.3}})})].map((e,i)=>i?e:{...e,p:{mood:'happy',mouth:'grin',sweat:1,float:1,turn:.25,look:[.6,.9],handL:[-50,-20],handR:[50,-20],modeL:'open',modeR:'open'}})}],
['D9b',0,{...KN,on:bay,cam:[.0,1.15,2.5,-.2,1.12,.35,36],blur:3,ents:[C('you',-.2,.35,{mood:'happy',mouth:'grin',float:1,turn:.15,look:[.5,.7],handL:[-50,-20],handR:[50,-20],modeL:'open',modeR:'open'},{a:t=>({y:.5+Math.sin(t*2.4)*.02})})]}],
['D9b',4,{...KN,shake:.05,cam:IN,cam2:[.2,.9,3.4,0,.6,.3,36],ease:'lin',on:tent((G,t)=>{G.position.y=.6*Math.max(0,1-Math.pow(t/.3,2));G.scale.y=1-.1*Math.exp(-Math.max(0,t-.3)*7)*(t>.3?1:0);}),ents:[C('na',.05,.25,{noLegs:1,mood:'happy',mouth:'smile',tilt:-.16,turn:-.3,handL:[-50,10],frontL:1},{y:.0}),youIn({mood:'happy',mouth:'grin',tilt:.1,...bowl2({canh:0})},{a:t=>({y:-.2+.65*Math.max(0,1-Math.pow(t/.3,2))})}),...six().filter((_,i)=>i>2&&i<5)],sfx:[['softfall',0,.6],['cloth',.28,.9],['heart',.5,.6]]}],
];
const cuY=(p,o={})=>cu('khach','you',-.9,1.0,0,{...p},{night:1,d:1.7,...o});
const callY={handR:[78,4],frontR:1,holdR:h('phone')};
const full=(o={})=>[C('ong',-.74,-.16,{noLegs:1,mood:'tender',...o.ong},{y:o.bao?-.12:-.32,k:.92}),C('ba',-.33,-.2,{noLegs:1,mood:'tender',...o.ba},{y:-.2,k:.92}),C('me',.74,-.1,{noLegs:1,mood:'tender',look:[-.7,.5],...o.me},{y:-.36,k:.92}),C('you',.36,.02,{noLegs:1,mood:'neutral',mouth:'smallsmile',look:[-.4,.9],...o.you},{y:-.2,k:.92}),C('na',.02,.16,{noLegs:1,mood:'tender',look:[0,.9],...o.na},{y:-.02}),...(o.bao?[C('bao',-.56,.32,{noLegs:1,mood:'grin',...o.bao},{y:-.24,k:.88})]:[])];
const batBo=(k=1.05,e={})=>X('bat',0,.04,.72,k,{ten:'Bố',col:'#8fc79c'},e);
const BAY=1.05,dadIn=(p,c='na',ins={mood:'happy',mouth:'smile',look:[-.4,.2]},y0=0,y1=y0,o={})=>({...dadCall(y0,y1,p,o),fx:[phoneFrame('Bố ♥'),inset(c,ins,{bg:'#ffe2b0',y:c==='na'?520:596})]});
const dorm=(p,o={})=>({set:'dorm',night:1,cam:[1.0,1.45,2.3,.15,1.05,-.6,40],ents:[C('bo',.2,-.5,p)],...o});
const dongho=(x,y)=>c=>{c.save();c.translate(x,y);c.beginPath();c.roundRect(-9,-30,18,60,6);c.fillStyle='#6b3f2a';c.fill();c.lineWidth=4;c.strokeStyle=OUT;c.stroke();c.beginPath();c.arc(0,0,17,0,7);c.fillStyle='#fffdf4';c.fill();c.lineWidth=5;c.stroke();c.beginPath();c.moveTo(0,-10);c.lineTo(0,0);c.lineTo(7,4);c.lineWidth=3;c.stroke();c.restore();};
export const EE=[
['E1',0,{flat:(g,t,T,x)=>{game({hp:.12,stop:1})(g,0,T,x);g.fillStyle='rgba(20,10,40,.62)';g.fillRect(0,0,1920,1080);g.save();boom('THUA RỒI',960,520,230,.1,'#c9c4dd',0)(g,t);g.restore();},sfx:[['badsing',.1,.5]]}],
['E2',0,cuY({mood:'tender',eye:'open',lid:.05,mouth:'flat',look:[.5,.1],...callY},{d:1.8})],
['E3',0,{flat:baoHome({mood:'neutral',mouth:'smallsmile',look:[0,.1]},{k0:1,k1:1.06})}],
['E4',0,{flat:baoHome({mood:'neutral',mouth:'smallsmile',look:[.1,.6]},{k0:1.0,k1:.94,s:1.35}),sfx:[['silence',.2,1]]}],
['E4',4,cuY({mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[.4,.3],...callY},{d:1.7,push:.3})],
['E5',0,cuY({mood:'yell',look:[0,0],...callY,handL:[-46,-40],modeL:'open'},{d:1.75})],
['E6',0,{...KN,on:tentAt(-2.4),cam:[.1,1.1,1.3,1.2,.95,-2.0,40],ents:[C('bao',1.3,-2.05,{mood:'happy',mouth:'smile',turn:-.3,look:[-.6,0],handL:[-22,40],handR:[22,40],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(28,14);P.nem(c);}},{a:t=>({p:{squash:Math.abs(Math.sin(t*9))*.03*Math.exp(-t)}})})],sfx:[['door',0,.9]]}],
['E6',7,{...KN,on:tentAt(-2.4),cam:[.55,1.05,.3,1.25,.92,-2.05,34],blur:3,ents:[C('bao',1.3,-2.05,{mood:'happy',mouth:'grin',sweat:1,turn:-.3,look:[-.3,-.5],handL:[-30,24],handR:[30,24],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(34,10);c.scale(1.15,1.15);P.nem(c);}})]}],
['E7',0,{...KN,on:tentAt(1.6),cam:[-1.0,1.15,1.7,-2.2,.85,-1.3,40],ents:[X('examky',-1.72,.86,-1.45,.45,{},{rot:.1}),C('me',-2.7,-1.42,{mood:'open',mouth:'smile',look:[.9,.1],turn:.3},{y:.0,a:t=>({y:lerp(0,.0,t)})}),X('blanket',-2.35,.55,-1.1,.72,{},{a:t=>({y:lerp(.72,.55,eo(t/.4)),x:lerp(-2.6,-2.3,eo(t/.4))})})],sfx:[['cloth',.15,1]]}],
['E8',0,{...KN,on:tentAt(1.5),cam:[.35,1.1,2.9,-.35,.85,.75,36],blur:3,ents:[C('me',-.35,.6,{mood:'happy',mouth:'smile',look:[0,.9],frontL:1,frontR:1},{a:t=>({p:{handL:[-24+Math.sin(t*8)*5,34],handR:[24-Math.sin(t*8)*5,34]}})}),C('na',-.35,1.1,{noLegs:1,mood:'happy',mouth:'smile',look:[0,-.5],...hold2('bear',{},24,12,2,.55)},{y:-.04})],sfx:[['brush',.2,.6]]}],
['E9',0,{set:'yard',night:1,cam:[1.2,1.15,-.6,1.95,1.0,-4.3,40],ents:[C('ba',1.6,-4.2,{mood:'grin',handL:[-36,56],handR:[36,56],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(38,28);P.noi(c);}},{a:(t,T)=>({x:lerp(2.1,1.45,eo(t/T)),z:lerp(-4.75,-3.7,eo(t/.9)),y:Math.max(0,Math.sin(cl(t/.9)*Math.PI)*.62)})}),C('ong',2.6,-4.7,{mood:'happy',look:[-.6,0],handR:[40,-20],frontR:1,holdR:c=>{c.beginPath();c.ellipse(0,0,58,16,-.2,0,7);c.fillStyle='#c9d2dc';c.fill();c.lineWidth=9;c.strokeStyle=OUT;c.stroke();c.beginPath();c.arc(0,-18,9,0,7);c.fillStyle=OUT;c.fill();}},{a:t=>({z:lerp(-4.9,-3.9,eo((t-1.1)/.9)),y:Math.max(0,Math.sin(cl((t-1.1)/.9)*Math.PI)*.6)})})],sfx:[['crickets',0,.4],['step',.85,.6],['step',1.95,.6],['clink',2.0,.6]]}],
['E10',0,{...KN,cam:[-.9,1.05,3.9,0,.6,.2,38],ents:full({bao:{mood:'grin'},ba:{mood:'happy'},ong:{mood:'happy'},na:{mood:'happy',mouth:'smile'},you:{mood:'happy',mouth:'smile'}}).map((e,i)=>({...e,a:t=>({p:{squash:Math.sin(t*7+i)*.025,tilt:Math.sin(t*4+i*2)*.04}})})),sfx:[['cloth',0,.8],['giggle',.4,.5]]}],
['E10',6,{...KN,cam:[.35,.7,2.0,0,.16,.72,30],blur:3,ents:[batBo()],sfx:[['tick',.2,.5]]}],
['E10',12,{...KN,cam:[-.25,.75,2.3,-.15,.42,.3,42],ents:[...full({bao:{mood:'open',look:[.6,.9],handR:[60,46],frontR:1},na:{mood:'open',look:[-.3,.9]}}),batBo()]}],
['E11',0,{...KN,cam:[.12,.72,1.55,.02,.62,.16,36],blur:3,ents:[C('na',.02,.16,{noLegs:1,mood:'tender',mouth:'smallsmile',look:[-.6,.1],handL:[-30,46],handR:[20,46],frontL:1,frontR:1},{y:-.02})]}],
['E12',0,{...KN,cam:[.0,.72,2.25,0,.48,.1,46],cam2:[.0,.62,1.7,0,.32,.4,40],ease:'lin',ents:[...full({bao:{mood:'tender',mouth:'smallsmile',look:[.5,.9]}}),batBo()],sfx:[['note',.2,.6]]}],
['E13',0,{...KN,cam:[.45,.62,1.9,.16,.2,.7,36],blur:3,ents:[batBo(.9),X('phone',.42,.16,.75,.95,{call:1},{rot:.2,a:t=>({x:.42+Math.sin(t*70)*.006})})],sfx:[['ring',0,.9]]}],
['E13',6,dadIn({mood:'sad',eye:'open',lid:0,mouth:'flat',brow:[-10,-.35],float:.4,look:[.3,0]},'you',{mood:'open',look:[-.4,.2]},BAY)],
['E14',0,dadIn({mood:'sad',eye:'open',lid:0,mouth:'flat',float:.4,brow:[-12,-.4],look:[.4,-.2]},'na',{mood:'open',look:[-.4,.2]},BAY)],
['E14','+0.05',{...dorm({mood:'shock',float:1,handL:[-60,-50],modeL:'open',frontR:1,handR:[34,0],holdR:h('phone',{call:1})},{shake:0}),cam:[1.2,1.5,3.5,.25,1.35,-.7,48],cam2:[1.2,1.4,3.4,.3,1.1,-.8,48],ents:[C('bo',.4,-.85,{mood:'shock',frontR:1,handR:[34,-20],holdR:h('phone',{call:1})},{a:t=>{const u=cl(t/.42);return{y:lerp(BAY,.02,u*u),p:u<1?{float:1,handL:[-60,-60],modeL:'open',tuftUp:1}:{noLegs:1,mood:'closed',mouth:'smallsmile',handL:[-30,30],squash:.24*Math.exp(-(t-.42)*6)}};}})],fx:[boom('PHỊCH!',1430,330,150,.42)],sfx:[['slidedown',0,.8],['thud',.42,1],['creak',.5,.7]]}],
['E15',0,{...KN,cam:[.12,.72,1.55,.02,.66,.16,36],blur:3,ents:[C('na',.02,.16,{noLegs:1,mood:'happy',mouth:'smile',look:[0,0],handL:[-40,-30],modeL:'open',handR:[40,-30],modeR:'thumb'},{y:-.02})],fx:[tuoi(6,1450,280,.5)],sfx:[['shine',.5,.7]]}],
['E16',0,{...dorm({}),cam:[1.05,1.25,2.2,.35,.95,-.8,40],cam2:[1.0,1.2,1.9,.35,.95,-.8,40],ease:'lin',ents:[C('bo',.4,-.85,{noLegs:1,mood:'closed',mouth:'smallsmile',tilt:.06,frontL:1,frontR:1,handL:[-10,30],handR:[16,26],holdR:h('phone',{call:1})},{y:.02,a:t=>({p:{squash:.07*Math.sin(cl((t-.2)/1.4)*3.14)}})})],sfx:[['exhale',.3,1]]}],
['E16',4,{...dadIn({mood:'tender',mouth:'smile',look:[.3,-.2]})}],
['E17',0,{...KN,cam:[-.1,.78,1.9,.05,.58,.16,40],ents:full({na:{mood:'happy',mouth:'smile',look:[.2,0]},you:{mood:'happy',look:[-.5,.2]}})}],
['E18',0,dadIn({mood:'neutral',look:[-.7,.8],handL:[-30,24],frontL:1})],
['E19',0,{...dorm({mood:'neutral',look:[-.5,.8],handL:[-34,10],frontL:1,holdL:dongho(10,24)}),cam:[.75,1.35,1.4,.12,1.05,-.5,36],blur:3,sfx:[['tick',.1,.7],['tick',.6,.7],['tick',1.1,.7]]}],
['E19',4,{...dorm({mood:'tender',mouth:'smallsmile',look:[.4,.9],frontR:1},{}),cam:[.75,1.3,1.6,.15,1.0,-.5,38],blur:3,ents:[C('bo',.2,-.5,{mood:'tender',mouth:'smallsmile',look:[.4,.9],frontR:1},{a:t=>({p:{handR:[lerp(18,30,eo(t/.9)),lerp(0,56,eo(t/.9))],holdR:t<.95?dongho(0,8):null}})})],sfx:[['cloth',.9,.7]]}],
['E20',0,{...dadIn({mood:'happy',mouth:'smile'},'na',{mood:'happy',mouth:'smile'})}],
['E20','+0',{...KN,cam:[.0,.9,3.6,0,.55,.2,40],cam2:[.0,.95,4.4,0,.55,.2,40],ease:'lin',ents:[...full({bao:{mood:'happy',mouth:'smile'},na:{mood:'happy',mouth:'smile',look:[0,.6]},you:{mood:'happy',mouth:'smile'},me:{mood:'happy'},ong:{mood:'closed',mouth:'smile'},ba:{mood:'happy'}}),X('phone',.0,.22,.74,1.0,{call:1})]}],
['E21',0,{...K,cam:[2.3,1.55,.2,2.93,1.8,-2.05,34],blur:3,ents:[tin(-2.28)],sfx:[['shine',.1,.7]]}],
['E21',9,{...K,cam:[1.4,1.6,3.0,2.6,1.05,-1.5,42],ents:[tin(-2.28),C('na',2.55,-1.35,{mood:'open',mouth:'flat',look:[.3,-1.2],tilt:-.06,handR:[24,-66],modeR:'open'},{a:t=>({y:Math.abs(Math.sin(t*5))*.06})})],sfx:[['boing',.4,.5]]}],
['E22',0,{...K,cam:[2.1,.95,.7,2.5,.75,-1.35,36],blur:3,ents:[C('na',2.55,-1.35,{mood:'happy',mouth:'smile',turn:-.35,look:[-.8,-.2]})]}],
['E23',0,cu('khach','you',1.72,-1.0,0,{mood:'closed',mouth:'flat',turn:-.1,...cross},{d:1.6})],
['E24',0,{...K,cam:[1.5,1.25,2.4,2.3,1.35,-1.4,44],ents:[tin(-1.95),C('you',2.15,-1.35,{mood:'happy',mouth:'grin',float:.8,tuftUp:.5,turn:.3,look:[.8,-.1],frontR:1},{a:t=>({y:rise(t,.08,0,1.0,.5),p:{handR:[lerp(14,60,eo((t-.4)/.4)),lerp(30,-6,eo((t-.4)/.4))],modeR:'open'}})}),C('na',3.0,-1.2,{mood:'yell',look:[-.5,-1.2],handL:[-30,-50],handR:[30,-50],modeL:'open',modeR:'open'})],fx:[boom('+1 m',480,280,150,.3)],sfx:[['slideup',.06,1]]}],
['E24',3,{...K,cam:[1.95,1.95,.7,2.35,1.82,-1.35,37],blur:3,ents:[C('you',2.15,-1.35,{mood:'smug',mouth:'smile',float:.8,...{handL:[-24,24],handR:[24,24],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(28,20);c.scale(.8,.8);P.hopkeo(c);}}},{a:bob(1.0,.03,2.2)})],sfx:[['shine',.05,.9]]}],
];
const marks={...K,on:tentAt(-9,22)};
const cuMe=(p,o={})=>cu('khach','me',1.95,-1.8,0,{turn:-.25,look:[-.7,0],...p},{d:1.6,dx:-.3,s:{on:tentAt(-9,22)},...o});
const inBan=(o={})=>[C('na',-.18,.0,{noLegs:1,mood:'happy',mouth:'smile',look:[0,.2],...o},{y:.04})];
const batBan=(z=.7,k=1.05)=>X('bat',.12,.04,z,k,{ten:'Bạn',col:'#ffd45c',canh:1});
export const Z=[
['Z1',0,{...K,cam:[-1.0,.95,3.6,0,.68,.3,38],ents:[C('na',.35,.75,{mood:'yell',handL:[-30,-30],handR:[30,-30],modeL:'open',modeR:'open'},{a:t=>({y:Math.abs(Math.sin(t*7))*.1})}),C('you',-.45,.85,{mood:'grin',turn:.2},{a:t=>({y:Math.abs(Math.sin(t*7+1))*.08})})],sfx:[['happy',0,.5]]}],
['Z1',3,{...marks,cam:[1.05,.75,-.6,.76,.7,-2.4,42],cam2:[1.05,1.45,-.6,.76,1.42,-2.4,42],ease:'lin',ents:[]}],
['Z1',13,{...marks,cam:[.75,1.12,.6,.45,1.0,-1.9,38],ents:[C('you',.1,-1.8,{mood:'open',mouth:'flat',turn:.35,look:[.8,-.9]})]}],
['Z1',16,{...marks,cam:[.9,1.2,.7,1.05,1.12,-1.9,38],ents:[C('you',.1,-1.8,{mood:'open',mouth:'flat',turn:.35,look:[.8,-.9]}),C('me',1.75,-1.85,{mood:'tender',turn:-.3,look:[-.8,-.6]})]}],
['Z2',0,{...marks,cam:[.35,1.1,.2,.0,.98,-1.75,33],blur:3,ents:[C('you',-.05,-1.75,{mood:'open',turn:.4,look:[.9,-.5],handR:[44,-30],modeR:'point'})]}],
['Z3',0,cuMe({mood:'tender',mouth:'smile'})],
['Z3',5,{...marks,cam:[.8,1.2,1.0,.8,.98,-2.2,41],cam2:[.8,1.18,.6,.8,.98,-2.2,41],ease:'lin',ents:[C('na',1.22,-2.0,{mood:'happy',mouth:'smile',turn:-.2,look:[-.5,-.9]}),C('me',1.95,-1.8,{mood:'tender',mouth:'smile',turn:-.25,look:[-.7,0]}),C('you',-.05,-1.75,{mood:'open',mouth:'smallsmile',turn:.4,look:[.8,-.7]})],sfx:[['heart',2.2,.5]]}],
['Z4',0,{set:'bedroom',night:1,cam:[1.0,1.3,1.9,1.5,1.0,-1,38],cam2:[1.05,1.28,1.6,1.5,1.0,-1,38],ease:'lin',ents:[C('you',1.85,-1.05,{noLegs:1,mood:'neutral',mouth:'smallsmile',look:[0,.9],...phone2},{y:.22}),C('na',1.0,-.85,{mood:'tender',mouth:'smile',turn:.35,look:[.8,-.4],handR:[18,20],frontR:1})]}],
['Z4',8,{...KN,on:(u,t,T)=>{u.tent.position.x=-9;u.vach(6+Math.min(1,t/(T*.9)));},cam:[1.0,1.08,-1.35,.76,1.0,-2.4,40],ents:[],sfx:[['scribble',.4,.3]]}],
['Z4',15,{...KN,cam:[.8,1.0,3.3,.0,.66,.2,34],cam2:[.6,.95,2.8,.0,.66,.2,34],ease:'lin',ents:[C('na',0,.1,{noLegs:1,mood:'closed',mouth:'smallsmile',tilt:.12},{y:.02,a:(t,T)=>({k:lerp(1,1.045,cl(t/T))})}),X('bear',-.42,.04,.35,.7)],sfx:[['crickets',.2,.4]]}],
['Z5',0,{...K,cam:[1.3,1.3,4.6,0,.62,.3,38],cam2:[1.2,1.25,4.2,0,.62,.3,38],ease:'lin',ents:six()}],
['Z5',4,{...KN,on:tentAt(-9,22),cam:[.3,1.15,2.4,1.15,1.05,-1.9,38],cam2:[.35,1.15,2.8,1.15,1.05,-1.9,38],ease:'lin',ents:[C('nal',1.35,-1.95,{mood:'tender',mouth:'smallsmile',turn:.35,look:[.7,.1],handR:[20,34],holdR:c=>{c.translate(0,108);P.suitcase(c);}},{a:(t,T)=>({x:1.35+Math.max(0,t-1.6)*.16,alpha:1-cl((t-(T-1.2))/1.1)})})],sfx:[['door',2.4,.4]]}],
['Z6',0,{...KN,cam:[-.8,1.0,3.9,.0,.66,.3,38],cam2:[-.6,.95,3.5,.0,.66,.3,38],ease:'lin',ents:[C('na',.05,.45,{noLegs:1,mood:'happy',mouth:'smile',look:[-.4,-.1],tilt:.08,handL:[-46,-24],modeL:'open'},{y:.0,a:t=>({p:{handL:[-46+Math.sin(t*6)*8,-28]}})})]}],
['Z6',8,{...cu('khach','you',-.9,1.0,0,{mood:'tender',eye:'open',lid:.05,mouth:'smallsmile',look:[0,0]},{night:1,d:1.7,dx:.05})}],
['Z6',12,{...cu('khach','you',-.9,1.0,0,{mood:'happy',mouth:'smile',handR:[34,-34],modeR:'open'},{night:1,d:1.95,dx:.05})}],
['Z7',0,{...KN,cam:[.0,.95,3.1,0,.55,.3,38],cam2:[.0,.8,2.3,0,.48,.3,38],ease:'lin',ents:[...inBan(),batBan()]}],
['Z7',6,{...KN,cam:[.15,.78,2.2,.02,.44,.3,38],cam2:[.12,.72,2.05,.03,.4,.35,37],ease:'lin',ents:[...inBan({look:[.1,.9]}),batBan()],fx:[fade(0,1.3)],sfx:[['shine',1.6,.4]]}],
];
