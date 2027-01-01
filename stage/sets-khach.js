// The living room: Na's blanket house, the tall cupboard with the candy tin, and the door frame with the height marks.
import * as T from 'three';
import {box,cyl,sph,plane,add,M,basic,sign,wood,rep,light,cv} from './sets.js';
import {room,nightMode,glass} from './sets-long.js';
// height in metres that belongs to an age; the puppets na, na10, nat, nal are sized to match
const AGE=[[1,.55],[6,.97],[10,1.24],[15,1.42],[20,1.54],[22,1.59]];
export const tall=a=>{for(let i=1;i<AGE.length;i++)if(a<=AGE[i][0]){const[p,q]=[AGE[i-1],AGE[i]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0]);}return 1.59;};
const quilt=()=>rep(cv(512,512,(g,w)=>{const C=['#f28c8c','#ffd27a','#8fc7e8','#a8d8a0','#f7b7d0','#fff1d8'],n=4,q=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){g.fillStyle=C[(i*2+j*3+(i*j)%2)%6];g.fillRect(i*q,j*q,q,q);if((i+j)%2){g.fillStyle='rgba(255,255,255,.55)';for(const[x,y]of[[.3,.3],[.7,.3],[.5,.5],[.3,.7],[.7,.7]]){g.beginPath();g.arc((i+x)*q,(j+y)*q,7,0,7);g.fill();}}}
 g.strokeStyle='rgba(90,40,60,.45)';g.lineWidth=5;g.setLineDash([14,10]);for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*q,0);g.lineTo(i*q,w);g.moveTo(0,i*q);g.lineTo(w,i*q);g.stroke();}}),1,1);
function tent(s){const G=new T.Group(),D=1.15;
 // profile of the blanket: floor, over one chair back, a sag, over the other, floor
 const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push([-1.16+.3*u+Math.sin(u*3.1)*.03,1.26*Math.pow(u,.92)]);}for(let i=1;i<=20;i++){const u=i/20;pts.push([-.86+1.72*u,1.26-Math.sin(u*Math.PI)*.1]);}for(let i=1;i<=14;i++){const u=i/14;pts.push([.86+.3*u-Math.sin((1-u)*3.1)*.03,1.26*Math.pow(1-u,.92)]);}
 const n=pts.length,m=9,pos=[],uv=[],ix=[];let len=0;for(let i=0;i<n;i++){if(i)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);for(let j=0;j<m;j++){const v=j/(m-1);pos.push(pts[i][0]+Math.sin(v*9+i)*.008,Math.max(.01,pts[i][1]+Math.sin(v*7+i*.6)*.012),-D/2+D*v);uv.push(len/1.1,v);}}
 for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){const a=i*m+j,b=a+m;ix.push(a,a+1,b,b,a+1,b+1);}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(ix);geo.computeVertexNormals();
 const tex=quilt(),mat=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:'#ffffff',emissiveIntensity:.16,roughness:.9,side:T.DoubleSide});add(G,geo,mat,0,0,0);
 // back sheet closes the house
 const sh=new T.Shape();sh.moveTo(pts[0][0]+.02,0);for(const p of pts)sh.lineTo(p[0]*.985,p[1]-.01);sh.closePath();add(G,new T.ShapeGeometry(sh),new T.MeshStandardMaterial({color:'#ffe9c2',emissive:'#ffd9a0',emissiveIntensity:.22,roughness:.95,side:T.DoubleSide}),0,0,-D/2+.03).layers.disable(1);
 // chairs and clothes pegs
 for(const q of[-1,1]){box(G,.05,1.2,.05,'#a9642f',q*.9,.6,-.42);box(G,.05,1.2,.05,'#a9642f',q*.9,.6,.36);for(const[z,c]of[[-.4,'#4c86c9'],[0,'#e8503a'],[.5,'#58b35a']])box(G,.05,.13,.035,c,q*.86,1.29,z,{rad:.01});}
 // floor coverings stay out of the foreground layer, otherwise they paint over anything lying on them
 box(G,1.5,.03,1.0,'#a9cdf0',0,.02,0,{rad:.012}).layers.disable(1);
 // fairy lights, lit in the evening
 const fm=new T.MeshStandardMaterial({color:'#fff2c0',emissive:'#ffd768',emissiveIntensity:.4});for(let i=0;i<9;i++){const u=i/8;sph(G,.026,fm,-.78+1.56*u,1.2-Math.sin(u*Math.PI)*.1-Math.abs(Math.sin(u*Math.PI*4))*.05,-D/2+.07,{cast:false});}
 const pl=new T.PointLight('#ffd08a',0,3.2,1.2);pl.position.set(0,.98,.12);pl.layers.enable(1);G.add(pl);G.userData={fm,pl};
 s.add(G);return G;}
export function khach(){const s=new T.Scene();room(s,{w:8.4,d:7.5,h:3,z0:-2.5,floor:basic(rep(wood('#dba56c','#b97a45'),5,5)),wall:'#b9ddc4',base:'#fffaf0'});
 cyl(s,1.75,1.75,.02,'#e98b6d',0,.012,.35,{cast:false,seg:48}).layers.disable(1);cyl(s,1.45,1.45,.022,'#ffe9c9',0,.014,.35,{cast:false,seg:48}).layers.disable(1);
 // sofa
 box(s,2.1,.42,.9,'#4f86b8',-2.75,.3,-1.85,{rad:.12});box(s,2.1,.75,.28,'#4f86b8',-2.75,.72,-2.2,{rad:.12});for(const x of[-3.82,-1.68])box(s,.24,.62,.92,'#3f709c',x,.42,-1.85,{rad:.1});box(s,.46,.36,.14,'#ffd45c',-3.3,.7,-1.95,{rad:.07,r:[-.25,0,.1]});
 // window
 const win=glass();box(s,1.5,1.2,.1,'#fff',-2.75,2.0,-2.48);plane(s,1.34,1.04,win,-2.75,2.0,-2.42);box(s,.05,1.04,.04,'#fff',-2.75,2.0,-2.4);for(const a of[-3.55,-1.95])box(s,.34,1.45,.07,'#ffb25c',a,1.98,-2.36,{rad:.03});s.userData.win=win;
 // cupboard: the top is 1.62 m up
 const tu=basic(wood('#c98b52','#9a5f33'));box(s,1.25,1.58,.6,tu,2.95,.79,-2.1,{rad:.03});box(s,1.35,.06,.68,'#8a5a34',2.95,1.6,-2.1);for(const x of[2.64,3.26]){box(s,.56,1.36,.03,'#d9a066',x,.8,-1.79);sph(s,.03,'#ffd84d',x+(x<2.9?.2:-.2),.85,-1.76);}
 // low shelf for the fish bowl
 box(s,1.0,.5,.5,tu,-.95,.25,-2.15,{rad:.03});box(s,1.06,.05,.56,'#8a5a34',-.95,.52,-2.15);
 // doorway with the marks on its left post
 box(s,.95,2.15,.04,'#6d5a86',1.35,1.07,-2.49,{rad:.01});box(s,1.35,.16,.14,'#fffaf0',1.35,2.2,-2.43);box(s,.2,2.15,.14,'#fffaf0',1.92,1.07,-2.43,{rad:.02});box(s,.26,2.15,.14,'#fffaf0',.75,1.07,-2.43,{rad:.02});
 const c=document.createElement('canvas');c.width=130;c.height=1075;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const post=plane(s,.26,2.15,new T.MeshStandardMaterial({map:t,roughness:.9}),.75,1.075,-2.355);
 // marks up to age n (fractional n draws the last one part way)
 let sk='';s.userData.vach=(n=6)=>{const k=n.toFixed(2);if(k===sk)return;sk=k;const g=c.getContext('2d');g.fillStyle='#fffaf0';g.fillRect(0,0,130,1075);g.lineCap='round';g.strokeStyle='#4a4660';g.fillStyle='#4a4660';g.textAlign='left';for(let a=1;a<=Math.ceil(n);a++){const y=1075-tall(a)*500,u=Math.min(1,n-a+1);g.lineWidth=a>6?4.5:5;g.beginPath();g.moveTo(8,y);g.lineTo(8+62*u,y-2+(a%3));g.stroke();if(u===1&&(a<=6||a===n)){g.font="400 30px 'Patrick Hand'";g.fillText(a,80,y+9);}}t.needsUpdate=true;};s.userData.vach(6);
 plane(s,.95,.7,basic(cv(380,280,g=>{g.fillStyle='#fffdf4';g.fillRect(0,0,380,280);g.fillStyle='#bfe6ff';g.fillRect(14,14,352,150);g.fillStyle='#a9e08a';g.fillRect(14,164,352,102);g.fillStyle='#ffd98f';g.fillRect(130,100,120,110);g.fillStyle='#e8503a';g.beginPath();g.moveTo(112,104);g.lineTo(190,46);g.lineTo(268,104);g.fill();})),-.95,1.75,-2.47);
 const lamp=new T.PointLight('#ffcf80',0,10,1.35);lamp.position.set(0,2.6,.6);lamp.castShadow=true;lamp.shadow.mapSize.set(1024,1024);lamp.shadow.radius=6;lamp.shadow.normalBias=.04;lamp.layers.enable(1);s.add(lamp);s.userData.lamp=lamp;const bm=new T.MeshStandardMaterial({color:'#fff4c4',emissive:'#ffdf8a',emissiveIntensity:.3});cyl(s,.3,.36,.12,bm,0,2.93,.6,{cast:false});s.userData.bm=bm;
 s.userData.tent=tent(s);light(s,{sun:[3,5.5,6],si:2,hi:1.9,hg:'#c9a582',area:6});nightMode(s,win,'#bfe6ff',{lamp:13,nh:1.0});const md=s.userData.mode;s.userData.mode=n=>{md(n);const q=s.userData.tent.userData;q.pl.intensity=n?3.2:0;q.fm.emissiveIntensity=n?2.6:.4;};
 // every shot starts from: house up and on the floor, six marks
 s.userData.reset=()=>{const G=s.userData.tent;G.visible=true;G.position.set(0,0,.35);G.rotation.set(0,0,0);s.userData.vach(6);};s.userData.reset();return s;}
