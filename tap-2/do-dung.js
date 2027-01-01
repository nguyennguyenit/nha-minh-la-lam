// Staging helpers that only episode 2 needs.
import {OUT,drawChar,SPEC} from '/characters.js';
import {P} from '/props.js';
import {tall} from '/sets-khach.js';
import {cl,lerp,eo,back,C,X,h,boom,cu,walk,step,phoneFrame,paperBg,txt,HAND} from '/dung-canh.js';
// Na at ten with her slippers off
SPEC.na10cd={...SPEC.na10,shoe:'#fff1e3'};
const vien=(c,f,w=5)=>{c.fillStyle=f;c.fill();c.lineWidth=w;c.strokeStyle=OUT;c.stroke();};
P.dep=c=>{for(const[x,r]of[[-24,-.25],[22,.3]]){c.save();c.translate(x,0);c.rotate(r);c.beginPath();c.ellipse(0,-6,25,11,0,0,7);vien(c,'#f08bab');c.beginPath();c.moveTo(-20,-9);c.quadraticCurveTo(-2,-34,20,-9);c.closePath();vien(c,'#e4668f');c.restore();}};
P.kep=(c,o={})=>{c.save();c.rotate(.25);for(const q of[-1,1]){c.beginPath();c.roundRect(q*7-6,-30,12,60,5);vien(c,o.col||'#e8503a',4.5);}c.beginPath();c.moveTo(-15,-4);c.lineTo(15,-4);c.lineWidth=6;c.strokeStyle='#8a8f9c';c.stroke();c.restore();};
// the maths test, signed by mum
P.examky=c=>{P.exam(c,{fix:0});c.save();c.translate(-6,72);c.rotate(-.12);c.beginPath();c.moveTo(-48,8);c.bezierCurveTo(-34,-34,-22,-20,-28,10);c.bezierCurveTo(-14,-26,-4,-18,-6,6);c.bezierCurveTo(8,-22,16,-10,14,6);c.bezierCurveTo(30,-8,40,2,58,-10);c.lineWidth=6;c.lineCap='round';c.strokeStyle='#2b56d8';c.stroke();c.restore();};
export const cam3=(k=.34)=>c=>{c.translate(0,-10);c.scale(k,k);P.exam(c,{fix:0});};
export const K={set:'khach'},KN={set:'khach',night:1};
export const phone2={handL:[-12,30],handR:[12,30],bendL:1.5,bendR:-1.5,frontL:1,frontR:1,holdL:c=>{c.translate(38,-6);c.rotate(1.57);c.scale(.8,.8);P.phone(c,{col:'#7a5cff'});},gripL:1};
export const tent=f=>(ud,t,T)=>f(ud.tent,t,T,ud);
export const noTent=ud=>{ud.tent.visible=false;};
export const tentAt=(x,n)=>ud=>{ud.tent.position.x=x;if(n)ud.vach(n);};
export const fishy=X('fish',-.95,.84,-2.05,.95,{renamed:1},{a:t=>({o:{t,renamed:1}})});
export const tin=(z=-2.05,e={})=>X('hopkeo',2.95,1.645,z,1,{},e);
export const BOWLS=[['Ông','#8fb7e0'],['Bà','#d98aa5'],['Bố','#8fc79c'],['Mẹ','#7cc8c0'],['Na','#ffb3cb'],['Anh','#ffd45c']];
export const bowlAt=i=>[-.62+(i%3)*.62,.04,i<3?.22:.68];
export const six=(o={})=>BOWLS.map(([ten,col],i)=>X('bat',...bowlAt(i),.8,{ten,col,canh:ten==='Anh'?1:0,r:(i%2?.05:-.05)},o));
export const kinhTran={onHead:(c,S)=>{c.save();c.translate(0,-S.hh*.62);P.kinh(c);c.restore();}};
// ---- Na at any age: which puppet, and how much to scale it so her height follows the pencil marks
const HT={na:.97,na10:1.24,nat:1.42,nal:1.59},HEAD={na:.69,na10:.93,nat:1.09,nal:1.24};
export const age=a=>{const c=a<9.6?'na':a<11.6?'na10':a<17.5?'nat':'nal';return{c,k:tall(a)/HT[c]};};
export const na=(a,x,z,p={},o={})=>{const q=age(a);return C(q.c,x,z,p,{k:q.k,...o});};
// she grows (or shrinks) from age a to age b, starting t0 seconds into the shot
export const lon=(a,b,t0,x,z,p={},o={},d=.5)=>C(age(a).c,x,z,p,{...o,a:(t,T)=>{const u=back((t-t0)/d),on=t>t0&&t<t0+d;return{...age(t<t0?a:lerp(a,b,u)),...(o.a?o.a(t,T):{}),p:{...(on?{squash:-.1*Math.sin((t-t0)/d*Math.PI)}:{}),...(o.a?o.a(t,T).p:{})}};}});
export const cuNa=(a,x,z,p,o={})=>{const q=age(a);return cu('khach',q.c,x,z,o.y||0,p,{hh:HEAD[q.c]*q.k,...o,a:(t,T)=>({k:q.k,...(o.a?o.a(t,T):{})})});};
export const tuoi=(n,x=1420,y=300,t0=.15)=>boom(n+' TUỔI',x,y,140,t0,'#ffb3d1');
// on the sofa
export const ghe=(c,x,p,o={})=>C(c,x,-1.42,{noLegs:1,...p},{y:{me:.05,ong:.12,you:.2,bao:.2,nat:.08,nal:-.02}[c]??.2,...o});
export const read=(prop,e=22)=>({handL:[-e,30],handR:[e,30],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(e+18,-6);c.scale(.75,.75);P[prop](c);}});
export const menuR={handR:[34,6],frontR:1,holdR:c=>{c.translate(14,-26);c.scale(.8,.8);P.menu(c);}};
export const bowl2=(o={})=>({handL:[-20,34],handR:[20,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(32,18);c.scale(.62,.62);P.bat(c,{ten:'Anh',col:'#ffd45c',canh:1,...o});}});
export const quilt2={handL:[-6,40],handR:[6,40],frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(40,8);P.changap(c);}};
export const skinLegs='#fff1e3';
// the self-view in the corner of a video call
export const inset=(c,p,o={})=>(g,t)=>{g.beginPath();g.roundRect(1340,135,360,300,34);g.save();g.clip();g.fillStyle=o.bg||'#b9ddc4';g.fillRect(1340,135,360,300);g.translate(1520,o.y??672);g.scale(1.45,1.45);drawChar(g,c,{noLegs:1,...p},t);g.restore();g.beginPath();g.roundRect(1340,135,360,300,34);g.lineWidth=9;g.strokeStyle='#fff';g.stroke();};
// ---- flat pictures
export const clock=(hr)=>(g,t)=>{paperBg(g,'#bfe3cf','#93c7ad');g.save();g.translate(960,540);const s=1+Math.sin(t*30)*.01*Math.exp(-t*3);g.scale(s,s);g.beginPath();g.arc(0,0,370,0,7);g.fillStyle='#fffdf4';g.fill();g.lineWidth=34;g.strokeStyle=OUT;g.stroke();g.lineWidth=16;g.strokeStyle='#ffb25c';g.stroke();
 for(let i=1;i<=12;i++){const a=i/12*6.283-1.571;g.font="800 74px 'Baloo 2'";g.textAlign='center';g.textBaseline='middle';g.fillStyle=OUT;g.fillText(i,Math.cos(a)*285,Math.sin(a)*285+6);}
 const u=eo(t/.32),m=-1.571-6.283*(1-u),H=(hr-(1-u))/12*6.283-1.571;g.lineCap='round';g.strokeStyle=OUT;for(const[a,l,w]of[[H,165,30],[m,240,18]]){g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.lineWidth=w;g.stroke();}g.beginPath();g.arc(0,0,24,0,7);g.fillStyle='#e8503a';g.fill();g.lineWidth=9;g.stroke();g.restore();};
// Na's building plan in crayon: two chairs, one blanket, six pegs, ticked off as they are read out
export const plan=(at,col='#d6336c',title='NHÀ CỦA NA')=>(g,t)=>{paperBg(g,'#f7c9a0','#e9ab7b');g.save();g.translate(960,545);g.rotate(-.015);g.beginPath();g.rect(-760,-455,1520,910);g.fillStyle='#fffdf4';g.fill();g.lineWidth=8;g.strokeStyle=OUT;g.stroke();txt(g,title,0,-330,120,col,HAND);g.lineCap=g.lineJoin='round';
 const pen=(c,w,f)=>{g.beginPath();f();g.strokeStyle=c;g.lineWidth=w;g.stroke();};
 for(const[i,x]of[-490,0,490].entries()){if(t<at[i])continue;g.save();const s=back((t-at[i])/.28);g.translate(x,60);g.scale(s,s);
  if(i===0)for(const q of[-85,85])pen('#a9642f',17,()=>{g.moveTo(q-48,-175);g.lineTo(q-48,130);g.moveTo(q-48,-10);g.lineTo(q+48,-10);g.lineTo(q+48,130);g.moveTo(q-48,-120);g.lineTo(q-10,-120);});
  if(i===1){const C=['#f28c8c','#ffd27a','#8fc7e8','#a8d8a0'];for(let a=0;a<4;a++)for(let b=0;b<3;b++){g.fillStyle=C[(a+b*3)%4];g.fillRect(-160+a*80,-135+b*80,80,80);}pen('#8a4a5a',10,()=>g.rect(-160,-135,320,240));}
  if(i===2)for(let a=0;a<6;a++){const X0=-110+(a%3)*110,Y0=-90+Math.floor(a/3)*145;pen(['#4c86c9','#e8503a','#58b35a'][a%3],24,()=>{g.moveTo(X0-13,Y0-52);g.lineTo(X0-4,Y0+48);g.moveTo(X0+17,Y0-52);g.lineTo(X0+8,Y0+48);});}
  txt(g,['2 ghế','1 chăn','6 kẹp'][i],0,255,96,OUT,HAND);g.restore();}g.restore();};
// the phone game; o: hp (boss life 0-1), clock text, who is talking in the corner
export const game=(o={})=>(g,t,T,x)=>{const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,'#3a2470');q.addColorStop(1,'#8a4fd0');g.fillStyle=q;g.fillRect(0,0,1920,1080);g.fillStyle='rgba(255,255,255,.09)';for(let i=0;i<14;i++){g.beginPath();g.arc((i*317-t*60*(1+i%3)+4000)%2000-40,(i*173)%700,30+(i%4)*22,0,7);g.fill();}
 g.fillStyle='#4fc18a';g.fillRect(0,860,1920,220);g.fillStyle='#2f9a6a';for(let i=0;i<14;i++)g.fillRect(((i*160-t*(o.stop?0:300))%2240+2240)%2240-160,860,80,34);
 const hit=o.stop?0:Math.max(0,Math.sin(t*9));
 g.save();g.translate(1430-hit*14+(o.boss||0)*-420*eo(t/1.2),870);g.scale(1+(o.boss?.5*eo(t/1.2):0),1+(o.boss?.5*eo(t/1.2):0)+Math.sin(t*6)*.03);g.beginPath();g.moveTo(-230,0);g.bezierCurveTo(-270,-330,-120,-430,0,-430);g.bezierCurveTo(120,-430,270,-330,230,0);g.closePath();g.fillStyle='#e8503a';g.fill();g.lineWidth=16;g.strokeStyle=OUT;g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(s*90,-405);g.lineTo(s*150,-520);g.lineTo(s*175,-350);g.closePath();g.fillStyle='#ffd45c';g.fill();g.stroke();g.beginPath();g.ellipse(s*78,-250,36,48,0,0,7);g.fillStyle='#fff';g.fill();g.stroke();g.beginPath();g.arc(s*78-14,-240,17,0,7);g.fillStyle=OUT;g.fill();g.beginPath();g.moveTo(s*30,-325);g.lineTo(s*125,-300-30);g.stroke();}g.beginPath();g.moveTo(-90,-120);for(let i=0;i<6;i++)g.lineTo(-90+36*i,-120+(i%2?34:0));g.lineTo(90,-120);g.stroke();g.restore();
 for(const[c,x0,ph]of o.alone?[['bao',620,0]]:[['bao',330,0],['you',650,1]]){g.save();g.translate(x0+(o.stop&&c==='you'?0:Math.max(0,Math.sin(t*9+ph))*34),870-(o.stop&&c==='you'?0:Math.abs(Math.sin(t*5+ph))*46));g.scale(1.45,1.45);const still=o.stop&&c==='you';drawChar(g,c,{mood:still?'deadpan':o.alone?'worry':'grin',turn:.4,look:[.8,-.2],handR:still?[14,60]:[58,-10-Math.sin(t*9+ph)*30],frontR:1,...(still?{}:{holdR:k=>{k.rotate(.5);k.beginPath();k.roundRect(-7,-92,14,96,7);k.fillStyle='#8fdcff';k.fill();k.lineWidth=5;k.strokeStyle=OUT;k.stroke();}})},t);g.restore();
  if(still){txt(g,'z z z',x0+130,470,90,'#fff');}}
 g.beginPath();g.roundRect(960,70,860,74,37);g.fillStyle=OUT;g.fill();g.beginPath();g.roundRect(972,82,Math.max(40,836*(o.hp??.4)),50,25);g.fillStyle='#ff6f61';g.fill();txt(g,'TRÙM CUỐI',1390,125,46,'#fff');
 const left=typeof o.time==='function'?o.time(t):o.time;if(left){g.beginPath();g.roundRect(90,60,330,110,30);g.fillStyle=OUT;g.fill();txt(g,left,255,142,84,'#ffe14d');}
 if(o.talk){const s=back(t/.25);g.save();g.translate(300,360);g.scale(s,s);g.beginPath();g.arc(0,0,190,0,7);g.save();g.fillStyle='#8fc7e8';g.fill();g.clip();g.translate(0,300);g.scale(1.75,1.75);drawChar(g,'bao',{noLegs:1,talk:x.talkAt('bao',x.time),...o.talk},t);g.restore();g.beginPath();g.arc(0,0,190,0,7);g.lineWidth=20;g.strokeStyle=OUT;g.stroke();g.lineWidth=9;g.strokeStyle='#fff';g.stroke();g.restore();}};
// Bao on a video call, small in a big empty room
export const baoHome=(p,o={})=>(g,t,T,x)=>{const k=lerp(o.k0??1,o.k1??1.05,t/T);g.save();g.translate(960,620);g.scale(k,k);g.translate(-960,-620);g.fillStyle='#5f6f9c';g.fillRect(-200,-200,2400,1500);g.fillStyle='#46527a';g.fillRect(-200,850,2400,500);g.fillStyle='#1c2550';g.fillRect(1180,150,430,470);g.strokeStyle='#e9e2d0';g.lineWidth=22;g.strokeRect(1180,150,430,470);g.beginPath();g.moveTo(1395,150);g.lineTo(1395,620);g.lineWidth=12;g.stroke();g.beginPath();g.arc(1500,260,40,0,7);g.fillStyle='#fff4c4';g.fill();
 g.fillStyle='#8c7650';g.fillRect(240,560,520,320);g.strokeStyle=OUT;g.lineWidth=10;g.strokeRect(240,560,520,320);g.fillStyle='#23233a';g.beginPath();g.roundRect(290,300,420,250,16);g.fill();g.stroke();
 const L=g.createRadialGradient(960,700,40,960,700,620);L.addColorStop(0,'rgba(170,190,255,.55)');L.addColorStop(1,'rgba(170,190,255,0)');g.fillStyle=L;g.fillRect(-200,-200,2400,1500);
 g.translate(960,930);g.scale(o.s??1.75,o.s??1.75);drawChar(g,'bao',{talk:x.talkAt('bao',x.time),...p},t);g.restore();phoneFrame('Bảo')(g,t);};
export const big=(prop,k,o={},bg=['#f7d9a8','#eeb983'],y=560)=>(g,t)=>{paperBg(g,...bg);g.save();g.translate(960,y);const s=k*(1+t*.012);g.scale(s,s);P[prop](g,{t,...o});g.restore();};
export {cl,lerp,eo,back,walk,step};
