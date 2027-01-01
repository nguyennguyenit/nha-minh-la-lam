// 2D vector puppets. Local units: feet at (0,0), y grows downward, 215 units = 1 metre.
export const OUT='#2b1740', LW=5.5;
const TAU=Math.PI*2;
export const SPEC={
 you:{LL:58,TH:74,hw:80,hh:74,skin:'#fff6e6',top:'#ffc21f',top2:'#f29a00',pants:'#3d6a8f',shoe:'#e8503a',type:'hoodie',hair:'tuft',hc:'#4a2b1c'},
 bao:{LL:56,TH:74,hw:76,hh:72,skin:'#ffe9d2',top:'#e8412f',top2:'#b92a1d',pants:'#37323f',shoe:'#f4f4f4',type:'jersey',num:'7',hair:'spiky',hc:'#8a2f16'},
 na:{LL:34,TH:54,hw:72,hh:66,skin:'#fff1e3',top:'#ff8fb3',top2:'#e4668f',pants:'#fff1e3',shoe:'#e4668f',type:'dress',hair:'pigtails',hc:'#5a3018',bare:1},
 me:{LL:90,TH:102,hw:72,hh:69,skin:'#fff0df',top:'#3fa39a',top2:'#2b7f78',pants:'#5b4a6b',shoe:'#ff9b6a',type:'blouse',hair:'bun',hc:'#3a2320'},
 co:{LL:92,TH:104,hw:70,hh:69,skin:'#fff0df',top:'#8d63c9',top2:'#6d46a6',pants:'#f4eefc',shoe:'#6d46a6',type:'aodai',hair:'topbun',hc:'#2c2233',glasses:1},
 ong:{LL:84,TH:100,hw:74,hh:70,skin:'#ffe9d6',top:'#8fb7e0',top2:'#6b95c4',pants:'#8fb7e0',shoe:'#a4633b',type:'pajama',hair:'old',hc:'#eceaf0'},
 ba:{LL:78,TH:92,hw:72,hh:68,skin:'#ffe9d6',top:'#b5476a',top2:'#8d2f4e',pants:'#4a3b52',shoe:'#7b4b34',type:'shirt',hair:'curly',hc:'#d9d5de',glasses:1},
 chu:{LL:90,TH:108,hw:74,hh:70,skin:'#ffe2c4',top:'#f7f7f2',top2:'#d5d8dc',pants:'#4b5563',shoe:'#38302e',type:'shirt',hair:'slick',hc:'#1f1a22',stache:1},
 ref:{LL:92,TH:104,hw:72,hh:68,skin:'#ffe9d2',top:'#f4f4f4',top2:'#d0d0d0',pants:'#2c2c35',shoe:'#2c2c35',type:'ref',hair:'cap',hc:'#23232b'},
 k1:{LL:56,TH:74,hw:76,hh:72,skin:'#fff2e2',top:'#fbfbf7',top2:'#d9dce2',pants:'#34507a',shoe:'#eee',type:'uniform',hair:'bob',hc:'#3a2418'},
 k2:{LL:56,TH:74,hw:78,hh:72,skin:'#ffe6cc',top:'#fbfbf7',top2:'#d9dce2',pants:'#34507a',shoe:'#eee',type:'uniform',hair:'bowl',hc:'#1f1b2b'},
 k3:{LL:56,TH:74,hw:74,hh:72,skin:'#fff2e2',top:'#fbfbf7',top2:'#d9dce2',pants:'#34507a',shoe:'#eee',type:'uniform',hair:'pigtails',hc:'#7a4420'},
 k4:{LL:56,TH:74,hw:80,hh:73,skin:'#ffeeda',top:'#fbfbf7',top2:'#d9dce2',pants:'#34507a',shoe:'#eee',type:'uniform',hair:'spiky',hc:'#33261f',glasses:1},
 o1:{LL:62,TH:80,hw:76,hh:72,skin:'#ffe6cc',top:'#3f73d8',top2:'#2a53a8',pants:'#223a70',shoe:'#fff',type:'jersey',num:'4',hair:'bowl',hc:'#2b2320'},
 o2:{LL:66,TH:82,hw:78,hh:74,skin:'#fff0df',top:'#3f73d8',top2:'#2a53a8',pants:'#223a70',shoe:'#fff',type:'jersey',num:'11',hair:'spiky',hc:'#5a3a1a'},
};
SPEC.youpj={...SPEC.you,top:'#8fd0f0',top2:'#5fa9d6',pants:'#8fd0f0',shoe:'#fff6e6',type:'pajama'};
SPEC.bo={LL:92,TH:108,hw:75,hh:71,skin:'#ffdcb8',top:'#5f8f6a',top2:'#41694b',pants:'#4a4f63',shoe:'#5a4030',type:'shirt',hair:'slick',hc:'#2b211d'};
SPEC.mc={LL:92,TH:108,hw:73,hh:70,skin:'#ffeeda',top:'#e23b6d',top2:'#a81f4b',pants:'#3a2340',shoe:'#23182b',type:'suit',hair:'slick',hc:'#8a4b1c'};
SPEC.bs={LL:90,TH:106,hw:73,hh:70,skin:'#ffeeda',top:'#fbfdff',top2:'#cfdbe6',pants:'#4f7f9f',shoe:'#e9eef4',type:'coat',hair:'bowl',hc:'#4b4650',glasses:1};
SPEC.youteam={...SPEC.you,top:'#e8412f',top2:'#b92a1d',type:'jersey',num:'10',pants:'#37323f'};
SPEC.youcape={...SPEC.you,cape:1};
SPEC.manh={LL:58,TH:76,hw:75,hh:71,skin:'#fff0df',top:'#fbfbf7',top2:'#d9dce2',pants:'#34507a',shoe:'#23182b',type:'uniform',badge:1,hair:'ponytail',hc:'#241b2e',band:'#e3342b',lash:1};
SPEC.tu={LL:80,TH:104,hw:78,hh:71,skin:'#ffe6cf',top:'#ff9d5c',top2:'#d96f2e',pants:'#ff9d5c',shoe:'#3f73d8',type:'floral',hair:'rollers',hc:'#3a2320',lash:1};
SPEC.ongn={LL:84,TH:102,hw:75,hh:70,skin:'#f1cda6',top:'#8f6142',top2:'#6b452c',pants:'#3f3a4a',shoe:'#4a3b34',type:'shirt',hair:'slick',hc:'#e9e6ee',stache:1,stacheC:'#e9e6ee',grey:1};
SPEC.ban={LL:76,TH:92,hw:72,hh:68,skin:'#fbe3cb',top:'#efe4c9',top2:'#b7a47e',pants:'#2f2838',shoe:'#7b4b34',type:'shirt',hair:'bun',hc:'#d3cfdb',grey:1};
SPEC.cau={LL:92,TH:106,hw:75,hh:71,skin:'#f3cda2',top:'#d8463c',top2:'#7d2320',pants:'#4f6f94',shoe:'#3f73d8',type:'caro',hair:'slick',cowlick:1,hc:'#2a1c1a'};
SPEC.vu={LL:80,TH:98,hw:73,hh:69,skin:'#f6d9bb',top:'#a99bd6',top2:'#7f70b3',pants:'#3f3a4a',shoe:'#7b4b34',type:'shirt',apron:1,hair:'bun',hc:'#8d8390',grey:1};
SPEC.hanh={LL:88,TH:98,hw:69,hh:68,skin:'#fbe0c6',top:'#7f9db8',top2:'#58748d',pants:'#4a4552',shoe:'#6b5a50',type:'shirt',hair:'ponytail',hc:'#3b2a28',tie:'#7f9db8',lash:1};
// Na as she grows in episode 2: na (6-9, scaled), na10 (10-11), nat (12-15), nal (20-22). Heights follow tall() in sets-khach.js
SPEC.na10={...SPEC.na,LL:54,TH:76,hw:74,hh:69};
SPEC.nat={...SPEC.na,LL:82,TH:96,hw:71,hh:68,hair:'ponytail',tie:'#e4668f',lash:1,hem:26};
SPEC.nal={...SPEC.na,LL:100,TH:108,hw:69,hh:68,hair:'topbun',hem:54,sleeve:1};
SPEC.youbad={...SPEC.you,cape:1,hair:'bad'};
// the barber's other customers: same haircut (…bad), then a cap over it (…cap)
// Mum's other workmate at the sewing workshop
SPEC.tho={LL:84,TH:98,hw:75,hh:70,skin:'#f8d9bb',top:'#d98a5b',top2:'#b0673c',pants:'#4a4552',shoe:'#6b5a50',type:'shirt',hair:'bob',hc:'#2a1d1b',lash:1};
SPEC.khach={LL:90,TH:104,hw:73,hh:70,skin:'#ffe2c4',top:'#7a9e5f',top2:'#597a42',pants:'#4a4552',shoe:'#5a4030',type:'shirt',hair:'slick',hc:'#3a2a20',glasses:1};
for(const[k,hc]of[['k2','#2f6fb5'],['k4','#3b9a6d'],['o2','#d97a2b'],['khach','#6a4f9e']]){SPEC[k+'bad']={...SPEC[k],cape:1,hair:'bad'};SPEC[k+'cap']={...SPEC[k],hair:'cap',hc};}
const MOOD={
 neutral:{lid:.34,brow:[0,0],mouth:'flat'}, deadpan:{lid:.5,brow:[0,0],mouth:'flat'},
 smug:{lid:.5,brow:[-5,-.12],mouth:'smirk'}, happy:{eye:'happy',brow:[-7,-.1],mouth:'smile'},
 grin:{lid:.12,brow:[-7,-.05],mouth:'grin'}, shock:{eye:'shock',brow:[-14,-.12],mouth:'o'},
 worry:{lid:.1,brow:[-7,-.38],mouth:'wobble'}, sad:{lid:.4,slant:-.35,brow:[-3,-.42],mouth:'frown'},
 angry:{lid:.36,slant:.4,brow:[5,.42],mouth:'frown'}, tired:{lid:.62,slant:-.2,brow:[0,-.25],mouth:'smallsmile'},
 tender:{lid:.2,slant:-.12,brow:[-6,-.28],mouth:'smallsmile'}, closed:{eye:'closed',brow:[0,-.15],mouth:'flat'},
 open:{lid:0,brow:[-6,0],mouth:'flat'}, suspicious:{lid:.6,brow:[5,.15],mouth:'flat'}, sweat:{lid:0,brow:[-9,-.3],mouth:'teeth',sweat:1},
 yell:{eye:'happy',brow:[-4,.1],mouth:'yell'}, evil:{lid:.45,slant:.3,brow:[2,.35],mouth:'grin'},
};
const st=(c,w,col=OUT)=>{c.lineWidth=w;c.strokeStyle=col;c.stroke();};
function fillOut(c,col,lw=LW){c.lineWidth=lw*2;c.strokeStyle=OUT;c.stroke();c.fillStyle=col;c.fill();}
function headPath(c,w,h){c.beginPath();c.moveTo(0,-h);c.bezierCurveTo(w*.66,-h,w*.98,-h*.5,w,h*.12);c.bezierCurveTo(w*1.01,h*.72,w*.55,h,0,h);c.bezierCurveTo(-w*.55,h,-w*1.01,h*.72,-w,h*.12);c.bezierCurveTo(-w*.98,-h*.5,-w*.66,-h,0,-h);c.closePath();}
export function rr(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r);}
function limb(c,a,k,b,w,col){c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...k,...b);st(c,w+LW*2);st(c,w,col);}
const qp=(a,k,b,t)=>[(1-t)**2*a[0]+2*t*(1-t)*k[0]+t*t*b[0],(1-t)**2*a[1]+2*t*(1-t)*k[1]+t*t*b[1]];
function shade(c,x,y,w,h){c.save();c.clip();const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'rgba(255,255,255,.22)');g.addColorStop(.35,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(60,20,80,0)');g.addColorStop(1,'rgba(60,20,80,.2)');c.fillStyle=g;c.fillRect(x,y,w,h);c.restore();}
function hand(c,x,y,skin,dir,mode,scale=1){c.save();c.translate(x,y);c.scale(dir*scale,scale);
 if(mode==='point'){c.beginPath();c.lineCap='round';c.moveTo(0,0);c.lineTo(0,-27);st(c,10+LW*2);st(c,10,skin);}
 if(mode==='thumb'){c.beginPath();c.lineCap='round';c.moveTo(-2,0);c.lineTo(-3,-20);st(c,10+LW*2);st(c,10,skin);}
 if(mode==='open'){for(const a of[-.75,-.25,.25,.75]){c.beginPath();c.lineCap='round';c.moveTo(0,0);c.lineTo(Math.sin(a)*21,-Math.cos(a)*21);st(c,8+LW*2);}
  for(const a of[-.75,-.25,.25,.75]){c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(a)*21,-Math.cos(a)*21);st(c,8,skin);}}
 if(mode==='grip'){c.beginPath();c.ellipse(0,0,16,15,0,0,TAU);fillOut(c,skin,LW*.9);for(const y of[-9,-3,3,9]){c.beginPath();c.ellipse(9,y,7.5,3.9,0,0,TAU);fillOut(c,skin,2.6);}c.restore();return;}
 c.beginPath();c.ellipse(0,0,13.5,12.5,0,0,TAU);fillOut(c,skin,LW*.9);
 if(mode!=='open'&&mode!=='point'){c.beginPath();c.moveTo(3,-4);c.lineTo(9,-3);c.moveTo(3,3);c.lineTo(9,4);st(c,2.6);}
 c.restore();}
function arm(c,S,sh,h,bend,o){
 const mx=(sh[0]+h[0])/2,my=(sh[1]+h[1])/2,dx=h[0]-sh[0],dy=h[1]-sh[1],L=Math.hypot(dx,dy)||1;
 const reach=S.TH*1.05,b=Math.max(4,Math.sqrt(Math.max(0,reach*reach-L*L))*.55)*bend,k=[mx-dy/L*b,my+dx/L*b];
 const w=S.TH*.27+3,wr=qp(sh,k,h,.84),short=!S.sleeve&&S.type==='dress'||S.type==='jersey'||S.type==='uniform'||S.type==='ref'||S.type==='caro';
 if(o.under)o.under(c,h);
 if(short){limb(c,sh,k,h,w*.72,S.skin);const m=.36,k2=[sh[0]+(k[0]-sh[0])*m,sh[1]+(k[1]-sh[1])*m];limb(c,sh,k2,qp(sh,k,h,m),w,S.type==='jersey'?S.top2:S.top);hand(c,h[0],h[1],S.skin,dx<0?-1:1,o.mode);}
 else{hand(c,h[0],h[1],S.skin,dx<0?-1:1,o.mode);const k2=[sh[0]+(k[0]-sh[0])*.84,sh[1]+(k[1]-sh[1])*.84];limb(c,sh,k2,wr,w,S.top);
  const e=qp(sh,k,h,.8);c.beginPath();c.lineCap='butt';const ax=wr[0]-e[0],ay=wr[1]-e[1],al=Math.hypot(ax,ay)||1;c.moveTo(e[0]-ay/al*w*.5,e[1]+ax/al*w*.5);c.lineTo(e[0]+ay/al*w*.5,e[1]-ax/al*w*.5);st(c,3,S.top2);}
 if(o.hold){c.save();c.translate(h[0],h[1]);o.hold(c);c.restore();if(o.grip)hand(c,h[0],h[1],S.skin,dx<0?-1:1);}
}
function hairBack(c,S,t,p){const w=S.hw,h=S.hh,H=S.hc;const sw=Math.sin(t*2.6)*.06+(p.hairSwing||0);
 if(S.hair==='pigtails')for(const s of[-1,1]){c.save();c.translate(s*w*.88,-h*.35);c.rotate(s*(.5+(p.pigUp||0))+sw);c.beginPath();c.ellipse(s*20,20,19,34,s*-.35,0,TAU);fillOut(c,H);c.beginPath();c.arc(s*4,-4,8,0,TAU);fillOut(c,S.top2,4);c.restore();}
 if(S.hair==='bun'){c.beginPath();c.ellipse(-w*.72,h*.42,25,23,0,0,TAU);fillOut(c,H);c.beginPath();c.ellipse(0,h*.05,w*1.08,h*.98,0,0,TAU);fillOut(c,H);}
 if(S.hair==='topbun'){c.beginPath();c.ellipse(0,-h*1.22,29,25,0,0,TAU);fillOut(c,H);c.beginPath();c.moveTo(-14,-h*1.3);c.quadraticCurveTo(0,-h*1.45,14,-h*1.28);st(c,3,'rgba(255,255,255,.35)');}
 if(S.hair==='bob'){c.beginPath();c.ellipse(0,h*.12,w*1.14,h*1.02,0,0,TAU);fillOut(c,H);}
 if(S.hair==='ponytail'){c.save();c.translate(w*.62,-h*.78);c.rotate(sw*1.6);c.beginPath();c.moveTo(-14,-8);c.bezierCurveTo(34,-44,74,-6,58,62);c.quadraticCurveTo(50,88,34,92);c.quadraticCurveTo(40,40,-10,18);c.closePath();fillOut(c,H);c.beginPath();c.ellipse(2,2,10,15,-.7,0,TAU);fillOut(c,S.tie||S.band,4);c.restore();}
 if(S.hair==='curly')for(let i=0;i<11;i++){const a=Math.PI*(.92+i*1.16/10);c.beginPath();c.arc(Math.cos(a)*w*.98,Math.sin(a)*h*.95,21,0,TAU);fillOut(c,H);}
 if(S.hair==='old')for(const s of[-1,1])for(const[dx,dy,r]of[[.98,-.12,17],[1.05,.14,16]]){c.beginPath();c.arc(s*w*dx,h*dy,r,0,TAU);fillOut(c,H);}
}
function cap(c,S,f,k=1.05){const w=S.hw*k,h=S.hh*k;c.beginPath();c.moveTo(-w*.99,f[0]*S.hh);c.bezierCurveTo(-w*.98,-h*.55,-w*.66,-h,0,-h);c.bezierCurveTo(w*.66,-h,w*.98,-h*.55,w*.99,f[1]*S.hh);}
function hairFront(c,S,t,p){const w=S.hw,h=S.hh,H=S.hc,up=p.tuftUp||0,sw=Math.sin(t*3)*.05+(p.hairSwing||0);c.lineJoin='round';
 const pts=a=>{for(const[x,y]of a)c.lineTo(x*w,y*h);c.closePath();fillOut(c,H,LW*.8);};
 if(S.hair==='bad'){c.beginPath();c.moveTo(-w*1.02,-h*.02);c.bezierCurveTo(-w*1.02,-h*.7,-w*.6,-h*1.12,-w*.16,-h*1.12);c.lineTo(-w*.1,-h*.72);c.lineTo(w*.1,-h*.95);c.lineTo(w*.16,-h*1.03);c.lineTo(w*.3,-h*.99);c.lineTo(w*.34,-h*.55);c.lineTo(w*.2,-h*.34);c.lineTo(-w*.02,-h*.6);c.lineTo(-w*.2,-h*.3);c.lineTo(-w*.46,-h*.62);c.lineTo(-w*.66,-h*.22);c.closePath();fillOut(c,H,LW*.8);for(const[x,y,a]of[[.62,-.8,.5],[.8,-.56,.9],[.5,-.92,.2]]){c.save();c.translate(x*w,y*h);c.rotate(a);c.beginPath();c.moveTo(-6,5);c.lineTo(0,-20);c.lineTo(6,5);c.closePath();fillOut(c,H,LW*.6);c.restore();}c.save();c.translate(-w*.1,-h*1.1);c.rotate(-.3+sw*2);c.beginPath();c.moveTo(-6,4);c.quadraticCurveTo(-20,-40,8,-52);c.quadraticCurveTo(0,-26,8,4);c.closePath();fillOut(c,H,LW*.6);c.restore();}
 if(S.hair==='spiky'){cap(c,S,[-.05,-.05],1.03);pts([[.78,-.3],[.62,-.5],[.42,-.26],[.2,-.52],[-.04,-.28],[-.28,-.54],[-.5,-.28],[-.72,-.5],[-.84,-.28]]);
  for(const[x,a]of[[-.55,-.5],[-.2,-.18],[.18,.12],[.52,.45]]){c.save();c.translate(x*w,-h*(1.02-Math.abs(x)*.42));c.rotate(a+sw);c.beginPath();c.moveTo(-17,9);c.lineTo(0,-27);c.lineTo(17,9);c.closePath();fillOut(c,H,LW*.8);c.fillStyle=H;c.fillRect(-15,5,30,12);c.restore();}}
 if(S.hair==='bowl'){cap(c,S,[.02,.02]);c.quadraticCurveTo(w*.9,-h*.3,w*.72,-h*.3);c.lineTo(-w*.72,-h*.3);c.quadraticCurveTo(-w*.9,-h*.3,-w*1.04,h*.02);c.closePath();fillOut(c,H,LW*.8);}
 if(S.hair==='pigtails'){cap(c,S,[-.1,-.1],1.03);c.quadraticCurveTo(w*.6,-h*.36,w*.1,-h*.62);c.quadraticCurveTo(-w*.4,-h*.3,-w*1.02,-h*.1);c.closePath();fillOut(c,H,LW*.8);}
 if(S.hair==='bun'||S.hair==='bob'){cap(c,S,[.2,.2],1.04);c.quadraticCurveTo(w*.84,-h*.3,w*.25,-h*.6);c.quadraticCurveTo(-w*.5,-h*.42,-w*1.03,h*.2);c.closePath();fillOut(c,H,LW*.8);}
 if(S.hair==='topbun'){cap(c,S,[0,0],1.03);c.quadraticCurveTo(w*.7,-h*.5,0,-h*.66);c.quadraticCurveTo(-w*.7,-h*.5,-w*1.02,0);c.closePath();fillOut(c,H,LW*.8);}
 if(S.hair==='ponytail'){cap(c,S,[.04,.04],1.04);c.quadraticCurveTo(w*.86,-h*.34,w*.7,-h*.36);c.lineTo(-w*.5,-h*.36);c.quadraticCurveTo(-w*.88,-h*.34,-w*1.04,h*.04);c.closePath();fillOut(c,H,LW*.8);if(S.band){c.beginPath();c.moveTo(-w*.92,-h*.5);c.quadraticCurveTo(0,-h*1.16,w*.92,-h*.5);st(c,15);st(c,8,S.band);}}
 if(S.hair==='rollers'){cap(c,S,[.06,.06],1.05);c.quadraticCurveTo(w*.86,-h*.4,0,-h*.5);c.quadraticCurveTo(-w*.86,-h*.4,-w*1.05,h*.06);c.closePath();fillOut(c,H,LW*.8);
  for(const[x,y,a]of[[-.62,-.74,-.75],[0,-1.02,0],[.62,-.74,.75]]){c.save();c.translate(x*w,y*h);c.rotate(a);rr(c,-25,-14,50,28,12);fillOut(c,'#ff7fb0',LW*.8);c.beginPath();for(const q of[-11,0,11]){c.moveTo(q,-11);c.lineTo(q,11);}st(c,3,'#d94f86');c.restore();}}
 if(S.hair==='slick'){cap(c,S,[-.12,-.12],1.06);c.quadraticCurveTo(w*.7,-h*.62,w*.3,-h*.52);c.quadraticCurveTo(-w*.3,-h*.44,-w*1.05,-h*.12);c.closePath();fillOut(c,H,LW*.8);}
 if(S.hair==='tuft'||S.cowlick){c.save();c.translate(0,-h*.95);c.rotate(sw);for(const[a,l,b]of[[-.62,30,-9],[.68,27,9],[0.05,46,13]]){c.save();c.rotate(a*(1-up*.75));const L=l*(1+up*.35);c.beginPath();c.moveTo(-9,6);c.quadraticCurveTo(-9+b*(1-up)*.4,-L*.6,b*(1-up),-L);c.quadraticCurveTo(13,-L*.42,9,6);c.closePath();fillOut(c,H,LW*.8);c.restore();}c.restore();}
 if(S.hair==='curly')for(let i=0;i<6;i++){const a=Math.PI*(1.16+i*.68/5);c.beginPath();c.arc(Math.cos(a)*w*.72,Math.sin(a)*h*.86,17,0,TAU);fillOut(c,H,LW*.7);}
 if(S.hair==='old'){c.beginPath();c.moveTo(-12,-h*.96);c.quadraticCurveTo(-2,-h*1.25,15,-h*1.12);st(c,4);}
 if(S.hair==='cap'){cap(c,S,[-.28,-.28],1.05);c.closePath();fillOut(c,H,LW*.8);rr(c,-w*.2,-h*.42,w*1.35,14,7);fillOut(c,'#e8412f',LW*.8);}
 if(S.hair!=='tuft'&&S.hair!=='old'&&S.hair!=='cap'&&S.hair!=='rollers'&&S.hair!=='ponytail'){c.beginPath();c.moveTo(-w*.55,-h*.78);c.quadraticCurveTo(-w*.25,-h*.95,w*.05,-h*.93);st(c,4.5,'rgba(255,255,255,.28)');}
}
function face(c,S,p,t){
 const M={...MOOD[p.mood||'neutral']};for(const k of['eye','lid','brow','mouth','slant','sweat'])if(p[k]!==undefined)M[k]=p[k];
 const w=S.hw,h=S.hh,tr=p.turn||0,lk=p.look||[0,0],bl=p.blink||0;
 c.save();c.translate(tr*w*.24,0);
 c.fillStyle='rgba(255,120,110,.3)';for(const s of[-1,1]){c.beginPath();c.ellipse(s*w*.62,h*.38,12,8,0,0,TAU);c.fill();}
 for(const s of[-1,1]){const x=s*w*.36*(1-Math.abs(tr)*.12),y=h*.06,sl=-(M.slant||0)*s;c.save();c.translate(x,y);
  if(bl>.5||M.eye==='closed'){c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(0,M.eye==='closed'?11:5,14,2);c.lineCap='round';st(c,5.5);}
  else if(M.eye==='happy'){c.beginPath();c.moveTo(-14,6);c.quadraticCurveTo(0,-15,14,6);c.lineCap='round';st(c,6);}
  else if(M.eye==='shock'){c.beginPath();c.ellipse(0,-2,18,21,0,0,TAU);fillOut(c,'#fff',LW*.7);c.beginPath();c.arc(lk[0]*7,-2+lk[1]*8,5.5,0,TAU);c.fillStyle=OUT;c.fill();}
  else{const ry=18,rx=12.5,ex=lk[0]*7,ey=lk[1]*5,top=-ry+M.lid*ry*2;c.save();c.beginPath();c.moveTo(-40,top-sl*16);c.lineTo(40,top+sl*16);c.lineTo(40,50);c.lineTo(-40,50);c.closePath();c.clip();
   c.beginPath();c.ellipse(ex,ey,rx,ry,0,0,TAU);c.fillStyle=OUT;c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex-4,Math.max(ey-7,top+6),4.2,0,TAU);c.fill();c.beginPath();c.arc(ex+4,ey+7,2,0,TAU);c.fill();c.restore();
   if(M.lid>.05){c.beginPath();c.moveTo(-17,top-sl*7);c.lineTo(17,top+sl*7);c.lineCap='round';st(c,6);}
   if(S.hair==='pigtails'||S.hair==='bun'||S.hair==='topbun'||S.hair==='bob'||S.lash){c.beginPath();c.moveTo(s*13,top+2);c.lineTo(s*21,top-5);c.lineCap='round';st(c,4.5);}}
  const br=M.brow;c.translate(0,-h*.36+br[0]);c.rotate(-s*br[1]);c.beginPath();c.moveTo(-14,1);c.quadraticCurveTo(0,-5,14,1);c.lineCap='round';st(c,S.hair==='old'||S.hair==='curly'||S.grey?8:6.5,S.hair==='old'||S.hair==='curly'||S.grey?'#a7a2b5':OUT);c.restore();}
 if(S.glasses){for(const s of[-1,1]){c.beginPath();c.ellipse(s*w*.36,h*.08,25,24,0,0,TAU);c.fillStyle='rgba(190,225,255,.22)';c.fill();st(c,4.5,'#6b3f2a');}c.beginPath();c.moveTo(-w*.36+25,h*.06);c.quadraticCurveTo(0,h*-.02,w*.36-25,h*.06);st(c,4.5,'#6b3f2a');}
 const my=h*.52,tk=p.talk||0;c.lineCap='round';
 if(S.hair==='old'){c.beginPath();c.moveTo(-30,h*.4);c.quadraticCurveTo(0,h*.22,30,h*.4);c.quadraticCurveTo(42,h*.5,34,h*.56);c.quadraticCurveTo(0,h*.42,-34,h*.56);c.quadraticCurveTo(-42,h*.5,-30,h*.4);fillOut(c,'#f4f2f7',LW*.7);
  c.beginPath();c.moveTo(-20,h*.86);c.quadraticCurveTo(0,h*1.5,20,h*.86);c.closePath();fillOut(c,'#f4f2f7',LW*.7);}
 if(S.stache){c.beginPath();c.moveTo(0,h*.36);c.quadraticCurveTo(26,h*.26,36,h*.46);c.quadraticCurveTo(14,h*.5,0,h*.42);c.quadraticCurveTo(-14,h*.5,-36,h*.46);c.quadraticCurveTo(-26,h*.26,0,h*.36);if(S.stacheC)fillOut(c,S.stacheC,2.6);else{c.fillStyle='#1f1a22';c.fill();}}
 const yy=my+(S.stache||S.hair==='old'?9:0);
 if(tk>.14){const wd=11+tk*8,ht=3+tk*17;c.beginPath();c.ellipse(0,yy+ht*.25,wd,ht,0,0,TAU);c.fillStyle='#7a1f3a';c.fill();c.save();c.clip();c.beginPath();c.ellipse(0,yy+ht*1.1,wd*.8,ht*.7,0,0,TAU);c.fillStyle='#ff7f8f';c.fill();c.restore();c.beginPath();c.ellipse(0,yy+ht*.25,wd,ht,0,0,TAU);st(c,4.5);}
 else{c.beginPath();const m=M.mouth;
  if(m==='flat'){c.moveTo(-10,yy);c.lineTo(10,yy);st(c,5.5);}
  if(m==='smile'){c.moveTo(-17,yy-4);c.quadraticCurveTo(0,yy+15,17,yy-4);st(c,5.5);}
  if(m==='smallsmile'){c.moveTo(-11,yy-1);c.quadraticCurveTo(0,yy+7,11,yy-1);st(c,5.5);}
  if(m==='smirk'){c.moveTo(-12,yy+2);c.quadraticCurveTo(4,yy+7,16,yy-7);st(c,5.5);}
  if(m==='frown'){c.moveTo(-13,yy+5);c.quadraticCurveTo(0,yy-8,13,yy+5);st(c,5.5);}
  if(m==='wobble'){c.moveTo(-15,yy+2);c.quadraticCurveTo(-8,yy-6,-2,yy+1);c.quadraticCurveTo(5,yy+7,14,yy-1);st(c,5.5);}
  if(m==='o'){c.ellipse(0,yy+4,9,12,0,0,TAU);c.fillStyle='#7a1f3a';c.fill();st(c,5);}
  if(m==='grin'||m==='yell'){const q=m==='yell'?30:20;c.moveTo(-23,yy-8);c.quadraticCurveTo(0,yy-3,23,yy-8);c.quadraticCurveTo(19,yy+q,0,yy+q);c.quadraticCurveTo(-19,yy+q,-23,yy-8);c.closePath();c.fillStyle='#7a1f3a';c.fill();c.save();c.clip();c.fillStyle='#fff';c.fillRect(-30,yy-12,60,13);c.restore();st(c,5);}
  if(m==='teeth'){c.roundRect(-19,yy-7,38,16,7);c.fillStyle='#fff';c.fill();st(c,4.5);c.beginPath();c.moveTo(-17,yy+1);c.lineTo(17,yy+1);for(const x of[-9,0,9]){c.moveTo(x,yy-6);c.lineTo(x,yy+8);}st(c,2.5);}}
 if(p.caramel){c.fillStyle='#b5651d';for(const[x,y,r]of[[19,yy+3,5],[24,yy-5,3.6],[-18,yy+6,4]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}}
 c.restore();
 if(M.sweat||p.sweat){const y=((t*1.1)%1);c.beginPath();const sx=w*.74,sy=-h*.45+y*26;c.moveTo(sx,sy-13);c.quadraticCurveTo(sx+11,sy+4,sx,sy+8);c.quadraticCurveTo(sx-11,sy+4,sx,sy-13);c.globalAlpha=1-y*.6;fillOut(c,'#8fdcff',3);c.globalAlpha=1;}
 if(p.tear){c.globalAlpha=p.tear;for(const s of[-1,1]){c.beginPath();c.ellipse(s*w*.36+tr*w*.24,h*.38,5,7,0,0,TAU);fillOut(c,'#a8e4ff',2.4);}c.globalAlpha=1;}
}
function torso(c,S,hipY,shY,p){const T=S.TH,tw=T*.36+6,bw=T*.42+8,y0=shY-4,y1=hipY+8;
 const body=(b,y)=>{c.beginPath();c.moveTo(-tw+8,y0);c.quadraticCurveTo(-tw-2,y0+2,-tw-3,y0+20);c.lineTo(-b,y-8);c.quadraticCurveTo(-b,y,-b+9,y);c.lineTo(b-9,y);c.quadraticCurveTo(b,y,b,y-8);c.lineTo(tw+3,y0+20);c.quadraticCurveTo(tw+2,y0+2,tw-8,y0);c.closePath();};
 const yy=S.type==='aodai'?hipY+46:S.type==='dress'?hipY+(S.hem||16):y1,b=S.type==='dress'?bw+16:S.type==='aodai'?bw+4:bw;
 if(S.type==='hoodie'){c.beginPath();c.ellipse(0,y0+4,tw+12,20,0,0,TAU);fillOut(c,S.top2);}
 body(b,yy);fillOut(c,S.top);body(b,yy);
 c.save();c.clip();c.lineCap='round';
 if(S.type==='pajama'){c.fillStyle='rgba(255,255,255,.75)';for(let x=-60;x<60;x+=17)c.fillRect(x,y0-5,4,T+30);}
 if(S.type==='ref'){c.fillStyle='#23232b';for(let x=-62;x<62;x+=24)c.fillRect(x,y0-5,12,T+30);}
 if(S.type==='jersey'){c.fillStyle=S.top2;c.fillRect(-80,y0-5,80-tw+7,T+30);c.fillRect(tw-7,y0-5,80,T+30);c.fillStyle='#fff';c.font="800 "+T*.52+"px 'Baloo 2'";c.textAlign='center';c.fillText(S.num,0,y0+T*.68);}
 if(S.type==='dress'){c.fillStyle='rgba(255,255,255,.85)';for(const[x,y]of S.hem?[[-18,30],[14,24],[-4,50],[26,54],[-32,60],[8,78],[-20,84],[34,86],[-6,106],[20,112],[-36,112],[38,118],[-22,134],[6,138],[30,146],[-44,146]]:[[-18,28],[12,22],[-4,46],[24,50],[-30,54]]){c.beginPath();c.arc(x,y0+y,4,0,TAU);c.fill();}}
 if(S.type==='caro'){c.fillStyle='rgba(60,16,30,.38)';for(let x=-58;x<62;x+=26)c.fillRect(x,y0-5,11,T+30);for(let y=8;y<T+20;y+=26)c.fillRect(-80,y0+y,160,11);c.fillStyle='rgba(255,240,210,.55)';for(let x=-46;x<62;x+=26)c.fillRect(x,y0-5,2.5,T+30);}
 if(S.type==='floral')for(const[x,y,q]of[[-26,20,0],[14,30,1],[-8,52,1],[32,62,0],[-34,78,1],[8,86,0]]){for(let i=0;i<5;i++){const a=i*TAU/5+q;c.beginPath();c.arc(x+Math.cos(a)*6,y0+y+Math.sin(a)*6,4.6,0,TAU);c.fillStyle=q?'#fff':'#ffe36b';c.fill();}c.beginPath();c.arc(x,y0+y,3.6,0,TAU);c.fillStyle='#d9365c';c.fill();}
 if(S.type==='aodai'){c.beginPath();c.moveTo(-6,y0);c.quadraticCurveTo(10,y0+26,tw+4,y0+34);st(c,3.5,S.top2);c.fillStyle='#ffd9f0';for(const[x,y]of[[-16,T+18],[-6,T+4],[-22,T+36]]){c.beginPath();c.arc(x,y0+y,6,0,TAU);c.fill();}}
 c.restore();
 body(b,yy);shade(c,-b-6,y0-6,2*b+12,yy-y0+12);
 if(S.type==='hoodie'){rr(c,-24,hipY-24,48,24,9);st(c,3.5,S.top2);c.beginPath();c.moveTo(-9,y0+10);c.quadraticCurveTo(-13,y0+24,-10,y0+32);c.moveTo(9,y0+10);c.quadraticCurveTo(14,y0+22,10,y0+34);st(c,4.5,'#fff7d6');}
 if(S.type==='uniform'){c.beginPath();c.moveTo(-20,y0+2);c.lineTo(0,y0+20);c.lineTo(20,y0+2);c.closePath();fillOut(c,'#e3342b',3);c.beginPath();c.moveTo(0,y0+16);c.lineTo(-11,y0+44);c.lineTo(0,y0+37);c.lineTo(10,y0+46);c.closePath();fillOut(c,'#e3342b',3);}
 if(S.badge){rr(c,14,y0+34,24,22,4);fillOut(c,'#fff',2.6);c.fillStyle='#e3342b';c.fillRect(18,y0+39,16,4.5);c.fillRect(18,y0+47,16,4.5);}
 if(S.type==='floral'){c.beginPath();c.moveTo(-16,y0+1);c.quadraticCurveTo(0,y0+22,16,y0+1);st(c,5,S.top2);}
 if(S.type==='shirt'||S.type==='caro'){c.beginPath();c.moveTo(0,y0+8);c.lineTo(0,y1-4);st(c,3,S.top2);c.fillStyle=S.top2;for(let y=y0+22;y<y1-8;y+=20){c.beginPath();c.arc(6,y,3.2,0,TAU);c.fill();}c.beginPath();c.moveTo(-18,y0+1);c.lineTo(0,y0+17);c.lineTo(18,y0+1);st(c,4.5);}
 if(S.apron){c.beginPath();c.moveTo(-17,y0+4);c.lineTo(-24,y0+34);c.moveTo(17,y0+4);c.lineTo(24,y0+34);st(c,6,'#fffaf0');c.beginPath();c.roundRect(-30,y0+32,60,T-20,12);fillOut(c,'#fffaf0',3.2);rr(c,-17,y0+T*.64,34,19,6);st(c,3,'#cfc3e6');}
 if(S.type==='suit'){c.beginPath();c.moveTo(-17,y0+1);c.lineTo(0,y0+48);c.lineTo(17,y0+1);c.closePath();fillOut(c,'#fff',3);c.beginPath();c.moveTo(-19,y0+1);c.lineTo(-4,y0+50);c.moveTo(19,y0+1);c.lineTo(4,y0+50);st(c,5,S.top2);c.beginPath();c.moveTo(0,y0+11);c.lineTo(-17,y0+2);c.lineTo(-17,y0+22);c.closePath();fillOut(c,'#ffd84d',2.6);c.beginPath();c.moveTo(0,y0+11);c.lineTo(17,y0+2);c.lineTo(17,y0+22);c.closePath();fillOut(c,'#ffd84d',2.6);c.fillStyle='#ffd84d';c.beginPath();c.arc(0,y0+66,4,0,TAU);c.arc(0,y0+84,4,0,TAU);c.fill();}
 if(S.type==='coat'){c.beginPath();c.moveTo(0,y0+22);c.lineTo(0,y1-4);st(c,3,S.top2);c.beginPath();c.moveTo(-17,y0+1);c.lineTo(0,y0+24);c.lineTo(17,y0+1);c.closePath();fillOut(c,'#7cc0b0',3);c.beginPath();c.moveTo(-20,y0+2);c.quadraticCurveTo(-26,y0+46,-6,y0+52);c.moveTo(20,y0+2);c.quadraticCurveTo(26,y0+34,14,y0+44);st(c,4.5,'#3d4a5c');c.beginPath();c.arc(-3,y0+54,7,0,TAU);fillOut(c,'#dfe6ee',3);rr(c,10,y0+62,22,20,4);st(c,3,S.top2);}
 if(S.type==='blouse'){c.beginPath();c.moveTo(0,y0+20);c.lineTo(0,y1-4);st(c,3,S.top2);for(let y=y0+54;y<y1-10;y+=20){c.beginPath();c.arc(0,y,4.4,0,TAU);c.fillStyle='#fff3dc';c.fill();st(c,2,S.top2);}
  if(p.patch){c.save();c.translate(-35,y0+73);c.rotate(-.1);c.beginPath();c.rect(0,0,25,23);c.fillStyle='#e8b04a';c.fill();c.setLineDash([4,3]);st(c,2.4);c.restore();}
  for(const s of[-1,1]){c.beginPath();c.moveTo(0,y0+14);c.quadraticCurveTo(s*2,y0+44,s*21,y0+42);c.quadraticCurveTo(s*41,y0+37,s*36,y0-2);c.lineTo(0,y0-4);c.closePath();fillOut(c,'#fff3dc',3);}
  c.beginPath();c.moveTo(23,y0+66);c.quadraticCurveTo(22,y0+76,18,y0+83);st(c,3,'#ffe9a8');for(let i=0;i<5;i++){const a=i*TAU/5-.3;c.beginPath();c.arc(23+Math.cos(a)*6,y0+62+Math.sin(a)*6,4.8,0,TAU);c.fillStyle='#ffd02e';c.fill();}c.beginPath();c.arc(23,y0+62,3.6,0,TAU);c.fillStyle='#e8602c';c.fill();}
}
// p.handL / p.handR are offsets from each shoulder; positive y = down.
export function drawChar(c,id,p,t){
 const S=SPEC[id];c.save();c.lineJoin='round';if(p.flip)c.scale(-1,1);
 const sq=p.squash||0;c.scale(1+sq*.5,1-sq);
 const br=Math.sin(t*2.7+(p.phase||0))*1.6,fl=p.float||0,sw=Math.sin(t*2.1+(p.phase||0));
 if(p.rot){const piv=-(S.LL+S.TH*.6);c.translate(0,piv);c.rotate(p.rot);c.translate(0,-piv);}
 const hip=-S.LL,sh=hip-S.TH+br*.6,lw=S.TH*.3+3;
 const fL=p.footL||[-S.TH*.22-fl*4+sw*fl*5,-4+fl*9],fR=p.footR||[S.TH*.22+fl*7+sw*fl*6,-4-fl*9];
 const legc=S.bare?S.skin:S.pants;
 if(!p.noLegs)for(const[f,s]of[[fL,-1],[fR,1]]){const a=[s*S.TH*.2,hip+2],k=p.sit?[f[0]+s*4,hip+4]:[(a[0]+f[0])/2+s*(4+fl*5),(a[1]+f[1])/2];
  c.save();c.translate(f[0]+s*3,f[1]);c.rotate(fl*s*.35);c.beginPath();c.ellipse(s*3,-1,lw*.72,9.5,0,0,TAU);fillOut(c,S.shoe);c.restore();limb(c,a,k,[f[0],f[1]-9],lw,legc);}
 c.save();c.translate(0,hip);c.rotate(p.lean||0);c.translate(0,-hip);
 const shx=S.TH*.36+3,sL=[-shx,sh+15],sR=[shx,sh+15],rest=S.TH*.86;
 const hL=p.handL?[sL[0]+p.handL[0],sL[1]+p.handL[1]]:[sL[0]-9-fl*32+sw*fl*8,sL[1]+rest*(1-fl*.45)+br],hR=p.handR?[sR[0]+p.handR[0],sR[1]+p.handR[1]]:[sR[0]+9+fl*32-sw*fl*8,sR[1]+rest*(1-fl*.45)+br];
 const aL=()=>arm(c,S,sL,hL,p.bendL??1,{mode:p.modeL,hold:p.holdL,under:p.underL,grip:p.gripL}),aR=()=>arm(c,S,sR,hR,p.bendR??-1,{mode:p.modeR,hold:p.holdR,under:p.underR,grip:p.gripR});
 if(!p.frontL&&!S.cape)aL();if(!p.frontR&&!S.cape)aR();
 torso(c,S,hip,sh,p);
 if(S.cape){c.beginPath();c.moveTo(-20,sh-2);c.quadraticCurveTo(-74,hip-20,-62+sw*3,hip+32);c.quadraticCurveTo(0,hip+48,62+sw*3,hip+32);c.quadraticCurveTo(74,hip-20,20,sh-2);c.closePath();fillOut(c,'#f3f6fb');c.beginPath();c.moveTo(-22,sh+30);c.quadraticCurveTo(-32,hip,-30,hip+30);c.moveTo(20,sh+34);c.quadraticCurveTo(30,hip,26,hip+32);st(c,3.5,'#c6d0de');}
 // head
 const ny=p.hd?p.hd[1]:0,nx=p.hd?p.hd[0]:0;c.save();c.translate(nx,sh-S.hh*.82+br*.7+ny);c.rotate((p.tilt||0)+(p.lean?-p.lean*.5:0));
 hairBack(c,S,t,p);headPath(c,S.hw,S.hh);fillOut(c,S.skin);
 headPath(c,S.hw,S.hh);c.save();c.clip();let g=c.createRadialGradient(-S.hw*.3,-S.hh*.35,S.hw*.3,0,0,S.hw*1.25);g.addColorStop(0,'rgba(255,255,255,.5)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(214,120,110,.32)');c.fillStyle=g;c.fillRect(-200,-200,400,400);c.restore();
 face(c,S,p,t);hairFront(c,S,t,p);
 if(p.onHead)p.onHead(c,S);
 c.restore();
 if(p.frontL&&!S.cape)aL();if(p.frontR&&!S.cape)aR();
 c.restore();c.restore();}
