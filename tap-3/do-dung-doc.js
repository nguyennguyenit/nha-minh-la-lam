// Hàm dựng cảnh khung dọc dùng chung cho các reel lấy từ tập 3 (reel 13 đến 17).
import {OUT,SPEC,drawChar} from '/characters.js';
import {P} from '/props.js';
import {basic,sign} from '/sets.js';
import {cl,lerp,eo,back,C,X,cross,hold2,boom,txt,HAND,walk,step} from '/dung-canh.js';
import {ngam} from '/khung-doc.js';
import {K,KN,dinh,lung,mayDinh,nghe,khungCua,tuLop,tay} from '/tap-3/do-dung.js';
export const DORM={set:'dorm',night:1},LOP={set:'classroom',fg:true};
// một cảnh dọc: nhìn vào (x,y,z), khung rộng r mét
export const ca=(x,y,z,r,ents,{s=KN,az=0,el=3,f=45,cao=.42,r1,...o}={})=>({...s,cam:ngam(x,y,z,r,{az,el,f,cao}),...(r1?{cam2:ngam(x,y,z,r1,{az,el,f,cao}),ease:'lin'}:{}),blur:3,ents,...o});
export const cachD=(t0=.1,x=540,y=330,s=190)=>boom('CẠCH!',x,y,s,t0);
export const nhan=(s,t0=.05)=>(g,t)=>{if(t<t0)return;const k=back((t-t0)/.25);g.translate(540,330);g.rotate(-.03);g.scale(k,k);g.font="800 96px 'Baloo 2'";const w=g.measureText(s).width+90;g.beginPath();g.roundRect(-w/2,-75,w,150,40);g.lineWidth=18;g.strokeStyle=OUT;g.stroke();g.fillStyle='#ffe14d';g.fill();txt(g,s,0,34,96,OUT);};
// hình phẳng vẽ cho khung ngang, đặt vào giữa khung dọc; hai màu là màu nền trên và dưới
export const ngang=(f,c1,c2,k=.62,cy=720,cx=960)=>(g,t,...r)=>{g.fillStyle=c1;g.fillRect(0,0,1080,1920);g.fillStyle=c2;g.fillRect(0,cy,1080,1920-cy);g.translate(540-cx*k,cy-540*k);g.scale(k,k);f(g,t,...r);};
// khung viền kem cho cảnh nhớ lại
export const nhoD=g=>{g.strokeStyle='#fff6df';g.lineWidth=70;g.strokeRect(0,0,1080,1920);g.fillStyle='rgba(255,214,140,.16)';g.fillRect(0,0,1080,1920);};
// ---- ông bà
const bao=(o={})=>hold2('paper',o,10,30,20,.8);
export const ongG=(p={},o={})=>C('ong',-2.6,-1.45,{noLegs:1,mood:'deadpan',turn:.4,look:[.8,0],...bao(),...p},{y:.02,...o});
export const baG=(p={},o={})=>C('ba',-3.2,-1.42,{noLegs:1,mood:'suspicious',mouth:'frown',look:[-.6,0],...cross,...p},{y:.02,...o});
export const ket=(a={},b={})=>[C('ba',.09,-.98,{mood:'worry',mouth:'teeth',look:[.3,0],...cross,...a},{a:t=>({p:{squash:.03+.025*Math.sin(t*9)}})}),C('ong',.71,-1.0,{mood:'deadpan',look:[0,.9],...bao(),...b},{a:t=>({p:{squash:.03+.025*Math.sin(t*9+2)}})})];
export {bao};
// ---- hai anh em
export const nam2=(a={},b={},o={})=>[C('youpj',-1.02,-1.3,{noLegs:1,mood:'open',turn:.5,look:[.9,.2],tilt:.16,...a},{y:.24,...(o.a||{})}),C('na',-1.6,-1.27,{noLegs:1,mood:'open',turn:-.5,look:[-.9,.2],tilt:-.18,...b},{y:.4,...(o.b||{})}),X('blanket',-1.3,.6,-.92,1.2,{},{over:1,...(o.c||{})})];
export const giuong=(ents,o={})=>ca(-1.3,.98,-1.25,1.5,ents,{s:{set:'bedroom',night:1},az:8,el:9,f:55,...o});
export const hai=(a={},b={},o={})=>lung(-1.15,-.45,{mood:'worry',eye:'open',mouth:'flat',look:[.6,.2],turn:-.2,...a},{mood:'tender',mouth:'flat',look:[-.8,-.5],turn:-.35,tilt:-.05,...b},o);
// ---- lớp một
export const gioB=t=>({handL:[-52+Math.sin(t*23)*1.6,-92+Math.sin(t*29)*1.6],modeL:'open',frontL:1});
export const lopT=(p={},f)=>[['k3',-1.25,3.2],['k2',1.2,3.2],['k4',-.62,4.1],['k1',.6,4.1]].map(([c,x,z],i)=>C(c,x,z,{mood:'grin',look:[x<0?.5:-.5,0],...p},{k:.78,mute:1,...(f?{a:t=>f(t,i)}:{})}));
export const vo=(t,i)=>({p:{handL:[lerp(6,20,.5+.5*Math.sin(t*17+i)),26],handR:[-lerp(6,20,.5+.5*Math.sin(t*17+i)),26],frontL:1,frontR:1,modeL:'open',modeR:'open'}});
export const muoi={handR:[72,-34],frontR:1,modeR:'fist',holdR:c=>{c.translate(14,-20);c.rotate(.12);c.scale(.8,.8);P.diem10(c);}};
// nhìn từ bảng xuống (thấy mặt Tuấn), nhìn từ cuối lớp lên (thấy mặt Na), cô giáo, bạn cùng lớp
export const bangXuong=(ents,o={})=>ca(-.12,1.15,2.05,1.45,ents,{s:LOP,az:180,f:50,...o});
export const cuoiLop=(ents,o={})=>ca(.05,1.14,2.24,1.2,ents,{s:LOP,az:4,f:62,...o});
export const co=(p,o={},e={})=>ca(-.2,1.12,-2.2,1.55,[C('co1',-.2,-2.2,p,e)],{s:{set:'classroom'},az:6,f:50,...o});
export const ban=(p={},o={})=>ca(2.58,1.02,2.0,1.15,[C('k2',2.6,2.0,{noLegs:1,...p},{y:.24})],{s:LOP,az:186,f:50,...o});
export const dui=(o={})=>co({mood:'closed',mouth:'flat',frontL:1,frontR:1,modeL:'fist',modeR:'fist'},o,{a:t=>{const S=SPEC.co1,q=S.hw*.36-(S.TH*.36+3),d=Math.sin(t*15)*5;return{p:{handL:[-q+d,-S.hh*.72],handR:[q+d,-S.hh*.72]}};}});
export const dem=(o={})=>co({mood:'open',mouth:'flat',frontR:1,modeR:'point'},o,{a:t=>{const n=Math.floor(t/.24);return{p:{handR:[62+(n%4)*8,-8-Math.abs(Math.sin(t*13))*14],look:[-.8+(n%5)*.4,.2],turn:-.25+(n%5)*.12}};}});
export const bangDoc=q=>(g,t)=>{g.fillStyle='#2f6b55';g.fillRect(0,0,1080,1920);g.lineWidth=60;g.strokeStyle='#9b6b3f';g.strokeRect(0,0,1080,1920);const s=1+.04*t;g.translate(540,700);g.scale(s,s);txt(g,q,0,70,250,'#f5fff5',HAND);};
const bang={},taoBang=q=>basic(sign(1024,300,'#2f6b55',[['Thứ Hai — Tiết 1: TOÁN',512,70,48,'#f5fff5','Patrick Hand'],[q,330,200,80,'#ffe98a','Patrick Hand'],['Lớp 1A',840,240,44,'#ffffff','Patrick Hand']]));
export const truoc=(s,list,ud)=>{if(ud.tent){ud.khung||=khungCua(ud.tent.parent);ud.khung.visible=!!s.khung;}if(ud.bang){ud.tuCuoi||=tuLop(ud.bang.parent);const q=s.bang2?'7 + 2 = ?':'3 + 5 = ?';ud.bang.material=bang[q]||=taoBang(q);}};
// ---- hai cái điện thoại
export const meD=(p,o={},e={})=>ca(.1,1.14,.1,1.3,[C('me',.1,.1,p,e)],o);
export const boD=(p,o={},e={})=>ca(.2,1.18,-.5,1.35,[C('bo',.2,-.5,p,e)],{s:DORM,az:10,...o});
export const meM=(p={},o={},e={})=>ca(-2.5,1.1,-1.0,1.35,[C('me',-2.5,-1.0,{mood:'tired',mouth:'flat',turn:.3,look:[.7,.3],...mayDinh(-1),...p},e)],{az:12,...o});
// bản đồ dọc: nhà ở dưới, công trình ở trên, ở giữa là con sông
export const banDoDoc=(g,t,T)=>{const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#cfe8b8');q.addColorStop(1,'#a5cf8c');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.fillStyle='#8fc7e8';g.beginPath();g.moveTo(0,560);g.bezierCurveTo(330,470,700,860,1080,660);g.lineTo(1080,840);g.bezierCurveTo(700,1030,330,650,0,740);g.fill();const far=cl((t-T*.5)/.6),p=.5+.5*Math.sin(t*5);
 g.setLineDash([46,34]);g.lineDashOffset=-t*90;g.lineCap='round';g.lineWidth=26;g.strokeStyle='#e8503a';g.beginPath();g.moveTo(300,900);g.quadraticCurveTo(330+far*120,600,770,470);g.stroke();g.setLineDash([]);
 for(const[x,y,c,r,s,d]of[[290,960,'#ffd98f','#c9573d','Nhà',1],[790,440,'#b9b3a4','#7c858d','Công trình',-1]]){g.save();g.translate(x+d*(1-far)*p*34,y-d*(1-far)*p*34);g.lineWidth=16;g.lineJoin='round';g.strokeStyle=OUT;g.beginPath();g.rect(-110,-80,220,170);g.stroke();g.fillStyle=c;g.fill();g.beginPath();g.moveTo(-150,-74);g.lineTo(0,-195);g.lineTo(150,-74);g.closePath();g.stroke();g.fillStyle=r;g.fill();g.beginPath();g.rect(-32,0,64,90);g.lineWidth=10;g.stroke();g.fillStyle='#7a4b2a';g.fill();g.lineWidth=0;txt(g,s,d>0?250:0,d>0?60:170,78);g.restore();}
 if(far>0){g.globalAlpha=far;g.save();g.translate(300,360);g.rotate(-.06);txt(g,'xa quá!',0,0,130,'#e8503a',HAND);g.restore();g.globalAlpha=1;}};
// chia đôi khung dọc: mẹ bên trái, bố bên phải
export const haiMat=(a={},b={})=>(g,t,T,x)=>{for(const[i,c,p,c1,c2]of[[0,'me',{turn:.2,look:[.7,.1],...mayDinh(-1),...a},'#5d6f86','#3f4d66'],[1,'bo',{turn:-.2,look:[-.7,.1],...mayDinh(1),...b},'#7a6a55','#4a4038']]){g.save();g.beginPath();g.rect(i*540,0,540,1920);g.clip();const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(i*540,0,540,1920);g.translate(i*540+270+(i?-14:14),1330);g.scale(2.35,2.35);drawChar(g,c,{noLegs:1,talk:x.talkAt(c,x.time),...p},t);g.restore();}g.fillStyle=OUT;g.fillRect(531,0,18,1920);};
// ---- phụ đề: chỗ ngắt cụm của mọi câu tập 3 dùng trong reel
export const NGAT={
Q2:'Ông bà cũng|dính nhau ạ?',Q24:'Hỏi ít thôi!|Mà hai đứa|sao cũng|dính vào nhau|thế kia?',Q25:'Trưa nay,|bà hỏi canh|có ngon không.|Ông không|trả lời.|Ông giơ|tờ báo lên|che mặt.',Q26:'Bà giận|đến tận chiều.|Thế là dính.|Bà đi đâu,|ông bị kéo|theo đến đấy,|tay vẫn cầm|tờ báo.',Q7:'Hai đứa|dính nhau à?',Q8:'Vâng ạ.',Q27:'Ông gật đầu.|Ông lật|sang trang.|Rồi ông lại|ngẩng lên.',Q10:'Hai đứa|dính nhau à?',Q11:'Vâng ạ.',Q28:'Bà nhìn|đồng hồ.|Đến giờ|cơm rồi.|Bà không|nhìn ông.|Bà nói|trống không.',Q13:'Ra ăn cơm!',Q14:'Ừ.',Q29:'Thế là|rời ra.|Nhẹ như không.',Q16:'Ơ, có ai|xin lỗi ai|đâu ạ?',Q17:'Bà vừa|xin lỗi|đấy con.',
L17:'Anh ơi.|Em buồn|đi vệ sinh.',L18:'Na sợ tối.|Đêm nào|nó cũng gọi|bạn dậy|đi cùng.|Và đêm nào|bạn cũng|giả vờ ngủ.',L19:'Đêm nay|thì giả vờ|không nổi.|Nó đi,|là bạn|cũng đi.',L20:'Thế là bạn|đứng ngoài cửa.|Riêng cánh tay|bạn,|ở bên trong.',L21:'Anh còn|đấy không?',L22:'Không còn|thì anh|đi đâu được!',V1:'Nửa đêm,|Na lay bạn.|Bạn dậy luôn.',V2:'Bạn lại đứng|ngoài cửa|nhà vệ sinh.',V3:'Anh còn|đấy không?',V4:'Bạn định bảo,|không còn|thì đi|đâu được.|Rồi bạn thấy,|cả hai tay|mình đang|ở ngoài này.',V5:'Ngón tay|cuối cùng,|rời ra từ|lúc nào rồi.|Tại Na cứ|nắm tay bạn|suốt,|nên bạn|không biết.',V6:'Chẳng có gì|giữ bạn|lại cả.|Mà giường|thì ấm.',V7:'Còn.|Anh đây.',
K20:'Anh ơi,|anh học|lại à?',K40:'Cô giáo|dụi mắt.|Cô đếm lại|sĩ số.|Thừa một.',K41:'Dạ, em|dính em|em ạ.',K21:'Dính lưng|thì chỉ|một đứa|nhìn được|lên bảng.|Bạn khỏe hơn,|nên bạn được|nhìn bảng.',K7:'Hai cộng hai.|Mười.|Sáu cộng một.|Mười.|Đến giờ|ra chơi,|bạn có|năm điểm mười,|và một phiếu|bé ngoan.',K24:'Rồi đến|câu cuối cùng.|Bảy cộng hai.',K25:'Cô giáo|nhìn về|phía bạn,|mỉm cười.|Chắc cô|lại gọi bạn.',K13:'Bằng chín ạ!',K26:'Lần này,|không ai|vỗ tay.',K27:'Anh ơi,|bạn Na|giơ tay|trước mà.',K28:'Giơ lúc nào?',K29:'Ở sau lưng|anh ấy.',K30:'Cô có cười|với bạn đâu.|Cô cười với|một bàn tay|bé tí,|giơ lên ở|sau lưng bạn.',K11:'Na nhát lắm.|Nó tập|cả tuần,|mới dám|giơ tay|một lần.',K31:'Cô gọi,|Na ơi,|con nói đi.|Nhưng|bàn tay ấy,|đã từ từ|hạ xuống.',K15:'Em biết|câu ấy mà.',
D15:'Ơ! Sao nó|dính vào|mặt em|thế này?',D6:'Đầu dây|bên kia,|cũng cạch|một cái.',D7:'Ơ, sao anh|không bỏ máy|ra được?',D17:'Em có|đau không?|Hay là|điện thoại|nó chập?',D12:'Giận nhau|thì bị|kéo lại|gần nhau.|Nhưng bố|ở xa quá,|kéo không tới.|Thế là đành|dính hai cái|điện thoại.',D13:'Em ơi.|Anh đang buồn|đi vệ sinh.|Em đừng|nghe nhé.',D14:'Mẹ không|trả lời.|Trong điện thoại,|bố hát|rất to.',M2:'Mẹ ơi.|Mẹ giận|bố à?',M4:'Ừ.|Mẹ giận.',M5:'Mẹ giận|to hơn nữa|được không?',M6:'Để làm gì|hả con?',M7:'Để bố dính|về tận đây.',M8:'Cái máy khâu|dừng lại.',M9:'Trong điện thoại,|bố cũng im.|Bố nghe|thấy hết.',
T22:'Hay để tao|dính thử!|Tuấn, tao|cũng giận mày!',T12:'Không có gì|xảy ra.|Thằng Bảo|đâu phải|người nhà.',T13:'Nhà tao|mà giận nhau,|thì mỗi người|một phòng.|Nhà tao có|tận tám phòng.',T23:'Sướng thế!|Đỡ dính!',T15:'Thằng Bảo|không cười.|Nó cứ nhìn|hai cái tay|dính nhau.',Z16:'Tối qua|bố tao|về sớm.|Tao gõ cửa|phòng bố tao.|Tao bảo,|bố ơi,|ra ăn cơm!',Z4:'Rồi sao?',Z5:'Bố tao bảo,|bố ăn rồi.',Z6:'Nhưng bố tao|ra ngồi|với tao.'};
