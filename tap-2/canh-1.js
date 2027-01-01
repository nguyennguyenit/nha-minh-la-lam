// Hook, the blanket house, testing the new law.
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,h,boom,rays,flash,dark,bubble,cross,hips,armsUp,cu,walk,step,bob,hold2,txt,paperBg,HAND,cups} from '/dung-canh.js';
import {K,KN,phone2,tent,noTent,tentAt,fishy,na,lon,cuNa,tuoi,ghe,menuR,bowl2,clock,plan,game,skinLegs} from '/tap/do-dung.js';
const boys=(a={},b={})=>[ghe('you',-3.05,{mood:'grin',look:[0,.9],...phone2,...a}),ghe('bao',-2.25,{mood:'grin',look:[0,.9],...phone2,...b})];
const cuYou=(p,o={})=>cu('khach','you',-3.05,-1.42,.2,{noLegs:1,...p},{more:[],...o});
const thunder=t=>.3+.7*(Math.sin(t*37)>.1?1:0);
const law=(p={},o={})=>({...K,...o,ents:[na(6,-.35,.95,{mood:'angry',...p})]});
const memory=(g)=>{g.strokeStyle='#fff6df';g.lineWidth=70;g.strokeRect(0,0,1920,1080);g.fillStyle='rgba(255,214,140,.16)';g.fillRect(0,0,1920,1080);};
const list4=(g,t)=>{paperBg(g,'#ffd9e6','#f7a8c4');const L=['Lát nữa','Tí nữa','Để mai','Năm phút nữa'];g.save();g.translate(960,540);g.rotate(-.02);g.beginPath();g.roundRect(-620,-440,1240,880,30);g.fillStyle='#fffdf4';g.fill();g.lineWidth=12;g.strokeStyle='#2b1740';g.stroke();L.forEach((s,i)=>{const u=back((t-.12-i*.33)/.22);if(t<.12+i*.33)return;g.save();g.translate(-90,-300+i*165);g.scale(u,u);txt(g,s,0,30,104,'#2b1740',HAND);g.beginPath();g.moveTo(400,-10);g.lineTo(440,34);g.lineTo(520,-64);g.lineWidth=24;g.lineCap=g.lineJoin='round';g.strokeStyle='#e8503a';g.stroke();g.restore();});if(t>1.6){const u=back((t-1.6)/.25);g.translate(0,370);g.scale(u,u);txt(g,'= +1 TUỔI',0,26,120,'#d6336c');}g.restore();};
export const H=[
['H1',0,{...cuYou({mood:'happy',mouth:'smile',look:[0,.9],...phone2},{d:2.0,f:32}),fx:[bubble('Lát nữa nhé!',1400,240,.5,480)],sfx:[['pop',.5,.6]]}],
['H1',7,{...K,on:noTent,cam:[.2,.9,3.4,.05,.72,.2,36],blur:3,ents:[lon(6,7,.75,0,.3,{mood:'open',mouth:'o',look:[0,-.4],handL:[-30,-10],handR:[30,-10],modeL:'open',modeR:'open'})],fx:[boom('+1 TUỔI',1400,300,150,.85,'#ffb3d1')],sfx:[['slideup',.7,1]]}],
['H2',0,{...K,cam:[.3,1.0,3.9,.0,.72,.2,36],ents:[C('na',0,.25,{mood:'happy',mouth:'smile',handL:[-30,-30],handR:[30,-30],modeL:'open',modeR:'open'},{y:.03})],sfx:[['birds',0,.4]]}],
['H3',0,{...KN,on:noTent,cam:[-.25,.45,3.3,.05,.85,.2,44],blur:3,ents:[lon(6,22,.35,.05,.2,{mood:'suspicious',...hips},{},.9)],fx:[rays('rgba(255,179,209,.4)',30,470),tuoi(22,1450,300,.95)],sfx:[['slideup',.3,1],['sting',.95,.7]]}],
['H4',0,{...KN,on:noTent,cam:[.2,.85,3.6,.05,1.02,.2,38],blur:3,ents:[C('nal',.42,.2,{mood:'suspicious',...hips,turn:-.4,look:[-.7,.8]}),C('you',-.42,.35,{mood:'worry',turn:.4,look:[.7,-1],...hold2('book',{},-4,16,18,.6)})]}],
['H5',0,{...cu('khach','you',-.42,.35,0,{mood:'deadpan',look:[.5,-.5]},{d:1.9,b:4,push:.5,night:1,s:{on:noTent}}),sfx:[['silence',0,1]]}],
['H5',3,{...cu('khach','you',-.42,.35,0,{mood:'shock',look:[0,0]},{d:1.25,f:30,b:5,night:1,s:{on:noTent}}),fx:[boom('NHÓC?!',960,190,170,.35)],sfx:[['sting',.35,.8]]}],
];
export const O=[
['O1',0,{set:'yard',cam:[-1.0,1.5,6.6,-2.0,1.7,-2,46],cam2:[-1.4,1.4,5.4,-2.2,1.6,-2,44],ease:'lin',ents:[],sfx:[['birds',0,.7]]}],
['O1',6,{...K,cam:[1.5,1.35,4.6,0,.68,.2,40],cam2:[.6,1.05,3.9,0,.68,.2,38],ents:[],sfx:[['pop',0,.6],['cloth',.1,.8]]}],
['O2',0,{flat:(g,t,T)=>plan([.1,T*.27,T*.5])(g,t),sfx:[['page',0,.7],['pop',.15,.6],['scribble',.6,.6]]}],
['O2',11,{...K,cam:[-.9,.75,3.1,.05,.68,.3,36],blur:3,ents:[na(6,.05,.8,{mood:'smug',mouth:'smile',...hips})],sfx:[['shine',.1,.6]]}],
['O3',0,{...K,cam:[-1.0,.95,3.4,.1,.72,.2,38],ents:[C('na',.1,.62,{mood:'happy',mouth:'smile',handL:[-46,-26],modeL:'open',...menuR}),X('bat',.62,.04,.25,.8,{ten:'Anh',col:'#ffd45c',canh:1})],fx:[bubble('Mời vào!',1330,250,.3,400)],sfx:[['ding',.25,.6]]}],
['O3',7,{...K,cam:[.4,1.5,4.3,-1.5,.72,-.5,44],ents:[...boys(),na(6,-.5,.85,{mood:'happy',mouth:'smile',turn:-.5,look:[-1,-.2],handL:[-52,-30],modeL:'open',...menuR})]}],
['O4',0,{...K,cam:[-1.75,1.05,1.6,-2.62,.9,-1.42,38],ents:boys().map((e,i)=>({...e,a:t=>({p:{tilt:Math.sin(t*9+i*2)*.04,squash:Math.sin(t*13+i)*.015}})})),sfx:[['tick',.1,.5],['tick',.35,.5],['tick',.6,.5],['tick',.9,.5]]}],
['O4',8,{flat:game({hp:.55}),sfx:[['zoom',0,.5],['pop',.3,.5],['pop',.7,.5]]}],
['O5',0,{...cuYou({mood:'neutral',mouth:'smile',look:[0,.9],...phone2},{d:1.9,f:31}),sfx:[['silence',.9,.6]]}],
['O6',0,{flat:clock(9),sfx:[['tick',0,.8],['ding',.5,.6]]}],
['O6',2,{...K,on:tentAt(.9),cam:[-.7,1.1,2.9,-1.75,.7,-.7,42],ents:[...boys(),na(6,-.6,-.3,{mood:'open',mouth:'smile',turn:-.5,look:[-.9,-.2]},{a:t=>({x:lerp(-.2,-1.15,cl(t/1.0)),y:step(t),p:t<1?walk(t,8):{}})})],sfx:[['step',.1,.4],['step',.45,.4],['step',.8,.4]]}],
['O7',0,cuNa(6,-1.2,-.3,{mood:'tender',mouth:'smile',turn:-.35,look:[-.8,-.5],tilt:.08},{d:1.7,dx:-.35,s:{on:tentAt(.9)}})],
['O8',0,{...K,cam:[-1.9,1.1,.95,-2.62,.95,-1.42,36],ents:boys({mood:'evil'},{mood:'yell'}),fx:[bubble('BÙM! CHÍU!',1290,215,.1,470,1)],sfx:[['pop',.1,.6]]}],
['O9',0,{flat:clock(10),sfx:[['tick',0,.8],['ding',.5,.6]]}],
['O9',2,{...K,on:tentAt(.9),cam:[-.4,.8,2.7,-1.0,.62,-.1,36],blur:3,ents:[na(6,-1,-.1,{mood:'worry',mouth:'smallsmile',turn:-.35,look:[-.3,.9],...bowl2()},{a:t=>({x:lerp(-.55,-1.25,cl(t/1.6)),y:step(t,5)*.6,p:t<1.6?walk(t,5):{}})})],sfx:[['step',.2,.4],['step',.7,.4],['step',1.2,.4]]}],
['O10',0,cuNa(6,-1.25,-.1,{mood:'sad',mouth:'flat',turn:-.3,look:[-.8,-.5],...bowl2()},{d:1.95,dx:-.3,dy:-.1,f:34,s:{on:tentAt(.9)}})],
['O11',0,cuYou({mood:'neutral',mouth:'smile',look:[0,.9],...phone2},{d:1.9,f:31})],
['O11',4,{...K,cam:[-2.0,1.2,1.5,-2.75,1.05,-1.42,40],ents:boys({float:.4,noLegs:0}).map((e,i)=>i?e:{...e,a:t=>({y:rise(t,.55,.2,.62,.5)})}),sfx:[['slideup',.5,.8]]}],
['O12',0,{...K,cam:[-1.2,.42,.9,-1.62,.34,-.6,34],blur:4,ents:[X('feet',-1.62,.0,-.6,1.05,{},{a:t=>({o:{t},y:rise(t,.1,.02,.34,.8)})})],sfx:[['softrise',.05,.9]]}],
['O12',5,{set:'sky',cam:[.1,1.05,3.3,0,.95,0,34],ents:[C('you',0,0,{mood:'happy',mouth:'smile',float:.6,look:[0,.9],...phone2},{a:bob(0,.06,2)})],wind:2,fx:[boom('+1 m',1420,300,170,(8/11)*1.9)],sfx:[['slideup',1.2,.9]]}],
['O13',0,{...K,cam:[1.0,.75,3.5,-.35,.72,.3,36],blur:3,ents:[C('you',-1.55,.75,{mood:'happy',mouth:'smile',float:.7,look:[0,.9],...phone2},{a:bob(.42,.03,2)}),C('na',-.35,.95,{mood:'sad',turn:-.35,look:[-.8,.6],handL:[-8,34],frontL:1,holdL:c=>{c.translate(-14,0);c.scale(.75,.75);P.menu(c);}})]}],
['O13',5,{...K,cam:[-.75,.62,2.5,-1.55,.45,.75,32],blur:5,ents:[X('feet',-1.55,.4,.75,1.05,{},{a:t=>({o:{t,y:6},y:.4+Math.sin(t*2)*.03})})],sfx:[['windlow',0,.5]]}],
['O14',0,{...law(),cam:[.35,.8,2.9,-.35,.66,.95,34],cam2:[.2,.78,2.5,-.35,.66,.95,34],ease:'lin',blur:4,ents:[na(6,-.35,.95,{mood:'neutral',look:[0,.9],frontL:1,frontR:1},{a:t=>({p:{handL:[-8,34],handR:[14,34],frontL:1,holdL:t<1.75?(c=>{c.translate(18,-4);c.scale(.75,.75);P.menu(c,{fold:cl((t-.5)/.7)});}):null}})})],sfx:[['paper',.5,.9],['cloth',1.7,.7]]}],
['O14',10,{...law({mood:'deadpan',look:[-.4,-.6]}),cam:[-.05,.85,2.35,-.35,.74,.95,30],cam2:[-.1,.82,2.0,-.35,.74,.95,29],ease:'lin',blur:6,fx:[dark(.5)],sfx:[['sub',0,.8]]}],
['O15',0,{...law({mood:'angry',look:[-.4,-.6],turn:-.15}),night:1,cam:[-.1,.78,2.3,-.35,.72,.95,31],cam2:[-.2,.74,1.9,-.35,.73,.95,29],ease:'lin',blur:6,on:(u,t)=>{u.lamp.intensity=13*thunder(t);},fx:[dark(.8)],sfx:[['wind',0,.7]]}],
['O15',7,{...law({mood:'angry',pigUp:1.3,frontR:1,handR:[62,-80],modeR:'point',handL:[-40,20]}),night:1,cam:[.15,.16,2.5,-.3,.82,.95,42],dutch:-.1,shake:.05,shakeDecay:2,blur:2,on:(u,t)=>{u.lamp.intensity=13*thunder(t);},fx:[flash('#fff',.25),rays('rgba(255,179,209,.45)',34,430),dark(.7)],sfx:[['thunder',0,1]]}],
['O16',0,{...K,cam:[-.95,1.25,2.6,-1.55,1.2,.4,36],blur:4,ents:[C('you',-1.55,.4,{mood:'neutral',mouth:'smile',float:.7,look:[0,.9],...phone2},{a:bob(.45,.03,2)})]}],
['O17',0,{...K,cam:[-.6,1.35,4.2,-1.0,1.25,.4,44],ents:[C('you',-1.55,.4,{mood:'open',mouth:'o',float:1,tuftUp:.6,look:[.2,.9],...phone2},{a:t=>({y:rise(t,.12,.45,1.35,.55)})}),na(6,-.35,.95,{mood:'suspicious',look:[-.6,-1],turn:-.3})],fx:[boom('+1 m',1240,300,150,.3)],sfx:[['slideup',.1,1]]}],
['O17',5,{...K,cam:[.45,.75,3.0,-.3,.7,.95,36],blur:3,ents:[lon(6,7,.75,-.35,.95,{mood:'open',mouth:'o',look:[0,.8],handL:[-26,-6],handR:[26,-6],modeL:'open',modeR:'open'})],fx:[tuoi(7,1450,330,.95)],sfx:[['slideup',.7,1],['pop',1,.6]]}],
];
const stand=(a,b)=>[C('you',-1.15,.95,{mood:'evil',turn:.3,look:[.8,.2],...a}),C('bao',-1.95,.75,{mood:'grin',turn:.3,look:[.8,0],...b})];
const hoi=(n,p={},o={})=>cuNa(n,-.25,.95,{mood:'tender',mouth:'smile',turn:-.3,look:[-.7,-.4],...p},{d:1.8,dx:-.3,s:{on:tentAt(.75)},...o});
const cuB=(p,o={})=>cu('khach','you',-1.15,.95,0,{turn:.25,look:[.8,.2],...p},{d:1.7,dx:.35,s:{on:tentAt(.75)},...o});
const lonShot=(a,b,o={})=>({...K,on:tentAt(.75),cam:[.45,.85,3.0,-.25,.74,.95,36],blur:3,ents:[lon(a,b,.1,-.25,.95,{mood:'open',mouth:'smile',look:[0,.6],handL:[-28,-8],handR:[28,-8],modeL:'open',modeR:'open'})],fx:[tuoi(b,1450,320,.15)],sfx:[['slideup',.05,1],['pop',.2,.6]],...o});
// Tuan drifts up a step with every empty "later"
const len=(y0,y1,p,o={})=>({...K,on:tentAt(.75),cam:[-.5,1.05+y1*.72,3.35,-1.0,.86+y1*.74,.95,38],blur:3,ents:[C('you',-1.15,.95,{turn:.25,float:.7,look:[.8,-.1+y1*.5],...p},{a:t=>({y:rise(t,.12,y0,y1,.5)})})],sfx:[['slideup',.08,.8]],...o});
export const R=[
['R1',0,{...K,cam:[-1.6,1.1,1.5,-2.25,.95,-1.42,34],ents:[ghe('bao',-2.25,{mood:'shock',turn:.4,look:[1,.1],handR:[60,-20],modeR:'point'})],sfx:[['gasp',0,.7]]}],
['R2',0,{...K,on:tentAt(.75),cam:[-.8,1.6,3.2,-1.5,1.75,.4,36],blur:3,ents:[C('you',-1.55,.4,{mood:'sweat',mouth:'grin',float:.8,handR:[26,-40],frontR:1},{a:bob(1.2,.04,2.2)})],fx:[bubble('Thì… tao ham chơi!',1330,230,.35,640)],sfx:[['pop',.35,.6]]}],
['R2',7,{...K,on:tentAt(.75),cam:[-.7,.9,3.6,-1.4,.75,.4,40],shake:.1,ents:[C('you',-1.55,.4,{mood:'shock',...armsUp},{a:t=>({y:1.2*Math.max(0,1-Math.pow(t/.35,2)),p:{squash:t>.35?.22*Math.exp(-(t-.35)*7):0}})}),na(7,-.35,.95,{mood:'deadpan',look:[-.7,0]})],fx:[boom('BỊCH!',1330,330,160,.36)],sfx:[['slidedown',0,.7],['thud',.35,1]]}],
['R2',12,{...K,on:tentAt(.75),cam:[-1.3,1.05,3.2,-1.55,.95,.85,36],ents:stand({look:[-.8,0],turn:-.35},{look:[.8,0],turn:.35,mood:'evil'}),sfx:[['evil',0,.6]]}],
['R3',0,{...K,on:tentAt(.75),cam:[-.1,.95,3.4,-.95,.82,.85,38],ents:[C('bao',-1.35,.8,{mood:'grin',turn:.35,lean:.12,look:[.8,.4],handR:[44,10],modeR:'open'}),na(7,-.4,.95,{mood:'neutral',turn:-.3,look:[-.8,-.4]})]}],
['R4',0,{...hoi(7,{mood:'deadpan',mouth:'flat',look:[0,0],turn:0},{d:2.0,dx:0}),sfx:[['crickets',.1,1]]}],
['R4',5,{...cu('khach','bao',-1.35,.8,0,{mood:'sad',mouth:'flat',look:[.5,.3]},{d:1.8,s:{on:tentAt(.75)}}),sfx:[['badsing',0,.0]]}],
['R5',0,hoi(7)],
['R6',0,len(0,.55,{mood:'evil'})],
['R7',0,lonShot(7,8)],
['R8',0,len(.55,1.1,{mood:'smug',handR:[66,-30],modeR:'point'})],
['R9',0,lonShot(8,9,{cam:[-.95,.7,3.0,-.25,.78,.95,36]})],
['R10',0,len(1.1,1.62,{mood:'yell',tuftUp:.6})],
['R11',0,lonShot(9,10,{cam:[.2,.4,3.1,-.25,.86,.95,40],dutch:.05})],
['R11',3,{...K,cam:[.3,1.15,5.0,-.55,1.32,-.1,46],ents:[fishy,C('you',-1.15,.95,{mood:'shock',float:1,turn:.25,look:[.8,.9],handL:[-34,-30],modeL:'open',handR:[34,-30],modeR:'open'},{a:bob(1.62,.03,2)}),C('na10',-.2,.95,{mood:'grin',turn:-.2,look:[-.6,-1],...hips}),C('bao',-2.05,.7,{mood:'yell',look:[.5,-1],handR:[36,-60],modeR:'point',handL:[-24,-50],modeL:'open'})]}],
['R11',5,{flat:list4,sfx:[['page',0,.6],['stamp',.12,.6],['stamp',.45,.6],['stamp',.78,.6],['stamp',1.11,.6],['shine',1.6,.8]]}],
['R12',0,{...K,on:tentAt(.75),cam:[-.3,2.1,2.9,-1.05,2.28,.95,38],blur:3,ents:[C('you',-1.15,.95,{mood:'sweat',mouth:'grin',float:.9,handR:[26,-40],frontR:1},{a:bob(1.62,.03,2.2)})],fx:[bubble('Anh nói thử thôi mà!',1370,300,.5,680)],sfx:[['pop',.5,.6]]}],
['R12',7,{...K,on:tentAt(.75),cam:[-.35,1.15,4.4,-.75,.95,.6,42],shake:.1,ents:[C('you',-1.15,.95,{mood:'shock',...armsUp},{a:t=>({y:1.62*Math.max(0,1-Math.pow(t/.42,2)),p:{squash:t>.42?.24*Math.exp(-(t-.42)*7):0}})}),C('na10',-.2,.95,{mood:'deadpan',turn:-.3,look:[-.7,-.2]}),C('bao',-2.05,.7,{mood:'grin',look:[.8,0]})],fx:[boom('PHỊCH!',1330,300,160,.43)],sfx:[['slidedown',0,.7],['thud',.42,1]]}],
['R12',10,{...K,on:tentAt(1.8),cam:[-.5,1.05,-.3,-.95,1.0,-2.05,32],blur:4,fg:false,ents:[fishy],sfx:[['bubble',.1,.9]]}],
['R12',16,{...K,on:tentAt(1.8),cam:[-.85,.98,-.95,-.95,.94,-2.05,28],blur:5,fg:false,ents:[fishy],sfx:[['pop',.05,.6]]}],
['R12',20,{...K,on:tentAt(1.8),cam:[-.1,1.0,1.2,-.95,.95,-2.05,30],blur:3,fg:false,ents:[fishy],sfx:[['bubble',.3,.9],['silence',.8,1]]}],
['R12b',0,{...K,on:tentAt(1.8),cam:[-.35,.95,3.3,-.42,.78,.95,34],blur:3,ents:[C('you',-.78,1.0,{mood:'suspicious',turn:.3,look:[.7,.4],handR:[78,-96],frontR:1,modeR:'open'},{a:t=>({y:.075*eo((t-.2)/.4)})}),C('na10',-.12,.95,{mood:'open',mouth:'smallsmile',turn:-.25,look:[-.7,0]})],sfx:[['tiptoe',.1,.6]]}],
['R12b','+0',{...K,on:tentAt(1.8),cam:[-.2,.85,3.9,-.2,.62,.95,35],blur:3,ents:[C('you',-.78,.95,{mood:'deadpan',turn:.3,look:[.7,.1]},{y:.075}),C('na10cd',-.12,.95,{mood:'grin',turn:-.25,look:[-.7,.1],...hips}),X('dep',.5,.03,1.15,.9)],sfx:[['boing',.05,.5],['silence',.4,1]]}],
['R13',0,{...K,on:tentAt(.75),cam:[-1.2,1.0,2.9,-1.55,.95,.85,33],blur:3,ents:stand({mood:'open',mouth:'o',turn:-.4,look:[-.9,0],handL:[-40,-28],frontL:1,modeL:'open'},{mood:'open',turn:.4,look:[.9,0]}).map((e,i)=>i?e:{...e,a:t=>({p:{talk:.4+.4*Math.sin(t*19)}})}),fx:[bubble('Bí mật nhé…',560,200,.2,470,1)],sfx:[['pop',.2,.5]]}],
['R13',9,{set:'home',night:1,cam:[-1.6,.2,1.7,-1.95,.95,-.55,42],blur:2,fg:false,dutch:.1,ents:[C('na',-2.0,-.55,{mood:'angry',pigUp:1.4,frontR:1,handR:[62,-82],modeR:'point',handL:[-52,-10],modeL:'open'})],fx:[rays('rgba(255,230,120,.35)',30,450),memory],sfx:[['thunder',0,.8]]}],
['R13',18,{set:'sky',cam:[0,1.1,5.6,0,.95,0,36],fx:[memory],ents:[C('you',-.6,.3,{mood:'shock',float:1,...armsUp},{a:bob(0,.09,2.1)}),C('me',.55,0,{mood:'shock',float:.8,...armsUp},{a:bob(.15,.08,1.8)}),C('ong',-1.75,-.2,{mood:'worry',float:.8},{a:bob(.1,.08,1.6)}),C('ba',1.75,-.1,{mood:'grin',float:.8},{a:bob(-.1,.09,2.4)})],sfx:[['whoosh',0,.8]]}],
['R14',0,{...K,on:tentAt(.75),cam:[-1.35,1.0,2.4,-1.75,.95,.8,31],blur:4,ents:[C('bao',-1.75,.8,{mood:'open',turn:.35,look:[.8,0],handR:[40,-34],modeR:'point'})]}],
['R15',0,{...K,on:tentAt(.75),cam:[-1.0,1.0,2.7,-1.5,.95,.85,32],blur:4,shake:.04,ents:[C('you',-1.15,.95,{mood:'sweat',turn:-.45,look:[-.6,0],handL:[-88,-34],frontL:1,modeL:'open'}),C('bao',-1.9,.8,{mood:'shock',mouth:'flat',look:[.9,.3]})],sfx:[['splat',.02,.5]]}],
['R16',0,{...K,on:tentAt(.75),cam:[-.05,.98,2.75,.05,.93,.7,30],blur:4,ents:[C('na10',.05,.7,{mood:'sad',eye:'open',lid:.15,mouth:'o',turn:-.35,look:[-.8,0]})],sfx:[['silence',0,1]]}],
['R16','+0',{...K,on:tentAt(.75),cam:[.7,1.0,3.5,-.95,.9,.8,38],ents:[C('you',-1.05,.95,{mood:'sweat',turn:.3,look:[.9,0]}),C('bao',-1.85,.75,{mood:'sweat',look:[.9,0]}),C('na10',.05,.7,{mood:'sad',turn:-.35,look:[-.8,0]})]}],
['R17',0,cuB({mood:'happy',mouth:'grin',sweat:1,handR:[52,-10],modeR:'open'},{d:1.6})],
['R18',0,{...K,on:tentAt(.75),cam:[-.4,.95,3.2,-.5,.9,.8,34],blur:3,ents:[C('you',-1.05,.95,{mood:'sweat',mouth:'teeth',turn:.3,look:[.6,.4]}),C('na10',.05,.7,{mood:'worry',mouth:'flat',turn:-.35,look:[-.8,0]})]}],
['R18',7,cuB({mood:'worry',look:[.6,.5],turn:.1},{d:1.6,push:.35})],
['R18',11,{...hoi(10,{mood:'worry',mouth:'flat',look:[.2,.95],turn:0,handL:[-20,8],handR:[20,8],frontL:1,frontR:1,modeL:'open',modeR:'open'},{d:2.0,dx:.1}),sfx:[['heart',.2,.6]]}],
['R19',0,{...cu('khach','you',0,1.1,0,{mood:'suspicious',look:[0,0]},{d:1.7,dx:.05,f:31}),sfx:[['pop',0,.4]]}],
['R19',8,{...cu('khach','you',0,1.1,0,{mood:'suspicious',look:[0,0],handR:[64,-26],modeR:'point'},{d:1.6,dx:0,f:31}),sfx:[['zoom',0,.6]]}],
['R19',12,{...cu('khach','you',0,1.1,0,{mood:'grin',look:[0,.7],handR:[30,64],frontR:1,modeR:'point'},{d:2.1,dx:.1,f:32}),fx:[bubble('Bình luận nhé!',1400,820,.05,560)],sfx:[['pop',.05,.8]]}],
['R19',15,{...cu('khach','you',0,1.1,0,{mood:'deadpan',look:[0,0]},{d:1.15,dx:0,f:30,push:.2}),sfx:[['silence',1.4,1]]}],
];
