// Hàm dựng cảnh khung dọc dùng chung cho các reel lấy từ tập 4 (reel 19 đến 23).
import {OUT,drawChar} from '/characters.js';
import {cl,lerp,eo,C,X,HH,boom,rays,dark} from '/dung-canh.js';
import {doc,ngam} from '/khung-doc.js';
import {ca,nhan,nhoD} from '/tap-3/do-dung-doc.js';
import {K,KN,q,datDo,song} from '/tap-4/do-dung.js';
export {ca,nhan,nhoD,K,KN,ngam};
export const L5={set:'classroom',fg:false},Y={set:'yard'},YN={set:'yard',night:1},XM={set:'workshop'};
export const gian={mood:'angry',brow:[6,.5]};
export const truoc=(s,list,ud)=>datDo(s,ud);
// một người cỡ k, khung rộng r lần cỡ người; l là chỗ nhìn theo chiều cao người
export const be=(s,c,x,z,k,p,{y=0,r=1.15,r1,l=.86,e={},sau=[],them=[],...o}={})=>ca(x,y+HH[c]*k*l,z,r*k,[...sau,C(c,x,z,p,{k,y,...e}),...them],{s,...(r1?{r1:r1*k}:{}),...o});
// quát: tia đỏ và sóng tiếng
export const quat=(x,y,z,k=1)=>[doc(rays(`rgba(255,120,90,${.42*k})`,34,250)),song(x,y,z)];
export const tia=(k=.5)=>doc(rays(`rgba(255,120,90,${k})`,34,250));
export const toi=k=>doc(dark(k));
export const phutD=(t0=.1,y=320)=>boom('PHỤT!',540,y,200,t0,'#8fdcff');
export const nen=(g,c1,c2)=>{const l=g.createLinearGradient(0,0,0,1920);l.addColorStop(0,c1);l.addColorStop(1,c2);g.fillStyle=l;g.fillRect(0,0,1080,1920);};
export const net=(g,c,x,y,s,p,t)=>{g.save();g.translate(x,y);g.scale(s,s);drawChar(g,c,p,t);g.restore();};
// nhìn từ trong hộp bút lên: cô giáo ghé xuống miệng hộp
export const tuHopD=(p,o={})=>(g,t,T,x)=>{const s=lerp(o.s0??3.3,o.s1??3.7,eo(t/T)),y=o.y?o.y(t,T):0;nen(g,'#fff3d2','#f3dba6');net(g,'co',540,650+s*253+y,s,{noLegs:1,talk:x.talkAt('co',x.time),look:[0,.9],mood:'open',mouth:'smallsmile',...p},t);
 g.beginPath();g.rect(-20,-20,1120,1960);g.roundRect(80,120,920,1330,60);g.fillStyle='#2f6fb0';g.fill('evenodd');g.beginPath();g.roundRect(80,120,920,1330,60);g.lineWidth=18;g.strokeStyle=OUT;g.stroke();g.lineWidth=12;g.strokeStyle='#5fb0ea';g.beginPath();g.roundRect(54,94,972,1382,74);g.stroke();};
