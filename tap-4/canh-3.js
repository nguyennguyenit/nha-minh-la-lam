// Tìm Na, mẹ về, chuyện ở xưởng, ngang nhau, sáng hôm sau, và đoạn cuối.
import {P} from '/props.js';
import {OUT,drawChar} from '/characters.js';
import {cl,lerp,eo,back,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,bob,cu,kids,paperBg,txt} from '/dung-canh.js';
import {K,KN,nho,sau,q,co,ck,lo,ngoi,quy,chay,song,gat,phut,omGau,camAo,bitMieng,trum,trang,tranh,nhaToi} from '/tap/do-dung.js';
import {meCua} from '/tap/canh-1.js';
const Y={set:'yard'},YN={set:'yard',night:1},B={set:'bedroom'},XM={set:'workshop'};
const gian={mood:'angry',brow:[6,.5]};
// ---- đừng gọi to
const yI=(x,p={},o={})=>q('you',x,.45,.25,p,o),BT={...KN,do:{ban:1}},giay=(x=1.2,o={},e={})=>X('giaygap',x,.02,.32,.42,o,{a:t=>({o:{t,...o}}),...e});
const thap=(x,y,d,ents,o={})=>({...BT,...lo(x,y,d,o),ents,...o});
const chamNa=(t0)=>X('duahau',.95,.03,.1,.0,{});
const IX=1.0,naI=(k,p={},o={})=>q('na',IX+.16,.44,k,{mood:'sad',eye:'open',lid:.1,mouth:'flat',turn:-.3,look:[-.7,-.2],...p},o),yN=(p={},o={})=>q('you',IX-.12,.45,.25,{mood:'tender',mouth:'flat',turn:.35,look:[.7,.4],...p},o);
const HAI={...BT,...lo(IX,.17,.95)},GAN={...BT,...lo(IX,.13,.6)};
export const I=[
['I1',0,{...BT,cam:[1.0,1.5,3.2,.2,.3,.2,48],ents:[yI(0,{mood:'worry',mouth:'o',look:[.5,0],handL:[-14,-40],handR:[14,-40],frontL:1,frontR:1})],fx:[song(0,.27,.45,'255,255,255',0,2)]}],
['I2',0,thap(0,.17,1.0,[yI(0,{mood:'worry',mouth:'flat'},{a:t=>({p:{turn:Math.sin(t*3)*.5,look:[Math.sin(t*3),-.1]}})})],{sfx:[['crickets',0,1]]})],
['I2',3,{...BT,cam:[.6,.12,1.6,.5,.35,-.4,50],ents:[yI(0,{mood:'shock',turn:.4,look:[.8,0]},{a:t=>({x:-.1+t*.5,y:step(t,14)*.4,p:walk(t,14)})})],sfx:[['step',.05,.4],['step',.25,.4],['step',.45,.4],['step',.65,.4]]}],
['I2',6,ck('khach','you',.4,.45,.25,{...gian,mouth:'o',look:[.5,-.2]},{night:1,a:t=>({p:{squash:-.06*cl(t/.5)}}),s:{sfx:[['inhale',.05,.9]]}})],
['I3',0,{...BT,cam:[.5,.1,1.0,.4,.27,.45,46],shake:.05,shakeDecay:1.2,ents:[yI(.4,{...gian,...armsUp})],fx:[...gat(),song(.4,.28,.45)]}],
['I4',0,{...BT,cam:[.9,.3,2.0,1.2,.12,.1,40],ents:[yI(.42,{...sau,turn:0}),X('giaygap',1.2,.02,.2,.42,{},{a:t=>({o:{t,run:t<.8}})})],fx:[song(.42,.28,.45,'255,96,70',-.3,3)],sfx:[['gasp',.5,.35]]}],
['I4',8,{...BT,cam:[1.1,.12,.95,1.2,.09,.3,34],ents:[giay()],fx:[dark(.5)],sfx:[['silence',.2,1]]}],
['I5',0,{...BT,cam:[.45,.12,.95,.4,.27,.45,44],dutch:.1,shake:.08,shakeDecay:1.2,ents:[yI(.4,{...gian,tear:.6,...armsUp})],fx:[...gat(),song(.4,.28,.45)],sfx:[['sting',0,.4]]}],
['I6',0,{...BT,cam:[1.1,1.7,3.4,.6,.2,.1,46],cam2:[1.1,2.1,4.0,.6,.2,.1,48],ease:'lin',ents:[yI(.4,{mood:'worry',mouth:'flat',look:[.5,0]})],sfx:[['silence',0,1]]}],
['I7',0,ck('khach','you',.4,.45,.25,{mood:'open',mouth:'flat',look:[0,0]},{night:1,d:1.7,push:.25,a:t=>({p:{lid:.1-.1*cl(t)}}),s:{do:{ban:1},fx:[dark(.4)],sfx:[['sub',.1,.8]]}})],
['I7',4,{...BT,...lo(.4,.04,.5),ents:[X('feet',.4,.0,.45,.26)],fx:[(g,t,T)=>{g.globalAlpha=.35*cl(t/.8);g.fillStyle='#7ab8ff';g.fillRect(0,0,1920,1080);}],sfx:[['shine',.2,.5]]}],
['I8',0,{flat:(g,t,T)=>{paperBg(g,'#3a2f55','#241c3c');const K1=Math.max(.02,[1,.62,.36,.18,.07][Math.min(4,Math.floor(t/.62))]);g.save();g.translate(1380,860);g.scale(2.6*K1,2.6*K1);drawChar(g,'na',{mood:'sad',eye:'open',lid:.1,mouth:'wobble',turn:-.3,look:[-.7,-.3]},t);g.restore();for(let i=0;i<4;i++){const u=(t*1.6+i*.35)%1.4;g.globalAlpha=cl(1.4-u)*.6;g.lineWidth=24-u*10;g.strokeStyle='#ff6046';g.beginPath();g.arc(420,560,120+u*900,-.5,.5);g.stroke();}g.globalAlpha=1;g.save();g.translate(380,980);g.scale(2.6,2.6);drawChar(g,'you',{...gian,talk:.85,turn:.35,look:[.8,0],...armsUp},t);g.restore();},sfx:[['pop',.62,.6],['pop',1.24,.5],['pop',1.86,.4],['pop',2.48,.3]]}],
['I8',10,ck('khach','you',.4,.45,.25,{mood:'shock',eye:'open',lid:0,mouth:'wobble',tear:.8,look:[.1,.3]},{night:1,d:1.5,push:.15,s:{do:{ban:1},fx:[dark(.5)],sfx:[['heart',.1,.9],['heart',1.0,.9]]}})],
['I9',0,ck('khach','you',.4,.45,.25,{mood:'worry',eye:'open',lid:0,look:[.4,.2],...bitMieng('you')},{night:1,d:1.8,s:{do:{ban:1},sfx:[['silence',.1,1]]}})],
['I9',5,thap(.45,.08,.85,[q('you',.42,.45,.25,{mood:'worry',eye:'open',lid:.1,mouth:'flat',look:[.7,0]},{noShadow:1,a:t=>({y:-.12*eo(t/.6),p:{rot:1.35*eo(t/.6)}})})],{sfx:[['cloth',.2,.6],['silence',.8,1]]})],
['I10',0,{...BT,cam:[.65,.1,1.7,1.15,.2,.2,44],cam2:[.95,.1,1.15,1.2,.14,.25,40],ease:'lin',ents:[giay()],sfx:[['tiptoe',.2,.5]]}],
['I10',10,{...BT,cam:[1.12,.14,.85,1.2,.09,.3,32],ents:[giay()],sfx:[['note',.2,.6]]}],
['I10',16,{set:'bedroom',night:1,cam:[1.15,.72,.75,1.0,.56,-.5,36],blur:4,ents:[C('na',1.0,-.5,{mood:'sad',mouth:'flat',look:[0,.9],handL:[-22,36],handR:[22,36],frontL:1,frontR:1,bendL:1.6,bendR:-1.6,holdL:c=>{c.translate(22,10);c.scale(.62,.62);P.giaygap(c);},gripL:1})],fx:[nho]}],
['I11',0,{...BT,cam:[1.14,.13,.95,1.2,.09,.3,30],ents:[giay(1.2,{run:1})],sfx:[['paper',.1,.35],['paper',.7,.35]]}],
['I12',0,{...BT,...lo(1.12,.13,.7),ents:[giay(1.2),yI(1.0,{mood:'tender',mouth:'flat',turn:.35,look:[.7,.4],handR:[42,24],modeR:'open',frontR:1})],sfx:[['paper',.6,.4]]}],
['I12',8,{flat:tranh({k0:1.0,k1:1.35,na:(g,t)=>{g.save();g.translate(0,18);const s=.05+.0*t;g.scale(.052,.052);drawChar(g,'na',{mood:'sad',eye:'open',lid:.1,mouth:'flat',look:[0,-.8]},t);g.restore();}}),sfx:[['shine',.9,.4]]}],
['I12',16,{flat:(g,t,T,x)=>{const k=1+.12*t/T;paperBg(g,'#fffaf0','#efe4d2');g.save();g.translate(960,540);g.scale(k,k);g.lineWidth=7;g.strokeStyle='rgba(120,100,90,.35)';g.beginPath();g.moveTo(0,-700);g.lineTo(0,700);g.moveTo(-1200,120);g.lineTo(1200,120);g.stroke();g.translate(0,230);g.scale(1.05,1.05);drawChar(g,'na',{mood:'sad',eye:'open',lid:.1,mouth:'flat',look:[0,-.8]},t);g.restore();},sfx:[['silence',0,1]]}],
['I13',0,{flat:(g,t,T,x)=>{paperBg(g,'#fffaf0','#efe4d2');g.save();g.translate(960,1090);g.scale(3.9,3.9);drawChar(g,'na',{mood:'sad',eye:'open',lid:.05,mouth:'flat',look:[0,-.9],talk:x.talkAt('na',x.time),tear:.5},t);g.restore();}}],
['I14',0,ck('khach','you',IX-.12,.45,.25,{mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[.4,.9],turn:.15},{night:1,d:1.7,s:{do:{ban:1}}})],
['I15',0,{...GAN,ents:[giay(IX+.13,{}),yN({},{a:t=>({y:-.05*eo((t-.3)/.7),p:{lean:.16*eo((t-.3)/.7),noLegs:t>.6?1:0}})})]}],
['I16',0,{...GAN,ents:[co('na',IX+.1,.46,.03,.0625,.9,{mood:'sad',eye:'open',lid:.1,mouth:'flat',turn:-.3,look:[-.6,-.7]},{}),yN({lean:.16,look:[.7,.8]},{y:-.03})],sfx:[['ding',.9,.7]]}],
['I17',0,{...GAN,ents:[co('na',IX+.1,.46,.0625,.09,1.1,{mood:'neutral',mouth:'flat',turn:-.3,look:[-.6,-.7]},{}),yN({lean:.14,look:[.7,.7],handR:[46,26],modeR:'open',frontR:1},{y:-.02})],sfx:[['ding',1.1,.8]]}],
['I18',0,{...GAN,ents:[co('na',IX+.12,.46,.0625,.14,.2,{mood:'neutral',mouth:'smallsmile',turn:-.3,look:[-.6,-.5]},{}),yN({mouth:'smallsmile'}),X('spoon',IX+.25,.02,.42,.5)],sfx:[['pop',.2,.7]]}],
['I18',5,{...HAI,ents:[co('na',IX+.14,.46,.14,.25,.2,{mood:'neutral',mouth:'smallsmile',turn:-.3,look:[-.6,-.2]},{}),yN({mouth:'smile'})],sfx:[['pop',.2,.8]]}],
['I19',0,{...HAI,cam:[IX+.2,.27,1.3,IX,.19,.4,36],ents:[naI(.25),yN({mood:'tender',mouth:'smallsmile',look:[.7,0]})]}],
['I20',0,{...KN,...lo(IX+.05,.25,1.15),ents:[co('na',IX+.18,.42,.25,.5,.15,{turn:-.3,look:[-.6,.4]},{mood:'happy',mouth:'smallsmile'},{a:t=>({p:t>.5?{hd:[0,Math.max(0,Math.sin((t-.5)*9))*9]}:{}})}),yN({mouth:'smile',look:[.7,-.6]})],sfx:[['ding',.15,.8]]}],
['I21',0,ck('khach','na',IX+.18,.42,.5,{mood:'deadpan',mouth:'flat',turn:-.25,look:[-.6,.5]},{night:1,d:1.8})],
['I22',0,ck('khach','you',IX-.12,.45,.25,{mood:'worry',eye:'open',mouth:'flat',turn:.2,look:[.6,-.6]},{night:1,d:1.8,push:.1,a:t=>({p:t>.9?{mood:'tender',mouth:'smallsmile'}:{}})})],
['I23',0,{...KN,cam:[IX+.25,.7,2.1,IX+.05,.45,.35,42],ents:[co('na',IX+.25,.35,.5,1,.1,{turn:-.3,look:[-.6,.8]},{mood:'neutral',mouth:'flat'}),yN({mood:'open',mouth:'smile',look:[.7,-1]})],sfx:[['pop',.1,1],['ding',.15,.8]]}],
['I24',0,cu('khach','na',IX+.25,.35,0,{mood:'suspicious',mouth:'flat',turn:-.25,look:[-.6,.9]},{night:1,d:1.7,s:{on:K.on}})],
['I25',0,ck('khach','you',IX-.12,.45,.25,{mood:'sad',eye:'open',lid:.15,mouth:'smallsmile',turn:.2,look:[.6,-.7]},{night:1,d:1.8})],
['I26',0,{...KN,cam:[IX+.2,.55,1.7,IX+.08,.4,.35,40],ents:[quy('na',IX+.28,.3,1,{mood:'neutral',eye:'open',lid:.1,mouth:'flat',turn:-.3,look:[-.6,.7]}),yN({mood:'worry',mouth:'flat',look:[.7,-.6]})]}],
['I26',7,{...cu('khach','na',IX+.28,.3,-.13,{noLegs:1,mood:'sad',eye:'open',lid:.1,mouth:'flat',turn:-.2,look:[-.5,.6]},{night:1,d:1.6,push:.22,s:{on:K.on}})}],
['I26',16,{...cu('khach','na',IX+.28,.3,-.13,{noLegs:1,mood:'sad',eye:'open',lid:.12,mouth:'flat',look:[-.1,.9],handL:[20,30],handR:[-20,30],frontL:1,frontR:1},{night:1,d:1.8,dy:.0,s:{on:K.on,sfx:[['heart',.3,.5]]}})}],
['I27',0,{...KN,...lo(IX-.1,.16,.75),ents:[yN({mood:'sad',eye:'open',mouth:'flat',look:[.2,1],turn:0}),X('giaygap',IX+.08,.0,.5,.3)],sfx:[['paper',.2,.4]]}],
['I27',5,{flat:tranh({k0:1.12,k1:1.2,x:22,y:12}),sfx:[['note',.2,.6]]}],
['I27',12,{flat:tranh({k0:1.4,k1:1.55,x:-34,y:28}),sfx:[['note',.2,.6]]}],
['I28',0,{...cu('khach','you',-.4,.3,0,{mood:'sad',look:[0,.9]},{night:1,d:1.9,s:{on:K.on,fx:[nho]}})}],
['I28',8,ck('khach','you',IX-.12,.45,.25,{mood:'sad',mouth:'wobble',tear:.9,look:[.2,.8]},{night:1,d:1.6,push:.12,s:{sfx:[['heart',.2,.6]]}})],
['I29',0,{...KN,cam:[IX+.2,.5,1.5,IX+.08,.36,.35,40],ents:[quy('na',IX+.28,.3,1,{mood:'happy',eye:'open',lid:.25,mouth:'smile',turn:-.3,look:[-.6,.8]}),yN({mood:'tender',mouth:'smallsmile',tear:.4,look:[.7,-.5]})]}],
['I29',6,{...KN,cam:[IX+.3,.85,2.6,IX+.02,.38,.3,40],ents:[ngoi('na',IX+.3,.3,1,{mood:'happy',mouth:'smile',tilt:-.1}),ngoi('you',IX-.05,.45,.25,{mood:'happy',mouth:'smile',tilt:.12})],sfx:[['crickets',.2,.5]]}],
];
// ---- tiếng gõ dưới chân cửa
const mJ=(x,p={},o={})=>q('me',x,.42,.25,{mood:'tired',mouth:'flat',turn:-.3,look:[-.7,0],...p},o),yJ=(x,p={},o={})=>q('you',x,.44,.25,{mood:'worry',mouth:'flat',turn:.35,look:[.7,0],...p},o);
const J0={...KN,...lo(.05,.19,.95)},tuiJ=(x=.42,k=.6)=>X('bag',x,0,.38,k);
export const J=[
['J1',0,{flat:(g,t)=>{paperBg(g,'#3a3566','#262247');g.save();g.translate(960,540);g.beginPath();g.arc(0,0,370,0,7);g.fillStyle='#fffdf4';g.fill();g.lineWidth=34;g.strokeStyle=OUT;g.stroke();for(let i=1;i<=12;i++){const a=i/12*6.283-1.571;g.textBaseline='middle';txt(g,String(i),Math.cos(a)*285,Math.sin(a)*285+6,74);}g.lineCap='round';g.strokeStyle=OUT;for(const[a,l,w]of[[9/12*6.283-1.571,165,30],[-1.571+Math.min(0,(t-.4))*.25,240,18]]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.lineWidth=w;g.stroke();}g.beginPath();g.arc(0,0,24,0,7);g.fillStyle='#e8503a';g.fill();g.restore();},sfx:[['tick',.1,.8],['tick',.5,.8]]}],
['J1',3,{...KN,cam:[.3,.95,2.6,.7,.55,-.6,42],ents:[quy('na',.55,-.1,1,{mood:'open',mouth:'flat',look:[.8,-.1],turn:.4}),yJ(.12,{mood:'open',look:[.8,-.2]})],sfx:[['tap',.3,.8],['tap',.55,.8]]}],
['J1',9,{...KN,cam:[1.0,.35,-.9,1.3,.18,-2.4,40],ents:[],sfx:[['tap',.15,1],['tap',.4,1],['tap',.65,.9]]}],
['J2',0,{...YN,cam:[.45,.25,.15,-.42,.55,-1.7,50],ents:[meCua({mood:'worry',look:[0,-1],handR:[24,-86],modeR:'fist'}),X('bag',-.05,0,-1.25,.55)],sfx:[['crickets',0,.7]]}],
['J3',0,{...YN,do:{mo:1},cam:[.4,1.05,1.3,-.6,.75,-1.6,42],ents:[C('na',-.75,-1.55,{mood:'open',mouth:'flat',look:[0,0]},{a:t=>({p:{turn:t>.8?Math.sin((t-.8)*4)*.5:0,look:[t>.8?Math.sin((t-.8)*4):0,0]}})})],sfx:[['door',0,.9]]}],
['J3',9,{...YN,do:{mo:1},cam:[.25,.75,.75,-.55,.4,-1.5,44],ents:[C('na',-.8,-1.55,{mood:'open',mouth:'o',turn:.2},{a:t=>({p:{look:[.6,lerp(0,1,eo(t/.6))]}})}),meCua({mood:'worry',look:[-.7,-1],turn:-.3}),X('bag',-.05,0,-1.25,.55)],sfx:[['silence',.4,1]]}],
['J4',0,cu('yard','na',-.8,-1.55,0,{mood:'shock',turn:.2,look:[.5,.9]},{night:1,d:1.5,s:{do:{mo:1}}})],
['J5',0,{set:'street',night:0,cam:[-.8,.5,2.1,-.35,.38,.4,38],ents:[X('bag',-.95,.14,.42,.8,{},{a:t=>({x:-1.05+t*.16,rot:-.08})}),q('me',-.6,.5,.25,{mood:'tired',mouth:'flat',turn:.4,look:[.8,.2],lean:.32,handL:[-46,20]},{a:t=>({x:-.66+t*.16,y:.14+step(t,5)*.35,p:walk(t,5)})})],fx:[(g,t)=>{g.fillStyle='rgba(20,14,70,.52)';g.fillRect(0,0,1920,1080);const l=g.createRadialGradient(960,620,60,960,640,760);l.addColorStop(0,'rgba(255,205,120,.32)');l.addColorStop(1,'rgba(255,205,120,0)');g.fillStyle=l;g.fillRect(0,0,1920,1080);}],sfx:[['slide',.2,.5],['slide',1.2,.5],['wind',.4,.5]]}],
['J5',14,{set:'street',cam:[1.4,1.3,4.3,0,.6,.4,40],ents:[X('bag',-.15,.14,.42,.8,{},{a:t=>({x:-.2+t*.12})}),q('me',.15,.5,.25,{mood:'tired',turn:.4,lean:.32},{a:t=>({x:.18+t*.12,y:.14+step(t,5)*.35,p:walk(t,5)})})],fx:[(g,t)=>{g.fillStyle='rgba(20,14,70,.56)';g.fillRect(0,0,1920,1080);}],sfx:[['slide',.2,.4],['crickets',.1,.8]]}],
['J6',0,{...J0,ents:[tuiJ(.45),mJ(.24,{mood:'open',mouth:'o'}),yJ(-.16,{mood:'shock'})]}],
['J6',5,{...ck('khach','me',.24,.42,.25,{mood:'shock',turn:-.25,look:[-.7,0]},{night:1,d:1.8,s:{on:K.on,sfx:[['thud',.55,.8],['gasp',.2,.6]]}})}],
['J7',0,{...J0,ents:[tuiJ(.5),mJ(.2,{mood:'shock',eye:'open',lid:0,handL:[-46,-16],modeL:'open',frontL:1},{a:t=>({x:lerp(.26,.12,eo(t/.6))})}),yJ(-.12,{mood:'worry'})]}],
['J7',9,ck('khach','me',.12,.42,.25,{mood:'worry',turn:-.3,look:[-.7,.1]},{night:1,d:1.7})],
['J8',0,{...ck('khach','you',-.12,.44,.25,{mood:'open',turn:.3,look:[.7,0],handR:[44,-24],modeR:'point',frontR:1},{night:1,d:1.8})}],
['J8',4,{...J0,ents:[tuiJ(.5),mJ(.14,{mood:'open',mouth:'flat'}),yJ(-.14,{mood:'worry'})]}],
['J9',0,{...J0,...lo(0,.21,.78),ents:[mJ(.12,{mood:'worry',mouth:'flat',frontL:1},{a:t=>({p:{handL:t<1.3?[-56,-26+Math.sin(t*7)*8]:[-52,30+Math.sin(t*7)*8],modeL:'open'}})}),yJ(-.12,{mood:'sad',eye:'open',lid:.15})],sfx:[['cloth',.3,.4],['cloth',1.4,.4]]}],
['J10',0,ck('khach','me',.12,.42,.25,{mood:'tired',mouth:'smallsmile',turn:-.2,look:[.5,.4],sweat:1},{night:1,d:1.8})],
['J11',0,{...KN,...lo(.12,.05,.55),ents:[X('slippers',.12,0,.42,.25,{},{a:t=>({o:{t,y:0}})})],sfx:[['silence',0,1]]}],
['J11',6,{...KN,cam:[.45,.5,2.0,.12,.5,.4,44],ents:[tuiJ(.5),mJ(.14,{mood:'shock',float:1,...armsUp},{a:t=>({y:lerp(0,.5,eo((t-.9)/1.0))})}),yJ(-.16,{mood:'deadpan',look:[.7,-.8]})],sfx:[['slideup',.9,.9]]}],
['J12',0,{...KN,cam:[.4,1.0,2.6,.25,.95,.3,44],ents:[C('na',.7,.2,{mood:'shock',turn:-.3,look:[-.6,-.8]}),mJ(.14,{mood:'shock',float:1,...armsUp},{a:t=>({x:.14+Math.sin(t*1.6)*.12,y:lerp(.6,1.1,cl(t/2))+Math.sin(t*2.2)*.05,p:{rot:Math.sin(t*1.7)*.4}})}),yJ(-.16,{mood:'worry',look:[.6,-1]})],sfx:[['windlow',0,.8],['whoosh',.8,.4]]}],
['J12',16,{...KN,cam:[.3,.95,2.0,.3,.98,.3,42],ents:[C('na',.32,.25,{mood:'worry',look:[-.1,-1],handL:[-66,-112],handR:[66,-112],frontL:1,frontR:1,modeL:'open',modeR:'open',tilt:-.03}),mJ(.32,{mood:'worry',float:.6},{z:.3,a:t=>({x:.32+Math.sin(t*3)*.05,y:1.0+Math.sin(t*4)*.02})})],sfx:[['cloth',.3,.5]]}],
['J13',0,{...KN,cam:[.5,1.0,1.5,.32,.98,.3,42],cam2:[.45,.98,1.3,.32,.98,.3,42],ease:'lin',ents:[C('na',.32,.25,{mood:'neutral',eye:'open',lid:.1,mouth:'flat',look:[0,-1],handL:[-66,-112],handR:[66,-112],frontL:1,frontR:1,modeL:'open',modeR:'open'}),mJ(.32,{mood:'worry',float:.5,look:[0,.9],turn:0},{z:.3,a:bob(1.0,.02,3)})]}],
['J14',0,{...ck('khach','me',.32,.3,.25,{mood:'sad',eye:'open',lid:.3,mouth:'flat',float:.4,look:[0,.9]},{y:1.0,night:1,d:1.7})}],
['J15',0,{...KN,cam:[.45,.85,1.9,.32,.68,.3,40],ents:[C('na',.32,.25,{mood:'tender',mouth:'smallsmile',look:[0,1],handL:[2,30],handR:[-2,30],frontL:1,frontR:1,bendL:1.7,bendR:-1.7}),mJ(.32,{noLegs:1,mood:'sad',mouth:'smallsmile',turn:0,look:[0,-.6]},{z:.32,over:1,a:t=>({y:lerp(.8,.0,eo(t/.8))})})],sfx:[['softfall',0,.8]]}],
];
// ---- xưởng may
const mX=-1.05,MZ=-.5,tho=(p={})=>[['w1',-3.0,-1.85],['hanh',-1.0,-1.85],['w2',3.0,-1.85],['w3',1.9,-2.0]].map(([c,x,z],i)=>C(c,x,z,{noLegs:1,mood:'worry',mouth:'flat',look:[0,1],hd:[0,8],handL:[-4,44],handR:[4,44],...p},{y:-.08,mute:1,phase:i}));
const mW=(k,p={},o={})=>q('me',mX,MZ,k,{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[.3,.9],hd:[0,5],...p},o);
const lung=(p={},o={})=>C('qd',1.05,.75,{...sau,handL:[-30,-74],bendL:-1,modeL:'fist',holdL:c=>{c.save();c.translate(-10,0);c.scale(.95,.95);P.aotrang(c,{vet:1});c.restore();},...p},{mute:1,a:t=>({p:{tilt:Math.sin(t*9)*.03}}),...o});
const X0={...XM,cam:[-.1,1.45,3.3,-.2,1.0,-.5,45]};
const naK=(p={},o={})=>quy('na',.75,.2,1,{mood:'neutral',mouth:'flat',turn:-.3,look:[-.6,.8],...p},o);
const NHA={...KN,cam:[.35,.55,1.9,.2,.32,.35,42]};
const soi=(p={})=>({handR:[92,-96],frontR:1,modeR:'fist',holdR:c=>{c.translate(0,-4);c.scale(.62,.62);P.aotrang(c,{vet:1});},...p});
export const KK=[
['K1',0,{...X0,cam:[-1.4,1.7,4.6,0,1.15,-.8,46],cam2:[-.6,1.6,4.0,0,1.1,-.6,45],ease:'lin',ents:[...tho(),mW(1),lung()],sfx:[['fan',0,.5],['fan',1.3,.5]]}],
['K1',15,{flat:(g,t,T)=>{const k=1+.12*t/T;const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#e4eef2');q.addColorStop(1,'#a9c0cb');g.fillStyle=q;g.fillRect(0,0,1920,1080);g.translate(960,-60);g.rotate(Math.sin(t*3)*.02);g.scale(6.4*k,6.4*k);P.aotrang(g,{vet:.95});},sfx:[['sting',.6,.4]]}],
['K2',0,{...X0,shake:.06,shakeDecay:1,ents:[...tho(),co('me',mX,MZ,1,.5,1.35,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[.6,-.3],turn:.2},{mood:'sad',eye:'open'}),lung()],fx:[...gat(),song(1.0,1.2,.7)],sfx:[['sting',0,.6],['pop',1.35,.9]]}],
['K3',0,{...XM,cam:[-.95,.3,1.0,-.95,.42,-.5,48],shake:.06,shakeDecay:1,ents:[...tho(),co('me',mX,MZ,.5,.25,.95,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[.6,-.8],turn:.2},{mood:'sad',eye:'open'})],fx:[...gat(),song(1.1,1.3,.7)],sfx:[['pop',.95,.9]]}],
['K4',0,{...XM,cam:[-1.9,1.9,2.6,-.7,.35,-.7,44],cam2:[-2.2,2.4,3.4,-.6,.35,-.7,44],ease:'lin',ents:[...tho(),mW(.25),lung({holdL:undefined,handL:undefined})],sfx:[['silence',0,1]]}],
['K4',8,{...XM,cam:[-.6,1.25,.7,-1.0,.95,-1.85,40],ents:tho({mood:'sad',eye:'open',lid:.4,look:[0,1]}),sfx:[['fan',.2,.4],['fan',1.6,.4]]}],
['K4',16,ck('workshop','me',mX,MZ,.25,{mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[.2,.8]},{d:1.9,push:.15})],
['K5',0,ck('workshop','me',mX,MZ,.25,{mood:'tired',mouth:'flat',look:[-.3,.8]},{d:1.6,push:.15,s:{sfx:[['note',.6,.6]]}})],
['K6',0,ck('khach','you',-.05,.44,.25,{mood:'worry',mouth:'flat',turn:.3,look:[.7,0]},{night:1,d:1.8})],
['K7',0,ck('khach','me',.25,.42,.25,{mood:'tired',mouth:'smallsmile',turn:-.2,look:[-.5,.3]},{night:1,d:1.8,push:.1})],
['K7',6,ck('khach','me',.25,.42,.25,{mood:'sad',eye:'open',lid:.25,mouth:'flat',turn:-.05,look:[-.1,.8]},{night:1,d:1.55,push:.16,s:{sfx:[['note',.2,.4]]}})],
['K8',0,{...J0,cam:[.2,.27,1.35,.1,.19,.4,38],ents:[mJ(.27),yJ(-.05,{mood:'sad',eye:'open',lid:.2,mouth:'flat'})]}],
['K8',5,{...B,cam:[1.4,1.45,2.0,-.3,.75,-1.2,46],ents:[q('you',-1.0,-1.02,.25,{mood:'shock',talk:.55,handL:[-14,-40],handR:[14,-40],frontL:1,frontR:1},{y:.545})],fx:[nho,song(-1,.8,-1.02,'255,255,255',.05,2)],sfx:[['crickets',.1,.9]]}],
['K9',0,{...ck('khach','you',-.05,.44,.25,{...gian,turn:.2,look:[.4,-.3],handL:[-30,-20],handR:[36,-40],modeR:'fist',modeL:'fist',frontR:1},{night:1,d:2.1,a:t=>({y:Math.abs(Math.sin(t*8))*.012})})}],
['K10',0,ck('khach','me',.25,.42,.25,{mood:'tender',mouth:'smallsmile',turn:-.25,look:[-.6,.1]},{night:1,d:1.8})],
['K11',0,{...NHA,ents:[naK(),mJ(.25,{mood:'tired',look:[-.2,.6]}),yJ(-.08,{mood:'suspicious',look:[.6,-.2],handL:[34,-14],frontL:1}),tuiJ(.5,.7)]}],
['K11',13,{flat:nhaToi([['qd',620,1320,2.7,{noLegs:1,mood:'closed',mouth:'o',tilt:.12,look:[0,0]},t=>({squash:Math.sin(t*2)*.02})]],{truoc:(g,t)=>{g.fillStyle='#4c86c9';g.beginPath();g.roundRect(120,860,1050,320,90);g.lineWidth=16;g.strokeStyle=OUT;g.stroke();g.fill();for(let i=0;i<3;i++){const u=(t*.5+i/3)%1;g.globalAlpha=1-u;txt(g,'z',900+u*260+i*20,520-u*300,90+u*70,'#fff');}g.globalAlpha=1;}}),sfx:[['ngay',.1,.6]]}],
['K12',0,{...NHA,ents:[naK({turn:-.1,look:[-.5,.9]},{a:t=>({p:t>.9?{...camAo(1),handL:[6,8],handR:[-6,8]}:{handL:[-40,50],frontL:1}})}),tuiJ(.5,.7),mJ(.2,{turn:.3,look:[.7,-.6]}),yJ(-.12,{mood:'open',look:[.7,-.6]})],sfx:[['cloth',.3,.7],['cloth',.9,.6]]}],
['K12',8,{...KN,cam:[.8,.6,1.75,.92,.62,.2,42],ents:[naK({mood:'open',mouth:'flat',look:[.8,-.8],turn:.35,...soi()})],fx:[(g,t)=>{const l=g.createRadialGradient(960,-60,40,960,60,900);l.addColorStop(0,'rgba(255,230,150,.6)');l.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=l;g.fillRect(0,0,1920,1080);}],sfx:[['shine',.3,.6]]}],
['K13',0,{...cu('khach','na',.75,.2,-.13,{noLegs:1,mood:'shock',eye:'open',lid:0,mouth:'o',turn:-.2,look:[-.5,.6]},{night:1,d:1.7,push:.1,s:{on:K.on}})}],
['K14',0,ck('khach','me',.2,.42,.25,{mood:'open',mouth:'flat',turn:.2},{night:1,d:1.7,a:t=>({p:{look:[.5,lerp(.9,-.7,eo(t/.5))]}}),s:{sfx:[['heart',.3,.6]]}})],
['K15',0,{...NHA,cam:[.55,.6,1.6,.42,.4,.3,42],ents:[naK({mood:'happy',eye:'open',lid:.05,mouth:'smile',look:[-.6,.8],handL:[-52,50],modeL:'open',frontL:1}),mJ(.27,{mood:'worry',mouth:'smallsmile',turn:.3,look:[.7,-.7],tear:.5})]}],
['K16',0,{...NHA,ents:[naK({mood:'happy',mouth:'smile'}),mJ(.22,{mood:'tender',mouth:'smallsmile',turn:.3,look:[.7,-.6],tear:.5}),yJ(-.12,{mood:'open',mouth:'flat',look:[.7,-.4]})]}],
['K16',6,{...KN,...lo(.15,.3,1.35),ents:[co('me',.25,.42,.25,.5,.35,{mood:'shock',eye:'open',lid:0,...armsUp},{mood:'happy',mouth:'smile'}),yJ(-.14,{mood:'grin',look:[.6,-.9]})],fx:[rays('rgba(255,235,170,.35)',24,520)],sfx:[['ding',.35,1],['softrise',.1,.7]]}],
];
// ---- ngang nhau
const mL=(p={},o={})=>ngoi('me',.24,.36,.5,{mood:'tender',mouth:'flat',turn:-.35,look:[-.8,.1],...p},{w:.8,y:-.045,...o}),yM=(p={},o={})=>q('you',-.14,.44,.25,{mood:'neutral',mouth:'flat',turn:.35,look:[.8,-.1],...p},{...o});
const tuiL=X('bag',-.14,0,.42,.5),yT=(p={},o={})=>yM({look:[.8,0],...p},{y:.168,...o});
const LL={...KN,...lo(.05,.23,1.05)},LG={...KN,cam:[.12,.36,1.42,.05,.29,.4,38],cam2:[.1,.35,1.27,.05,.29,.4,37],ease:'lin'};
const naL=(p={},o={})=>quy('na',.95,.1,1,{mood:'neutral',mouth:'smallsmile',turn:-.3,look:[-.6,.7],...omGau(),...p},o);
const cM=(p,o={})=>({...KN,cam:[.3,.31,1.22,.22,.27,.36,34],...(o.push?{cam2:[.27,.3,1.05,.22,.275,.36,33],ease:'lin'}:{}),blur:4,ents:[mL(p)],...o}),cT=(p,o={})=>ck('khach','you',-.14,.44,.25,{turn:.25,look:[.7,0],...p},{y:.168,night:1,d:1.8,...o});
export const L=[
['L1',0,{...KN,...lo(.05,.34,1.5),ents:[q('me',.24,.36,.5,{mood:'tender',mouth:'smallsmile',turn:-.3,look:[-.6,.9]}),yM({look:[.7,-1]})]}],
['L1',8,{...KN,...lo(.05,.3,1.35),ents:[q('me',.24,.36,.5,{mood:'tender',mouth:'smallsmile',turn:-.3,look:[-.6,.6]},{a:t=>{const u=eo((t-.2)/.7);return u>.55?{y:-(90-26)/215*.5-.045,p:{sit:1,footL:[-51,-66],footR:[51,-66]}}:{y:-.14*u,p:{noLegs:u>.2?1:0}};}}),yM({look:[.7,-.6]})],sfx:[['cloth',.3,.7]]}],
['L1',14,{...LG,ents:[mL(),tuiL,yT()],fx:[(g,t,T,tm,pr)=>{const a=pr(-.14,.41,.44),b=pr(.24,.41,.36),u=cl((t-.5)/.7);g.setLineDash([18,18]);g.lineWidth=7;g.lineCap='round';g.strokeStyle='rgba(255,240,180,.9)';g.beginPath();g.moveTo(a.x+80,a.y);g.lineTo(lerp(a.x+80,b.x-150,u),lerp(a.y,b.y,u));g.stroke();}],sfx:[['note',.3,.6]]}],
['L2',0,cM({mood:'neutral',look:[-.7,.1]})],
['L3',0,cT({mood:'neutral',mouth:'flat'})],
['L3',5,cT({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[.5,.4]},{push:.12})],
['L4',0,cM({mood:'shock',eye:'open',lid:.05,mouth:'flat',look:[-.6,.2]},{push:1,sfx:[['silence',.1,1]]})],
['L4',5,{...Y,cam:[.4,1.25,2.2,.85,1.05,-.5,42],ents:[X('cong',2.1,0,-1.0,1),C('me',.9,-.5,{...gian,talk:.85,turn:-.4,look:[-.8,0],handR:[40,8],holdR:c=>{c.translate(6,-4);P.banhmi(c);},frontR:1,handL:[-40,-46],modeL:'open'},{mute:1})],fx:[nho],sfx:[['note',.1,.6]]}],
['L4',11,cM({mood:'sad',eye:'open',lid:.3,mouth:'flat',look:[-.2,.9]})],
['L5',0,{...LG,ents:[mL({mood:'sad',eye:'open',lid:.2}),tuiL,yT()]}],
['L5',7,cM({mood:'tired',mouth:'flat',look:[-.5,.5]})],
['L5',17,cM({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[-.6,.2]},{push:1,sfx:[['heart',1.0,.6]]})],
['L6',0,{flat:(g,t,T)=>{paperBg(g,'#4a3f6b','#2c2447');const N=[['qd',300,1.75,{...sau}],['me',760,1.6,{}],['you',1220,1.5,{}],['na',1640,1.4,{}]],at=[0,.0,.85,1.6];N.forEach(([c,x,s,p],i)=>{const on=t>at[i]+.25;g.save();g.translate(x,930);g.scale(s,s);drawChar(g,c,{...p,...(i===0?{}:on&&i<3&&t>at[i+1]?{mood:'angry',talk:.85,turn:.35,look:[.8,0]}:on?{mood:'shock',eye:'open',lid:0,mouth:'flat',turn:-.2,look:[-.7,-.2]}:{mood:'neutral',mouth:'flat'})},t);g.restore();if(i<3){const t0=[0,.85,1.6][i],u=(t-t0)*2.2;if(u>0)for(let k=0;k<3;k++){const v=u-k*.28;if(v<0||v>1)continue;g.globalAlpha=1-v*.7;g.lineWidth=16;g.lineCap='round';g.strokeStyle='#ff6046';g.beginPath();g.arc(x+70,480+i*70,80+v*260,-.45,.45);g.stroke();g.globalAlpha=1;}}});},sfx:[['whoosh',.05,.7],['whoosh',.9,.7],['whoosh',1.65,.7]]}],
['L7',0,{set:'bedroom',night:1,cam:[1.1,.8,1.4,1.1,.58,-.5,36],ents:[C('na',1.0,-.5,{mood:'sad',mouth:'flat',look:[.1,.8],tilt:.08,...omGau()})],fx:[nho],sfx:[['note',.1,.6]]}],
['L7',12,{flat:(g,t,T)=>{const k=1+.05*t/T;g.translate(960,540);g.scale(k,k);g.translate(-960,-540);paperBg(g,'#2b3a6b','#141c42');g.fillStyle='#fff';for(let i=0;i<40;i++){g.globalAlpha=.4+.4*Math.sin(t*2+i);g.fillRect((i*397)%1920,(i*173)%460,5,5);}g.globalAlpha=1;g.fillStyle='#24472f';g.fillRect(-50,900,2020,240);const nha=(x,w,h,c,r,n)=>{g.lineWidth=14;g.lineJoin='round';g.strokeStyle=OUT;g.beginPath();g.rect(x-w/2,900-h,w,h);g.stroke();g.fillStyle=c;g.fill();g.beginPath();g.moveTo(x-w/2-34,900-h);g.lineTo(x,900-h-120);g.lineTo(x+w/2+34,900-h);g.closePath();g.stroke();g.fillStyle=r;g.fill();g.beginPath();g.rect(x-46,900-h*.62,92,84);g.stroke();g.fillStyle='#ffd98a';g.fill();txt(g,n,x,985,62,'#fff');};nha(330,360,300,'#b9c4d2','#5b7f8f','Xưởng may');nha(1420,340,290,'#ffd98f','#c9573d','Nhà bạn');const u=cl(t/2.3),x=lerp(420,1180,eo(u*.9)),a=u<1?1:cl(1-(t-2.3)/.5);for(let i=0;i<4;i++){g.globalAlpha=a*(1-i*.2);g.lineWidth=20-i*3;g.lineCap='round';g.strokeStyle='#ff6046';g.beginPath();g.arc(x-i*50,700,70+i*4,-.8,.8);g.stroke();}g.globalAlpha=1;},sfx:[['wind',.1,.7]]}],
['L7',23,{set:'bedroom',night:1,cam:[1.15,.72,.75,1.0,.7,-.5,34],cam2:[1.08,.7,.5,1.0,.7,-.5,32],ease:'lin',blur:5,ents:[C('na',1.0,-.5,{mood:'closed',mouth:'smallsmile',tilt:.1,...omGau()})],fx:[nho],sfx:[['heart',.3,.5],['silence',1.1,1]]}],
['L8',0,cT({mood:'worry',mouth:'flat'})],
['L9',0,cM({mood:'tender',mouth:'smallsmile'})],
['L9',6,{...LG,ents:[mL({mood:'tender',handL:[-50,6],modeL:'open',frontL:1}),tuiL,yT({mood:'sad',eye:'open',lid:.15})]}],
['L10',0,cM({mood:'sad',eye:'open',lid:.15,mouth:'flat',tear:.8},{push:1,sfx:[['silence',0,1]]})],
['L11',0,{...LG,ents:[mL({mood:'tender',mouth:'smallsmile',tear:.5,handL:[-54,-6],modeL:'open',frontL:1}),tuiL,yT({mood:'tender',eye:'open',tear:.5})]}],
['L11',7,cM({mood:'tender',mouth:'smile',tear:.4})],
['L12',0,cT({mood:'tender',mouth:'smallsmile',tear:.6})],
['L13',0,{...Y,cam:[.4,1.25,2.2,.85,1.05,-.5,42],ents:[X('cong',2.1,0,-1.0,1),C('me',.9,-.5,{...gian,talk:.85,turn:-.4,look:[-.8,0],handL:[-40,-46],modeL:'open'},{mute:1})],fx:[nho,...gat(.6)],sfx:[['thunder',.2,.3]]}],
['L13',8,{...LG,ents:[mL({mood:'tender',mouth:'smile',handL:[-54,-6],modeL:'open',frontL:1}),tuiL,yT({mood:'happy',mouth:'smile'})],sfx:[['note',.2,.6]]}],
['L14',0,{...KN,do:{ban:1},cam:[1.4,.75,2.7,1.0,.55,.35,42],ents:[co('me',1.25,.28,.5,1,.75,{noLegs:1,mood:'open',mouth:'flat',look:[-.5,.2]},{mood:'shock'},{a:t=>({y:lerp(-.2,-.62,eo((t-.75)/.3))})}),co('you',.45,.45,.25,1,.75,{mood:'open',look:[.6,0],...trum},{mood:'shock',...armsUp,onHead:undefined})],fx:[flash('#fff',.2),rays('rgba(255,235,170,.4)',26,560)],sfx:[['softrise',.1,.9],['ding',.75,1],['pop',.75,1]]}],
['L14',8,{...KN,do:{ban:1},cam:[.65,1.1,2.1,.45,.95,.4,40],ents:[C('you',.45,.45,{mood:'shock',...armsUp}),X('khan',.45,1.5,.46,.9,{},{a:t=>({y:1.35+.55*Math.sin(cl(t/1.0)*Math.PI),rot:t*3})})],sfx:[['whoosh',.05,.7]]}],
['L14',15,{...KN,do:{ban:1},cam:[1.5,.5,1.55,1.25,.42,.3,42],shake:.05,ents:[C('me',1.25,.28,{noLegs:1,mood:'shock',eye:'open',lid:0,look:[0,-.8]},{a:t=>({y:lerp(-.98,-.86,eo(t/.75))})})],fx:[boom('CỘP!',1500,230,140,.72)],sfx:[['thud',.72,1]]}],
['L15',0,{...KN,do:{ban:1},cam:[1.35,.42,1.2,1.25,.32,.3,40],ents:[C('me',1.25,.28,{noLegs:1,mood:'shock',eye:'closed',brow:[4,.4],mouth:'wobble'},{y:-.86})]}],
['L16',0,{...KN,do:{ban:1},cam:[1.0,.9,2.7,.95,.55,.3,42],ents:[C('me',1.25,.28,{noLegs:1,mood:'happy',mouth:'grin',look:[-.6,0]},{y:-.86}),C('you',.45,.45,{mood:'happy',mouth:'grin',turn:.3}),C('na',2.0,.3,{mood:'deadpan',mouth:'flat',turn:-.35,look:[-.7,.5]})]}],
];
// ---- sáng hôm sau
const G=.545,nguY=(p={},o={})=>[C('you',-1.42,-1.42,{rot:-1.5,mood:'closed',...p},{y:.3,noShadow:1,...o}),X('blanket',-1.08,.66,-1.05,1.0,{},{over:1,a:t=>({o:{t}})})];
const mX2={...XM,cam:[-.1,1.45,3.3,-.15,1.1,-.5,44]};
const qdM=(p={},o={})=>C('qd',.75,-.35,{mood:'tired',mouth:'flat',turn:-.3,look:[-.5,.3],...p},{mute:1,...o});
const dtQ=c=>{c.rotate(.1);c.scale(.8,.8);P.phone(c,{col:'#ff9a8a'});};
export const MM=[
['M1',0,{...B,cam:[1.2,1.6,2.9,-.3,1.05,-1.6,46],ents:nguY(),sfx:[['birds',0,.8]]}],
['M2',0,{...Y,cam:[.4,1.25,2.2,.85,1.05,-.5,42],shake:.05,shakeDecay:1.3,ents:[X('cong',2.1,0,-1.0,1),C('me',.9,-.5,{...gian,turn:-.4,look:[-.8,0],handR:[40,8],holdR:c=>{c.translate(6,-4);P.banhmi(c);},frontR:1,handL:[-40,-46],modeL:'open'})],fx:[...gat(.8),song(.8,1.2,-.5)]}],
['M3',0,{...B,cam:[-.55,1.1,.55,-1.35,.7,-1.35,36],ents:nguY({mood:'closed',brow:[5,.3],mouth:'wobble'}),sfx:[['heart',.2,.6],['heart',1.0,.6]]}],
['M4',0,{...B,cam:[-.5,1.1,.5,-1.35,.7,-1.35,36],ents:[C('you',-1.42,-1.42,{rot:-1.5,mood:'open',mouth:'flat',look:[.4,.4]},{y:.3,noShadow:1,a:t=>({p:{blink:t<.35?1:0}})}),X('blanket',-1.08,.66,-1.05,1.0,{},{over:1})],sfx:[['silence',0,1]]}],
['M4',5,{...B,cam:[1.0,1.5,2.0,-1.0,.65,-1.2,42],ents:[C('you',-1.0,-1.1,{noLegs:1,mood:'open',mouth:'smallsmile',handL:[-56,0],handR:[56,0],modeL:'open',modeR:'open'},{y:.36,a:t=>({p:{turn:Math.sin(t*3)*.4}})}),X('blanket',-1.3,.6,-.95,1.05)]}],
['M5',0,{...Y,cam:[1.2,1.25,3.1,1.7,.95,-.6,42],ents:[X('cong',2.1,0,-1.0,1,{mo:1}),C('me',1.9,-.7,{mood:'neutral',mouth:'flat',turn:.4,look:[.8,0]},{a:t=>({x:lerp(1.4,1.8,cl(t/.9)),y:t<.9?step(t,8):0,p:t<.9?walk(t,8):{turn:lerp(.4,-.4,eo((t-1.1)/.4)),look:[lerp(.8,-.8,eo((t-1.1)/.4)),0]}})})],sfx:[['step',.2,.4],['step',.6,.4]]}],
['M5',13,{...B,cam:[.3,1.15,1.6,-.6,.78,-1.1,42],ents:[...nguY({mood:'open',mouth:'flat',look:[.5,.5]}),C('me',-.05,-.65,{mood:'tender',mouth:'smallsmile',turn:-.35,look:[-.7,.4]},{a:t=>({x:lerp(.6,-.05,eo(t/.7)),y:lerp(0,-.3,eo((t-.6)/.5)),p:{noLegs:t>.8?1:0,...(t<.6?walk(t,7):{})}})})],sfx:[['step',.1,.3],['step',.4,.3],['cloth',.8,.5]]}],
['M6',0,{...B,cam:[.1,1.0,.75,-.45,.8,-1.0,42],ents:[...nguY({mood:'happy',eye:'open',lid:.2,mouth:'smile',look:[.6,.6]}),C('me',-.1,-.7,{noLegs:1,mood:'tender',mouth:'smile',turn:-.35,look:[-.7,.5],lean:-.12},{y:-.3})]}],
['M7',0,{...mX2,ents:[...tho({mood:'worry'}),C('me',mX,MZ,{mood:'neutral',mouth:'flat',turn:.2,look:[.6,-.2]}),lung()],sfx:[['fan',0,.5]]}],
['M8',0,{...mX2,shake:.06,shakeDecay:1,ents:[...tho({mood:'worry'}),C('me',mX,MZ,{mood:'neutral',mouth:'flat',turn:.2,look:[.6,-.2]}),lung()],fx:[...gat(),song(1.0,1.2,.7)],sfx:[['sting',0,.5]]}],
['M9',0,cu('workshop','me',mX,MZ,0,{mood:'neutral',eye:'open',lid:.12,mouth:'flat',turn:.15,look:[.5,-.1]},{d:1.8,push:.2,s:{sfx:[['silence',.1,1]]}})],
['M10',0,cu('workshop','me',mX,MZ,0,{mood:'neutral',eye:'open',lid:.15,mouth:'smallsmile',turn:.15,look:[.5,-.1]},{d:1.6})],
['M11',0,{...mX2,cam:[1.0,1.9,4.4,0,1.0,-.8,44],ents:[...tho({mood:'open',mouth:'o',look:[.2,-.1],hd:[0,0]}),C('me',mX,MZ,{mood:'neutral',mouth:'flat',turn:.2,look:[.6,-.2]}),lung({handL:[-24,20]})],sfx:[['silence',0,1]]}],
['M11',5,{...XM,cam:[-.55,1.3,.6,-1.0,1.05,-1.85,38],ents:[C('hanh',-1.0,-1.85,{noLegs:1,look:[.7,0],mouth:'flat',mood:'open'},{mute:1,a:t=>{const u=eo((t-1.6)/.7);return{y:lerp(-.1,.06,u),p:{hd:[0,lerp(10,-3,u)],squash:lerp(.05,-.03,u),mouth:u>.5?'smallsmile':'flat',turn:.3}};}})],sfx:[['softrise',1.6,.6]]}],
['M12',0,cu('workshop','qd',.75,-.35,0,{mood:'shock',eye:'open',lid:0,mouth:'flat',turn:-.2,look:[-.5,0]},{d:1.8})],
['M12',6,{...XM,cam:[1.15,1.25,1.4,.85,1.05,-.35,40],ents:[qdM({mood:'worry',mouth:'flat',look:[.6,.9],handR:[16,-6],frontR:1,holdR:dtQ})],fx:[(g,t,T,tm,pr)=>{const a=pr(.98,1.02,-.3);g.lineCap='round';for(let i=0;i<3;i++){const u=(t*1.7+i/3)%1;g.globalAlpha=1-u;g.lineWidth=15;g.strokeStyle='#ff6046';g.beginPath();g.arc(a.x,a.y,60+u*300,-1.2,1.2);g.stroke();g.beginPath();g.arc(a.x,a.y,60+u*300,1.95,4.33);g.stroke();}}],shake:.015,shakeDecay:.2,sfx:[['ring',0,.4],['evil',.5,.5],['evil',1.3,.5]]}],
['M13',0,{...XM,cam:[.5,1.35,4.3,.35,.85,1.1,42],ents:[X('ghe',.62,0,1.2,.85,{},{a:t=>({x:lerp(.0,.62,eo(t/.9))})}),qdM({mood:'worry',mouth:'smallsmile',look:[-.7,.3]},{x:1.15,z:1.1}),C('me',-.1,1.1,{mood:'tender',mouth:'smile',turn:.35,look:[.8,.1],handR:[46,30],frontR:1},{a:t=>({x:lerp(-.6,.05,eo(t/.9))})})],sfx:[['slide',.1,.7]]}],
];
// ---- đoạn cuối
const lopN=kids({mood:'neutral',look:[0,.4]});
const sanOB={set:'yard',cam:[.1,1.15,3.2,0,.85,0,42]},ongB=(p={},o={})=>C('ong',.45,-.05,{noLegs:1,mood:'neutral',mouth:'flat',look:[0,.6],handL:[-22,34],handR:[22,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(38,-4);P.paper(c);},...p},{y:.1,...o}),baB=(p={},o={})=>C('ba',-.85,.1,{mood:'tender',mouth:'smallsmile',turn:.35,look:[.7,.1],handL:[10,30],handR:[-10,30],frontL:1,frontR:1,...p},o);
const am={c1:'#7a5a6b',c2:'#4a3350',san:'#33233c'};
export const N=[
['N1',0,{set:'classroom',cam:[.7,1.4,.9,.1,1.05,-2.0,42],ents:[C('co',-.5,-2.1,{mood:'happy',eye:'open',lid:.2,mouth:'smile',turn:.3,look:[.7,.5]},{y:.1}),C('you',.65,-1.75,{mood:'happy',mouth:'smile',turn:-.3,look:[-.7,-.4],handL:[-40,10],frontL:1,holdL:c=>{c.translate(-8,-6);c.scale(.62,.62);P.sach(c);}},{y:.1})],sfx:[['bell',0,.5]]}],
['N1',7,{flat:trang({k0:1.0,k1:1.12}),sfx:[['page',.1,.7]]}],
['N2',0,{flat:(g,t,T)=>{g.save();trang({k0:1.22,k1:1.28,x:190,y:0})(g,t,T);g.restore();const s=back((t-.35)/.25);if(t>.35){g.save();g.translate(1085,330);g.rotate(-.12);g.scale(s,s);g.beginPath();g.ellipse(0,0,150,120,0,0,7);g.lineWidth=14;g.strokeStyle='#e3342b';g.stroke();txt(g,'7',0,62,190,'#e3342b',"'Patrick Hand'");g.restore();}},sfx:[['scribble',.3,.8]]}],
['N2',4,{flat:(g,t,T)=>{g.save();trang({k0:1.3,k1:1.42,x:-300,y:20})(g,t,T);g.restore();const s=back((t-2.0)/.25);if(t>2.0){g.save();g.translate(420,440);g.rotate(-.1);g.scale(s,s);g.beginPath();g.ellipse(0,0,185,130,0,0,7);g.lineWidth=16;g.strokeStyle='#e3342b';g.stroke();txt(g,'10',0,66,200,'#e3342b',"'Patrick Hand'");g.restore();}},sfx:[['scribble',.6,.6],['stamp',2.0,.9],['shine',2.2,.8]]}],
['N3',0,{...K,cam:[.2,1.0,2.6,.05,.75,.3,40],ents:[C('na',.45,.3,{mood:'open',mouth:'flat',turn:-.3,look:[-.7,-.4]}),C('you',-.4,.3,{mood:'happy',mouth:'smile',turn:.3,look:[.7,.4]})]}],
['N4',0,cu('khach','you',-.4,.3,0,{mood:'happy',eye:'open',lid:.15,mouth:'smile',turn:.25,look:[.7,.4]},{d:1.7,s:{on:K.on}})],
['N4',4,cu('khach','na',.45,.3,0,{mood:'happy',mouth:'smile',turn:-.2},{d:1.6,s:{on:K.on,sfx:[['shine',.1,.6]]}})],
['N5',0,{set:'street',cam:[-.4,1.35,5.4,-.2,1.0,.4,44],ents:[['co',-2.6,.3,1],['chu',-1.2,.8,1],['ba',.3,.2,-1],['bs',1.5,.8,1],['k1',-.4,1.2,1],['khach',2.7,.3,-1]].map(([c,x,z,d],i)=>C(c,x,z,{mood:['neutral','tired','neutral','sad','sad','neutral'][i],mouth:'flat',turn:.4*d,look:[.6*d,i>2?.6:0]},{mute:1,a:t=>({x:x+d*t*.3,y:step(t+i,5),p:walk(t+i*.4,5)})})),sfx:[['street',0,.5]]}],
['N5',10,cu('street','k1',.2,.6,0,{mood:'sad',eye:'open',lid:.25,mouth:'flat',look:[.1,.7]},{hh:.98,d:1.9,push:.12,a:t=>({x:.1+t*.05})})],
['N5',15,{flat:nhaToi([['chu',620,1180,2.5,{mood:'tired',mouth:'flat',turn:-.4,look:[-.8,.1]}],['k2',1360,1130,1.9,{mood:'sad',mouth:'flat',look:[-.3,.9],turn:.1}]],am),sfx:[['note',.2,.6]]}],
['N6',0,{flat:nhaToi([['chu',700,1180,2.5,{mood:'worry',mouth:'flat',turn:.3,look:[.7,.3]}],['k2',1300,1130,1.9,{mood:'sad',eye:'open',mouth:'flat',look:[0,.9]}]],am)}],
['N6',8,{flat:nhaToi([['bs',1180,1150,2.3,{noLegs:1,mood:'tired',mouth:'flat',look:[0,.9],handL:[-20,40],handR:[20,40],frontL:1,frontR:1}]],{c1:'#5b5f8f',c2:'#373a66',truoc:g=>{g.beginPath();g.roundRect(560,880,1240,90,26);g.lineWidth=16;g.strokeStyle=OUT;g.stroke();g.fillStyle='#c98b52';g.fill();g.save();g.translate(1180,890);g.scale(2,2);P.bowl(g,{});g.restore();}}),sfx:[['note',.2,.5]]}],
['N6',16,{flat:nhaToi([['w2',840,1180,2.3,{mood:'worry',mouth:'flat',turn:.4,look:[.8,.2]},t=>walk(t,6)],['k3',1450,1130,1.9,{mood:'sad',mouth:'flat',look:[.2,.9],turn:.3}]],am),sfx:[['step',.2,.3],['step',.7,.3]]}],
['N6',21,{flat:nhaToi([['chu',800,1430,2.5,{noLegs:1,mood:'tender',mouth:'smallsmile',turn:.35,look:[.8,-.1]},t=>({squash:.0})],['k2',1270,1130,1.9,{mood:'open',mouth:'flat',turn:-.35,look:[-.8,-.1]}]],am),sfx:[['cloth',.1,.6]]}],
['N6',25,{flat:nhaToi([['w2',830,1420,2.4,{noLegs:1,mood:'tender',mouth:'smallsmile',turn:.35,look:[.8,0],handR:[44,16],modeR:'open',frontR:1}],['k3',1250,1130,1.9,{mood:'neutral',mouth:'smallsmile',turn:-.35,look:[-.8,0]}]],am)}],
['N6',29,{flat:nhaToi([['chu',830,1430,2.5,{noLegs:1,mood:'happy',mouth:'smile',turn:.35,look:[.8,-.1],handR:[52,-6],modeR:'open',frontR:1}],['k2',1240,1130,1.9,{mood:'happy',mouth:'smile',turn:-.35}]],am),sfx:[['shine',.2,.5]]}],
['N7',0,cu('yard','ba',-.85,.1,0,{mood:'open',mouth:'flat',turn:.2,look:[.4,-.2],handL:[14,-18],handR:[-14,-18],frontL:1,frontR:1},{d:1.8,a:t=>({p:{tilt:Math.sin(t*5)*.03}}),s:{sfx:[['birds',0,.6]]}})],
['N8',0,{...sanOB,ents:[X('ghe',.52,0,-.12,.86),ongB(),baB({lean:.12})],sfx:[['silence',0,1]]}],
['N9',0,{...sanOB,cam:[.7,1.1,2.1,.5,.9,-.05,38],ents:[X('ghe',.52,0,-.12,.86),ongB({},{a:t=>({p:{handL:[-22,lerp(10,44,eo((t-.1)/.5))],handR:[22,lerp(10,44,eo((t-.1)/.5))],turn:lerp(0,.5,eo((t-1.1)/.4)),look:[lerp(0,.9,eo((t-1.1)/.4)),lerp(.6,0,eo(t/.6))]}})})],sfx:[['paper',.2,.7]]}],
['N10',0,cu('yard','ong',.45,-.05,.1,{noLegs:1,mood:'open',mouth:'flat',turn:.35,look:[.8,0]},{d:1.7})],
['N11',0,cu('yard','ba',-.85,.1,0,{mood:'angry',lid:.3,turn:.3,look:[.7,0],...hips},{d:1.6})],
['N12',0,cu('yard','ong',.45,-.05,.1,{noLegs:1,mood:'smug',mouth:'smirk',look:[-.6,.1]},{d:1.7,push:.12,s:{sfx:[['shine',.5,.5]]}})],
['N13',0,{...sanOB,ents:[X('ghe',.52,0,-.12,.86),ongB({mood:'happy',eye:'open',lid:.25,mouth:'smile',turn:-.35,look:[-.8,0]}),baB({mood:'suspicious',mouth:'smallsmile'},{a:t=>({p:t>1.5?{mood:'happy',mouth:'smile'}:{}})})],fx:[(g,t,T)=>{g.globalAlpha=cl((t-T+.6)/.6);g.fillStyle='#160c26';g.fillRect(0,0,1920,1080);}]}],
];
