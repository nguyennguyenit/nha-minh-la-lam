// Mở đầu, tối hôm trước, bảy giờ sáng, và hộp bút của Bảo.
import {P} from '/props.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,flash,dark,cross,hips,armsUp,walk,step,bob,cu,notes} from '/dung-canh.js';
import {fishy} from '/tap-2/do-dung.js';
import {K,KN,nho,q,co,ck,lo,ngoi,quy,chay,song,gat,phut,camTranh,omGau,bitTai,nutDK,veTranh} from '/tap/do-dung.js';
const YN={set:'yard',night:1},Y={set:'yard'},B={set:'bedroom'},BN={set:'bedroom',night:1};
const gian={mood:'angry',brow:[6,.5]};
const cua=[-.36,-1.35]; // chỗ mẹ đứng trước cửa
const tui=(x,z,k=.55)=>X('bag',x,0,z,k);
export const meCua=(p={},o={})=>q('me',cua[0],cua[1],.25,{mood:'tired',mouth:'flat',look:[-.2,-1],...p},o);
export const H=[
['H1',0,{...K,cam:[.1,.95,3.3,0,.75,.3,38],shake:.04,shakeDecay:1.2,ents:[co('you',-.45,.3,1,.5,.55,{mood:'shock',turn:.2,...armsUp},{mood:'shock'}),C('ba',1.2,.5,{...gian,talk:.85,turn:-.5,look:[-.8,.3],handL:[-60,-40],modeL:'point',frontL:1},{mute:1})],fx:[...gat(),song(1.1,1.2,.5)],sfx:[['sting',0,.6],['pop',.56,.9]]}],
['H1',7,{...K,...lo(0,.16,.95),ents:[co('you',0,.4,.5,.25,.12,{mood:'shock',look:[0,-.8],...armsUp},{mood:'shock'})],fx:[phut(1450,300,.12)],sfx:[['pop',.12,1]]}],
['H2',0,{...YN,cam:[.5,1.5,1.6,-.6,1.15,-1.8,44],ents:[],sfx:[['crickets',0,.7]]}],
['H2',8,{...YN,cam:[-.2,1.12,-.6,-.42,1.05,-1.75,34],cam2:[-.15,.5,-.35,-.38,.24,-1.45,36],ease:'io',ents:[meCua(),tui(-.12,-1.3)],sfx:[['softfall',.6,.6]]}],
['H2',13,{...YN,cam:[.45,.2,-.05,-.42,.62,-1.7,52],ents:[meCua({mood:'worry',handR:[24,-86],modeR:'open',tilt:-.08},{a:t=>({y:Math.max(0,Math.sin(t*5))*.05})}),tui(-.05,-1.25)],sfx:[['step',.3,.4],['step',.95,.4],['step',1.55,.4]]}],
['H3',0,ck('yard','me',...cua,.25,{mood:'worry',mouth:'flat',look:[.1,-.9]},{d:2.1,push:.15,night:1,more:[tui(-.1,-1.4)],s:{sfx:[['tap',.05,.7],['tap',.25,.6]]}})],
];
// ---- tối hôm trước
const MAY={x:1.05,z:.22},may=(o={},e={})=>X('mayao',MAY.x,0,MAY.z,.85,o,{a:t=>({o:{t,...o}}),...e});
const me1=(p={},o={})=>C('me',1.0,-.05,{noLegs:1,mood:'tired',mouth:'flat',look:[-.2,.9],handL:[-6,46],handR:[18,46],...p},{y:.02,...o});
const coc=(x=.63,y=.505,o={},e={})=>X('coc',x,y,.27,.8,o,e);
const PH={...KN,cam:[.35,1.2,3.5,.25,.85,.1,42]};
const tang=(x=-.55)=>C('you',x,.4,{mood:'happy',mouth:'smile',look:[.3,.6]},{a:t=>{const u=(t*1.55)%1,f=Math.sin(Math.min(1,u*3)*Math.PI);return{p:{footR:[22+f*26,-4-f*24]}};}});
const bongT=(x=-.38)=>X('ball',x,.4,.46,1,{},{a:t=>{const u=(t*1.55+.18)%1;return{y:.28+Math.sin(u*Math.PI)*.5,o:{r:t*4}};}});
export const A=[
['A1',0,{...KN,cam:[-2.0,1.55,4.0,-.6,1.35,-1.6,48],cam2:[-.8,1.4,3.8,.3,1.05,-.4,46],ease:'lin',ents:[may({run:1}),me1()],sfx:[['crickets',0,.5]]}],
['A1',7,{...KN,cam:[1.5,1.05,2.0,1.05,.88,0,40],cam2:[1.4,1.05,1.75,1.05,.9,0,40],ease:'lin',ents:[me1({mood:'tired',tilt:.06}),may({run:1})],sfx:[['fan',0,.5],['fan',1.3,.5]]}],
['A2',0,{...PH,ents:[me1(),may({run:1}),coc(),tang(),bongT()],sfx:[['tap',.3,.6],['tap',.95,.6],['tap',1.6,.6],['tap',2.25,.6]]}],
['A2',9,{...KN,cam:[-.1,.85,1.9,-.5,.72,.4,38],ents:[tang(),bongT()],sfx:[['tap',.2,.6],['silence',.5,1]]}],
['A2',11,{...KN,cam:[-.6,1.0,2.2,-.5,.8,.4,40],ents:[tang(),bongT()],fx:[1,2,3,4].map(i=>boom(String(i),1180+i*150,240,150,.02+i*.24-.2,'#ffe14d',(i%2-.5)*.2)),sfx:[1,2,3,4].map(i=>['tap',i*.24-.18,.8])}],
['A3',0,{...KN,cam:[.2,.95,2.3,.25,.7,.3,42],ents:[me1(),may({run:1}),coc(.63,.505,{},{a:t=>({rot:t>.62?-.5*eo((t-.62)/.1):0})}),X('ball',-.3,.5,.5,1,{},{a:t=>{const u=cl(t/.62);return{x:lerp(-.4,.55,u),y:.5+Math.sin(u*Math.PI)*.75+(u>=1?Math.min(.3,(t-.62)*.9):0),o:{r:t*9}};}}),C('you',-.95,.35,{mood:'shock',footR:[50,-30],look:[.8,.2],...armsUp})],sfx:[['whoosh',0,.8],['clink',.6,1]]}],
['A3',8,{...KN,cam:[.85,.85,1.15,.78,.6,.25,38],blur:4,ents:[may({vet:0},{a:t=>({o:{t,vet:1.5*eo((t-.35)/.7)}})}),coc(.62,.5,{},{a:t=>({rot:-1.5*eo(t/.3),x:lerp(.62,.66,cl(t/.3)),y:lerp(.52,.56,cl(t/.3)),o:{day:1-cl((t-.15)/.4)}})})],sfx:[['clink',0,.8],['splash',.2,.8]]}],
['A3',14,{...cu('khach','me',1.0,-.05,.02,{noLegs:1,mood:'shock',look:[-.3,.9]},{night:1,d:1.6,s:{on:K.on,sfx:[['gasp',.05,.7],['silence',.5,1]]}})}],
['A4',0,{...KN,cam:[.55,1.05,1.75,.85,1.15,0,38],cam2:[.6,1.05,1.5,.9,1.17,0,37],ease:'lin',dutch:-.06,shake:.07,shakeDecay:1.4,ents:[me1({...gian,look:[-.7,.2],turn:-.3,handR:[40,-30],modeR:'open'}),may({vet:1.5})],fx:[...gat(),song(.95,1.15,0)],sfx:[['sting',0,.5]]}],
['A5',0,{...KN,cam:[.15,1.1,3.3,.2,.85,.1,42],ents:[me1({...gian,mouth:'frown',look:[-.8,.2]}),may({vet:1.5}),X('ball',.15,.12,.7,1),C('you',-.75,.4,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[.7,.2],lean:-.05})],sfx:[['silence',0,1]]}],
['A5',4,{...KN,cam:[-.62,1.0,-.75,-.95,1.0,-2.05,34],blur:4,fg:false,ents:[X('fish',-.95,.84,-2.05,.95,{renamed:1,t:0})],sfx:[['bubble',0,.4],['silence',.5,1]]}],
['A6',0,cu('khach','you',-.75,.4,0,{mood:'worry',mouth:'wobble',look:[.6,-.2],turn:.2,handR:[26,-6],modeR:'open',frontR:1},{night:1,s:{on:K.on}})],
['A7',0,{...cu('khach','me',1.0,-.05,.02,{noLegs:1,...gian,look:[-.7,.3],turn:-.35,handL:[-70,-26],modeL:'point',frontL:1},{night:1,d:1.7,lx:-.12,s:{on:K.on,shake:.06,shakeDecay:1.6}}),fx:[...gat(),song(.9,1.15,0)]}],
['A8',0,{...KN,cam:[.6,1.0,3.0,.9,.8,-1.4,42],ents:[C('you',.7,-1.2,{mood:'sad',look:[.5,.8],turn:.3},{a:t=>({x:lerp(.4,1.25,cl(t/1.0)),z:lerp(-1,-2.1,cl(t/1)),y:step(t,7),p:walk(t,7)})})],sfx:[['step',.1,.4],['step',.5,.4],['door',.7,.6]]}],
['A8',4,{...cu('bedroom','you',.1,-.6,0,{mood:'sad',lid:.3,look:[0,.8]},{night:1,d:1.5,push:.25,s:{fx:[dark(.4)],sfx:[['heart',.1,.7],['heart',1.0,.7]]}})}],
['A9',0,{...BN,cam:[.5,1.1,3.0,.55,.75,-.6,42],ents:[C('you',.1,-.6,{mood:'sad',lid:.3,look:[-.4,.8],turn:-.2}),C('na',1.3,-.5,{mood:'happy',mouth:'smile',turn:-.35,look:[-.8,-.2],...camTranh()},{a:t=>({x:lerp(2.1,1.0,eo(t/1.2)),y:t<1.2?step(t,9):0,p:t<1.2?walk(t,9):{}})})],sfx:[['step',.2,.3],['step',.6,.3],['step',1,.3]]}],
['A10',0,cu('bedroom','na',1.0,-.5,0,{mood:'happy',mouth:'smile',eye:'open',lid:.1,turn:-.2,look:[-.6,-.6],...camTranh(0,8)},{night:1,d:2.3,dy:.1,ly:-.06,s:{sfx:[['shine',.1,.4]]}})],
['A11',0,{...BN,cam:[.55,.75,.75,.15,1.02,-.6,40],dutch:.08,shake:.09,shakeDecay:1.4,ents:[C('you',.1,-.6,{...gian,turn:.45,look:[.8,.3],handR:[64,-20],modeR:'open',frontR:1})],fx:[...gat(),song(.1,.95,-.6)],sfx:[['sting',0,.5]]}],
['A12',0,{...BN,cam:[.5,1.15,2.7,.5,.75,-.6,40],ents:[C('you',.1,-.6,{mood:'worry',mouth:'flat',turn:-.3,look:[-.7,.7]}),C('na',1.0,-.5,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[-.6,-.4],...camTranh(0,6)})],sfx:[['silence',0,1]]}],
['A13',0,cu('bedroom','na',1.0,-.5,0,{mood:'shock',look:[-.6,-.5],...camTranh(0,6)},{night:1,d:1.7})],
['A13',3,cu('bedroom','na',1.0,-.5,0,{mood:'sad',eye:'open',lid:.15,mouth:'flat',look:[-.6,-.5],...camTranh(0,6)},{night:1,d:1.5,push:.12})],
['A13',8,{...BN,cam:[1.15,.72,.75,1.0,.56,-.5,36],blur:4,ents:[C('na',1.0,-.5,{mood:'sad',mouth:'flat',look:[0,.9]},{a:t=>({p:camTranh(eo((t-.2)/.7),6)})})],sfx:[['paper',.25,.9],['paper',.7,.6]]}],
['A14',0,{...BN,cam:[1.1,.8,1.4,1.25,.6,-.5,38],ents:[C('na',1.0,-.5,{mood:'sad',mouth:'flat',turn:.3,look:[.7,.5]}),X('bear',1.62,.06,-.45,.9)]}],
['A14',6,{...BN,cam:[1.75,.75,.55,1.05,.72,-.5,38],ents:[C('na',1.0,-.5,{...gian,turn:.4,look:[.8,.2],handL:[-20,36],handR:[20,36],modeL:'fist',modeR:'fist'},{a:(t,T)=>({p:{squash:-.07*cl(t/1.4),mouth:'o'}})}),X('bear',1.62,.06,-.45,.9)],fx:[(g,t)=>rays('rgba(255,120,90,.4)',Math.floor(26*cl(t/1.6)),470)(g,t)],sfx:[['inhale',.1,1]]}],
['A14',14,cu('bedroom','na',1.0,-.5,0,{mood:'sad',mouth:'flat',turn:.3,look:[.7,.6]},{night:1,d:1.6,a:t=>({p:{squash:.05*eo(t/.4),eye:t<.35?'closed':'open'}}),s:{sfx:[['exhale',.1,.8]]}})],
['A15',0,{...BN,cam:[1.0,.8,1.3,1.0,.58,-.5,36],ents:[C('na',1.0,-.5,{mood:'sad',mouth:'flat',look:[.1,.8],tilt:.08,...omGau()})],sfx:[['cloth',.2,.6]]}],
['A15',5,{...BN,cam:[1.15,.72,.75,1.0,.7,-.5,34],cam2:[1.08,.7,.45,1.0,.7,-.5,32],ease:'lin',blur:5,ents:[C('na',1.0,-.5,{mood:'deadpan',look:[-.3,-.1],...omGau()})],fx:[dark(.5)],sfx:[['sub',0,.8]]}],
['A16',0,{...BN,cam:[1.2,.72,.65,1.0,.72,-.5,34],cam2:[1.12,.7,.35,1.0,.72,-.5,32],ease:'lin',blur:6,ents:[C('na',1.0,-.5,{mood:'angry',look:[-.4,-.1],...omGau()})],fx:[dark(.8)],sfx:[['wind',0,.7]]}],
['A16',5,{...BN,cam:[1.1,.18,.75,1.0,.8,-.5,46],dutch:-.1,shake:.05,shakeDecay:2,blur:2,ents:[C('na',1.0,-.5,{mood:'angry',pigUp:1.3,...omGau()})],fx:[flash('#fff',.25),rays('rgba(255,179,209,.45)',34,430),dark(.7)],sfx:[['thunder',0,1]]}],
['A17',0,{...BN,cam:[.3,1.15,1.8,.1,.8,-.6,38],ents:[C('you',.1,-.6,{mood:'suspicious',mouth:'flat',look:[0,1],tilt:.05},{a:t=>({p:{turn:Math.sin(t*3.2)*.4,look:[Math.sin(t*3.2)*.8,.9]}})})],sfx:[['crickets',.1,.6]]}],
['A17',9,{...BN,cam:[.2,1.35,1.6,-1.2,.6,-1.3,42],ents:[C('you',-1.42,-1.42,{rot:-1.5,mood:'closed',mouth:'frown'},{y:.3,noShadow:1}),X('blanket',-1.08,.66,-1.05,1.0,{},{over:1,a:t=>({o:{t}})})],fx:[(g,t,T)=>{g.globalAlpha=cl((t-T+.45)/.45);g.fillStyle='#160c26';g.fillRect(0,0,1920,1080);}]}],
];
// ---- bảy giờ sáng
const cong=[2.0,-.6],meSang=(p={},o={})=>C('me',.9,-.5,{...gian,turn:-.4,look:[-.8,0],handR:[40,8],holdR:c=>{c.translate(6,-4);P.banhmi(c);},frontR:1,handL:[-40,-46],modeL:'open',...p},o);
const nam=(p={},o={})=>[C('you',-1.42,-1.42,{rot:-1.5,mood:'closed',...p},{y:.3,noShadow:1}),X('blanket',-1.08,.66,-1.05,1.0,{},{over:1,a:t=>({o:{t}})})];
const G=.545,GZ=-1.02; // mặt giường
const yG=(x,k,p={},o={})=>q('you',x,GZ,k,p,{y:G,...o}),chan=(x=-.78,k=1)=>X('blanket',x,.58,-1.28,k,{},{a:t=>({o:{t}})});
const naG=(p={},o={})=>C('na',-.02,-.78,{mood:'open',mouth:'flat',turn:-.35,look:[-.8,.1],...p},{y:.12,...o});
export const BB=[
['B1',0,{...Y,cam:[.4,1.25,2.2,.85,1.05,-.5,42],shake:.05,shakeDecay:1.3,ents:[X('cong',2.1,0,-1.0,1),meSang()],fx:[...gat(.8),song(.8,1.2,-.5)],sfx:[['birds',0,.5]]}],
['B2',0,{...B,cam:[-.2,1.25,1.1,-1.0,.72,-1.2,40],ents:[co('you',-.95,GZ,1,.5,-.05,{noLegs:1,mood:'shock',tuftUp:1,...armsUp},{},{y:.36}),chan(-1.3)],fx:[phut(1420,280,.05)],sfx:[['pop',.02,1],['boing',.1,.6]]}],
['B2',4,ck('bedroom','you',-.95,GZ,.5,{mood:'suspicious',mouth:'o',look:[.7,.2],eye:'open',lid:.1},{y:G,a:t=>({p:{turn:Math.sin(t*2.2)*.5,look:[Math.sin(t*2.2),.2]}}),d:2.0})],
['B2',6,{...B,cam:[.9,1.75,1.2,-1.1,.6,-1.3,44],ents:[yG(-1.0,.5,{mood:'open',mouth:'o',handL:[-50,10],handR:[50,10]}),chan(-1.45,.9)]}],
['B3',0,{...Y,cam:[1.9,1.25,1.7,1.1,1.05,-.5,40],shake:.05,shakeDecay:1.3,ents:[X('cong',2.1,0,-1.0,1),meSang({look:[-.8,0],handR:[36,-20]},{a:t=>({x:lerp(.9,1.15,cl(t/2)),p:{footR:[24,-4-Math.abs(Math.sin(t*6))*20]}})})],fx:[...gat(.8),song(1.0,1.2,-.5)]}],
['B4',0,{...B,cam:[1.6,1.5,1.5,-1.05,.6,-1.25,34],cam2:[2.2,1.95,2.2,-1.0,.6,-1.25,42],ease:'lin',ents:[co('you',-1.05,GZ,.5,.25,.12,{mood:'shock',...armsUp},{},{y:G})],fx:[phut(1450,250,.12)],sfx:[['pop',.1,1],['crowd',.7,.25]]}],
['B5',0,ck('bedroom','you',-1.05,GZ,.25,{mood:'shock',look:[.6,-.7],...armsUp},{y:G,d:2.4})],
['B5',4,{...B,cam:[-.75,.66,-.35,-1.05,.68,GZ,40],ents:[yG(-1.05,.25,{mood:'worry',look:[0,1]},{a:t=>({p:{handL:[-30,20+Math.sin(t*9)*8],handR:[30,20-Math.sin(t*9)*8],modeL:'open',modeR:'open',turn:Math.sin(t*5)*.3}})})]}],
['B6',0,{...B,cam:[1.4,1.45,2.0,-.3,.75,-1.2,46],ents:[yG(-1.0,.25,{mood:'shock',talk:.55,handL:[-14,-40],handR:[14,-40],frontL:1,frontR:1})],fx:[song(-1,.8,GZ,'255,255,255',.05,2)],sfx:[['crickets',.2,.6]]}],
['B6',4,ck('bedroom','you',-1.0,GZ,.25,{mood:'worry',mouth:'flat',look:[.2,-.3],handL:[34,6],frontL:1},{y:G,d:1.9,s:{sfx:[['crickets',.9,1]]}})],
['B7',0,{...Y,cam:[.9,1.3,3.2,1.6,.95,-.6,42],ents:[X('cong',2.1,0,-1.0,1,{mo:1}),C('me',1.2,-.7,{mood:'worry',mouth:'flat',turn:.4,look:[.8,.1],handL:[-16,62],holdL:c=>{c.translate(0,104);P.bag(c);}},{a:t=>({x:lerp(1.0,1.9,cl(t/1.1)),y:step(t,10),p:walk(t,10)})})],sfx:[['step',.1,.5],['step',.4,.5],['step',.7,.5]]}],
['B7',4,{...Y,cam:[1.7,1.0,1.9,2.1,.8,-1,40],ents:[X('cong',2.1,0,-1.0,1,{},{a:t=>({o:{mo:1-eo(t/.5)}})}),C('me',2.6,-2.1,{mood:'worry',turn:.5},{a:t=>({x:lerp(2.2,3.2,t/1.3),y:step(t,10),p:walk(t,10)})})],sfx:[['clonk',.42,1]]}],
['B7',9,{set:'street',cam:[-1.6,1.4,5.4,-.4,1.0,.3,44],ents:[C('me',-3,.6,{mood:'worry',mouth:'o',turn:.5,look:[.8,0],lean:.12,handL:[-16,62],holdL:c=>{c.translate(0,104);P.bag(c);}},{a:t=>({x:-3+t*2.1,y:step(t,12)*1.4,p:walk(t,12)})})],sfx:[['step',.1,.5],['step',.4,.5],['step',.7,.5],['step',1.0,.5],['step',1.3,.5],['step',1.6,.5]]}],
['B8',0,{...B,cam:[.3,1.05,1.7,.9,.72,-.5,42],ents:[C('na',1.35,-.5,{mood:'open',mouth:'flat',turn:-.3,look:[-.8,0]},{a:t=>({x:lerp(2.2,1.2,eo(t/.8)),y:t<.8?step(t,9):0,p:t<.8?walk(t,9):{}})})],sfx:[['step',.1,.3],['step',.45,.3]]}],
['B8',5,cu('bedroom','na',1.2,-.5,0,{mood:'closed',eye:'closed',handL:[26,-14],handR:[-26,-14],frontL:1,frontR:1},{d:1.6,a:t=>({p:{tilt:Math.sin(t*16)*.05}})})],
['B9',0,{...B,cam:[-.45,1.0,.75,-.5,.76,-1.0,44],ents:[yG(-.85,.25,{mood:'worry',turn:.4,look:[.8,-.7]}),naG({mood:'shock',look:[-.8,.4]})],sfx:[['gasp',0,.7]]}],
['B9',6,{...B,cam:[-.25,.95,.25,-.18,.86,-.8,40],ents:[naG({mood:'worry',turn:-.3,look:[-.8,.5],lean:-.12})]}],
['B10',0,ck('bedroom','you',-.85,GZ,.25,{mood:'open',mouth:'flat',turn:.25,look:[.6,-.6]},{y:G,d:2.0})],
['B10',4,ck('bedroom','you',-.85,GZ,.25,{mood:'sad',eye:'open',lid:.15,mouth:'wobble',turn:.1,look:[.2,.8],handL:[16,30],handR:[-16,30],frontL:1,frontR:1},{y:G,d:1.6,push:.12})],
['B11',0,{...B,cam:[.5,1.3,2.0,-.45,.8,-1.0,42],ents:[yG(-.85,.25,{mood:'neutral',turn:.3,look:[.7,-.6]}),naG({mood:'worry',mouth:'flat',look:[-.8,.5]})]}],
['B11',5,{...B,cam:[-.05,.92,.3,-.02,.85,-.78,34],cam2:[-.03,.9,.05,-.02,.85,-.78,32],ease:'lin',blur:5,ents:[naG({mood:'deadpan',look:[0,0],turn:0})],fx:[nho],sfx:[['note',0,.5]]}],
['B11',10,{...K,cam:[.2,1.1,4.0,0,1.1,.2,44],ents:[C('you',-.6,.3,{mood:'shock',float:1,...armsUp},{a:bob(.65,.07,2.1)}),C('na',.65,.3,{mood:'deadpan',look:[-.6,-.6]})],fx:[nho],sfx:[['whoosh',0,.7]]}],
['B11',15,ck('bedroom','you',-.85,GZ,.25,{mood:'deadpan',look:[.7,-.6],turn:.2},{y:G,d:1.8})],
['B11',20,cu('khach','me',.4,.2,0,{mood:'suspicious',mouth:'flat',look:[-.7,.5],turn:-.2},{night:1,d:1.7,s:{on:K.on,fx:[nho]}})],
['B11',25,{...B,cam:[-.05,.9,.25,-.02,.84,-.78,34],blur:4,ents:[naG({mood:'sad',eye:'open',lid:.1,mouth:'wobble',look:[-.2,.9],turn:0,handL:[14,34],handR:[-14,34],frontL:1,frontR:1})],sfx:[['heart',.2,.6],['heart',.9,.6]]}],
['B12',0,{...B,cam:[-.3,.95,.5,-.32,.8,-.95,42],cam2:[-.28,.92,.3,-.28,.8,-.95,40],ease:'lin',ents:[yG(-.85,.25,{mood:'worry',mouth:'flat',turn:.4,look:[.8,-.6]}),naG({mood:'sad',eye:'open',lid:.1,mouth:'flat',look:[-.8,.6]})],sfx:[['silence',0,1]]}],
['B13',0,ck('bedroom','you',-.85,GZ,.25,{mood:'smug',mouth:'smirk',turn:.3,look:[.7,-.6],...hips},{y:G,d:2.0})],
['B14',0,cu('bedroom','na',-.02,-.78,.12,{mood:'happy',mouth:'grin',tilt:.08,handL:[30,-8],frontL:1},{d:1.6,s:{sfx:[['giggle',.05,.6],['shine',.2,.5]]}})],
['B14',3,{...B,cam:[.5,1.3,2.0,-.45,.8,-1.0,42],ents:[yG(-.85,.25,{mood:'happy',mouth:'smile',turn:.3,look:[.7,-.6]},{a:t=>({p:{tilt:Math.sin(t*4)*.08}})}),naG({mood:'happy',mouth:'smile'},{a:t=>({y:.12+Math.abs(Math.sin(t*7))*.02})})]}],
['B15',0,{set:'street',cam:[.3,1.3,2.6,.2,.95,.4,38],ents:[C('me',.2,.5,{mood:'tired',mouth:'flat',look:[.1,.9],handL:[-6,40],frontL:1,holdL:c=>{c.translate(30,30);c.scale(.95,.95);P.bag(c,{open:1});}},{a:t=>({x:.05+t*.12,y:step(t,5)})})],sfx:[['street',0,.4]]}],
['B15',8,{...KN,cam:[.55,1.1,1.8,.2,.85,.1,40],ents:[C('me',.15,.1,{mood:'tired',mouth:'flat',look:[.1,.9]},{a:t=>({p:{handL:[14+Math.sin(t*12)*8,40],handR:[-10+Math.sin(t*12)*8,40],frontL:1,frontR:1}})}),X('chau',.2,.42,.45,.95,{},{a:t=>({o:{t}})}),X('ghedau',.2,0,.42,.95)],fx:[nho],sfx:[['splash',.1,.7],['bubble',.4,.6]]}],
['B15',12,{flat:(g,t,T)=>{const k=1+.12*t/T;const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#cfe0e6');q.addColorStop(1,'#9fbccb');g.fillStyle=q;g.fillRect(0,0,1920,1080);g.translate(960,-30);g.scale(6.4*k,6.4*k);P.aotrang(g,{vet:.95});},sfx:[['note',.1,.5]]}],
];
// ---- Bảo
const D={x:.0,z:.42,y:.42}; // mặt cái ghế đẩu
const ghe=X('ghedau',D.x,0,D.z,.98),baoN=(p={},o={})=>C('bao',-.85,.3,{turn:.35,look:[.8,.5],...p},o),yD=(k,p={},o={})=>q('you',D.x,D.z+.02,k,p,{y:D.y+.02,...o});
const hop=(o={})=>[X('hopsau',.02,D.y+.02,D.z-.03,.17,{nap:1,...o})],hopT=X('hoptruoc',.02,D.y+.02,D.z+.06,.17);
const CB={...K,cam:[-.2,1.0,2.7,-.38,.72,.35,40]};
export const CB1=[
['C1',0,{...CB,ents:[ghe,yD(.25,{mood:'worry',mouth:'flat',turn:-.3,look:[-.7,-.8]}),C('bao',-.9,.3,{mood:'shock',turn:.35,look:[.8,.7],...armsUp},{a:t=>({x:lerp(-2.6,-.85,eo(t/.7)),y:t<.7?step(t,11):0,p:t<.7?walk(t,11):{}})})],sfx:[['step',.1,.5],['step',.35,.5],['gasp',.75,.6]]}],
['C1',4,{...cu('khach','bao',-.85,.3,0,{mood:'shock',eye:'open',lid:0,turn:.3,look:[.7,.8],lean:.12},{d:1.6,s:{on:K.on}})}],
['C2',0,ck('khach','you',D.x,D.z+.02,.25,{mood:'deadpan',mouth:'frown',turn:-.25,look:[-.6,-.7],...cross},{y:D.y+.02,d:2.0})],
['C2',3,{...K,cam:[.25,.6,1.25,0,.55,D.z,34],ents:[ghe,yD(.25,{mood:'deadpan',turn:-.25,look:[-.6,-.7],handR:[36,-30],modeR:'point',frontR:1})]}],
['C3',0,{...cu('khach','bao',-.85,.3,0,{mood:'evil',mouth:'smirk',turn:.3,look:[.7,.7],...hips},{d:1.8,s:{on:K.on}})}],
['C3',5,{...CB,ents:[ghe,yD(.25,{mood:'angry',turn:-.3,look:[-.7,-.8]}),baoN({mood:'smug',mouth:'smirk',handR:[44,20],modeR:'open',frontR:1})]}],
['C4',0,{...cu('khach','bao',-.85,.3,0,{mood:'suspicious',turn:.3,look:[.7,.8]},{d:1.6,push:.15,s:{on:K.on,sfx:[['hmm',.1,.6]]}})}],
['C4',3,{...cu('khach','bao',-.85,.3,0,{mood:'evil',turn:.3,look:[.7,.7]},{d:1.5,a:t=>({p:{squash:-.06*cl(t/.6)}}),s:{on:K.on,sfx:[['inhale',.1,.9]]}})}],
['C5',0,{...K,cam:[-.35,.85,1.35,-.75,.95,.3,42],shake:.08,shakeDecay:1.2,dutch:.07,ents:[baoN({...gian,lean:.18,look:[.8,.6]})],fx:[...gat(),song(-.7,.95,.35)]}],
['C6',0,ck('khach','you',D.x,D.z+.02,.25,{mood:'shock',tuftUp:1,...armsUp},{y:D.y+.02,d:2.4,s:{shake:.03,sfx:[['boing',0,.7]]}})],
['C6',4,{...K,cam:[.06,.56,1.05,0,.52,D.z,36],ents:[ghe,...hop(),co('you',D.x,D.z+.02,.25,.125,.12,{mood:'shock',...armsUp},{},{a:t=>({y:D.y+.05+.22*Math.max(0,1-Math.pow(cl(t/.5),2))})}),hopT],fx:[phut(1450,260,.12)],sfx:[['pop',.12,1],['clonk',.5,.7]]}],
['C6',7,{...K,cam:[.1,.58,.95,0,.515,D.z,30],ents:[ghe,...hop(),yD(.125,{mood:'shock',eye:'open',lid:0,mouth:'flat',look:[0,-.6]},{y:D.y+.04}),hopT],sfx:[['silence',.9,1]]}],
['C7',0,{...K,cam:[-.1,.98,1.75,-.45,.78,.35,40],ents:[ghe,...hop(),yD(.125,{mood:'deadpan',look:[-.7,-.8]},{y:D.y+.04}),hopT,C('bao',-.62,.28,{mood:'shock',turn:.3,look:[.8,.9],lean:.16,...armsUp},{a:t=>({p:{tilt:Math.sin(t*14)*.04}})})]}],
['C7',7,{...K,cam:[-.12,.8,1.2,-.4,.82,.3,40],ents:[ghe,...hop(),hopT,C('bao',-.5,.2,{mood:'worry',turn:.3,look:[.7,1],lean:.28})]}],
['C8',0,{...K,cam:[.08,.57,.86,.02,.52,D.z,30],ents:[ghe,...hop(),yD(.125,{mood:'angry',turn:-.2,look:[-.7,-.7]},{y:D.y+.04}),hopT]}],
['C8',3,{...K,cam:[.18,.62,1.0,.1,.58,D.z,34],ents:[ghe,yD(.125,{mood:'open',mouth:'o',turn:.35,look:[.8,-.8]},{x:-.06}),X('keomut',.2,D.y+.03,D.z+.03,.105)],sfx:[['shine',.1,1]]}],
['C8',13,{...K,cam:[.2,.63,.8,.13,.61,D.z,34],ents:[ghe,X('keomut',.2,D.y+.03,D.z+.0,.105),q('you',.12,D.z+.04,.125,{mood:'happy',eye:'happy',mouth:'grin',turn:.4,handL:[60,-60],handR:[54,-20],frontL:1,frontR:1},{y:D.y+.05,a:t=>({y:D.y+.05+Math.sin(t*6)*.012,p:{tilt:Math.sin(t*6)*.12}})})],sfx:[['munch',.1,.5],['munch',1.0,.5]]}],
['C9',0,{...K,cam:[-.6,.5,2.6,-.2,.35,-.4,42],ents:[X('cat',0,0,-.5,1.25,{},{a:t=>({x:2.0-t*1.15,y:step(t,6)*.6})})],sfx:[['meow',.5,.7],['tiptoe',.1,.5]]}],
['C9',7,{...K,cam:[-.2,.5,1.6,-.1,.25,.2,38],ents:[X('cat',-.05,0,.2,1.1)],fx:[nho],sfx:[['tick',0,.4]]}],
['C9',13,{...K,cam:[.3,.05,1.25,-.02,.24,-.2,52],shake:.03,shakeDecay:.7,ents:[X('cat',-.05,0,-.1,2.2,{lx:.8,ly:.8}),q('you',.34,.55,.125,{mood:'shock',turn:-.4,look:[-.8,-.9],...armsUp})],fx:[dark(.5)],sfx:[['evil',.0,.9],['rumble',.3,.5]]}],
['C10',0,{...K,cam:[.15,.2,1.45,.12,.2,.35,48],ents:[X('cat',.75,0,.25,1.15,{lx:-1,ly:.7},{a:t=>({x:.6+Math.sin(t*8)*.04,y:Math.abs(Math.sin(t*8))*.05})}),q('you',-.1,.45,.125,{mood:'shock',turn:-.4,look:[-.6,0],...armsUp},{a:t=>({x:-.1+Math.sin(t*3)*.03,y:step(t,16)*.35,p:walk(t,16)})}),X('bi',0,0,.52,.6,{},{a:t=>({x:1-((t*1.6)%2.2)})})],sfx:[['step',.05,.5],['step',.25,.5],['step',.45,.5],['step',.65,.5],['step',.85,.5]]}],
['C10',6,{...K,cam:[-1.2,.78,-1.15,-1.2,.68,-2.05,38],fg:false,ents:[q('you',-1.4,-2.0,.16,{mood:'worry',turn:.5,look:[.8,.2],handR:[30,-10],frontR:1,modeR:'open'},{y:.555,a:t=>({p:{tilt:Math.sin(t*20)*.03}})}),{...fishy,x:-.86}],sfx:[['bubble',.4,.8]]}],
['C11',0,{...K,cam:[-.6,.62,-.35,-.72,.45,-1.75,42],fg:false,ents:[{...fishy,x:-.86},q('you',-1.4,-2.0,.16,{mood:'worry',turn:.5,look:[.8,.2]},{y:.555}),X('cat',-.3,.1,-1.6,1.15,{lx:-1,ly:-.4})],sfx:[['munch',.8,.4]]}],
['C11',6,{...K,cam:[-.8,.72,-.85,-.86,.64,-2.05,34],cam2:[-.84,.52,-1.15,-.86,.47,-2.05,24],ease:'lin',blur:4,fg:false,ents:[{...fishy,x:-.86}],sfx:[['hmm',.3,.6],['silence',1.8,1]]}],
['C11',16,{...K,cam:[-.12,.4,-.7,-.33,.36,-1.6,30],fg:false,ents:[X('cat',-.3,.1,-1.6,1.15,{lx:-1,ly:-.6})],sfx:[['silence',0,1]]}],
['C12',0,{...K,cam:[-.2,.7,1.6,.3,.35,-1.3,46],fg:false,ents:[{...fishy,x:-.86},X('cat',0,.0,-1.3,1.15,{lx:1},{flip:1,a:t=>({x:-.3+t*2.4,y:Math.abs(Math.sin(t*14))*.14})})],sfx:[['meow',0,1],['brush',.2,.6],['brush',.5,.6]]}],
['C13',0,{set:'street',cam:[-.6,1.2,3.5,-.35,.85,.4,42],ents:[C('bao',-1,.5,{mood:'happy',mouth:'smile',turn:.3,look:[.6,0],handL:[8,34],frontL:1},{a:t=>({x:-1.0+t*.42,y:step(t,6),p:{...walk(t,6),holdL:c=>{c.translate(14,42);c.scale(.62,.62);P.captui(c,{t,p:{mood:'happy',mouth:'smile',look:[.4,-.6]}});}}})})],sfx:[['street',0,.4],['step',.3,.3],['step',.8,.3],['step',1.3,.3]]}],
['C13',9,{set:'street',cam:[.3,.8,1.5,.05,.72,.5,38],ents:[C('bao',0,.5,{mood:'happy',mouth:'smile',turn:.3,handL:[8,34],frontL:1},{a:t=>({x:t*.1,y:step(t,6),p:{holdL:c=>{c.translate(14,42);c.scale(.62,.62);P.captui(c,{t,p:{mood:t>1?'deadpan':'happy',mouth:t>1?'frown':'smile',look:[.2,-.7]}});}}})})],sfx:[['fan',0,.5]]}],
['C13',14,{...cu('street','bao',.2,.5,0,{mood:'yell',tilt:.1,look:[0,-.5]},{d:1.7,a:t=>({p:{tilt:Math.sin(t*7)*.12}})}),fx:[notes(1300,560)],sfx:[['badsing',0,.9]]}],
['C14',0,{flat:nutDK,sfx:[['pop',0,.6],...[1.5,2.12,2.74,3.36].map(a=>['boing',a,.5])]}],
];
