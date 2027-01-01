// Khung dọc 1080x1920 cho reel: máy quay, hiệu ứng và phụ đề. Facebook che phần trên cùng và khoảng một phần ba dưới, nên chữ nằm trong y 200..1330.
import {OUT} from '/characters.js';
import {back,cl,C} from '/dung-canh.js';
export const SIZE=[1080,1920];
// Máy quay nhìn vào điểm (x,y,z), khung rộng `rong` mét tại đó. az: 0 = nhìn từ phía z dương, 180 = từ bục giảng nhìn xuống lớp. cao: điểm ấy nằm ở đâu theo chiều dọc (0 trên cùng, 1 dưới cùng)
export const ngam=(x,y,z,rong,{az=0,el=0,f=40,cao=.42}={})=>{const h=rong*16/9,d=h/(2*Math.tan(f*Math.PI/360)),a=az*Math.PI/180,e=el*Math.PI/180,Y=y-(.5-cao)*h;return[x+d*Math.sin(a)*Math.cos(e),Y+d*Math.sin(e),z+d*Math.cos(a)*Math.cos(e),x,Y,z,f];};
// Hiệu ứng vẽ cho khung ngang 1920x1080 (rays, flash, dark, speed) phóng lên cho phủ khung dọc
export const doc=(fx,cy=800)=>(g,t,...r)=>{const k=1920/1080*1.25;g.translate(540-960*k,cy-540*k);g.scale(k,k);fx(g,t,...r);};
export const chu=(g,s,x,y,px,fill='#fff',w=px*.24)=>{g.font=`800 ${px}px 'Baloo 2'`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=OUT;g.strokeText(s,x,y+px*.05);g.strokeText(s,x,y);g.fillStyle=fill;g.fillText(s,x,y);};
// Đặt một hiệu ứng vẽ quanh gốc (0,0) vào chỗ (x,y), phóng k lần
export const to=(fx,x,y,k=1)=>(g,t,...r)=>{g.translate(x,y);g.scale(k,k);fx(g,t,...r);};
// Khung dọc chỉ thấy dãy bàn giữa, nên xếp sáu bạn ngồi dãy ấy. p là nét mặt chung
export const lopDoc=(p={})=>[['k1',-.4,1.25],['bao',.37,1.25],['k3',-.42,2.7],['k2',.38,2.7],['k4',-.4,4.1],['k1',.4,4.1]].map(([c,x,z],i)=>C(c,x,z,{noLegs:1,...p,phase:i},{y:.1,mute:1}));
// Thẻ cuối: tên phim ở trên, lời mời ở dưới
export const theKet=(dong1='Xem trọn tập 1',dong2='trên trang này nhé!')=>[(g,t)=>{const s=back(cl(t/.3));g.translate(540,330);g.scale(s,s);chu(g,'NHÀ MÌNH',0,-75,140);chu(g,'LẠ LẮM',0,75,165,'#ffe14d');},
 (g,t)=>{if(t<.35)return;const s=back(cl((t-.35)/.3));g.translate(540,1230);g.scale(s,s);chu(g,dong1,0,-52,92);chu(g,dong2,0,52,92);}];
// Phụ đề: mỗi lần hiện một cụm ngắn, chữ đang đọc màu vàng. `ngat` cho biết ngắt cụm ở đâu: {H1:'Nếu mỗi lần|nói dối,|bạn lại'}
const cum=new Map();
function chia(l,ngat){if(cum.has(l.id))return cum.get(l.id);const goc=l.words.map(w=>w[2]).join(' '),s=ngat[l.id];if(!s||s.replaceAll('|',' ')!==goc)throw Error(`Phụ đề câu ${l.id} không khớp lời: ${goc}`);
 let i=0;const o=s.split('|').map(c=>c.split(' ').map(w=>({at:l.words[i++][0],w})));cum.set(l.id,o);return o;}
export function phuDe(g,time,tl,ngat,y=1210){const L=tl.lines;let i=-1;L.forEach((l,k)=>{if(l.start<=time+1e-6)i=k;});if(i<0)return;const l=L[i],t=time-l.start,het=Math.min(l.dur+.3,(L[i+1]?.start??tl.total)-l.start);if(t>het)return;
 const C=chia(l,ngat);let k=0;C.forEach((c,j)=>{if(c[0].at<=t+.04)k=j;});const c=C[k];let px=104;g.font=`800 ${px}px 'Baloo 2'`;const W0=g.measureText(c.map(q=>q.w).join(' ')).width;if(W0>900)px*=900/W0;
 g.font=`800 ${px}px 'Baloo 2'`;const sp=g.measureText(' ').width,ws=c.map(q=>g.measureText(q.w).width),tong=ws.reduce((a,b)=>a+b,0)+sp*(c.length-1),s=.82+.18*back(cl((t-c[0].at+.04)/.14));
 g.translate(540,y);g.scale(s,s);let x=-tong/2,on=0;c.forEach((q,j)=>{if(q.at<=t+.04)on=j;});
 for(const lop of[0,1]){x=-tong/2;c.forEach((q,j)=>{const m=x+ws[j]/2;g.textAlign='center';g.textBaseline='middle';if(!lop){g.lineJoin='round';g.lineWidth=px*.26;g.strokeStyle=OUT;g.strokeText(q.w,m,px*.06);g.strokeText(q.w,m,0);}else{g.fillStyle=j===on?'#ffe14d':'#fff';g.fillText(q.w,m,0);}x+=ws[j]+sp;});}}
