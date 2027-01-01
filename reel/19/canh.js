// Reel 19: Bảo quát thử một câu, Tuấn bé bằng con kiến và phải trốn con mèo. Lấy lời tập 4, quay lại cho khung dọc.
import {P} from '/props.js';
import {cl,lerp,eo,C,X,boom,cross,hips,armsUp,walk,step} from '/dung-canh.js';
import {SIZE,theKet,phuDe} from '/khung-doc.js';
import {fishy} from '/tap-2/do-dung.js';
import {q,co} from '/tap-4/do-dung.js';
import {ca,be,nhan,nhoD,K,gian,truoc,quat,toi,phutD,ngam} from '/tap-4/do-dung-doc.js';
export {SIZE};export const before=truoc;
const NGAT={MO:'Thằng bạn thân|quát bạn|đúng một câu.|Thế là,|bạn phải|chạy trốn|một con mèo.',C1:'Ối giời ơi!|Tuấn!|Mày bị|giặt nhầm|nước nóng à?',C2:'Tao bị quát.|Mỗi câu quát,|là bé đi|một nấc.',C3:'Điêu!|Quát mà|bé được,|thì tao thành|con kiến|lâu rồi!',C4:'Nó không tin.|Nên nó thử.',C5:'Tuấn!',C6:'Bạn giật|bắn mình.|Phụt|một cái.|Bạn đứng|lọt thỏm|trong cái|hộp bút|của nó.',C7:'Thôi chết!|Tao thử tí|thôi mà!|Mày còn đủ|chân tay|không?',C8:'Bạn định giận.|Rồi bạn thấy|cây kẹo mút,|to bằng|cái ô.|Liếm mãi,|mà chưa mòn|đi tí nào.',C9:'Con mèo Mướp|đi ngang|qua cửa.|Hôm qua,|nó là|con mèo.|Hôm nay,|nó là|con hổ.',C10:'Bạn chạy|bán sống|bán chết.|Bạn nấp|sau bể cá.',C11:'Con Mướp|nhìn bạn,|liếm mép.|Rồi nó nhìn|tấm biển|trên bể.|Trên đấy ghi:|Chó.',C12:'Con Mướp|bỏ chạy mất.'};
const D={x:.3,z:.42,y:.42},ghe=X('ghedau',D.x,0,D.z,.98);
const yD=(k,p={},o={})=>q('you',D.x,D.z+.02,k,p,{y:D.y+.02,...o}),bao=(p={},o={})=>C('bao',-.42,.3,{turn:.35,look:[.8,.5],...p},o);
const hopS=X('hopsau',D.x+.02,D.y+.02,D.z-.03,.17,{nap:1}),hopT=X('hoptruoc',D.x+.02,D.y+.02,D.z+.06,.17);
const hai=(ents,o={})=>ca(-.08,.8,.35,1.45,[ghe,...ents],{s:K,...o}),baoG=(p,o={})=>be(K,'bao',-.42,.3,1,p,{r:1.1,...o});
const tuanG=(p,o={})=>be(K,'you',D.x,D.z+.02,.25,p,{y:D.y+.02,sau:[ghe],...o});
const trong=(p,o={},e={})=>ca(D.x,D.y+.115,D.z,.33,[ghe,hopS,yD(.125,p,{y:D.y+.04,...e}),hopT],{s:K,...o});
const duoi=(x0,o={})=>ca(.05,.2,.35,.95,[X('cat',.42,0,.15,1.7,{lx:-1,ly:.7},{a:t=>({x:.42+Math.sin(t*8)*.04,y:Math.abs(Math.sin(t*8))*.06})}),q('you',x0,.5,.16,{mood:'shock',turn:-.4,look:[-.6,0],...armsUp},{a:t=>({x:x0+Math.sin(t*3)*.03,y:step(t,16)*.35,p:walk(t,16)})})],{s:K,shake:.02,shakeDecay:.3,...o});
const beCa=(p,o={},a)=>q('you',-1.36,-2.0,.16,{mood:'worry',turn:.5,look:[.8,.2],...p},{y:.555,...(a?{a}:{}),...o}),ca1={...fishy,x:-.86};
const chay5=[.05,.25,.45,.65,.85].map(a=>['step',a,.5]);
export const SHOTS=[
['MO',0,hai([hopS,yD(.125,{mood:'shock',look:[-.7,-.7]},{y:D.y+.04}),hopT,bao({...gian,lean:.14,look:[.8,.7]})],{fx:quat(-.3,.95,.35),shake:.05,shakeDecay:1.2,sfx:[['sting',0,.5]]})],
['MO',8,duoi(-.22,{sfx:[['meow',.2,.9],...chay5]})],
['C1',0,hai([yD(.25,{mood:'worry',mouth:'flat',turn:-.3,look:[-.7,-.8]}),C('bao',-.42,.3,{mood:'shock',turn:.35,look:[.8,.7],...armsUp},{a:t=>({x:lerp(-1.5,-.42,eo(t/.6)),y:t<.6?step(t,11):0,p:t<.6?walk(t,11):{}})})],{fx:[nhan('LÚC NÃY')],sfx:[['step',.1,.5],['step',.35,.5],['gasp',.7,.6]]})],
['C1',4,baoG({mood:'shock',eye:'open',lid:0,turn:.3,look:[.7,.8],lean:.1})],
['C2',0,tuanG({mood:'deadpan',mouth:'frown',turn:-.25,look:[-.6,-.7],...cross})],
['C2',3,tuanG({mood:'deadpan',turn:-.25,look:[-.6,-.7],handR:[36,-30],modeR:'point',frontR:1},{r:1.5})],
['C3',0,baoG({mood:'evil',mouth:'smirk',turn:.3,look:[.7,.7],...hips},{r:1.25})],
['C3',5,hai([yD(.25,{mood:'angry',turn:-.3,look:[-.7,-.8]}),bao({mood:'smug',mouth:'smirk',handR:[44,20],modeR:'open',frontR:1})])],
['C4',0,baoG({mood:'suspicious',turn:.3,look:[.7,.8]},{r1:1.0,sfx:[['hmm',.1,.6]]})],
['C4',3,baoG({mood:'evil',turn:.3,look:[.7,.7]},{e:{a:t=>({p:{squash:-.06*cl(t/.6)}})},sfx:[['inhale',.1,.9]]})],
['C5',0,baoG({...gian,lean:.12,look:[.8,.6]},{r:1.0,shake:.07,shakeDecay:1.2,fx:quat(-.38,.85,.35)})],
['C6',0,tuanG({mood:'shock',tuftUp:1,...armsUp},{r:1.4,shake:.03,sfx:[['boing',0,.7]]})],
['C6',4,ca(D.x,D.y+.16,D.z,.58,[ghe,hopS,co('you',D.x,D.z+.02,.25,.125,.12,{mood:'shock',...armsUp},{},{a:t=>({y:D.y+.05+.07*Math.max(0,1-Math.pow(cl(t/.5),2))})}),hopT],{s:K,fx:[phutD(.12)],sfx:[['pop',.12,1],['clonk',.5,.7]]})],
['C6',9,trong({mood:'shock',eye:'open',lid:0,mouth:'flat',look:[0,-.6]},{sfx:[['silence',.9,1]]})],
['C7',0,hai([hopS,yD(.125,{mood:'deadpan',look:[-.7,-.8]},{y:D.y+.04}),hopT,bao({mood:'shock',turn:.3,look:[.8,.9],lean:.14,...armsUp},{a:t=>({p:{tilt:Math.sin(t*14)*.04}})})])],
['C7',7,ca(.02,.68,.35,.9,[ghe,hopS,yD(.125,{mood:'deadpan',look:[-.7,-.6]},{y:D.y+.04}),hopT,C('bao',-.2,.22,{mood:'worry',turn:.3,look:[.7,1],lean:.24})],{s:K})],
['C8',0,trong({mood:'angry',turn:-.2,look:[-.7,-.7]})],
['C8',3,ca(D.x+.02,D.y+.13,D.z,.4,[ghe,yD(.125,{mood:'open',mouth:'o',turn:.35,look:[.8,-.8]},{x:D.x-.09}),X('keomut',D.x+.1,D.y+.03,D.z+.03,.105)],{s:K,sfx:[['shine',.1,1]]})],
['C8',13,ca(D.x+.03,D.y+.14,D.z,.34,[ghe,X('keomut',D.x+.09,D.y+.03,D.z,.105),q('you',D.x-.0,D.z+.04,.125,{mood:'happy',eye:'happy',mouth:'grin',turn:.4,handL:[52,2],handR:[46,-22],frontL:1,frontR:1},{y:D.y+.05,a:t=>({y:D.y+.05+Math.sin(t*6)*.01,p:{tilt:Math.sin(t*6)*.12}})})],{s:K,sfx:[['munch',.1,.5],['munch',1,.5]]})],
['C9',0,ca(-.05,.32,-.4,1.35,[X('cat',0,0,-.5,1.35,{},{a:t=>({x:.62-t*.45,y:step(t,6)*.6})})],{s:K,sfx:[['meow',.5,.7],['tiptoe',.1,.5]]})],
['C9',7,ca(-.05,.27,.2,.95,[X('cat',-.05,0,.2,1.1)],{s:K,fx:[nhoD],sfx:[['tick',0,.4]]})],
['C9',13,ca(.05,.17,.2,.95,[X('cat',-.05,0,-.1,2.3,{lx:.8,ly:.8}),q('you',.24,.5,.125,{mood:'shock',turn:-.4,look:[-.8,-.9],...armsUp})],{s:K,el:7,shake:.03,shakeDecay:.7,fx:[toi(.5)],sfx:[['evil',0,.9],['rumble',.3,.5]]})],
['C10',0,duoi(-.2,{sfx:chay5})],
['C10',6,ca(-1.36,.69,-2.02,.6,[beCa({handR:[30,-10],frontR:1,modeR:'open'},{},t=>({p:{tilt:Math.sin(t*20)*.03}})),ca1],{s:K,sfx:[['bubble',.4,.8]]})],
['C11',0,ca(-.86,.56,-1.9,1.25,[ca1,beCa({}),X('cat',-.55,.02,-1.5,1.15,{lx:-1,ly:-.4})],{s:K,sfx:[['munch',.8,.4]]})],
['C11',6,{...ca(-.86,.86,-2.05,.42,[ca1],{s:K,blur:4,sfx:[['hmm',.3,.6],['silence',1.8,1]]}),cam2:ngam(-.86,.45,-2.05,.42,{el:3,f:45}),ease:'lin'}],
['C11',16,ca(-.5,.36,-1.5,.6,[X('cat',-.5,.02,-1.5,1.15,{lx:-1,ly:-.6})],{s:K,sfx:[['silence',0,1]]})],
['C12',0,ca(-.1,.4,-1.3,1.5,[ca1,X('cat',0,0,-1.3,1.25,{lx:1},{flip:1,a:t=>({x:-.4+t*1.1,y:Math.abs(Math.sin(t*14))*.14})})],{s:K,sfx:[['meow',0,1],['brush',.2,.6],['brush',.5,.6]]})],
['C12','+0.0',ca(-1.36,.69,-2.02,.6,[beCa({mood:'smug',mouth:'smirk',look:[.2,0],turn:.2}),ca1],{s:K,fx:theKet('Lớn lại kiểu gì?','Xem trọn tập 4 nhé!'),sfx:[['shine',.05,.5],['bubble',.8,.7]]})],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
