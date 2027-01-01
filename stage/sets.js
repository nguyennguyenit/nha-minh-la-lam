import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
const rep=(t,x,y)=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t;};
const M=(color,o={})=>new T.MeshStandardMaterial({color,roughness:.82,metalness:0,...o});
function add(s,geo,mat,x,y,z,o={}){const m=new T.Mesh(geo,mat instanceof T.Material?mat:M(mat));m.position.set(x,y,z);if(o.r)m.rotation.set(...o.r);m.castShadow=o.cast??true;m.receiveShadow=true;if(geo.type!=='PlaneGeometry'&&geo.type!=='CircleGeometry')m.layers.enable(1);s.add(m);return m;}
const box=(s,w,h,d,c,x,y,z,o={})=>add(s,new RoundedBoxGeometry(w,h,d,3,Math.min(o.rad??.03,w/2.01,h/2.01,d/2.01)),c,x,y,z,o);
const cyl=(s,a,b,h,c,x,y,z,o={})=>add(s,new T.CylinderGeometry(a,b,h,o.seg||28),c,x,y,z,o);
const sph=(s,r,c,x,y,z,o={})=>{const m=add(s,new T.SphereGeometry(r,24,18),c,x,y,z,o);if(o.sc)m.scale.set(...o.sc);return m;};
const plane=(s,w,h,c,x,y,z,o={})=>add(s,new T.PlaneGeometry(w,h),c,x,y,z,{cast:false,...o});
const sky=(s,a,b,r=500)=>{const t=cv(8,512,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(.22,a);q.addColorStop(.5,b);g.fillStyle=q;g.fillRect(0,0,w,h);});const m=new T.Mesh(new T.SphereGeometry(r,32,32),new T.MeshBasicMaterial({map:t,side:T.BackSide,toneMapped:false,depthWrite:false}));m.renderOrder=-10;s.add(m);return m;};
// night version of an outdoor set: dark dome, stars, moon and moonlight
function nightSky(s,day,r,{si,hi,warm=[]}){const n=sky(s,'#101a4a','#3a3f86',r*.99),st=new T.Group();for(let i=0;i<260;i++){const a=rnd()*6.283,e=.02+rnd()*1.35,R=r*.96,m=new T.Mesh(new T.CircleGeometry(R*(.0011+rnd()*.0016),6),new T.MeshBasicMaterial({color:i%7?'#ffffff':'#ffe7a8',toneMapped:false,depthWrite:false}));m.position.set(Math.cos(a)*Math.cos(e)*R,Math.sin(e)*R,Math.sin(a)*Math.cos(e)*R);m.lookAt(0,0,0);m.renderOrder=-9;st.add(m);}const mo=new T.Mesh(new T.CircleGeometry(r*.055,40),new T.MeshBasicMaterial({color:'#fff6d2',toneMapped:false,depthWrite:false}));mo.position.set(-r*.36,r*.34,-r*.82);mo.lookAt(0,0,0);mo.renderOrder=-8;st.add(mo);s.add(st);
 s.userData.mode=k=>{const u=s.userData;day.visible=!k;n.visible=st.visible=!!k;u.sun.intensity=k?.75:si;u.sun.color.set(k?'#a9bcff':'#fff1d8');u.hemi.intensity=k?.8:hi;u.hemi.color.set(k?'#8f9be8':'#dff0ff');for(const f of warm)f(k);};s.userData.mode(0);}
const speck=(base,cols,n,sz=512,mx=14)=>cv(sz,sz,(g,w)=>{g.fillStyle=base;g.fillRect(0,0,w,w);for(let i=0;i<n;i++){g.fillStyle=cols[i%cols.length];g.globalAlpha=.12+rnd()*.2;g.beginPath();g.ellipse(rnd()*w,rnd()*w,rnd()*mx+2,rnd()*mx*.5+2,rnd()*3,0,7);g.fill();}});
const tiles=(a,b,line)=>cv(256,256,(g)=>{g.fillStyle=line;g.fillRect(0,0,256,256);for(let i=0;i<2;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?a:b;g.beginPath();g.roundRect(i*128+3,j*128+3,122,122,6);g.fill();}});
const wood=(a,b)=>cv(512,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.strokeStyle=b;for(let i=0;i<34;i++){g.globalAlpha=.18+rnd()*.25;g.lineWidth=1+rnd()*3;const y=rnd()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd()*18-9,w*.6,y+rnd()*18-9,w,y);g.stroke();}});
const sign=(w,h,bg,lines,o={})=>cv(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);if(o.border){g.strokeStyle=o.border;g.lineWidth=h*.05;g.strokeRect(h*.05,h*.05,w-h*.1,h-h*.1);}g.textAlign='center';for(const[t,x,y,sz,c,f]of lines){g.fillStyle=c;g.font=`${f?'400':'800'} ${sz}px '${f||'Baloo 2'}'`;g.fillText(t,x,y);}});
const basic=t=>new T.MeshStandardMaterial({map:t,roughness:.9});
function light(s,{sun=[4,7,5],si=2.6,sc='#fff1d8',hs='#dff0ff',hg='#a98f78',hi=1.5,area=8,tgt=[0,0,0]}={}){const h=new T.HemisphereLight(hs,hg,hi);h.layers.enable(1);s.add(h);const d=new T.DirectionalLight(sc,si);d.position.set(sun[0]+tgt[0],sun[1]+tgt[1],sun[2]+tgt[2]);d.target.position.set(...tgt);s.add(d.target);d.castShadow=true;d.shadow.mapSize.set(2048,2048);Object.assign(d.shadow.camera,{left:-area,right:area,top:area,bottom:-area,near:.5,far:60});d.shadow.radius=5;d.shadow.blurSamples=16;d.shadow.normalBias=.03;d.shadow.bias=-.0004;d.layers.enable(1);s.add(d);s.userData.sun=d;s.userData.hemi=h;}
function tree(s,x,z,k=1,c='#5fae4c'){const g=new T.Group();cyl(g,.09,.14,1.3,'#8a5a3a',0,.65,0);for(const[a,b,d,r]of[[0,1.75,0,.62],[-.45,1.45,.1,.42],[.46,1.5,-.05,.45],[.1,2.15,.05,.42],[-.2,1.6,.4,.4]])sph(g,r,c,a,b,d);g.position.set(x,0,z);g.scale.setScalar(k);s.add(g);return g;}
function cloud(s,x,y,z,k=1,op=1){const g=new T.Group(),m=M('#ffffff',{roughness:1,emissive:'#cfe2f5',emissiveIntensity:.35});for(const[a,b,c,r]of[[0,0,0,.8],[.85,-.12,.1,.6],[-.85,-.14,0,.62],[.35,.38,-.1,.6],[-.4,.3,.1,.55],[1.5,-.25,0,.38],[-1.5,-.26,0,.4]])sph(g,r,m,a,b,c,{sc:[1,.78,.9]});g.position.set(x,y,z);g.scale.setScalar(k);s.add(g);return g;}

function classroom(){const s=new T.Scene();
 const wall=M('#f6e3b8'),dado=M('#6fb7a8');
 plane(s,10,9,basic(rep(tiles('#e9d3ab','#dcc094','#c9a878'),10,9)),0,0,.5,{r:[-Math.PI/2,0,0]});
 plane(s,10,3.7,wall,0,1.85,-4);plane(s,10,3.7,wall,0,1.85,5,{r:[0,Math.PI,0]});plane(s,9,3.7,wall,-5,1.85,.5,{r:[0,Math.PI/2,0]});plane(s,9,3.7,wall,5,1.85,.5,{r:[0,-Math.PI/2,0]});
 plane(s,10,9,'#fff8e6',0,3.7,.5,{r:[Math.PI/2,0,0]});
 plane(s,10,1,dado,0,.5,-3.985);plane(s,10,1,dado,0,.5,4.985,{r:[0,Math.PI,0]});plane(s,9,1,dado,-4.985,.5,.5,{r:[0,Math.PI/2,0]});plane(s,9,1,dado,4.985,.5,.5,{r:[0,-Math.PI/2,0]});
 box(s,5,1.6,.1,'#9b6b3f',0,1.95,-3.95);const b=sign(1024,300,'#2f6b55',[['Thứ Sáu — Tiết 1: TOÁN',512,70,48,'#f5fff5','Patrick Hand'],['Kiểm tra bài tập về nhà!',512,160,62,'#ffe98a','Patrick Hand'],['3 + 8 = 11',830,250,44,'#ffffff','Patrick Hand']]);s.userData.bang=plane(s,4.8,1.4,basic(b),0,1.95,-3.89);
 box(s,5,.1,1.4,'#c98f55',0,.05,-3.2,{rad:.02});box(s,1.5,.75,.6,'#b87a45',-1.9,.47,-3,{rad:.05});box(s,1.6,.06,.7,'#d9a066',-1.9,.87,-3);
 for(const z of[-2.2,.4,3]){box(s,.08,1.5,1.7,'#fff',-4.95,2.05,z);plane(s,1.5,1.3,new T.MeshStandardMaterial({color:'#bfe6ff',emissive:'#a8dcff',emissiveIntensity:.8}),-4.89,2.05,z,{r:[0,Math.PI/2,0]});box(s,.1,1.3,.05,'#fff',-4.88,2.05,z);box(s,.1,.05,1.5,'#fff',-4.88,2.05,z);}
 plane(s,3.2,1.5,basic(sign(800,375,'#d99a5b',[['GÓC HỌC TẬP',400,64,52,'#fff'],['Nói thật',200,190,46,'#c8372d','Patrick Hand'],['là đức tính tốt',215,240,36,'#c8372d','Patrick Hand']],{border:'#8a5a34'})),-1,2.1,4.97,{r:[0,Math.PI,0]});
 for(const[x,y,c]of[[-1.5,2.25,'#8fd3f0'],[-1.95,1.95,'#ffd84d'],[-2.3,2.35,'#ff9bb5']])plane(s,.4,.34,c,x,y,4.94,{r:[0,Math.PI,.08]});
 const dw=basic(wood('#e0a868','#b87a45'));
 for(const z of[.55,2,3.4])for(const x of[-2.9,-.0,2.9]){box(s,1.5,.06,.55,dw,x,.72,z);box(s,1.4,.24,.04,'#c98f55',x,.56,z-.2);for(const a of[-.65,.65])box(s,.06,.7,.45,'#7c8794',x+a,.35,z);box(s,1.4,.05,.32,dw,x,.42,z+.62);for(const a of[-.6,.6])box(s,.05,.4,.28,'#7c8794',x+a,.2,z+.62);if(x||z>1){box(s,.3,.05,.22,['#e8503a','#4c86c9','#58b35a'][Math.floor(rnd()*3)],x-.35,.78,z);box(s,.26,.03,.2,'#fff',x+.3,.77,z);}}
 const fan=new T.Group();cyl(fan,.03,.03,.36,'#8c8f99',0,.2,0);cyl(fan,.13,.13,.12,'#f2f2f2',0,0,0);for(let i=0;i<3;i++){const p=new T.Group();box(p,1,.025,.2,'#e9eef4',.6,0,0);p.rotation.y=i*Math.PI*2/3;fan.add(p);}fan.position.set(.35,3.28,-1.35);s.add(fan);s.userData.fan=fan;
 light(s,{sun:[-3.5,5.5,3.5],si:2.0,hi:2.7,hg:'#d9bd98',area:7});return s;}

function home(){const s=new T.Scene();
 plane(s,9,8,basic(rep(tiles('#f2dfc3','#cf7f55','#e9cba6'),9,8)),0,0,1,{r:[-Math.PI/2,0,0]});
 const wall=M('#f7d58c');plane(s,9,3.3,wall,0,1.65,-3);plane(s,8,3.3,wall,-4.5,1.65,1,{r:[0,Math.PI/2,0]});plane(s,8,3.3,wall,4.5,1.65,1,{r:[0,-Math.PI/2,0]});plane(s,9,8,'#fff3d6',0,3.3,1,{r:[Math.PI/2,0,0]});plane(s,9,3.3,wall,0,1.65,5,{r:[0,Math.PI,0]});
 box(s,9,.14,.05,'#b9764a',0,.07,-2.97);
 box(s,3,.9,.65,'#4f9d92',2.7,.45,-2.62,{rad:.04});box(s,3.1,.07,.72,'#f3ece0',2.7,.93,-2.6);for(const x of[1.6,2.35,3.1,3.85]){box(s,.68,.7,.03,'#64b5a9',x,.45,-2.28);sph(s,.03,'#ffd84d',x+.24,.6,-2.25);}
 box(s,1.7,.06,.35,'#b9764a',3.3,2,-2.8);for(const[x,c]of[[2.7,'#e8503a'],[2.95,'#fff'],[3.2,'#4c86c9'],[3.55,'#ffd84d'],[3.85,'#8fcf6a']])cyl(s,.1,.08,.24,c,x,2.15,-2.8);
 cyl(s,.24,.22,.28,'#8d949e',3.4,1.1,-2.6);cyl(s,.25,.25,.03,'#c7ced6',3.4,1.26,-2.6);sph(s,.04,'#2b2b33',3.4,1.31,-2.6);
 const win=new T.MeshStandardMaterial({color:'#bfe6ff',emissive:'#9fd8ff',emissiveIntensity:.9});box(s,1.5,1.2,.1,'#fff',1.95,1.95,-2.98);const wp=plane(s,1.34,1.04,win,1.95,1.95,-2.92);box(s,.05,1.04,.04,'#fff',1.95,1.95,-2.9);s.userData.win=win;
 for(const a of[1.2,2.7])box(s,.36,1.4,.07,'#ff8a5c',a,1.95,-2.86,{rad:.03});box(s,2,.05,.06,'#8a5a34',1.95,2.68,-2.85);
 const fr=new T.Group();box(fr,1,2.05,.8,'#dff3f5',0,1.03,0,{rad:.12});box(fr,.94,.02,.02,'#9cc4c9',0,1.42,.4);box(fr,.05,.36,.06,'#8fb3b8',-.36,1.7,.43);box(fr,.05,.5,.06,'#8fb3b8',-.36,1.05,.43);fr.position.set(-3.3,0,-2.5);s.add(fr);
 plane(fr,.3,.3,basic(sign(200,200,'#fff',[['10',100,110,90,'#e3342b'],['TOÁN',100,170,44,'#2b1740']])),.1,1.72,.41);plane(fr,.26,.2,'#ffd84d',.22,1.2,.41,{r:[0,0,.1]});plane(fr,.22,.28,'#ff9bb5',-.1,1.05,.41,{r:[0,0,-.12]});
 box(s,1.05,.75,.05,'#8a5a34',-1.55,2.05,-2.96);plane(s,.93,.63,basic(cv(372,252,(g)=>{g.fillStyle='#bfe3c8';g.fillRect(0,0,372,252);g.fillStyle='#8fc79c';g.fillRect(0,170,372,90);[['#8fb7e0',60,34],['#b5476a',122,32],['#3fa39a',190,33],['#ffc21f',258,27],['#ff8fb3',314,23]].forEach(([c,x,r])=>{g.fillStyle=c;g.beginPath();g.roundRect(x-r*.8,250-r*2.5,r*1.6,r*3,12);g.fill();g.strokeStyle='#2b1740';g.lineWidth=4;g.stroke();g.fillStyle='#fff1e0';g.beginPath();g.arc(x,250-r*3.1,r,0,7);g.fill();g.stroke();g.beginPath();g.arc(x-r*.35,250-r*3.1,3,0,7);g.arc(x+r*.35,250-r*3.1,3,0,7);g.fillStyle='#2b1740';g.fill();});})),-1.55,2.05,-2.92);
 cyl(s,.27,.27,.05,'#e8503a',.35,2.55,-2.95,{r:[Math.PI/2,0,0]});cyl(s,.23,.23,.052,'#fffdf5',.35,2.55,-2.945,{r:[Math.PI/2,0,0]});box(s,.02,.16,.01,'#2b1740',.35,2.61,-2.91);box(s,.13,.02,.01,'#2b1740',.4,2.55,-2.91);
 const tw=basic(wood('#d68c4e','#a9642f'));box(s,2.7,.09,1.25,tw,0,.76,.35,{fg:1,rad:.045});for(const x of[-1.15,1.15])for(const z of[-.1,.8])cyl(s,.05,.04,.72,'#a9642f',x,.37,z,{fg:1});
 for(const[x,z]of[[-1.0,-.75],[0,-.75],[1.0,-.75]]){box(s,.5,.05,.45,'#b9764a',x,.45,z);box(s,.5,.5,.05,'#b9764a',x,.72,z-.22);}
 const bulb=new T.Group();cyl(bulb,.012,.012,.62,'#4a4152',0,.42,0);cyl(bulb,.06,.26,.2,'#e8503a',0,.12,0);const bm=new T.MeshStandardMaterial({color:'#fff4c4',emissive:'#ffdf8a',emissiveIntensity:2.2});sph(bulb,.09,bm,0,0,0);bulb.position.set(0,2.56,-.55);s.add(bulb);s.userData.bulb=bulb;s.userData.bm=bm;
 const pl=new T.PointLight('#ffcf80',0,9,1.4);pl.position.set(0,2.4,.1);pl.castShadow=true;pl.shadow.mapSize.set(1024,1024);pl.shadow.radius=6;pl.shadow.normalBias=.04;pl.layers.enable(1);s.add(pl);s.userData.lamp=pl;
 light(s,{sun:[3.5,5,6],si:2,hi:1.9,hg:'#c9a582',area:6});
 s.userData.mode=n=>{const u=s.userData;u.sun.intensity=n?.25:2;u.sun.color.set(n?'#8fa8ff':'#fff1d8');u.hemi.intensity=n?.75:1.9;u.hemi.color.set(n?'#8c98d8':'#dff0ff');u.lamp.intensity=n?11:0;u.bm.emissiveIntensity=n?3:.3;win.color.set(n?'#1d2a55':'#bfe6ff');win.emissive.set(n?'#1a2650':'#9fd8ff');};return s;}

const grass=()=>basic(rep(speck('#79c14f',['#66ad42','#8fd460','#5da03c'],900),14,14));
function bld(s,x,z,w,h,c,o={}){box(s,w,h,2.4,c,x,h/2,z,{rad:.05});box(s,w+.2,.2,2.6,o.roof||'#c9573d',x,h+.08,z,{rad:.05});const n=Math.floor(w/.95);for(let f=0;f<Math.floor(h/1.3);f++)for(let i=0;i<n;i++){const X=x-w/2+w/n*(i+.5),Y=.85+f*1.3;box(s,.6,.72,.06,'#fff',X,Y,z+1.2);box(s,.48,.6,.07,'#7fb9dc',X,Y,z+1.21);}}
function street(){const s=new T.Scene();sky(s,'#6cbcf0','#e4f6ff');
 plane(s,60,40,basic(rep(speck('#7d8391',['#6c7280','#9197a5'],500),12,9)),0,0,6,{r:[-Math.PI/2,0,0]});
 box(s,14,.14,3.4,basic(rep(tiles('#d9c6a5','#c9b18b','#a89474'),12,3)),0,.07,-.6,{rad:.03});
 const w=basic(rep(speck('#ffcf5a',['#f2b73e','#ffe08c','#e9a930'],240,512,30),3,2));box(s,9,6.4,.4,w,0,3.2,-2.5,{rad:.02});box(s,9,.55,.46,'#d98b3a',0,.4,-2.48);
 box(s,1.1,2.1,.1,'#3f8f86',-3.3,1.18,-2.3);for(const y of[.8,1.6])box(s,.8,.6,.05,'#57aea3',-3.3,y,-2.24);
 box(s,2.3,.6,.12,'#c8372d',.1,2.62,-2.24,{rad:.05});plane(s,2.2,.5,basic(sign(880,200,'#c8372d',[['CẮT TÓC NAM',440,92,92,'#fff'],['đẹp — nhanh — tâm lý',440,162,54,'#ffe98a','Patrick Hand']])),.1,2.62,-2.17);
 box(s,1,1.25,.08,'#8a5a34',.1,1.55,-2.26);plane(s,.86,1.1,new T.MeshStandardMaterial({color:'#cdeefc',emissive:'#9fd3ea',emissiveIntensity:.45,roughness:.2}),.1,1.55,-2.21);box(s,1.2,.06,.3,'#b9764a',.1,.88,-2.12);for(const[x,c]of[[-.3,'#e8503a'],[-.1,'#58b35a'],[.35,'#4c86c9']])cyl(s,.05,.05,.2,c,x,1,-2.1);
 box(s,2.6,.14,1.05,'#e9dcc0',1.9,3.3,-1.85,{rad:.03});for(let i=0;i<10;i++)cyl(s,.025,.025,.6,'#3f8f86',.72+i*.262,3.68,-1.38,{fg:1});box(s,2.5,.07,.07,'#3f8f86',1.9,4,-1.38,{fg:1});
 box(s,1.1,1.9,.1,'#3f8f86',1.9,4.35,-2.3);plane(s,.9,1.7,'#5a4a63',1.9,4.35,-2.23);box(s,1,1.1,.08,'#fff',-1.6,4.6,-2.28);plane(s,.84,.94,new T.MeshStandardMaterial({color:'#8fd0f0',emissive:'#7cc4ea',emissiveIntensity:.4}),-1.6,4.6,-2.22);
 for(const x of[1,2.8]){cyl(s,.16,.12,.24,'#c9673d',x,3.5,-1.6);sph(s,.24,'#5fae4c',x,3.78,-1.6);}
 cyl(s,.05,.05,.5,'#9aa3ad',.1,.38,-.85);cyl(s,.26,.28,.05,'#7b8490',.1,.17,-.85);box(s,.6,.12,.55,'#c8372d',.1,.62,-.85,{rad:.05});box(s,.6,.6,.12,'#c8372d',.1,.95,-1.12,{rad:.05});
 for(const[x,z,k]of[[-5.6,-.8,1.5],[5.8,-1,1.7]])tree(s,x,z,k);cyl(s,.1,.12,8,'#8d8f98',4.7,4,-1.4);for(const y of[6.6,6.9,7.2]){const c=new T.CatmullRomCurve3([new T.Vector3(-14,y+.6,-1.6),new T.Vector3(-4,y-.35,-1.5),new T.Vector3(4.7,y,-1.4),new T.Vector3(15,y+.3,-1.4)]);add(s,new T.TubeGeometry(c,40,.018,6),'#2b2b33',0,0,0);}
 bld(s,-10.2,-4,6,5.2,'#f0a58a');bld(s,9.8,-4.2,6,6.4,'#9fd0c5');cloud(s,-7,11,-22,1.8);cloud(s,8,12.5,-24,2.2);cloud(s,1,14,-26,1.6);
 light(s,{sun:[4,8,6],si:3,hi:1.55,area:9});return s;}

function court(){const s=new T.Scene();sky(s,'#4fb0f2','#d9f3ff');
 plane(s,120,120,grass(),0,-.02,0,{r:[-Math.PI/2,0,0]});
 const ct=cv(1400,800,(g,w,h)=>{g.fillStyle='#e07b4a';g.fillRect(0,0,w,h);g.fillStyle='#3f8fbf';g.fillRect(40,40,w-80,h-80);g.strokeStyle='#fff';g.lineWidth=9;g.strokeRect(60,60,w-120,h-120);g.beginPath();g.moveTo(w/2,60);g.lineTo(w/2,h-60);g.stroke();g.beginPath();g.arc(w/2,h/2,90,0,7);g.stroke();for(const x of[60,w-60]){const d=x<100?1:-1;g.fillStyle='#e07b4a';g.fillRect(d>0?x:x-230,h/2-95,230,190);g.strokeRect(d>0?x:x-230,h/2-95,230,190);g.beginPath();g.arc(x+d*230,h/2,95,0,7);g.stroke();g.beginPath();g.arc(x+d*60,h/2,290,d>0?-1.4:Math.PI-1.4,d>0?1.4:Math.PI+1.4);g.stroke();}});
 plane(s,14,8,basic(ct),0,.01,0,{r:[-Math.PI/2,0,0]});
 for(const d of[1,-1]){const X=6.6*d;cyl(s,.1,.12,3.1,'#4b5563',X+.4*d,1.55,0);box(s,.7,.1,.1,'#4b5563',X+.1*d,3,0);box(s,.08,1.15,1.8,'#ffffff',X-.2*d,3.2,0,{rad:.03});box(s,.09,.5,.68,'#e8412f',X-.22*d,3.05,0,{rad:.02});box(s,.1,.4,.57,'#fff',X-.225*d,3.05,0,{rad:.02});add(s,new T.TorusGeometry(.26,.03,10,30),'#ff5a2b',X-.56*d,2.78,0,{r:[Math.PI/2,0,0]});
  for(let i=0;i<10;i++){const a=i*Math.PI/5;for(const q of[-1,1]){const c=new T.LineCurve3(new T.Vector3(Math.cos(a)*.26,0,Math.sin(a)*.26),new T.Vector3(Math.cos(a+q*.32)*.16,-.42,Math.sin(a+q*.32)*.16));add(s,new T.TubeGeometry(c,1,.008,5),'#fff',X-.56*d,2.78,0,{cast:false});}}}
 for(let i=0;i<3;i++)box(s,11,.42,.8,['#f2c14e','#e9a93a','#f2c14e'][i],0,.21+i*.42,-5-i*.8,{rad:.03});for(const x of[-5.6,5.6])box(s,.16,1.4,2.6,'#d98b3a',x,.7,-5.8);
 bld(s,-3,-14,20,5.4,'#ffe2a3');box(s,3.6,6.4,2.8,'#4c86c9',-3,3.2,-13.7,{rad:.05});plane(s,3.2,.9,basic(sign(640,180,'#4c86c9',[['TRƯỜNG THCS',320,72,62,'#fff'],['THẬT THÀ',320,146,76,'#ffe98a']])),-3,5.3,-12.28);bld(s,13.5,-15,8,6.6,'#f0a58a');
 box(s,3.1,1.5,.16,'#2b2b38',4.4,3.95,-6.9);for(const x of[3.2,5.6])cyl(s,.06,.06,3.4,'#4b5563',x,1.7,-6.95);
 const sc=document.createElement('canvas');sc.width=620;sc.height=300;const st=new T.CanvasTexture(sc);st.colorSpace=T.SRGBColorSpace;plane(s,2.95,1.36,new T.MeshBasicMaterial({map:st,toneMapped:false}),4.4,3.95,-6.8);
 s.userData.score=(a,b,t)=>{const k=a+'|'+b+'|'+t;if(s.userData.sk===k)return;s.userData.sk=k;const g=sc.getContext('2d');g.fillStyle='#17172a';g.fillRect(0,0,620,300);g.textAlign='center';g.font="800 54px 'Baloo 2'";g.fillStyle='#ff6a55';g.fillText('ĐỎ',140,70);g.fillStyle='#6aa8ff';g.fillText('XANH',480,70);g.font="800 140px 'Baloo 2'";g.fillStyle='#ffe98a';g.fillText(a,140,200);g.fillText(b,480,200);g.font="800 66px 'Baloo 2'";g.fillStyle='#7dff9a';g.fillText(t,310,272);st.needsUpdate=true;};s.userData.score(41,61,'05:00');
 for(const[x,z,k]of[[-9,-7,1.6],[9.5,-7.5,1.8],[-11.5,-3,1.5],[11.5,-2,1.6],[-14,-9,2],[15,-9,2]])tree(s,x,z,k,k>1.65?'#4f9f4a':'#68b84f');for(const[x,y,z,k]of[[-13,13,-34,3],[6,16,-38,3.4],[20,12,-36,2.6]])cloud(s,x,y,z,k);
 light(s,{sun:[-4,9,7],si:3,hi:1.55,area:10});return s;}

function skyset(){const s=new T.Scene(),D=sky(s,'#2f8fe6','#bfe6fb',900);
 add(s,new T.CircleGeometry(860,64),basic(rep(speck('#8ccf63',['#7bbf55','#a5dd77','#6fb04c'],600),90,90)),0,-300,0,{r:[-Math.PI/2,0,0],}).receiveShadow=false;
 const cols=['#f0a58a','#ffe2a3','#9fd0c5','#f7f0e0','#f2c14e','#c9d6ea'];const g=new T.BoxGeometry(1,1,1);for(let i=0;i<620;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*210,w=5+rnd()*8,h=5+rnd()*22;const m=new T.Mesh(g,M(cols[i%6]));m.position.set(Math.round(Math.cos(a)*r/14)*14,-300+h/2,Math.round(Math.sin(a)*r/14)*14);m.scale.set(w,h,w);s.add(m);}
 plane(s,34,900,'#5cb8ea',60,-299.6,0,{r:[-Math.PI/2,0,.4]});
 s.userData.clouds=[];for(const[x,y,z,k]of[[-6,-1.6,-9,1.8],[7,1.4,-12,2],[-9,4.6,-16,2.4],[3,-4.6,-7,1.6],[12,-4,-15,2.6],[-13,-6,-14,3],[1,7.5,-18,2.2],[16,7,-22,3]])s.userData.clouds.push(cloud(s,x,y,z,k));
 light(s,{sun:[-5,8,6],si:2.6,hi:1.9,area:6});
 const lit=new T.InstancedMesh(new T.BoxGeometry(1.1,1.4,.3),new T.MeshBasicMaterial({color:'#ffcf6a',toneMapped:false}),900),o=new T.Object3D();for(let i=0;i<900;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*200;o.position.set(Math.round(Math.cos(a)*r/14)*14+(rnd()-.5)*8,-297+rnd()*20,Math.round(Math.sin(a)*r/14)*14+7);o.updateMatrix();lit.setMatrixAt(i,o.matrix);}lit.frustumCulled=false;s.add(lit);nightSky(s,D,900,{si:2.6,hi:1.9,warm:[k=>{lit.visible=!!k;}]});return s;}

function yard(){const s=new T.Scene(),D=sky(s,'#5db7f3','#e8f8ff');plane(s,140,140,grass(),0,0,0,{r:[-Math.PI/2,0,0]});
 const w=basic(rep(speck('#ffd98f',['#f7c868','#ffe8b8'],200,512,30),2,1));
 // front wall is built from four panels around a real window opening
 const W=[-3.6,1.15,1.7,1.3];box(s,1.95,3.4,.3,w,-5.6+.27,1.7,-2,{rad:.02});box(s,3.05,3.4,.3,w,-1.2,1.7,-2,{rad:.02});box(s,1.75,1.0,.3,w,-3.55,.5,-2,{rad:.01});box(s,1.75,1.05,.3,w,-3.55,2.88,-2,{rad:.01});
 plane(s,3,3,'#8a5a3a',-3.55,1.6,-3.4);box(s,6.6,.25,3.4,'#c9573d',-3,3.5,-3,{rad:.05,r:[.12,0,0]});
 for(const x of[-4.45,-2.65])box(s,.1,1.45,.36,'#fff',x,1.68,-1.98,{fg:1});box(s,2,.12,.46,'#fff',-3.55,.98,-1.92,{fg:1});box(s,1.9,.1,.36,'#fff',-3.55,2.4,-1.98);for(const[x,r]of[[-4.8,.5],[-2.3,-.5]])box(s,.75,1.35,.06,'#3f8f86',x+(r>0?-.1:.1),1.68,-1.75,{r:[0,r,0]});
 box(s,1.1,2.1,.12,'#3f8f86',-.75,1.05,-1.82);sph(s,.05,'#ffd84d',-.38,1.05,-1.72);
 tree(s,3.3,-2.6,2.2,'#56a648');tree(s,7.5,-6,2.2);tree(s,-9,-5,2.3,'#68b84f');tree(s,5.6,-9,2.6,'#4f9f4a');for(let i=0;i<22;i++){box(s,.16,.8,.07,'#fff',.6+i*.42,.4,-4.4,{rad:.03});}box(s,9.4,.09,.05,'#fff',5,.55,-4.42);
 for(let i=0;i<16;i++){const x=-6+rnd()*12,z=-1.4+rnd()*1.5;cyl(s,.012,.012,.2,'#3f8f4a',x,.1,z);sph(s,.05,['#ff6f91','#ffd84d','#fff'][i%3],x,.22,z);}
 bld(s,14,-15,9,5,'#f0a58a');bld(s,-15,-16,9,6,'#9fd0c5');for(const[x,y,z,k]of[[-9,11,-26,2.6],[5,13,-30,3],[15,10,-28,2.2]])cloud(s,x,y,z,k);
 light(s,{sun:[-3,8,7],si:3,hi:1.6,area:9});
 for(const[x,y,z]of[[2.35,3.0,-1.35],[2.9,2.75,-1.2],[3.6,2.8,-1.2],[4.2,3.1,-1.4],[3.2,3.6,-1.15],[2.5,3.8,-1.5],[4.1,4.0,-1.4]]){cyl(s,.01,.01,.22,'#4f7f3a',x,y+.2,z);sph(s,.12,'#ffb52e',x,y,z,{sc:[.85,1.2,.85]});}
 const glow=new T.PointLight('#ffc36a',0,9,1.3);glow.position.set(-3.55,1.7,-1.2);glow.layers.enable(1);s.add(glow);nightSky(s,D,500,{si:3,hi:1.6,warm:[k=>{glow.intensity=k?14:0;}]});return s;}
export {box,cyl,sph,plane,add,M,basic,sign,tiles,wood,rep,light,cv,speck,bld,tree};
export const makeSets=()=>({classroom:classroom(),home:home(),street:street(),court:court(),sky:skyset(),yard:yard()});
