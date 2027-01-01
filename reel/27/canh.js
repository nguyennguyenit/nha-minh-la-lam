// Reel 27: mẹ bảo chỉ thích cổ gà nên bay lên trần, hóa ra bé Na mới thích cổ gà thật. Cả chuyện ở bàn ăn, ban ngày.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,C,X,boom,armsUp,txt} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {ca as caD,nhan} from '/tap-3/do-dung-doc.js';
import {tay} from '/tap-3/do-dung.js';
export {SIZE};
const NGAT={MO:'Mẹ bạn|đang gặm|cổ gà.|Trên|trần nhà.',A1:'Bữa cơm|đầu năm,|bà cho|nhà bạn|một con gà.',A2:'Hai đứa|ăn đùi đi.|Mẹ chỉ thích|cổ gà thôi!',A3:'Nhà bạn|lạ lắm.|Ai nói dối,|là bay lên|một mét.',A4:'Ối! Mẹ|bay kìa!|Cổ gà|toàn xương,|mẹ thích|thật à?',A5:'Thật mà!|Xương mới là|chỗ ngon nhất!',A6:'Thêm một mét.|Hết trần nhà.',A7:'Thế thì|con cũng thích|cổ gà!',A8:'Ơ kìa!|Con bay|lên đây|làm gì?',A9:'Hai mẹ con|ở trên trần,|giành nhau|một cái|cổ gà.',A10:'Mẹ ơi.|Con thích|cổ gà.',A11:'Bạn chờ|em bay lên.|Chờ mãi.|Chân em,|vẫn chạm đất.',A12:'Ơ! Con thích|thật à?|Sao con|không bảo mẹ?',A13:'Con tưởng|mẹ thích nhất.|Nên con|để dành|cho mẹ.',A14:'Thật ra,|mẹ thích|ăn đùi.',A15:'Con cũng|thế ạ!',A16:'Hai cái đùi,|một cái cổ.|Vừa đủ|ba người.',A17:'Thế còn|cái phao câu,|ai ăn?',A18:'Bà ơi,|em Na|thích đấy ạ!'};
// ---- đồ ăn
const F=(c,col,w=10)=>{c.lineJoin=c.lineCap='round';c.lineWidth=w;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};
const net=(c,w,col)=>{c.lineCap='round';c.lineWidth=w;c.strokeStyle=col;c.stroke();};
const DA='#f6c453',DAM='#d99a2b';
// đùi gà: tay cầm đầu xương ở gốc tọa độ, thịt hướng lên
P.duiga=c=>{for(const[w,q]of[[19,OUT],[10,'#fffaf0']]){c.beginPath();c.moveTo(0,8);c.lineTo(0,-34);net(c,w,q);for(const s of[-1,1]){c.beginPath();c.arc(s*5,12,w*.42,0,7);c.fillStyle=q;c.fill();}}c.beginPath();c.moveTo(-9,-26);c.bezierCurveTo(-40,-48,-36,-100,0,-102);c.bezierCurveTo(36,-100,40,-48,9,-26);c.closePath();F(c,DA);c.beginPath();c.moveTo(-17,-58);c.quadraticCurveTo(-18,-82,-3,-89);net(c,6,'rgba(255,255,255,.6)');};
// cổ gà: khúc cong, da nhăn từng ngấn, thò hai đầu xương
P.coga=c=>{const d=()=>{c.beginPath();c.moveTo(-46,2);c.bezierCurveTo(-22,-30,4,-26,14,-6);c.bezierCurveTo(22,10,38,6,50,-10);};d();net(c,33,OUT);d();net(c,22,DA);for(const[x,y,r]of[[-36,-8,-.9],[-20,-18,-.3],[-3,-17,.5],[11,-7,1],[26,2,.1],[40,-3,-.7]]){c.save();c.translate(x,y);c.rotate(r);c.beginPath();c.moveTo(0,-7);c.quadraticCurveTo(4,0,0,7);net(c,4,DAM);c.restore();}for(const[x,y]of[[-58,12],[62,-20]]){c.beginPath();c.arc(x,y,8,0,7);F(c,'#fffaf0',8);}};
P.phaocau=c=>{P.plate(c,{n:0});c.beginPath();c.moveTo(0,-70);c.bezierCurveTo(16,-50,44,-42,40,-20);c.bezierCurveTo(36,-2,-36,-2,-40,-20);c.bezierCurveTo(-44,-42,-16,-50,0,-70);c.closePath();F(c,DA);c.beginPath();c.moveTo(-22,-24);c.quadraticCurveTo(-22,-38,-10,-44);net(c,6,'rgba(255,255,255,.6)');};
// đĩa gà: nguyen = cả con; không thì hai đùi và cái cổ, tắt từng món bằng dui, co
P.diaga=(c,o={})=>{c.save();c.scale(1.25,1.25);P.plate(c,{n:0});c.restore();
 if(o.nguyen){for(const s of[-1,1]){c.save();c.translate(s*88,-64);c.rotate(s*-2.15);c.scale(.72,.72);P.duiga(c);c.restore();}c.beginPath();c.ellipse(0,-46,72,46,0,0,7);F(c,DA);for(const s of[-1,1]){c.beginPath();c.ellipse(s*44,-38,20,30,s*.5,0,7);F(c,'#efb640',8);}c.beginPath();c.moveTo(-28,-74);c.quadraticCurveTo(-6,-86,16,-80);net(c,8,'rgba(255,255,255,.6)');return;}
 const n=o.dui??2;if(n>0){c.save();c.translate(-74,-16);c.rotate(1.25);c.scale(.8,.8);P.duiga(c);c.restore();}if(n>1){c.save();c.translate(78,-12);c.rotate(-1.25);c.scale(.8,.8);P.duiga(c);c.restore();}if(o.co!==0){c.save();c.translate(0,-22);c.scale(.8,.8);P.coga(c);c.restore();}};
// ---- bối cảnh: bàn ăn, ba mẹ con ngồi sau bàn
const Z=-.6,TX=-.76,NX=.76,S0={you:.34,na:.52,me:.22},M1=1.0,TRM=1.72,TRT=1.94;
const phong=(u,t,T,sc)=>{if(u.bulb)u.bulb.visible=false;};
const ca=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:{set:'home',on:phong},f:50,el:2,...o});
const lac=t=>Math.sin(t*2.6)*.025;
const ng=(c,x)=>(p={},f)=>C(c,x,Z,{noLegs:1,...p},{y:S0[c],...(f?{a:f}:{})});
const tuan=ng('you',TX),na=ng('na',NX),me=ng('me',0);
const bay=(c,x,y,p={},f)=>C(c,x,Z,{float:.6,...p},{y,a:(t,T)=>{const q=f?f(t,T):{};return{y:y+lac(t+(c==='me'?1:0)),...q};}});
const ban=(o={})=>[X('diaga',0,.82,.5,.6,o,{over:1}),X('bowl',-.72,.82,.2,.72,{},{over:1}),X('bowl',.72,.82,.2,.72,{},{over:1}),X('greens',.52,.82,.62,.7,{},{over:1})];
const cam=c=>{c.translate(4,-8);c.rotate(-.25);c.scale(.66,.66);P.coga(c);};
// gặm: tay phải đưa cổ gà lên miệng
const gam=(t,s=9)=>({handR:[-30,-14+Math.sin(t*s)*4],frontR:1,bendR:-1.2,modeR:'grip',holdR:cam});
const giu={handR:[38,36],frontR:1,bendR:.5,holdR:cam};
const cop=(t,t0)=>t>t0?.2*Math.exp(-(t-t0)*7)*Math.cos((t-t0)*20):0;
const len=(a,b,t0=.1,d=.4)=>t=>lerp(a,b,back(cl((t-t0)/d)));
const rong=(ents,o={})=>ca(0,1.8,Z,2.7,ents,{f:54,el:-2,cao:.43,...o}),rongNa=(ents,o={})=>ca(.02,1.8,Z,2.8,ents,{f:30,el:0,cao:.43,...o});
const canMe=(y,p,f,o={})=>ca(0,y+1.13,Z,1.2,[y>.5?bay('me',0,y,p,f):me(p,f)],{el:y>.5?-3:3,...o});
const canTuan=(y,p,f,o={})=>ca(TX,y+.9,Z,1.1,[y>.5?bay('you',TX,y,p,f):tuan(p,f)],{el:y>.5?-3:3,...o});
const DX=.62,DZ=1.2;
// Na đã xuống ghế, đứng trước bàn
const naD=(p={},f)=>C('na',DX,DZ,p,f?{a:f}:{});
// hai mẹ con trên trần giành nhau cái cổ gà
const MX2=.3,TX2=-.42,keo=(a={},b={},lx=()=>0)=>{const w=t=>-.03+lx(t),Y=2.52;return[
 C('me',MX2,Z,{float:.6,turn:-.25,look:[-.7,0],frontL:1,...a},{y:TRM,a:t=>({p:{handL:tay('me',MX2,TRM,'L',w(t)+.17,Y),lean:lx(t)*1.2}})}),
 C('you',TX2,Z,{float:.6,turn:.25,look:[.7,0],frontR:1,...b},{y:TRT,a:t=>({p:{handR:tay('you',TX2,TRT,'R',w(t)-.2,Y-.04),lean:lx(t)*1.2}})}),
 X('coga',0,Y,Z+.02,.8,{},{over:1,a:t=>({x:w(t)})})];};
const giat=t=>Math.sin(t*8)*.06;
// bà mang đĩa phao câu sang
const baX=1.66,ba=(p={},f)=>C('ba',baX,.2,{handL:[-4,27],handR:[4,27],bendL:1.4,bendR:-1.4,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(28,-4);c.scale(.8,.8);P.phaocau(c);},...p},f?{a:f}:{});
// chia phần: ba cái bát nhìn từ trên bàn
const chia=(g,t,T)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#ffe3a3');q.addColorStop(1,'#f7b76a');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.fillStyle='#c9824a';g.fillRect(0,1010,1080,910);g.fillStyle='#a9642f';g.fillRect(0,1010,1080,22);
 [['Mẹ',230,0,'duiga','#3fa39a'],['Bạn',540,.3,'duiga','#f29a00'],['Na',850,.95,'coga','#e4668f']].forEach(([s,x,t0,m,col])=>{const u=cl((t-t0)/.3);g.save();g.translate(x,980);g.scale(3.6,3.6);P.bowl(g,{});g.restore();if(u>0){g.save();g.translate(x,lerp(420,830,eo(u)));g.rotate(m==='duiga'?.35:-.25);g.scale(m==='duiga'?3:2.3,m==='duiga'?3:2.3);if(m==='duiga')g.translate(0,20);P[m](g);g.restore();}
  const k=back(cl((t-t0-.15)/.25));if(t>t0+.15){g.save();g.translate(x,395);g.scale(k,k);g.lineJoin='round';g.font="800 110px 'Baloo 2'";g.textAlign='center';g.lineWidth=26;g.strokeStyle=OUT;g.strokeText(s,0,0);g.fillStyle='#fff';g.fillText(s,0,0);g.restore();}});};
export const SHOTS=[
['MO',0,canMe(TRM,{mood:'sweat',mouth:'grin',look:[.2,.6]},t=>({p:gam(t,13)}),{r1:1.05,sfx:[['munch',.15,.7],['munch',.7,.7],['munch',1.2,.6]]})],
['MO',6,rong([tuan({mood:'shock',turn:.25,look:[.6,-1],tilt:.06}),bay('me',0,TRM,{mood:'sweat',mouth:'smile',look:[0,1]},t=>({p:gam(t,13)})),na({mood:'open',mouth:'o',turn:-.25,look:[-.6,-1]}),...ban({co:0})],{r1:2.6,sfx:[['boing',.05,.5]]})],
['A1',0,ca(0,1.1,Z,2.45,[tuan({mood:'grin',turn:.25,look:[.6,.5]}),me({mood:'happy',mouth:'smile',look:[0,.5]}),na({mood:'happy',mouth:'smile',turn:-.25,look:[-.6,.5]}),...ban({nguyen:1})],{fx:[nhan('LÚC NÃY')],r1:2.3,sfx:[['pop',.05,.6],['shine',1.2,.5]]})],
['A2',0,ca(0,1.1,Z,2.4,[tuan({mood:'open',mouth:'smile',turn:.25,look:[.7,0]}),me({mood:'tender',mouth:'smile',look:[0,.3],handL:[-50,30],handR:[50,30],modeL:'open',modeR:'open',frontL:1,frontR:1}),na({mood:'open',mouth:'smallsmile',turn:-.25,look:[-.7,0]}),...ban()],{})],
['A2',5,canMe(0,{mood:'happy',mouth:'smile',...giu},t=>({p:t>.9?{mood:'smug',mouth:'smile',look:[.8,-.2]}:{}}),{r1:1.1})],
['A2','+0.0',rong([tuan({mood:'open',turn:.25,look:[.7,0]},t=>t>.3?{p:{mood:'shock',look:[.6,-1]}}:{}),C('me',0,Z,{mood:'happy',...giu},{a:t=>({y:len(S0.me,M1,.08)(t),p:{float:.6*cl(t/.3),...(t>.3?{mood:'shock',look:[0,1]}:{})}})}),na({mood:'open',turn:-.25,look:[-.7,0]},t=>t>.3?{p:{mood:'shock',look:[-.6,-1]}}:{}),...ban({co:0})],{sfx:[['slideup',.06,1]]})],
['A3',0,canMe(M1,{mood:'shock',...giu},t=>({p:{look:[Math.sin(t*4)*.8,.9]}}),{sfx:[['hmm',.2,.5]]})],
['A3',4,rong([tuan({mood:'shock',turn:.25,look:[.6,-1]}),bay('me',0,M1,{mood:'worry',look:[0,1],...giu}),na({mood:'open',mouth:'o',turn:-.25,look:[-.6,-1]}),...ban({co:0})],{r1:2.55,fx:[boom('+1 m',815,420,170,.4)],sfx:[['pop',.4,.8]]})],
['A4',0,canTuan(0,{mood:'shock',turn:.2,look:[.7,-1],...armsUp},t=>({p:{handL:[-64,-50+Math.sin(t*15)*12],handR:[64,-50-Math.sin(t*15)*12]}}),{shake:.03,sfx:[['gasp',0,.7]]})],
['A4',4,canTuan(0,{mood:'suspicious',turn:.2,look:[.7,-1],tilt:-.07},undefined,{r1:1.0})],
['A5',0,canMe(M1,{mood:'sweat',mouth:'teeth',look:[-.6,.9],...giu})],
['A5',2,canMe(M1,{mood:'sweat',mouth:'grin',look:[.7,-.3]},t=>({p:gam(t,11)}),{r1:1.08,sfx:[['munch',.2,.6],['munch',.7,.6]]})],
['A6',0,rong([tuan({mood:'shock',turn:.25,look:[.6,-1]}),C('me',0,Z,{float:.6,mood:'shock',look:[0,-1],...giu},{a:t=>({y:lerp(M1,TRM,cl((t-.25)/.18)),p:{squash:cop(t,.42),...(t>1?{mood:'sweat',look:[0,.9]}:{})}})}),na({mood:'shock',turn:-.25,look:[-.6,-1]}),...ban({co:0})],{shake:.02,fx:[boom('CỘP!',240,620,150,.42)],sfx:[['slideup',.15,.7],['clonk',.42,1]]})],
['A7',0,canTuan(0,{mood:'worry',mouth:'flat',turn:.2,look:[.5,.9]},t=>({p:t>.4?{mood:'open',mouth:'smile',look:[.6,-1],brow:[2,.2]}:{}}),{r1:1.03})],
['A7','+0.0',rong([C('you',TX,Z,{mood:'grin',look:[.6,-1]},{a:t=>({y:lerp(S0.you,TRT,eo(cl((t-.03)/.32))),p:{float:.6*cl(t/.2),squash:cop(t,.33),...(t>.33?{mood:'shock',look:[0,-1]}:{})}})}),bay('me',0,TRM,{mood:'shock',turn:-.25,look:[-.8,.3],...giu}),na({mood:'deadpan',turn:-.25,look:[-.7,-1]}),...ban({co:0})],{shake:.02,fx:[boom('CỘP!',850,760,140,.33)],sfx:[['slideup',0,1],['clonk',.32,1]]})],
['A8',0,ca(-.36,TRM+1.1,Z,1.75,[bay('you',TX,TRT,{mood:'grin',turn:.3,look:[.8,.1]}),bay('me',0,TRM,{mood:'shock',turn:-.3,look:[-.8,-.1],...giu})],{el:-3})],
['A9',0,ca(-.06,2.45,Z,1.75,keo({mood:'angry',mouth:'teeth'},{mood:'angry',mouth:'teeth'},giat),{el:-3,sfx:[['creak',.05,.6],['creak',.9,.6]]})],
['A9',7,rong([...keo({mood:'angry',mouth:'teeth'},{mood:'angry',mouth:'grin'},giat),na({mood:'deadpan',turn:-.25,look:[-.6,-1]}),...ban({co:0})],{r1:2.55,sfx:[['creak',.1,.6]]})],
['A10',0,ca(DX,.7,DZ,1.15,[naD({mood:'neutral',mouth:'flat',turn:-.2,look:[-.5,-1],handL:[18,40],handR:[-18,40],frontL:1,frontR:1})],{sfx:[['step',0,.5],['step',.2,.5]]})],
['A10',2,ca(DX,.72,DZ,.95,[naD({mood:'tender',mouth:'smallsmile',turn:-.2,look:[-.5,-1],handL:[18,40],handR:[-18,40],frontL:1,frontR:1})],{})],
['A11',0,ca(-.06,2.45,Z,1.75,keo({mood:'open',look:[.3,1],turn:.1,mouth:'flat'},{mood:'suspicious',look:[.5,1],mouth:'flat'}),{el:-3,r1:1.65})],
['A11',5,rongNa([...keo({mood:'open',look:[.3,1],turn:.1,mouth:'flat'},{mood:'open',look:[.5,1],mouth:'flat'}),...ban({co:0}),naD({mood:'neutral',mouth:'smallsmile',turn:-.15,look:[-.4,-1]})],{sfx:[['crickets',.05,.9]]})],
['A11',7,ca(DX,.1,DZ,.5,[naD({},t=>({p:{footL:[-13,-4],footR:[13,-4-Math.max(0,Math.sin(t*9))*6]}}))],{el:4,r1:.46,fx:[boom('+0 m',540,420,170,.75)],sfx:[['tick',.2,.7],['ding',.75,.8]]})],
['A12',0,ca(.0,TRM+1.13,Z,1.2,[bay('me',0,TRM,{mood:'shock',look:[.4,1],...giu})],{el:-3,sfx:[['gasp',0,.6]]})],
['A12',5,ca(.0,TRM+1.13,Z,1.15,[bay('me',0,TRM,{mood:'worry',mouth:'flat',look:[.4,1],tilt:.07,...giu})],{el:-3})],
['A13',0,ca(DX,.72,DZ,1.0,[naD({mood:'tender',mouth:'smallsmile',turn:-.15,look:[-.4,-1],handL:[18,40],handR:[-18,40],frontL:1,frontR:1},t=>({p:{footR:[13,-4]}}))],{})],
['A13',5,ca(DX,.72,DZ,.92,[naD({mood:'happy',mouth:'smile',turn:-.15,tilt:.08,handL:[18,40],handR:[-18,40],frontL:1,frontR:1})],{})],
['A13','+0.0',ca(-.38,TRM+1.1,Z,1.75,[bay('you',TX,TRT,{mood:'sad',mouth:'flat',turn:.25,look:[.6,.9]}),bay('me',0,TRM,{mood:'tender',mouth:'flat',look:[.5,.7],...giu})],{el:-3})],
['A14',0,ca(0,TRM+1.13,Z,1.15,[bay('me',0,TRM,{mood:'sad',mouth:'smallsmile',look:[.4,.9],...giu})],{el:-3})],
['A14',2,rongNa([bay('you',TX,TRT,{mood:'open',mouth:'o',turn:.25,look:[.8,.5]}),C('me',0,Z,{mood:'tender',mouth:'smallsmile',look:[.3,.5],...giu},{a:(t,T)=>{const u=eo(cl(t/(T*.85)));return{y:lerp(TRM,S0.me,u),p:{float:.6*(1-u)}};}}),...ban({co:0}),naD({mood:'open',mouth:'smile',turn:-.15,look:[-.5,-.8]})],{sfx:[['softfall',0,1]]})],
['A15',0,rongNa([C('you',TX,Z,{mood:'grin',look:[.3,.8]},{a:t=>{const u=cl((t-.35)/.3);return{y:lerp(TRT,S0.you,u*u),p:{float:.6*(1-u),squash:cop(t,.65)}};}}),me({mood:'happy',mouth:'smile',turn:-.25,look:[-.7,-.4],...giu}),...ban({co:0}),naD({mood:'happy',mouth:'smile',turn:-.2})],{shake:0,sfx:[['slide',.35,.7],['clonk',.66,.5]]})],
['A16',0,{flat:chia,sfx:[['pop',.15,.8],['pop',.45,.8],['pop',1.1,.8],['shine',1.5,.6]]}],
['A16',6,ca(0,1.1,Z,2.4,[tuan({mood:'happy',mouth:'smile',handR:[24,14],frontR:1,bendR:1,holdR:P.duiga}),me({mood:'happy',mouth:'smile',handR:[30,22],frontR:1,bendR:1,holdR:P.duiga}),na({mood:'happy',mouth:'smile'},t=>({p:gam(t,10)})),...ban({dui:0,co:0})],{sfx:[['munch',.1,.6],['munch',.6,.6]]})],
['A17',0,ca(baX,.93,.2,1.35,[ba({mood:'open',mouth:'smile',turn:-.2,look:[-.7,-.1]},t=>({x:lerp(baX+.5,baX,eo(t/.3))}))],{sfx:[['step',0,.6],['step',.18,.6]]})],
['A17','+0.0',ca(0,1.1,Z,2.4,[tuan({mood:'open',mouth:'flat',handR:[24,14],frontR:1,bendR:1,holdR:P.duiga},t=>({p:{look:[t<.5?.8:-.1,0],turn:t<.5?.25:0}})),me({mood:'open',mouth:'flat',handR:[30,22],frontR:1,bendR:1,holdR:P.duiga},t=>({p:{look:[t<.5?-.8:.8,0],turn:t<.5?-.2:.2}})),na({mood:'deadpan',...giu},t=>({p:{look:[t<.5?-.8:0,0],turn:t<.5?-.25:0}})),...ban({dui:0,co:0})],{sfx:[['crickets',0,.9]]})],
['A18',0,canTuan(0,{mood:'evil',mouth:'grin',turn:.25,look:[.8,0],handR:[62,-6],modeR:'point',frontR:1},undefined,{r1:1.03})],
['A18','+0.0',{...rong([C('you',TX,Z,{},{a:t=>({y:lerp(S0.you,TRT,cl((t-.05)/.26)),p:{float:.6,mood:t<.9?'shock':'sweat',look:t<.9?[0,-1]:[.5,.9],squash:cop(t,.31)}})}),me({mood:'shock',turn:-.25,look:[-.6,-1]},t=>({p:t<1?{}:{mood:'happy',mouth:'smile'}})),na({mood:'deadpan',turn:-.25,look:[-.6,-.9],...giu}),...ban({dui:0,co:0}),ba({mood:'shock',turn:-.3,look:[-.8,-.9]})],{fx:[(g,t,...r)=>{if(t<1)boom('CỘP!',700,520,160,.31)(g,t,...r);},...theKet('Xem trọn tập 3').map((f,i)=>(g,t,...r)=>{if(t>1.1){g.translate(0,i?50:0);f(g,t-1.1,...r);}})],sfx:[['slideup',.03,1],['clonk',.3,1],['pop',1.15,.6],['shine',1.45,.5]]}),cam2:ca(.25,1.95,Z,4.5,[],{f:80,el:-1,cao:.45}).cam,move:1.1}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
