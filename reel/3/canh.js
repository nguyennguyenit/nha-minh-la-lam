// Reel 3: một ngày chỉ nói thật. Lấy lời đoạn thử nói thật của tập 1, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {P} from '/props.js';
import {C,X,h,cl,lerp,eo,io,back,rise,boom,rays,speed,flash,dark,bubble,notes,crowd,cups,cross,hips,armsUp,hold2,walk,step,paperBg} from '/dung-canh.js';
import {SIZE,ngam,doc,to,lopDoc,theKet,phuDe} from '/khung-doc.js';
export {SIZE};
const lop={set:'classroom'},san={set:'yard'},nha={set:'home'},bong={set:'court'};
const NGAT={H1:'Nếu mỗi lần|nói dối,|bạn lại bay lên|một mét thì sao?',T1:'Thế là bạn|quyết định.|Từ mai, bạn sẽ|chỉ nói thật.',T2:'Kế hoạch này|kéo dài được|bốn phút.',T3:'Hôm nay|cô mặc áo mới.|Các em thấy|thế nào?',T4:'Giống cái|rèm cửa|nhà bà em ạ.',T5:'Chân bạn|đứng rất vững|trên mặt đất.|Ở ngoài|hành lang.',T6:'Tao hát|có hay không?',T7:'Không.',T8:'Thằng Bảo|hát tiếp|ba bài nữa.|Để trả thù.',T9:'Anh ơi,|em vẽ có đẹp|không?',T10:'Vẽ củ|khoai tây à?',T11:'Na không|nói gì.|Nó gấp|bức tranh lại,|cất vào|ngăn kéo.',T12:'Hết một ngày|nói thật,|bạn vẫn|đứng dưới đất.|Nhưng chẳng còn|ai đứng|cạnh bạn.'};
function dongHo(g,t){const q=g.createLinearGradient(0,0,0,1920);q.addColorStop(0,'#bfe8d8');q.addColorStop(1,'#6fc3ae');g.fillStyle=q;g.fillRect(0,0,1080,1920);g.translate(540,690);const s=back(t/.25)*1.05;g.scale(s,s);g.beginPath();g.arc(0,0,400,0,7);g.lineWidth=34;g.strokeStyle=OUT;g.stroke();g.fillStyle='#fffdf5';g.fill();for(let i=0;i<12;i++){g.save();g.rotate(i*Math.PI/6);g.fillStyle=OUT;g.fillRect(-9,-375,18,i%3?36:64);g.restore();}
 const u=cl(t/1.3)*4,a=-1.571+u*.314;g.fillStyle='rgba(232,65,47,.35)';g.beginPath();g.moveTo(0,0);g.arc(0,0,330,-1.571,a);g.fill();g.lineCap='round';g.strokeStyle=OUT;g.lineWidth=28;g.beginPath();g.moveTo(0,0);g.lineTo(-150,-90);g.stroke();g.strokeStyle='#e8412f';g.lineWidth=20;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*310,Math.sin(a)*310);g.stroke();g.beginPath();g.arc(0,0,28,0,7);g.fillStyle=OUT;g.fill();boom(Math.min(4,Math.floor(u))+' phút',0,190,130,.1)(g,t);}
export const SHOTS=[
['H1',0,{...san,cam:ngam(0,.98,-.4,1.3,{az:-10,el:4,cao:.4}),blur:4,ents:[C('you',0,-.4,{mood:'smug',turn:-.15,look:[.3,0],handR:[26,-58],modeR:'point'})],sfx:[['pop',.05,.6]]}],
['H1',5,{...san,cam:ngam(0,1.95,-.4,1.85,{az:6,el:-7,f:46,cao:.45}),ents:[C('you',0,-.4,{mood:'shock',tuftUp:0,...armsUp},{a:t=>({y:rise(t,.12,0,1),p:{float:cl(t*3),tuftUp:cl(t*3)}})})],fx:[boom('+1 m',540,330,200,.2)],sfx:[['slideup',.08,1]]}],
['T1',0,{...san,cam:ngam(0,.96,-.4,1.6,{az:8,el:-4,cao:.4}),cam2:ngam(0,.96,-.4,1.3,{az:4,el:-2,cao:.4}),ease:'lin',blur:2,ents:[C('you',0,-.4,{mood:'angry',mouth:'flat',lid:.2,...hips})],fx:[doc(rays('rgba(255,240,160,.45)',28,330),760)]}],
['T1',5,{...san,cam:ngam(0,.96,-.4,1.2,{az:-5,el:3,cao:.4}),blur:4,ents:[C('you',0,-.4,{mood:'smug',handR:[56,-48],modeR:'point',frontR:1})]}],
['T2',0,{flat:dongHo,sfx:[['tick',.1,1],['tick',.5,1],['tick',.9,1],['scratch',1.35,.8]]}],
['T3',0,{...lop,cam:ngam(-.2,1.2,-2.2,1.55,{az:8,el:2,f:58,cao:.4}),ents:[C('co',-.2,-2.2,{mood:'happy',mouth:'smile',...hips},{a:t=>({p:{spin:t<.75?t*8.4:0}})})],sfx:[['shine',.1,.8],['whoosh',0,.6]]}],
['T3',6,{...lop,cam:ngam(-.02,1.0,2,1.95,{az:180,el:20,f:52,cao:.345}),ents:lopDoc({mood:'grin'}).map((k,i)=>({...k,a:t=>({y:.1+Math.abs(Math.sin(t*7+i))*.03})}))}],
['T4',0,{...lop,cam:ngam(.35,1.02,1.25,1.2,{az:180,el:5,cao:.37}),blur:4,ents:[C('you',.35,1.25,{mood:'deadpan',noLegs:1,look:[0,0]},{y:.1}),...lopDoc({mood:'grin'}).slice(2)]}],
['T4','+0',{...lop,cam:ngam(-.2,1.22,-2.2,1.3,{az:6,el:3,f:52,cao:.4}),cam2:ngam(-.2,1.22,-2.2,1.0,{az:6,el:3,f:52,cao:.4}),move:.3,blur:4,ents:[C('co',-.2,-2.2,{mood:'shock'})],fx:[doc(rays('rgba(227,52,43,.45)',30,330),760)],sfx:[['scratch',0,1]]}],
['T5',0,{set:'hall',cam:ngam(-.1,.18,-.5,.85,{az:10,el:9,f:46,cao:.4}),blur:4,fg:false,ents:[X('feet',-.1,0,-.5,1,{y:0,dai:300})],sfx:[['thud',.05,.6]]}],
['T5',8,{set:'hall',cam:ngam(-.55,1.15,-.7,2.1,{az:8,el:4,f:50,cao:.4}),ents:[C('you',-.2,-.6,{mood:'deadpan',look:[-.4,0]})],sfx:[['silence',0,1]]}],
['T6',0,{...bong,cam:ngam(-1.05,1.0,.6,1.9,{az:0,el:4,cao:.4}),ents:[C('bao',-1.52,.6,{mood:'grin',turn:.35,look:[.8,0],handR:[8,-16],frontR:1,holdR:h('mic')}),C('you',-.6,.6,{mood:'deadpan',turn:-.25,look:[-.6,0]})]}],
['T7',0,{...bong,cam:ngam(-.6,.98,.6,1.05,{az:-4,el:3,cao:.4}),blur:4,ents:[C('you',-.6,.6,{mood:'deadpan',turn:-.2,look:[-.5,0]})]}],
['T8',0,{...bong,cam:ngam(-1.6,1.0,.6,1.45,{az:8,el:-6,cao:.42}),blur:3,shake:.03,shakeDecay:0,ents:[C('bao',-1.6,.6,{mood:'yell',brow:[-9,-.3],handR:[8,-16],frontR:1,holdR:h('mic')},{a:t=>({p:{tilt:Math.sin(t*9)*.16,handL:[-60,-60+Math.sin(t*9)*18],modeL:'open',talk:.6+.4*Math.sin(t*13)}})})],fx:[doc(rays('rgba(255,140,200,.5)',28,330),780),notes(540,520)],sfx:[['badsing',0,.9]]}],
['T8',7,{...bong,cam:ngam(-.85,1.0,.7,1.75,{az:-6,el:4,cao:.4}),blur:2,ents:[C('bao',-1.4,.45,{mood:'yell',turn:.4,handR:[8,-16],frontR:1,holdR:h('mic'),talk:.7},{a:t=>({p:{tilt:Math.sin(t*9)*.16}})}),C('you',-.55,.8,{mood:'sad',eye:'closed',mouth:'teeth',handL:[-46,-50],handR:[46,-50],frontL:1,frontR:1,bendL:1.4,bendR:-1.4},{a:t=>({x:-.55+Math.sin(t*50)*.008})})],fx:[notes(300,430)],sfx:[['badsing',0,.8]]}],
['T9',0,{...nha,cam:ngam(.35,.68,.95,1.25,{az:4,el:5,cao:.3}),blur:3,fg:false,ents:[C('na',.3,.95,{mood:'grin',look:[.2,-.6],...hold2('potato',{},2,42,22,.74)},{a:t=>({y:Math.abs(Math.sin(t*6))*.04})})],sfx:[['shine',.1,.5]]}],
['T10',0,{...nha,cam:ngam(1.0,.98,1.0,1.15,{az:-6,el:3,cao:.4}),blur:4,ents:[C('you',1.0,1.0,{mood:'deadpan',turn:-.3,look:[-.6,.6]})]}],
['T10','+-0.05',{...nha,cam:ngam(.3,.68,.95,1.15,{az:5,el:4,cao:.39}),cam2:ngam(.3,.68,.95,.95,{az:4,el:3,cao:.39}),ease:'lin',blur:4,fg:false,ents:[C('na',.3,.95,{look:[.2,-.5]},{a:t=>({p:{mood:t>.2?'sad':'open',mouth:t>.2?'wobble':'flat',look:[.2,lerp(-.5,.8,io((t-.15)/.3))]}})})],sfx:[['note',.1,.6]]}],
['T11',0,{...nha,cam:ngam(.35,.66,.95,1.25,{az:7,el:6,cao:.3}),blur:3,fg:false,ents:[C('na',.3,.95,{mood:'sad',mouth:'flat',look:[0,.9]},{a:t=>({p:hold2('potato',{fold:cl((t-.7)/.8)},2,42-20*cl((t-.7)/.8),22,.74)})})],sfx:[['paper',.8,.9]]}],
['T11',9,{set:'bedroom',cam:ngam(2.15,.78,-1.35,1.0,{az:-20,el:20,cao:.4}),on:(u,t)=>{u.drawer.position.z=-1.56+.34*(1-io((t-.5)/.5));},blur:3,ents:[X('potato',2.25,.76,-1.2,.62,{fold:1},{a:t=>({y:.82-eo(t/.45)*.12,z:-1.2-.3*io((t-.5)/.5),alpha:t<.85?1:0})})],sfx:[['drawer',.5,1]]}],
['T12',0,{...bong,cam:ngam(0,.18,.6,.85,{az:-6,el:9,f:46,cao:.4}),blur:3,fg:false,ents:[X('feet',0,0,.6,1,{y:0,dai:300})]}],
['T12',5,{...bong,cam:ngam(0,.9,.6,1.7,{az:4,el:6,cao:.42}),cam2:ngam(0,.7,.6,4.3,{az:8,el:22,cao:.42}),ease:'lin',ents:[C('you',0,.6,{mood:'sad',mouth:'flat',look:[0,.6]})],fx:[doc(dark(.3),760)],sfx:[['windlow',0,.7]]}],
['T12','+0.5',{...nha,cam:ngam(0,.9,1.2,2.3,{az:0,el:4,f:52,cao:.44}),blur:4,ents:[C('you',-.4,1.2,{mood:'tender',turn:.2,look:[.4,.2]}),C('na',.42,1.2,{mood:'suspicious',turn:-.2,look:[-.4,-.4],...cross})],fx:theKet(),sfx:[['shine',.05,.8],['pop',.35,.6]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
