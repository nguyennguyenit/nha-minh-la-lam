// Hook, the good deed, and quarrelling one more place stuck at a time.
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,bob,foam,txt,paperBg,HAND} from '/dung-canh.js';
import {fishy} from '/tap-2/do-dung.js';
import {K,tay,dinh,lung,cach,cY,cN,cYn,cNy,omAo,omGap,WC,cuaWC,bong,upMat,ngon,day,phoi,nho,tamPhong} from '/tap/do-dung.js';
const Y={set:'yard'},B={set:'bedroom'},gian={mood:'angry',...cross};
const day2={...Y,fx:[day]};
const snap=[['clonk',.08,1],['pop',.1,.5]];
export const H=[
['H1',0,{...K,cam:[.1,.95,3.7,0,.8,.3,40],ents:[C('you',-.95,.3,{...gian,turn:-.45,look:[-.8,0]}),C('na',.95,.32,{...gian,turn:.45,look:[.8,0]})],sfx:[['silence',0,1]]}],
['H1',4,{...K,cam:[.1,.95,3.2,0,.8,.3,38],shake:.05,ents:lung(0,.3,gian,gian,{free:1,a:{a:t=>({x:lerp(-.95,-.29,eo(t/.28)),p:{mood:t<.28?'shock':'angry'}})},b:{a:t=>({x:lerp(.95,.29,eo(t/.28)),p:{mood:t<.28?'shock':'angry'}})}}),fx:[cach(1500,250,.28)],sfx:[['whoosh',0,.6],['clonk',.26,1]]}],
['H7',0,WC({mood:'tired',mouth:'flat',look:[0,.1]},{sfx:[['crickets',0,.7]]})],
['H7',10,WC({mood:'deadpan',look:[.8,.5]},{cam:[-.2,1.0,.9,.26,.82,-1.3,40]})],
['H8',0,cuaWC()],
['H9',0,WC({mood:'angry',mouth:'flat',look:[.7,.2],turn:.25},{cam:[-.05,1.1,.45,.02,1.03,-1.29,36],blur:3})],
];
const DOI=1.62;
export const G=[
['G1',0,{...Y,cam:[-1.0,1.5,6.6,-2.0,1.7,-2,46],cam2:[-1.4,1.4,5.4,-2.2,1.6,-2,44],ease:'lin',ents:[],sfx:[['birds',0,.7]]}],
['G1',7,{...cY({mood:'smug',mouth:'smirk',...hips},{x:.2,z:.6,d:2.0}),sfx:[['shine',.3,.6]]}],
['G19',0,{...B,cam:[.7,1.3,2.0,-.75,.85,-1.1,42],ents:[X('bongao',-1.35,.56,-1.15,.95),C('you',-.2,-.75,{mood:'open',turn:-.4,look:[-.8,.3]},{a:t=>({x:lerp(.6,-.2,eo(t/1.1)),y:t<1.1?step(t,8):0,p:t<1.1?walk(t,8):{}})})],sfx:[['step',.1,.4],['step',.5,.4],['step',.9,.4]]}],
['G19',12,{...B,cam:[-.5,1.15,.9,-1.35,.8,-1.3,38],cam2:[-.7,1.1,.3,-1.35,.8,-1.3,38],ease:'lin',ents:[X('bongao',-1.3,.56,-1.15,1.0)]}],
['G3',0,{...B,cam:[-.6,1.2,1.1,-1.0,.98,-1.1,36],blur:3,ents:[X('bongao',-1.35,.56,-1.15,.95),C('you',-.72,-1.0,{mood:'neutral',eye:'open',mouth:'flat',turn:-.45,look:[-.8,.4]},{a:t=>({p:{lean:-.24*eo((t-.2)/.5)}})})],sfx:[['inhale',.5,.8]]}],
['G4',0,{...B,cam:[-.35,1.15,.9,-.6,.98,-1.0,34],shake:.03,ents:[C('you',-.6,-1.0,{mood:'shock',eye:'closed',brow:[4,.4],turn:.25,tuftUp:1,handR:[-34,-44],frontR:1,modeR:'open'})],sfx:[['sting',0,.4]]}],
['G5',0,{...Y,cam:[2.0,1.3,1.6,3.0,.7,-2.2,40],ents:[C('na',2.6,-1.6,{mood:'happy',mouth:'smile'},{a:t=>({x:2.2+t*.5,y:Math.abs(Math.sin(t*6))*.2})})],sfx:[['birds',0,.6]]}],
['G5',5,{...B,cam:[-.2,1.15,1.0,-.55,.92,-.9,36],ents:[C('you',-.55,-.9,{mood:'evil',look:[.2,.2],handL:[-16,44],handR:[16,44],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(42,34);c.scale(.62,.62);P.bongao(c);}})],sfx:[['hmm',.1,.6]]}],
['G20',0,{...Y,cam:[.3,1.0,1.9,0,.3,-.3,36],ents:[X('chau',0,0,-.3,1.2,{},{a:t=>({o:{t}})})],sfx:[['splash',.05,.8]]}],
['G20',3,{...Y,cam:[-.2,.95,1.9,0,.42,-.3,38],ents:[X('aobo',.05,.4,-.32,1.05,{crumple:1},{a:t=>({y:lerp(1.2,.34,cl(t/.35)**2)})}),X('chau',0,0,-.28,1.2,{},{a:t=>({o:{t},k:1.2+.06*Math.exp(-Math.max(0,t-.35)*8)*(t>.35)})})],sfx:[['splat',.33,.8]]}],
['G20',6,{...Y,cam:[.2,.95,1.9,0,.42,-.3,38],ents:[X('bear',0,.3,-.32,.95,{},{a:t=>({y:lerp(1.1,.18,cl(t/.35)**2)})}),X('chau',0,0,-.28,1.2,{},{a:t=>({o:{t},k:1.2+.06*Math.exp(-Math.max(0,t-.35)*8)*(t>.35)})})],sfx:[['splat',.33,.8]]}],
['G20',9,{...Y,cam:[.4,1.15,2.9,-.05,.78,-.3,40],ents:[C('you',-.6,-.1,{mood:'evil',look:[.6,.6],frontR:1},{a:t=>({p:{handR:[70,-46],holdR:c=>{c.rotate(2.2+Math.sin(t*14)*.2);P.xaphong(c);}}})}),X('chau',.42,0,-.3,1.2,{},{a:t=>({o:{t},k:1.0+.35*eo(t/1.8)})})],fx:[foam(1290,520,1)],sfx:[['bubble',.1,.9],['bubble',.9,.7]]}],
['G21',0,{...day2,cam:[-.9,1.3,1.7,-1.0,1.25,-.5,40],cam2:[.05,1.3,1.7,-.05,1.25,-.5,40],ease:'lin',ents:phoi,sfx:[['birds',0,.6]]}],
['G21',10,{...day2,cam:[1.0,1.5,1.0,1.0,1.42,-.5,36],ents:phoi,sfx:[['meow',.6,.7]]}],
['G21',14,{...day2,cam:[0,1.25,3.6,0,1.1,-.5,43],ents:[...phoi,C('you',.2,.1,{mood:'deadpan',turn:.4,look:[.8,-1]})],sfx:[['silence',0,1]]}],
['G8',0,{...day2,cam:[.4,1.15,3.6,.05,1.0,-.3,43],ents:[...phoi,C('you',-.55,-.1,{mood:'happy',mouth:'grin',turn:.3,handL:[-48,-66],modeL:'open',look:[.6,0]}),C('na',.75,.1,{mood:'open',mouth:'o',turn:-.35,look:[-.8,-.8]},{a:t=>({x:lerp(1.6,.75,eo(t/1.0)),y:t<1?step(t,9):0,p:t<1?walk(t,9):{}})})],sfx:[['step',.2,.4],['step',.6,.4],['shine',1.3,.5]]}],
['G9',0,{...Y,cam:[.2,.85,2.0,0,.72,-.2,36],ents:[C('na',0,-.2,{mood:'closed',eye:'closed',brow:[-4,-.3],...upMat()})],sfx:[['inhale',.9,.8]]}],
['G9',9,{...Y,cam:[-.1,.85,1.5,0,.76,-.2,36],cam2:[-.05,.84,1.3,0,.76,-.2,36],ease:'lin',ents:[C('na',0,-.2,{mood:'closed',eye:'closed',brow:[-6,-.4],...upMat()})],sfx:[['inhale',.3,.9]]}],
['G9',15,{...Y,cam:[.25,.82,1.5,0,.72,-.2,36],ents:[C('na',0,-.2,{mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[0,.9],...omAo({dy:4})})],sfx:[['silence',0,1]]}],
['G11',0,cN({mood:'suspicious',mouth:'frown',look:[-.6,-.5],turn:-.25,...omAo({dy:4})},{set:'yard',x:.3,z:-.1,d:1.6})],
['G12',0,cY({mood:'shock',eye:'open',lid:.05,brow:[-8,.2],turn:.2,look:[.6,.1],handL:[-54,-10],handR:[54,-10],modeL:'open',modeR:'open'},{set:'yard',x:-.5,z:-.1,d:2.0})],
['G22',0,{...Y,cam:[.1,1.0,2.9,0,.8,-.1,38],ents:[C('you',-.5,-.1,{mood:'worry',mouth:'flat',turn:.3,look:[.7,.2]}),C('na',.35,-.08,{mood:'sad',mouth:'flat',look:[.4,.9],turn:.2,...omAo({dy:4})})],sfx:[['crickets',0,.5]]}],
['G22',4,{...Y,cam:[.2,.82,1.9,0,.68,-.2,35],ents:[C('na',0,-.2,{mood:'sad',mouth:'flat',look:[0,.8]},{a:t=>({p:t<.9?omAo({dy:4}):omGap})})],sfx:[['cloth',.5,.8],['cloth',.9,.6]]}],
['G14',0,{...cY({mood:'angry',turn:.2,look:[.6,.1],handR:[60,-30],modeR:'open'},{set:'yard',x:-.5,z:-.1,d:1.6,f:31}),sfx:[['silence',0,1]]}],
['G23',0,{...Y,cam:[1.6,1.1,3.4,.9,.85,-.3,42],ents:[C('na',-.2,-.35,{mood:'sad',mouth:'flat',turn:.35,look:[.8,.1],...omGap}),C('you',.5,-.1,{...gian,turn:.5,look:[.8,0]},{a:t=>({x:.4+t*.62,y:step(t,8),p:{...walk(t,8)}})})],sfx:[['step',.2,.5],['step',.6,.5],['step',1.0,.5],['step',1.4,.5]]}],
['G23',5,{...Y,cam:[.2,.8,1.7,-.2,.72,-.3,32],cam2:[.0,.76,1.3,-.2,.72,-.3,30],ease:'lin',blur:5,ents:[C('na',-.2,-.35,{mood:'deadpan',look:[.5,.1],...omGap})],fx:[dark(.5)],sfx:[['sub',0,.8]]}],
['G16',0,{...Y,cam:[.0,.76,1.45,-.2,.72,-.3,31],cam2:[-.05,.74,1.1,-.2,.73,-.3,29],ease:'lin',blur:6,ents:[C('na',-.2,-.35,{mood:'angry',look:[.4,-.1],...omGap})],fx:[dark(.8)],sfx:[['wind',0,.7]]}],
['G16',5,{...Y,cam:[.15,.16,1.5,-.2,.84,-.3,43],dutch:-.1,shake:.05,shakeDecay:2,blur:2,ents:[C('na',-.2,-.3,{mood:'angry',pigUp:1.3,frontR:1,handR:[62,-80],modeR:'point',handL:[-20,30],frontL:1,holdL:c=>{c.translate(8,-4);c.scale(.6,.6);P.aobo(c);}})],fx:[flash('#fff',.25),rays('rgba(255,179,209,.45)',34,430),dark(.7)],sfx:[['thunder',0,1]]}],
['G17',0,{...Y,cam:[2.4,1.0,2.6,2.2,.85,-.1,40],ents:[C('you',2.0,-.1,{mood:'angry',turn:.4,look:[.8,0]},{a:t=>({x:1.95+.35*eo(t/.7),y:step(Math.min(t,.7),7),p:t<.7?walk(t,7):{}})})],sfx:[['step',.3,.6]]}],
['G17',5,{...Y,cam:[1.2,1.05,3.6,.9,.85,-.2,44],shake:.03,ents:[C('na',-.05,-.12,{mood:'open',mouth:'o',turn:.3,look:[.8,0]}),C('you',2.2,-.1,{mood:'shock',lean:.25,turn:.3,...armsUp},{a:(t,T)=>({x:2.2-1.35*Math.min(1,Math.floor(t/.42)/3+eo((t%.42)/.3)/3)})})],sfx:[['scratch',.0,.7],['scratch',.42,.7],['scratch',.84,.8]]}],
['G18',0,{flat:ngon({d:t=>420*(1-eo(t/.16)),txt:'CẠCH!'}),sfx:[['clonk',.12,1]]}],
['G18',4,{...Y,cam:[.4,.95,2.7,.4,.72,-.1,37],ents:dinh(1,.4,-.1,{mood:'shock',look:[.7,.6]},{mood:'open',mouth:'o',look:[-.7,.5]}),sfx:[['silence',.6,1]]}],
];
const kid=(n,a,b,o={})=>({...K,cam:[.1,.9,2.8,0,.72,.3,38],ents:dinh(n,0,.3,a,b,o.d||{}),...o});
const cb=(p,o={})=>cY(p,{c:'bao',x:-1.0,z:.3,...o});
const muc=(g,t)=>{paperBg(g,'#ffd9e6','#f7a8c4');g.save();g.translate(960,540);g.rotate(-.02);g.beginPath();g.roundRect(-640,-450,1280,900,30);g.fillStyle='#fffdf4';g.fill();g.lineWidth=12;g.strokeStyle='#2b1740';g.stroke();txt(g,'Cãi thêm một câu',0,-320,104,'#d6336c');['ngón tay','bàn tay','khuỷu tay ?','cả người ???'].forEach((s,i)=>{const t0=.5+i*.4,u=back((t-t0)/.22);if(t<t0)return;g.save();g.translate(-60,-170+i*155);g.scale(u,u);txt(g,s,0,30,110,i>1?'#e8503a':'#2b1740',HAND);if(i<2){g.beginPath();g.moveTo(300,-10);g.lineTo(340,34);g.lineTo(420,-64);g.lineWidth=24;g.lineCap=g.lineJoin='round';g.strokeStyle='#e8503a';g.stroke();}g.restore();});g.restore();};
export const TT=[
['T30',0,{...Y,cam:[.95,.95,1.75,.72,.74,-.1,36],shake:.02,shakeDecay:.6,ents:dinh(1,.4,-.1,{mood:'shock',look:[.7,.6]},{mood:'shock',eye:'open',lid:0,mouth:'o',look:[-.7,.6]},{b:{a:t=>({p:{lean:.05+.06*Math.sin(t*10),tilt:.05*Math.sin(t*10)}})}}),sfx:[['creak',.15,.6],['creak',.9,.6]]}],
['T1',0,kid(1,{mood:'angry',look:[.6,.4],lean:-.12},{mood:'deadpan',look:[-.6,.2]},{sfx:[['creak',.1,.6]]})],
['T2',0,cNy({mood:'suspicious',mouth:'frown',turn:-.25,look:[-.7,-.4]},{x:.41},{mood:'angry'},.82)],
['T3',0,{...kid(2,{mood:'shock',look:[.6,.6]},{mood:'shock',look:[-.6,.5]}),shake:.05,fx:[cach(1450,260,.05)],sfx:snap}],
['T7',0,{...cYn({mood:'open',mouth:'flat',look:[.2,-.7]},{x:-.31}),sfx:[['ding',.7,.5]]}],
['T7',4,{flat:muc,sfx:[['page',0,.6],['stamp',.5,.5],['stamp',.9,.5],['stamp',1.3,.5],['sting',1.7,.4]]}],
['T8',0,{...K,cam:[1.5,1.35,4.6,0,.75,.2,40],ents:dinh(2,0,.3,{mood:'deadpan',look:[.4,.3]},{mood:'deadpan',look:[-.4,.2]})}],
['T8',5,{...Y,cam:[.1,.5,1.5,-.2,.8,-.3,38],ents:[C('na',-.2,-.3,{mood:'sad',brow:[2,.2],mouth:'frown',look:[.2,.1],...omGap})],fx:[nho],sfx:[['note',0,.5]]}],
['T8',15,{...K,cam:[.2,1.1,4.0,0,1.15,.2,44],ents:[C('you',-.6,.3,{mood:'shock',float:1,...armsUp},{a:bob(.7,.07,2.1)}),C('me',.6,0,{mood:'shock',float:.8,...armsUp},{a:bob(.55,.06,1.8)})],fx:[nho],sfx:[['whoosh',0,.7]]}],
['T8',20,cYn({mood:'worry',mouth:'flat',look:[.7,.3],turn:.2},{x:-.31})],
['T8',22,{...cNy({mood:'neutral',mouth:'flat',look:[-.3,.8]},{x:.31}),sfx:[['heart',.2,.4]]}],
['T31',0,{...K,cam:[-.6,1.05,3.4,-.55,.82,.3,41],ents:[C('bao',-1.2,.25,{mood:'shock',turn:.4,look:[.8,.2]},{a:t=>({x:lerp(-3,-1.2,eo(t/.8)),y:t<.8?step(t,11):0,p:t<.8?walk(t,11):{handL:[-46,-8],handR:[46,-8],modeL:'open',modeR:'open'}})}),...dinh(2,.1,.3,{mood:'worry',look:[-.7,.1]},{mood:'deadpan',look:[-.6,.1]})],sfx:[['step',.1,.5],['step',.35,.5],['step',.6,.5]]}],
['T20',0,{...K,cam:[-.6,1.05,3.6,-.5,.8,.3,42],ents:[C('bao',-1.15,.25,{mood:'angry',mouth:'flat',turn:.4,look:[.8,.2],handL:[-14,-30],handR:[14,-30],frontL:1,frontR:1,modeL:'fist',modeR:'fist'},{a:t=>({x:lerp(-1.25,-1.1,eo(t/.6)),p:{tilt:.05*Math.sin(t*9)}})}),...dinh(2,.1,.3,{mood:'worry',look:[-.7,.1]},{mood:'deadpan',look:[-.6,.1]})],sfx:[['cloth',.1,.5],['cloth',.5,.5]]}],
['T20',5,{...K,cam:[.2,1.0,3.4,-.15,.78,.3,40],shake:.03,shakeDecay:.5,ents:[C('bao',-1.05,.25,{mood:'evil',turn:.4,look:[.8,0],handR:tay('bao',-1.05,0,'R',-.62,.62),frontR:1},{a:t=>({p:{lean:-.2-.06*Math.sin(t*14)}})}),...dinh(2,-.05,.3,{mood:'worry',lean:-.06,handL:tay('you',-.36,0,'L',-.62,.62)},{mood:'deadpan',mouth:'frown',look:[-.4,.2]})],sfx:[['creak',.1,.9]]}],
['T20',8,{...K,cam:[-.2,.95,3.4,.2,.76,.3,40],shake:.03,shakeDecay:.5,ents:[...dinh(2,-.1,.3,{mood:'worry'},{mood:'suspicious',mouth:'frown',look:[.7,.1],handR:tay('na',.21,0,'R',.62,.5)}),C('bao',1.05,.25,{mood:'evil',turn:-.4,look:[-.8,0],handL:tay('bao',1.05,0,'L',.62,.5),frontL:1},{a:t=>({p:{lean:.2+.06*Math.sin(t*14)}})})],sfx:[['creak',.1,.9]]}],
['T20',11,{...K,cam:[.1,.95,2.7,0,.72,.3,38],ents:[...dinh(2,0,.3,{mood:'worry',mouth:'wobble',look:[.6,.6]},{mood:'deadpan',look:[-.6,.5]}),C('bao',-.95,.5,{mood:'smug',turn:.4,look:[.8,.2],handR:[86,14],frontR:1,holdR:c=>{c.rotate(2.0);c.beginPath();c.roundRect(-15,-66,30,66,8);c.lineWidth=11;c.strokeStyle='#2b1740';c.stroke();c.fillStyle='#ffe14d';c.fill();c.beginPath();c.roundRect(-7,-86,14,22,4);c.stroke();c.fillStyle='#e8503a';c.fill();}})],fx:[foam(1010,560,.6)],sfx:[['bubble',.1,.9]]}],
['T21',0,{...K,cam:[.1,.95,2.5,0,.74,.3,38],ents:dinh(2,0,.3,{mood:'deadpan',look:[.6,.5]},{mood:'deadpan',look:[-.6,.4]}),fx:[bong([[700,360,46],[860,760,34],[1190,520,42],[1080,820,30],[960,640,38]])],sfx:[['silence',0,1]]}],
['T21',2,{...K,cam:[.3,.95,3.3,.35,.62,.3,42],ents:[...dinh(2,0,.3,{mood:'worry',mouth:'flat',look:[.8,.6]},{mood:'suspicious',look:[.9,.7],turn:.3}),X('cat',1.12,0,.42,1.25,{},{a:t=>({x:1.12-.12*eo(t/.8)+Math.abs(Math.sin(t*7))*.03})})],fx:[bong([[640,400,40],[760,740,30],[1010,600,38]])],sfx:[['meow',.3,.9],['brush',.9,.35]]}],
['T22',0,cb({mood:'open',mouth:'grin',turn:.25,look:[.7,0],handR:[40,-50],modeR:'point',frontR:1},{s:{sfx:[['ding',.05,.5]]}})],
['T22',5,{...K,cam:[-.5,1.0,2.9,-.65,.86,.3,38],ents:[C('bao',-1.0,.3,{mood:'angry',mouth:'frown',turn:.35,look:[.7,0],handR:tay('bao',-1.0,0,'R',-.62,.66),frontR:1}),...dinh(2,0,.32,{mood:'neutral',turn:-.3,look:[-.7,.1],handL:tay('you',-.31,0,'L',-.62,.66),frontL:1},{mood:'deadpan',look:[-.7,.1]})]}],
['T12',0,{...K,cam:[-.5,1.0,2.9,-.65,.86,.3,38],ents:[C('bao',-1.0,.3,{mood:'deadpan',turn:.35,look:[.7,.6],modeR:'open',frontR:1},{a:t=>({p:{handR:[lerp(56,36,eo((t-.5)/.4)),lerp(-10,-34,eo((t-.5)/.4))]}})}),...dinh(2,0,.32,{mood:'deadpan',turn:-.3,look:[-.7,.5]},{mood:'deadpan',look:[-.7,.1]})],sfx:[['crickets',.1,1]]}],
['T13',0,cb({mood:'neutral',mouth:'smallsmile',turn:.15,look:[.4,.4]})],
['T13',10,{flat:tamPhong,sfx:[['crickets',.1,.8]]}],
['T23',0,cYn({mood:'grin',brow:[-10,-.1],turn:-.2,look:[-.7,.1]},{x:-.35},{mood:'suspicious',look:[-.8,-.2]},.7)],
['T15',0,{...cb({mood:'sad',eye:'open',lid:.2,mouth:'flat',turn:.2,look:[.7,.6]},{push:.3}),sfx:[['silence',0,1]]}],
['T15',5,{...K,cam:[-.2,.85,2.1,0,.72,.3,37],ents:dinh(2,0,.3,{mood:'deadpan'},{mood:'deadpan'}),sfx:[['heart',.3,.5]]}],
['T16',0,{...cNy({mood:'worry',mouth:'flat',eye:'open',turn:-.25,look:[-.7,-.5]},{x:.31,d:1.5,push:.2})}],
['T24',0,{...cYn({mood:'angry',turn:.2,look:[.6,.2]},{x:-.35,d:1.55,a:(t,T)=>({p:t>T*.45?{mouth:'o',brow:[3,.35]}:{}})},{mood:'worry',mouth:'flat',look:[-.8,-.4]},.7),sfx:[['inhale',1.1,.7]]}],
['T18',0,{...K,cam:[-.3,1.0,2.4,-.3,.86,.3,36],ents:[C('bao',-1.0,.5,{mood:'sweat',turn:.35,look:[.8,0]}),...dinh(2,0,.3,{mood:'happy',mouth:'grin',sweat:1,turn:.2,look:[.7,-.1],handL:[-52,-20],modeL:'open'},{mood:'suspicious',look:[-.6,-.3]})]}],
['U8',0,{...cYn({mood:'worry',mouth:'flat',look:[.7,.5],turn:.2},{x:-.31,push:.25}),sfx:[['heart',.3,.5]]}],
];
const U0=(ya,yb,a={},b={})=>[C('you',-.05,.3,{mood:'shock',float:1,tuftUp:.7,handL:[-64,-40],modeL:'open',handR:tay('you',-.05,1.35,'R',.38,1.55),frontR:1,...a},{a:typeof ya==='function'?ya:bob(ya,.03,2)}),C('na',.72,.32,{mood:'deadpan',mouth:'frown',float:.8,tilt:-.08,handL:tay('na',.72,.72,'L',.38,1.55),frontL:1,...b},{a:typeof yb==='function'?yb:bob(yb,.03,2)})];
export const UU=[
['U1',0,{...kid(2,{mood:'angry',turn:.15,look:[.3,-.3],handL:[-60,-30],modeL:'open'},{mood:'suspicious',look:[-.7,-.3]}),cam:[-.3,1.0,2.3,-.15,.82,.3,37]}],
['U1',5,cYn({mood:'deadpan',mouth:'smirk',look:[.7,-.5],turn:-.1},{x:-.31,d:1.4})],
['U2',0,{...K,cam:[.2,.42,1.9,-.25,.34,.3,36],blur:4,ents:[X('feet',-.31,0,.3,1.05,{},{a:t=>({o:{t},y:rise(t,.15,.02,.4,.8)})})],sfx:[['softrise',.1,.9]]}],
['U2',5,{...K,cam:[.3,1.2,4.3,.1,1.25,.3,46],ents:U0(t=>({y:rise(t,.9,.2,1.35,.6)}),t=>({y:rise(t,1.0,0,.72,.6)}),{},{mood:'open',mouth:'o'}),fx:[boom('+1 m',1480,280,150,1.1)],sfx:[['slideup',.9,1]]}],
['U3',0,{...K,cam:[.6,1.3,4.1,.25,1.5,.3,46],ents:U0(1.35,.72)}],
['U3',9,{...K,cam:[1.5,1.6,4.8,.2,1.2,.3,46],ents:U0(t=>({x:-.05+Math.sin(t*1.8)*.14,y:1.35+Math.sin(t*2)*.03}),t=>({x:.72+Math.sin(t*1.8-.3)*.2,y:.72+Math.sin(t*2)*.03})),fx:[(g,t)=>{g.globalAlpha=.9;}],sfx:[['windlow',0,.4],['creak',.4,.4]]}],
['U9',0,{...K,cam:[.95,1.35,2.2,.7,1.38,.32,34],blur:3,ents:U0(1.35,.72,{},{mood:'suspicious',mouth:'frown',look:[-.6,-.6]})}],
['U10',0,{...K,cam:[-.3,2.1,2.4,-.05,2.2,.3,36],blur:3,ents:U0(1.35,.72,{mood:'angry',mouth:'yell',look:[.4,.8],handL:[-60,-10],modeL:'open'})}],
['U11',0,{...K,cam:[.35,1.25,3.9,.2,1.45,.3,46],ents:U0(1.35,.72,{mood:'smug',mouth:'smirk',look:[.4,.6]},{mood:'suspicious',look:[-.6,-.6]})}],
['U11',4,{...K,cam:[.3,1.1,4.0,.1,.95,.3,44],shake:.1,ents:U0(t=>({y:1.35*Math.max(0,1-Math.pow(t/.4,2)),p:{float:t<.4?1:0,squash:t>.4?.22*Math.exp(-(t-.4)*7):0,...(t>.4?{handR:tay('you',-.05,0,'R',.36,.5)}:{})}}),t=>({y:.72*Math.max(0,1-Math.pow(t/.34,2)),p:{float:t<.34?.8:0,squash:t>.34?.2*Math.exp(-(t-.34)*7):0,...(t>.34?{handL:tay('na',.72,0,'L',.36,.5)}:{})}})),fx:[boom('BỊCH!',1450,300,160,.4)],sfx:[['slidedown',0,.7],['thud',.38,1]]}],
['U11',9,{...K,cam:[.1,.8,2.6,0,.68,.3,38],ents:dinh(2,0,.3,{mood:'worry',mouth:'flat',look:[.6,.5]},{mood:'angry',look:[-.6,-.2]})}],
['U11',15,{...kid(3,{mood:'shock',look:[.6,.2]},{mood:'shock',look:[-.6,0]}),shake:.05,fx:[cach(1450,260,.05)],sfx:snap}],
['U7',0,{...K,cam:[-.4,1.1,2.9,-.5,.85,-.3,42],ents:[fishy,...dinh(3,0,.5,{mood:'deadpan',turn:-.3,look:[-.8,.1]},{mood:'deadpan',turn:-.3,look:[-.8,.1]})]}],
['U7',6,{...K,cam:[-.5,1.05,-.3,-.95,1.0,-2.05,32],blur:4,fg:false,ents:[fishy],sfx:[['bubble',.1,.9]]}],
['U7',11,{...K,cam:[-.85,.98,-.95,-.95,.94,-2.05,28],blur:5,fg:false,ents:[fishy],sfx:[['bubble',.6,.6],['silence',1.2,1]]}],
['K9',0,{...K,cam:[-.2,1.0,2.35,.0,.82,.3,38],ents:dinh(2,0,.3,{mood:'happy',mouth:'grin',look:[0,0],tilt:-.06},{mood:'neutral',mouth:'flat',look:[-.5,-.2]}),fx:[(g,t)=>{if(t<.5)return;const s=back((t-.5)/.25)*(1+.04*Math.sin(t*7));g.translate(1530,250);g.rotate(.04);g.scale(s,s);g.beginPath();g.roundRect(-230,-70,460,140,40);g.lineWidth=20;g.strokeStyle='#2b1740';g.stroke();g.fillStyle='#e8412f';g.fill();txt(g,'ĐĂNG KÝ',0,28,82,'#fff');}],sfx:[['pop',.5,.9]]}],
];
