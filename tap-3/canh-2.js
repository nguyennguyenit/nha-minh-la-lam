// Grandparents, the phone call, the first night, first grade again.
import {P} from '/props.js';
import {SPEC} from '/characters.js';
import {cl,lerp,eo,C,X,rays,cross,hips,walk,step,hold2,notes} from '/dung-canh.js';
import {K,KN,tien,tay,doi,dinh,cach,lung,cYn,cNy,LH,yS,nB,yB,nR,cM,mayDinh,nghe,dorm,nho,bang,quatMuoi,banDo,haiNoi,mam,MAM,demTrung,lich,chu,WC,cuaWC} from '/tap/do-dung.js';
const bao=(o={})=>hold2('paper',o,10,30,20,.8);
const ongG=(p={},o={})=>C('ong',-2.6,-1.45,{noLegs:1,mood:'deadpan',turn:.4,look:[.8,0],...bao(),...p},{y:.02,...o});
const baG=(p={},o={})=>C('ba',-3.2,-1.42,{noLegs:1,mood:'suspicious',mouth:'frown',look:[-.6,0],...cross,...p},{y:.02,...o});
const haiDua=(a={},b={},o={})=>dinh(3,o.x??-1.05,o.z??-.5,{mood:'neutral',mouth:'flat',look:[-.8,.1],turn:-.2,...a},{mood:'neutral',look:[-.9,.1],turn:-.25,...b},o);
const ngoi=(o={})=>({...KN,cam:[-.9,1.05,2.6,-1.75,.88,-.7,46],ents:[baG(),ongG(),...haiDua()],...o});
const ongCu=(p,o={})=>({...KN,cam:[-2.2,1.32,.35,-2.6,1.2,-1.45,31],blur:4,ents:[baG(),ongG(p)],...o});
const quay=(a={},b={})=>[C('ba',-.5,.1,{mood:'suspicious',mouth:'frown',turn:-.3,look:[-.8,0],...a}),C('ong',.12,.08,{mood:'deadpan',look:[0,.9],...bao(),...b})];
const cua2=(x0,x1,d,a={},b={})=>[C('ba',0,-.3,{mood:'suspicious',mouth:'frown',look:[-.7,0],...cross,...a},{a:(t,T)=>({x:lerp(x0,x1,cl(t/d))-.3,y:step(t,8),p:t<d?walk(t,8):{}})}),C('ong',0,-.32,{mood:'deadpan',look:[0,.9],...bao(),...b},{a:(t,T)=>({x:lerp(x0,x1,cl(t/d))+.32,y:step(t+.2,8),p:t<d?walk(t+.2,8):{}})})];
// kẹt ngang khung cửa
const ket=(a={},b={})=>[C('ba',.09,-.98,{mood:'worry',mouth:'teeth',look:[.3,0],...cross,...a},{a:t=>({p:{squash:.03+.025*Math.sin(t*9)}})}),C('ong',.71,-1.0,{mood:'deadpan',look:[0,.9],...bao(),...b},{a:t=>({p:{squash:.03+.025*Math.sin(t*9+2)}})})];
// bữa cơm: mẹ và bà vẫn lo hai đứa
const LO={me:{mood:'worry',mouth:'flat',look:[-.8,.2]},ba:{mood:'suspicious',mouth:'flat',look:[.7,.2]}};
// cùng một chỗ dính, đứa nào cũng đẩy về phía đứa kia
const ngonTro=s=>c=>{c.lineCap='round';for(const[w,k]of[[20,'#2b1740'],[10,s>0?'#fff6e6':'#fff1e3']]){c.beginPath();c.moveTo(s*8,-3);c.lineTo(s*36,-6);c.lineWidth=w;c.strokeStyle=k;c.stroke();}};
const chiNhau=[0,1].map(i=>{const x=-.45,q=t=>{const u=Math.sin(t*5.2);return doi(x,.3,.92,.47,{mood:'angry',look:[.8,.1],turn:.2,holdR:ngonTro(1),lean:.05*u},{mood:'angry',look:[-.8,-.1],turn:-.2,holdL:ngonTro(-1),lean:.05*u},{mx:.1*u,bend:-.4})[i];};return{...q(0),a:t=>({p:q(t).p})};});
export const Q=[
// mẹ thấy hai đứa dính nhau
['Q40',0,{...K,cam:[.45,1.15,3.7,.25,.92,.2,43],ents:[...dinh(3,-.55,.3,{mood:'deadpan',look:[-.5,.2]},{mood:'deadpan',look:[.5,.2]}),C('me',1.2,.15,{mood:'happy',mouth:'smile',turn:-.35,look:[-.5,.2]},{a:t=>({x:lerp(2.7,1.2,cl(t/1.5)),y:t<1.5?step(t,8):0,p:t<1.5?walk(t,8):{}})})],sfx:[['step',.2,.4],['step',.6,.4],['step',1.0,.4],['step',1.4,.4]]}],
['Q40',6,{...cM({mood:'shock',look:[-.7,.6],turn:-.25},{night:0,x:1.2,z:.15,d:1.6}),shake:.03,sfx:[['sting',0,.4],['silence',.3,1]]}],
['Q41',0,{...K,cam:[.3,1.12,2.9,.15,.92,.2,41],ents:[...dinh(3,-.45,.3,{mood:'worry',mouth:'flat',look:[.8,-.4],turn:.2},{mood:'worry',mouth:'flat',look:[.8,-.5],turn:.25}),C('me',.85,.15,{mood:'shock',turn:-.35,look:[-.7,.5],handL:[-50,-14],handR:[50,-14],modeL:'open',modeR:'open'})]}],
['Q41',7,cM({mood:'worry',mouth:'flat',look:[-.7,.7],turn:-.3,tilt:-.08},{night:0,x:.85,z:.15,d:1.5,push:.15})],
['Q42',0,{...K,cam:[.3,1.05,2.8,.1,.85,.2,41],shake:.03,shakeDecay:.5,ents:[...dinh(3,-.45,.3,{mood:'worry',look:[.6,.3]},{mood:'worry',look:[.6,-.3],handR:tay('na',-.14,0,'R',.36,.62),frontR:1},{a:{a:t=>({p:{lean:.03+.05*Math.sin(t*9)}})},b:{a:t=>({p:{lean:.05+.07*Math.sin(t*9)}})}}),C('me',.95,.15,{mood:'angry',brow:[2,.2],mouth:'teeth',turn:-.35,look:[-.7,.7],handL:tay('me',.95,0,'L',.36,.62),frontL:1},{a:t=>({p:{lean:.1+.06*Math.sin(t*9)}})})],sfx:[['creak',.1,.9],['creak',.8,.8]]}],
['Q42',7,{...cM({mood:'worry',mouth:'flat',eye:'open',look:[-.6,.8],turn:-.25},{night:0,x:.85,z:.15,d:1.55,push:.3}),sfx:[['silence',0,1]]}],
['Q42','0.86',{...cNy({mood:'open',mouth:'flat',look:[.7,-.7],turn:.25},{x:-.14,d:1.45},{mood:'worry',mouth:'flat',look:[.7,-.5]}),sfx:[['heart',.1,.5]]}],
['Q43',0,{...K,cam:[.3,1.12,2.9,.15,.92,.2,41],ents:[...dinh(3,-.45,.3,{mood:'worry',mouth:'flat',look:[.8,-.4],turn:.2},{mood:'worry',mouth:'flat',look:[.8,-.5],turn:.25}),C('me',.85,.15,{mood:'suspicious',turn:-.35,look:[-.7,.5],...hips})]}],
['Q44',0,{...K,cam:[-.1,.98,2.4,-.45,.78,.3,40],ents:chiNhau,sfx:[['creak',.15,.7],['creak',.75,.7],['creak',1.35,.7]]}],
['Q44',6,{...K,cam:[-.25,.8,1.5,-.45,.66,.3,36],ents:chiNhau,sfx:[['creak',.2,.7],['creak',.9,.7]]}],
['Q23',0,{...KN,cam:[.3,1.2,4.4,.4,1.0,-.2,44],ents:cua2(3.0,1.4,1.8),sfx:[['door',0,.5],['step',.5,.4],['step',.9,.4]]}],
['Q23',8,{...KN,cam:[.3,.75,3.4,.3,.85,-.3,46],ents:cua2(1.7,-.3,2.6),sfx:[['tiptoe',.1,.9]]}],
['Q23',16,{...KN,khung:1,cam:[.4,1.15,1.9,.4,1.0,-.95,40],shake:.05,shakeDecay:.8,ents:ket()}],
['Q2',0,{...KN,cam:[-1.0,1.05,2.0,-1.05,.85,-.2,38],blur:3,ents:haiDua({mood:'open',mouth:'o',look:[.8,-.4],turn:.3},{mood:'neutral',look:[.8,-.4],turn:.3},{z:-.2})}],
['Q24',0,{...KN,khung:1,cam:[.25,1.25,1.2,.2,1.13,-.95,38],blur:3,ents:ket({mood:'suspicious',turn:.2,look:[.7,.4]}).map((e,i)=>i?e:{...e,a:t=>({p:{...e.a(t).p,...(t>.5?{mood:'shock',turn:-.3,look:[-.8,.6]}:{})}})})}],
['Q24',7,{...KN,cam:[-.75,1.0,1.7,-1.05,.8,-.2,38],blur:3,ents:haiDua({mood:'sweat',look:[.7,-.4],turn:.25},{mood:'neutral',look:[.8,-.4],turn:.3},{z:-.2})}],
['Q25',0,{...K,cam:[.2,1.1,3.0,0,.95,.1,42],ents:[C('ba',-.6,.1,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0],...hold2('bowl',{},8,26,18,.7)}),C('ong',.55,.1,{mood:'neutral',turn:-.2,look:[-.4,.6]})],fx:[nho],sfx:[['note',0,.5]]}],
['Q25',8,{...K,cam:[.35,1.2,2.0,.45,1.12,.1,38],ents:[C('ba',-.45,.1,{mood:'happy',mouth:'smile',turn:.35,look:[.8,0]},{a:t=>({p:t>1.9?{mood:'suspicious',mouth:'frown'}:{}})}),C('ong',.55,.1,{mood:'deadpan',look:[0,0]},{a:(t,T)=>({p:hold2('paper',{},lerp(20,-116,eo((t-T*.42)/.4)),30,20,1.15)})})],fx:[nho],sfx:[['page',1.0,1]]}],
['Q26',0,{...KN,cam:[.4,1.12,2.3,.0,1.05,.08,34],blur:3,ents:quay(),sfx:[['page',.5,.8]]}],
['Q26',5,{...KN,cam:[.1,1.1,2.6,-.1,.92,.08,40],shake:.05,ents:quay({mood:'shock',look:[.6,.4]},{look:[-.5,.2]}),fx:[cach(1480,260,.35)],sfx:[['clonk',.35,1],['pop',.38,.5]]}],
['Q26',8,{...KN,cam:[.1,1.15,3.7,-.05,.92,.1,46],ents:[C('ba',.1,.1,{mood:'suspicious',mouth:'frown',turn:-.4,look:[-.8,0],...cross},{a:t=>({x:lerp(-.05,-1.25,cl((t-.1)/1.2)),y:t>.1&&t<1.3?step(t,9):0,p:t>.1&&t<1.3?walk(t,9):{}})}),C('ong',.72,.08,{mood:'deadpan',look:[0,.9],...bao()},{a:t=>({x:lerp(.57,-.63,cl((t-.1)/1.2)),p:{lean:t>.1&&t<1.3?.2:.2*Math.exp(-(t-1.3)*8)*(t>1)}})}),...dinh(3,1.6,.4,{mood:'open',mouth:'o',look:[-.8,-.1]},{mood:'neutral',look:[-.8,-.1]})],sfx:[['step',.2,.5],['step',.6,.5],['step',1.0,.5],['slide',.3,.8],['slide',.9,.8]]}],
['Q7',0,ongCu({mood:'neutral',look:[.7,.1]})],
['Q8',0,{...KN,cam:[-.75,1.0,1.5,-1.0,.82,-.5,36],blur:3,ents:haiDua({mood:'neutral'},{mood:'neutral',mouth:'smallsmile'})}],
['Q27',0,ongCu({mood:'neutral'},{ents:[baG(),ongG({look:[.6,.2]},{a:t=>({p:{tilt:.09*Math.sin(cl(t/.9)*6.28)}})})]})],
['Q27',3,ngoi({cam:[-.7,1.1,2.4,-1.75,.9,-.7,46],ents:[baG({mood:'suspicious',look:[.7,0]}),ongG({look:[0,.9]},{a:t=>({p:hold2('paper',{},lerp(10,-60,eo((t-.2)/.3))+lerp(0,60,eo((t-1.1)/.4)),30,20,.95)})}),...haiDua()],sfx:[['page',.2,1],['crickets',.7,.6]]})],
['Q27',7,ongCu({mood:'neutral',look:[.7,.1]})],
['Q10',0,ongCu({mood:'neutral',look:[.7,.1]})],
['Q11',0,{...KN,cam:[-.75,.92,1.0,-.85,.76,-.48,32],blur:3,ents:haiDua({mood:'neutral',look:[.5,.4]},{mood:'tender',mouth:'smallsmile'})}],
['Q28',0,{...KN,cam:[-2.4,1.35,.8,-2.9,1.15,-1.45,38],blur:3,ents:[baG({mood:'neutral',mouth:'flat',look:[.7,-1.0]}),ongG({look:[0,.9]})],sfx:[['tick',.1,.7],['tick',.6,.7],['tick',1.1,.7]]}],
['Q28',8,{...KN,cam:[-2.7,1.3,.5,-3.1,1.14,-1.42,33],blur:3,ents:[baG({mood:'neutral',mouth:'flat',look:[-.7,-.2]}),ongG({look:[0,.9]})]}],
['Q13',0,{...KN,cam:[-2.75,1.28,.1,-3.18,1.14,-1.42,30],blur:4,ents:[baG({mood:'neutral',brow:[-3,0],look:[-.6,-.1],turn:-.2}),ongG({look:[0,.9]})]}],
['Q14',0,ongCu({mood:'tender',mouth:'smallsmile',look:[-.7,0],turn:-.2},{sfx:[['heart',.05,.6]]})],
['Q29',0,{...KN,cam:[-1.2,1.2,3.0,-1.9,.95,-.8,46],ents:[C('ba',-2.4,-.7,{mood:'neutral',mouth:'smallsmile',turn:.4,look:[.7,0]},{a:t=>({x:-2.4+Math.max(0,t-.4)*.75,y:t>.4?step(t,8):0,p:t>.4?walk(t,8):{}})}),C('ong',-2.95,-.75,{mood:'tender',mouth:'smallsmile',turn:.4,look:[.7,0],handL:[-14,40],holdL:c=>{c.scale(.55,.55);P.paper(c,{});}},{a:t=>({x:-2.95+Math.max(0,t-.75)*.6,y:t>.75?step(t,7):0,p:t>.75?walk(t,7):{}})})],sfx:[['softrise',0,.4],['step',.7,.4],['step',1.2,.4],['step',1.7,.4]]}],
['Q16',0,cYn({mood:'open',mouth:'o',brow:[-5,.2],look:[.8,-.4],turn:.3},{night:1,x:-1.3,z:-.4,d:1.7},{mood:'neutral',look:[.8,-.3]},.56)],
['Q17',0,cM({mood:'tender',mouth:'smile',look:[-.7,.5],turn:-.25})],
['Q30',0,cYn({mood:'open',mouth:'smirk',look:[.4,-.6],turn:.1},{night:1,x:-1.3,z:-.4,d:1.7},{mood:'neutral',look:[-.7,-.2]},.6)],
['Q30',4,{...MAM,ents:mam([.14,.92],{mood:'smug',mouth:'smirk',look:[.7,.1]},{mood:'neutral',mouth:'flat',look:[0,.5]},LO),sfx:[['clink',.3,.4]]}],
['Q20',0,{...MAM,cam:[.1,1.4,1.9,.1,1.15,-.5,40],ents:mam([.14,.92],{mood:'happy',mouth:'grin',look:[.8,-.1],turn:.3},{mood:'open',mouth:'flat',look:[-.8,-.1]},LO)}],
['Q31',0,{...MAM,cam:[.55,1.36,1.2,.46,1.22,-.55,34],ents:mam([.14,.92],{mood:'grin',look:[.8,0],turn:.3},{mood:'deadpan',look:[-.7,0],turn:-.2})}],
['Q21',0,{...MAM,cam:[.1,1.4,1.7,.12,1.08,-.5,38],shake:.03,ents:mam(t=>[.14+Math.sin(t*22)*.02*(t<.7),.92],{mood:'worry',look:[.6,.7]},{mood:'deadpan',look:[-.6,.6]},LO),sfx:[['creak',.05,.8]]}],
['Q21',8,{...MAM,cam:[-.05,1.4,1.0,-.18,1.26,-.6,33],ents:mam([.14,.92],{mood:'suspicious',mouth:'flat',look:[.8,.2]},{mood:'neutral'})}],
['Q32',0,{...MAM,cam:[.12,1.35,1.6,.12,1.05,-.4,38],ents:mam([.14,.92],{mood:'neutral',look:[.5,.8]},{mood:'neutral',look:[-.5,.8]},{d:1})}],
['Q32',10,{...MAM,cam:[.1,1.4,1.75,.1,1.1,-.45,38],ents:mam(t=>{const u=eo((t-.35)/1.1);return[lerp(.24,.0,u),lerp(.8,.9,u)];},{mood:'open',mouth:'o',look:[.7,.4],turn:.15},{mood:'neutral',look:[-.7,.1],turn:-.1},{d:1,tr:t=>t>.3}),sfx:[['clink',.25,.5]]}],
['Q32',20,{...MAM,cam:[.2,1.4,1.75,.16,1.12,-.45,38],shake:.03,ents:mam(t=>{const u=eo((t-.15)/.22);return[lerp(.0,.25,u),.9+.07*Math.sin(u*3.14)];},t=>({mood:t<.2?'open':'shock',mouth:'o',look:[.8,.1],turn:lerp(.1,.35,cl(t/.4))}),{mood:'smug',mouth:'smirk',look:[-.8,0],turn:-.2},{d:t=>t<.22?1:-1,tr:1}),sfx:[['whoosh',.1,.8]]}],
['Q32',25,{...MAM,cam:[.5,1.36,1.25,.36,1.18,-.5,36],ents:mam([.25,.9],{mood:'deadpan',mouth:'o',look:[.9,0],turn:.35},t=>({mood:'happy',mouth:t<.5?'o':'smile',look:[-.5,.2],turn:-.25,talk:t>.55?.2+.2*Math.sin(t*16):0}),{d:-1,tr:t=>t<.5}),sfx:[['munch',.5,.9]]}],
['Q33',0,{...MAM,cam:[.55,1.34,1.1,.46,1.2,-.55,33],ents:mam([.14,.92],{mood:'deadpan',look:[.8,.1],turn:.3},{mood:'happy',mouth:'smile',look:[-.6,-.1],turn:-.15})}],
['Q34',0,{flat:tien(demTrung,.04),sfx:[['tap',.25,.5],['tap',.65,.5],['tap',1.05,.5],['tap',1.45,.5]]}],
];
const meG=(p,o={})=>C('me',.1,.1,{mood:'neutral',...p},o);
const boD=(p,o={})=>dorm({mood:'tired',look:[-.5,.2],...nghe('bo',1),...p},o);
export const DD=[
['D9',0,{flat:tien(lich(),.05),sfx:[['page',.05,.5],['scribble',.75,.7]]}],
['D9',12,{set:'home',night:1,cam:[.2,1.15,3.5,.0,.95,1.35,38],ents:dinh(3,0,1.35,{mood:'open',mouth:'flat',look:[-.3,-.9],tilt:-.05},{mood:'neutral',look:[-.3,-.9]})}],
['D1',0,{...KN,cam:[.6,1.25,2.9,.1,1.05,.1,40],ents:[meG({mood:'happy',mouth:'smile',look:[.5,.1],...nghe('me',-1)}),...dinh(3,-1.15,-.1,{mood:'neutral',look:[.7,-.4]},{mood:'happy',look:[.8,-.4]})],sfx:[['ring',0,.8]]}],
['D1',7,dorm({mood:'tired',mouth:'smallsmile',look:[-.5,.3],...nghe('bo',1)},{cam:[1.0,1.45,2.5,.15,1.05,-.6,42],cam2:[.95,1.42,2.1,.15,1.05,-.6,42],ease:'lin',blur:0,sfx:[['windlow',0,.6]]})],
['D2',0,boD({mood:'worry'})],
['D2',9,boD({mood:'worry',look:[0,.9]})],
['D3',0,boD({mood:'worry',mouth:'flat',look:[-.6,-.1]},{cam:[.6,1.36,1.35,.16,1.18,-.5,33]})],
['D10',0,{...cM({mood:'sad',mouth:'flat',look:[-.8,-.5],turn:-.3,...nghe('me',-1)},{d:1.7}),sfx:[['silence',0,1]]}],
['D4',0,cM({mood:'neutral',mouth:'smile',brow:[-3,-.2],look:[.6,.1],...nghe('me',-1)},{d:1.7})],
['D11',0,{...KN,cam:[.3,1.15,3.2,-.35,.95,.1,44],ents:[C('me',.1,.1,{mood:'sad',mouth:'flat',turn:.35,look:[.8,.5],...nghe('me',-1)}),...dinh(3,-1.3,.2,{mood:'worry',mouth:'flat',look:[.8,-.3]},{mood:'worry',mouth:'flat',look:[.8,-.4]})],sfx:[['silence',0,1]]}],
['D11',5,cM({mood:'sad',mouth:'flat',look:[.2,.7],...nghe('me',-1)},{d:1.4,push:.15})],
['D11',10,{...KN,cam:[.3,1.25,2.2,.1,1.12,.1,38],shake:.04,ents:[C('me',.1,.1,{mood:'shock',look:[.7,.1],handL:[-46,10],modeL:'open',handR:[36,-20],modeR:'open',...mayDinh(-1)})],fx:[cach(1450,300,.05)],sfx:[['clonk',.05,1],['pop',.08,.5]]}],
['D15',0,{...cM({mood:'shock',brow:[-10,-.3],look:[-.8,.1],...nghe('me',-1)},{d:1.5,a:t=>({p:{tilt:-.02+.07*Math.sin(t*12),lean:.03*Math.sin(t*12)}})}),shake:.02,sfx:[['creak',.2,.8],['creak',.9,.8]]}],
['D16',0,{...KN,cam:[-1.0,.98,2.5,-1.3,.8,.2,39],ents:dinh(3,-1.3,.2,{mood:'worry',mouth:'flat',eye:'open'},{mood:'worry',mouth:'flat',eye:'open'},{a:{a:t=>({p:t<.35?{look:[.8,-.3],turn:.2}:{look:[.9,.5],turn:.45}})},b:{a:t=>({p:t<.6?{look:[.8,-.4],turn:.25}:{look:[-.9,-.5],turn:-.45}})}}),sfx:[['silence',0,1]]}],
['D16',5,{...KN,cam:[.35,1.15,3.2,-.4,.95,.1,43],ents:[C('me',.1,.1,{mood:'worry',mouth:'flat',turn:.3,look:[.7,.2],...nghe('me',-1)},{a:t=>({p:{tilt:.06*Math.sin(t*10)}})}),...dinh(3,-1.3,.2,{mood:'worry',mouth:'flat',look:[.8,-.4],turn:.25},{mood:'worry',mouth:'flat',look:[.8,-.5],turn:.25})],sfx:[['creak',.2,.6]]}],
['D16',11,{...KN,cam:[-1.05,.95,1.9,-1.3,.82,.2,38],ents:dinh(3,-1.3,.2,{mood:'sweat',mouth:'flat',look:[-.7,-.8],turn:-.15},{mood:'worry',mouth:'flat',look:[.6,.9],turn:.15}),sfx:[['crickets',.1,.8]]}],
['D6',0,dorm({mood:'shock',look:[.6,.2],...mayDinh(1),handR:[40,-20],modeR:'open'},{shake:.05,fx:[cach(1450,280,.9)],sfx:[['clonk',.9,1]]})],
['D7',0,dorm({mood:'worry',look:[.7,.1],...mayDinh(1),frontR:1,modeR:'open'},{shake:.02,ents:[C('bo',.2,-.5,{mood:'worry',look:[.7,.1],...mayDinh(1),frontR:1,modeR:'open',handR:[34,-34]},{a:t=>({p:{tilt:.07*Math.sin(t*11)}})})],sfx:[['creak',.2,.8]]})],
['D17',0,boD({mood:'worry',look:[-.6,-.1],onHead:mayDinh(1).onHead},{cam:[.6,1.36,1.35,.16,1.18,-.5,33]})],
['D17',4,boD({mood:'suspicious',brow:[-6,.2],look:[.9,.1],tilt:-.06})],
['D12',0,{flat:banDo,sfx:[['creak',.2,.6],['creak',1.4,.6]]}],
['D12',16,{flat:haiNoi({night:1,may:0,me:{mood:'deadpan',look:[.7,.1]},bo:{mood:'sweat',look:[-.7,.1]}}),sfx:[['crickets',.1,.5]]}],
['D13',0,dorm({mood:'sweat',mouth:'wobble',look:[-.6,.1],tilt:.05,...mayDinh(1)},{ents:[C('bo',.2,-.5,{mood:'sweat',look:[-.6,.1],...mayDinh(1)},{a:t=>({y:Math.abs(Math.sin(t*9))*.03,p:{footL:[-6,-4-Math.max(0,Math.sin(t*9))*16],footR:[6,-4-Math.max(0,-Math.sin(t*9))*16]}})})],cam:[.8,1.3,2.5,.2,1.0,-.5,40]})],
['D14',0,cM({mood:'deadpan',mouth:'flat',look:[-.8,.1],turn:-.1,...mayDinh(-1)},{d:1.6})],
['D14',4,{...cM({mood:'suspicious',mouth:'frown',look:[-.9,.1],tilt:.1,...mayDinh(-1)},{d:1.7}),fx:[notes(560,560)],sfx:[['badsing',.05,1.2],['badsing',1.75,1.2]]}],
];
const B={set:'bedroom',night:1};
export const BN=B;
export const nam2=(a={},b={},o={})=>[C('youpj',-1.02,-1.3,{noLegs:1,mood:'open',turn:.5,look:[.9,.2],tilt:.16,...a},{y:.24,...(o.a||{})}),C('na',-1.6,-1.27,{noLegs:1,mood:'open',turn:-.5,look:[-.9,.2],tilt:-.18,...b},{y:.4,...(o.b||{})}),X('blanket',-1.3,.6,-.92,1.2,{},{over:1,...(o.c||{})})];
export const meN=(p={},o={})=>C('me',-.05,-.85,{mood:'tender',turn:-.35,look:[-.8,.4],...mayDinh(-1,{day:1,dai:265}),...p},o);
export const LL=[
['L11',0,{...B,cam:[.4,1.6,2.0,-1.1,.8,-1.1,42],ents:nam2({mood:'angry',mouth:'frown'},{mood:'angry',mouth:'frown'}),sfx:[['crickets',0,.8]]}],
['L11',10,{...B,cam:[-.75,1.3,1.1,-1.25,.86,-1.2,41],shake:.02,ents:nam2({mood:'angry',mouth:'frown'},{mood:'angry',mouth:'frown'},{c:{a:t=>({x:-1.3+.12*eo((t-.1)/.2)-.24*eo((t-.95)/.2)})}}),sfx:[['cloth',.1,1],['cloth',.95,1]]}],
['L12',0,{...B,cam:[.7,1.5,2.0,-.45,1.05,-1.0,42],ents:[...nam2({mood:'neutral',look:[.8,-.5]},{mood:'neutral'}),meN()]}],
['L12',16,{...B,cam:[.25,1.34,.85,-.05,1.18,-.85,33],blur:4,ents:[meN({mood:'tender',mouth:'smile',look:[-.5,-.2]})]}],
['L13',0,{...BN,cam:[-1.95,1.2,.45,-1.6,1.05,-1.27,34],blur:4,ents:[...nam2({mood:'closed'},{mood:'open',mouth:'flat',look:[.8,-.5],turn:.2,tilt:-.05}),meN()]}],
['L14',0,{...BN,cam:[-.02,1.32,.65,-.12,1.17,-.85,33],blur:4,ents:[meN({mood:'deadpan',look:[-.8,.1],turn:0})],fx:[chu(['khò…','khò…','khò…'],560,520,{cach:.75})],sfx:[['ngay',.1,1]]}],
['L15',0,{...B,cam:[.9,1.4,1.7,.3,1.05,-.8,42],ents:[meN({mood:'neutral',mouth:'flat',turn:.35,look:[.8,.2]},{a:t=>({x:-.05+t*.16,y:t<.8?step(t,6):0})})]}],
['L16',0,{...BN,cam:[-.75,1.35,1.25,-1.25,.86,-1.2,42],shake:.02,shakeDecay:.6,ents:nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'flat',look:[.8,.2],turn:.4,tilt:-.05},{a:{a:t=>({p:{tilt:.1+.09*Math.sin(t*11)}})}}),sfx:[['crickets',0,.6],['cloth',.5,.7],['cloth',1.0,.6]]}],
['L17',0,{...BN,cam:[-1.9,1.2,.35,-1.55,1.05,-1.27,34],blur:4,ents:nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'wobble',look:[.8,-.1],turn:.35,tilt:-.03})}],
['L18',0,{...BN,cam:[-1.95,1.2,.25,-1.6,1.05,-1.27,32],blur:4,ents:nam2({mood:'closed',tilt:.1},{mood:'worry',mouth:'flat',eye:'open',look:[.2,-.7],turn:.1,tilt:0}),sfx:[['windlow',0,.6]]}],
['L18',12,{...BN,cam:[-.55,1.32,.5,-1.02,1.14,-1.3,33],blur:4,ents:nam2({mood:'closed',mouth:'smallsmile',turn:.2,look:[-.8,.1]},{mood:'worry',look:[.8,.1],turn:.4},{a:{a:t=>({p:t>.9&&t<1.7?{mood:'suspicious',eye:'open',lid:.55}:{}})}})}],
['L19',0,{...BN,cam:[-.6,1.32,.6,-1.05,1.12,-1.3,36],blur:3,ents:nam2({mood:'worry',mouth:'flat',look:[-.8,.3],turn:-.1,tilt:0},{mood:'suspicious',look:[.8,0],turn:.3})}],
['L19',7,{set:'dem',night:1,cam:[-.9,1.1,2.7,-.75,.85,-.6,42],ents:dinh(3,0,-.6,{mood:'deadpan',mouth:'frown',tilt:-.1},{mood:'worry',mouth:'flat',turn:.35,look:[.8,0]},{c:'youpj',bend:-.3,a:{a:t=>({x:-1.75+t*.55,y:step(t,6),p:{...walk(t,6),lean:-.1}})},b:{a:t=>({x:-1.13+t*.55,y:step(t+.2,8),p:walk(t+.2,8)})}}),sfx:[['tiptoe',.1,.7],['crickets',0,.4]]}],
['L20',0,WC({mood:'deadpan',mouth:'frown',look:[0,.1]},{sfx:[['door',.05,.5]]})],
['L20',6,WC({mood:'deadpan',look:[.8,.5]},{cam:[-.2,1.0,.9,.26,.82,-1.3,40]})],
['L21',0,cuaWC()],
['L22',0,WC({mood:'angry',mouth:'flat',look:[.7,.2],turn:.25},{cam:[-.05,1.1,.45,.02,1.03,-1.29,36],blur:3})],
['L23',0,{...B,cam:[-.75,1.35,1.25,-1.25,.86,-1.2,42],cam2:[-.95,1.3,.85,-1.27,.9,-1.2,42],ease:'lin',ents:nam2(),sfx:[['crickets',0,.7]]}],
['L24',0,{...B,cam:[-.55,1.32,.55,-1.02,1.16,-1.3,33],blur:4,ents:nam2({mood:'worry',mouth:'flat',look:[-.7,.1],turn:.3})}],
['L25',0,{...B,cam:[-.55,1.32,.45,-1.02,1.16,-1.3,31],blur:4,ents:nam2({mood:'suspicious',mouth:'frown',look:[.8,.1]})}],
['L9',0,{set:'bedroom',cam:[-.6,1.3,1.1,-1.2,.92,-1.2,41],ents:nam2({mood:'happy',mouth:'smile',look:[0,-.4],turn:0,tilt:0},{mood:'closed',tilt:-.1}),sfx:[['birds',0,.8]]}],
['L9',8,{set:'bedroom',cam:[-.55,1.3,.6,-1.15,1.1,-1.25,34],cam2:[-.6,1.3,.35,-1.18,1.1,-1.25,34],ease:'lin',ents:nam2({mood:'worry',mouth:'flat',look:[-.7,.4],turn:-.2,tilt:.05},{mood:'open',mouth:'flat',look:[.7,.4],turn:.2,tilt:-.05}),sfx:[['creak',.7,.8]]}],
['L10',0,{set:'bedroom',cam:[.1,1.1,2.2,-.25,.85,-.5,40],shake:.05,ents:lung(-.25,-.5,{mood:'shock'},{mood:'shock'},{c:'youpj'}),fx:[cach(1470,260,.05)],sfx:[['clonk',.05,1],['pop',.08,.5]]}],
];
// ---- first grade
// nhìn từ cuối lớp: thấy mặt Na
const SAU={set:'classroom',cam:[.3,1.05,4.3,-.05,1.06,2.2,34]},SAU2={set:'classroom',blur:3,cam:[.38,1.2,3.5,.08,1.15,2.2,30]};
// bạn cùng lớp
const ban=(p={},o={})=>({...LH,cam:[2.35,1.25,.5,2.55,1.08,2.0,36],blur:3,ents:[C('k2',2.6,2.0,{noLegs:1,...p},{y:.24})],...o});
// bàn tay bé tí giơ lên phía sau vai Tuấn
const gioB=t=>({handL:[-52+Math.sin(t*23)*1.6,-92+Math.sin(t*29)*1.6],modeL:'open',frontL:1});
const lopT=(p={},f)=>[['k1',-2.6,1.1],['k2',-1.7,1.5],['k3',1.75,1.5],['k4',2.6,1.1],['k3',-2.2,3.2],['k2',2.1,3.2]].map(([c,x,z],i)=>C(c,x,z,{mood:'grin',look:[x<0?.6:-.6,0],...p},{k:.76,mute:1,...(f?{a:t=>f(t,i)}:{})}));
const vo=(t,i)=>({p:{handL:[lerp(6,20,.5+.5*Math.sin(t*17+i)),26],handR:[-lerp(6,20,.5+.5*Math.sin(t*17+i)),26],frontL:1,frontR:1,modeL:'open',modeR:'open'}});
const cam1=[-.1,1.25,-1.7,.05,.95,2.6,46],cY1=[-.2,1.3,.2,-.32,1.18,2.0,30],cN1=[.5,1.25,.0,.42,1.12,2.0,31];
const muoi2={handR:[72,-34],frontR:1,modeR:'fist',holdR:c=>{c.translate(14,-20);c.rotate(.12);c.scale(.8,.8);P.diem10(c);}};
const co=(p,o={})=>({set:'classroom',cam:[.3,1.4,.9,-.2,1.12,-2.2,38],ents:[C('co1',-.2,-2.2,p)],...o});
const KM={...K,cam:[.3,1.1,3.1,.1,.92,.2,42]};
const meK=(p={},o={})=>C('me',.95,-.05,{mood:'tired',turn:-.35,look:[-.8,.2],...mayDinh(-1,{day:1,dai:265}),...p},o);
export const KK=[
['K1',0,{...KM,ents:[C('me',-1.0,-.05,{mood:'shock',eye:'open',lid:0,turn:.35,look:[.8,.3],...mayDinh(-1,{day:1,dai:265})}),...dinh(5,.35,.3,{mood:'worry',look:[-.8,-.5]},{mood:'deadpan',look:[.7,.2]})],sfx:[['birds',0,.4]]}],
['K2',0,{...cM({mood:'smug',mouth:'smile',look:[.7,.4],turn:.2,...mayDinh(-1,{day:1,dai:265})},{night:0,d:1.7})}],
['K3',0,{...LH,cam:[.9,1.45,-1.7,.0,.92,2.2,46],ents:[...lopT({mood:'open',mouth:'o'}),yS({mood:'worry',mouth:'flat',look:[.4,-.2]}),nB()],sfx:[['bell',0,.6]]}],
['K3',10,{...LH,cam:[-.5,1.0,.0,-.32,.92,2.0,38],ents:[yS({mood:'sweat',mouth:'teeth',lean:.05,handL:[-24,20],handR:[24,20]},{y:.3}),nB()],sfx:[['creak',.1,.9]]}],
['K20',0,ban({mood:'open',mouth:'smallsmile',look:[.8,-.1],turn:.3})],
['K40',0,co({mood:'closed',mouth:'flat'},{ents:[C('co1',-.2,-2.2,{mood:'closed',mouth:'flat',frontL:1,frontR:1,modeL:'fist',modeR:'fist'},{a:t=>{const S=SPEC.co1,q=S.hw*.36-(S.TH*.36+3),d=Math.sin(t*15)*5;return{p:{handL:[-q+d,-S.hh*.72],handR:[q+d,-S.hh*.72]}};}})],sfx:[['brush',.1,.4]]})],
['K40',4,co({mood:'open',mouth:'flat'},{ents:[C('co1',-.2,-2.2,{mood:'open',mouth:'flat',frontR:1,modeR:'point'},{a:t=>{const n=Math.floor(t/.24);return{p:{handR:[62+(n%4)*8,-8-Math.abs(Math.sin(t*13))*14],look:[-.8+(n%5)*.4,.2],turn:-.25+(n%5)*.12}};}})],sfx:[['tap',.1,.5],['tap',.34,.5],['tap',.58,.5],['tap',.82,.5]]})],
['K40',9,co({mood:'shock',look:[.1,.3]},{cam:[.2,1.4,.2,-.2,1.2,-2.2,32],shake:.03,sfx:[['sting',0,.4]]})],
['K41',0,{...LH,cam:cY1,ents:[yS({mood:'sweat',look:[0,-.4],handL:[-34,-86],frontL:1,modeL:'open'}),nB()]}],
['K21',0,{...LH,cam:[-.05,1.25,-.2,-.05,1.02,2.0,38],shake:.03,shakeDecay:.6,ents:[yS({mood:'angry'},{a:t=>({x:-.22+Math.sin(t*6)*.05,p:{turn:.5*Math.sin(t*3)-.1,look:[.8*Math.sin(t*3),0],tilt:.09*Math.sin(t*6)}})}),nB({},{a:t=>({x:.2+Math.sin(t*6)*.05,p:{tilt:.12*Math.sin(t*6+.4)}})})],sfx:[['creak',.2,.8],['creak',1.2,.8]]}],
['K21',10,{...LH,cam:[-.12,1.28,.05,-.22,1.12,2.0,33],ents:[yS({mood:'smug',mouth:'smirk',look:[0,-.3]}),nB({tilt:-.06})],sfx:[['ding',.5,.4]]}],
['K22',0,{...SAU,ents:[yB(),nR({mood:'deadpan',look:[-.3,-.1]})]}],
['K22','0.5',{...LH,fg:false,cam:[.7,1.2,1.5,.9,1.05,4.6,44],cam2:[.75,1.2,2.0,.9,1.05,4.6,44],ease:'lin',ents:[],sfx:[['crickets',0,.7]]}],
['K4',0,co({mood:'happy',mouth:'smile',handR:[56,-30],modeR:'point'})],
['K4',3,{flat:tien(bang('3 + 5 = ?')),sfx:[['scratch',0,.4]]}],
['K5',0,{...LH,cam:cY1,ents:[yS({mood:'happy',mouth:'grin',look:[0,-.3],handL:[-74,-62],modeL:'open',frontL:1}),nB()],sfx:[['ding',.7,.6]]}],
['K23',0,{...LH,cam:cam1,ents:[...lopT({},vo),yS({mood:'smug',mouth:'grin'}),nB()],sfx:[['applause',0,.9]]}],
['K23',4,{...LH,cam:[-.3,1.28,.0,-.3,1.12,2.0,33],ents:[yS({mood:'open',mouth:'o',look:[.2,.7],...muoi2},{a:t=>({p:t>.8?{mood:'happy',mouth:'smile'}:{}})}),nB()],fx:[rays('rgba(255,225,77,.4)',30,460)],sfx:[['shine',.1,.9]]}],
['K23',6,{...LH,cam:[-.3,1.28,.3,-.3,1.16,2.0,31],ents:[yS({mood:'tender',mouth:'wobble',look:[.2,.7],...muoi2}),nB()],sfx:[['heart',.3,.5]]}],
['K7',0,{...LH,cam:cam1,ents:[...lopT({},vo),yS({mood:'smug',mouth:'smirk',look:[0,-.1],...muoi2}),nB({tilt:-.08})],sfx:[['stamp',.55,.7]]}],
['K7',4,{...SAU,ents:[yB({tilt:.05}),nR({mood:'suspicious',mouth:'frown',look:[-.6,-.1]})],sfx:[['stamp',.45,.7],['applause',.2,.5]]}],
['K7',8,{flat:tien(quatMuoi),sfx:[['page',.05,.7],['page',.35,.7],['page',.65,.7],['stamp',1.15,.9]]}],
['K8',0,{...LH,cam:cY1,ents:[yS({mood:'smug',mouth:'smirk',look:[.5,-.4],handR:[-52,40],frontR:1}),nB()],sfx:[['hmm',.2,.6]]}],
['K24',0,co({mood:'happy',mouth:'smile',handR:[56,-30],modeR:'point'},{bang2:1})],
['K24',5,{flat:bang('7 + 2 = ?'),sfx:[['scratch',0,.4]]}],
['K25',0,co({mood:'tender',mouth:'smile',eye:'happy',turn:.25,look:[.6,.2]},{cam:[.2,1.4,.2,-.2,1.2,-2.2,32],bang2:1,sfx:[['shine',.4,.4]]})],
['K25',8,{...LH,cam:cY1,ents:[yS({mood:'smug',mouth:'smirk',look:[.2,-.4],turn:.05}),nB({},{a:t=>({p:gioB(t)})})]}],
['K13',0,{...LH,cam:[-.25,1.28,.3,-.32,1.18,2.0,31],ents:[yS({mood:'yell',look:[0,-.3],handL:[-74,-66],modeL:'open',frontL:1}),nB({},{a:t=>({p:gioB(t)})})]}],
['K26',0,{...LH,cam:cam1,ents:[...lopT({mood:'neutral',mouth:'flat'}),yS({mood:'grin',look:[.4,0]},{a:(t,T)=>({p:t>T*.55?{mood:'worry',mouth:'flat',look:[-.6,0]}:{}})}),nB({},{a:t=>({p:gioB(t)})})],sfx:[['silence',0,1],['crickets',.4,.9]]}],
['K27',0,ban({mood:'worry',mouth:'flat',look:[.8,-.1],turn:.3})],
['K28',0,{...LH,cam:cY1,ents:[yS({mood:'suspicious',mouth:'flat',look:[-.8,.1],turn:-.25}),nB({},{a:t=>({p:gioB(t)})})]}],
['K29',0,ban({mood:'neutral',mouth:'flat',look:[.8,-.1],turn:.3,handR:[56,-26],modeR:'point',frontR:1})],
['K30',0,co({mood:'tender',mouth:'smile',turn:.25,look:[.6,.2]},{cam:[.2,1.4,.2,-.2,1.2,-2.2,32],bang2:1})],
['K30',6,{...LH,cam:[-.3,1.28,.3,-.28,1.18,2.0,31],cam2:[.5,1.42,.75,.3,1.32,2.2,29],ease:'lin',ents:[yS({mood:'worry',mouth:'flat',look:[-.8,-.2]}),nB({},{a:t=>({p:gioB(t)})})],sfx:[['softrise',.6,.7]]}],
['K11',0,{set:'bedroom',cam:[.5,1.0,1.4,.1,.78,-.6,38],ents:[C('na',.1,-.6,{mood:'worry',mouth:'flat',look:[0,-.3],modeL:'open',frontL:1},{a:t=>({p:{handL:[-62,lerp(24,-86,.5-.5*Math.cos(t*3.6))]}})}),X('bear',-.65,0,-.75,.8),X('cat',.85,0,-.8,.9)],fx:[nho],sfx:[['tick',.4,.4],['tick',1.6,.4]]}],
['K11',7,{...SAU2,ents:[yB(),nR({mood:'worry',mouth:'flat',eye:'open',look:[-.2,-.6],modeR:'open',frontR:1},{a:t=>({p:{handR:[50+Math.sin(t*23)*1.6,-78+Math.sin(t*29)*1.6]}})})]}],
['K31',0,co({mood:'open',mouth:'smallsmile',turn:.25,look:[.6,.2],handR:[58,-14],modeR:'open'},{cam:[.2,1.4,.2,-.2,1.2,-2.2,32],bang2:1})],
['K31',7,{...LH,cam:[.42,1.4,.8,.26,1.28,2.2,31],blur:4,ents:[yS({mood:'worry',mouth:'flat',look:[-.8,-.1],turn:-.2}),nB({},{a:(t,T)=>{const u=eo((t-.5)/(T*.75));return{p:{...gioB(t),handL:[lerp(-52,-20,u),lerp(-92,44,u)]}};}})],sfx:[['softfall',.5,.8]]}],
['K15',0,{...SAU2,ents:[yB(),nR({mood:'sad',eye:'open',lid:.2,mouth:'flat',look:[-.3,.7]})]}],
['K32',0,{...LH,cam:cY1,ents:[yS({mood:'worry',mouth:'flat',turn:-.1,look:[-.3,.8]}),nB()]}],
['K32',1,{...LH,cam:cY1,ents:[yS({mood:'angry',turn:-.25,look:[-.8,.1]}),nB()]}],
['K33',0,{...SAU2,ents:[yB(),nR({mood:'angry',eye:'open',lid:.3,mouth:'flat',look:[-.6,-.1],turn:-.15})]}],
['H6',0,{...LH,cam:[-.05,1.25,-.2,-.05,1.06,2.0,36],shake:.06,ents:[yS({mood:'shock',tilt:-.15},{x:-.22}),nB({tilt:.15})],fx:[cach(1480,240,.05)],sfx:[['clonk',.05,1],['pop',.08,.5]]}],
['H6',1,{...SAU,ents:[yB({tilt:.13}),nR({mood:'deadpan',tilt:-.12,look:[0,0]})],sfx:[['silence',0,1]]}],
];
