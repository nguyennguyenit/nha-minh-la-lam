// Reel 10: nửa chữ "Lát…". Lấy lời tập 2, quay lại cho khung dọc.
import {OUT} from '/characters.js';
import {C,X,cl,lerp,eo,back,rays,dark,hips,walk,step} from '/dung-canh.js';
import {SIZE,ngam,doc,theKet,phuDe} from '/khung-doc.js';
import {K,KN,phone2,noTent,na,lon,menuR,quilt2} from '/tap-2/do-dung.js';
import {canNa,canTuan,mat,tuoiDoc,choi} from '/tap-2/do-dung-doc.js';
export {SIZE};
const NGAT={H2:'Sáng thứ bảy,|em gái bạn|sáu tuổi.',H3:'Tối thứ hai,|nó hai mươi hai.',W1:'Tuấn ơi!|Đánh mau!|Sắp vô địch rồi!',W2:'Trận này|hai đứa chờ|cả tháng.|Còn một phút|nữa là|vô địch.',W3:'Na đi|ngang qua,|tay ôm|cái chăn.|Nó dừng lại|ở cửa.',W4:'Anh ơi…',W5:'Thôi,|anh chơi đi.',W6:'Na sáu tuổi|thì sẽ hỏi.|Na hai mươi|hai tuổi,|chỉ nhìn|một cái,|rồi đi.',W7:'Lát…',W8:'Bạn nói được|đúng một nửa.|Rồi bạn|dừng lại.'};
const buon={mood:'sad',eye:'open',lid:.3,mouth:'flat'},L={set:'khach',night:1,on:noTent};
const T=(p,o)=>C('you',-.35,-.1,{mood:'grin',look:[0,.9],...phone2,...p},o),cuT=(p,o={})=>canTuan(-.35,-.1,p,{...L,...o});
const cua=(p,o={})=>canNa(22,1.25,-1.6,{...buon,turn:-.25,look:[-.7,.1],...quilt2,...p},{...L,rong:1.45,az:-6,...o});
const kyUc=g=>{g.strokeStyle='#fff6df';g.lineWidth=70;g.strokeRect(0,0,1080,1920);g.fillStyle='rgba(255,214,140,.16)';g.fillRect(0,0,1080,1920);};
export const SHOTS=[
['H2',0,{...K,cam:ngam(.1,.74,.7,1.5,{az:-10,cao:.42}),blur:3,ents:[C('na',.1,.75,{mood:'happy',mouth:'smile',turn:-.1,handL:[-46,-26],modeL:'open',...menuR})],fx:[tuoiDoc(6,1.0)],sfx:[['birds',0,.4],['pop',1.0,.7]]}],
['H3',0,{...L,cam:ngam(0,mat(22)-.1,.3,1.8,{az:-6,el:2,cao:.43}),blur:3,ents:[na(22,0,.3,{...buon,look:[-.2,.6],...quilt2})],fx:[tuoiDoc(22,.95)],sfx:[['silence',0,1],['sting',.95,.6]]}],
['W1',0,{flat:choi({hp:.35,time:t=>'1:'+String(4-Math.floor(t)).padStart(2,'0'),talk:{mood:'yell'}},'CHUNG KẾT!'),sfx:[['ding',0,.6],['zoom',.1,.4]]}],
['W2',0,{...cuT({mood:'grin',look:[0,.9],...phone2},{rong:1.45,az:6}),sfx:[['tick',.1,.5],['tick',.4,.5],['tick',.7,.5]]}],
['W2',7,{flat:choi({hp:.16,time:t=>t<.5?'1:00':'0:'+(60-Math.ceil(t))}),sfx:[['buzzer',.05,.25]]}],
['W3',0,{...L,cam:ngam(.13,1.08,-.6,2.35,{az:-4,el:3,cao:.42}),blur:2,ents:[na(22,1.6,-1.6,{...buon,look:[-.6,.5],...quilt2},{a:(t,D)=>({x:lerp(1.6,.72,cl(t/(D*.9))),y:step(t,5),p:walk(t,5)})}),T({})],sfx:[['step',.2,.35],['step',.8,.35],['step',1.4,.35]]}],
['W3',8,cua({})],
['W4',0,cua({mouth:'o'},{rong:1.2})],
['W5',0,cua({mood:'tender',eye:'open',lid:.1,mouth:'smile',turn:-.1,look:[-.2,.7]},{rong:1.3})],
['W6',0,{...K,cam:ngam(.1,.74,.7,1.5,{az:-10,cao:.42}),blur:3,ents:[C('na',.1,.75,{mood:'happy',mouth:'smile',turn:-.1,handL:[-46,-26],modeL:'open',...menuR})],fx:[kyUc]}],
['W6',6,{...L,cam:ngam(.13,1.08,-.6,2.35,{az:-4,el:3,cao:.42}),blur:2,ents:[na(22,.72,-1.6,{...buon,turn:-.3,look:[-.7,.2],...quilt2}),T({mood:'worry',turn:.35,look:[.8,-.4]})]}],
['W6',14,{...L,cam:ngam(.13,1.08,-.6,2.35,{az:-4,el:3,cao:.42}),blur:2,ents:[na(22,.72,-1.6,{...buon,turn:.4,look:[.8,.4],...quilt2},{a:t=>({x:.72+t*.75,y:step(t,5),p:walk(t,5)})}),T({mood:'worry',turn:.35,look:[.9,-.3]})],sfx:[['step',.1,.35],['step',.7,.35]]}],
['W7',0,cuT({mood:'neutral',look:[0,.9],...phone2},{rong:1.2})],
['W7','+0.12',{...cuT({mood:'shock',eye:'open',lid:0,mouth:'o',look:[.1,.2]},{rong:.95,az:-2}),sfx:[['silence',0,1],['heart',.35,.8]]}],
['W8',0,{...cuT({mood:'open',mouth:'flat',look:[-.1,-.5]},{rong:1.5,cao:.46}),fx:[(g,t)=>{const q=back(t/.3);g.translate(540,330);g.rotate(-.05);g.scale(q,q);g.font="800 250px 'Baloo 2'";g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=44;g.strokeStyle=OUT;g.strokeText('Lát…',0,0);g.fillStyle='#fff';g.fillText('Lát…',0,0);}]}],
['W8',6,{...cuT({mood:'tender',eye:'open',lid:.05,mouth:'flat',turn:.35,look:[.9,-.1]},{rong:1.2,az:8}),sfx:[['heart',.1,.7]]}],
['W8','+0.55',{...L,cam:ngam(.13,1.08,-.6,2.35,{az:-4,el:3,cao:.46}),blur:3,ents:[na(22,.68,-1.4,{...buon,turn:-.3,look:[-.7,.2],...quilt2}),T({mood:'worry',turn:.35,look:[.8,-.4]})],fx:theKet('Rồi bạn làm gì?','Xem trọn tập 2 nhé!'),sfx:[['shine',.05,.5]]}],
];
export const overlay=(g,time,tl)=>phuDe(g,time,tl,NGAT);
