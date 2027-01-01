// Staging helpers that only episode 3 needs: people stuck to each other, phones stuck to cheeks.
import {OUT,SPEC,drawChar} from '/characters.js';
import {Group} from 'three';
import {box,cyl,sph,plane} from '/sets.js';
import {P} from '/props.js';
import {cl,lerp,eo,back,C,X,cu,boom,paperBg,txt,HAND,cross,walk,step} from '/dung-canh.js';
export const K={set:'khach',on:u=>{u.tent.visible=false;}},KN={...K,night:1};
const U=215;
// hand offset that puts a puppet's hand (side 'L' or 'R') on the world point X,Y at the puppet's own depth
export const tay=(c,x,y,side,X0,Y0,k=1)=>{const S=SPEC[c],s=side==='L'?-1:1;return[(X0-x)*U/k-s*(S.TH*.36+3),-(Y0-y)*U/k+S.LL+S.TH-15];};
// two children joined at one point: [brother, sister] with hands meeting at mx,my
export const doi=(x,z,gap,my,a={},b={},o={})=>{const ya=o.y||0,yb=(o.y||0)+(o.dy||0),xa=x-gap/2,xb=x+gap/2,mx=x+(o.mx||0);return[
 C(o.c||'you',xa,z,{handR:tay('you',xa,ya,'R',mx,my),frontR:1,bendR:o.bend??-1,...a},{y:ya,...(o.a||{})}),
 C('na',xb,z+.02,{handL:tay('na',xb,yb,'L',mx,my),frontL:1,bendL:-(o.bend??-1),...b},{y:yb,...(o.b||{})})];};
// inner arms hooked together, applied last so that no pose can free an arm that is still stuck; o.free: only the backs touch
const khoac=(c,x,z,xa,xb,a,b,o)=>{const ya=o.y||0,yb=ya+(o.dy||0),L=o.free?[{},{}]:[{handR:tay(c,xa,ya,'R',x+.03,ya+.4),bendR:-.5,frontR:1,holdR:undefined,modeR:undefined},{handL:tay('na',xb,yb,'L',x-.05,yb+.46),bendL:.5,frontL:1,holdL:undefined,modeL:undefined}];
 return[C(c,xa,z,{...a,...L[0]},{y:ya,...(o.a||{})}),C('na',xb,z+.02,{...b,...L[1]},{y:yb,...(o.b||{})})];};
// back to back and head to head
export const lung=(x,z,a={},b={},o={})=>khoac(o.c||'you',x,z,x-.29,x+.29,{turn:-.45,look:[-.7,0],tilt:.1,...a},{turn:.45,look:[.7,0],tilt:-.13,...b},o);
// a phone glued to a cheek; o.day: charger lead trailing to the floor
export const mayDinh=(s=1,o={})=>({onHead:(c,S)=>{c.save();c.translate(s*S.hw*.93,S.hh*.12);if(o.day){c.beginPath();c.moveTo(s*4,54);c.bezierCurveTo(s*70,120,s*-6,190,s*46,o.dai||330);c.lineCap='round';c.lineWidth=15;c.strokeStyle=OUT;c.stroke();c.lineWidth=6;c.strokeStyle='#fff';c.stroke();}c.rotate(s*.13);c.scale(.62,.86);P.phone(c,{col:'#8fe0a6'});c.restore();}});
export const omAo=(o={})=>({handL:[4,30],handR:[-4,30],bendL:1.7,bendR:-1.7,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(o.dx??18,o.dy??-4);c.scale(o.k||.8,o.k||.8);P.aobo(c,{crumple:1});}});
// ---- flat pictures
const nam=(g,x,dir,sleeve,skin='#fff6e6')=>{g.save();g.translate(x,0);g.scale(dir,1);g.lineJoin=g.lineCap='round';const S=()=>{g.lineWidth=22;g.strokeStyle=OUT;g.stroke();};
 g.beginPath();g.roundRect(-1100,-120,700,240,30);S();g.fillStyle=sleeve;g.fill();g.beginPath();g.moveTo(-190,-42);g.lineTo(-34,-42);g.arc(-34,0,42,-1.571,1.571);g.lineTo(-190,42);g.closePath();S();g.fillStyle=skin;g.fill();
 g.beginPath();g.ellipse(-300,0,165,138,0,0,7);S();g.fill();for(const y of[34,84]){g.beginPath();g.ellipse(-205,y+8,62,30,0,0,7);g.lineWidth=16;g.stroke();g.fill();}g.beginPath();g.ellipse(-262,-92,72,32,-.25,0,7);g.stroke();g.fill();g.fillRect(-300,-60,110,70);g.restore();};
// two fingertips; o.d(t): gap between them in pixels, o.txt: what to shout
export const ngon=(o={})=>(g,t,T)=>{paperBg(g,...(o.bg||['#ffd9e6','#f7a8c4']));const d=(o.d||(()=>0))(t,T);g.save();g.translate(960,600);if(!o.calm){g.strokeStyle='rgba(255,255,255,.75)';g.lineCap='round';g.lineWidth=20;for(let i=0;i<14;i++){const a=i/14*6.283+.2,q=1+Math.sin(t*16+i*2)*.05;g.beginPath();g.moveTo(Math.cos(a)*150*q,Math.sin(a)*150*q);g.lineTo(Math.cos(a)*245*q,Math.sin(a)*245*q);g.stroke();}}
 nam(g,-d/2+4,1,o.ao||'#ffc21f');nam(g,d/2-4,-1,'#ff8fb3','#fff1e3');g.restore();if(o.txt){const s=back(t/.2);g.save();g.translate(960,250);g.rotate(-.05);g.scale(s,s);g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=40;g.font="800 200px 'Baloo 2'";g.textAlign='center';g.strokeText(o.txt,0,60);g.fillStyle='#ffe14d';g.fillText(o.txt,0,60);g.restore();}};
// a closed door at night; o.mo(t): how far it has opened, 0-1
export const cua=(o={})=>(g,t,T)=>{const m=cl((o.mo||(()=>0))(t,T));paperBg(g,'#3a3566','#262247');g.fillStyle='#1d1938';g.fillRect(0,900,1920,180);
 g.save();g.beginPath();g.rect(700,130,520,770);g.fillStyle='#ffd98a';g.fill();g.clip();const q=g.createRadialGradient(960,500,40,960,560,560);q.addColorStop(0,'#fff6d8');q.addColorStop(1,'#ffc766');g.fillStyle=q;g.fillRect(700,130,520,770);g.restore();
 const w=520*(1-m*.8),k=m*70;g.beginPath();g.moveTo(700,130);g.lineTo(700+w,130-k*.4);g.lineTo(700+w,888+k);g.lineTo(700,888);g.closePath();g.fillStyle='#7a5a9a';g.fill();g.lineWidth=12;g.strokeStyle=OUT;g.stroke();for(const[a,b]of[[.1,.46],[.54,.9]]){g.beginPath();g.rect(700+w*.16,130+758*a,w*.68,758*(b-a));g.lineWidth=9;g.strokeStyle='#5d4180';g.stroke();}g.beginPath();g.arc(700+w*.87,530,20,0,7);g.fillStyle='#ffd84d';g.fill();g.lineWidth=8;g.strokeStyle=OUT;g.stroke();
 g.lineWidth=30;g.strokeStyle='#fff3dc';g.strokeRect(685,115,550,800);g.globalAlpha=.35+.65*m;const L=g.createLinearGradient(0,888,0,1080);L.addColorStop(0,'#ffd98a');L.addColorStop(1,'rgba(255,217,138,0)');g.fillStyle=L;g.beginPath();g.moveTo(712,892);g.lineTo(1208,892);g.lineTo(1330+m*200,1080);g.lineTo(590-m*200,1080);g.fill();g.globalAlpha=1;};
// ---- how far they are stuck: 1 finger, 2 palm, 3 elbow, 4 shoulder, 5 back, 6 head
export const dinh=(n,x,z,a={},b={},o={})=>{
 if(n<=2)return doi(x,z,n===1?.82:.7,.5,a,b,o);
 if(n===3)return doi(x,z,.62,.56,a,b,{bend:-.4,...o});
 if(n===4)return khoac(o.c||'you',x,z,x-.29,x+.27,{tilt:-.05,...a},{tilt:.07,...b},o);
 return n===5?lung(x,z,{tilt:-.06,...a},{tilt:.1,...b},o):lung(x,z,a,b,o);};
export const cach=(x=1480,y=250,t0=.1,s=150)=>boom('CẠCH!',x,y,s,t0);
export const cY=(p,o={})=>cu(o.set||'khach',o.c||'you',o.x??-.4,o.z??.3,o.y||0,p,{d:1.7,...o,s:{...(o.set&&o.set!=='khach'?{}:{on:K.on}),...(o.s||{})}});
export const cN=(p,o={})=>cu(o.set||'khach','na',o.x??.3,o.z??.3,o.y||0,p,{d:1.7,...o,s:{...(o.set&&o.set!=='khach'?{}:{on:K.on}),...(o.s||{})}});
// close-ups while the two are stuck: the other one is always beside
export const cYn=(p,o={},q={},gap=.62)=>cY(p,{...o,more:[C('na',o.x+gap,(o.z??.3)+.02,{mood:'deadpan',look:[-.5,.1],...q})]});
export const cNy=(p,o={},q={},gap=.62)=>cN(p,{...o,more:[C('you',o.x-gap,(o.z??.3)-.02,{mood:'deadpan',look:[.5,.1],...q})]});
// the shirt held in Na's free (right) arm
export const omAo1=(o={})=>({handR:[-20,24],bendR:-1.4,frontR:1,holdR:c=>{c.translate(o.dx??-6,o.dy??-2);c.scale(o.k||.8,o.k||.8);P.aobo(c,{crumple:1});}});
// first-grade desk for two. The camera looks from the blackboard, so Na is on the left of the picture
export const LH={set:'classroom',fg:true};
export const yS=(p,o={})=>C('you',-.32,2.0,{noLegs:1,...p},{y:.24,...o}),nS=(p,o={})=>C('na',.34,2.02,{noLegs:1,...p},{y:.42,...o});
export const cM=(p,o={})=>cu('khach','me',o.x??.1,o.z??.1,o.y||0,p,{d:1.75,night:1,...o,s:{on:K.on,...(o.s||{})}});
// phone held to the ear by hand, on side s
export const nghe=(c,s=1)=>{const S=SPEC[c],q=[s*(S.hw*.93-(S.TH*.36+3)),-S.hh*.7+6];return{...mayDinh(s),...(s>0?{handR:q,frontR:1,modeR:'fist',bendR:1}:{handL:q,frontL:1,modeL:'fist',bendL:-1})};};
export const dorm=(p,o={})=>({set:'dorm',night:1,cam:[.85,1.38,1.75,.16,1.1,-.5,37],blur:2,ents:[C('bo',.2,-.5,p)],...o});
// Dad's shirt folded in both arms
export const omGap={handL:[4,40],handR:[-4,40],bendL:1.7,bendR:-1.7,frontL:1,frontR:1,gripL:1,holdL:c=>{c.translate(18,-10);c.scale(.8,.8);P.aobo(c);}};
export const upMat=(k=.8,dy=-22)=>({...omAo({dy,dx:20,k}),handL:[2,2],handR:[-2,2]});
export const LINE=1.72;
export const day=(g,t,T,x,pr)=>{const A=pr(-1.75,LINE,-.5),B=pr(1.6,LINE,-.5);g.lineCap='round';for(const[w,c]of[[A.s*.022+9,OUT],[A.s*.022,'#e9c48a']]){g.beginPath();g.moveTo(A.x,A.y);g.quadraticCurveTo((A.x+B.x)/2,(A.y+B.y)/2+A.s*.12,B.x,B.y);g.lineWidth=w;g.strokeStyle=c;g.stroke();}
 for(const a of[-1.17,-.83,.82,1.18]){const q=pr(a,LINE-.1,-.5),k=q.s/290;g.fillStyle='#e8503a';g.strokeStyle=OUT;g.lineWidth=7;g.beginPath();g.roundRect(q.x-10*k,q.y-30*k,20*k,58*k,6);g.stroke();g.fill();}};
export const phoi=[X('aobo',-.1,LINE-.1,-.5,1.0,{hang:1},{a:t=>({o:{t,hang:1}})}),X('bear',-1.0,LINE-.86,-.5,.95),X('cat',1.0,LINE-.34,-.5,1.05,{ly:.6})];
export const nho=g=>{g.strokeStyle='#fff6df';g.lineWidth=70;g.strokeRect(0,0,1920,1080);g.fillStyle='rgba(255,214,140,.16)';g.fillRect(0,0,1920,1080);};
// blackboard filling the screen; the answer appears at t0
export const bang=(q,a,t0=9)=>(g,t)=>{paperBg(g,'#2f6b55','#24553f');g.lineWidth=44;g.strokeStyle='#9b6b3f';g.strokeRect(0,0,1920,1080);txt(g,q,a?820:960,610,230,'#f5fff5',HAND);if(a&&t>t0){const s=back((t-t0)/.22);g.save();g.translate(1470,530);g.scale(s,s);txt(g,a,0,80,250,'#ffe98a',HAND);g.beginPath();g.arc(0,0,190,0,7);g.lineWidth=16;g.strokeStyle='#ff8f7a';g.stroke();g.restore();}};
export const quatMuoi=(g,t)=>{paperBg(g,'#ffe9a8','#ffc84a');for(let i=0;i<5;i++){const u=t-.08-i*.16;if(u<0)continue;const s=back(u/.24)*3.6;g.save();g.translate(960+(i-2)*300,560+Math.abs(i-2)*44);g.rotate((i-2)*.11);g.scale(s,s);P.diem10(g);g.restore();}
 if(t>1.15){const s=back((t-1.15)/.25);g.save();g.translate(960,900);g.rotate(-.04);g.scale(s,s);g.beginPath();g.roundRect(-330,-75,660,150,30);g.lineWidth=20;g.strokeStyle=OUT;g.stroke();g.fillStyle='#ff6f91';g.fill();txt(g,'PHIẾU BÉ NGOAN',0,28,78,'#fff');g.restore();}};
const mayKhau=g=>{g.lineJoin='round';g.lineWidth=14;g.strokeStyle=OUT;g.beginPath();g.roundRect(-60,560,420,90,40);g.stroke();g.fillStyle='#fffdf5';g.fill();g.beginPath();g.roundRect(250,600,110,240,20);g.stroke();g.fill();g.beginPath();g.roundRect(-60,600,70,110,14);g.stroke();g.fill();};
// Mum on the left, Dad on the right, one call. o: night, me, bo (moods), may (machine running), tay (phones in the hand)
export const haiNoi=(o={})=>(g,t,T,x)=>{const n=o.night,H=(x0,c1,c2,f)=>{g.save();g.beginPath();g.rect(x0,0,960,1080);g.clip();const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(x0,0,960,1080);g.translate(x0+480,0);f();g.restore();};
 const trang=()=>{if(!n)return;g.fillStyle='#1d2a55';g.fillRect(-130,110,280,250);g.lineWidth=16;g.strokeStyle='#e9e2d0';g.strokeRect(-130,110,280,250);g.beginPath();g.arc(70,190,32,0,7);g.fillStyle='#fff4c4';g.fill();};
 H(0,n?'#5d6f86':'#cfe0e6',n?'#3f4d66':'#a9c4cf',()=>{trang();g.fillStyle='#e0b27c';g.fillRect(-480,840,960,240);g.fillStyle=OUT;g.fillRect(-480,836,960,14);g.save();g.translate(-190,1330);g.scale(2.45,2.45);drawChar(g,'me',{noLegs:1,talk:x.talkAt('me',x.time),mood:'tired',mouth:'flat',look:[.7,.6],...(o.may===0?{}:{handR:[62,-2],frontR:1}),...(o.tay?nghe('me',-1):mayDinh(-1,{day:1})),...o.me},t);g.restore();
  if(o.may!==0){const k=o.may?Math.sin(t*38)*16:0;g.beginPath();g.moveTo(-26,705);g.lineTo(-26,790+k);g.lineWidth=12;g.strokeStyle=OUT;g.stroke();mayKhau(g);g.save();g.translate(372,650);g.rotate(o.may?t*9:0);g.beginPath();g.arc(0,0,44,0,7);g.lineWidth=14;g.stroke();g.fillStyle='#e8503a';g.fill();g.beginPath();g.moveTo(-30,0);g.lineTo(30,0);g.lineWidth=8;g.stroke();g.restore();g.save();g.translate(120,840);g.scale(1.5,1);P.aobo(g,{crumple:1});g.restore();}});
 H(960,n?'#5b5663':'#b9b3a4',n?'#3e3a4a':'#8f8778',()=>{trang();g.fillStyle='#8a6a48';g.fillRect(-480,860,960,220);g.fillStyle=OUT;g.fillRect(-480,856,960,14);g.save();g.translate(60,1370);g.scale(2.45,2.45);drawChar(g,'bo',{noLegs:1,talk:x.talkAt('bo',x.time),mood:'tired',mouth:'flat',look:[-.5,.6],...(o.tay?nghe('bo',1):mayDinh(1,{day:1})),...o.bo},t);g.restore();g.beginPath();g.ellipse(-300,850,120,34,0,0,7);g.fillStyle='#ffd23f';g.lineWidth=14;g.strokeStyle=OUT;g.stroke();g.fill();g.beginPath();g.arc(-300,840,86,Math.PI,0);g.stroke();g.fill();});
 if(n){g.fillStyle='rgba(30,18,70,.22)';g.fillRect(0,0,1920,1080);}g.fillStyle=OUT;g.fillRect(951,0,18,1080);};
// map: the pull between home and the building site, too far to close
export const banDo=(g,t,T)=>{paperBg(g,'#cfe8b8','#a5cf8c');g.fillStyle='#8fc7e8';g.beginPath();g.moveTo(860,0);g.bezierCurveTo(1050,300,780,700,1000,1080);g.lineTo(1180,1080);g.bezierCurveTo(960,700,1230,300,1030,0);g.fill();const far=cl((t-T*.55)/.8),p=.5+.5*Math.sin(t*5);
 g.setLineDash([46,34]);g.lineDashOffset=-t*90;g.lineCap='round';g.lineWidth=26;g.strokeStyle='#e8503a';g.beginPath();g.moveTo(480,610);g.quadraticCurveTo(960,300+far*150+p*20,1440,610);g.stroke();g.setLineDash([]);
 for(const[x,c,r,s]of[[380,'#ffd98f','#c9573d','Nhà'],[1540,'#b9b3a4','#7c858d','Công trình']]){g.save();g.translate(x+(x<900?1:-1)*(1-far)*p*46,640);g.lineWidth=16;g.lineJoin='round';g.strokeStyle=OUT;g.beginPath();g.rect(-120,-90,240,190);g.stroke();g.fillStyle=c;g.fill();g.beginPath();g.moveTo(-165,-84);g.lineTo(0,-215);g.lineTo(165,-84);g.closePath();g.stroke();g.fillStyle=r;g.fill();g.beginPath();g.rect(-34,0,68,100);g.lineWidth=10;g.stroke();g.fillStyle='#7a4b2a';g.fill();txt(g,s,0,200,84);g.restore();}
 if(far>0){g.globalAlpha=far;txt(g,'xa quá!',960,250,130,'#e8503a',HAND);g.globalAlpha=1;}};
// the call screen: a timer that has been running since yesterday
export const dongHo=(g,t)=>{paperBg(g,'#4a3a63','#2c2246');g.save();g.translate(960,560);g.rotate(-.05);g.lineWidth=26;g.strokeStyle=OUT;g.beginPath();g.roundRect(-300,-470,600,960,80);g.stroke();g.fillStyle='#2b2b38';g.fill();g.beginPath();g.roundRect(-262,-430,524,880,50);g.fillStyle='#bfe9cc';g.fill();g.save();g.clip();g.translate(0,240);g.scale(1.9,1.9);drawChar(g,'bo',{noLegs:1,mood:'tender'},t);g.restore();g.fillStyle='rgba(20,14,36,.72)';g.fillRect(-262,200,524,250);txt(g,'Đang gọi',0,275,54,'#cfeedd');const s=7+Math.floor(t);txt(g,`14:26:${String(s).padStart(2,'0')}`,0,380,104,'#fff');g.restore();};
// two bedroom doors, light under each: nobody goes to knock
export const haiCua=(g,t,T)=>{paperBg(g,'#3a3566','#262247');g.fillStyle='#1d1938';g.fillRect(0,900,1920,180);for(const x of[330,1190]){g.fillStyle='#7a5a9a';g.fillRect(x,230,400,662);g.lineWidth=26;g.strokeStyle='#fff3dc';g.strokeRect(x-12,218,424,684);for(const[a,b]of[[290,500],[570,820]]){g.lineWidth=9;g.strokeStyle='#5d4180';g.strokeRect(x+70,a,260,b-a);}g.beginPath();g.arc(x+350,560,17,0,7);g.fillStyle='#ffd84d';g.fill();g.fillStyle='#ffd98a';g.fillRect(x+4,882,392,14);const L=g.createLinearGradient(0,896,0,1010);L.addColorStop(0,'rgba(255,217,138,.6)');L.addColorStop(1,'rgba(255,217,138,0)');g.fillStyle=L;g.beginPath();g.moveTo(x,896);g.lineTo(x+400,896);g.lineTo(x+450,1010);g.lineTo(x-50,1010);g.fill();
  g.fillStyle='rgba(30,20,50,.75)';for(const q of[-1,1]){g.beginPath();g.ellipse(x+200+q*38+Math.sin(t*1.3+x)*26,889,24,8,0,0,7);g.fill();}}};
// the big house where everybody has a room of their own
export const tamPhong=(g,t)=>{paperBg(g,'#2b3a6b','#141c42');g.fillStyle='#fff';for(let i=0;i<40;i++){g.globalAlpha=.4+.4*Math.sin(t*2+i);g.fillRect((i*397)%1920,(i*173)%420,5,5);}g.globalAlpha=1;g.lineWidth=16;g.strokeStyle=OUT;g.lineJoin='round';g.beginPath();g.rect(260,330,1400,620);g.stroke();g.fillStyle='#e8dcc8';g.fill();g.beginPath();g.moveTo(200,336);g.lineTo(420,170);g.lineTo(1500,170);g.lineTo(1720,336);g.closePath();g.stroke();g.fillStyle='#6b5a8f';g.fill();g.fillStyle='#24472f';g.fillRect(0,950,1920,130);
 for(let i=0;i<8;i++){const x=340+(i%4)*325,y=400+(i>3?280:0),on=i===0||i===7;g.beginPath();g.roundRect(x,y,230,200,10);g.lineWidth=14;g.stroke();g.fillStyle=on?'#ffd98a':'#3c4672';g.fill();if(on){g.save();g.clip();g.translate(x+115,y+330);g.scale(1.15,1.15);drawChar(g,i?'bs':'bao',{noLegs:1,mood:'sad',turn:i?.5:-.5,look:[i?.8:-.8,.3],...(i?{onHead:lung1}:{})},t);g.restore();}g.beginPath();g.moveTo(x+115,y);g.lineTo(x+115,y+200);g.lineWidth=8;g.stroke();}};
// back of a head (Bao's father never shows his face in season 1)
export const lung1=(c,S)=>{c.beginPath();c.ellipse(0,-2,S.hw*1.05,S.hh*1.03,0,0,7);c.lineWidth=11;c.strokeStyle=OUT;c.stroke();c.fillStyle=S.hc;c.fill();c.beginPath();c.moveTo(-S.hw*.5,-S.hh*.7);c.quadraticCurveTo(0,-S.hh*.95,S.hw*.4,-S.hh*.72);c.lineWidth=5;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.25)';c.stroke();};
// Bao's long table: twelve chairs, two people
export const banDai=(g,t,T,x)=>{const k=1+.05*t/T;g.save();g.translate(960,600);g.scale(k,k);g.translate(-960,-600);paperBg(g,'#5b5f8f','#373a66');g.fillStyle='#2a2c52';g.fillRect(0,820,1920,260);g.fillStyle='#ffe2a0';g.beginPath();g.moveTo(760,60);g.lineTo(1160,60);g.lineTo(1210,150);g.lineTo(710,150);g.fill();const L=g.createRadialGradient(960,480,60,960,520,760);L.addColorStop(0,'rgba(255,214,130,.55)');L.addColorStop(1,'rgba(255,214,130,0)');g.fillStyle=L;g.fillRect(0,0,1920,1080);
 g.lineWidth=12;g.strokeStyle=OUT;for(let i=0;i<6;i++){g.beginPath();g.roundRect(170+i*275,410,190,330,24);g.stroke();g.fillStyle='#8a5a7a';g.fill();}
 g.save();g.translate(815,870);g.scale(1.55,1.55);drawChar(g,'bao',{noLegs:1,mood:'happy',mouth:'smile',turn:.3,look:[.8,-.1],talk:0,...sticks},t);g.restore();
 g.beginPath();g.roundRect(60,690,1800,86,26);g.lineWidth=16;g.stroke();g.fillStyle='#c98b52';g.fill();for(const q of[815,1110]){g.save();g.translate(q+20,712);g.scale(1.5,1.5);P.bowl(g,{});g.restore();}
 g.save();g.translate(1130,1290);g.scale(2.0,2.0);drawChar(g,'bs',{noLegs:1,look:[0,0],onHead:lung1,tilt:-.05+Math.sin(t*1.5)*.02,handL:[-14,56],handR:[14,56]},t);g.restore();g.beginPath();g.roundRect(985,880,300,300,30);g.lineWidth=16;g.stroke();g.fillStyle='#8a5a7a';g.fill();g.restore();};
const sticks={handL:[-16,40],handR:[16,40]};
export const dia=(g,t)=>{paperBg(g,'#f7d9a8','#eeb983');const x=lerp(420,0,eo(t/.7));g.save();g.translate(960+x,640);g.scale(4.2,4.2);P.plate(g,{n:0});for(const[a,b,r]of[[-34,-14,-.4],[-10,-20,.1],[16,-16,.5],[38,-12,.9]]){g.save();g.translate(a,b);g.rotate(r);g.beginPath();g.arc(0,0,17,Math.PI,0);g.closePath();g.lineWidth=6;g.strokeStyle=OUT;g.stroke();g.fillStyle=a%4?'#ffb52e':'#ff8f7a';g.fill();g.restore();}g.restore();};
export const tomMi=(g,t,T)=>{cua({mo:()=>.42})(g,t,T);const x=lerp(-420,0,eo(t/.8));g.save();g.translate(1010+x,935);g.scale(2.3,2.3);P.noodles(g,{t});g.restore();};
// a sewing machine on its small table
P.maykhau=(c,o={})=>{const r=o.run?1:0,t=o.t||0,k=(w,col)=>{c.lineWidth=w*2;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();};c.lineJoin='round';for(const x of[-76,76]){c.beginPath();c.rect(x-6,-112,12,112);k(5,'#7c8794');}c.beginPath();c.roundRect(-104,-126,208,18,6);k(5.5,'#e0b27c');c.beginPath();c.roundRect(-46,-226,118,26,12);k(5,'#fffdf5');c.beginPath();c.roundRect(40,-212,32,86,7);k(5,'#fffdf5');c.beginPath();c.roundRect(-46,-214,22,38,5);k(5,'#fffdf5');c.beginPath();c.moveTo(-35,-176);c.lineTo(-35,-142+r*Math.sin(t*38)*7);c.lineWidth=5;c.stroke();c.save();c.translate(82,-206);c.rotate(r*t*9);c.beginPath();c.arc(0,0,14,0,7);k(4,'#e8503a');c.restore();c.save();c.translate(-30,-132);c.scale(.62,.42);P.aobo(c,{crumple:1});c.restore();};
P.xaphong=c=>{c.beginPath();c.roundRect(-34,-88,68,88,5);c.lineWidth=11;c.strokeStyle=OUT;c.stroke();c.fillStyle='#5aa9e6';c.fill();c.fillStyle='#fff';c.beginPath();c.arc(0,-46,25,0,7);c.fill();c.fillStyle='#e8503a';c.font="800 17px 'Baloo 2'";c.textAlign='center';c.fillText('XÀ',0,-48);c.fillText('PHÒNG',0,-32);};
P.namtay=c=>{for(const[s,sl,sk]of[[1,'#8fd0f0','#fff6e6'],[-1,'#fff1e3','#fff1e3']]){c.lineCap='round';c.beginPath();c.moveTo(s*62,16);c.quadraticCurveTo(s*34,-12,s*7,0);c.lineWidth=33;c.strokeStyle=OUT;c.stroke();c.lineWidth=22;c.strokeStyle=sl;c.stroke();c.beginPath();c.ellipse(s*5,0,16,14,0,0,7);c.lineWidth=10;c.strokeStyle=OUT;c.stroke();c.fillStyle=sk;c.fill();}for(const y of[-6,1,8]){c.beginPath();c.ellipse(4,y,9,4,0,0,7);c.lineWidth=4;c.stroke();c.fillStyle='#fff1e3';c.fill();}};
// Na's own teacher; Miss Thao teaches her brother
SPEC.co1={...SPEC.co,top:'#f3a6c0',top2:'#d97a9c',shoe:'#d97a9c',hair:'ponytail',hc:'#4a2f22',glasses:0};
export {cl,lerp,eo,back};
// a closed door and a hand that knocks at the given times
export const goCua=(at=[],mo)=>(g,t,T)=>{cua({mo})(g,t,T);const hit=at.reduce((m,q)=>Math.max(m,t>q-.12&&t<q+.12?1-Math.abs(t-q)/.12:0),0),vao=eo(t/.4)*(1-eo((t-(at[at.length-1]??9)-.35)/.4));g.save();g.translate(1010+(1-vao)*800+(1-hit)*70,560);g.rotate(-.12);g.lineJoin='round';g.lineWidth=20;g.strokeStyle=OUT;g.beginPath();g.roundRect(120,-70,1100,150,40);g.stroke();g.fillStyle='#ffc21f';g.fill();g.beginPath();g.ellipse(40,0,120,104,0,0,7);g.stroke();g.fillStyle='#fff6e6';g.fill();for(const y of[-58,-18,22,60]){g.beginPath();g.ellipse(-50,y,40,24,0,0,7);g.lineWidth=13;g.stroke();g.fill();}g.restore();};
P.bua=c=>{c.lineJoin='round';c.beginPath();c.roundRect(-6,-74,12,96,5);c.lineWidth=11;c.strokeStyle=OUT;c.stroke();c.fillStyle='#c98b52';c.fill();c.beginPath();c.roundRect(-34,-92,68,28,7);c.stroke();c.fillStyle='#9aa7b2';c.fill();};
// Đẩy máy chậm vào hình minh họa phẳng, để hình không đứng im khi câu nói dài.
export const tien=(f,a=.07)=>(g,t,T,o)=>{const k=1+a*t/T;g.translate(960,540);g.scale(k,k);g.translate(-960,-540);f(g,t,T,o);};
// Nhìn từ sau lưng: che mặt bằng gáy (Tuấn ít tóc nên gáy màu da, Na thì tóc phủ kín).
export const sau={look:[0,0],turn:0,mouth:'flat',talk:0,onHead:(c,S)=>{const b=S.hair==='tuft';c.beginPath();c.ellipse(0,S.hh*.02,S.hw*.965,S.hh*.965,0,0,7);c.fillStyle=b?S.skin:S.hc;c.fill();c.lineCap='round';c.lineWidth=4.5;c.beginPath();if(b){c.strokeStyle='rgba(120,70,60,.35)';c.moveTo(-26,S.hh*.72);c.quadraticCurveTo(0,S.hh*.82,26,S.hh*.72);}else{c.strokeStyle='rgba(255,236,214,.55)';c.moveTo(0,-S.hh*.9);c.quadraticCurveTo(7,0,0,S.hh*.8);}c.stroke();}};
// Lớp một, hai anh em dính lưng: máy đặt phía bảng thấy mặt Tuấn, máy đặt cuối lớp thấy mặt Na.
export const nB=(p={},o={})=>C('na',.12,2.24,{noLegs:1,...sau,...p},{y:.42,...o});
export const yB=(p={},o={})=>C('you',-.26,1.96,{noLegs:1,...sau,...p},{y:.24,...o}),nR=(p={},o={})=>C('na',.12,2.24,{noLegs:1,...p},{y:.42,...o});
export const tuLop=sc=>{const g=new Group();box(g,1.35,1.75,.5,'#5b8f8a',0,.88,0,{rad:.03});for(const x of[-.33,.33]){box(g,.6,1.58,.03,'#74ada7',x,.9,-.26);sph(g,.035,'#ffd84d',x+(x<0?.22:-.22),.95,-.3);}sph(g,.2,'#6fb7e8',-.35,2.0,0);cyl(g,.1,.14,.08,'#8a5a34',-.35,1.78,0);box(g,.5,.2,.34,'#e8b45a',.32,1.86,0);cyl(g,.022,.022,1.5,'#c98b52',.86,.86,-.12,{r:[0,0,.1]});box(g,.3,.22,.09,'#ffd27a',.92,.13,-.12);g.position.set(.95,0,4.68);sc.add(g);return g;};
// Khung cửa hẹp chắn phía trước ông bà.
export const khungCua=(sc,x=.4,z=-.9)=>{const g=new Group();for(const s of[-1,1]){box(g,2.6,3,.07,'#b9ddc4',s*1.82,1.5,0,{rad:.005});box(g,.12,2.1,.14,'#fffaf0',s*.5,1.05,.02);}box(g,1.12,.13,.14,'#fffaf0',0,2.12,.02);box(g,1.1,.9,.07,'#b9ddc4',0,2.6,0,{rad:.005});plane(g,1.1,2.2,'#6d5a86',0,1.1,-.6);g.position.set(x,0,z);sc.add(g);return g;};
// Ngoài cửa nhà vệ sinh; tayTrong: tay phải thò qua khe cửa.
export const WC=(p={},o={},e={})=>{const tr=o.tayTrong??1;const{tayTrong,...r}=o;return{set:'dem',night:1,cam:[-.35,1.12,2.1,.12,.93,-1.3,42],ents:[C('youpj',.0,-1.29,{...(tr?{handR:tay('youpj',0,0,'R',.52,.62),bendR:-.35,frontR:1}:{}),...p},e)],...r};};
export const cuaWC=(o={})=>WC({mood:'worry',mouth:'flat',look:[.8,.1],turn:.3},{cam:[.1,1.0,.35,.5,.92,-1.3,38],blur:2,...o});
// Trứng rán: miếng, đĩa, bảng tính
P.trung=c=>{c.beginPath();c.roundRect(-22,-13,44,26,10);c.lineWidth=9;c.strokeStyle=OUT;c.stroke();c.fillStyle='#ffd24a';c.fill();c.fillStyle='#fff0a8';c.fillRect(-14,-7,20,5);c.fillStyle='#6fb24a';for(const[x,y]of[[-10,5],[4,6],[13,-2]])c.fillRect(x,y,5,4);};
P.dtrung=(c,o={})=>{P.plate(c,{n:0});for(let i=0;i<(o.n??6);i++){c.save();c.translate(-40+(i%4)*27,-16-Math.floor(i/4)*17);c.rotate((i%3-1)*.2);P.trung(c);c.restore();}};
const dua=(d,tr)=>c=>{c.scale(d,1);P.sticks(c);if(tr){c.save();c.translate(-41,-42);c.rotate(-.5);c.scale(.9,.9);P.trung(c);c.restore();}};
// Mâm cơm tối: M(t) là chỗ hai tay dính nhau, d hướng đũa (1 về phía Tuấn, -1 về phía Na)
export const mam=(M,a={},b={},o={})=>{const xa=-.2,xb=.46,h=t=>typeof M==='function'?M(t):M,d=o.d??1,q=(t,k)=>typeof k==='function'?k(t):k;return[
 C('ong',-1.36,-.66,{noLegs:1,mood:'neutral',mouth:'smallsmile',look:[.6,.3],...o.ong},{y:.02}),C('ba',-.82,-.62,{noLegs:1,mood:'happy',mouth:'smile',look:[.5,.2],...o.ba},{y:.1}),
 C('you',xa,-.6,{noLegs:1,frontR:1,bendR:-.5},{y:.32,a:t=>{const m=h(t);return{p:{handR:tay('you',xa,.32,'R',m[0],m[1]),holdR:q(t,d)>0?dua(1,q(t,o.tr)):undefined,...q(t,a)}};}}),
 C('na',xb,-.58,{noLegs:1,frontL:1,bendL:.5},{y:.54,a:t=>{const m=h(t);return{p:{handL:tay('na',xb,.54,'L',m[0]+.05,m[1]-.02),holdL:q(t,d)<0?dua(-1,q(t,o.tr)):undefined,...q(t,b)}};}}),
 C('me',1.22,-.66,{noLegs:1,mood:'tender',mouth:'smile',look:[-.7,.3],...o.me},{y:.02}),
 X('bowl',-1.2,.82,.2,.62,{}),X('bowl',-.72,.82,.2,.62,{}),X('dtrung',.12,.82,.42,.8,{n:o.n??6}),X('greens',-.45,.82,.55,.62),X('bowl',.72,.82,.3,.6,{}),X('bowl',1.12,.82,.2,.6,{})];};
export const MAM={set:'home',night:1,cam:[.1,1.45,3.1,-.02,1.05,-.4,44]};
export const demTrung=(g,t,T)=>{paperBg(g,'#ffe9b8','#ffcf7d');for(const[x,c,n,ten]of[[480,'you',2,'Tuấn'],[1440,'na',7,'Na']]){g.save();g.beginPath();g.rect(x-480,0,960,1080);g.clip();g.save();g.translate(x,1130);g.scale(1.75,1.75);drawChar(g,c,{noLegs:1,talk:0,mood:c==='na'?'happy':'deadpan',mouth:c==='na'?'smile':'flat',look:[c==='na'?0:.8,-.7]},t);g.restore();
  for(let i=0;i<n;i++){const t0=.25+(c==='na'?i*.2:.9+i*.5),u=back((t-t0)/.2);if(t<t0)continue;g.save();g.translate(x+(i%4-(Math.min(n-Math.floor(i/4)*4,4)-1)/2)*170,190+Math.floor(i/4)*150);g.rotate((i%3-1)*.12);g.scale(u*3.1,u*3.1);P.trung(g);g.restore();}g.restore();}
 g.fillStyle=OUT;g.fillRect(951,0,18,1080);};
// Tờ lịch bếp: ngày bố về khoanh đỏ, những ngày đã qua gạch bút chì. o.dem: gạch lần lượt
export const lich=(o={})=>(g,t,T)=>{paperBg(g,'#f7d58c','#e9b96a');g.save();g.translate(960,560);g.rotate(-.012);g.beginPath();g.roundRect(-620,-500,1240,1000,26);g.lineWidth=22;g.strokeStyle=OUT;g.stroke();g.fillStyle='#fffdf4';g.fill();g.fillStyle='#e8503a';g.beginPath();g.roundRect(-620,-500,1240,150,[26,26,0,0]);g.fill();txt(g,'LỊCH NHÀ MÌNH',0,-394,100,'#fff');
 ['T2','T3','T4','T5','T6','T7','CN'].forEach((s,i)=>txt(g,s,-510+i*170,-268,58,i===6?'#e8503a':'#8a7f98'));
 for(let d=1;d<=31;d++){const x=-510+((d-1)%7)*170,y=-160+Math.floor((d-1)/7)*148;txt(g,String(d),x,y+22,86,(d-1)%7===6?'#e8503a':OUT,HAND);const t0=o.dem?.1+(d-1)*Math.min(.12,(T-.6)/16):-1;if(d<=(o.den||14)&&t>t0){g.save();g.globalAlpha=o.dem?1:.6;g.lineWidth=o.dem?13:8;g.lineCap='round';g.strokeStyle=o.dem?'#6b6880':'#9b96aa';g.beginPath();g.moveTo(x-40,y+36);g.lineTo(x+40,y-40);g.stroke();g.restore();}}
 const u=o.dem?1:cl((t-.7)/.7);if(u>0){g.beginPath();g.ellipse(-510+5*170,-160+3*148-6,82,64,-.15,-1.2,-1.2+6.6*u);g.lineWidth=17+(o.dem?Math.sin(t*6)*2:0);g.lineCap='round';g.strokeStyle='#e3342b';g.stroke();}g.restore();};
// Vách lán của bố: vạch bút chì đếm ngày, bố đang vạch thêm một nét
export const vachDem=(g,t,T,x)=>{paperBg(g,'#8d8590','#625b6c');g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<60;i++)g.fillRect((i*331)%1920,(i*197)%1080,60+(i%4)*30,5);const L=g.createRadialGradient(700,380,60,700,420,1000);L.addColorStop(0,'rgba(255,214,130,.55)');L.addColorStop(1,'rgba(30,18,60,.35)');g.fillStyle=L;g.fillRect(0,0,1920,1080);
 const net=(a,b,c,d,u=1)=>{g.beginPath();g.moveTo(a,b);g.lineTo(a+(c-a)*u,b+(d-b)*u);g.stroke();};g.lineCap='round';g.lineWidth=11;g.strokeStyle='#2f2a3a';for(let i=0;i<17;i++){const X=150+(i%5)*225,Y=130+Math.floor(i/5)*215,last=i===16;for(let k=0;k<(last?3:4);k++){const u=last&&k===2?cl((t-.5)/.35):1;if(u)net(X+k*36+Math.sin(i*3+k)*4,Y,X+k*36+Math.sin(i+k)*5,Y+140,u);}if(!last)net(X-26,Y+112,X+136,Y+30);}
 g.save();g.translate(1500,1330);g.scale(2.7,2.7);const v=eo(cl((t-.5)/.35));drawChar(g,'bo',{noLegs:1,talk:x.talkAt('bo',x.time),mood:'tender',mouth:'smallsmile',tear:.5,turn:-.35,look:[-.8,.1],...mayDinh(1),handL:[-250,-60+v*50],frontL:1,bendL:-.2,holdL:c=>{c.rotate(.5);c.fillStyle='#ffc21f';c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.rect(-5,-44,10,52);c.stroke();c.fill();c.fillStyle=OUT;c.beginPath();c.moveTo(-5,-44);c.lineTo(0,-58);c.lineTo(5,-44);c.fill();}},t);g.restore();};
// Phòng trọ xa nhà, một mình với cái điện thoại
export const phongTro=(o={})=>(g,t,T,x)=>{paperBg(g,'#2b2f57','#171a38');g.fillStyle='#10122b';g.fillRect(0,880,1920,200);g.fillStyle='#0d1636';g.fillRect(230,130,520,430);g.save();g.beginPath();g.rect(230,130,520,430);g.clip();for(let i=0;i<9;i++){const h=140+(i*83)%210,X=230+i*62;g.fillStyle=i%2?'#1f2b5c':'#26356e';g.fillRect(X,560-h,58,h);for(let k=0;k<8;k++)if((i*5+k*3)%4){g.fillStyle=(i+k)%3?'#ffd98a':'#ffb25c';g.globalAlpha=.55+.4*Math.sin(t*.8+i*2+k);g.fillRect(X+10+(k%2)*24,575-h+Math.floor(k/2)*36,13,17);g.globalAlpha=1;}}g.restore();g.lineWidth=22;g.strokeStyle='#4a5288';g.strokeRect(230,130,520,430);g.lineWidth=10;g.beginPath();g.moveTo(490,130);g.lineTo(490,560);g.stroke();
 g.lineWidth=14;g.strokeStyle=OUT;g.beginPath();g.roundRect(880,790,900,120,30);g.stroke();g.fillStyle='#4d5a9a';g.fill();g.beginPath();g.roundRect(1590,740,170,90,30);g.stroke();g.fillStyle='#8f9ad6';g.fill();g.save();g.translate(330,905);g.scale(2,2);P.noodles(g,{t});g.restore();
 const on=o.nghe?1:cl((t-.45)/.12),rung=o.nghe?0:on*Math.sin(t*60)*4;const G=g.createRadialGradient(1230,650,20,1230,650,520);G.addColorStop(0,`rgba(190,225,255,${.5*on})`);G.addColorStop(1,'rgba(190,225,255,0)');g.fillStyle=G;g.fillRect(600,0,1320,1080);
 g.save();g.translate(1230,1010);g.scale(1.75,1.75);const ph=c=>{c.rotate(.1);c.scale(.62,.62);P.phone(c,{col:on?'#bfeaff':'#2b2b38'});};drawChar(g,'khach',o.nghe?{noLegs:1,talk:0,mood:'tender',mouth:'smile',tear:.7,look:[-.3,.2],...nghe('khach',1)}:{noLegs:1,talk:0,mood:on?'open':'tired',mouth:'flat',look:[.4,1],handR:[-8,14],frontR:1,holdR:ph},t);g.restore();
 if(!o.nghe&&on){const s=back((t-.45)/.25);g.save();g.translate(1600+rung,330);g.scale(s,s);g.beginPath();g.roundRect(-190,-80,380,160,44);g.moveTo(-120,76);g.lineTo(-210,170);g.lineTo(-50,76);g.lineWidth=18;g.strokeStyle=OUT;g.stroke();g.fillStyle='#fff';g.fill();txt(g,'Mẹ gọi',0,30,88,'#e8503a');g.restore();}};
// Cái bàn con để điện thoại
P.banmay=(c,o={})=>{c.lineJoin='round';for(const x of[-44,44]){c.beginPath();c.rect(x-6,-120,12,120);c.lineWidth=11;c.strokeStyle=OUT;c.stroke();c.fillStyle='#a9642f';c.fill();}c.beginPath();c.roundRect(-72,-136,144,20,7);c.lineWidth=11;c.stroke();c.fillStyle='#d68c4e';c.fill();c.save();c.translate(0+(o.run?Math.sin((o.t||0)*50)*1.2:0),-176);c.rotate(-.12);c.scale(.62,.62);P.phone(c,{col:'#8fe0a6'});c.restore();if(o.song)for(let i=0;i<3;i++){const u=((o.t||0)*.9+i/3)%1;c.globalAlpha=1-u;c.beginPath();c.arc(0,-176,34+u*52,-2.5,-.64);c.lineWidth=7;c.strokeStyle='#fff';c.stroke();c.globalAlpha=1;}};
// Lấp lánh dầu ăn
export const bong=(q)=>(g,t)=>{q.forEach(([x,y,r],i)=>{const k=Math.max(0,Math.sin(t*3.2+i*1.9))*r;if(k<2)return;g.save();g.translate(x,y);g.rotate(.2);g.beginPath();for(let j=0;j<8;j++){const a=j*Math.PI/4,R=j%2?k*.22:k;g.lineTo(Math.cos(a)*R,Math.sin(a)*R);}g.closePath();g.fillStyle='#fffbe0';g.strokeStyle='rgba(43,23,64,.5)';g.lineWidth=4;g.stroke();g.fill();g.restore();});};
// chữ nhỏ bay ra từ một chỗ trên hình (tiếng ngáy, tiếng gọi)
export const chu=(ds,x,y,o={})=>(g,t)=>{ds.forEach((s,i)=>{const t0=(o.t0||0)+i*(o.cach||.55),u=(t-t0)/(o.dai||1.5);if(u<0||u>1)return;g.save();g.globalAlpha=Math.min(1,(1-u)*2.2);g.translate(x+(o.dx||-1)*u*190+Math.sin(u*7+i)*16,y-u*170);g.rotate((o.dx||-1)*.12);const k=.7+u*.6;g.scale(k,k);g.lineJoin='round';g.font="800 96px 'Baloo 2'";g.textAlign='center';g.lineWidth=20;g.strokeStyle=OUT;g.strokeText(s,0,0);g.fillStyle=o.mau||'#fff';g.fillText(s,0,0);g.restore();});};
// Mùa cái áo: một ngón tay vẫn dính, Na ôm áo bằng tay kia
export const up1=(k=.8,dy=-20)=>({handR:[-26,0],bendR:-1.4,frontR:1,holdR:c=>{c.translate(0,dy);c.scale(k,k);P.aobo(c,{crumple:1});}});
export const upT=(k=.85,dy=-14)=>({handL:[28,2],bendL:1.4,frontL:1,holdL:c=>{c.translate(0,dy);c.scale(k,k);P.aobo(c,{crumple:1});}});
export const omT=(o={})=>({handL:[18,30],bendL:1.4,frontL:1,holdL:c=>{c.translate(o.dx??4,o.dy??4);c.scale(.72,.72);P.aobo(c,{crumple:1});}});
export const cap=(a={},b={},o={})=>doi(-.02,.48,.8,.5,a,b,o);
