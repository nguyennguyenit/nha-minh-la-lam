// Staging helpers shared by every episode. Each episode's cut list imports what it needs from here.
import {OUT,rr} from '/characters.js';
import {P} from '/props.js';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,u)=>a+(b-a)*u;
const eo=u=>1-Math.pow(1-cl(u),3),io=u=>{u=cl(u);return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;};
const back=u=>{u=cl(u);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2);};
const rise=(t,t0,a,b,d=.55)=>lerp(a,b,back((t-t0)/d))+(t>t0+d||a>0?Math.sin(t*2.4)*.025:0);
const C=(c,x,z,p={},o={})=>({c,x,z,p,...o});
const X=(prop,x,y,z,k=1,o={},e={})=>({prop,x,y,z,k,o,...e});
const h=(n,o)=>c=>P[n](c,o||{});
// ---- overlay graphics
const boom=(txt,x,y,sz=150,t0=0,col='#ffe14d',rot=-.06)=>(g,t)=>{const u=t-t0;if(u<0)return;const s=back(u/.22);g.translate(x,y);g.rotate(rot+Math.sin(u*9)*.012);g.scale(s,s);g.font=`800 ${sz}px 'Baloo 2'`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=OUT;g.lineWidth=sz*.2;g.strokeText(txt,0,sz*.05);g.strokeStyle='#fff';g.lineWidth=sz*.08;g.strokeText(txt,0,0);g.fillStyle=col;g.fillText(txt,0,0);};
const rays=(col='rgba(255,255,255,.35)',n=26,r0=430)=>(g,t)=>{g.translate(960,540);g.fillStyle=col;const f=Math.floor(t*14);for(let i=0;i<n;i++){const a=i/n*6.283+((f*7+i*13)%10)*.012,w=.012+((f+i*5)%4)*.006,r=r0+((f*31+i*47)%120);g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r*.75);g.lineTo(Math.cos(a-w)*1300,Math.sin(a-w)*1300);g.lineTo(Math.cos(a+w)*1300,Math.sin(a+w)*1300);g.fill();}};
const speed=(dir=1,n=26)=>(g,t)=>{g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<n;i++){const x=(i*397)%1920,l=160+(i*83)%260,y=(((i*211)+t*2600*dir)%1500+1500)%1500-300;if(Math.abs(x-960)<230)continue;g.beginPath();g.roundRect(x,y,5+(i%3)*2,l,4);g.fill();}};
const flash=(c='#fff',d=.18)=>(g,t)=>{g.globalAlpha=cl(1-t/d);g.fillStyle=c;g.fillRect(0,0,1920,1080);};
const fade=(a,b,T0)=>(g,t,T)=>{const u=T0==='in'?1-cl(t/b):cl((t-(T-b))/b);g.globalAlpha=u;g.fillStyle='#160c26';g.fillRect(0,0,1920,1080);};
const dark=(k)=>(g,t)=>{const q=g.createRadialGradient(960,560,260,960,560,1150);q.addColorStop(0,'rgba(24,8,60,0)');q.addColorStop(1,`rgba(24,8,60,${k*cl(t/.3)})`);g.fillStyle=q;g.fillRect(0,0,1920,1080);};
const bubble=(txt,x,y,t0,w=520,tail=-1)=>(g,t)=>{const s=back((t-t0)/.25);if(t<t0)return;g.translate(x,y);g.scale(s,s);g.beginPath();g.roundRect(-w/2,-62,w,124,46);g.moveTo(tail*60,58);g.lineTo(tail*130,118);g.lineTo(tail*10,58);g.lineWidth=16;g.strokeStyle=OUT;g.lineJoin='round';g.stroke();g.fillStyle='#fff';g.fill();g.fillStyle=OUT;g.font="800 54px 'Baloo 2'";g.textAlign='center';g.textBaseline='middle';g.fillText(txt,0,6);};
// ---- shared staging
const kids=(o={})=>[['k1',-3.25,1.25],['k2',-2.5,1.25],['k3',2.55,1.25],['bao',.35,1.25],['k4',3.3,1.25],['k3',-.4,2.7],['k2',.45,2.7],['k4',-2.9,2.7],['k1',2.9,2.7]].map(([c,x,z],i)=>C(c,x,z,{noLegs:1,look:[0,0],...o,phase:i},{y:.1,mute:1}));
const up={look:[0,-1.2],mood:'open',mouth:'o',tilt:-.05};
const cowl={hair:0};
const night={night:1,set:'home'};
// Mum's free hand stays hooked under the far edge of the table while she floats at height y
const hold=y=>[-14,(.823+y-.76)*215];
const table=[X('plate',-.02,.82,.45,.78,{n:2}),X('greens',.62,.82,.5,.72)];
const bowls=(a=0,b=0,m=0)=>[X('bowl',-.95,.82,.4,.72,{meat:a}),X('bowl',.98,.82,.4,.72,{meat:b}),X('bowl',.1,.82,-.02,.66,{meat:m})];
const crowd=()=>Array.from({length:16},(_,i)=>C(['k1','k2','k3','k4'][(i*7)%4],-4.9+(i%8)*1.4,-5-(i>7?.8:0),{noLegs:0,mood:i%3?'yell':'grin',handL:[-30,-95+Math.sin(i)*20],handR:[28,-95],modeL:'open',modeR:'open'},{y:.42+(i>7?.42:0),mute:1,a:t=>({y:.42+(i>7?.42:0)+Math.abs(Math.sin(t*7+i))*.09})}));
const teams=[C('o1',2.2,-.9,{mood:'smug'}),C('o2',3.3,.6,{mood:'deadpan'})];
const cups={handL:[-12,-34],handR:[12,-34],frontL:1,frontR:1,bendL:-1.3,bendR:1.3};
const cross={handL:[52,34],handR:[-52,40],frontL:1,frontR:1};
const hips={handL:[-2,44],handR:[2,44],bendL:2.1,bendR:-2.1};
const clipHand=(n,o,x)=>({holdR:h(n,o),handR:x});
const armsUp={handL:[-64,-66],handR:[64,-66],modeL:'open',modeR:'open'};
const meFloat=(y,p={},o={})=>C('me',.05,-.62,{float:.45,...p},{y,...o});
const sit=(c,x,p,o={})=>C(c,x,-.62,{noLegs:1,...p},{y:c==='na'?.54:.32,seat:1,...o});
const T8={yhigh:300};
const HH={you:.98,youpj:.98,youteam:.98,na:.69,me:1.19,bo:1.22,mc:1.21,bs:1.2,co:1.22,bao:.96,ba:1.16,ong:1.24};
// close-up on one puppet's face; y = height of the feet
const cu=(set,c,x,z,y,p,o={})=>{const H=y+(o.hh??HH[c]);return{set,cam:[x+(o.dx??.18),H+(o.dy??.05),z+(o.d??1.75),x+(o.lx??0),H,z,o.f??28],...(o.push?{cam2:[x+(o.dx??.18)*.6,H+(o.dy??.05)*.6,z+(o.d??1.75)-o.push,x+(o.lx??0),H,z,o.f??28],ease:'lin'}:{}),blur:o.b??4,ents:[C(c,x,z,p,{y,a:o.a}),...(o.more||[])],...(o.night?{night:1}:{}),...(o.s||{})};};
const walk=(t,s=7)=>({footL:[-18+Math.sin(t*s)*16,-4-Math.max(0,Math.cos(t*s))*12],footR:[18-Math.sin(t*s)*16,-4-Math.max(0,-Math.cos(t*s))*12]});
const step=(t,s=7)=>Math.abs(Math.sin(t*s))*.04;
const bob=(y,a=.04,s=2)=>t=>({y:y+Math.sin(t*s)*a});
const rope=(a,b,sag=.1)=>(g,t,T,time,proj)=>{const A=proj(...(typeof a==='function'?a(t,T):a)),B=proj(...(typeof b==='function'?b(t,T):b)),w=A.s*.022;const s=(typeof sag==='function'?sag(t):sag)*A.s;g.lineCap='round';for(const[k,c]of[[w+9,OUT],[w,'#e9c48a']]){g.beginPath();g.moveTo(A.x,A.y);g.quadraticCurveTo((A.x+B.x)/2,(A.y+B.y)/2+s,B.x,B.y);g.lineWidth=k;g.strokeStyle=c;g.stroke();}};
const notes=(x,y)=>(g,t)=>{g.font="800 90px 'Baloo 2'";g.lineJoin='round';for(let i=0;i<6;i++){const u=(t*.8+i/6)%1;g.save();g.globalAlpha=1-u;g.translate(x+Math.sin(i*2.1)*330*(.4+u),y-u*330);g.rotate(Math.sin(t*5+i)*.3);g.strokeStyle=OUT;g.lineWidth=16;g.strokeText('♪♫'[i%2],0,0);g.fillStyle=['#ffe14d','#ff8fb3','#8fdcff'][i%3];g.fillText('♪♫'[i%2],0,0);g.restore();}};
const foam=(x,y,k=1)=>(g,t)=>{g.fillStyle='#fff';g.strokeStyle=OUT;g.lineWidth=5;for(let i=0;i<7;i++){const u=(t*.9+i/7)%1;g.globalAlpha=1-u*.7;g.beginPath();g.arc(x+Math.sin(i*2.4)*60*k+Math.sin(t*3+i)*8,y+u*u*520,(8+(i%3)*6)*k,0,7);g.fill();g.stroke();}};
const debris=(g,t)=>{for(let i=0;i<16;i++){const a=i*2.4,v=420+(i*97)%420,x=960+Math.cos(a)*v*t*1.6,y=640+Math.sin(a)*v*t*1.1+t*t*900;g.save();g.translate(x,y);g.rotate(t*6+i);g.fillStyle=['#7d4fd6','#4b2f8f','#ffd45c'][i%3];g.strokeStyle=OUT;g.lineWidth=8;g.beginPath();g.rect(-40-(i%3)*14,-18,80+(i%3)*28,36);g.stroke();g.fill();g.restore();}};
const lightning=(at=.1)=>(g,t)=>{const k=[at,at+.16].reduce((m,q)=>Math.max(m,t>=q?Math.exp(-(t-q)*13):0),0);g.globalAlpha=k*.85;g.fillStyle='#e8f0ff';g.fillRect(0,0,1920,1080);};
const lie=(y)=>({y});
// a phone held sideways: everything inside the frame is the live picture
const phoneFrame=(name)=>(g,t)=>{g.beginPath();g.rect(-20,-20,1960,1120);g.roundRect(170,90,1580,900,70);g.fillStyle='#2b2b38';g.fill('evenodd');g.beginPath();g.roundRect(170,90,1580,900,70);g.lineWidth=12;g.strokeStyle=OUT;g.stroke();g.beginPath();g.arc(90,540,16,0,7);g.fillStyle='#55556a';g.fill();g.beginPath();g.roundRect(215,130,330,84,42);g.fillStyle='rgba(20,14,36,.55)';g.fill();g.font="800 48px 'Baloo 2'";g.fillStyle='#fff';g.textAlign='center';g.fillText(name,380,188);for(const[x,c]of[[880,'#5a5a70'],[1040,'#e8412f']]){g.beginPath();g.arc(x,905,50,0,7);g.fillStyle=c;g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke();}g.lineCap='round';g.lineWidth=13;g.strokeStyle='#fff';g.beginPath();g.moveTo(1018,905);g.lineTo(1062,905);g.stroke();g.beginPath();g.roundRect(870,874,20,36,10);g.fillStyle='#fff';g.fill();g.lineWidth=6;g.beginPath();g.arc(880,898,20,.2,2.94);g.moveTo(880,918);g.lineTo(880,930);g.stroke();};
const dadCall=(y0,y1,p,o={})=>({set:'dorm',night:1,blur:3,nopop:1,still:1,cam:[.28,1.34+y0,1.35,.18,1.32+y0,-.5,37],cam2:[.28,1.34+y1,1.35,.18,1.32+y1,-.5,37],ease:'lin',ents:[C('bo',.2,-.5,{handR:[50,30],...p},{noShadow:1,a:(t,T)=>({y:lerp(y0,y1,cl(t/T)),...(o.a?o.a(t,T):{})})})],fx:[phoneFrame('Bố ♥'),...(o.fx||[])],sfx:o.sfx||[]});
const phoneUp={handR:[20,-10],frontR:1,holdR:h('phone')};
const bag={handR:[14,66],holdR:c=>{c.translate(0,108);P.bag(c);}};
const pack=(b=1)=>({holdL:null});
// lying in bed: the bed group rises together with the sleeper
const bedAt=f=>(u,t,T)=>{u.bed.position.y=typeof f==='function'?f(t,T):f;};
const sleeper=(f,p={})=>[C('youpj',-1.42,-1.42,{rot:-1.5,mood:'closed',...p},{noShadow:1,a:(t,T)=>({y:.3+(typeof f==='function'?f(t,T):f)})}),X('blanket',-1.08,.66,-1.05,1.0,{},{over:1,a:(t,T)=>({y:.66+(typeof f==='function'?f(t,T):f),o:{t}})})];
// two on the bed under one blanket
const onBed=(a,b)=>[C('youpj',-1.05,-1.25,{noLegs:1,...a},{y:.34}),C('na',-1.72,-1.2,{noLegs:1,...b},{y:.46}),X('blanket',-1.35,.62,-.92,1.15,{},{over:1,a:t=>({o:{t}})})];
const deskKid=(p,o={})=>C('you',.35,-1.35,{noLegs:1,...p},{y:.1,...o});
const hold2=(prop,o,dy=0,e=26,sh=30,k=1)=>({handL:[-e,34],handR:[e,34],bendL:1.6,bendR:-1.6,frontL:1,frontR:1,holdL:c=>{c.translate(sh+e,dy);c.scale(k,k);P[prop](c,o||{});},gripL:1});
const MIC={handR:[-14,18],frontR:1,holdR:c=>{c.rotate(-.25);P.mic(c);}};
const skyN={set:'sky',night:1};
const mumSky=(p={},o={})=>C('me',-.55,0,{float:.5,mood:'tired',mouth:'flat',...p},{a:bob(0,.05,1.7),...o});
const linked=(mp={},yp={},y=0)=>[C('me',-.55,0,{float:.45,turn:.35,look:[.7,.4],handR:[60,14],frontR:1,...mp},{a:t=>({y:y+Math.sin(t*1.6)*.04})}),C('you',.35,.02,{float:.5,turn:-.35,look:[-.7,-.4],handL:[-60,14],frontL:1,...yp},{a:t=>({y:y+.28+Math.sin(t*1.6)*.04})})];
const sofaKid=(p,y=0,a)=>C('you',1.25,-.72,{noLegs:y<.05?1:0,...p},{y:.42+y,...(a?{a}:{})});
const tvPic=(k)=>u=>u.tv(g=>{g.fillStyle='#4b2f8f';g.fillRect(0,0,700,420);g.fillStyle='#ffd45c';g.fillRect(0,350,700,70);g.fillStyle='#2b1740';g.font="800 46px 'Baloo 2'";g.textAlign='center';g.fillText('CẬU BÉ BIẾT BAY',350,402);g.save();g.translate(350,430);g.scale(1.55,1.55);g.beginPath();g.arc(0,-150,60,0,7);g.fillStyle='#fff6e6';g.fill();g.lineWidth=7;g.strokeStyle=OUT;g.stroke();g.beginPath();g.arc(-20,-150,8,0,7);g.arc(20,-150,8,0,7);g.fillStyle=OUT;g.fill();g.beginPath();g.moveTo(-14,-120);g.quadraticCurveTo(0,-108,14,-120);g.stroke();g.beginPath();g.moveTo(-4,-208);g.quadraticCurveTo(-14,-240,14,-250);g.stroke();g.beginPath();g.roundRect(-44,-90,88,60,20);g.fillStyle='#ffc21f';g.fill();g.stroke();g.restore();});
const queue=[['ong',-1.6,.9],['k1',-.85,1.0],['o2',-.15,.95],['ba',.6,1.05],['k3',1.3,1],['chu',2.05,.95],['k4',2.75,1.05]];
// ordinary people on an ordinary street
const passers=(sp=.35)=>[['co',-3.2,.2,1],['chu',-1.7,.75,1],['ba',-.4,.15,-1],['bs',.95,.8,1],['mc',2.3,.2,-1],['ref',3.6,.7,-1],['k1',-2.4,1.25,1],['o1',1.7,1.3,-1]].map(([c,x,z,d],i)=>C(c,x,z,{mood:['neutral','happy','tired','neutral','smug','tired','happy','neutral'][i],turn:.45*d,look:[.6*d,0]},{mute:1,a:t=>({x:x+d*t*sp,y:step(t+i,5),p:walk(t+i*.4,5)})}));
// ---- flat inserts
function paperBg(g,c1,c2){const q=g.createLinearGradient(0,0,0,1080);q.addColorStop(0,c1);q.addColorStop(1,c2);g.fillStyle=q;g.fillRect(0,0,1920,1080);}
const txt=(g,s,x,y,z,c=OUT,f="'Baloo 2'",al='center')=>{g.font=`${f==="'Baloo 2'"?800:400} ${z}px ${f}`;g.textAlign=al;g.fillStyle=c;g.fillText(s,x,y);};
const HAND="'Patrick Hand'";
function hand(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.35);g.lineCap='round';for(const[w,c]of[[88,OUT],[66,'#fff6e6']]){g.beginPath();g.moveTo(0,0);g.lineTo(0,170);g.lineWidth=w;g.strokeStyle=c;g.stroke();}g.beginPath();g.ellipse(26,230,96,90,0,0,7);g.lineWidth=22;g.strokeStyle=OUT;g.stroke();g.fillStyle='#fff6e6';g.fill();g.beginPath();g.roundRect(-34,300,130,420,20);g.lineWidth=22;g.stroke();g.fillStyle='#ffc21f';g.fill();g.restore();}
function phoneShell(g,f){g.save();g.beginPath();g.roundRect(610,-60,700,1240,80);g.lineWidth=24;g.strokeStyle=OUT;g.stroke();g.fillStyle='#2b2b38';g.fill();g.beginPath();g.roundRect(645,20,630,1100,40);g.fillStyle='#fff';g.fill();g.clip();f();g.restore();}
export {cl,lerp,eo,io,back,rise,C,X,h,boom,rays,speed,flash,fade,dark,bubble,kids,up,cowl,night,hold,table,bowls,crowd,teams,cups,cross,hips,clipHand,armsUp,meFloat,sit,T8,HH,cu,walk,step,bob,rope,notes,foam,debris,lightning,lie,phoneFrame,dadCall,phoneUp,bag,pack,bedAt,sleeper,onBed,deskKid,hold2,MIC,skyN,mumSky,linked,sofaKid,tvPic,queue,passers,paperBg,txt,HAND,hand,phoneShell};
