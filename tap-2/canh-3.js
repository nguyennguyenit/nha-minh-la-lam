// Dad's call, Na's own "later", the box, the last promise, the half word.
import {OUT,rr} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,dark,bubble,cross,hips,armsUp,cu,walk,step,bob,hold2,paperBg,txt,HAND,phoneFrame,dadCall} from '/dung-canh.js';
import {fishy,K,KN,phone2,noTent,tentAt,na,lon,cuNa,tuoi,ghe,menuR,BOWLS,bowlAt,six,quilt2,plan,game,inset} from '/tap/do-dung.js';
const NAVE={mood:'tender',mouth:'smallsmile',look:[-.5,.2]};
const dad=(p,ins=NAVE,o={})=>{const d=dadCall(0,0,p,o);return{...d,fx:[phoneFrame('Bố ♥'),inset('nal',ins),...(o.fx||[])]};};
const call={handL:[-70,8],frontL:1,holdL:h('phone',{call:1})};
const naCall=(p,o={})=>cuNa(o.age||20,-.2,.95,{turn:-.15,look:[-.6,-.1],...call,...p},{night:1,d:1.95,dx:.15,dy:-.03,f:32,...o});
const dorm=(p,cam,o={})=>({set:'dorm',night:1,cam,ents:[C('bo',.2,-.5,{mood:'tired',mouth:'flat',look:[.2,.4],handR:[34,0],frontR:1,holdR:h('phone',{call:1}),...p})],...o});
// dad afloat: he holds the phone, so his face stays put and the room sinks behind him
const BAY=1.05,dadBay=(p,ins=NAVE,o={})=>{const d=dadCall(o.y0??BAY,o.y1??BAY,{float:.4,...p},o);return{...d,fx:[phoneFrame('Bố ♥'),inset('nal',ins),...(o.fx||[])]};};
const dormBay=(p,cam,o={})=>{const d=dorm({float:.7,...p},cam,o);d.ents[0].a=t=>({y:BAY+Math.sin(t*1.8)*.035});return d;};
const bongTay={handR:[58,-22],frontR:1,holdR:c=>{c.translate(6,-6);c.scale(.62,.62);P.bear(c);}};
const cheMieng={handL:[32,-20],frontL:1,modeL:'open',bendL:-1.2};
const tinNhan=(g,t)=>{paperBg(g,'#3b2a63','#1d1238');const r=Math.sin(t*62)*(t%.8<.42?7:0);g.save();g.translate(960+r,560);g.rotate(-.05);g.scale(1.55,1.55);g.beginPath();g.roundRect(-190,-330,380,700,46);g.fillStyle='#2b2b38';g.fill();g.lineWidth=12;g.strokeStyle=OUT;g.stroke();g.beginPath();g.roundRect(-168,-300,336,640,26);g.fillStyle='#7a5cff';g.fill();txt(g,'19:42',0,-190,84,'#fff');const s=back((t-.12)/.25);g.scale(s,s);g.beginPath();g.roundRect(-235,-120,470,170,28);g.fillStyle='#fffdf4';g.fill();g.lineWidth=9;g.stroke();txt(g,'Bảo',-150,-68,40,'#e8503a');txt(g,'CHUNG KẾT TỐI NAY!',0,8,46,OUT);g.restore();};
export const CC=[
['C1',0,{...KN,cam:[-1.6,1.05,.1,-2.6,.62,-1.55,34],blur:3,ents:[X('phone',-2.55,.72,-1.5,1.1,{call:1},{rot:.12,a:t=>({x:-2.55+Math.sin(t*70)*.008*(Math.sin(t*7)>0?1:0)})})],sfx:[['ring',0,.9]]}],
['C2',0,{...dadCall(0,0,{mood:'happy',mouth:'smile'}),fx:[phoneFrame('Bố ♥'),inset('you',{mood:'worry',look:[-.4,.2]},{y:596})]}],
['C2',3,{...dadCall(0,0,{mood:'closed',turn:.75,tilt:.16,lean:.04}),cam:[.26,1.24,1.25,.2,1.2,-.5,36],cam2:[.24,1.24,1.05,.2,1.2,-.5,36],fx:[phoneFrame('Bố ♥'),inset('you',{mood:'sweat',look:[-.4,.2]},{y:596})]}],
['C3',0,naCall({mood:'happy',mouth:'smile'})],
['C3','+0',{...dad({mood:'closed',mouth:'smile',turn:.75,tilt:.16},{mood:'happy',mouth:'smile',look:[-.5,.2]}),cam:[.24,1.24,1.05,.2,1.2,-.5,36],cam2:[.24,1.24,1.05,.2,1.2,-.5,36],sfx:[['silence',0,1]]}],
['C4',0,{...dad({mood:'shock',mouth:'o',tilt:-.08,look:[.4,-.2]}),cam:[.24,1.24,1.05,.2,1.2,-.5,36],cam2:[.3,1.32,1.75,.18,1.22,-.5,38],ease:0,move:.45,sfx:[['zoom',0,.6]]}],
['C4','+0',{...naCall({mood:'sad',eye:'open',lid:.15,mouth:'flat'}),sfx:[['silence',0,1]]}],
['C5',0,naCall({mood:'tender',mouth:'smallsmile',...bongTay},{d:2.05,dx:.25})],
['C5','+0',dad({mood:'open',mouth:'flat',brow:[-9,-.25],look:[.5,-.3]},{...NAVE,...bongTay})],
['C6',0,{...dad({mood:'open',mouth:'flat',brow:[-9,-.25]},{...NAVE,...bongTay}),cam:[.28,1.28,1.35,.18,1.23,-.5,37],cam2:[.24,1.26,1.05,.18,1.21,-.5,36]}],
['C6',4,{...dorm({mood:'sad',eye:'open',lid:.2,look:[.3,.2]},[1.4,1.6,3.0,0,1.1,-.7,44],{cam2:[1.1,1.55,2.5,0,1.1,-.7,44],ease:'lin'}),sfx:[['rain',0,.5]]}],
['C7',0,{...dad({mood:'shock',blink:0,mouth:'wobble',brow:[-10,-.35],look:[.1,0]},{mood:'tender',mouth:'smallsmile',look:[-.5,.2]}),cam:[.28,1.28,1.35,.18,1.23,-.5,37],cam2:[.2,1.22,.62,.19,1.19,-.5,38],ease:0,move:.6,sfx:[['zoom',.02,.6]]}],
['C7',6,{...dad({mood:'sad',eye:'open',lid:0,mouth:'o',brow:[-12,-.4],look:[.2,-.2]},{mood:'tender',mouth:'smallsmile',look:[-.5,.2]}),cam:[.2,1.22,.72,.19,1.19,-.5,38],cam2:[.2,1.22,.6,.19,1.19,-.5,38]}],
['C7b',0,naCall({mood:'neutral',mouth:'smallsmile'})],
['C7b',11,naCall({mood:'open',mouth:'flat',look:[-.5,-.2],tilt:.08},{d:1.7})],
['C7b','+0',{...dad({mood:'suspicious',turn:-.35,look:[-.9,.1]},{mood:'neutral',mouth:'smallsmile',look:[-.5,.1]}),fx:[phoneFrame('Bố ♥'),inset('you',{mood:'sweat',mouth:'teeth',look:[-.7,0]},{y:596})],sfx:[['silence',0,1]]}],
['C7b','+0.8',{...KN,on:tentAt(1.9),cam:[-.35,1.05,.35,-.6,.95,-2.0,36],blur:3,fg:false,ents:[fishy,C('you',-.12,-1.95,{mood:'sweat',mouth:'teeth',turn:-.4,look:[-.9,.1]},{a:t=>({p:t<.35?{turn:.3,look:[.8,-.1]}:{}})})],sfx:[['crickets',.2,.8],['bubble',.55,.8]]}],
['C7c',0,{...dad({mood:'sad',eye:'open',lid:0,mouth:'o',brow:[-12,-.4],look:[.3,-.2]},{mood:'tender',mouth:'smallsmile',look:[-.5,.2]}),cam:[.24,1.25,1.05,.19,1.2,-.5,37],cam2:[.22,1.24,.9,.19,1.2,-.5,37]}],
['C7c',6,(()=>{const d=dadCall(0,0,{mood:'sad',eye:'open',lid:0,mouth:'wobble',brow:[-12,-.4],look:[.4,-.1],frontL:1,modeL:'open'},{a:t=>({p:{handL:[-46+Math.sin(t*5)*9,-44]}})});return{...d,fx:[phoneFrame('Bố ♥'),inset('nal',{mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[-.5,.2]})],sfx:[['heart',.3,.4]]};})()],
['C7d',0,naCall({mood:'tender',mouth:'smallsmile'},{d:1.8})],
['C7d',3,{...KN,cam:[.6,1.15,3.7,.15,.94,.95,40],blur:3,ents:[na(20,-.2,.95,{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[-.4,.5],...call}),C('you',.7,1.35,{mood:'sad',mouth:'flat',look:[0,1],tuftUp:-.7,tilt:.06})],sfx:[['silence',.7,1]]}],
['C7e',0,dad({mood:'sweat',mouth:'teeth',look:[.4,-.2]},{mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[-.4,.3]})],
['C7e',3,{...dadBay({mood:'grin',sweat:1,look:[.3,-.2]},{mood:'open',mouth:'flat',look:[-.4,.1]},{y0:0,y1:BAY}),sfx:[['slideup',.15,1]]}],
['C7e','+0.15',{...dormBay({mood:'sweat',mouth:'grin',look:[.4,.8]},[1.35,1.7,3.3,.05,1.65,-.6,48],{}),fx:[boom('+1 m',1430,300,150,.12)],sfx:[['pop',.12,.6],['rain',0,.4]]}],
['C7f',0,naCall({mood:'happy',mouth:'smile',tilt:.14,look:[-.5,-.5],pigUp:.5},{d:1.7})],
['C7f','+0',{...dadBay({mood:'tender',mouth:'smile',look:[.4,-.2]},{mood:'happy',mouth:'smile',look:[-.4,.2]}),sfx:[]}],
['C7f','+0.35',{...dadBay({mood:'open',mouth:'flat',turn:.7,look:[.9,-.2]},{mood:'happy',mouth:'smile',look:[-.4,.2]},{fx:[bubble('Anh Dũng ơi!',1500,600,.05,470,1)]}),sfx:[['tap',0,.9],['tap',.18,.9],['pop',.05,.5]]}],
['C8',0,{...dadBay({mood:'open',mouth:'smile',turn:.6,look:[.9,-.1]},{mood:'happy',mouth:'smile',look:[-.4,.2]})}],
['C9',0,{...KN,cam:[.5,1.1,2.9,-.2,1.05,.95,36],blur:4,ents:[lon(20,21,.1,-.2,.95,{mood:'tender',mouth:'flat',look:[-.6,.1],...call})],sfx:[['softrise',.05,.8]]}],
['C9b',0,{...dadBay({mood:'shock',...cheMieng,look:[.3,-.1]},{mood:'tender',mouth:'flat',look:[-.4,.3]}),cam:[.24,1.26+BAY,1.1,.19,1.21+BAY,-.5,37],cam2:[.24,1.26+BAY,1.0,.19,1.21+BAY,-.5,37],sfx:[['splat',0,.4]]}],
['C9b',2,dadBay({mood:'sweat',mouth:'grin',tilt:.07,look:[.4,-.2]},{mood:'tender',mouth:'smallsmile',look:[-.4,.3]})],
['C10',0,naCall({mood:'tender',mouth:'smallsmile'},{age:21,push:.25})],
['C11',0,dadBay({mood:'happy',mouth:'smile'},{mood:'tender',mouth:'smallsmile',look:[-.4,.2]})],
['C11',2,{...dormBay({mood:'sad',mouth:'flat',look:[.1,.6]},[1.3,1.9,3.3,.05,1.75,-.6,46],{cam2:[1.05,1.95,2.7,.05,1.85,-.6,46],ease:'lin'}),sfx:[['rain',0,.5]]}],
];
const you=(x,z,p,o)=>C('you',x,z,p,o);
const docSach={mood:'neutral',look:[0,.95],...hold2('book',{},-4,16,18,.6)};
const trongLeu=(p={},o={})=>C('you',-.05,-.02,{noLegs:1,mood:'neutral',...p},{y:-.16,...o});
const nhan=(i,o={})=>{const[x,y,z]=bowlAt(i);return{...KN,cam:[x+.05,.62,z+.95,x,.14,z,26],blur:3,ents:six(),sfx:[['tick',0,.45]],...o};};
export const L=[
['L1',0,{...KN,on:tentAt(.95),cam:[1.7,1.6,4.8,-.3,.85,0,44],cam2:[1.5,1.5,4.3,-.3,.85,0,44],ease:'lin',ents:[you(-1.3,.7,{mood:'neutral',mouth:'flat',look:[.6,0]})],sfx:[['tap',.05,.5],['silence',.3,1],['tick',1.6,.5],['tick',2.6,.5]]}],
['L1',7,cu('khach','you',-1.3,.7,0,{mood:'worry',mouth:'flat',look:[.3,-.6]},{d:1.8,night:1,s:{on:tentAt(.95)}})],
['L2',0,{...KN,on:tentAt(.95),cam:[-.2,1.25,2.6,-1.6,.95,-.4,42],ents:[ghe('nal',-2.75,{...docSach},{k:.985}),you(-1.15,.1,{mood:'happy',mouth:'smile',turn:-.35,look:[-.9,0],handL:[-40,-34],modeL:'open'})]}],
['L3',0,{...KN,on:tentAt(.95),cam:[-2.0,1.25,.7,-2.7,1.12,-1.42,33],blur:4,ents:[ghe('nal',-2.75,docSach,{k:.985})]}],
['L3','+0',{...cu('khach','you',-1.15,.1,0,{mood:'neutral',mouth:'flat',look:[-.8,0]},{d:1.7,night:1,s:{on:tentAt(.95)}}),sfx:[['silence',0,1]]}],
['L4',0,{...KN,on:tentAt(.95),cam:[-.5,1.0,2.7,-1.75,.9,-.6,42],ents:[ghe('nal',-2.75,docSach,{k:.985}),you(-1.15,.1,{mood:'neutral',mouth:'flat',turn:-.3,look:[-.8,0]})]}],
['L5',0,{...cu('khach','you',-1.15,.1,0,{mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[-.5,.5]},{d:1.9,push:.6,night:1,s:{on:tentAt(.95)},f:30}),sfx:[['heart',1.2,.5]]}],
['L6',0,{...KN,cam:[1.2,1.2,4.0,-.2,.7,.3,40],ents:[you(-1.0,.9,{mood:'neutral',look:[.8,.2]},{a:t=>({x:lerp(-1.6,-.15,eo(t/1.5)),z:lerp(1.3,.55,eo(t/1.5)),y:t<1.4?step(t,7):0,p:t<1.4?walk(t,7):{squash:.12*cl((t-1.4)/.4)}})})],sfx:[['step',.1,.4],['step',.5,.4],['step',.9,.4],['cloth',1.5,.8]]}],
['L6',7,{...KN,cam:[-.3,1.1,4.2,0,.66,.3,38],cam2:[-.2,1.0,3.6,0,.66,.3,38],ease:'lin',ents:[trongLeu({look:[.4,-.5]}),...six()]}],
['L6',14,{...KN,cam:[.05,.8,1.75,-.05,.72,0,40],fg:true,ents:[trongLeu({mood:'open',mouth:'o'},{a:t=>({p:{look:[Math.sin(t*2.2)*.9,-.4]}})})]}],
['L7',0,{...KN,cam:[.05,1.0,2.15,.05,.42,.1,42],fg:true,ents:[...six(),X('datban',.38,.8,-.1,.62,{n:2}),you(-.36,-.06,{noLegs:1,mood:'open',mouth:'flat',turn:.3,look:[.5,.9]},{y:-.14})]}],
['L7',6,{...KN,cam:[-.62,.95,1.9,-.35,.16,.4,34],cam2:[.62,.95,1.9,.35,.16,.4,34],ease:'lin',blur:3,ents:six()}],
...[0,1,2,3,4,5].map(i=>['L7',12+i,nhan(i)]),
['L8',0,{...KN,cam:[.95,.72,1.6,.62,.16,.68,28],cam2:[.85,.62,1.45,.62,.16,.68,26],ease:'lin',blur:4,ents:six(),sfx:[['shine',.4,.4]]}],
['L8',9,{...KN,cam:[.3,.95,1.95,.1,.5,.2,38],ents:[...six(),you(.1,.05,{noLegs:1,mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[.5,.95]},{y:-.12})]}],
['L9',0,{...KN,cam:[.25,.92,1.25,.0,.8,-.18,34],cam2:[.12,.86,.95,.0,.8,-.18,34],ease:'lin',blur:3,ents:[X('datban',0,.8,-.18,.95,{n:2})],sfx:[['paper',.1,.5]]}],
['L10',0,{...KN,cam:[.0,.82,.62,.0,.78,-.18,34],cam2:[.0,.76,.5,.0,.73,-.18,34],ease:'lin',blur:4,ents:[X('datban',0,.8,-.18,.95,{n:2})],sfx:[['scratch',.6,.4],['scratch',1.0,.4]]}],
['L10',6,{...KN,cam:[.05,.78,1.6,-.05,.76,0,36],blur:3,ents:[trongLeu({mood:'sad',eye:'open',lid:.25,mouth:'wobble',look:[.6,-.2]})],sfx:[['heart',.3,.6]]}],
['L11',0,{...KN,cam:[1.3,1.35,4.7,0,.62,.3,38],cam2:[1.1,1.25,4.2,0,.62,.3,38],ease:'lin',ents:[trongLeu({mood:'tired',mouth:'flat',look:[.3,.3]}),...six()],sfx:[['tick',.3,.6],['tick',1.1,.6],['tick',1.9,.6]]}],
['L11',11,{...K,cam:[1.1,1.25,4.2,0,.62,.3,38],cam2:[.9,1.15,3.7,0,.62,.3,38],ease:'lin',ents:[C('na',-.05,.02,{noLegs:1,mood:'tender',look:[-.8,-.2],...menuR},{y:.02}),...six()]}],
];
const thungX=(e={})=>X('thung',-.35,.02,1.0,1.0,{},e);
const hua=(p,o={})=>cu('khach','you',-1.15,.7,0,{turn:.3,look:[.8,-.4],...p},{night:1,d:1.7,dx:.35,s:{on:tentAt(-2.9)},...o});
const naM=(n,p={},o={})=>cuNa(n,.55,.25,{turn:-.25,look:[-.7,.4],...p},{night:1,d:2.0,dx:-.2,s:{on:tentAt(-2.9)},...o});
export const M=[
['M1',0,{...KN,cam:[.05,.85,1.9,-.05,.72,0,38],ents:[trongLeu({mood:'open',look:[1,-.2]},{a:t=>({p:{tilt:.1*eo((t-.4)/.3)}})})],sfx:[['slide',.35,1],['slide',.95,.9]]}],
['M1',6,{...KN,on:tentAt(-2.9),cam:[-.9,1.15,3.7,.2,.8,.5,40],ents:[X('thung',-.35,.02,1.0,1.0,{},{a:(t,T)=>({x:lerp(1.0,-.35,eo(t/T))})}),na(21,.95,.35,{mood:'neutral',look:[-.7,.7],lean:.08,handL:[-44,34],frontL:1},{a:(t,T)=>({x:lerp(1.75,.45,eo(t/T)),y:step(t,5)*.5})})],sfx:[['slide',.05,1],['slide',.7,.8]]}],
['M2',0,naM(21,{mood:'neutral',mouth:'smallsmile'})],
['M3',0,{...KN,on:tentAt(-2.9),cam:[.6,1.15,3.6,.0,.8,.8,38],cam2:[.5,1.1,3.3,.0,.78,.8,37],ease:'lin',blur:3,ents:[X('thung',-.35,.02,1.0,1.0,{bear:0}),na(21,.45,.25,{mood:'neutral',mouth:'flat',look:[-.3,.9],...hold2('bear',{},10,20,6,.62)})]}],
['M3',10,{...KN,on:tentAt(-2.9),cam:[.15,.95,2.6,-.2,.72,.8,34],cam2:[-.15,.85,2.0,-.36,.7,1.0,28],ease:'lin',blur:4,ents:[na(21,.2,.55,{mood:'sad',eye:'open',lid:.3,mouth:'flat',look:[-.7,.9],frontL:1,handL:[-76,40]}),X('bear',-.39,.27,.99,.8,{},{rot:-.08,a:t=>({y:lerp(.8,.27,eo(t/.9))})}),X('thung',-.35,.02,1.0,1.0,{bear:0})],sfx:[['cloth',.5,.4],['note',.9,.6]]}],
['M3','+0.55',{flat:tinNhan,sfx:[['ring',0,.45],['pop',.12,.7]]}],
['M4',0,{...hua({mood:'yell',handR:[44,-40],modeR:'open'}),shake:.03,sfx:[['stamp',0,.6]]}],
['M4',1,{...hua({mood:'worry',mouth:'o',look:[.8,-.4],handR:[44,-14],frontR:1,holdR:h('phone',{col:'#7a5cff'}),handL:[-34,-24],modeL:'open'},{d:1.95})}],
['M4',8,{...KN,on:tentAt(-2.9),cam:[-.3,1.1,3.7,-.3,.9,.6,40],ents:[you(-1.15,.7,{mood:'worry',mouth:'o',turn:.35,look:[.9,-.4],handR:[46,-30],modeR:'open',handL:[-30,-10],modeL:'open'}),thungX(),na(21,.55,.25,{mood:'open',mouth:'smallsmile',turn:-.3,look:[-.8,.4]})]}],
['M4',18,hua({mood:'tender',eye:'open',lid:.05,mouth:'o',brow:[-9,-.3]},{d:1.35})],
['M5',0,{...hua({mood:'tender',eye:'open',lid:.05,mouth:'smallsmile',brow:[-9,-.3]},{d:1.7})}],
['M5',5,{...KN,on:tentAt(-2.9),cam:[-.75,.42,2.2,-1.15,.16,.7,32],blur:4,fg:false,ents:[X('feet',-1.15,0,.7,1.05,{y:0})],sfx:[['silence',.2,1]]}],
['M6',0,{...KN,on:tentAt(-2.9),cam:[.0,1.1,3.4,.5,1.08,.25,36],cam2:[.1,1.1,3.0,.5,1.08,.25,36],ease:'lin',blur:3,ents:[lon(21,22,.6,.55,.25,{mood:'sad',eye:'open',lid:.3,mouth:'flat',turn:-.2,look:[-.6,.4]},{},.9)],sfx:[['softrise',.5,.9]]}],
['M7',0,hua({mood:'shock',mouth:'flat',look:[.7,-.5]},{d:1.8})],
['M7',4,{...hua({mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[.2,.9],turn:0},{d:1.6,push:.35}),sfx:[['heart',.8,.6]]}],
['M8',0,naM(22,{mood:'tender',mouth:'smallsmile'},{d:1.8})],
['M9',0,{...KN,cam:[1.3,1.25,3.9,.2,.85,.3,38],ents:[na(22,1.5,.6,{mood:'neutral',turn:-.3,look:[-.7,-.2],frontL:1},{a:t=>({p:{handL:[-52,-60+Math.abs(Math.sin(t*3.4))*14]}})})],sfx:[['pop',.3,.5],['pop',1.1,.5],['pop',1.8,.5]]}],
['M9',4,{...KN,cam:[1.3,1.25,3.9,.2,.85,.3,38],on:(u,t,T)=>{const k=1-cl(t/(T*.75));u.tent.scale.set(1,Math.max(.02,k),1);u.tent.userData.pl.intensity=3.2*k;},ents:[na(22,1.5,.6,{mood:'neutral',turn:-.3,look:[-.7,.6],frontL:1,handL:[-50,10]})],sfx:[['cloth',.1,1],['cloth',.7,.8],['softfall',.2,.6]]}],
['M9',8,{...KN,on:noTent,cam:[1.3,1.25,3.9,.2,.85,.3,38],cam2:[1.2,1.2,3.6,.2,.85,.3,38],ease:'lin',ents:[na(22,.35,.45,{mood:'sad',eye:'open',lid:.35,mouth:'flat',look:[0,.9],...quilt2},{a:(t,T)=>({x:.35+Math.max(0,t-.8)*.7,y:t>.8?step(t,5):0,p:t>.8?walk(t,5):{}})})],sfx:[['silence',.8,1]]}],
['M10',0,{...KN,on:tentAt(-9,22),cam:[2.2,1.25,1.4,1.2,1.05,-2.0,40],ents:[C('me',1.4,-1.95,{mood:'sad',mouth:'flat',turn:-.3,look:[-.5,-.4],handL:[-36,10],frontL:1,holdL:c=>{c.translate(-16,-6);c.scale(-1,1);P.butchi(c);}})]}],
['M10',9,{...KN,on:tentAt(-9,22),cam:[1.05,1.15,-.55,.8,1.05,-2.4,42],cam2:[1.05,1.45,-.55,.8,1.42,-2.4,42],ease:'lin',ents:[C('me',1.45,-2.0,{mood:'sad',mouth:'flat',turn:-.35,look:[-.8,-1]})],sfx:[['scratch',.2,.5]]}],
['M11',0,{...cu('khach','me',1.4,-1.95,0,{mood:'sad',mouth:'flat',look:[-.5,.4]},{d:1.75,dx:-.3,night:1,s:{on:tentAt(-9,22)}})}],
['M12',0,{...cu('khach','me',1.4,-1.95,0,{mood:'tender',mouth:'smallsmile',look:[-.6,0]},{d:1.55,dx:-.3,night:1,s:{on:tentAt(-9,22)}})}],
['M12',5,{...KN,on:tentAt(-9,22),cam:[1.9,1.4,.1,-.6,1.2,-.1,34],blur:3,ents:[na(22,-.75,.1,{mood:'neutral',look:[-.4,.4],tilt:.05,handL:[-40,-84],handR:[40,-84]})]}],
['M13',0,{...KN,on:tentAt(-9,22),cam:[1.0,1.2,1.0,.4,1.05,-1.8,40],cam2:[.9,1.15,.6,.4,1.05,-1.8,40],ease:'lin',ents:[C('me',1.2,-1.8,{mood:'sad',mouth:'flat',turn:-.35,look:[-.8,.8]}),you(-.35,-1.6,{mood:'sad',mouth:'flat',turn:.3,look:[.8,-.4]})]}],
['M13',5,{...KN,on:noTent,cam:[.5,.85,1.9,0,.18,.3,30],cam2:[.4,.75,1.7,0,.18,.3,30],ease:'lin',blur:3,ents:[X('changap',-.1,.1,.35,1.4),X('kep',.42,.13,.5,.8)],sfx:[['note',.2,.5]]}],
['M13','+0.1',{...KN,on:tentAt(-9,22),cam:[.45,1.12,.75,.18,.98,-1.7,38],cam2:[.4,1.1,.45,.18,.98,-1.7,38],ease:'lin',ents:[C('me',.68,-1.75,{mood:'tender',mouth:'smallsmile',turn:-.4,look:[-.7,.7],frontL:1},{a:t=>({p:{handL:[lerp(-40,-72,eo((t-.15)/.55)),lerp(46,34,eo((t-.15)/.55))],...(t<.95?{holdL:h('kep')}:{modeL:'open'})}})}),you(-.28,-1.6,{mood:'open',mouth:'flat',turn:.3,look:[.7,.4],frontR:1},{a:t=>({p:{handR:[lerp(30,62,eo((t-.4)/.4)),6],...(t>=.95?{holdR:h('kep')}:{modeR:'open'})}})})],sfx:[['pop',.95,.5],['heart',1.05,.5]]}],
];
const nalX={mood:'sad',eye:'open',lid:.3,mouth:'flat'};
const youF=(p,o={})=>you(-.35,-.1,{mood:'grin',look:[0,.9],...phone2,...p},o);
const cuF=(p,o={})=>cu('khach','you',-.35,-.1,0,{...p},{night:1,d:1.7,s:{on:noTent},...o});
const RUG={mood:'open',look:[.6,-.8]};
export const WW=[
['W1',0,{flat:game({hp:.35,time:t=>'1:'+String(4-Math.floor(t)).padStart(2,'0'),talk:{mood:'yell'}}),sfx:[['ding',0,.6],['zoom',.1,.4]]}],
['W2',0,{...KN,on:noTent,cam:[.35,1.05,2.9,-.3,.92,-.1,36],blur:3,ents:[youF({mood:'grin'},{a:t=>({p:{tilt:Math.sin(t*9)*.05,squash:Math.sin(t*13)*.015}})})],sfx:[['tick',.1,.5],['tick',.4,.5],['tick',.7,.5]]}],
['W2',7,{flat:game({hp:.16,time:t=>t<.5?'1:00':'0:'+(60-Math.ceil(t))}),sfx:[['buzzer',.05,.25]]}],
['W3',0,{...KN,on:noTent,cam:[.45,1.1,2.7,.4,.98,-1.6,42],blur:2,ents:[na(22,2.6,-1.6,{...nalX,look:[-.6,.5],...quilt2},{a:(t,T)=>({x:lerp(2.5,1.25,cl(t/(T*.9))),y:step(t,5),p:walk(t,5)})}),youF({mood:'grin'})],sfx:[['step',.2,.35],['step',.8,.35],['step',1.4,.35]]}],
['W3',7,{...KN,on:noTent,cam:[.6,1.15,.75,1.2,1.1,-1.6,36],blur:3,ents:[na(22,1.25,-1.6,{...nalX,turn:-.3,look:[-.8,.1],...quilt2})]}],
['W4',0,{...cuNa(22,1.25,-1.6,{...nalX,mouth:'o',turn:-.3,look:[-.8,.1],...quilt2},{night:1,d:1.5,dx:-.25,f:30,s:{on:noTent}})}],
['W5',0,{...cuNa(22,1.25,-1.6,{...nalX,mouth:'smile',turn:-.15,look:[-.3,.5],...quilt2},{night:1,d:1.7,dx:-.25,f:30,s:{on:noTent}})}],
['W6',0,{...K,cam:[-.9,.95,3.2,.1,.7,.4,36],blur:3,ents:[C('na',.1,.75,{mood:'happy',mouth:'smile',turn:-.2,handL:[-46,-26],modeL:'open',...menuR})],fx:[(g)=>{g.strokeStyle='#fff6df';g.lineWidth=70;g.strokeRect(0,0,1920,1080);g.fillStyle='rgba(255,214,140,.16)';g.fillRect(0,0,1920,1080);}]}],
['W6',6,{...KN,on:noTent,cam:[.45,1.1,2.7,.5,.98,-1.6,38],blur:2,ents:[na(22,1.25,-1.6,{...nalX,turn:-.3,look:[-.7,.2],...quilt2}),youF({mood:'worry',turn:.35,look:[.8,-.4]})]}],
['W6',14,{...KN,on:noTent,cam:[.45,1.1,2.7,.7,.98,-1.6,38],blur:2,ents:[na(22,1.25,-1.6,{...nalX,turn:.4,look:[.8,.4],...quilt2},{a:t=>({x:1.25+t*.75,y:step(t,5),p:walk(t,5)})}),youF({mood:'worry',turn:.35,look:[.9,-.3]})],sfx:[['step',.1,.35],['step',.7,.35]]}],
['W7',0,{...cuF({mood:'neutral',look:[0,.9],...phone2},{d:1.6,f:31})}],
['W7','+0.12',{...cuF({mood:'shock',eye:'open',lid:0,mouth:'o',look:[.1,.2]},{d:1.05,dx:.05,f:29,push:.12}),sfx:[['silence',0,1],['heart',.35,.8]]}],
['W8',0,{...cuF({mood:'open',mouth:'flat',look:[-.3,.1]},{d:1.7,dx:-.3,lx:-.42,f:32}),fx:[(g,t)=>{const q=back(t/.3);g.save();g.translate(520,440);g.rotate(-.05);g.scale(q,q);g.font="800 260px 'Baloo 2'";g.textBaseline='alphabetic';g.textAlign='center';g.lineJoin='round';g.lineWidth=46;g.strokeStyle=OUT;g.strokeText('Lát',0,0);g.fillStyle='#fff';g.fillText('Lát',0,0);g.globalAlpha=.28*Math.max(0,1-t/1.4);g.fillText('nữa',0,240);g.restore();}]}],
['W8',6,{...cuF({mood:'tender',eye:'open',lid:.05,mouth:'flat',turn:.35,look:[.9,-.1]},{d:1.5,dx:.3,push:.2}),sfx:[['heart',.1,.7]]}],
['W9',0,{...KN,on:noTent,cam:[-.05,.75,1.9,-.35,.28,.5,34],blur:3,ents:[X('phone',-.35,.1,.6,1.25,{col:'#7a5cff'},{a:t=>({y:lerp(.75,.12,eo(t/.6)),rot:lerp(.2,1.57,eo(t/.6))})})],sfx:[['tap',.5,1]]}],
['W10',0,{flat:game({hp:.12,time:t=>'0:'+(42-Math.floor(t)),stop:1,boss:1,talk:{mood:'shock',mouth:'yell'}}),sfx:[['buzzer',.1,.3],['rumble',.6,.6]]}],
['W10','+0',{...KN,on:noTent,cam:[-.1,.6,1.8,-.35,.12,.55,32],blur:3,ents:[X('phone',-.35,.12,.6,1.25,{col:'#7a5cff'},{rot:1.57}),X('feet',.35,0,.1,1.05,{y:0},{a:t=>({x:.1+t*1.3,o:{y:Math.abs(Math.sin(t*9))*8}})})],sfx:[['step',.05,.5],['step',.35,.5]]}],
['W11',0,{...KN,on:noTent,cam:[-.9,1.0,3.9,.05,.68,.3,40],ents:[X('ghe',.75,0,.5,1),X('ghe',-.4,0,.62,1,{},{a:t=>({x:lerp(-1.1,-.12,eo(t/1))})}),you(-.75,.7,{...RUG,look:[.7,.5],lean:.1,handL:[10,20],handR:[50,20],frontR:1},{a:t=>({x:lerp(-1.6,-.6,eo(t/1)),y:step(t,8),p:walk(t,8)})})],sfx:[['slide',.05,.9],['slide',.55,.9]]}],
['W11',3,{...KN,on:(u,t)=>{const k=back((t-.05)/.55);u.tent.scale.set(1,Math.max(.02,k),1);u.tent.userData.pl.intensity=3.2*cl(k);},cam:[-.9,1.0,3.9,.05,.68,.3,40],ents:[you(-1.05,.95,{mood:'open',mouth:'smile',turn:.3,look:[.9,-.5],handR:[60,-60],modeR:'open',frontR:1})],sfx:[['cloth',.05,1],['whoosh',.05,.7]]}],
['W11',6,{...KN,cam:[-.35,1.55,2.1,-.75,1.22,.3,34],blur:3,ents:[you(-1.12,.75,{mood:'happy',mouth:'smile',turn:.3,look:[.8,-.4],handR:[52,-62],frontR:1})],sfx:[.05,.22,.39,.56,.73,.9].map(t=>['pop',t,.6])}],
['W12',0,{...KN,cam:[1.3,1.15,4.5,.4,.85,.5,40],ents:[you(-.35,1.05,{mood:'happy',mouth:'smile',turn:.35,look:[.9,-.3],handL:[-6,10],handR:[6,10],frontL:1,frontR:1}),na(22,1.6,.35,{...nalX,mood:'open',turn:-.3,look:[-.8,.3],...quilt2,holdL:null,gripL:0})]}],
['W12','+0',{...cuNa(22,1.6,.35,{mood:'open',mouth:'flat',look:[-.8,.3],turn:-.3},{night:1,d:1.7,dx:-.3}),sfx:[['silence',0,1]]}],
['W13',0,cuNa(22,1.6,.35,{mood:'tender',mouth:'wobble',look:[-.3,.8],turn:-.2},{night:1,d:1.7,dx:-.3})],
['W14',0,cu('khach','you',-.35,1.05,0,{mood:'tender',eye:'open',lid:0,mouth:'smile',turn:.35,look:[.9,-.5]},{night:1,d:1.7,dx:.35})],
['W14',4,{...cu('khach','you',-.35,1.05,0,{mood:'sad',eye:'open',lid:.05,mouth:'o',turn:.3,brow:[-10,-.35],look:[.7,-.3]},{night:1,d:1.35,dx:.25,f:30}),sfx:[['silence',0,.6]]}],
['W14',7,{...KN,cam:[.7,1.0,4.1,.6,.95,.6,39],blur:2,ents:[you(-.35,1.05,{mood:'tender',eye:'open',lid:0,turn:.35,look:[.9,-.6],handR:[60,-20],modeR:'open',frontR:1}),na(22,1.6,.35,{mood:'open',mouth:'flat',turn:-.3,look:[-.8,.5]})]}],
['W14',11,cu('khach','you',-.35,1.05,0,{mood:'tender',eye:'open',lid:0,mouth:'smile',turn:.35,look:[.9,-.5]},{night:1,d:1.35,dx:.25,push:.15})],
['W15',0,cuNa(22,1.6,.35,{mood:'worry',mouth:'flat',look:[-.7,1],turn:-.3},{night:1,d:1.7,dx:-.3})],
['W15',5,{...KN,cam:[.05,.42,2.7,-.35,.16,1.05,30],cam2:[-.05,.36,2.35,-.35,.16,1.05,29],ease:'lin',blur:4,fg:false,ents:[X('feet',-.35,0,1.05,1.05,{y:0})],sfx:[['silence',.1,1]]}],
['W15','+0',cuNa(22,1.6,.35,{mood:'tender',mouth:'smile',look:[-.7,.4],turn:-.3},{night:1,d:1.6,dx:-.3,push:.2})],
];
