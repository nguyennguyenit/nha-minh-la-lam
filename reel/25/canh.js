// Reel 25: cả nhà chụp ảnh gửi bố, hô "Vui quá!" là nói dối nên bay khỏi khung hình. Phòng khách nhà Tuấn, ban ngày.
import {OUT,SPEC} from '/characters.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,C,X,boom,armsUp,walk,step,txt,HAND} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {ca as caD,nhan} from '/tap-3/do-dung-doc.js';
export {SIZE};
SPEC.ongct={...SPEC.ong,shoe:SPEC.ong.skin}; // ông tuột dép
const NGAT={MO:'Nhà bạn|chụp ảnh|gia đình.|Tấm nào|cũng chỉ|thấy chân.',A1:'Cuối năm,|mẹ rủ cả nhà|chụp một tấm,|gửi cho bố|ở xa.',A2:'Hai, ba!|Cả nhà|cùng hô nào!',A3:'Vui quá!',A4:'Nhà bạn|lạ lắm.|Ai nói dối,|là bay lên|một mét.',A5:'Ối! Sao|cả nhà|bay hết|thế này?',A6:'Ơ hay!|Bà đang|vui thật mà!',A7:'Ơ! Mặt|cả nhà|đâu hết rồi?',A8:'Đôi dép|của ông,|lên ảnh|đẹp đấy.',A9:'Chụp lại.|Lần này,|hô to hơn.',A10:'Vui quá|đi mất!',A11:'Tấm này,|còn mỗi|mấy ngón chân.|Với đôi dép|của ông.',A12:'Mẹ ơi,|mình hô vui,|sao lại|bay ạ?',A13:'Không ai|trả lời.|Ai cũng|nhìn xuống,|chỗ trống|ở giữa.',A14:'Ừ nhỉ.|Thiếu bố,|thì chưa|vui lắm.',A15:'Thế là,|cả nhà|hô lại.|Lần này,|hô thật.',A16:'Chưa|vui lắm!',A17:'Tấm này,|đủ mặt|cả nhà.|Có cả bố.',A19:'Ảnh|đẹp quá!|Bố ở đây|cũng vui lắm!',A20:'Rồi bố|gửi về,|một tấm ảnh|của bố.',A21:'Ơ.|Chỉ|thấy chân.'};
const F=(c,col,w=11)=>{c.lineJoin='round';c.lineWidth=w;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};
// ---- đồ vật: đôi dép của ông, tranh Na vẽ bố dán trên cán chổi (215 đơn vị = 1 mét)
P.dep=(c,o={})=>{for(const s of[-1,1]){c.save();c.translate(s*20,-7);c.rotate((o.r||0)*s);c.beginPath();c.ellipse(0,0,17,9,0,0,7);F(c,'#a4633b',9);c.beginPath();c.moveTo(-13,-3);c.quadraticCurveTo(0,-17,13,-3);c.lineWidth=12;c.strokeStyle=OUT;c.stroke();c.lineWidth=5;c.strokeStyle='#e0a070';c.stroke();c.restore();}};
P.tranhbo=c=>{c.lineCap=c.lineJoin='round';const L=(w,q)=>{c.lineWidth=w;c.strokeStyle=q;c.stroke();};c.beginPath();c.moveTo(0,-20);c.lineTo(0,-180);L(17,OUT);L(8,'#e0a860');
 c.save();c.translate(0,-235);c.rotate(.04);c.beginPath();c.rect(-62,-78,124,156);F(c,'#fffef4',10);c.fillStyle='#bfe6ff';c.fillRect(-56,-72,112,20);
 c.beginPath();c.moveTo(-24,16);c.lineTo(24,16);c.lineTo(30,60);c.lineTo(-30,60);c.closePath();c.fillStyle='#5f8f6a';c.fill();L(5,'#2f5a3c');c.beginPath();c.moveTo(-24,24);c.lineTo(-48,2);c.moveTo(24,24);c.lineTo(48,2);L(5,'#2f5a3c');
 c.beginPath();c.ellipse(0,-16,31,28,.08,0,7);c.fillStyle='#ffdcb8';c.fill();L(5,'#8a4a2a');c.beginPath();c.moveTo(-31,-22);c.quadraticCurveTo(-12,-58,30,-26);c.quadraticCurveTo(0,-34,-31,-22);c.fillStyle='#2b211d';c.fill();L(4,'#2b211d');
 for(const x of[-11,12]){c.beginPath();c.arc(x,-15,3.6,0,7);c.fillStyle=OUT;c.fill();}c.beginPath();c.moveTo(-14,-3);c.quadraticCurveTo(0,13,15,-4);L(4.5,'#c0392b');c.font=`400 26px ${HAND}`;c.textAlign='center';c.fillStyle='#e8503a';c.fillText('BỐ',42,56);c.restore();};
// ---- chỗ đứng: chừa một chỗ trống ở giữa, x = TRONG
const TRONG=.2,VT={ba:[-1.27,-.3],ong:[-.42,-.42],me:[.9,-.3],you:[-.85,.4],na:[1.25,.4]},TT=['ba','ong','me','you','na'];
const Y1={ba:1.12,ong:1.16,me:1.1,you:1.32,na:1.44},Y2={ba:1.5,ong:1.5,me:1.46,you:1.55,na:1.58};
const PK=(o={})=>({set:'khach',on:u=>{u.tent.visible=false;},...o});
const ca=(x,y,z,r,ents,o={})=>caD(x,y,z,r,ents,{s:PK(),f:46,...o});
const nh=c=>({ba:0,ong:.09,me:.03,you:.06,na:.12})[c];
const lac=(c,t)=>Math.sin(t*2.6+nh(c)*40)*.03;
// Y(c,t,T) = độ cao, p(c,t,T) = nét mặt; ct = ông chân không
const nhom=(Y,p,{ct=0,bo=[],vt=VT}={})=>TT.filter(c=>!bo.includes(c)).map(c=>C(c==='ong'&&ct?'ongct':c,vt[c][0],vt[c][1],{},{a:(t,T)=>{const y=Y(c,t,T);return{y,p:{float:cl(y/.5)*.7,...p(c,t,T)}};}}));
const len=(A,B,c,t,t0=.1,d=.5)=>lerp(A,B,back(cl((t-t0-nh(c))/d)));
const treo=Q=>(c,t)=>Q[c]+lac(c,t);
const cao=(ents,o={})=>ca(-.02,1.5,.0,3.3,ents,{f:50,el:-2,...o});
const dat=(ents,o={})=>ca(-.02,.95,.0,3.3,ents,{f:62,el:1,...o});
const ho=(t,d)=>({talk:t<d?.35+.6*Math.abs(Math.sin(t*10)):0});
const may=[0,-.15]; // mắt nhìn vào ống kính
// nhìn chỗ trống ở dưới
const nhinTrong=c=>({turn:VT[c][0]<TRONG?.3:-.3,look:[VT[c][0]<TRONG?.75:-.75,.95]});
// ---- màn hình điện thoại: tấm ảnh nằm ngang, xung quanh tối
const AX=20,AY=490,AW=1040,AH=640;
const manHinh=(so,ten='Ảnh gửi bố')=>(g,t)=>{g.beginPath();g.rect(0,0,1080,1920);g.rect(AX,AY,AW,AH);g.fillStyle='#17131f';g.fill('evenodd');g.beginPath();g.rect(AX,AY,AW,AH);g.lineWidth=14;g.strokeStyle='#fff';g.stroke();txt(g,ten,540,so?340:400,84,'#fff');if(so)txt(g,so,540,430,58,'#ffe14d');
 for(const[x,q]of[[330,'#ff5d73'],[540,'#fff'],[750,'#8fd3f0']]){g.beginPath();g.arc(x,1560,44,0,7);g.lineWidth=12;g.strokeStyle=q;g.stroke();}};
const nhay=(t0=0,d=.35)=>(g,t)=>{if(t<t0||t>t0+d)return;g.globalAlpha=1-(t-t0)/d;g.fillStyle='#fff';g.fillRect(0,0,1080,1920);};
const anh=(ents,so,o={})=>ca(-.02,.72,0,3.2,ents,{f:40,el:0,blur:.8,nopop:1,r1:3.12,...o,fx:[manHinh(so),...(o.fx||[])]});
const yen=Q=>c=>Q[c],matAnh=()=>({float:.35,blink:0,mood:'happy',talk:0});
const dep=(x=VT.ong[0],y=0,r=.2,e={})=>X('dep',x,y,.0,1,{r},e);
// ---- từng người khi đang bay
const mot=(c,y,p,o={},a,dy=1.02)=>ca(o.x??0,(typeof y==='number'?y:0)+dy,.1,o.r||1.3,[C(c,o.x??0,.1,{float:.6,...p},{a:(t,T)=>({y:(typeof y==='number'?y:0)+lac('me',t),...(a?a(t,T):{})})})],{el:-3,...o});
// điện thoại đang mở tấm ảnh: chỉ thấy chân. q = [nền, quần, dép]
const cam=q=>({handR:[34,8],frontR:1,modeR:'grip',holdR:c=>{c.rotate(.15);c.scale(.8,.8);P.phone(c,{col:'#17131f'});c.fillStyle='#17131f';c.fillRect(-27,-50,54,100);c.save();c.beginPath();c.rect(-25,-30,50,56);c.fillStyle=q[0];c.fill();c.clip();for(const[x,col,d]of q[1]){c.fillStyle=col;c.fillRect(x-4,-32,8,24);c.beginPath();c.ellipse(x,-7,6,4,0,0,7);c.fillStyle=d;c.fill();}c.restore();}});
const dt=cam(['#b9ddc4',[[-17,'#4a3b52','#7b4b34'],[-6,'#8fb7e0','#a4633b'],[14,'#5b4a6b','#ff9b6a']]]),dtBo=cam(['#d6b878',[[-6,'#4a4f63','#5a4030'],[7,'#4a4f63','#5a4030']]]),dtNha=cam(['#b9ddc4',[[-17,'#b5476a','#4a3b52'],[-7,'#ffc21f','#3d6a8f'],[3,'#5f8f6a','#e0a860'],[14,'#3fa39a','#5b4a6b']]]);
// ---- tin nhắn của bố
const chat=(o={})=>(g,t)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#dff1ff');q.addColorStop(1,'#bcdcf5');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.fillStyle='#4c86c9';g.fillRect(0,0,1080,330);g.beginPath();g.arc(150,240,62,0,7);F(g,'#ffdcb8',10);g.beginPath();g.moveTo(90,228);g.quadraticCurveTo(150,130,212,226);g.quadraticCurveTo(150,196,90,228);F(g,'#2b211d',6);for(const x of[130,172]){g.beginPath();g.arc(x,246,7,0,7);g.fillStyle=OUT;g.fill();}g.beginPath();g.moveTo(130,270);g.quadraticCurveTo(150,288,172,270);g.lineWidth=7;g.lineCap='round';g.strokeStyle=OUT;g.stroke();txt(g,'Bố ♥',250,270,92,'#fff',undefined,'left');
 const b=(t0,x,y,w,h,col,f)=>{if(t<t0)return;const s=back((t-t0)/.25);g.save();g.translate(x+w/2,y+h/2);g.scale(s,s);g.translate(-w/2,-h/2);g.beginPath();g.roundRect(0,0,w,h,46);F(g,col,12);f(w,h);g.restore();};
 // ảnh nhà mình đã gửi, rồi tin thoại bố trả lời
 b(-1,470,400,550,330,'#fff',(w,h)=>{g.fillStyle='#b9ddc4';g.fillRect(26,26,w-52,h-52);[['#b5476a','#d9d5de',.12,0],['#8fb7e0','#ffe9d6',.3,-12],['#5f8f6a','#2b211d',.5,-22],['#3fa39a','#3a2320',.7,-10],['#ff8fb3','#5a3018',.87,28]].forEach(([c1,c2,x,y])=>{g.fillStyle=c1;g.beginPath();g.roundRect(26+(w-52)*x-32,190+y,64,h-216-y,18);g.fill();g.beginPath();g.arc(26+(w-52)*x,150+y,38,0,7);g.fillStyle=c2;g.fill();g.beginPath();g.arc(26+(w-52)*x,160+y,30,0,7);g.fillStyle='#fff0df';g.fill();});});
 b(o.t0??.05,60,790,760,190,'#fff',(w,h)=>{g.beginPath();g.arc(100,h/2,54,0,7);g.fillStyle='#4c86c9';g.fill();g.beginPath();g.moveTo(84,h/2-28);g.lineTo(130,h/2);g.lineTo(84,h/2+28);g.closePath();g.fillStyle='#fff';g.fill();g.lineCap='round';for(let i=0;i<18;i++){const k=o.dung?.4:.35+.65*Math.abs(Math.sin(t*9+i*1.7)),H=(18+38*Math.abs(Math.sin(i*2.3)))*k;g.beginPath();g.moveTo(190+i*30,h/2-H);g.lineTo(190+i*30,h/2+H);g.lineWidth=13;g.strokeStyle=i<(o.dung?18:t*9)?'#4c86c9':'#b9cbe0';g.stroke();}});
 if(o.moi)b(.2,60,1010,430,120,'#fff',w=>{for(let i=0;i<3;i++){g.beginPath();g.arc(w/2-60+i*60,60-14*Math.max(0,Math.sin(t*9-i)),16,0,7);g.fillStyle='#8a94a8';g.fill();}});};
// ---- ảnh bố gửi: phòng trọ công trình, chỉ thấy chân
const anhBo=(o={})=>caD(.1,.76,-.5,2.2,[C('bo',.12,-.5,{float:.35,talk:0},{y:1.24})],{s:{set:'dorm',night:1},f:46,el:0,az:0,blur:.8,nopop:1,r1:2.1,...o,fx:[manHinh('','Bố gửi'),...(o.fx||[])]});
// xuống đất: mẹ đã xuống từ trước
const xuong=(c,t)=>c==='me'?0:lerp(Y2[c],0,eo((t-.15-nh(c)*2)/.75));
const TX=.32,VT3={ba:[-1.3,-.3],ong:[-.3,-.42],me:[1.27,-.3],you:[-.8,.4],na:[.7,.4]};
const choi=(x,o={})=>X('tranhbo',x,0,.05,1,{},o);
const camChoi={handL:[-54,-6],frontL:1,modeL:'grip'};
const xem=[['ba',-1.18,-.35],['ong',-.2,-.45],['me',.86,-.4],['you',-.66,.38]];
const quay=(p=()=>({}))=>[...xem.map(([c,x,z])=>C(c,x,z,{},{a:t=>({p:{turn:x<.2?.3:-.2,look:[x<.2?.7:-.4,.8],mood:'tender',mouth:'flat',...p(c,t)}})})),C('na',.34,.42,{},{a:t=>({p:{...dtBo,turn:.12,mood:'open',look:[.5,.7],...p('na',t)}})})];
export const SHOTS=[
['MO',0,anh(nhom(yen(Y1),matAnh),'Tấm 1',{fx:[nhay(0,.3)],sfx:[['snip',.02,1]]})],
['MO',5,anh([...nhom(c=>Y2[c]+.13,matAnh,{ct:1}),dep()],'Tấm 2',{fx:[nhay(0,.3)],sfx:[['snip',.02,1]]})],
['A1',0,dat(nhom(()=>0,(c,t)=>({me:{mood:'happy',mouth:'smile',handR:[72,-44+Math.sin(t*9)*10],modeR:'open',frontR:1},you:{mood:'grin'},na:{mood:'happy'},ong:{mood:'neutral'},ba:{mood:'smug',mouth:'smile'}})[c]),{fx:[nhan('LÚC NÃY')],sfx:[['pop',.05,.6]]})],
['A1',6,ca(TRONG,1.0,-.3,2.1,nhom(()=>0,c=>({mood:'neutral',mouth:'smallsmile',look:may}),{bo:['you','na']}),{r1:1.95})],
['A2',0,ca(.8,1.08,-.3,1.25,[C('me',.8,-.3,{mood:'grin',look:may,handR:[72,-40],modeR:'point',frontR:1},{a:t=>({p:{handR:[72,-40+Math.sin(t*14)*8]}})})],{sfx:[['tick',.05,.8],['tick',.4,.8]]})],
['A2',4,dat(nhom(()=>0,(c,t)=>({mood:'happy',squash:.05*cl(t/.5),look:may})),{fx:[boom('BA!',540,330,190,.1)],sfx:[['tick',.1,.9],['inhale',.2,.6]]})],
['A3',0,dat(nhom((c,t)=>t<.42?.05*Math.abs(Math.sin(t*9)):len(0,Y1[c],c,t,.42,.5),(c,t)=>({...(t<.5?{mood:'happy',mouth:'yell',...ho(t,.85),...(c==='ong'?{mood:'deadpan'}:{handL:[-50,-52],handR:[50,-52],modeL:'open',modeR:'open'})}:{mood:'shock',look:[0,.8]})})),{fx:[nhay(.95,.4)],cam2:ca(-.02,1.4,0,3.3,[],{f:50,el:-2}).cam,move:1.1,sfx:[['slideup',.42,1],['snip',.95,1]]})],
['A4',0,cao(nhom(treo(Y1),(c,t)=>({mood:'shock',look:[Math.sin(t*3+nh(c)*30)*.9,.6]})),{sfx:[['hmm',.2,.6]]})],
['A4',4,cao(nhom(treo(Y1),c=>({mood:c==='ong'?'deadpan':'worry',look:[0,.9]})),{fx:[boom('+1 m',540,330,180,.35)],sfx:[['pop',.35,.8]],r1:2.95})],
['A5',0,mot('me',1.05,{mood:'shock',look:[0,.9],...armsUp},{x:.8,shake:.03,sfx:[['gasp',0,.8]]},t=>({p:{handL:[-60,-50+Math.sin(t*15)*14],handR:[60,-50-Math.sin(t*15)*14]}}))],
['A6',0,mot('ba',1.08,{mood:'angry',mouth:'frown',look:may,handL:[4,40],handR:[-4,40],frontL:1,frontR:1},{x:-1.0})],
['A6',4,ca(-1.0,2.2,.1,1.75,[C('ba',-1.0,.1,{float:.6},{a:t=>({y:lerp(1.08,1.56,cl((t-.12)/.16)),p:{mood:t<.12?'angry':'shock',look:[0,-1],squash:t>.28?.2*Math.exp(-(t-.28)*7)*Math.cos((t-.28)*20):0}})})],{el:-3,fx:[boom('CỘP!',540,330,190,.28)],sfx:[['slideup',0,.7],['clonk',.27,1]]})],
['A7',0,anh(nhom(yen(Y1),matAnh),'Tấm 1',{sfx:[['ding',0,.5]]})],
['A7',4,mot('you',1.22,{mood:'shock',look:[.6,.5],turn:.15,...dt},{x:-.6,r:1.15},undefined,.8)],
['A8',0,mot('ong',1.14,{mood:'deadpan',look:[0,.9],turn:.05,tilt:.06},{x:-.3,r:1.35},t=>({p:t>1.1?{mood:'smug',mouth:'smallsmile',look:may}:{}}))],
['A8',4,ca(-.4,1.2,-.42,.85,[C('ong',-.4,-.42,{float:.3},{a:t=>({y:1.14,p:{footL:[-24,-4+Math.sin(t*9)*5],footR:[24,-4-Math.sin(t*9)*5]}})})],{el:-3,sfx:[['shine',.1,.5]]})],
['A9',0,cao(nhom(treo(Y1),(c,t)=>({mood:c==='ong'?'deadpan':'grin',look:may,squash:t>1.2?.05:0})),{fx:[boom('LẦN 2',540,330,180,.1)],sfx:[['tick',.2,.8],['tick',.7,.8],['inhale',1.0,.7]]})],
['A10',0,cao([...nhom((c,t)=>t<.98?Y1[c]:lerp(Y1[c],Y2[c],cl((t-.98-nh(c))/.16)),(c,t)=>({mood:t<1.1?'happy':'shock',mouth:t<1.1?'yell':'o',look:[0,-1],...ho(t,1.05),handL:[-50,-52],handR:[50,-52],modeL:'open',modeR:'open',squash:t>1.18?.2*Math.exp(-(t-1.18)*6)*Math.cos((t-1.18)*20):0}),{ct:1}),X('dep',VT.ong[0],0,-.4,1,{r:.2},{a:t=>({y:Math.max(0,1.2-5*Math.max(0,t-1.05)**2)})})],{shake:.02,fx:[boom('CỘP! CỘP!',540,330,170,1.15),nhay(1.8,.3)],sfx:[['slideup',.95,.8],['clonk',1.13,1],['clonk',1.23,.8],['clonk',1.35,.9],['tap',1.55,.8],['snip',1.8,1]]})],
['A11',0,anh([...nhom(c=>Y2[c]+.13,matAnh,{ct:1}),dep()],'Tấm 2',{sfx:[['ding',0,.5]]})],
['A11',7,ca(-.5,.32,0,1.2,[dep()],{f:46,el:8,blur:2,r1:1.0,sfx:[['shine',.15,.5]]})],
['A12',0,mot('na',1.58,{mood:'open',mouth:'smallsmile',turn:-.2,look:[-.7,-.1],tilt:-.08,handL:[16,36],handR:[-16,36],frontL:1,frontR:1},{x:.9,r:1.05},undefined,.62)],
['A13',0,cao(nhom(treo(Y2),c=>({mood:'worry',mouth:'flat',look:c==='me'?[.8,.1]:[VT[c][0]<0?-.8:.8,0]}),{ct:1}),{sfx:[['crickets',.1,.8]]})],
['A13',3,cao(nhom(treo(Y2),c=>({mood:c==='ong'?'tired':'tender',mouth:'flat',...nhinTrong(c)}),{ct:1}),{r1:3.0})],
['A13',7,ca(TRONG,.95,-.35,2.3,[...nhom(treo(Y2),c=>({mood:'tender',mouth:'flat',...nhinTrong(c)}),{ct:1,bo:['you','na']})],{f:50,el:6,r1:1.95,sfx:[['note',.1,.7]]})],
['A14',0,mot('me',1.46,{mood:'tender',mouth:'flat',turn:-.2,look:[-.6,.8]},{x:.8,r:1.25},t=>({p:t>.8?{mouth:'smallsmile',look:[-.4,.3]}:{}}))],
['A14',5,cao(nhom((c,t,T)=>c==='me'?lerp(1.46,0,eo(cl(t/Math.max(.9,T*.9)))):Y2[c]+lac(c,t),c=>c==='me'?{mood:'tender',mouth:'smallsmile',look:[-.3,.2]}:{mood:'open',mouth:'flat',look:[VT[c][0]<.8?.7:-.4,.8]},{ct:1}),{sfx:[['softfall',.05,.9]]})],
['A15',0,cao(nhom((c,t)=>c==='me'?0:Y2[c]+lac(c,t),(c,t)=>c==='me'?{mood:'happy',mouth:'smile',look:[-.4,-1],handL:[-72,-44+Math.sin(t*8)*10],modeL:'open',frontL:1}:{mood:t>1?'grin':'open',look:t>1?[0,.3]:[VT[c][0]<.3?.6:-.6,.6]},{ct:1}),{r1:3.1})],
['A16',0,cao(nhom((c,t)=>c==='me'?.05*Math.abs(Math.sin(t*9)):xuong(c,t),(c,t)=>({mood:'happy',mouth:'yell',look:may,...ho(t,.95),...(c==='ong'?{}:{handL:[-50,-52],handR:[50,-52],modeL:'open',modeR:'open'})}),{ct:1}),{cam2:ca(-.02,.95,0,3.3,[],{f:62,el:1}).cam,move:1,sfx:[['softfall',.1,.9],['step',.75,.8],['step',.9,.8],['step',1.0,.7]]})],
['A16','+0.15',ca(-.02,.95,0,3.3,[...nhom(()=>0,c=>({mood:'happy',look:[.7,.1],turn:c==='me'?-.15:.15}),{bo:['na'],vt:VT3}),C('na',.7,.4,{mood:'grin',look:[-.6,-.5],...camChoi},{a:t=>({x:lerp(1.7,.7,eo(t/.6)),y:t<.6?step(t,12):0,p:t<.6?walk(t,12):{}})}),choi(0,{a:t=>({x:lerp(1.32,TX,eo(t/.6))})})],{f:62,el:1,fx:[nhay(.8,.3)],sfx:[['step',.05,.6],['step',.22,.6],['step',.4,.6],['snip',.8,1]]})],
['A17',0,anh([...nhom(()=>0,c=>({blink:0,talk:0,mood:c==='ong'?'smug':'happy',mouth:'smile',look:may,...(c==='na'?camChoi:{})}),{vt:VT3}),choi(TX)],'Tấm 3',{sfx:[['shine',.1,.6]]})],
['A17',6,ca(TX+.1,1.02,0,1.75,[...nhom(()=>0,c=>({mood:'happy',mouth:'smile',look:may,...(c==='na'?camChoi:{})}),{vt:VT3}),choi(TX)],{f:46,el:0,r1:1.6,sfx:[['heart',.2,.6]]})],
['A19',0,caD(.2,1.18,-.5,1.35,[C('bo',.2,-.5,{mood:'open',mouth:'o',look:[.4,.8],turn:.1,...dtNha},{a:t=>({p:t>.35?{mood:'happy',mouth:'smile',tilt:-.06}:{}})})],{s:{set:'dorm',night:1},az:10,f:45,sfx:[['ding',0,.6]]})],
['A19',3,{flat:chat({t0:-1}),sfx:[['pop',.05,.6]]}],
['A20',0,{flat:chat({t0:-1,dung:1,moi:1}),sfx:[['bubble',.2,.4]]}],
['A20',5,anhBo({fx:[nhay(0,.25)],sfx:[['ding',0,.6]]})],
['A21',0,ca(.34,.66,.42,1.05,[C('na',.34,.42,{...dtBo,mood:'open',mouth:'flat',look:[.5,.7],turn:.12},{a:t=>({p:t<.35?{mood:'shock',look:[.5,.8]}:{}})})],{})],
['A21','+0.1',{...ca(-.12,1.05,0,2.75,quay((c,t)=>t<.7?{mood:'open'}:c==='me'?{mood:'tender',mouth:'smile'}:c==='ong'?{mood:'tired',mouth:'smallsmile'}:c==='ba'?{mood:'tender',mouth:'smallsmile'}:c==='you'?{mood:'tender',mouth:'smallsmile',look:[.2,.9]}:{mood:'tender',mouth:'smallsmile'}),{f:50,el:1,fx:theKet('Xem trọn tập 3').map(f=>(g,t,...r)=>{if(t>1)f(g,t-1,...r);}),sfx:[['pop',1.05,.6],['shine',1.35,.5]]}),cam2:ca(-.12,1.15,0,3.4,[],{f:64,el:1}).cam,move:.95}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
