// Extra sets for the long episode: bedroom, clinic, hallway, TV studio, dad's dorm, sewing workshop.
import * as T from 'three';
import {box,cyl,sph,plane,add,M,basic,sign,tiles,wood,rep,light,cv,speck,bld,tree} from './sets.js';
const HALF=Math.PI/2;
function room(s,{w,d,h,z0,floor,wall,ceil='#fff8ea',base}){const zc=z0+d/2,W=M(wall);plane(s,w,d,floor,0,0,zc,{r:[-HALF,0,0]});plane(s,w,h,W,0,h/2,z0);plane(s,w,h,W,0,h/2,z0+d,{r:[0,Math.PI,0]});plane(s,d,h,W,-w/2,h/2,zc,{r:[0,HALF,0]});plane(s,d,h,W,w/2,h/2,zc,{r:[0,-HALF,0]});if(ceil)plane(s,w,d,ceil,0,h,zc,{r:[HALF,0,0]});if(base)box(s,w,.12,.05,base,0,.06,z0+.03);}
const nightMode=(s,win,dayWin='#bfe6ff',o={})=>{const day=o.day??2,hemi=o.hemi??1.9,lamp=o.lamp??9;s.userData.mode=n=>{const u=s.userData;u.sun.intensity=n?.22:day;u.sun.color.set(n?'#8fa8ff':'#fff1d8');u.hemi.intensity=n?(o.nh??.7):hemi;u.hemi.color.set(n?'#8c98d8':'#dff0ff');if(u.lamp)u.lamp.intensity=n?lamp:0;if(u.bm)u.bm.emissiveIntensity=n?3:.3;win.color.set(n?'#1d2a55':dayWin);win.emissive.set(n?'#1a2650':'#9fd8ff');};};
const glass=()=>new T.MeshStandardMaterial({color:'#bfe6ff',emissive:'#9fd8ff',emissiveIntensity:.9});

function bedroom(){const s=new T.Scene();room(s,{w:5.4,d:5.5,h:2.7,z0:-2,floor:basic(rep(wood('#d99b62','#b87643'),3,4)),wall:'#a9cfe8',base:'#fff'});
 for(let i=0;i<9;i++)for(let j=0;j<3;j++)sph(s,.035,'#d7ecf8',-2.4+i*.6+(j%2)*.3,.8+j*.65,-1.99,{cast:false});
 const bed=new T.Group();box(bed,2.1,.24,1.05,'#b9764a',0,.26,0,{rad:.05});box(bed,2.02,.2,.98,'#fffdf5',0,.44,0,{rad:.08});box(bed,.1,.95,1.1,'#a9642f',-1.06,.5,0,{rad:.05});box(bed,.08,.55,1.1,'#a9642f',1.06,.32,0,{rad:.04});box(bed,.42,.15,.7,'#ffffff',-.74,.6,0,{rad:.07});for(const x of[-.95,.95])for(const z of[-.45,.45])cyl(bed,.045,.04,.22,'#8a5a34',x,.1,z);bed.position.set(-1.35,0,-1.35);s.add(bed);s.userData.bed=bed;
 const win=glass();box(s,1.3,1.15,.1,'#fff',.55,1.65,-1.98);plane(s,1.14,1,win,.55,1.65,-1.92);box(s,.05,1,.04,'#fff',.55,1.65,-1.9);box(s,1.14,.05,.04,'#fff',.55,1.65,-1.9);for(const a of[-.12,1.22])box(s,.3,1.35,.07,'#ffc84a',a,1.65,-1.87,{rad:.03});s.userData.win=win;
 const dw=basic(wood('#e0a868','#b87a45'));box(s,1.25,.07,.62,dw,1.95,.76,-1.6);box(s,.5,.7,.56,'#c98f55',2.25,.37,-1.6);for(const x of[1.38])for(const z of[-1.85,-1.36])cyl(s,.035,.03,.72,'#a9642f',x,.36,z);const dr=new T.Group();box(dr,.44,.2,.5,'#e8b878',0,0,0,{rad:.02});box(dr,.38,.03,.42,'#7a4b2a',0,.09,0,{rad:.01});sph(dr,.03,'#ffd84d',0,0,.28);dr.position.set(2.25,.6,-1.56);s.add(dr);s.userData.drawer=dr;box(s,.44,.2,.04,'#e8b878',2.25,.32,-1.31);sph(s,.028,'#ffd84d',2.25,.32,-1.28);
 cyl(s,.09,.11,.04,'#e8503a',1.6,.81,-1.7);cyl(s,.012,.012,.3,'#e8503a',1.6,.95,-1.7);const bm=new T.MeshStandardMaterial({color:'#fff4c4',emissive:'#ffdf8a',emissiveIntensity:.3});cyl(s,.07,.15,.16,bm,1.6,1.14,-1.7);s.userData.bm=bm;const pl=new T.PointLight('#ffcf80',0,7,1.4);pl.position.set(1.5,1.35,-1.3);pl.layers.enable(1);s.add(pl);s.userData.lamp=pl;
 for(const[x,c,h]of[[2.0,'#e8503a',.26],[2.07,'#4c86c9',.3],[2.14,'#58b35a',.24],[2.22,'#ffd84d',.28]])box(s,.05,h,.2,c,x,.8+h/2,-1.72,{rad:.01});
 plane(s,.6,.8,basic(sign(300,400,'#2b3a6b',[['BAY',150,150,110,'#ffe14d'],['LÊN NÀO!',150,240,54,'#fff'],['★ ★ ★',150,320,46,'#ff8fb3']])),-1.7,1.85,-1.985,{r:[0,0,-.03]});
 cyl(s,1,1,.02,'#ff9b6a',.5,.012,.4,{cast:false});cyl(s,.75,.75,.022,'#fff3dc',.5,.014,.4,{cast:false});
 box(s,.06,2.05,.9,'#fff',2.68,1.02,.6);box(s,.05,1.95,.78,'#e9a45e',2.66,.98,.6);
 light(s,{sun:[2.5,5,5],si:2,hi:1.9,hg:'#c9a582',area:5});nightMode(s,win,'#bfe6ff',{lamp:5.5,nh:.62});return s;}

function clinic(){const s=new T.Scene();room(s,{w:6.4,d:6.5,h:4.6,z0:-2,floor:basic(rep(tiles('#eef6f4','#cfe6e0','#b9d4cd'),7,7)),wall:'#dff3ec',base:'#7cc0b0'});
 box(s,6.4,1.05,.04,'#8fd0c0',0,.52,-1.98,{rad:.01});
 const t=cv(260,1840,(g,w,H)=>{g.fillStyle='#fffbe2';g.fillRect(0,0,w,H);g.strokeStyle='#2b1740';g.fillStyle='#2b1740';g.font="800 62px 'Baloo 2'";g.textAlign='right';for(let i=0;i<=40;i++){const y=H-i*46;g.lineWidth=i%10?6:12;g.beginPath();g.moveTo(0,y);g.lineTo(i%10?60:110,y);g.stroke();if(i%10===0&&i)g.fillText(i/10+' m',246,y+22);}});plane(s,.56,4,basic(t),0,2,-1.93);box(s,.66,4.06,.05,'#e8503a',0,2,-1.97);
 plane(s,.9,1.2,basic(sign(360,480,'#ffffff',[['E',180,130,140,'#2b1740'],['F P',180,235,86,'#2b1740'],['T O Z',180,320,62,'#2b1740'],['N Ó I T H Ậ T',180,385,38,'#2b1740'],['đ i  n h é',180,430,24,'#2b1740']],{border:'#8fd0c0'})),-1.75,1.95,-1.95);
 box(s,1.3,.75,.6,'#ffffff',2.3,.37,-1.5);box(s,1.4,.06,.68,'#7cc0b0',2.3,.77,-1.5);cyl(s,.1,.09,.22,'#bfe6ff',2.7,.9,-1.6);for(let i=0;i<4;i++)cyl(s,.012,.012,.3,['#e8503a','#ffd84d'][i%2],2.67+i*.02,1.05,-1.6,{r:[0,0,(i-1.5)*.15]});box(s,.5,.35,.04,'#2b2b38',2.1,1.02,-1.6);
 box(s,1.7,1.0,.06,'#fff',2.0,2.3,-1.96);plane(s,1.6,.9,basic(sign(480,270,'#7cc0b0',[['PHÒNG KHÁM',240,105,64,'#fff'],['nói thật mau khỏi',240,190,46,'#fffbe2','Patrick Hand']])),2.0,2.3,-1.92);
 box(s,.5,.06,.5,'#4c86c9',-1.55,.45,-1.2);box(s,.5,.55,.06,'#4c86c9',-1.55,.74,-1.44);for(const a of[-.2,.2])for(const b of[-.2,.2])cyl(s,.02,.02,.44,'#9aa3ad',-1.55+a,.22,-1.2+b);
 light(s,{sun:[2.5,6,6],si:2.1,hi:2.3,hg:'#cfe0d8',area:6});return s;}

function hall(){const s=new T.Scene();room(s,{w:14,d:4.2,h:3.2,z0:-1.4,floor:basic(rep(tiles('#e9d3ab','#dcc094','#c9a878'),14,4)),wall:'#ffe6a8',base:'#6fb7a8'});box(s,14,1,.04,'#6fb7a8',0,.5,-1.38,{rad:.01});
 box(s,1.15,2.2,.08,'#fff',-1.5,1.1,-1.36);box(s,1,2.08,.08,'#4f9d92',-1.5,1.04,-1.33);box(s,.55,.5,.04,'#bfe6ff',-1.5,1.55,-1.28);sph(s,.05,'#ffd84d',-1.12,1.02,-1.27);box(s,.8,.32,.05,'#e8503a',-1.5,2.45,-1.33);plane(s,.76,.28,basic(sign(300,112,'#e8503a',[['LỚP 5A',150,80,76,'#fff']])),-1.5,2.45,-1.3);
 for(const x of[.6,2.5,4.4]){box(s,1.4,1,.06,'#fff',x,1.75,-1.37);plane(s,1.25,.86,glass(),x,1.75,-1.33);box(s,.05,.86,.03,'#fff',x,1.75,-1.31);}
 for(const x of[-4,-5.6]){box(s,1.2,1,.06,'#d99a5b',x,1.7,-1.37);for(let i=0;i<4;i++)plane(s,.24,.3,['#fff','#ffd84d','#ff9bb5','#8fd3f0'][i],x-.4+i*.27,1.7+(i%2)*.15,-1.33);}
 light(s,{sun:[3,5,5],si:2,hi:2.3,hg:'#d9bd98',area:6});return s;}

function studio(){const s=new T.Scene();plane(s,16,14,'#3d2a6e',0,0,2,{r:[-HALF,0,0]});
 plane(s,16,7,'#4b2f8f',0,3.5,-3);for(const d of[-1,1])plane(s,14,7,'#3a2470',8*d,3.5,2,{r:[0,-HALF*d,0]});plane(s,16,14,'#2b1a55',0,6,2,{r:[HALF,0,0]});plane(s,16,7,'#24164a',0,3.5,9,{r:[0,Math.PI,0]});
 cyl(s,3.3,3.4,.22,'#ff8a3c',0,.11,-.6,{seg:48});cyl(s,3.1,3.1,.24,'#ffd45c',0,.125,-.6,{seg:48});cyl(s,2.7,2.7,.25,'#7d4fd6',0,.13,-.6,{seg:48});
 const neon=new T.MeshStandardMaterial({color:'#ff5fa8',emissive:'#ff5fa8',emissiveIntensity:1.5}),neon2=new T.MeshStandardMaterial({color:'#5fe0ff',emissive:'#5fe0ff',emissiveIntensity:1.3});
 for(let i=0;i<7;i++){const a=-1.15+i*.383;box(s,.09,4.2,.09,i%2?neon:neon2,Math.sin(a)*5.4,2.1,-2.75+(1-Math.cos(a))*1.4,{cast:false});}
 box(s,4.6,1.5,.14,'#ffd45c',0,3.7,-2.85,{rad:.1});plane(s,4.4,1.32,new T.MeshBasicMaterial({map:sign(1100,330,'#5a2fb8',[['CHUYỆN LẠ CÓ THẬT',550,145,104,'#ffe14d'],['trực tiếp cả nước',550,255,76,'#ffffff','Patrick Hand']]),toneMapped:false}),0,3.7,-2.76);
 box(s,1.15,.32,.85,'#e8503a',1.25,.55,-.9,{rad:.12});box(s,1.15,.75,.25,'#e8503a',1.25,.85,-1.25,{rad:.12});for(const a of[-.6,.6])box(s,.2,.5,.85,'#d43f2c',1.25+a,.62,-.9,{rad:.09});
 for(const[x,z]of[[-3.2,1],[0,1.4],[3.2,1]]){box(s,.3,.34,.4,'#23232b',x,5.5,z,{r:[.5,0,0]});const c=new T.Mesh(new T.ConeGeometry(1.0,5.2,24,1,true),new T.MeshBasicMaterial({color:'#fff2c0',transparent:true,opacity:.07,depthWrite:false,side:T.DoubleSide}));c.position.set(x*.6,2.9,z*.2);c.rotation.z=x*.07;s.add(c);}
 for(let r=0;r<3;r++)for(let i=0;i<12;i++){const x=-6+i*1.05+(r%2)*.5,z=4+r*1.1,y=.5+r*.35;sph(s,.3,['#5a3f8f','#6a4aa5','#4c3580'][(i+r)%3],x,y+.55,z);box(s,.6,.6,.35,['#6a4aa5','#4c3580','#5a3f8f'][(i+r)%3],x,y,z,{rad:.15});}
 light(s,{sun:[0,7,6],si:2.6,sc:'#ffe9d0',hs:'#d8c8ff',hg:'#7a4fb0',hi:1.7,area:7});return s;}

function dorm(){const s=new T.Scene();room(s,{w:4.4,d:5,h:3.4,z0:-1.6,floor:basic(rep(speck('#9a9088',['#857b73','#aca29a'],300),2,2)),wall:'#b9b3a4',ceil:'#8f98a0'});
 for(let i=0;i<8;i++)box(s,.05,.06,5,'#7c858d',-2+i*.57,3.38,.9,{rad:.01});for(const[x,y,a]of[[-1.7,2.5,.2],[1.6,.9,-.3],[-.6,2.9,.1]])plane(s,.5,.3,'#a59e8e',x,y,-1.59,{r:[0,0,a]});
 const win=glass();box(s,.85,.8,.08,'#7a5a3a',-1.05,1.75,-1.57);plane(s,.7,.65,win,-1.05,1.75,-1.52);for(const a of[-.18,0,.18])cyl(s,.015,.015,.65,'#5a4632',-1.05+a,1.75,-1.5);s.userData.win=win;
 box(s,2.1,.12,1,'#6b7480',.4,.42,-1.0);box(s,2.05,.08,.95,'#d9cfae',.4,.52,-1.0,{rad:.03});box(s,.4,.12,.6,'#8fa8c9',1.2,.62,-1.0,{rad:.05});for(const x of[-.6,1.4])for(const z of[-1.45,-.55])cyl(s,.03,.03,.42,'#6b7480',x,.2,z);
 cyl(s,.012,.012,1.02,'#33303a',.62,2.9,-.7);const bm=new T.MeshStandardMaterial({color:'#fff4c4',emissive:'#ffdf8a',emissiveIntensity:3});sph(s,.075,bm,.62,2.34,-.7);cyl(s,.04,.04,.08,'#33303a',.62,2.42,-.7);s.userData.bm=bm;const pl=new T.PointLight('#ffca78',0,8,1.4);pl.position.set(.62,2.2,-.45);pl.layers.enable(1);s.add(pl);s.userData.lamp=pl;
 box(s,.9,.03,.03,'#5a4632',1.35,2.1,-1.55);for(const[x,c]of[[1.1,'#4c86c9'],[1.5,'#ff8a3c']])box(s,.32,.5,.06,c,x,1.82,-1.52,{rad:.05});sph(s,.17,'#ffd23f',-1.75,1.0,-1.3,{sc:[1,.75,1]});cyl(s,.24,.24,.03,'#ffd23f',-1.75,.93,-1.3);box(s,.5,.88,.45,'#8a6a48',-1.75,.44,-1.3);
 light(s,{sun:[2,5,5],si:1.7,hi:1.6,hg:'#a59a8a',area:5});nightMode(s,win,'#bfe6ff',{lamp:8,nh:.85,day:1.7,hemi:1.6});return s;}

function workshop(){const s=new T.Scene();room(s,{w:9,d:8,h:3.6,z0:-2.6,floor:basic(rep(speck('#c9c2b4',['#b5ad9d','#d9d3c6'],300),4,4)),wall:'#cfe0e6',base:'#5b7f8f'});
 for(let i=0;i<3;i++){box(s,2.2,.05,.12,new T.MeshStandardMaterial({color:'#fff',emissive:'#eef6ff',emissiveIntensity:1.6}),-2.8+i*2.8,3.3,.2,{cast:false});}
 for(const z of[-1.5,.45])for(const x of z<0?[-3,-1.0,3]:[-.05]){box(s,1.35,.07,.7,'#e0b27c',x,.78,z);for(const a of[-.58,.58])box(s,.06,.76,.6,'#6b7480',x+a,.38,z);box(s,.5,.09,.2,'#f4f4f4',x+.2,.86,z);box(s,.12,.3,.16,'#f4f4f4',x+.4,1.0,z,{rad:.04});box(s,.46,.12,.15,'#f4f4f4',x+.2,1.14,z,{rad:.05});cyl(s,.012,.012,.2,'#9aa3ad',x+.02,.98,z);cyl(s,.09,.09,.04,'#e8503a',x+.5,1.08,z,{r:[0,0,HALF]});box(s,.5,.03,.45,['#ff8fb3','#8fd3f0','#ffd84d'][Math.abs(Math.round(x))%3],x-.35,.83,z,{rad:.01});}
 for(let i=0;i<6;i++)cyl(s,.14,.14,1.5,['#e8503a','#4c86c9','#ffd84d','#58b35a','#b5476a','#8fd3f0'][i],-4.1+(i%3)*.3,.75+(i>2?.0:.0),-2.3+(i>2?.32:0));
 box(s,1.5,.95,.12,'#23232b',1.05,2.35,-2.5,{rad:.05});const c=document.createElement('canvas');c.width=700;c.height=420;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;plane(s,1.38,.83,new T.MeshBasicMaterial({map:t,toneMapped:false}),1.05,2.35,-2.43);s.userData.tv=f=>{f(c.getContext('2d'));t.needsUpdate=true;};
 light(s,{sun:[2,6,6],si:2,hi:2.1,hg:'#b0a898',area:7});return s;}
export {room,nightMode,glass};
export const longSets=()=>({bedroom:bedroom(),clinic:clinic(),hall:hall(),studio:studio(),dorm:dorm(),workshop:workshop()});
