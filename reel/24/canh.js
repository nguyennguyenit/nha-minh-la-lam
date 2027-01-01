// Reel 24: ông nội ngủ gật mà cứ bảo đang xem ti vi, nên bay lên trần; Na buộc ông vào ghế. Phòng khách nhà Tuấn, buổi tối.
import {CanvasTexture,SRGBColorSpace,MeshBasicMaterial,Group} from 'three';
import {OUT,SPEC,drawChar} from '/characters.js';
import {box,plane} from '/sets.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,C,boom,armsUp,walk,step,rope,txt} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {ca as caD,nhan} from '/tap-3/do-dung-doc.js';
export {SIZE};
const NGAT={MO:'Ông nội bạn|đang ngủ.|Em gái bạn|phải buộc ông|vào ghế,|kẻo ông|bay mất.',A1:'Tối nay,|mẹ đi làm|về muộn.|Ông sang|nhà bạn,|ngồi xem|ti vi.',A2:'Ông ngáy|to quá.|Bạn rón rén,|tắt ti vi đi.',A3:'Ông|đang xem!',A4:'Nhà bạn|lạ lắm.|Ai nói dối,|là bay lên|một mét.',A5:'Ối! Ông ơi,|ông bay|rồi kìa!|Ông dậy đi!',A6:'Ông có|ngủ đâu.',A7:'Thêm một mét.|Mắt ông|vẫn nhắm tịt.',A8:'Ông ơi,|thế ti vi|đang chiếu|gì ạ?',A9:'Đang chiếu|bóng đá.',A10:'Cái ti vi|thì đen sì.',A11:'Na ơi,|giữ ông lại!|Ông trôi mất!',A12:'Ông buồn ngủ|thế này,|sao ông|không về ngủ|hả ông?',A13:'Ông hé|một mắt.|Ông không|nhìn ti vi.|Ông nhìn|ra cửa.',A14:'Mẹ cháu|chưa về.|Ông đợi cửa.',A16:'Ơ, bố|vẫn chưa|ngủ ạ?',A17:'Bố đang|xem ti vi.',A18:'Mẹ nhìn|cái ti vi.|Rồi mẹ|nhìn chân ông.',A19:'Vâng.|Con cảm ơn|bố.',A20:'Hôm sau,|mẹ lại|về muộn.|Trên trần nhà,|có hai người|đang xem|ti vi.',A21:'Con có|ngủ đâu!'};
const F=(c,col,w=11)=>{c.lineJoin='round';c.lineWidth=w;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};
// ---- ghế bành bên phải, ti vi bên trái, cửa ra vào ở sau lưng ghế
const GX=.25,GZ=-.5,OZ=-.1,TX=-1.4,TZ=-.35,TRAN=1.53,NGOI=.1,TAY=[GX+.47,.56,-.12];
let TV;
const manHinh=(g,on,t)=>{g.fillStyle='#14121f';g.fillRect(0,0,640,400);if(!on){const q=g.createLinearGradient(0,0,640,400);q.addColorStop(0,'rgba(140,160,220,.28)');q.addColorStop(.45,'rgba(140,160,220,.04)');g.fillStyle=q;g.fillRect(0,0,640,400);return;}
 g.fillStyle='#ffe3a8';g.fillRect(0,0,640,400);g.fillStyle='#e8503a';g.fillRect(0,0,640,80);txt(g,'DẠY NẤU CHÈ',320,62,62,'#fff');g.beginPath();g.roundRect(190,200,260,130,[10,10,60,60]);F(g,'#5f8f6a',16);g.beginPath();g.ellipse(320,200,130,28,0,0,7);F(g,'#b5653a',14);
 g.lineCap='round';for(let i=0;i<3;i++){const x=250+i*70;g.beginPath();g.moveTo(x,160);g.quadraticCurveTo(x+Math.sin(t*4+i)*22,130,x,102);g.lineWidth=12;g.strokeStyle='#fff';g.stroke();}};
const dung=(u,sc)=>{if(TV)return;const g=new Group();box(g,.86,.32,.72,'#c9604a',0,.24,0,{rad:.08});box(g,.92,.86,.2,'#c9604a',0,.62,-.36,{rad:.09});for(const s of[-1,1])box(g,.17,.54,.76,'#a94636',s*.5,.29,0,{rad:.08});g.position.set(GX,0,GZ);sc.add(g);
 const h=new Group();box(h,1.25,.46,.5,'#9a5f33',0,.23,0,{rad:.03});for(const x of[-.3,.3])box(h,.52,.32,.02,'#c98b52',x,.24,.25,{rad:.01});box(h,1.14,.76,.12,'#23232b',0,.9,0,{rad:.04});box(h,.4,.06,.24,'#23232b',0,.49,0,{rad:.01});
 const c=document.createElement('canvas');c.width=640;c.height=400;const tx=new CanvasTexture(c);tx.colorSpace=SRGBColorSpace;plane(h,1.04,.65,new MeshBasicMaterial({map:tx,toneMapped:false}),0,.9,.066);h.position.set(TX,0,TZ);h.rotation.y=.62;sc.add(h);TV={g:c.getContext('2d'),tx,h,ghe:g};};
// phòng khách tối; tv(t) = ti vi đang bật hay không; an = giấu ti vi khi máy quay đứng ở chỗ đó
const PK=(tv=()=>0,an=0)=>({set:'khach',night:1,on:(u,t,T,sc)=>{u.tent.visible=false;dung(u,sc);TV.h.visible=!an;manHinh(TV.g,tv(t),t);TV.tx.needsUpdate=true;}});
const ca=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:PK(),f:46,...o});
// ---- ngủ: bong bóng mũi phồng xẹp theo tiếng ngáy, chữ z bay lên
const bong=t=>(c,S)=>{const r=9+9*(.5+.5*Math.sin(t*3.4));c.save();c.translate(S.hw*.2,S.hh*.3);c.beginPath();c.arc(r*.8,r*.5,r,0,7);c.lineWidth=5;c.strokeStyle=OUT;c.stroke();c.fillStyle='rgba(170,225,255,.85)';c.fill();c.beginPath();c.arc(r*.5,r*.15,r*.28,0,7);c.fillStyle='#fff';c.fill();c.restore();};
const ngu=(t,p={})=>({mood:'closed',mouth:'o',tilt:.13+.03*Math.sin(t*3.4),onHead:bong(t),...p});
const zz=(x,y,z,k=1)=>(g,t,T,time,proj)=>{const Y=typeof y==='function'?y(t,T):y,q=proj(typeof x==='function'?x(t,T):x,Y,z);g.font="800 100px 'Baloo 2'";g.textAlign='center';g.lineJoin='round';for(let i=0;i<3;i++){const u=(t*.55+i/3)%1;g.save();g.globalAlpha=Math.min(1,u*5)*(1-u);g.translate(q.x+q.s*(.3+.28*u)+Math.sin(u*6+i)*16,q.y-q.s*.42*u);g.scale(k*(.5+.8*u),k*(.5+.8*u));g.lineWidth=20;g.strokeStyle=OUT;g.strokeText('Z',0,0);g.fillStyle='#fff';g.fillText('Z',0,0);g.restore();}};
// hé một mắt: mắt bên phải màn hình mở, mắt kia vẫn nhắm
const heMat=(k,lx)=>(c,S)=>{if(k<=0)return;c.save();c.translate(S.hw*.36,S.hh*.06);c.beginPath();c.ellipse(0,3,20,14,0,0,7);c.fillStyle=S.skin;c.fill();c.save();c.beginPath();c.rect(-30,14-32*k,60,60);c.clip();c.beginPath();c.ellipse(lx*7,0,12.5,18,0,0,7);c.fillStyle=OUT;c.fill();c.beginPath();c.arc(lx*7-4,-6,4.2,0,7);c.fillStyle='#fff';c.fill();c.restore();c.beginPath();c.moveTo(-17,14-32*k);c.lineTo(17,14-32*k);c.lineWidth=6;c.lineCap='round';c.strokeStyle=OUT;c.stroke();c.restore();};
// ---- người
const chanNgoi={footL:[-30,-26],footR:[30,-26],handL:[-30,64],handR:[30,64]};
const ongN=(p={},a,o={})=>C('ong',GX,OZ,{...chanNgoi,...p},{y:NGOI,...(a?{a}:{}),...o});
const ongB=(y,f,o={})=>C('ong',o.x??GX,OZ,{float:.7},{y,a:(t,T)=>{const q=f?f(t,T):{};return{y:y+Math.sin(t*3.4)*(y>1.4?.008:.035),...q};}});
const nguB=(y,p={},o={})=>ongB(y,t=>({p:ngu(t,p)}),o);
const tuan=(x,p={},a,o={})=>C('you',x,.12,p,{...(a?{a}:{}),...o});
const na=(x,p={},a,o={})=>C('na',x,.2,p,{...(a?{a}:{}),...o});
const day=(y,sag=.1,x=GX)=>rope(TAY,(t,T)=>[(typeof x==='function'?x(t,T):x)-.09,(typeof y==='function'?y(t,T):y)+.05,OZ+.03],sag);
// cuộn dây và cái điều khiển
const cuon=c=>{for(const[r,w,q]of[[26,17,OUT],[26,8,'#e9c48a'],[13,15,OUT],[13,7,'#e9c48a']]){c.beginPath();c.ellipse(0,0,r,r*.8,0,0,7);c.lineWidth=w;c.strokeStyle=q;c.stroke();}};
const dk=c=>{c.rotate(-.5);c.beginPath();c.roundRect(-10,-46,20,58,7);F(c,'#3a3a48',9);for(const[y,q]of[[-36,'#e8412f'],[-22,'#fff'],[-10,'#fff']]){c.beginPath();c.arc(0,y,4,0,7);c.fillStyle=q;c.fill();}};
const thatDay=t=>({handL:[-42+Math.sin(t*13)*5,8+Math.cos(t*13)*5],handR:[-52-Math.sin(t*13)*5,14],frontL:1,frontR:1});
const rong=(ents,o={})=>ca(.2,1.45,.0,2.85,ents,{f:50,el:-2,...o});
const canOng=(y,p,o={},f)=>ca(GX,y+1.02,OZ,1.3,[f?ongB(y,f):nguB(y,p)],{el:-5,...o});
const canTuan=(p,o={},a)=>ca(-.5,.86,.12,1.1,[tuan(-.5,p,a)],{s:PK(undefined,1),...o});
const canNa=(p,o={},a)=>ca(.95,.62,.2,1.0,[na(.95,p,a)],o);
const me=(p={},a,x=1.35,z=-2.15)=>C('me',x,z,p,a?{a}:{});
const tui={handR:[14,66],holdR:c=>{c.translate(0,108);P.bag(c);}};
const cua=(ents,o={})=>ca(1.32,1.12,-2.15,1.55,ents,{s:PK(undefined,1),blur:2,...o});
// màn hình tắt, soi bóng hai anh em đang ngước lên
const tiviTat=(g,t,T)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#6f8f86');q.addColorStop(1,'#46605c');g.fillStyle=q;g.fillRect(0,0,1080,1920);const s=1+.05*t;g.translate(540,760);g.scale(s,s);g.beginPath();g.roundRect(-600,330,1200,900,20);F(g,'#9a5f33',22);g.beginPath();g.roundRect(-490,-370,980,700,50);F(g,'#2b2b36',26);g.save();g.beginPath();g.roundRect(-440,-320,880,590,24);g.fillStyle='#0f0d18';g.fill();g.clip();
 g.globalAlpha=.36;for(const[c,x,k]of[['you',-150,1.75],['na',190,1.75]]){g.save();g.translate(x,440);g.scale(k,k);drawChar(g,c,{noLegs:1,talk:0,mood:'open',mouth:'flat',look:[0,-.2]},t);g.restore();}g.globalAlpha=1;g.beginPath();g.moveTo(-440,-320);g.lineTo(-120,-320);g.lineTo(-330,270);g.lineTo(-440,270);g.closePath();g.fillStyle='rgba(190,210,255,.1)';g.fill();g.restore();g.beginPath();g.arc(420,300,9,0,7);g.fillStyle='#e8412f';g.fill();};
const len=(a,b,t0,d)=>t=>lerp(a,b,back(cl((t-t0)/d)));
const y1=len(NGOI,1.05,.12,.55),troi=t=>GX+.5*cl(t/1.2);
const xuong=(t,T)=>lerp(TRAN,NGOI,cl((t-.2)/(T-.25))**1.4);
const y17=len(NGOI,1.0,.1,.4);
const xem2=o=>[C('ong',-.12,OZ,{float:.7},{a:t=>({y:TRAN+Math.sin(t*3.4)*.008,p:ngu(t)})}),C('you',.78,OZ+.02,{float:.7},{a:t=>({y:1.95+Math.sin(t*3.4+2)*.015,p:ngu(t+1,{tilt:-.13,mouth:'smallsmile'})})})];
const day2=(nx,ny=.84)=>[rope([nx-.31,ny,.24],[-.2,TRAN+.05,OZ+.03],.05),rope([nx+.31,ny,.24],[.72,2.0,OZ+.03],.04)];
const giu2={handL:[-44,-14],handR:[44,-14],frontL:1,frontR:1,modeL:'grip',modeR:'grip'};
export const SHOTS=[
['MO',0,rong([nguB(1.05),na(.98,{mood:'worry',turn:-.3,look:[-.6,-1]},t=>({p:thatDay(t)}))],{r1:2.5,fx:[day(1.05,.12),zz(GX,2.45,OZ,1.1)],sfx:[['ngay',.1,.9]]})],
['MO',5,ca(.86,.72,.2,1.05,[na(.98,{mood:'worry',mouth:'teeth',turn:-.35,look:[-.7,.3]},t=>({p:{...thatDay(t),squash:.03*Math.sin(t*13)}}))],{fx:[rope(TAY,[GX-.05,2.2,OZ],.02)],sfx:[['creak',.1,.7],['cloth',.5,.7]]})],
['MO',13,rong([ongB(1.05,t=>({y:1.05+.3*eo(t/.18)*(1-.35*cl((t-.2)/.4)),p:ngu(t)})),na(.98,{mood:'shock',look:[-.5,-1],handL:[-50,-50],handR:[44,-50],modeL:'open',modeR:'open'})],{fx:[day(t=>1.05+.3*eo(t/.18)*(1-.35*cl((t-.2)/.4)),.02),zz(GX,2.6,OZ,1.1)],sfx:[['twang',.12,.8]]})],
['A1',0,ca(-.22,1.0,-.1,3.1,[ongN({mood:'neutral',turn:-.3,look:[-.9,0]}),tuan(-.38,{noLegs:1,mood:'happy',mouth:'smile',turn:-.3,look:[-.8,.2]},undefined,{y:-.2}),na(.98,{mood:'open',mouth:'smallsmile',turn:-.3,look:[-.8,0]})],{s:PK(()=>1),f:50,fx:[nhan('LÚC NÃY')],sfx:[['pop',.05,.6]]})],
['A1',7,ca(GX,1.0,OZ,1.35,[ongN({turn:-.25,look:[-.9,0],mouth:'flat'},(t,T)=>{const u=cl(t/(T*.85));return{p:{mood:u>.93?'closed':'neutral',lid:.34+.5*u,tilt:.16*u*u+.03*Math.sin(t*5)*u}};})],{s:PK(()=>1,1),r1:1.2})],
['A2',0,ca(GX,1.02,OZ,1.25,[ongN({},t=>({p:{...chanNgoi,...ngu(t),squash:.03*Math.sin(t*3.4)}}))],{s:PK(()=>1,1),fx:[zz(GX,1.45,OZ,1.1)],sfx:[['ngay',0,1]]})],
['A2',4,ca(-.6,.9,.12,1.5,[tuan(-.6,{mood:'sweat',mouth:'flat',turn:.35,look:[.9,0],handR:[30,-22],frontR:1,holdR:dk},t=>({x:lerp(-.8,-.5,cl(t/.9)),y:step(t,7),p:walk(t,7)}))],{s:PK(()=>1),sfx:[['tiptoe',0,.6]]})],
['A2',8,ca(TX,.92,TZ,1.55,[],{s:PK(t=>t<.32),r1:1.45,blur:1.5,sfx:[['tick',.3,1]]})],
['A3',0,ca(GX,1.0,OZ,1.2,[ongN({},t=>({p:{...chanNgoi,...ngu(t,{onHead:undefined,tilt:0,mouth:'flat',brow:[-8,0]}),handR:[46,-46+Math.sin(t*16)*5],modeR:'point',frontR:1}}))],{s:PK(undefined,1),shake:.02,sfx:[['pop',0,.7]]})],
['A4',0,ca(.18,.98,.0,2.45,[ongN({},t=>({p:{...chanNgoi,...ngu(t)}})),tuan(-.55,{mood:'open',mouth:'flat',turn:.35,look:[.9,-.1],handR:[22,20],frontR:1,holdR:dk}),na(.95,{mood:'open',mouth:'flat',turn:-.35,look:[-.9,-.2]})],{sfx:[['hmm',.25,.7]]})],
['A4',4,rong([ongB(NGOI,t=>({y:y1(t),p:ngu(t)})),tuan(-.6,{mood:'open',look:[.7,-.2]},t=>({p:t>.3?{mood:'shock',look:[.7,-1]}:{}})),na(.98,{mood:'open',look:[-.7,-.2]},t=>({p:t>.3?{mood:'shock',look:[-.6,-1]}:{}}))],{fx:[boom('+1 m',820,290,160,.25)],sfx:[['slideup',.08,1]]})],
['A5',0,canTuan({mood:'shock',turn:.15,look:[.5,-1],...armsUp},{shake:.03,sfx:[['gasp',0,.8]]})],
['A5',7,ca(.2,1.42,.0,2.6,[nguB(1.05),tuan(-.32,{mood:'yell',eye:'open',lid:0,brow:[-8,-.35],turn:.25,look:[.5,-1],handR:[34,-84],modeR:'open',handL:[-40,-60],modeL:'open',frontR:1},t=>({y:.16*Math.abs(Math.sin(t*8))})),na(.98,{mood:'worry',look:[-.6,-1]})],{f:50,fx:[zz(GX,2.45,OZ,1)],sfx:[['boing',.1,.4]]})],
['A6',0,canOng(1.05,{onHead:undefined,mouth:'flat',tilt:-.05,brow:[-7,0]},{r1:1.18},t=>({p:{...ngu(t,{onHead:undefined,mouth:'flat',tilt:.04*Math.sin(t*8)}),handR:[52,-10+Math.sin(t*12)*12],modeR:'open',frontR:1}}))],
['A7',0,rong([ongB(1.05,t=>({y:lerp(1.05,TRAN,cl((t-.1)/.16)),p:{...ngu(t),squash:t>.26?.2*Math.exp(-(t-.26)*7)*Math.cos((t-.26)*20):0}})),tuan(-.6,{mood:'shock',look:[.6,-1]}),na(.98,{mood:'shock',look:[-.5,-1]})],{fx:[boom('CỘP!',225,330,170,.27)],sfx:[['slideup',0,.8],['clonk',.26,1]]})],
['A7',3,canOng(TRAN-.02,{squash:.05},{r1:1.12,fx:[zz(GX,2.6,OZ,1.1)],sfx:[['ngay',.05,.9]]})],
['A8',0,canNa({mood:'open',mouth:'smallsmile',turn:-.2,look:[-.5,-1],tilt:-.08,handL:[16,36],handR:[-16,36],frontL:1,frontR:1},{r1:.94})],
['A9',0,canOng(TRAN-.02,{},{r1:1.18,sfx:[['ding',.55,.4]]},t=>({p:{...ngu(t,{onHead:undefined,mouth:'flat',tilt:.02,brow:[-8,0]}),handR:[60,-22+Math.sin(t*10)*5],modeR:'point',frontR:1}}))],
['A10',0,{flat:tiviTat,sfx:[['crickets',.2,.9]]}],
['A11',0,ca(.3,1.45,.0,2.85,[ongB(TRAN,t=>({x:troi(t),p:ngu(t)})),tuan(-.4,{mood:'shock',turn:.3,look:[.8,-1],handR:[60,-60],modeR:'open',frontR:1},t=>({x:-.45+.45*cl(t/1.1),y:step(t,11),p:walk(t,11)}))],{f:50,el:-2,fx:[zz(troi,2.6,OZ,1)],sfx:[['whoosh',.1,.6]]})],
['A11',5,ca(.8,.75,.2,1.35,[na(1.3,{mood:'worry',mouth:'teeth',turn:-.35,look:[-.7,-.8],handL:[8,18],handR:[-20,18],frontL:1,frontR:1,holdL:cuon},t=>({x:lerp(1.55,.82,eo(t/.7)),y:step(t,12),p:walk(t,12)}))],{sfx:[['step',.05,.6],['step',.25,.6],['step',.45,.6]]})],
['A11','+0.05',rong([nguB(1.4),tuan(-.55,{mood:'sweat',look:[.6,-1]}),na(.98,{mood:'smug',mouth:'smile',turn:-.2,look:[-.5,-.9],handL:[0,42],handR:[0,42],bendL:2.1,bendR:-2.1})],{fx:[day(1.4,t=>.03+.05*Math.exp(-t*4)*Math.sin(t*30)),zz(GX,2.6,OZ,1)],sfx:[['twang',.05,1],['ngay',.2,.6]]})],
['A12',0,canTuan({mood:'worry',mouth:'flat',turn:.15,look:[.5,-1]},{r1:1.0})],
['A12',5,ca(.2,1.45,.0,2.85,[nguB(1.4),tuan(-.42,{mood:'tender',mouth:'flat',turn:.25,look:[.6,-1]}),na(.98,{mood:'tender',mouth:'flat',turn:-.2,look:[-.5,-1]})],{f:50,el:-2,fx:[day(1.4,.03),zz(GX,2.6,OZ,.9)]})],
['A13',0,canOng(1.4,{},{r1:1.05},t=>({p:{mood:'closed',mouth:'flat',tilt:.05,onHead:heMat(eo((t-.2)/.35),t<.95?0:t<1.7?-.9:lerp(-.9,1,cl((t-1.7)/.15)))}}))],
['A13',9,cua([],{r1:1.35,sfx:[['crickets',.05,.8]]})],
['A14',0,canOng(1.4,{},{r1:1.1},t=>({p:{mood:'tender',mouth:'flat',lid:.3,turn:.25,look:[.9,.1],float:.4}}))],
['A14',4,ca(.2,1.3,.0,2.6,[ongB(1.4,(t,T)=>({y:lerp(1.4,NGOI+.02,eo(cl(t/T))),p:{mood:'tender',mouth:'smallsmile',turn:.25,look:[.9,.1],float:.4}})),tuan(-.55,{mood:'open',mouth:'smallsmile',turn:.3,look:[.7,-.6]}),na(.98,{mood:'tender',turn:-.2,look:[-.6,-.6]})],{f:50,fx:[day((t,T)=>lerp(1.4,NGOI+.02,eo(cl(t/T))),(t,T)=>.05+.35*cl(t/.7))],sfx:[['softfall',0,.8]]})],
['A14','+0.15',ca(.22,.9,.0,2.4,[ongN({mood:'tender',mouth:'smallsmile',turn:.35,look:[1,-.05]}),tuan(-.42,{noLegs:1,mood:'neutral',mouth:'smallsmile',turn:.4,look:[1,-.1]},undefined,{y:-.2}),na(.88,{noLegs:1,mood:'neutral',mouth:'smallsmile',turn:.4,look:[1,-.1]},undefined,{y:-.1})],{r1:2.2,sfx:[['crickets',0,.6],['door',.95,.9]]})],
['A16',0,cua([me({...tui,mood:'open',mouth:'o',turn:-.25,look:[-.8,.1]},t=>({x:lerp(1.62,1.35,eo(t/.4)),y:t<.4?step(t,11):0,p:t<.4?walk(t,11):{}}))],{r1:1.45,sfx:[['step',.1,.5],['step',.3,.5]]})],
['A17',0,ca(GX,1.0,OZ,1.25,[ongN({mood:'sweat',mouth:'flat',look:[.7,0],turn:.1},t=>({p:t>.18?{turn:-.35,look:[-1,0]}:{}}))],{s:PK(undefined,1),sfx:[['gulp',0,.7]]})],
['A17','+0.0',rong([ongB(NGOI,t=>({y:y17(t),p:{mood:'sweat',mouth:'flat',turn:-.3,look:[-.9,.2]}})),tuan(-.6,{mood:'grin',turn:.25,look:[.7,-.8]}),na(.98,{mood:'grin',turn:-.2,look:[-.6,-.9]})],{fx:[day(y17,t=>lerp(.35,.03,cl(t/.45))),boom('+1 m',820,290,160,.2)],sfx:[['slideup',.05,1],['twang',.45,.7]]})],
['A18',0,cua([me({...tui,mood:'suspicious',brow:[-6,0],mouth:'flat',turn:-.35,look:[-1,.3]})],{r1:1.4,sfx:[['hmm',.3,.6]]})],
['A18',5,ca(GX,.98,OZ,1.0,[ongB(1.0,()=>({p:{mood:'sweat'}}))],{fx:[day(1.0,.04)],sfx:[['note',.2,.6]]})],
['A19',0,ca(1.35,1.16,-2.15,1.2,[me({...tui,mood:'tender',mouth:'smile',turn:-.2,look:[-.7,-.2]},t=>({p:t>.6?{eye:'happy',tilt:-.07}:{}}))],{s:PK(undefined,1),blur:2,r1:1.1,sfx:[['heart',.5,.4]]})],
['A19','+0.0',canOng(1.0,{},{r1:1.2},t=>({y:1.0-.1*eo(t/.7),p:{mood:'happy',mouth:'smile',turn:-.25,tilt:-.08,look:[-.6,.6],handR:[-26,-46],frontR:1}}))],
['A20',0,cua([me({...tui,mood:'tired',mouth:'smallsmile',turn:-.25,look:[-.7,.1]},t=>({x:lerp(1.66,1.35,eo(t/.5)),y:t<.5?step(t,11):0,p:t<.5?walk(t,11):t>.85?{mood:'shock',look:[-.6,-1]}:{}}))],{fx:[nhan('HÔM SAU')],sfx:[['pop',.05,.6],['door',.05,.7]]})],
['A20',6,ca(.33,1.42,.0,2.85,[...xem2(),na(.3,{mood:'deadpan',look:[0,0],...giu2},undefined,{y:.42,z:-.06})],{f:50,el:-2,r1:2.75,fx:[...day2(.3),zz(-.12,2.55,OZ,.9),zz(.78,2.6,OZ,.8)],sfx:[['ngay',.1,.9],['boing',.3,.3]]})],
['A21',0,ca(.78,2.72,OZ,1.15,[C('you',.78,OZ+.02,{float:.7},{a:t=>({y:1.95,p:ngu(t,{onHead:undefined,mouth:'flat',tilt:-.05,brow:[-8,0],handR:[42,-30+Math.sin(t*14)*8],modeR:'point',frontR:1})})})],{el:-5})],
['A21','+0.0',{...ca(.33,1.42,.0,2.85,[...xem2(),na(.3,{mood:'deadpan',...giu2},t=>({p:t>.5&&t<1.5?{look:[.9,-.2],turn:.3}:{look:[0,0]}}),{y:.42,z:-.06}),C('me',1.16,-.05,{mood:'happy',mouth:'smile',turn:-.3,look:[-.6,-.9]},{})],{f:62,el:-2,fx:[...day2(.3),...theKet('Xem trọn tập 3').map(f=>(g,t,...r)=>{if(t>.7)f(g,t-.7,...r);})],sfx:[['ngay',.05,.8],['pop',.75,.6],['shine',1.05,.5]]}),cam2:ca(.33,1.8,.0,4.1,[],{f:62,el:-2}).cam,move:.8}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
