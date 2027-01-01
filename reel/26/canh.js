// Reel 26: viết quyết tâm năm mới, dòng nào không thật thì bay lên. Phòng khách buổi tối, rồi phòng ngủ và bếp sáng hôm sau.
import {Group} from 'three';
import {OUT} from '/characters.js';
import {box} from '/sets.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,C,X,boom,armsUp,walk,step,txt,cups,HAND,foam} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {ca as caD,nhan} from '/tap-3/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Bạn đang viết|quyết tâm|năm mới.|Mới đến|dòng thứ hai,|đã đụng|trần nhà.',A1:'Tối cuối năm,|bạn ngồi viết|dòng một.',A2:'Năm mới,|mình sẽ|dậy sớm!',A3:'Nhà bạn|lạ lắm.|Ai nói dối,|là bay lên|một mét.',A4:'Ối! Viết thôi|mà cũng|tính à?',A5:'Thế thì|dòng hai.|Mình sẽ|không trêu|em Na nữa!',A7:'Anh ơi,|anh đừng|hứa nữa.|Hết trần rồi.',A8:'Ối! Con|làm gì|trên đấy thế?',A9:'Con đang|quyết tâm ạ!',A10:'Mẹ ơi,|thế năm mới,|mẹ hứa|gì ạ?',A11:'Mẹ á?|Năm mới,|mẹ sẽ|nghỉ hẳn|một ngày.',A13:'Ơ kìa!|Sao mẹ|lại bay?',A14:'Lần này,|không ai cười.',A15:'Ừ nhỉ.|Năm nào,|mẹ cũng|hứa thế.',A16:'Con cũng|viết cho hay|thôi ạ.',A17:'Bạn gạch hết.|Rồi viết lại,|đúng|một dòng.',A18:'Sáng mai,|con rửa bát.|Mẹ cứ|ngủ đi ạ.',A19:'Cả nhà|nhìn xuống|chân bạn.|Không bay.|Chính bạn|cũng|giật mình.',A20:'Sáng đầu năm,|mẹ ngủ|đến tận|chín giờ.',A21:'Mẹ ơi!|Anh làm vỡ|hai cái bát!',A22:'Có một cái|thôi mà!'};
const F=(c,col,w=11)=>{c.lineJoin='round';c.lineWidth=w;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};
// ---- tờ quyết tâm: n = số dòng đã viết (lẻ = đang viết dở), g = đã gạch mấy dòng
const DONG=['1. Dậy sớm.','2. Không trêu em Na.','Sáng mai, rửa bát.'];
const giay=(n,g=0)=>c=>{c.save();c.translate(42,8);c.rotate(-.06);c.beginPath();c.rect(-46,-62,92,118);F(c,'#fffef4',9);c.fillStyle='#e8503a';c.fillRect(-34,-50,68,9);for(let i=0;i<3;i++){const u=cl(n-i),y=-28+i*24;if(u<=0)break;c.beginPath();c.moveTo(-34,y);for(let k=1;k<=8*u;k++)c.lineTo(-34+k*8.4,y+(k%2?-6:3));c.lineWidth=4.5;c.strokeStyle='#2b56d8';c.stroke();if(i<g){c.beginPath();c.moveTo(-38,y+2);c.lineTo(38,y-6);c.lineWidth=5;c.strokeStyle='#e3342b';c.stroke();}}c.restore();};
const but=c=>{c.rotate(Math.PI+.25);P.butchi(c);};
// tay trái cầm giấy, tay phải viết
const viet=(n,g=0,lac=1)=>t=>({handL:[-14,58],frontL:1,bendL:1.4,holdL:giay(typeof n==='function'?n(t):n,g),gripL:1,handR:[2+(lac?Math.sin(t*13)*7:10),36+(lac?Math.cos(t*17)*3:8)],frontR:1,bendR:-1.4,holdR:but});
// ngồi viết ở bàn: giấy nằm trên mặt bàn
const ngoi=t=>({handL:[8,12],frontL:1,bendL:1.4,handR:[-10+Math.sin(t*13)*6,10+Math.cos(t*17)*2],frontR:1,bendR:-1.4,holdR:but});
P.giaynam=c=>{c.beginPath();c.moveTo(-44,-20);c.lineTo(44,-20);c.lineTo(58,4);c.lineTo(-58,4);c.closePath();F(c,'#fffef4',9);};
const giayBan=()=>X('giaynam',BX+.08,.4,BZ+.24,1,{},{over:1});
// tờ giấy phóng to: nền mặt bàn gỗ, chữ hiện dần theo ngòi bút
const toGiay=(dang,co,gach,d=1)=>(g,t,T)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#c98b52');q.addColorStop(1,'#8f5a30');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.globalAlpha=.25;g.strokeStyle='#6f4322';g.lineWidth=7;for(let i=0;i<13;i++){g.beginPath();g.moveTo(0,70+i*150);g.bezierCurveTo(350,40+i*150,700,110+i*150,1080,70+i*150);g.stroke();}g.globalAlpha=1;
 const s=1+.035*t/Math.max(.5,T);g.translate(540,760);g.scale(s,s);g.rotate(-.025);g.beginPath();g.rect(-460,-470,920,1130);F(g,'#fffef4',22);g.fillStyle='#bcd4ee';for(let i=0;i<6;i++)g.fillRect(-420,-190+i*150,840,4);txt(g,'QUYẾT TÂM NĂM MỚI',0,-330,82,'#e8503a');
 const h=(i,u)=>{const y=-205+i*150;g.save();g.font=`400 100px ${HAND}`;const w=g.measureText(DONG[i]).width;g.beginPath();g.rect(-420,y-110,w*u+6,160);g.clip();txt(g,DONG[i],-410,y,100,'#2b56d8',HAND,'left');g.restore();return[-410+w*u,y,w];};
 for(let i=0;i<co;i++)h(i,1);let p=[0,0];if(dang!==undefined){const u=cl((t-.05)/(T*d));p=h(dang,u);p[1]-=20+Math.abs(Math.sin(t*22))*24;}
 if(gach)for(let i=0;i<2;i++){const u=cl((t-.1-i*.42)/.3);if(u<=0)continue;const y=-235+i*150,w=i?800:480;g.beginPath();g.moveTo(-430,y+12);g.lineTo(-430+w*u,y-14*u);g.lineWidth=16;g.lineCap='round';g.strokeStyle='#e3342b';g.stroke();p=[-430+w*u,y-14*u];}
 g.translate(p[0],p[1]);g.scale(3.2,3.2);g.rotate(Math.PI-.55);g.translate(-26,33);P.butchi(g);};
// ---- phòng khách: bàn thấp để ngồi viết
let BAN;const BX=-.5,BZ=.42;
const dung=sc=>{if(BAN)return;BAN=new Group();box(BAN,.95,.06,.5,'#d99a5b',0,.36,0,{rad:.025});for(const x of[-.4,.4])for(const z of[-.18,.18])box(BAN,.06,.34,.06,'#a9642f',x,.17,z,{rad:.01});BAN.position.set(BX,0,BZ);sc.add(BAN);};
const PK=(ban=0)=>({set:'khach',night:1,on:(u,t,T,sc)=>{u.tent.visible=false;dung(sc);BAN.visible=!!ban;}});
const ca=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:PK(),f:46,...o});
const rong=(ents,o={})=>ca(.1,1.2,0,2.95,ents,{f:52,el:-2,...o});
const TX=-.42,TZ=.05,NX=.62,MX=.95,MZ=-.25,TRAN=1.55,M1=1.0;
const lac=t=>Math.sin(t*2.6)*.03;
const tuan=(y,p={},f,o={})=>C('you',o.x??TX,TZ,{float:y>.1?.6:0,...p},{y,a:(t,T)=>{const q=f?f(t,T):{};return{y:y+(y>.1&&y<1.5?lac(t):0),...q};}});
const na=(p={},f,x=NX)=>C('na',x,.25,p,f?{a:f}:{});
const me=(p={},f,y=0,x=MX)=>C('me',x,MZ,{float:y>.1?.6:0,...p},{y,a:(t,T)=>{const q=f?f(t,T):{};return{y:y+(y>.1?lac(t+1):0),...q};}});
const canTuan=(y,p,f,o={})=>ca(TX,y+.86,TZ,1.12,[tuan(y,p,f)],{el:y>.1?-4:2,...o});
const canNa=(p,f,o={})=>ca(NX,.62,.25,1.0,[na(p,f)],{...o});
const canMe=(y,p,f,o={})=>ca(MX,y+1.1,MZ,1.2,[me(p,f,y)],{...o});
const cop=(t,t0=.16)=>t>t0?.2*Math.exp(-(t-t0)*7)*Math.cos((t-t0)*20):0;
const tui={handR:[14,66],holdR:c=>{c.translate(0,108);P.bag(c);}};
const nguoc={look:[-.6,-1]};
// ---- sáng hôm sau: rửa bát trên sàn bếp
const RX=-.35,RZ=1.4,TH=1.84;
P.manh=(c,o={})=>{for(const[x,y,r,k]of[[-46,-8,-.5,1],[4,-12,.35,1.15],[50,-6,1.1,.85],[-12,6,2.4,.7]]){c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.beginPath();c.moveTo(-26,-14);c.lineTo(-10,-6);c.lineTo(2,-18);c.lineTo(12,-8);c.lineTo(27,-15);c.quadraticCurveTo(20,16,0,18);c.quadraticCurveTo(-20,14,-26,-14);c.closePath();F(c,'#f4f9ff',9);c.beginPath();c.moveTo(-18,3);c.quadraticCurveTo(0,13,19,2);c.lineWidth=5;c.strokeStyle='#4c86c9';c.stroke();c.restore();}};
P.chong=c=>{for(let i=0;i<4;i++){c.save();c.translate((i%2)*5,-i*21);P.bowl(c,{rice:0});c.restore();}};
// đồng hồ treo tường: chỉnh kim ngắn sang chín giờ cho khớp lời
const chinGio=(u,t,T,sc)=>{const k=sc.children.find(m=>Math.abs(m.position.x-.4)<.001&&Math.abs(m.position.y-2.55)<.001);if(k)k.position.x=.3;};
const bep=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:{set:'home',on:chinGio},f:50,...o});
const boBat=(p={})=>({handL:[-20,62],handR:[20,62],frontL:1,frontR:1,...p});
const xop=(c,S)=>{for(const[x,y,r]of[[-26,-8,17],[-4,-20,21],[22,-10,17],[4,0,16]]){c.beginPath();c.arc(x,-S.hh*.98+y,r,0,7);F(c,'#fff',8);}};
const doBep=()=>[X('chau',RX,0,RZ+.3,1,{},{a:t=>({o:{t}})}),X('chong',RX-.72,.03,RZ+.15,1),X('manh',RX+.78,.04,RZ+.4,1)];
const zz=(x,y,z)=>(g,t,T,time,proj)=>{const q=proj(x,y,z);g.font="800 100px 'Baloo 2'";g.textAlign='center';g.lineJoin='round';for(let i=0;i<3;i++){const u=(t*.5+i/3)%1;g.save();g.globalAlpha=Math.min(1,u*5)*(1-u);g.translate(q.x+q.s*.3*u,q.y-q.s*.4*u);g.scale(.5+.8*u,.5+.8*u);g.lineWidth=20;g.strokeStyle=OUT;g.strokeText('Z',0,0);g.fillStyle='#fff';g.fillText('Z',0,0);g.restore();}};
const meNgu=(o={})=>[C('me',-1.36,-1.3,{rot:-1.5,mood:'closed',mouth:'smallsmile'},{noShadow:1,a:t=>({y:.12+Math.sin(t*1.8)*.006})}),X('blanket',-.83,.6,-.98,1.2,{},{over:1,a:t=>({o:{t}})})];
export const SHOTS=[
['MO',0,rong([tuan(M1,{mood:'grin',look:[.2,.9],tilt:.05},t=>({y:M1+lac(t),p:viet(1.5)(t)})),na({mood:'open',mouth:'o',turn:-.25,...nguoc})],{r1:2.75,sfx:[['scribble',.1,.8]]})],
['MO',7,canTuan(M1,{mood:'grin',look:[.3,.9]},t=>({p:viet(1.4+.5*cl(t/1.2))(t)}),{r1:1.0,sfx:[['scribble',.05,.8]]})],
['MO',12,rong([tuan(TRAN,{mood:'shock',look:[0,-1]},t=>({y:lerp(M1,TRAN,cl(t/.16)),p:{...viet(2,0,0)(t),squash:cop(t)}})),na({mood:'shock',turn:-.25,...nguoc})],{shake:.02,fx:[boom('CỘP!',800,330,180,.16)],sfx:[['slideup',0,.7],['clonk',.15,1]]})],
['A1',0,ca(.0,.85,.1,2.3,[tuan(0,{noLegs:1,mood:'happy',mouth:'smile',look:[.2,.9]},t=>({p:ngoi(t)})),giayBan(),na({mood:'neutral',mouth:'smallsmile',turn:-.3,look:[-.8,0]},undefined,.55)],{s:PK(1),fx:[nhan('LÚC NÃY')],r1:2.1,sfx:[['pop',.05,.6],['scribble',.4,.6]]})],
['A2',0,ca(TX,.84,TZ,1.1,[tuan(0,{noLegs:1,mood:'smug',mouth:'smile',look:[.2,-.5],tilt:-.06},t=>({p:ngoi(t)})),giayBan()],{s:PK(1)})],
['A2',2,{flat:toGiay(0,0,0,.85),sfx:[['scribble',.05,1]]}],
['A2','+0.05',rong([tuan(M1,{mood:'grin'},t=>({y:lerp(0,M1,back(cl((t-.1)/.5))),p:{...viet(1,0,0)(t),...(t>.2?{mood:'shock',look:[0,.9]}:{look:[.2,.8]})}})),na({mood:'open',turn:-.25,look:[-.7,0]},t=>t>.3?{p:{mood:'shock',look:[-.6,-1]}}:{})],{sfx:[['slideup',.08,1]]})],
['A3',0,rong([tuan(M1,{mood:'shock'},t=>({p:{...viet(1,0,0)(t),look:[Math.sin(t*4)*.9,.7]}})),na({mood:'shock',turn:-.25,...nguoc})],{sfx:[['hmm',.2,.6]]})],
['A3',4,rong([tuan(M1,{mood:'worry',look:[0,1]},t=>({p:viet(1,0,0)(t)})),na({mood:'open',mouth:'o',turn:-.25,...nguoc})],{r1:2.75,fx:[boom('+1 m',800,330,180,.4)],sfx:[['pop',.4,.8]]})],
['A4',0,canTuan(M1,{mood:'shock',look:[.3,.9]},t=>({p:{...viet(1,0,0)(t),...(t>.55?{mood:'suspicious',look:[.4,.9],brow:[3,.2]}:{})}}),{shake:.03,sfx:[['gasp',0,.7]]})],
['A5',0,canTuan(M1,{mood:'evil',mouth:'smirk',look:[.3,.8]},t=>({p:viet(1.1)(t)}),{r1:1.05,sfx:[['evil',.05,.5]]})],
['A5',4,{flat:toGiay(1,1,0,.9),sfx:[['scribble',.05,1],['scribble',.8,1]]}],
['A5',8,ca(.1,1.12,.1,2.55,[tuan(M1,{mood:'smug',turn:.25,look:[.9,.9]},t=>({p:viet(1.8)(t)})),na({mood:'suspicious',turn:-.25,look:[-.7,-1]})],{f:50,el:-2})],
['A5','+0.05',rong([tuan(TRAN,{mood:'smug'},t=>({y:lerp(M1,TRAN,cl((t-.12)/.16)),p:{...viet(2,0,0)(t),...(t>.2?{mood:'shock',look:[0,-1]}:{}),squash:cop(t,.28)}})),na({mood:'open',turn:-.25,...nguoc},t=>t>.28?{p:{mood:'shock'}}:{})],{shake:.02,fx:[boom('CỘP!',800,330,180,.28)],sfx:[['slideup',.05,.7],['clonk',.27,1]]})],
['A7',0,canNa({mood:'worry',mouth:'flat',turn:-.2,look:[-.6,-1],tilt:-.08,handL:[16,36],handR:[-16,36],frontL:1,frontR:1})],
['A7',6,rong([tuan(TRAN,{mood:'sweat',look:[.3,-1],squash:.05},t=>({p:viet(2,0,0)(t)})),na({mood:'deadpan',turn:-.25,...nguoc})],{r1:2.755})],
['A8',0,ca(1.32,1.12,-2.15,1.45,[C('me',1.35,-2.15,{...tui,mood:'shock',turn:-.25,look:[-.7,-1],handL:[-52,-40],modeL:'open'},{a:t=>({x:lerp(1.6,1.35,eo(t/.35)),y:t<.35?step(t,11):0})})],{blur:2,shake:.02,sfx:[['door',0,.8],['gasp',.1,.7]]})],
['A9',0,canTuan(TRAN,{mood:'grin',turn:.15,look:[.7,.6],squash:.04},t=>({p:{...viet(2,0,0)(t),handR:[34,-34+Math.sin(t*12)*5],holdR:but,bendR:-1}}),{sfx:[['shine',.5,.5]]})],
['A10',0,ca(.78,.95,0,1.75,[na({mood:'open',mouth:'smallsmile',turn:.3,look:[.7,-1],tilt:.06},undefined,.45),me({mood:'neutral',mouth:'smallsmile',turn:-.3,look:[-.7,.8]},undefined,0,1.08)],{})],
['A11',0,canMe(0,{mood:'open',mouth:'o',look:[0,0]},t=>({p:t>.3?{handR:[-26,34],frontR:1,modeR:'point'}:{}}))],
['A11',4,canMe(0,{mood:'happy',mouth:'smile',look:[-.3,-.5],tilt:-.06,handR:[60,-30],modeR:'open',frontR:1},t=>({p:{handR:[60,-30+Math.sin(t*6)*6]}}),{r1:1.08})],
['A11','+0.0',ca(MX,.3,MZ,.95,[me({mood:'happy',float:0},t=>{const u=eo((t-.25)/.8);return{y:u*.42,p:{float:.6*u}};})],{el:3,sfx:[['softrise',.2,1.4]]})],
['A13',0,rong([tuan(TRAN,{mood:'shock',turn:.2,look:[.9,.6]},t=>({p:viet(2,0,0)(t)})),na({mood:'shock',turn:.25,look:[.5,-1]},undefined,.3),me({mood:'shock',look:[0,1],...armsUp},t=>({y:lerp(.42,M1,back(cl(t/.4)))+(t>.4?lac(t+1):0),p:{handL:[-60,-50+Math.sin(t*15)*14],handR:[60,-50-Math.sin(t*15)*14]}}),M1)],{fx:[boom('+1 m',770,230,140,.15)],sfx:[['slideup',0,.9]]})],
['A14',0,rong([tuan(TRAN,{mood:'worry',mouth:'flat',turn:.2,look:[.9,.5]},t=>({p:viet(2,0,0)(t)})),na({mood:'worry',mouth:'flat',turn:.25,look:[.5,-1]},undefined,.3),me({mood:'tired',mouth:'flat',look:[-.2,.9]},undefined,M1)],{r1:2.75,sfx:[['crickets',.05,.8]]})],
['A15',0,canMe(M1,{mood:'tender',mouth:'flat',look:[0,1],handL:[24,48],handR:[-24,48],frontL:1,frontR:1,modeL:'open',modeR:'open'},t=>({p:t>.75?{mouth:'smallsmile',look:[-.3,.5]}:{}}),{r1:1.08})],
['A15',4,rong([tuan(TRAN,{mood:'tender',mouth:'flat',turn:.2,look:[.8,.8]},t=>({p:viet(2,0,0)(t)})),na({mood:'tender',mouth:'flat',turn:.25,look:[.5,-.6]},undefined,.3),me({mood:'tired',mouth:'smallsmile',look:[-.4,.4]},(t,T)=>({y:lerp(M1,0,eo(cl(t/(T*.9))))}),M1)],{sfx:[['softfall',.05,1]]})],
['A16',0,canTuan(TRAN,{mood:'worry',mouth:'flat',turn:.15,look:[.6,.9]},t=>({p:{...viet(2,0,0)(t),...(t>.7?{mood:'sad',mouth:'smallsmile'}:{})}}))],
['A16','+0.0',ca(.15,1.1,0,2.5,[tuan(0,{mood:'tender',look:[.6,.3],turn:.2},(t,T)=>{const u=eo(cl(t/(T*.95)));return{y:lerp(1.1,0,u),p:{...viet(2,0,0)(t),float:.6*(1-u)}};}),na({mood:'tender',turn:-.1,look:[-.5,-.4]},undefined,.3),me({mood:'tender',mouth:'smallsmile',turn:-.2,look:[-.7,0]})],{f:50,sfx:[['softfall',0,.9]]})],
['A17',0,{flat:toGiay(undefined,2,1),sfx:[['scratch',.1,.7],['scratch',.52,.7]]}],
['A17',3,ca(TX,.84,TZ,1.15,[tuan(0,{noLegs:1,mood:'neutral',mouth:'flat',brow:[2,.15],look:[.2,.9],tilt:.06},t=>({p:ngoi(t)})),giayBan()],{s:PK(1),r1:1.0,sfx:[['scribble',.1,.8]]})],
['A18',0,{flat:(g,t,T)=>{const q=toGiay(2,2,0,.85);g.save();q(g,t,T);g.restore();const s=1+.035*t/Math.max(.5,T);g.translate(540,760);g.scale(s,s);g.rotate(-.025);g.lineWidth=16;g.lineCap='round';g.strokeStyle='#e3342b';for(const[y,w]of[[-235,480],[-85,800]]){g.beginPath();g.moveTo(-430,y+12);g.lineTo(-430+w,y-14);g.stroke();}},sfx:[['scribble',.05,1]]}],
['A18',5,ca(.35,1.0,0,1.95,[tuan(0,{mood:'tender',mouth:'smile',turn:.3,look:[.8,-.8]},t=>({p:{...viet(3,2,0)(t),handL:[52,14],holdR:undefined,handR:undefined,frontR:0}}),{x:-.1}),me({mood:'open',mouth:'smallsmile',turn:-.25,look:[-.7,.7]},t=>t>.6?{p:{mood:'tender'}}:{},0,.85)],{sfx:[['heart',.5,.5]]})],
['A19',0,ca(.24,.92,0,2.45,[tuan(0,{mood:'open',mouth:'flat',look:[.6,-.4],turn:.15},t=>({p:viet(3,2,0)(t)}),{x:-.45}),na({mood:'open',turn:-.3,look:[-.7,.9]},undefined,.25),me({mood:'open',mouth:'flat',turn:-.3,look:[-.8,1]})],{r1:2.3})],
['A19',3,ca(TX,.13,TZ,.72,[tuan(0,{footL:[-18,-4],footR:[18,-4]},t=>({p:t>.5?{footR:[18,-4-Math.max(0,Math.sin(t*11))*7]}:{}}))],{el:4,r1:.64,sfx:[['tick',.1,.7],['tick',.5,.7]]})],
['A19',6,ca(.24,.92,0,2.45,[tuan(0,{mood:'open',look:[0,1]},t=>({p:viet(3,2,0)(t)}),{x:-.45}),na({mood:'open',mouth:'o',turn:-.3,look:[-.7,.8]},undefined,.25),me({mood:'open',mouth:'o',turn:-.3,look:[-.8,.9]})],{fx:[boom('+0 m',540,330,180,.1)],sfx:[['ding',.1,.8]]})],
['A19',8,canTuan(0,{mood:'shock',look:[0,1]},t=>({p:{...viet(3,2,0)(t),...(t>.75?{mood:'grin',look:[0,-.1]}:{})}}),{sfx:[['boing',.45,.4]]})],
['A20',0,caD(-1.35,.8,-1.2,2.0,meNgu(),{s:{set:'bedroom'},f:44,el:8,r1:1.85,fx:[nhan('NGÀY 1 THÁNG 1'),zz(-1.45,1.05,-1.2)],sfx:[['birds',0,.8],['pop',.05,.5]]})],
['A20',7,caD(-1.75,.78,-1.2,1.25,meNgu(),{s:{set:'bedroom'},f:44,el:8,fx:[nhan('9 GIỜ SÁNG'),zz(-1.45,.95,-1.2)],sfx:[['ding',.05,.5],['crash',.62,.9]]})],
['A21',0,bep(.85,.62,1.45,1.05,[C('na',.85,1.45,{mood:'open',turn:.2,look:[.6,-.2],...cups})],{})],
['A21',2,bep(.0,.78,RZ,2.25,[C('you',RX,RZ-.05,{noLegs:1,mood:'shock',look:[.8,.7],onHead:xop,...boBat({handR:[62,-20],modeR:'open'})},{y:-.05}),C('na',.85,1.3,{mood:'open',turn:.2,look:[.6,-.2],...cups}),...doBep()],{sfx:[['bubble',.1,.6]]})],
['A22',0,bep(RX,.78,RZ,1.35,[C('you',RX,RZ-.05,{noLegs:1,mood:'angry',eye:'open',lid:0,turn:.2,look:[.6,-.3],onHead:xop,...boBat({handR:[40,-24],modeR:'point'})},{y:-.05}),...doBep()],{})],
['A22','+0.0',{...bep(.15,1.45,RZ,2.9,[C('you',RX,RZ-.05,{float:.6,onHead:xop},{a:t=>({y:lerp(0,TH,cl((t-.05)/.26)),p:{mood:t<.8?'shock':'sweat',look:t<.8?[0,-1]:[.7,.7],squash:cop(t,.31)}})}),C('na',.55,1.45,{mood:'deadpan',turn:-.2,look:[-.6,-1]}),C('me',1.15,1.1,{mood:'shock',turn:-.25,look:[-.7,-1]},{a:t=>({p:t<.9?{}:{mood:'happy',mouth:'smile',tilt:-.05}})}),...doBep()],{f:58,el:-2,fx:[boom('CỘP!',800,330,170,.31),...theKet('Xem trọn tập 3').map((f,i)=>(g,t,...r)=>{if(t>1.1){g.translate(0,i?50:0);f(g,t-1.1,...r);}})],sfx:[['slideup',.03,1],['clonk',.3,1],['pop',1.15,.6],['shine',1.45,.5]]}),cam2:bep(.15,2.0,RZ,4.7,[],{f:84,el:-1}).cam,move:1.1}],
];
// chữ CỘP! nhường chỗ cho thẻ cuối
const cuoi=SHOTS.at(-1)[2],cu=cuoi.fx[0];cuoi.fx[0]=(g,t,...r)=>{if(t<1)cu(g,t,...r);};
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
