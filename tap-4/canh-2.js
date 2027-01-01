// Lớp học, sân nhà ông bà, tối anh bé em lớn, và bức tranh trong vở.
import {P} from '/props.js';
import {OUT,SPEC,drawChar} from '/characters.js';
import {cl,lerp,eo,back,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,cu,kids,dadCall,phoneFrame,paperBg,txt} from '/dung-canh.js';
import {inset} from '/tap-2/do-dung.js';
import {K,KN,nho,q,co,ck,lo,ngoi,quy,chay,song,gat,phut,bitTai,bitMieng,trum,gamTu,tuHop,matTo,trang,nguech} from '/tap/do-dung.js';
const Y={set:'yard'},L5={set:'classroom'};
const gian={mood:'angry',brow:[6,.5]};
// ---- hộp bút trên bàn đầu, máy nhìn từ phía bảng xuống lớp (x tăng dần sang trái màn hình)
const BY=.752,BZ=.5,lop=(p={})=>kids({mood:'open',mouth:'flat',look:[0,.2],...p}).filter(e=>e.c!=='bao');
const baoL=(p={},o={})=>C('bao',.35,1.25,{noLegs:1,mood:'neutral',look:[-.4,.5],...p},{y:.1,...o}),manh=(p={},o={})=>C('manh',-.45,1.25,{noLegs:1,mood:'neutral',look:[.4,.5],...p},{y:.1,mute:1,...o});
const hopL=(o={},x=0)=>X('hopsau',x,BY,BZ+.04,.19,o),hopLT=(x=0,e={})=>X('hoptruoc',x,BY,BZ-.05,.19,{},e),yL=(k,p={},o={})=>q('you',0,BZ,k,p,{y:BY+.03,...o});
const VAO={...L5,cam:[.15,1.3,-1.35,0,.98,.9,42],fg:false};
const canHop=(p,o={},e={})=>({...L5,fg:false,blur:4,cam:[.06,BY+.2,BZ-.62,0,BY+.13,BZ,32],ents:[hopL(o.nap||{}),yL(.125,p,e),hopLT(),...(o.more||[])],...(o.s||{})});
const coL=(p={},o={})=>C('co',-.9,-2.1,{mood:'neutral',mouth:'smallsmile',look:[.3,.2],...p},{y:.1,...o});
export const D=[
['D1',0,{...L5,cam:[.6,1.5,1.2,-.4,1.35,-2.4,46],ents:[coL({handR:[30,20],holdR:c=>{c.scale(.5,.5);P.clip(c);},frontR:1})],sfx:[['bell',0,.7]]}],
['D1',7,{...VAO,ents:[baoL({mood:'worry'}),manh(),...lop(),hopL(),yL(.125,{mood:'deadpan',look:[0,-.3]}),hopLT()]}],
['D1',10,canHop({mood:'smug',mouth:'smirk',handL:[-34,-22],handR:[34,-22],bendL:-1.6,bendR:1.6},{s:{sfx:[['shine',.3,.5]]}})],
['D2',0,cu('classroom','co',-.9,-2.1,.1,{mood:'open',turn:.2,look:[.5,.2]},{d:1.8})],
['D3',0,{...L5,fg:false,cam:[.1,1.2,-.7,.22,1.0,1.1,40],ents:[baoL({mood:'open',look:[0,-.3],handL:[-22,-70],modeL:'open'}),hopL(),yL(.125,{mood:'shock',look:[.8,-.6],turn:.3}),hopLT()]}],
['D4',0,{flat:tuHop({mood:'shock',eye:'open',lid:0,mouth:'o'},{s0:2.2,s1:2.7,y:t=>420*(1-eo(t/.6))}),sfx:[['gasp',.1,.6]]}],
['D5',0,canHop({mood:'worry',mouth:'flat',look:[0,-1],handL:[14,30],handR:[-14,30],frontL:1,frontR:1})],
['D6',0,{...L5,fg:false,cam:[-.2,1.15,-.85,-.22,.98,.8,44],ents:[baoL({look:[-.6,.6]}),C('co',-.66,.72,{noLegs:1,mood:'open',mouth:'flat',turn:.35,look:[.8,.8],handL:[-10,40]},{a:t=>({y:lerp(.12,-.22,eo((t-.3)/1.2)),p:{lean:.3*eo((t-.3)/1.2)}})}),hopL(),yL(.125,{mood:'worry',turn:-.2,look:[-.5,-.8]}),hopLT()],sfx:[['cloth',.4,.5]]}],
['D6',12,{flat:tuHop({mood:'tender',mouth:'smallsmile'},{s0:2.7,s1:2.85}),sfx:[['heart',.3,.5]]}],
['D7',0,canHop({mood:'worry',eye:'closed',mouth:'wobble',...bitTai},{},{a:t=>({p:{tilt:Math.sin(t*18)*.025}})})],
['D7',12,{...Y,cam:[1.9,1.25,1.7,1.1,1.05,-.5,40],ents:[X('cong',2.1,0,-1.0,1),C('me',1.0,-.5,{...gian,talk:.85,turn:-.4,look:[-.8,0],handL:[-40,-46],modeL:'open'},{mute:1})],fx:[nho,...gat(.6)],sfx:[['thunder',0,.35]]}],
['D8',0,{flat:tuHop({mood:'tender',mouth:'smallsmile'},{s0:2.85,s1:2.95}),sfx:[['silence',0,1]]}],
['D9',0,canHop({mood:'open',mouth:'flat',look:[0,-.9]},{},{a:t=>{const u=eo((t-.15)/.5);return{p:{handL:[lerp(-34,-20,u),lerp(-42,40,u)],handR:[lerp(34,20,u),lerp(-42,40,u)],frontL:1,frontR:1}};}})],
['D9',4,canHop({mood:'tender',eye:'open',lid:.1,mouth:'flat',look:[.1,-.9]},{s:{cam2:[.04,BY+.17,BZ-.45,0,BY+.15,BZ,30],ease:'lin',sfx:[['note',.1,.5]]}})],
['D10',0,canHop({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[0,.8]})],
['D11',0,{flat:tuHop({mood:'happy',eye:'open',lid:.15,mouth:'smile'},{s0:2.8,s1:2.9})}],
['D12',0,canHop({mood:'open',mouth:'o'},{s:{sfx:[['tick',.05,1],['creak',.3,.6]]}},{a:t=>({p:{squash:Math.sin(t*50)*.05*cl(t*2)}})})],
['D12',3,{...L5,fg:false,cam:[.1,BY+.32,BZ-1.05,0,BY+.17,BZ,36],shake:.03,ents:[X('hopsau',0,BY,BZ+.04,.19,{nap:1},{a:t=>({rot:t>.1?.12*Math.sin(t*20)*Math.exp(-t*3):0,y:BY+Math.max(0,Math.sin(cl(t/.45)*Math.PI))*.08})}),co('you',0,BZ,.125,.25,.08,{mood:'shock',...armsUp},{},{y:BY+.03}),hopLT()],fx:[boom('BẬT!',1440,250,150,.1)],sfx:[['pop',.08,1],['clonk',.2,.8]]}],
['D12',8,{...VAO,cam:[.05,1.2,-.85,0,.95,.8,40],ents:[baoL({mood:'shock'}),manh({mood:'open',mouth:'o'}),...lop({mood:'shock'}),hopL({nap:.3}),q('you',0,BZ-.02,.25,{noLegs:1,mood:'happy',mouth:'grin',handL:[-52,10],handR:[52,10],modeL:'open',modeR:'open'},{y:BY-.02}),hopLT(),X('feet',.0,BY+.02,BZ-.09,.2,{dai:40})]}],
['D13',0,{...L5,fg:false,cam:[.1,1.2,-.6,.25,1.0,1.1,40],ents:[baoL({mood:'angry',look:[0,-.3],handL:[-22,-70],modeL:'point'}),hopL({nap:.3}),q('you',0,BZ-.02,.25,{noLegs:1,mood:'smug',mouth:'smirk',look:[.7,-.4],turn:.3},{y:BY-.02}),hopLT()]}],
['D14',0,{...L5,fg:false,cam:[.1,BY+.28,BZ-.85,0,BY+.2,BZ,34],ents:[yL(.25,{mood:'happy',mouth:'smile',look:[0,.7]},{y:BY,a:t=>({p:{handL:[-40,20+Math.sin(t*4)*8],handR:[40,20-Math.sin(t*4)*8],modeL:'open',modeR:'open'}})}),hopL({nap:.3},.3),hopLT(.3)]}],
['D14',6,{...ck('classroom','you',0,BZ,.25,{mood:'suspicious',mouth:'flat',look:[.6,-.8],tilt:.1,handR:[-22,-20],frontR:1},{y:BY}),cam:[.05,BY+.27,BZ-.44,0,BY+.245,BZ,32],fg:false,sfx:[['hmm',.2,.7]]}],
];
// ---- sân nhà ông bà
const OX=.0,OZ=.3,baP=[-1.0,.05];
const ba=(p={},o={})=>C('ba',...baP,{...gian,turn:.35,look:[.8,.2],handR:[58,-34],frontR:1,holdR:c=>{c.save();c.scale(.36,.36);P.dede(c);P.dequai(c);c.restore();},...p},o);
const ongN=(p={},o={})=>C('ong',.25,-.12,{noLegs:1,mood:'neutral',look:[0,.6],handL:[-22,34],handR:[22,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(38,-4);P.paper(c);},...p},{y:.1,...o});
const gheO=X('ghe',.32,0,-.2,.86),leu=(o={},e={})=>X('paper',.25,.05,.1,1.15,o,e);
const baoY=(p={},o={},tp={})=>C('bao',1.35,.2,{mood:'worry',turn:-.35,look:[-.8,.2],handL:[8,34],frontL:1,...p},{a:t=>({p:{holdL:c=>{c.translate(14,42);c.scale(.62,.62);P.captui(c,{t,p:{mood:'worry',mouth:'flat',look:[-.7,0],...tp}});}}}),...o});
const SAN={...Y,cam:[.2,1.25,3.5,.1,.82,0,43]};
const depL=(x,z,k=.6)=>[X('dede',x,.03,z,k),X('dequai',x,.03,z+.02,k)];
const oB=(p={},o={})=>q('ong',OX,OZ+.02,.125,{mood:'neutral',look:[0,.9],...p},{y:.035,...o});
const baoN=(d,o={})=>({...Y,do:{bao:1},cam:[OX+.05,.32,OZ+d,OX,.1,OZ,36],...o});
export const E=[
['E1',0,{...Y,cam:[1.6,1.3,3.8,.9,.9,-.2,44],ents:[C('bao',2,.2,{mood:'happy',mouth:'smile',turn:-.3,look:[-.7,.1],handL:[8,34],frontL:1},{a:t=>({x:2.3-t*.38,y:step(t,6),p:{...walk(t,6),holdL:c=>{c.translate(14,42);c.scale(.62,.62);P.captui(c,{t,p:{mood:'happy',mouth:'smile',look:[-.5,-.5]}});}}})})],sfx:[['birds',0,.7]]}],
['E2',0,{...SAN,shake:.06,shakeDecay:1.2,ents:[gheO,ongN({mood:'shock',eye:'open',lid:0,mouth:'flat',look:[-.8,-.2]}),ba()],fx:[...gat(),song(-.9,1.1,.05)],sfx:[['sting',0,.5]]}],
['E2',5,{...cu('yard','ba',...baP,0,{...gian,turn:.3,look:[.7,.2]},{d:1.7,s:{shake:.04,shakeDecay:1}}),fx:gat()}],
['E3',0,{...Y,cam:[.5,1.0,2.4,.28,.6,-.1,40],ents:[gheO,co('ong',.25,-.12,1,.5,.05,{noLegs:1,mood:'shock'},{},{a:t=>({y:lerp(.4,-.02,cl((t-.25)/.3)**2)})}),leu({},{a:t=>({y:lerp(.75,.05,cl((t-.1)/.35)**2),rot:Math.sin(cl(t/.45)*3)*.2})})],sfx:[['pop',.05,.9],['paper',.3,1]]}],
['E3',5,{...Y,cam:[.4,.75,1.9,.25,.4,0,38],ents:[gheO,leu({h:.72})],sfx:[['silence',.1,1]]}],
['E4',0,{...SAN,cam:[-.1,1.15,3.0,-.35,.8,0,42],ents:[gheO,leu({h:.72}),ba({mood:'shock',eye:'open',lid:0,look:[.6,.6]},{a:t=>({p:{turn:Math.sin(t*4)*.5,look:[Math.sin(t*4),.5]}})})]}],
['E5',0,{...Y,cam:[.35,.6,1.7,.25,.32,.1,38],ents:[gheO,leu({h:.72},{a:t=>({rot:Math.sin(t*26)*.05*cl(t*3),y:.05+Math.abs(Math.sin(t*13))*.02})})],sfx:[['paper',.05,.8],['paper',.4,.6]]}],
['E5',4,{...Y,cam:[.55,.75,2.2,.3,.45,0,40],ents:[X('ghe',.75,0,-.1,.8),leu({h:.72}),q('ong',-.05,.3,.5,{mood:'deadpan',look:[0,0]},{a:t=>({x:lerp(.25,-.08,eo(t/.6))})})],sfx:[['step',.1,.3],['step',.4,.3]]}],
['E6',0,{...cu('yard','ba',...baP,0,{mood:'shock',turn:.3,look:[.7,.8],...armsUp},{d:1.75,s:{shake:.05,shakeDecay:1.2}}),fx:[...gat(),song(-.9,1.15,.05)]}],
['E7',0,{...SAN,cam:[-.2,1.0,2.6,-.4,.7,.1,42],ents:[ba({mood:'worry',mouth:'wobble',look:[.7,.8],handL:[-30,-20]}),q('ong',-.05,.3,.5,{mood:'deadpan',look:[-.6,-.6]})]}],
['E7',7,{...Y,...lo(-.05,.36,1.6,{z:.3}),ents:[co('ong',-.05,.3,.5,.25,.35,{mood:'deadpan',look:[0,0]},{squash:0})],fx:[phut(1420,300,.35)],sfx:[['pop',.35,1]]}],
['E8',0,{...Y,cam:[1.0,1.05,2.0,1.3,.8,.2,40],ents:[baoY({mood:'shock',eye:'open',lid:0,mouth:'o',handR:[30,-60],modeR:'open'})]}],
['E9',0,{...cu('yard','ba',...baP,0,{...gian,turn:.35,look:[.8,.1],...hips},{d:1.7,s:{shake:.05,shakeDecay:1.2}}),fx:[...gat(),song(-.9,1.15,.05)]}],
['E10',0,{...Y,...lo(.0,.09,.62,{z:.3,dy:.35}),ents:[X('dede',0,.03,.28,.42),co('ong',.02,.3,.25,.125,.1,{rot:-1.45,mood:'deadpan',look:[0,0]},{},{y:.0,noShadow:1}),X('dequai',0,.03,.33,.42)],fx:[phut(1450,270,.1)],sfx:[['pop',.1,1],['crickets',.7,.7]]}],
['E11',0,cu('yard','ba',...baP,0,{mood:'worry',mouth:'flat',turn:.3,look:[.6,.5]},{d:1.8,push:.1})],
['E11',8,{...SAN,ents:[ba({mood:'worry',look:[.7,.7]}),...depL(.1,.3,.42),q('ong',.12,.32,.125,{rot:-1.45,mood:'deadpan'},{y:0,noShadow:1}),baoY()]}],
['E11',13,{flat:(g,t,T)=>{paperBg(g,'#ffe0d2','#f7b49a');for(let i=0;i<4;i++){const u=t*1.3-i*.2;if(u<0||u>1.4)continue;g.globalAlpha=cl(1.4-u)*.8;g.lineWidth=30-u*12;g.strokeStyle='#ff6046';g.beginPath();g.arc(250,520,120+u*1150,-.6,.6);g.stroke();}g.globalAlpha=1;const s=t<1?1:lerp(1,.38,back((t-1)/.3));g.save();g.translate(1230,960);g.scale(3.1*s,3.1*s);drawChar(g,'you',{mood:'shock',turn:-.3,look:[-.7,-.1],...(t>.45?armsUp:{})},t);g.restore();},sfx:[['whoosh',.1,.6],['heart',.5,.8],['pop',1.0,1]]}],
['E12',0,{...Y,cam:[1.05,.85,1.25,1.3,.7,.2,38],ents:[baoY({look:[-.8,.4]},{},{mood:'worry',look:[-.8,-.6]})]}],
['E12',11,cu('yard','ba',...baP,0,{mood:'shock',turn:.3,look:[.8,.3]},{d:1.6,a:t=>({p:{mouth:'o',squash:-.06*cl((t-.4)/.5)}}),s:{sfx:[['inhale',.4,.9]]}})],
['E13',0,cu('yard','ba',...baP,0,{mood:'shock',turn:.2,look:[.7,.3],...bitMieng('ba')},{d:1.7,s:{sfx:[['clonk',.02,.4],['silence',.4,1]]}})],
['E14',0,{...Y,cam:[.75,.95,2.2,.75,.7,.2,42],ents:[ngoi('ba',.35,.25,1,{mood:'worry',turn:.35,look:[.8,.1],handR:[44,20],modeR:'open',frontR:1}),baoY({look:[-.8,.4]},{},{mood:'open',mouth:'flat',look:[-.8,.1]})]}],
['E15',0,baoN(.8,{ents:[oB({look:[0,1],...{handL:[16,40],handR:[-16,40]}})]})],
['E15',3,baoN(.95,{ents:[oB({mood:'neutral',look:[.4,1]},{a:t=>({x:-.38+t*.24,z:.2,y:.035+step(t,6)*.3,p:walk(t,6)})})],sfx:[['step',.2,.25],['step',.7,.25],['step',1.2,.25]]})],
['E16',0,{...Y,do:{bao:1},cam:[.05,.17,.62,0,.145,.3,32],ents:[oB({mood:'happy',eye:'open',lid:.2,look:[0,1]})]}],
['E17',0,{...Y,do:{bao:1},cam:[.05,.17,.62,0,.145,.3,32],ents:[oB({},{a:t=>({p:{look:[lerp(0,.7,eo((t-.3)/.4)),lerp(1,-.6,eo((t-.3)/.4))],turn:.3*eo((t-.3)/.4)}})})]}],
['E18',0,{...Y,do:{bao:1},cam:[.16,.2,.85,.1,.14,.3,38],ents:[oB({mood:'open',turn:.3,look:[.7,-.2]}),q('you',.3,.34,.25,{mood:'neutral',turn:-.3,look:[-.7,.5]},{y:.035})]}],
['E19',0,{...cu('yard','you',.3,.34,.035,{mood:'suspicious',mouth:'flat',turn:-.2,look:[-.7,.4]},{}),...ck('yard','you',.3,.34,.25,{mood:'suspicious',mouth:'flat',turn:-.2,look:[-.7,.5]},{y:.035}),sfx:[['note',.1,.5]]}],
['E20',0,ck('yard','you',.3,.34,.25,{mood:'open',turn:-.25,look:[-.7,.5],handL:[-14,-40],handR:[14,-40],frontL:1,frontR:1},{y:.035,s:{fx:[song(.3,.27,.34,'255,255,255',0,2)]}})],
['E21',0,{...Y,do:{bao:1},cam:[.05,.17,.62,0,.145,.3,32],ents:[oB({mood:'happy',eye:'open',lid:.3,turn:.25,look:[.6,-.2]},{a:t=>({p:{tilt:Math.sin(t*4)*.05}})})]}],
['E22',0,cu('yard','ba',...baP,0,{mood:'neutral',mouth:'flat',turn:.1,look:[.3,.9],handR:[20,6],frontR:1,holdR:c=>{c.scale(.36,.36);P.dede(c);P.dequai(c);}},{d:1.8})],
['E22',5,cu('yard','ba',...baP,0,{mood:'sad',eye:'open',lid:.2,mouth:'flat',turn:.25,look:[.7,.6]},{d:1.55,push:.2,s:{sfx:[['note',.1,.7]]}})],
['E23',0,{...Y,do:{bao:1},cam:[.1,.9,2.4,-.1,.5,.1,40],ents:[C('ba',-.45,.1,{mood:'tender',mouth:'flat',turn:.3,look:[.6,.9]},{a:t=>({y:-.36*eo((t-.1)/.8),p:{noLegs:t>.4?1:0,lean:.18*eo((t-.7)/.7)}})}),oB({mood:'neutral',turn:-.3,look:[-.6,-.6]})],sfx:[['cloth',.3,.6]]}],
['E24',0,{...Y,do:{bao:1},cam:[.12,.4,1.35,-.12,.36,.2,42],cam2:[.1,.36,1.15,-.12,.34,.2,42],ease:'lin',ents:[C('ba',-.38,.12,{noLegs:1,mood:'tender',mouth:'smallsmile',turn:.35,look:[.7,.9],lean:.22},{y:-.62}),oB({mood:'open',turn:-.3,look:[-.6,-.8]})],sfx:[['silence',0,1]]}],
['E25',0,{...Y,do:{bao:1},...lo(0,.17,.75,{z:.3}),ents:[co('ong',0,.32,.125,.25,.2,{mood:'open',look:[-.4,-.6]},{},{y:.035})],sfx:[['ding',.2,.9]]}],
['E25',5,{...Y,cam:[.1,.95,1.75,-.35,.72,.1,40],ents:[C('ba',-.45,.1,{noLegs:1,mood:'shock',turn:.3,look:[.6,.9]},{y:-.36})]}],
['E26',0,ck('yard','you',.6,.34,.25,{mood:'shock',eye:'open',lid:0,mouth:'o',tuftUp:.8,look:[-.4,-.4],handR:[22,-60],modeR:'point'},{y:.035,s:{sfx:[['shine',0,1]]}})],
['E26',3,{flat:(g,t,T,x)=>{tuHop({mood:'tender',mouth:'smile',talk:0},{s0:2.8,s1:2.95})(g,t,T,x);g.setTransform(1,0,0,1,0,0);nho(g);},sfx:[['note',.1,.5]]}],
['E27',0,{...Y,do:{bao:1},...lo(0,.36,1.45,{z:.3}),ents:[co('ong',0,.32,.5,.25,.5,{mood:'shock',look:[-.3,-.3]},{mood:'sad'},{y:.035})],fx:[(g,t)=>{gat(.7)[0](g,t);}],sfx:[['pop',.5,.8]]}],
['E27',12,{...Y,do:{bao:1},...lo(0,.36,1.45,{z:.3}),ents:[co('ong',0,.32,.25,.5,.7,{mood:'open',look:[-.3,-.3]},{mood:'happy',mouth:'smile'},{y:.035})],sfx:[['ding',.7,1],['softrise',.4,.6]]}],
['E28',0,{...Y,cam:[.1,.8,2.2,-.15,.55,.1,42],ents:[C('ba',-.55,.1,{noLegs:1,mood:'worry',mouth:'flat',turn:.35,look:[.8,.4],lean:.12},{y:-.36}),co('ong',.15,.3,.25,.5,.75,{mood:'open',turn:-.3,look:[-.7,-.3]},{})],sfx:[['ding',.75,.9]]}],
['E29',0,{...Y,cam:[.15,1.0,2.7,-.15,.7,.1,42],ents:[C('ba',-.55,.1,{noLegs:1,mood:'happy',mouth:'smile',turn:.35,look:[.8,.0]},{y:-.36}),co('ong',.35,.1,.5,1,.1,{noLegs:1,mood:'happy',mouth:'smallsmile',turn:-.3,look:[-.7,0]},{},{a:t=>({y:lerp(-.18,-.36,cl(t/.4))})})],sfx:[['ding',.1,1],['pop',.1,.7]]}],
['E29',5,{...Y,cam:[.6,.95,1.75,.4,.78,.1,38],ents:[ngoi('ong',.35,.1,1,{mood:'deadpan',look:[-.5,0],...cross})],sfx:[['birds',0,.5]]}],
['E30',0,{...Y,cam:[.05,.95,2.2,-.1,.72,.1,42],ents:[ngoi('ba',-.55,.1,1,{mood:'suspicious',mouth:'smallsmile',turn:.35,look:[.8,0]}),ngoi('ong',.35,.1,1,{mood:'happy',eye:'open',lid:.3,mouth:'smile',turn:-.35,look:[-.8,0]})]}],
];
// ---- anh bé em lớn
const S0={...KN,cam:[.2,.85,2.2,.1,.48,.35,42]},yS=(x,p={},o={})=>q('you',x,.45,.25,p,o),naS=(x,p={},o={})=>quy('na',x,.3,1,{mood:'happy',mouth:'smile',turn:-.35,look:[-.7,.8],...p},o);
const CHUN={kd:.25};
export const FF=[
['F1',0,{...KN,...lo(0,.17,1.0),ents:[yS(0,{mood:'smug',mouth:'smirk',...hips})],sfx:[['crickets',0,.4]]}],
['F1',7,{...KN,cam:[.35,.55,1.35,.12,.36,.35,40],ents:[X('noi',.38,0,.2,1.1),X('plate',.42,.4,.18,.8,{n:0}),yS(-.05,{mood:'evil',turn:.3,look:[.7,-.6],handL:[-34,-22],handR:[34,-22],bendL:-1.6,bendR:1.6})],sfx:[['shine',.4,.5]]}],
['F2',0,{flat:gamTu({mood:'open',mouth:'smile'},{a:(t,T)=>({x:lerp(1500,820,t/T),p:{flip:1,...walk(t,8)}}),do:[['bi',560,880,2.2,{}],['bi',420,900,2.2,{col:'#ffb3c9',col2:'#d6336c'}],['bi',690,905,2.2,{col:'#c9f0a8',col2:'#3b9a6d'}]]}),sfx:[['step',.3,.4],['step',.9,.4],['step',1.5,.4],['step',2.1,.4]]}],
['F2',12,{...KN,...lo(0,.16,.95),ents:[yS(-.12,{mood:'grin',handR:[30,-20],modeR:'open'}),X('bi',.12,0,.5,.75),X('bi',.24,0,.44,.75,{col:'#ffb3c9',col2:'#d6336c'}),X('bi',.33,0,.52,.75,{col:'#c9f0a8',col2:'#3b9a6d'})],sfx:[['clink',.1,.8],['clink',.4,.7],['clink',.7,.6]]}],
['F2',18,{...KN,...lo(0,.2,1.05),ents:[yS(-.2,{mood:'suspicious',mouth:'frown',turn:.3,look:[.7,0],handR:[52,-6],frontR:1}),X('tat',.14,.02,.42,.42,{mui:1},{a:t=>({x:lerp(.5,.14,eo(t/.8)),o:{t,mui:1}})})],sfx:[['cloth',.1,.8],['slide',.3,.5]]}],
['F3',0,{...KN,cam:[.15,.6,1.8,.05,.4,.3,42],ents:[quy('na',.35,.2,1,{mood:'worry',mouth:'wobble',turn:-.3,look:[-.6,.9],handL:[34,-34],frontL:1}),X('tat',-.08,.02,.42,.42,{},{a:t=>({o:{t,mui:1}})}),yS(-.38,{mood:'happy',mouth:'grin',turn:.3})]}],
['F4',0,{...KN,cam:[-1.6,1.6,4.2,.2,.9,-.8,46],ents:[quy('na',.35,.3,1,{mood:'neutral'}),yS(-.05,{})],sfx:[['crickets',0,.8]]}],
['F4',5,{...S0,ents:[naS(.45),yS(-.1,{mood:'neutral',turn:.3,look:[.7,-.8]})]}],
['F4',12,{...KN,cam:[-.05,.1,1.35,.15,.42,.3,52],ents:[C('na',.35,.2,{mood:'smug',mouth:'smile',turn:-.2,look:[-.4,.7],...hips}),yS(-.12,{mood:'deadpan',turn:.35,look:[.8,-1]})],sfx:[['shine',.3,.8]]}],
['F5',0,{...KN,cam:[.2,.5,1.6,.12,.36,.3,44],ents:[naS(.42,{handL:[-40,56],frontL:1,holdL:c=>{c.rotate(.2);P.spoon(c);}}),yS(-.12,{mood:'open',mouth:'o',turn:.35,look:[.8,-.4]}),X('napchai',.06,.0,.5,.34)],sfx:[['exhale',.6,.6]]}],
['F6',0,{...KN,...lo(0,.15,.75),ents:[X('napchai',.09,0,.42,.4),yS(-.09,{mood:'happy',mouth:'grin',turn:.3,look:[.7,.6],handR:[40,14],frontR:1})],sfx:[['munch',.3,.6]]}],
['F6',8,{...KN,...lo(0,.15,.8),ents:[yS(0,{mood:'happy',eye:'closed',mouth:'smile',...trum})],sfx:[['cloth',.1,.7]]}],
['F7',0,{...KN,cam:[.15,.5,1.6,.13,.37,.3,42],ents:[naS(.35,{mood:'smug',mouth:'smirk'}),yS(-.12,{mood:'angry',turn:.35,look:[.8,-.8],...trum})]}],
['F8',0,{...S0,ents:[quy('na',.4,.3,1,{mood:'open',mouth:'smile',look:[-.1,.6],handR:[6,24],frontR:1,holdR:c=>{c.translate(0,-10);P.phone(c,{call:1});}}),yS(-.15,{mood:'open',turn:.3,look:[.8,-.5],...trum})],sfx:[['ring',0,.8]]}],
['F8',3,dadCall(0,0,{mood:'happy',mouth:'smile',look:[.2,0]},{fx:[inset('na',{mood:'happy',mouth:'smile',look:[-.3,0]},{y:560})],sfx:[['rumble',.1,.8],['fan',.6,.8]]})],
['F9',0,{...dadCall(0,0,{mood:'happy',mouth:'grin',handL:[-26,-52],frontL:1,modeL:'open'},{fx:[inset('na',{mood:'happy',mouth:'smile'},{y:560})],sfx:[['fan',0,.9],['fan',1.2,.9]]}),shake:.02,shakeDecay:.2}],
['F10',0,{...S0,ents:[quy('na',.4,.3,1,{mood:'happy',mouth:'smile',look:[-.1,.6],handR:[6,24],frontR:1,holdR:c=>{c.translate(0,-10);P.phone(c,{col:'#8fe0a6'});}}),yS(-.15,{mood:'neutral',mouth:'smile',turn:.3,look:[.8,-.5]})],fx:[song(.45,.5,.35,'255,214,90',0,3)]}],
['F10',12,{...KN,cam:[.15,.5,1.55,.12,.37,.3,42],ents:[naS(.36,{mood:'happy',mouth:'smile',turn:0,look:[0,0]}),yS(-.1,{mood:'happy',mouth:'smile'})],sfx:[['shine',.1,.5]]}],
['F11',0,dadCall(0,0,{mood:'open',mouth:'smile',turn:-.2,look:[-.4,.2]},{fx:[inset('na',{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[-.8,.8]},{y:560})]})],
['F12',0,ck('khach','you',-.1,.45,.25,{mood:'worry',mouth:'flat',look:[.6,-.4],turn:.2},{night:1,d:1.8})],
['F12',9,{...KN,...lo(.05,.2,.85),ents:[X('phone',.16,.2,.38,.92,{col:'#8fe0a6'}),yS(-.2,{mood:'grin',turn:.45,look:[.9,0]},{a:t=>({x:lerp(-.35,.02,eo((t-.2)/.9)),y:step(cl(t/1.1)*1.1,9)*.4,p:t<1.1?walk(t,9):{}})})],sfx:[['step',.3,.3],['step',.65,.3],['step',1,.3]]}],
['F13',0,{flat:(g,t,T,x)=>{matTo(g,t,T,x);g.setTransform(1,0,0,1,0,0);phoneFrame('Nhà ♥')(g,t);g.setTransform(1,0,0,1,0,0);inset('bo',{mood:'happy',mouth:'grin',talk:x.talkAt('bo',x.time)},{y:700,bg:'#b9b3a4'})(g,t);},sfx:[['heart',.8,.5]]}],
];
// ---- bức tranh trong vở
const VO=[0,.42],yV=(x,z,p={},o={})=>q('you',x,z,.25,p,{y:.036,...o}),chi=(x,z,r=0,e={})=>X('butto',x,.036,z,.19,{},{rot:r,...e});
const omChi=r=>({handR:[14,-6],handL:[34,18],frontL:1,frontR:1,holdR:c=>{c.rotate(r);c.translate(0,150);c.scale(.76,.76);P.butto(c);}});
const naV=(p={},o={},k=1)=>quy('na',.62,.18,k,{mood:'neutral',mouth:'smallsmile',turn:-.35,look:[-.7,.9],...p},o),mau={handL:[-34,58],frontL:1,holdL:c=>P.butmau(c,{r:-.5})};
const GG={...KN,do:{vo:1},cam:[.25,.75,1.75,.12,.3,.35,42]},GV={...GG,do:{vove:1}},GM={...GG,do:{vomo:1}};
export const GG1=[
['G1',0,{...GG,ents:[yV(-.12,.44,{mood:'open',mouth:'flat',look:[.2,.8]}),chi(-.36,.4,.25)],sfx:[['page',0,.7]]}],
['G2',0,{...KN,do:{vo:1},...lo(-.05,.2,.95),ents:[yV(-.05,.46,{mood:'sweat',lean:.1},{a:t=>({y:.036+Math.abs(Math.sin(t*7))*.008,p:{...omChi(.35+Math.sin(t*5)*.08),...walk(t,7),tilt:Math.sin(t*7)*.05}})})],sfx:[['creak',.1,.6],['creak',.8,.6]]}],
['G2',8,{...KN,do:{vo:1},cam:[.05,.9,1.2,-.05,.12,.35,42],ents:[yV(-.14,.3,{mood:'sweat'},{a:(t,T)=>{const u=cl(t/T),a=u<.35?u/.35:1,b=cl((u-.35)/.65);return{x:-.16+.15*a-.1*b,z:.3+.24*b,y:.036+step(t,13)*.3,p:{...omChi(.4),...walk(t,13)}};}})],sfx:[['scribble',.1,.9],['scribble',1.0,.9]]}],
['G3',0,{...KN,do:{vo:1},...lo(0,.1,.8,{dy:.45}),ents:[q('you',.06,.44,.25,{rot:1.5,mood:'tired',mouth:'o',handL:[-60,10],handR:[60,10],modeL:'open',modeR:'open'},{y:-.02,noShadow:1,a:t=>({p:{squash:Math.sin(t*6)*.04}})}),chi(-.25,.4,1.45)],sfx:[['thud',.35,.8],['exhale',.8,.9]]}],
['G3',9,{...GG,ents:[q('you',-.15,.44,.25,{rot:1.5,mood:'closed',mouth:'smallsmile'},{y:-.02,noShadow:1}),naV({...mau},{a:t=>({p:{handL:[-34+Math.sin(t*11)*12,58+Math.cos(t*9)*4]}})})],sfx:[['scribble',.1,.6]]}],
['G3',13,{flat:nguech,sfx:[['scribble',.05,.7],['sting',.1,.6]]}],
['G4',0,{...KN,do:{vomo:1},cam:[-.02,.16,.92,-.1,.3,.42,40],dutch:.08,shake:.05,shakeDecay:1.4,ents:[yV(-.1,.44,{...gian,turn:.4,look:[.8,-.4],handR:[60,-26],modeR:'point',frontR:1})],fx:[...gat(),song(-.1,.28,.44)],sfx:[['sting',0,.5]]}],
['G5',0,ck('khach','you',-.1,.44,.25,{mood:'suspicious',mouth:'o',look:[.3,0],handL:[34,-20],frontL:1},{y:.036,night:1,d:1.8,s:{do:{vomo:1}}})],
['G5',5,{...KN,do:{vomo:1},...lo(-.1,.17,.95),ents:[yV(-.1,.44,{mood:'worry'},{a:t=>({p:{talk:.3+.3*Math.sin(t*13)}})})],fx:[song(-.1,.28,.44,'255,255,255',0,2)],sfx:[['crickets',.1,.9]]}],
['G5',13,{...KN,do:{vomo:1},...lo(-.1,.22,.85),shake:.05,shakeDecay:.8,ents:[yV(-.1,.44,{...gian},{a:t=>({p:{talk:.7}})})],fx:[...gat(),song(-.1,.28,.44)],sfx:[['thunder',.2,.6]]}],
['G6',0,{...GM,cam:[.6,.75,2.1,.45,.42,.25,42],ents:[co('na',.55,.25,1,.5,.1,{mood:'shock',turn:-.3,look:[-.7,.6],...mau},{}),],fx:[phut(1420,260,.1)],sfx:[['pop',.1,1]]}],
['G6',5,{...KN,...lo(.45,.05,.55,{dy:.3}),ents:[X('butmau',.45,.05,.42,.9,{},{a:t=>({y:.05+Math.max(0,.4-t*t*4),rot:t*5*(t<.32?1:0)+(t>=.32?1.6:0)})})],sfx:[['clink',.32,.8],['silence',.6,1]]}],
['G7',0,ck('khach','na',.55,.25,.5,{mood:'sad',eye:'open',lid:.1,mouth:'wobble',turn:-.25,look:[-.7,.5]},{night:1,d:1.8})],
['G8',0,{...KN,do:{vomo:1},cam:[-.02,.18,.85,-.1,.29,.42,38],shake:.06,shakeDecay:1.3,ents:[yV(-.1,.44,{...gian,turn:.4,look:[.8,-.2],...armsUp})],fx:[...gat(),song(-.1,.28,.44)]}],
['G9',0,{...GM,cam:[.3,.5,1.5,.12,.22,.35,40],ents:[yV(-.12,.44,{mood:'angry',turn:-.45,look:[-.9,0],...cross}),q('na',.5,.25,.25,{mood:'sad',eye:'open',mouth:'flat',look:[-.6,.6]})]}],
['G10',0,{...KN,do:{vomo:1},...lo(-.12,.24,.62),ents:[yV(-.12,.44,{mood:'angry',eye:'open',turn:-.45,look:[-.9,0],...cross}),]}],
['G10',3,{...KN,do:{vomo:1},...lo(-.12,.24,.55),ents:[yV(-.12,.44,{mood:'suspicious',mouth:'flat',turn:-.35,...cross},{a:t=>({p:{look:[lerp(-.9,.9,eo((t-.5)/.4)),0]}})})],sfx:[['paper',.1,.8],['paper',.6,.6],['silence',1.5,1]]}],
['G11',0,{...GM,cam:[.35,.5,1.45,.2,.2,.35,42],ents:[yV(-.12,.44,{mood:'worry',mouth:'flat',look:[.8,0]},{a:t=>({p:{turn:lerp(-.45,.45,eo(t/.4))}})}),X('butmau',.45,.05,.42,.9,{r:1.6})],sfx:[['crickets',.3,.9]]}],
['G12',0,{...KN,do:{vove:1},cam:[-.25,.72,1.05,.05,.05,.4,42],ents:[yV(-.2,.55,{mood:'neutral',mouth:'flat',turn:.35,look:[.7,.9]})]}],
['G13',0,{flat:trang({k0:1.25,k1:1.32,x:260,y:60}),sfx:[['page',0,.5]]}],
['G13',7,{flat:trang({k0:1.1,k1:1.4,x:-300,y:0}),sfx:[['note',.2,.6]]}],
['G13',21,{...ck('khach','you',-.2,.55,.25,{mood:'sad',eye:'open',lid:.1,mouth:'flat',turn:.3,look:[.6,.9]},{y:.036,night:1,d:1.7,push:.12,s:{do:{vove:1}}})}],
['G14',0,{flat:trang({k0:1.9,k1:2.05,x:-340,y:-370}),sfx:[['note',.8,.7]]}],
['G15',0,ck('khach','you',-.2,.55,.25,{mood:'sad',mouth:'wobble',tear:.7,look:[0,.9]},{y:.036,night:1,d:1.5,push:.18,s:{do:{vove:1},sfx:[['heart',.2,.6]]}})],
];
