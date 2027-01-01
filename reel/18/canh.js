// Reel 18: bà nội mua áo khoác cho cháu, nói bớt giá, bay lên trần mà vẫn mặc cả. Chuyện riêng, dựng ở phòng khách nhà Tuấn.
import {P} from '/props.js';
import {OUT,SPEC,drawChar} from '/characters.js';
import {cl,lerp,eo,back,rise,C,X,boom,rays,cross,armsUp,walk,step,txt,HAND} from '/dung-canh.js';
import {SIZE,doc,theKet,phuDe} from '/khung-doc.js';
import {K} from '/tap-3/do-dung.js';
import {ca as caD,nhan,nhoD,bao} from '/tap-3/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Bà nội bạn|đang mặc cả.|Với cái|trần nhà.',A1:'Trời rét quá.|Bà mua|cho bạn|một cái|áo khoác.',A2:'Áo đẹp thế!|Bao nhiêu tiền|đấy bà?',A3:'Rẻ lắm!|Có năm chục|nghìn!',A4:'Nhà bạn,|ai nói dối,|là bay lên|một mét.',A5:'Ối! Bà ơi,|bà bay kìa!|Thế thật ra|là bao nhiêu ạ?',A6:'Thì…|sáu chục!',A7:'Thêm một mét.|Đụng|trần nhà rồi.',A8:'Bảy chục thôi!|Không hơn|một xu!',A9:'Ối mẹ ơi!|Áo gì|mà đắt đến|tận trần|thế ạ?',A10:'Ông nội|không ngẩng lên.|Ông lật|tờ báo.',A11:'Bốn trăm|hai mươi|nghìn đồng.',A12:'Bà lườm ông.|Từ trên cao|xuống.',A13:'Bạn cũng|ngước lên.|Và từ|dưới này,|bạn mới thấy,|tay áo|của bà,|bị thủng|một lỗ.',A14:'Bà ơi…|Thế còn|áo của bà|đâu?',A15:'Lần này,|bà không|mặc cả nữa.',A16:'Bà định mua|cho bà|đấy chứ.|Mà ra|đến chợ,|bà lại chỉ|nhìn thấy|cái áo|vừa cháu.',A18:'Hôm sau,|mẹ mua|cho bà|một cái áo.|Bà hỏi luôn.',A19:'Cái này|bao nhiêu?',A20:'Mẹ nhìn|lên trần nhà.|Rồi mẹ|đội mũ|bảo hiểm|vào.',A21:'Dạ,|có năm chục|nghìn thôi|mẹ ạ!'};
const F=(c,col,w=11)=>{c.lineJoin='round';c.lineWidth=w;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};
// áo khoác phao treo thẳng, gốc ở giữa cổ áo
P.aokhoac=(c,o={})=>{const a=o.col||'#3f8fd8',b=o.col2||'#2b6cab';for(const s of[-1,1]){c.beginPath();c.moveTo(s*36,4);c.quadraticCurveTo(s*74,16,s*80,86);c.lineTo(s*52,92);c.lineTo(s*40,46);c.closePath();F(c,a);c.beginPath();c.moveTo(s*80,86);c.lineTo(s*52,92);c.lineWidth=7;c.strokeStyle=b;c.stroke();}
 c.beginPath();c.moveTo(-40,2);c.quadraticCurveTo(0,14,40,2);c.quadraticCurveTo(54,60,48,116);c.quadraticCurveTo(0,126,-48,116);c.quadraticCurveTo(-54,60,-40,2);c.closePath();F(c,a);
 c.lineWidth=4;c.strokeStyle=b;for(const y of[32,60,88]){c.beginPath();c.moveTo(-46,y);c.quadraticCurveTo(0,y+9,46,y);c.stroke();}c.beginPath();c.moveTo(0,8);c.lineTo(0,120);c.lineWidth=5;c.strokeStyle='#fff3dc';c.stroke();
 c.beginPath();c.roundRect(-30,-14,60,24,12);F(c,'#fff3dc');};
const TIM={col:'#9a6fd0',col2:'#7450a8'};
const cam=(o,dy=-6,k=.8,e=30)=>({handL:[-e+14,30],handR:[e-14,30],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(e+13,dy);c.scale(k,k);P.aokhoac(c,o);}});
// lỗ thủng ở khuỷu tay trái áo bà: tính chỗ khuỷu từ chỗ bàn tay
const lo=(h,bend=1)=>{const S=SPEC.ba,[dx,dy]=h,L=Math.hypot(dx,dy)||1,r=S.TH*1.05,b=Math.max(4,Math.sqrt(Math.max(0,r*r-L*L))*.55)*bend,kx=dx/2-dy/L*b,ky=dy/2+dx/L*b;return c=>{c.translate(kx/2-dx*.75,ky/2-dy*.75);c.rotate(-.3);c.beginPath();c.ellipse(0,0,9,7,0,0,7);c.lineWidth=6;c.strokeStyle='#6a2039';c.stroke();c.fillStyle=S.skin;c.fill();c.lineWidth=2.6;c.strokeStyle='#e79ab4';c.lineCap='round';for(const a of[.4,1.9,3.3,4.9]){c.beginPath();c.moveTo(Math.cos(a)*9,Math.sin(a)*7);c.lineTo(Math.cos(a+.5)*13.5,Math.sin(a+.5)*11.5);c.stroke();}};};
const BX=-.95,BZ=.3,TRAN=1.53;
const tayBa=(h,bend=1)=>({handL:h,bendL:bend,frontL:1,holdL:lo(h,bend)});
const ba=(y,p={},a)=>C('ba',BX,BZ,{...tayBa([-46,-34]),...p},{y,...(a?{a}:{})});
const lung=(y,p={},a)=>ba(y,{float:.5,...p},(t,T)=>{const q=a?a(t,T):{};return{y:y+Math.sin(t*2.4)*(y<1.4?.03:.006),...q};});
// tay phải xòe ra khép vào như đang trả giá
const matCa=t=>({handR:[44+Math.sin(t*9)*10,-44+Math.cos(t*9)*8],modeR:'open',frontR:1});
const tuan=(x,p={},a)=>C('you',x,.36,{...cam({},-4,.72),...p},a?{a}:{});
const ca=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:K,blur:3,...o});
const rong=(ents,o={})=>ca(-.6,2.32,.3,2.05,ents,{f:50,el:-4,...o});
const canTran=(p,o={},a)=>ca(BX,2.53,BZ,1.35,[lung(TRAN,p,a)],{f:46,el:-9,...o});
const canTuan=(p,o={},a)=>ca(-.15,.86,.36,1.15,[tuan(-.15,p,a)],{f:46,...o});
const ong=(p={},o={},e={})=>ca(-2.75,1.16,-1.5,1.3,[C('ong',-2.75,-1.5,{noLegs:1,mood:'deadpan',look:[0,.9],...bao(),...p},{y:.12,...e})],{az:5,f:46,...o});
// mũ bảo hiểm nửa đầu
const mu=(k=1)=>(c,S)=>{const w=S.hw*1.12,h=S.hh;c.save();c.translate(0,(1-k)*-190);c.beginPath();c.moveTo(-w,-h*.18);c.bezierCurveTo(-w*1.02,-h*1.02,-w*.6,-h*1.42,0,-h*1.42);c.bezierCurveTo(w*.6,-h*1.42,w*1.02,-h*1.02,w,-h*.18);c.quadraticCurveTo(0,-h*.5,-w,-h*.18);c.closePath();F(c,'#e8412f');c.beginPath();c.moveTo(-w*.5,-h*1.0);c.quadraticCurveTo(-w*.25,-h*1.25,w*.05,-h*1.26);c.lineWidth=8;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.6)';c.stroke();
 c.beginPath();c.moveTo(-w*.8,-h*.34);c.quadraticCurveTo(0,-h*.72,w*.8,-h*.34);c.quadraticCurveTo(w*.6,-h*.1,0,-h*.3);c.quadraticCurveTo(-w*.6,-h*.1,-w*.8,-h*.34);c.closePath();F(c,'#b92a1d');if(k>=1){for(const s of[-1,1]){c.beginPath();c.moveTo(s*w*.93,-h*.12);c.quadraticCurveTo(s*w*.86,h*.72,s*12,h*1.0);c.lineWidth=6;c.strokeStyle='#3a3346';c.stroke();}}c.restore();};
// tay cầm mũ giơ cao, hai tay hai bên vành
const doiMu={handL:[-44,-78],handR:[44,-78],frontL:1,frontR:1,bendL:-1,bendR:1};
const me=(y,p={},a)=>C('me',-.35,.32,p,{y,...(a?{a}:{})});
// hai bà cháu và bà với mẹ hôm sau
const meBa=(m={},b={},o={},e)=>ca(-.58,.98,.3,1.85,[C('ba',-1.04,.3,{mood:'suspicious',turn:.35,look:[.8,0],...tayBa([-10,60]),...b}),me(0,{mood:'happy',mouth:'smile',turn:-.3,look:[-.8,0],...m},e)],{f:46,...o});
const loTo=(g,t)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#fff0d2');q.addColorStop(1,'#f3cfa0');g.fillStyle=q;g.fillRect(0,0,1080,1920);const s=1+.05*t;g.translate(540,720);g.scale(s,s);g.lineCap='round';g.lineJoin='round';
 // cánh tay gập lại, khuỷu quay về phía người xem
 for(const[w,c]of[[330,OUT],[300,'#b5476a']]){g.beginPath();g.moveTo(420,-640);g.quadraticCurveTo(-330,-70,430,520);g.lineWidth=w;g.strokeStyle=c;g.stroke();}
 g.lineWidth=12;g.strokeStyle='#8d2f4e';for(const[a,b,c,d,e,f]of[[110,-330,170,-240,260,-250],[140,250,200,190,290,215],[-60,-150,-10,-150,40,-190]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(c,d,e,f);g.stroke();}
 g.save();g.translate(35,-45);g.rotate(-.15);g.beginPath();for(let i=0;i<=16;i++){const a=i/16*6.283,r=1+(i%2?.12:-.06);g.lineTo(Math.cos(a)*92*r,Math.sin(a)*112*r);}g.closePath();g.lineWidth=20;g.strokeStyle='#6a2039';g.stroke();g.fillStyle='#ffe9d6';g.fill();g.beginPath();g.arc(-10,10,34,.4,2.4);g.lineWidth=7;g.strokeStyle='rgba(200,110,90,.6)';g.stroke();
 g.lineWidth=8;g.strokeStyle='#ffc4d6';for(let i=0;i<9;i++){const a=i*.7,w=Math.sin(t*3+i)*7;g.beginPath();g.moveTo(Math.cos(a)*92,Math.sin(a)*112);g.quadraticCurveTo(Math.cos(a)*118+w,Math.sin(a)*140,Math.cos(a+.2)*146+w,Math.sin(a+.2)*166);g.stroke();}g.restore();};
// sạp áo ngoài chợ: áo của bà bên trái, áo vừa cháu bên phải
const cho=nhin=>(g,t,T)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#ffe3b0');q.addColorStop(1,'#e2a870');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.save();const z=1+.04*t/T;g.translate(540,760);g.scale(z,z);g.translate(-540,-760);
 for(let i=0;i<9;i++){g.beginPath();g.moveTo(i*130-50,120);g.lineTo(i*130+80,120);g.lineTo(i*130+80,250);g.arc(i*130+15,250,65,0,Math.PI);g.closePath();g.lineWidth=12;g.strokeStyle=OUT;g.stroke();g.fillStyle=i%2?'#fff6e2':'#e8503a';g.fill();}
 g.beginPath();g.moveTo(-20,420);g.lineTo(1100,420);g.lineWidth=26;g.strokeStyle=OUT;g.stroke();g.lineWidth=12;g.strokeStyle='#a9642f';g.stroke();
 const ao=(x,k,o,s,al)=>{g.save();g.globalAlpha=al;g.beginPath();g.moveTo(x,420);g.lineTo(x,455);g.lineWidth=12;g.strokeStyle=OUT;g.stroke();g.translate(x,475);g.rotate(Math.sin(t*1.6+x)*.03);g.scale(k,k);P.aokhoac(g,o);if(s){g.beginPath();g.roundRect(-48,132,96,34,8);F(g,'#fffbd6',7);txt(g,s,0,158,27,OUT,HAND);}g.restore();};
 const u=nhin?cl(t/.5):0;ao(270,2.6,TIM,'của bà',1-.55*u);if(u>0){g.save();g.translate(800,610);g.globalAlpha=u;const r=g.createRadialGradient(0,0,40,0,0,330);r.addColorStop(0,'rgba(255,255,220,.95)');r.addColorStop(1,'rgba(255,255,220,0)');g.fillStyle=r;g.fillRect(-340,-340,680,680);g.restore();}ao(800,2.0+.18*u,{},'cho cháu',1);
 g.save();g.translate(540,2060);g.scale(2.7,2.7);drawChar(g,'ba',{noLegs:1,talk:0,...(nhin?{mood:'tender',mouth:'smile',turn:.35,look:[.9,-.9]}:{mood:'happy',mouth:'smile',turn:-.3,look:[-.8,-.8]})},t);g.restore();g.restore();nhoD(g);};
const cop=(y=300,s=190,t0=.1)=>boom('CỘP!',700,y,s,t0);
export const SHOTS=[
['MO',0,canTran({mood:'suspicious',mouth:'frown',look:[.2,-1],turn:.1},{r1:1.25,sfx:[['pop',.05,.5]]},t=>({p:matCa(t)}))],
['MO',5,rong([lung(TRAN,{mood:'suspicious',mouth:'frown',look:[.2,-1]},t=>({p:matCa(t)})),tuan(-.15,{mood:'shock',look:[-.7,-1],tilt:-.08})],{sfx:[['ding',.1,.5]]})],
['A1',0,ca(-.62,1.0,.3,1.95,[C('ba',-1.3,.3,{mood:'worry',mouth:'teeth',turn:.35,look:[.8,0],...cam({},-6,.78)},{a:t=>({x:lerp(-2.0,BX,cl(t/1.1)),y:t<1.1?step(t,9):0,p:t<1.1?{...walk(t,9),squash:.02*Math.sin(t*38)}:{mood:'happy',mouth:'smile'}})}),C('you',-.15,.36,{mood:'open',mouth:'smallsmile',turn:-.3,look:[-.8,0]})],{f:46,fx:[(g,t)=>{if(t<1.2)nhan('RÉT QUÁ!')(g,t);}],sfx:[['windlow',0,.7],['step',.25,.5],['step',.6,.5],['step',.95,.5]]})],
['A1',6,ca(-.55,1.0,.3,1.8,[C('ba',BX,.3,{mood:'happy',mouth:'smile',turn:.35,look:[.8,.2],...cam({},-6,.8)}),C('you',-.12,.36,{mood:'grin',turn:-.3,look:[-.8,.2],...armsUp,tuftUp:.6})],{f:46,sfx:[['shine',.1,.7]]})],
['A2',0,canTuan({mood:'grin',look:[-.2,.7]},{sfx:[['cloth',.05,.7]]})],
['A2',3,canTuan({mood:'open',mouth:'smallsmile',turn:-.3,look:[-.8,-.3]},{r1:1.05})],
['A3',0,ca(BX,.97,.3,1.15,[ba(0,{mood:'smug',mouth:'smile',turn:-.25,look:[-.9,-.2]},t=>({p:{handR:[52+Math.sin(t*11)*16,-14],modeR:'open',frontR:1}}))],{f:46})],
['A4',0,ca(-.6,1.05,.3,1.7,[ba(0,{mood:'sweat',look:[-.8,-.3],...tayBa([-20,58])}),tuan(-.15,{mood:'neutral',turn:-.3,look:[-.8,-.2]})],{f:46,sfx:[['hmm',.3,.7]]})],
['A4',5,rong([ba(0,{mood:'shock',...tayBa([-60,-50]),handR:[60,-50],modeL:'open',modeR:'open',frontR:1},t=>({y:rise(t,.12,0,1),p:{float:cl(t*3)*.6}})),tuan(-.15,{mood:'open',look:[-.7,-.4]},t=>({p:t>.3?{mood:'shock',look:[-.7,-.9]}:{}}))],{fx:[boom('+1 m',760,560,170,.25)],sfx:[['slideup',.08,1]]})],
['A5',0,ca(-.55,2.0,.33,1.95,[lung(1,{mood:'worry',look:[.6,.9]}),tuan(-.15,{mood:'shock',look:[-.7,-1],tilt:-.08})],{f:48,el:-4,shake:.03,sfx:[['gasp',0,.8]]})],
['A5',6,canTuan({mood:'suspicious',turn:-.25,look:[-.7,-1]},{r1:1.0})],
['A6',0,ca(BX,1.94,.3,1.1,[lung(1,{mood:'sweat',turn:-.2,look:[-.8,-.2]},t=>({p:{handR:[40,-36+Math.sin(t*12)*4],modeR:'point',frontR:1}}))],{f:46,el:-5,sfx:[['gulp',.05,.8]]})],
['A7',0,rong([lung(1,{mood:'shock',...tayBa([-60,-40]),handR:[60,-40],modeL:'open',modeR:'open',frontR:1},t=>({y:lerp(1,TRAN,cl((t-.1)/.16)),p:{squash:t>.26?.2*Math.exp(-(t-.26)*7)*Math.cos((t-.26)*20):0}})),tuan(-.15,{mood:'shock',look:[-.7,-1]})],{shake:.0,fx:[cop(470,170,.27)],sfx:[['slideup',0,.8],['clonk',.26,1]]})],
['A7',3,canTran({mood:'worry',mouth:'teeth',look:[.3,-1],squash:.05},{sfx:[['creak',.2,.6]]})],
['A8',0,canTran({mood:'angry',mouth:'frown',turn:.1,look:[.3,-.8],squash:.07},{r1:1.12},t=>({p:{handR:[46,-52+Math.sin(t*14)*9],modeR:'point',frontR:1}}))],
['A9',0,ca(.45,1.04,.3,1.35,[C('me',.45,.3,{mood:'shock',turn:-.25,look:[-.7,-1],...armsUp,handL:[-50,-44],handR:[50,-44]},{a:t=>({x:lerp(1.5,.45,eo(t/.45)),y:t<.45?step(t,11):0,p:t<.45?walk(t,11):{}})})],{f:46,sfx:[['door',0,.8],['step',.15,.5],['step',.35,.5]]})],
['A9',5,ca(-.45,2.4,.3,2.2,[lung(TRAN,{mood:'worry',mouth:'flat',look:[.7,.8]}),C('me',.12,.3,{mood:'worry',turn:-.25,look:[-.7,-1],handL:[-34,-50],handR:[20,10],modeL:'open',frontR:1,frontL:1})],{f:50,el:-4})],
['A10',0,ong({},{sfx:[['crickets',.1,.8]]})],
['A10',5,ong({},{sfx:[['page',.15,1]]},{a:t=>({p:{...bao(),tilt:.03*Math.sin(cl(t/.6)*3.14)}})})],
['A11',0,ong({},{r1:1.15,blur:4})],
['A12',0,canTran({mood:'angry',mouth:'frown',turn:-.4,look:[-.9,.9],squash:.04},{r1:1.1,sfx:[['sting',.05,.6]]})],
['A12',3,ca(-2.75,1.1,-1.5,1.5,[C('ong',-2.75,-1.5,{noLegs:1,mood:'sweat',mouth:'flat',look:[.8,-.8],...bao()},{y:.12,a:t=>({p:t>.55?{handL:[-30,lerp(34,-40,eo((t-.55)/.3))],handR:[30,lerp(34,-40,eo((t-.55)/.3))]}:{}})})],{az:6,el:24,f:50,sfx:[['page',.55,.9]]})],
['A13',0,canTuan({mood:'grin',turn:-.2,look:[-.6,-1],tilt:-.07},{},t=>({p:t>.8?{mood:'open',mouth:'flat'}:{}}))],
['A13',4,ca(BX,2.35,.3,1.5,[lung(TRAN,{mood:'neutral',mouth:'flat',look:[-.8,.4],...tayBa([-62,-20])})],{f:46,el:-14,r1:1.0})],
['A13',11,{flat:loTo,sfx:[['silence',0,1],['note',.2,.6]]}],
['A14',0,canTuan({mood:'sad',eye:'open',lid:.15,mouth:'flat',turn:-.2,look:[-.6,-1],...cam({},14,.72)},{r1:1.02})],
['A15',0,canTran({mood:'sad',mouth:'flat',turn:-.2,look:[-.7,.8],...tayBa([-24,46]),handR:[-72,24],frontR:1,bendR:-.8,tilt:-.06},{r1:1.15,sfx:[['cloth',.3,.6]]})],
['A16',0,{flat:cho(0),sfx:[['street',0,.4]]}],
['A16',7,{flat:cho(1),sfx:[['shine',.3,.45]]}],
['A16',11,ca(BX,1.68,.3,1.55,[lung(1,{mood:'tender',mouth:'smallsmile',turn:.25,look:[.7,.9],...tayBa([-24,50])},(t,T)=>({y:lerp(TRAN-.1,.42,cl(t/T))}))],{f:46,el:-4,cam2:undefined,sfx:[['softfall',.1,.7]]})],
['A16','+0.0',ca(-.62,.95,.3,1.6,[C('ba',-.9,.3,{mood:'tender',mouth:'smile',turn:.3,look:[.6,.7],...tayBa([-16,56]),handR:[62,34],frontR:1},{a:t=>({y:lerp(.3,0,eo(t/.5)),p:t>1.0?{eye:'closed',tilt:.08}:{}})}),C('you',-.2,.42,{mood:'worry',mouth:'smallsmile',turn:-.4,look:[-.7,-.4],handL:[-58,-4],handR:[-44,18],frontL:1,frontR:1},{a:t=>({x:lerp(-.12,-.46,eo((t-.45)/.35)),p:t>.75?{eye:'closed',tilt:-.12}:{}})})],{f:46,sfx:[['step',.42,.7],['heart',.9,.5]]})],
['A18',0,meBa({...cam(TIM,-14,.98,34)},{mood:'open',mouth:'smallsmile'},{fx:[nhan('HÔM SAU')],sfx:[['pop',.05,.6],['shine',.9,.6]]})],
['A18',9,ca(-.98,.97,.3,1.15,[C('ba',-.98,.3,{mood:'suspicious',turn:.3,look:[.8,.1],...tayBa([-10,60])})],{f:46,sfx:[['hmm',.05,.8]]})],
['A19',0,ca(-.98,1.0,.3,1.05,[C('ba',-.98,.3,{mood:'suspicious',mouth:'frown',turn:.3,look:[.8,0],...tayBa([-10,60])})],{f:46})],
['A20',0,ca(-.35,1.12,.32,1.25,[me(0,{mood:'open',mouth:'flat',look:[0,0],...cam(TIM,2,.86,32)},t=>({p:{look:[0,-1.2*eo((t-.25)/.3)],tilt:-.05*eo((t-.25)/.3)}}))],{f:46,sfx:[['tick',.5,.6],['tick',.9,.6]]})],
['A20',5,ca(-.35,1.16,.32,1.4,[me(0,{mood:'deadpan',mouth:'flat',look:[0,0],...doiMu},t=>({p:{onHead:mu(eo((t-.35)/.4)),...(t>.95?{handL:undefined,handR:undefined,bendL:undefined,bendR:undefined}:{}),squash:t>.75?.06*Math.exp(-(t-.75)*9):0}}))],{f:46,sfx:[['whoosh',.3,.5],['clonk',.74,.8]]})],
['A21',0,meBa({mood:'happy',mouth:'smile',brow:[-8,-.2],onHead:mu(),...cam(TIM,-8,.9,34)},{mood:'suspicious'},{})],
['A21','+0.0',{...ca(-.5,1.2,.3,1.9,[C('ba',-1.02,.3,{mood:'suspicious',turn:.3,look:[.7,-.2],...tayBa([-10,60])},{a:t=>({p:t>.5?{mood:'shock',look:[.5,-1.1]}:{}})}),me(0,{mood:'happy',mouth:'smile',onHead:mu(),...cam(TIM,-8,.9,34)},t=>({y:lerp(0,1.33,cl((t-.18)/.28))+(t>.5?Math.sin(t*2.4)*.006:0),p:{float:cl((t-.18)*4)*.5,...(t>.46?{mood:t<1.1?'shock':'grin',look:[-.4,.7],squash:.18*Math.exp(-(t-.46)*7)*Math.cos((t-.46)*20)}:{})}}))],{f:50,cao:.5}),cam2:ca(-.5,2.2,.3,1.9,[],{f:50,cao:.5}).cam,move:.7,fx:[(g,t)=>{if(t>.46&&t<1.15)boom('CỘP!',800,420,170,.46)(g,t);},...theKet('Xem trọn tập 3').map(f=>(g,t,...r)=>{if(t>1.15)f(g,t-1.15,...r);})],sfx:[['slideup',.12,1],['clonk',.46,1],['pop',1.2,.6],['shine',1.5,.5]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
