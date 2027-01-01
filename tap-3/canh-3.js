// The day-long call, Na's question, the last finger, the shirt that was never washed, the closing.
import {P} from '/props.js';
import {cl,lerp,eo,rise,C,X,boom,fade,walk,step,bob,hold2,foam,passers} from '/dung-canh.js';
;
import {nam2,BN as BD} from '/tap/canh-2.js';
import {K,KN,tien,tay,doi,lung,cap,cY,cM,mayDinh,nghe,dorm,omAo1,up1,upT,omT,upMat,ngon,cua,nho,haiNoi,dongHo,haiCua,banDai,goCua,lich,vachDem,phongTro,WC,cuaWC,MAM} from '/tap/do-dung.js';
const XM={set:'workshop'};
const meX=(p={},o={})=>C('me',-.62,-.35,{mood:'tired',mouth:'flat',turn:.2,look:[.6,.5],...mayDinh(-1,{day:1,dai:265}),...p},o);
const LAN={set:'dorm'};
const mu=c=>{c.beginPath();c.ellipse(0,-34,92,20,0,0,7);c.lineWidth=11;c.strokeStyle='#2b1740';c.stroke();c.fillStyle='#ffd23f';c.fill();c.beginPath();c.arc(0,-36,70,Math.PI,0);c.closePath();c.stroke();c.fill();};
const tho=(c,x,p)=>C(c,x,.12,{onHead:mu,...p});
const MAY=X('maykhau',-3.15,0,-.35,.95,{},{over:1});
const may=run=>({...MAY,a:t=>({o:{t,run:typeof run==='function'?run(t):run}})});
const meM=(p={},o={})=>C('me',-2.5,-1.0,{mood:'tired',mouth:'flat',turn:.4,look:[.8,.3],...mayDinh(-1),...p},o);
export const CC=[
['C6',0,{...XM,cam:[-1.0,1.6,3.2,-.3,1.2,-.6,42],ents:[meX()],sfx:[['drawer',0,.3]]}],
['C6',5,{...XM,cam:[-.75,1.34,1.35,-.62,1.18,-.35,33],blur:3,ents:[meX({mood:'deadpan',look:[-.7,.3]})],sfx:[['silence',0,1]]}],
['C6',11,{...XM,cam:[-1.0,1.25,1.9,-.8,1.12,-.35,40],cam2:[-1.0,.6,1.9,-.8,.38,-.35,40],ents:[meX()],sfx:[['slide',.2,.5]]}],
['C7',0,dorm({mood:'tired',mouth:'flat',look:[.6,.4],...mayDinh(1,{day:1})},{night:0,cam:[1.0,1.45,2.6,.15,1.02,-.6,42],blur:0,sfx:[['clonk',.3,.6],['clonk',.8,.6]]})],
['C7',3,{...LAN,cam:[.55,1.4,3.1,.42,1.05,.1,42],ents:[C('bo',-.35,.1,{mood:'sweat',look:[.7,.1],...mayDinh(1)}),tho('khach',.55,{turn:-.35,look:[-.8,0],mood:'happy',mouth:'smile'}),tho('chu',1.25,{turn:-.35,look:[-.8,-.1],mood:'tender',mouth:'smile'})]}],
['C7',14,{...LAN,cam:[.9,1.35,2.1,.8,1.18,.1,40],blur:3,ents:[C('bo',-.35,.1,{mood:'worry',...mayDinh(1)}),tho('khach',.55,{turn:-.35,look:[-.8,0],mood:'happy',mouth:'grin',handL:[-46,-26],modeL:'thumb',frontL:1}),tho('chu',1.25,{turn:-.3,look:[-.8,-.1],mood:'happy',mouth:'smile',handL:[-44,-22],modeL:'thumb',frontL:1})],sfx:[['shine',.2,.5]]}],
['C2',0,{flat:dongHo,sfx:[['tick',.1,.6],['tick',1.1,.6]]}],
['C2',4,{flat:haiNoi({may:1,me:{look:[.5,.7]},bo:{look:[-.4,.7]}}),sfx:[['drawer',.1,.4],['clonk',.7,.4],['clonk',1.5,.4]]}],
['C8',0,{...XM,cam:[-.9,1.34,1.3,-.62,1.18,-.35,33],cam2:[-.85,1.32,1.05,-.62,1.18,-.35,33],ease:'lin',blur:3,ents:[meX({mood:'open',mouth:'flat',look:[-.8,.1],tilt:-.08})],sfx:[['clonk',.7,.7],['clonk',1.15,.7],['wind',1.6,.6]]}],
['C8',4,{flat:haiNoi({bo:{mood:'tired',mouth:'o',onHead:mayDinh(1,{day:1}).onHead,...hold2('noodles',{},22,20,16,.72)},me:{mood:'tender',mouth:'smallsmile',look:[.8,.2]}}),sfx:[['munch',.4,.9],['gulp',1.4,.7]]}],
['C9',0,{...LAN,cam:[.6,1.36,1.35,.16,1.18,-.5,34],blur:3,ents:[C('bo',.2,-.5,{mood:'open',mouth:'flat',look:[.8,.1],tilt:.07,...mayDinh(1)})],sfx:[['drawer',.1,.5],['drawer',.6,.5],['drawer',1.1,.5]]}],
['C9',5,{...KN,cam:[-1.0,1.3,3.0,-2.6,.95,-.7,44],cam2:[-1.3,1.25,2.4,-2.6,.95,-.7,44],ease:'lin',ents:[meM(),may(1)],sfx:[['drawer',.3,.5],['drawer',.9,.5],['drawer',1.5,.5]]}],
['C9',13,{flat:haiNoi({night:1,may:1,me:{mood:'tired',look:[.5,.9]},bo:{mood:'sad',mouth:'flat',look:[-.6,.3]}}),sfx:[['drawer',.1,.5],['drawer',.6,.5],['drawer',1.1,.5],['crickets',.3,.5]]}],
['C10',0,{flat:haiNoi({night:1,may:0,me:{mood:'sad',mouth:'flat',look:[.8,.2]},bo:{mood:'sad',mouth:'flat',look:[-.8,.2]}}),sfx:[['crickets',.2,.7]]}],
['C10',5,{...dorm({mood:'sad',mouth:'flat',eye:'open',lid:.15,look:[-.5,.7],...mayDinh(1)},{cam:[1.0,1.45,2.3,.15,1.1,-.6,40],cam2:[.8,1.4,1.7,.16,1.13,-.5,38],ease:'lin'}),sfx:[['windlow',0,.5],['silence',.3,1]]}],
];
// ---- Monday night: Mum sews, the phone stuck to her cheek, the children stuck head to head in front of her
const hai=(a={},b={},o={})=>lung(-1.15,-.45,{mood:'worry',eye:'open',mouth:'flat',look:[.6,.2],turn:-.2,...a},{mood:'tender',mouth:'flat',look:[-.8,-.5],turn:-.35,tilt:-.05,...omAo1(),...b},o);
const CM=[-1.95,1.3,.7,-2.5,1.16,-1.0,31],CNa=[-.95,.9,1.35,-.78,.72,-.43,32],CY=[-1.7,1.15,1.25,-1.42,1.0,-.45,31],WD=[-1.2,.95,2.3,-1.75,.86,-.6,44];
export const M=[
['M15',0,{...KN,cam:[-.6,1.2,3.6,-1.6,.9,-.6,44],ents:[meM(),may(1),...hai({},{mood:'worry',mouth:'flat'},{a:{a:t=>({x:lerp(-.4,-1.44,eo(t/1.5)),y:t<1.4?step(t,8):0,p:t<1.4?walk(t,8):{}})},b:{a:t=>({x:lerp(.18,-.86,eo(t/1.5)),y:t<1.4?step(t+.2,8):0,p:t<1.4?walk(t+.2,8):{}})}})],sfx:[['drawer',.1,.5],['step',.3,.4],['step',.7,.4],['step',1.1,.4]]}],
['M2',0,{...KN,cam:CNa,blur:4,ents:hai()}],
['M16',0,{...KN,cam:CM,blur:4,ents:[meM({mood:'open',mouth:'smallsmile',brow:[-4,-.2]},{a:t=>({p:t>1.5?{mood:'sad',mouth:'flat',look:[.2,1]}:{}})})]}],
['M16',4,{...KN,cam:[-2.1,.42,1.0,-2.45,.18,-.4,34],blur:3,ents:[X('slippers',-2.45,0,-.4,.95,{},{a:t=>({o:{y:0,t}})})],sfx:[['silence',0,1]]}],
['M16',10,{...KN,cam:CM,blur:4,ents:[meM({mood:'sad',mouth:'smallsmile',look:[.6,.5]})]}],
['M4',0,{...KN,cam:CM,cam2:[-2.0,1.28,.5,-2.5,1.16,-1.0,31],ease:'lin',blur:4,ents:[meM({mood:'sad',look:[.6,.4]})],sfx:[['silence',0,1]]}],
['M5',0,{...KN,cam:CNa,blur:4,ents:hai({},{mood:'worry',eye:'open',look:[-.8,-.6]})}],
['M6',0,{...KN,cam:CM,blur:4,ents:[meM({mood:'open',mouth:'o',brow:[-5,-.2],look:[.8,.5]})]}],
['M7',0,{...KN,cam:CNa,cam2:[-.92,.88,1.05,-.78,.72,-.43,32],ease:'lin',blur:5,ents:hai({},{mood:'tender',look:[-.8,-.5]})}],
['M7','+0',{...KN,cam:WD,cam2:[-1.25,.95,2.1,-1.75,.86,-.6,44],ease:'lin',ents:[meM({mood:'open',brow:[-9,-.3]}),may(0),...hai()]}],
['M8',0,{...KN,cam:[-2.3,1.25,1.6,-2.95,.93,-.35,38],blur:3,ents:[meM({mood:'open',mouth:'flat',brow:[-9,-.3]}),may(t=>t<.5?1:0)],sfx:[['drawer',0,.6],['clonk',.5,.4]]}],
['M9',0,{...dorm({mood:'sad',mouth:'flat',eye:'open',look:[-.4,.6],...mayDinh(1)},{cam:[1.0,1.45,2.3,.15,1.1,-.6,40],cam2:[.75,1.38,1.6,.16,1.14,-.5,38],ease:'lin'}),sfx:[['windlow',0,.5]]}],
['M9',7,dorm({mood:'sad',mouth:'wobble',eye:'open',tear:.5,look:[0,.9],...mayDinh(1)},{cam:[.45,1.33,1.05,.17,1.22,-.5,31],blur:4})],
['M10',0,{...KN,cam:CNa,blur:4,ents:hai({},{mood:'tender',look:[-.6,.5]})}],
['M10',7,{set:'bedroom',cam:[-.5,1.15,.9,-1.35,.8,-1.3,38],cam2:[-.7,1.1,.4,-1.35,.8,-1.3,38],ease:'lin',ents:[X('bongao',-1.3,.56,-1.15,1.0)],fx:[nho],sfx:[['note',0,.5]]}],
['M10',12,{...KN,cam:CNa,blur:4,ents:hai({},{mood:'tender',mouth:'flat',look:[0,.8]})}],
['M11',0,{...KN,cam:[-.92,.88,1.15,-.78,.72,-.43,32],cam2:[-.9,.86,.9,-.78,.7,-.43,32],ease:'lin',blur:5,ents:hai({},{mood:'sad',tear:.4,mouth:'wobble',look:[0,.8]}),sfx:[['silence',0,1]]}],
['M17',0,{...KN,cam:[-1.2,1.0,1.9,-1.2,.86,-.45,36],ents:hai({mood:'closed',eye:'closed',mouth:'teeth',brow:[-6,-.4],turn:0},{mood:'sad',mouth:'flat',look:[0,.8]})}],
['M17',8,{...KN,cam:[-1.0,1.0,2.1,-1.15,.82,-.45,38],ents:hai({mood:'open',mouth:'flat',turn:-.05},{mood:'tender',mouth:'flat',look:[-.4,.5],turn:0},{a:{a:t=>({p:{tilt:lerp(.12,-.09,eo((t-.9)/.9)),look:[.7*cl((t-1.2)/.4),-.2]}})},b:{a:t=>({p:{tilt:lerp(-.15,.1,eo((t-.9)/.9))}})}}),sfx:[['softrise',.8,.5]]}],
['M18',0,{set:'yard',cam:[.4,1.15,2.9,-.05,.78,-.3,40],ents:[C('you',-.6,-.1,{mood:'evil',look:[.6,.6],frontR:1},{a:t=>({p:{handR:[70,-46],holdR:c=>{c.rotate(2.2+Math.sin(t*14)*.2);P.xaphong(c);}}})}),X('chau',.42,0,-.3,1.3,{},{a:t=>({o:{t}})})],fx:[foam(1290,520,1),nho],sfx:[['bubble',.1,.6]]}],
['M18',7,{set:'yard',cam:[.2,.85,2.0,0,.72,-.2,36],cam2:[.1,.85,1.4,0,.76,-.2,36],ease:'lin',ents:[C('na',0,-.2,{mood:'closed',eye:'closed',brow:[-6,-.4],...upMat()})],fx:[nho],sfx:[['inhale',.9,.8]]}],
['M18',16,{...KN,cam:[-1.65,1.13,.95,-1.42,1.0,-.45,30],cam2:[-1.62,1.12,.8,-1.42,1.0,-.45,30],ease:'lin',blur:5,ents:hai({mood:'sad',mouth:'flat',eye:'open',lid:.2,look:[.7,.5],turn:.1}),sfx:[['heart',.4,.6]]}],
];
const ap=(a={},b={},o={})=>lung(-1.15,-.45,{mood:'tender',mouth:'flat',turn:.15,look:[.8,.4],...a},{mood:'tender',mouth:'flat',turn:-.2,look:[-.7,-.4],...omAo1(),...b},o);
const D1=(n,a={},b={})=>doi(-1.15,-.45,n,.5,{mood:'tender',mouth:'smallsmile',turn:.15,look:[.7,.4],...a},{mood:'tender',mouth:'smallsmile',turn:-.15,look:[-.7,-.3],...omAo1(),...b});
const W2=[-1.0,1.0,2.35,-1.15,.8,-.45,38];
const meE=(p={},o={})=>C('me',-2.5,-.75,{mood:'sad',mouth:'flat',look:[.6,.4],...mayDinh(-1),...p},o);
// một chỗ dính rời ra: hai đứa xích xa nhau, chỗ còn dính thì vẫn dính
const khop=(gap,n,a,b,o)=>[0,1].map(i=>{const d=t=>doi(-1.15,-.45,gap+o.a(t),n===3?.58:.5,a,{...b,...omAo1()},{bend:n===3?-.4:-1})[i];return{...d(0),a:t=>{const q=d(t);return{x:q.x,p:q.p};}};});
const cam2ay=()=>({handL:[-44,-30],frontL:1,holdL:c=>{c.scale(.62,.86);P.phone(c,{col:'#8fe0a6'});}});
export const XX=[
['X1',0,{...KN,cam:CY,blur:4,ents:ap({mood:'worry',mouth:'flat',look:[.8,.4]}),sfx:[['silence',0,1]]}],
['X2',0,{...KN,cam:[-1.0,1.0,1.9,-1.15,.86,-.45,36],ents:ap({mood:'worry'},{mood:'open',mouth:'flat',look:[-.8,-.5]})}],
['X17',0,{...KN,cam:[-1.6,1.12,1.05,-1.42,1.0,-.45,30],blur:5,ents:ap({mood:'sad',look:[.8,.4]})}],
['X4',0,{...KN,cam:[-1.58,1.1,1.05,-1.42,1.0,-.45,30],cam2:[-1.56,1.09,.78,-1.42,.99,-.45,30],ease:'lin',blur:5,ents:ap({mood:'sad',look:[.8,.4]})}],
['X5',0,{...KN,cam:[-.95,.9,1.25,-.8,.72,-.43,32],blur:5,ents:ap({},{mood:'open',mouth:'o',look:[-.8,-.5]})}],
['X5',6,{...KN,cam:[-1.2,.38,1.1,-1.42,.16,-.4,32],blur:3,ents:[X('feet',-1.42,0,-.4,1.05,{},{a:t=>({o:{t,y:0}})})],sfx:[['silence',0,1]]}],
['X18',0,{...KN,cam:W2,ents:[...khop(.5,3,{mood:'open',mouth:'flat',look:[.7,.2]},{mood:'open',mouth:'flat',look:[-.7,-.2]},{a:t=>lerp(.0,.12,eo((t-.2)/.6))})],sfx:[['cloth',.2,.3]]}],
['X18',4,{...KN,cam:[-1.0,.95,1.8,-1.15,.72,-.45,36],ents:khop(.62,2,{mood:'open',mouth:'smallsmile',look:[.6,.5]},{mood:'neutral',mouth:'flat',look:[-.6,.4]},{a:t=>lerp(0,.12,eo((t-.2)/.6))})}],
['X18',8,{...KN,cam:[-1.0,.95,1.8,-1.15,.72,-.45,36],ents:khop(.74,1,{mood:'happy',mouth:'smile'},{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[-.5,.6]},{a:t=>lerp(0,.1,eo((t-.2)/.6))})}],
['X19',0,{flat:tien(ngon({calm:1,bg:['#3b2f5e','#6a4a78']}))}],
['X20',0,{...KN,cam:[-1.55,1.1,1.2,-1.42,.96,-.45,33],blur:4,ents:D1(.84,{mood:'open',mouth:'flat',brow:[-8,.15],look:[.7,.6]},{mood:'neutral',mouth:'flat',look:[-.6,.4]})}],
['X21',0,{...KN,cam:CNa,blur:4,ents:D1(.84,{},{mood:'sad',mouth:'flat',look:[-.8,-.3]})}],
['X22',0,{...KN,cam:[-1.0,1.15,2.8,-1.75,.95,-.6,43],ents:[meE({mood:'tender',mouth:'smallsmile'}),...D1(.84,{look:[-.6,-.5],turn:-.2},{look:[-.8,-.5]})]}],
['X22',6,{...KN,cam:[-2.05,1.34,.95,-2.5,1.18,-.75,32],blur:4,ents:[meE({mood:'sad',look:[-.7,.4],handL:tay('me',-2.5,0,'L',-2.83,1.04),frontL:1,bendL:-1})]}],
['X11',0,{...KN,cam:[-2.15,1.32,.85,-2.5,1.19,-.75,30],blur:5,ents:[meE({mood:'sad',look:[-.6,.5],handL:tay('me',-2.5,0,'L',-2.83,1.04),frontL:1,bendL:-1})]}],
['X23',0,{...KN,cam:[-2.2,1.3,.7,-2.5,1.19,-.75,29],cam2:[-2.25,1.28,.4,-2.5,1.19,-.75,28],ease:'lin',blur:6,ents:[meE({mood:'sad',tear:.6,look:[-.5,.6],handL:tay('me',-2.5,0,'L',-2.83,1.04),frontL:1,bendL:-1})]}],
['X23',7,{flat:tien(lich({dem:1,den:15}),.04),sfx:[['scribble',.2,.5]]}],
['X13',0,dorm({mood:'sad',mouth:'flat',tear:.5,look:[-.5,.5],...nghe('bo',1)},{cam:[.45,1.33,1.05,.17,1.22,-.5,31],blur:4})],
['X14',0,{flat:vachDem,sfx:[['scratch',.5,.35]]}],
['X24',0,{...KN,cam:[-2.05,1.34,.95,-2.5,1.18,-.75,32],blur:4,ents:[C('me',-2.5,-.75,{mood:'open',mouth:'smallsmile',look:[-.7,.2],...nghe('me',-1)},{a:t=>({p:t>.12?{...nghe('me',-1),handL:[-44,-34],onHead:undefined,holdL:c=>{c.scale(.62,.86);P.phone(c,{col:'#8fe0a6'});}}:{}})})],sfx:[['pop',.1,.8],['exhale',1.1,.5]]}],
['X24',7,{flat:haiNoi({night:1,may:0,tay:1,me:{mood:'tender',mouth:'smallsmile',look:[.7,.1]},bo:{mood:'tender',mouth:'smallsmile',look:[-.7,.1]}}),sfx:[['crickets',.2,.6]]}],
['X25',0,{...KN,cam:[-2.05,1.34,.95,-2.5,1.18,-.75,32],blur:4,ents:[meE({mood:'tender',mouth:'smallsmile',look:[-.6,.3],onHead:undefined,...cam2ay()})]}],
['X26',0,{...KN,cam:[-1.0,1.15,2.8,-1.75,.95,-.6,43],ents:[meE({mood:'tender',mouth:'smile',look:[-.4,.3],onHead:undefined,...cam2ay()}),...D1(.84,{look:[-.7,-.4],turn:-.2},{look:[-.8,-.4]})]}],
['X26',4,{flat:haiNoi({night:1,may:0,tay:1,me:{mood:'tender',mouth:'smile',look:[.7,.1]},bo:{mood:'tender',mouth:'smile',tear:.6,look:[-.7,.1]}}),sfx:[['heart',.4,.5]]}],
];
const gapL={handL:[-2,34],handR:[2,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(10,-14);c.scale(.95,.95);P.aobo(c);}};
const meY=(p={},o={})=>C('me',.95,.05,{mood:'tender',mouth:'wobble',float:.5,turn:-.3,look:[-.6,.8],...p},{a:bob(.72,.03,1.8),...o});
const BN={set:'bedroom',night:1};
const NAM={};
// Tuấn và Na bay cùng nhau, chung một ngón tay
const bay3=(ya,yb,a={},b={})=>{const M=t=>[-.02,.5+(ya(t)+yb(t))/2*.96],f=y=>.8*cl(y/.4);return[C('you',-.42,.48,{mood:'worry',mouth:'flat',tear:.6,look:[.8,0],turn:.2,...omT(),frontR:1,bendR:-1,...a},{a:t=>{const y=ya(t),m=M(t);return{y,p:{float:f(y),handR:tay('you',-.42,y,'R',...m)}};}}),C('na',.38,.5,{mood:'neutral',mouth:'smallsmile',look:[-.7,-.6],frontL:1,bendL:1,...b},{a:t=>{const y=yb(t),m=M(t);return{y,p:{float:f(y),handL:tay('na',.38,y,'L',...m)}};}})];};
const lung3=(a,b)=>bay3(t=>.92+Math.sin(t*2)*.03,t=>.62+Math.sin(t*2-.4)*.03,a,b),BAN=X('banmay',-1.75,0,.0,1.05);
export const YY=[
['Y1',0,{...KN,cam:[1.4,1.45,2.0,2.3,1.0,-1.5,42],ents:[C('me',2.25,-1.35,{mood:'tender',mouth:'flat',turn:.4,look:[.8,.2]},{a:t=>({p:{handR:[lerp(20,70,eo(t/.6)),lerp(40,10,eo(t/.6))],modeR:'open'}})})],sfx:[['creak',.1,.8],['drawer',.7,.7]]}],
['Y1',9,{...KN,cam:[1.7,1.2,.6,2.2,.98,-1.35,36],blur:3,ents:[C('me',2.2,-1.35,{mood:'tender',mouth:'smallsmile',look:[0,.9],...gapL})],sfx:[['cloth',.1,.6]]}],
['Y2',0,{...cM({mood:'worry',mouth:'smile',look:[-.7,.4],turn:-.2,...gapL},{x:.75,z:.05})}],
['Y14',0,{...KN,cam:[.2,1.15,3.7,0,1.05,.1,44],ents:[C('me',.95,.05,{mood:'sweat',mouth:'smile',float:.5,turn:-.3,look:[-.6,.6],...gapL},{a:t=>({y:rise(t,.05,0,.72,.7)})}),...cap({mood:'neutral',mouth:'smallsmile',look:[.8,-.8]},{mood:'open',mouth:'smallsmile',turn:.3,look:[.7,-.9]},NAM)],fx:[boom('+1 m',1690,250,130,.4)],sfx:[['slideup',.05,1]]}],
['Y14',5,{...KN,cam:[.5,1.1,3.0,.45,1.0,.3,44],ents:[meY({mood:'worry',mouth:'o',look:[-.6,.8]}),...cap({mood:'open',mouth:'o',look:[.8,-.6]},{mood:'open',mouth:'o',look:[.6,-.5],handR:[26,-46],modeR:'open',frontR:1},NAM),X('aobo',.75,1.4,.6,.95,{crumple:1},{over:1,a:t=>({x:lerp(.74,.6,cl(t/.7)),y:lerp(1.35,.42,cl(t/.7)**2),rot:t<.7?t*2.5:0})})],sfx:[['cloth',.65,.8]]}],
['Y4',0,{...KN,cam:[.5,.88,2.3,.34,.74,.5,37],cam2:[.45,.86,1.9,.34,.74,.5,37],ease:'lin',ents:cap({mood:'worry',mouth:'flat',look:[.8,.2],turn:.3},{mood:'closed',eye:'closed',brow:[-4,-.3],...up1()},NAM),sfx:[['inhale',.8,1]]}],
['Y4',8,{...KN,cam:[.35,1.1,3.4,.15,1.05,.3,46],cam2:[.3,1.08,3.0,.15,1.05,.3,46],ease:'lin',ents:[meY(),...cap({mood:'tender',mouth:'smallsmile',look:[.8,.1],turn:.3},{mood:'happy',mouth:'smile',tear:.8,...up1(.75,14)},NAM)],sfx:[['shine',.5,.5]]}],
['Y5',0,{...KN,cam:[.15,1.0,2.6,.0,.8,.5,38],ents:cap({mood:'open',mouth:'flat',turn:.35,look:[.7,.4]},{mood:'tender',mouth:'smile',tear:.6,turn:-.35,look:[-.8,-.3],handR:[-76,4],frontR:1,bendR:-.6,holdR:c=>{c.translate(-16,8);c.scale(.75,.75);P.aobo(c,{crumple:1});}},NAM),sfx:[['cloth',.2,.7]]}],
['Y5',5,{...KN,cam:[-.2,1.08,2.1,-.38,.98,.5,33],cam2:[-.25,1.06,1.8,-.38,.98,.5,33],ease:'lin',blur:4,ents:cap({mood:'closed',eye:'closed',brow:[-6,-.4],...upT()},{mood:'tender',mouth:'smallsmile',look:[-.8,-.4],turn:-.25},{...NAM,a:{a:t=>({p:t>1.5?{...omT(),mood:'sad',eye:'open',mouth:'wobble',tear:.7,look:[0,.7]}:{}})}}),sfx:[['inhale',.6,1],['silence',1.6,1]]}],
['Y6',0,{...KN,cam:[.5,.9,2.0,.34,.76,.5,33],blur:4,ents:cap({mood:'sad',tear:.6,look:[-.6,.3],turn:-.1,...omT()},{mood:'open',mouth:'o',turn:-.25,look:[-.8,-.5]},NAM)}],
['Y7',0,{...KN,cam:[-.2,1.05,1.9,-.38,.98,.5,32],blur:4,ents:cap({mood:'angry',mouth:'flat',tear:.7,eye:'open',brow:[-2,.3],turn:-.2,look:[-.8,-.3],...omT()},{mood:'suspicious',look:[-.8,-.4],turn:-.2},NAM)}],
['Y15',0,{...KN,cam:[.3,1.2,4.1,.2,1.15,.3,46],ents:[meY({mood:'tender',mouth:'smile',look:[-.8,0]}),...bay3(t=>rise(t,.15,0,.92,.7),t=>0)],fx:[boom('+1 m',420,300,130,.5)],sfx:[['slideup',.15,1]]}],
['Y15',6,{...KN,cam:[.3,1.2,4.1,.2,1.2,.3,46],ents:[meY({mood:'tender',mouth:'smile',look:[-.8,.1]}),...bay3(t=>.92+Math.sin(t*2)*.03,t=>rise(t,.1,0,.62,.8),{},{mood:'open',mouth:'o'})],sfx:[['slideup',.1,.6]]}],
['Y16',0,{...KN,cam:[-.4,1.3,4.5,-.1,1.1,.3,46],ents:[meY({mood:'tender',mouth:'smallsmile',look:[-.8,.1]}),...lung3(),BAN]}],
['Y16',7,{...KN,cam:[.25,1.75,2.7,.15,1.62,.3,42],blur:3,ents:[meY({look:[-.8,.1]},{a:t=>({y:.72+Math.sin(t*1.8)*.03,p:{look:[-.8,t<.7?.1:-.1],mood:t<.7?'tender':'open'}})}),...lung3({look:[.8,-.1]},{look:[-.2,-.8]})],sfx:[['silence',0,1]]}],
['Y16',9,{...KN,cam:[-1.1,.95,2.2,-1.75,.75,.0,38],ents:[X('banmay',-1.75,0,.0,1.05,{song:1})],sfx:[['pop',.1,.3]]}],
['Y17',0,{...KN,cam:[-1.45,.95,1.4,-1.75,.82,.0,36],blur:3,ents:[X('banmay',-1.75,0,.0,1.05,{song:1,run:1})]}],
['Y18',0,{...KN,cam:[1.05,1.98,1.9,.85,1.9,.05,32],blur:4,ents:[meY({mood:'tender',mouth:'smallsmile',tear:.5,look:[-.8,.3]})],sfx:[['heart',.3,.6]]}],
['Y19',0,{...KN,cam:[.3,1.2,4.1,.2,1.1,.3,46],ents:[C('me',.95,.05,{mood:'tender',mouth:'smile',float:.5,turn:-.3,look:[-.8,-.3]},{a:t=>{const y=lerp(.72,0,eo((t-.1)/1.0));return{y,p:{float:.5*cl(y/.4)}};}}),...lung3({look:[.8,.4]},{look:[.8,.3]})],sfx:[['softfall',.1,.8],['tap',.95,.5]]}],
['Y20',0,{...KN,cam:[-.2,1.98,2.1,-.38,1.86,.5,32],blur:4,ents:lung3({mood:'sad',eye:'open',mouth:'flat',look:[-.6,.5]},{look:[-.7,-.9]})}],
['Y21',0,{...KN,cam:[.3,1.2,4.1,.2,1.05,.3,46],ents:[C('me',.95,.05,{mood:'tender',mouth:'smile',turn:-.3,look:[-.8,0]}),...bay3(t=>lerp(.92,0,eo((t-.05)/1.0)),t=>lerp(.62,0,eo((t-.0)/.9)),{mood:'tender',mouth:'smallsmile'},{mood:'tender',mouth:'smile'})],sfx:[['softfall',.05,.8],['tap',.95,.6]]}],
['Y22',0,{...KN,cam:[-1.0,1.2,3.0,-.95,.85,.2,42],ents:[...cap({mood:'worry',mouth:'flat',turn:-.35,look:[-.8,.3],...omT()},{mood:'neutral',mouth:'smallsmile',look:[-.6,-.3]},NAM),X('banmay',-1.75,0,.1,1.05,{song:1})]}],
['Y22',10,{...KN,cam:[-.5,1.07,2.0,-.38,.98,.5,32],cam2:[-.48,1.05,1.65,-.38,.98,.5,31],ease:'lin',blur:4,ents:cap({mood:'sad',eye:'open',mouth:'o',look:[-.8,.2],turn:-.25,...omT()},{mood:'neutral',look:[-.7,-.3]},{...NAM,a:{a:(t,T)=>({p:t>T*.55?{mouth:'flat',look:[0,.8]}:{}})}}),sfx:[['inhale',.2,.6],['gulp',1.5,1]]}],
['Y11',0,{...KN,cam:[.5,.92,1.95,.34,.76,.5,33],blur:4,ents:cap({mood:'tender',mouth:'smallsmile',look:[.7,.2],...omT()},{mood:'tender',mouth:'smile',turn:-.2,look:[-.8,-.4]},NAM)}],
['Y23',0,{...KN,cam:[.6,1.05,3.2,.3,.8,.1,41],ents:[C('me',-1.25,-.35,{mood:'tender',mouth:'smile',turn:.3,look:[.8,.1]}),...doi(0,.2,.8,.52,{mood:'happy',mouth:'smile',turn:.3,look:[.7,.1],...omT()},{mood:'happy',mouth:'smile',turn:.3,look:[.7,0]},{a:{a:t=>({x:-.4+t*.28,y:step(t,7),p:walk(t,7)})},b:{a:t=>({x:.4+t*.28,y:step(t+.2,7),p:walk(t+.2,7)})}})],sfx:[['step',.3,.4],['step',.8,.4],['step',1.3,.4]]}],
];
export const V=[
['V1',0,{...BD,cam:[-.75,1.35,1.25,-1.25,.86,-1.2,42],ents:nam2({mood:'closed',tilt:.1,turn:.1},{mood:'worry',mouth:'flat',look:[.8,.2],turn:.4,tilt:-.05}),sfx:[['crickets',0,.6],['cloth',.5,.6]]}],
['V1',5,{...BD,cam:[-.55,1.32,.55,-1.05,1.14,-1.3,34],blur:4,ents:nam2({mood:'neutral',mouth:'smallsmile',look:[-.8,.1],turn:-.2,tilt:0},{mood:'tender',mouth:'smallsmile',look:[.8,0],turn:.3})}],
['V2',0,WC({mood:'neutral',mouth:'flat',look:[0,-.2]},{tayTrong:0,cam:[-.05,1.12,.62,.02,1.05,-1.29,36],blur:3,sfx:[['crickets',0,.6]]})],
['V3',0,{...cuaWC({cam:[.42,1.0,.2,.68,.98,-1.3,36],ents:[]})}],
['V4',0,WC({mood:'smug',mouth:'smirk',look:[.7,.1],turn:.2},{tayTrong:0,cam:[-.05,1.1,.45,.02,1.03,-1.29,36],blur:3})],
['V4',9,WC({mood:'open',mouth:'o',look:[0,.9],handL:[-30,-8],handR:[30,-8],modeL:'open',modeR:'open',frontL:1,frontR:1},{tayTrong:0,sfx:[['silence',0,1]]})],
['V5',0,{flat:tien(ngon({calm:1,bg:['#3b2f5e','#6a4a78'],d:()=>330,ao:'#8fbfe6'}),.05)}],
['V5',10,{set:'dem',night:1,cam:[-1.0,1.05,2.6,-.85,.82,-.6,40],ents:doi(0,-.6,.8,.5,{mood:'tired',mouth:'smallsmile',look:[.5,.1]},{mood:'neutral',mouth:'smallsmile',turn:.3,look:[.8,0]},{c:'youpj',a:{a:t=>({x:-1.7+t*.36,y:step(t,6),p:walk(t,6)})},b:{a:t=>({x:-.9+t*.36,y:step(t+.2,7),p:walk(t+.2,7)})}}),fx:[nho],sfx:[['heart',.4,.5]]}],
['V6',0,WC({mood:'neutral',mouth:'flat',look:[0,.7],handL:[-24,30],handR:[24,30],modeL:'open',modeR:'open'},{tayTrong:0,cam:[-.3,1.12,1.7,.05,.95,-1.3,40]})],
['V6',7,WC({mood:'tired',mouth:'flat',look:[-.9,0],turn:-.35},{tayTrong:0,cam:[-.05,1.1,.45,.0,1.03,-1.29,36],blur:3})],
['V7',0,WC({mood:'tender',mouth:'smile',look:[.8,.2],turn:.3},{tayTrong:0,cam:[-.05,1.1,.55,.02,1.03,-1.29,36],cam2:[-.3,1.12,2.2,.12,.95,-1.3,42],ease:'lin',sfx:[['heart',.9,.5]]})],
];
// ông bà ở mâm cơm hôm sau, ngồi sát vào nhau dù chẳng dính
const ongba=(a={},b={},f)=>[C('ong',-1.32,-.66,{noLegs:1,...a},{y:.02,a:t=>({p:f?f(t):{}})}),C('ba',-.76,-.62,{noLegs:1,...b},{y:.1}),X('bowl',-1.3,.82,.2,.66),X('bowl',-.72,.82,.2,.66),X('greens',-.2,.82,.4,.72)];
const baoZ=(p,o={})=>cY(p,{c:'bao',x:.55,z:.2,d:1.75,...o});
const nhaZ=(o={})=>[C('ong',-1.6,-.4,{mood:'tender',mouth:'smallsmile',...o.ong}),C('ba',-1.05,-.38,{mood:'happy',mouth:'smile',...o.ba}),C('you',-.35,.3,{mood:'happy',mouth:'smile',...o.you}),C('na',.3,.35,{mood:'happy',mouth:'smile',...o.na}),C('me',1.1,-.3,{mood:'happy',mouth:'smile',...o.me})];
export const Z=[
['Z12',0,{...MAM,night:0,cam:[-.7,1.45,2.3,-1.05,1.1,-.5,40],ents:ongba({mood:'deadpan',look:[0,.9],...hold2('paper',{},-26,30,20,.8)},{mood:'neutral',mouth:'smallsmile',look:[-.5,.4]}),sfx:[['birds',0,.3]]}],
['Z12',6,{...MAM,night:0,cam:[-.9,1.42,1.7,-1.15,1.14,-.6,38],ents:ongba({mood:'neutral',look:[.5,.3]},{mood:'neutral',look:[-.7,.1]},t=>hold2('paper',{},lerp(-26,64,eo((t-.3)/.7)),30,20,lerp(.8,.6,eo((t-.3)/.7)))),sfx:[['page',.3,.9]]}],
['Z13',0,{...MAM,night:0,cam:[-1.0,1.4,1.1,-1.25,1.22,-.65,34],blur:3,ents:ongba({mood:'tender',mouth:'smallsmile',look:[.8,.1],turn:.25,...hold2('bowl',{},8,26,18,.7)},{mood:'open',mouth:'flat',look:[-.8,0],turn:-.2})}],
['Z14',0,{...MAM,night:0,cam:[-.8,1.42,1.9,-1.1,1.12,-.6,38],cam2:[-.6,1.45,2.7,-.9,1.1,-.5,42],ease:'lin',ents:ongba({mood:'tender',mouth:'smallsmile',look:[.5,.2],tilt:.06},{mood:'happy',mouth:'smile',look:[-.4,.2],tilt:-.08}),sfx:[['heart',.8,.5]]}],
['Z15',0,{set:'street',cam:[.2,1.2,4.2,.2,.9,.4,42],ents:[C('bao',0,.5,{mood:'open',mouth:'grin',turn:.4,look:[.8,0],lean:.12},{a:t=>({x:-2.2+t*1.15,y:step(t,12)*1.6,p:walk(t,12)})})],sfx:[['step',.2,.5],['step',.5,.5],['step',.8,.5],['step',1.1,.5],['step',1.4,.5]]}],
['Z15',15,{...K,cam:[.2,1.1,3.3,.05,.88,.2,40],ents:[C('bao',.55,.2,{mood:'open',mouth:'smallsmile',turn:-.35,look:[-.8,0]},{a:t=>({x:lerp(2.2,.55,eo(t/1.1)),y:t<1?step(t,10):0,p:t<1?walk(t,10):{}})}),C('you',-.45,.3,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0]})],sfx:[['step',.1,.5],['step',.4,.5],['step',.7,.5]]}],
['Z16',0,baoZ({mood:'neutral',turn:-.25,look:[-.7,.1]})],
['Z16',6,baoZ({mood:'open',turn:-.15,look:[-.6,.2],handL:[-72,-14],modeL:'fist',frontL:1},{d:1.75,a:t=>({p:{handL:[-72+Math.max(0,Math.sin(t*13))*9*(t<1),-14]}}),s:{sfx:[['tap',.1,.8],['tap',.45,.8]]}})],
['Z4',0,cY({mood:'open',mouth:'o',turn:.3,look:[.8,0]},{x:-.45,z:.3})],
['Z5',0,baoZ({mood:'sad',mouth:'flat',turn:-.1,look:[.2,.8]},{push:.2,s:{sfx:[['silence',1.2,1]]}})],
['Z6',0,baoZ({mood:'tender',mouth:'smallsmile',turn:-.2,look:[-.7,0]},{d:1.6})],
['Z6','0.42',{flat:banDai,sfx:[['clink',.4,.6],['shine',.9,.5]]}],
['Z7',0,{set:'street',cam:[.3,1.5,6.2,.2,1.1,.4,42],cam2:[.6,1.5,6.0,.5,1.1,.4,42],ease:'lin',ents:passers(),sfx:[['street',0,.4]]}],
['Z7',11,{flat:haiCua,sfx:[['door',1.0,1]]}],
['Z17',0,{flat:goCua([1.9,2.25]),sfx:[['silence',0,1],['tap',1.87,1.3],['tap',2.22,1.3]]}],
['Z17',14,{flat:phongTro(),sfx:[['ring',.45,.55]]}],
['Z18',0,{flat:phongTro({nghe:1}),sfx:[['heart',.3,.4]]}],
['Z11',0,{...KN,cam:[.1,1.1,3.3,-.2,.95,0,44],ents:nhaZ({ba:{mood:'happy',handL:[-40,-40],modeL:'open'},ong:{look:[.7,0]},you:{look:[-.6,-.4]},na:{look:[-.7,-.4]},me:{look:[-.8,0]}})}],
['Z11','+.05',{flat:cua({mo:t=>.75*eo(t/.9)}),fx:[fade(0,.7)],sfx:[['creak',0,.5]]}],
];
