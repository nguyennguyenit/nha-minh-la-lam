// The dark corridor outside the bathroom: a door standing ajar with the light on inside.
import * as T from 'three';
import {box,cyl,sph,plane,basic,sign,tiles,wood,rep,light} from './sets.js';
import {room,nightMode,glass} from './sets-long.js';
export function dem(){const s=new T.Scene();room(s,{w:7.6,d:4.6,h:2.8,z0:-1.4,floor:basic(rep(wood('#c98d5a','#a56a3e'),4,2.4)),wall:'#a9bfd0',base:'#fffaf0'});
 // the lit bathroom seen through the gap, drawn just in front of the wall
 plane(s,.86,2.04,new T.MeshBasicMaterial({map:rep(tiles('#fff3c9','#ffe9a8','#e8c878'),3,7),toneMapped:false}),.72,1.02,-1.375);
 for(const x of[.24,1.2])box(s,.1,2.16,.12,'#fffaf0',x,1.08,-1.36);box(s,1.06,.1,.12,'#fffaf0',.72,2.12,-1.36);
 const g=new T.Group();box(g,.86,2.02,.05,'#7fb0a4',-.43,1.02,0);for(const y of[.55,1.5])box(g,.62,.68,.02,'#6a9b90',-.43,y,.03,{rad:.02});sph(g,.04,'#ffd84d',-.78,1.0,.07);g.position.set(1.17,0,-1.33);s.add(g);s.userData.canh=g;
 plane(s,.5,.3,basic(sign(250,150,'#fffdf4',[['WC',125,104,100,'#2f7f9d']],{border:'#8a5a34'})),.72,2.38,-1.37);
 const win=glass();box(s,1.1,1.0,.08,'#fff',-1.75,1.72,-1.37);plane(s,.96,.86,win,-1.75,1.72,-1.32);box(s,.04,.86,.03,'#fff',-1.75,1.72,-1.31);box(s,.96,.04,.03,'#fff',-1.75,1.72,-1.31);s.userData.win=win;
 const mo=sph(s,.09,new T.MeshStandardMaterial({color:'#fff6cf',emissive:'#fff0b0',emissiveIntensity:0}),-1.55,1.9,-1.33,{cast:false,});s.userData.mo=mo;
 box(s,.62,.78,.36,basic(wood('#c98b52','#9a5f33')),2.35,.39,-1.16,{rad:.03});cyl(s,.1,.07,.24,'#4c86c9',2.35,.9,-1.16);sph(s,.17,'#6fae4f',2.35,1.12,-1.16);
 box(s,1.0,.02,.5,'#f28c8c',.55,.012,-.75,{rad:.01,cast:false}).layers.disable(1);
 const pl=new T.PointLight('#ffcf80',0,5.5,1.3);pl.position.set(.36,1.25,-.95);pl.layers.enable(1);s.add(pl);s.userData.lamp=pl;
 light(s,{sun:[-3,5,5],si:1.6,hi:1.7,hg:'#a59a8a',area:5});nightMode(s,win,'#bfe6ff',{lamp:7,nh:.95,day:1.6,hemi:1.7});const md=s.userData.mode;s.userData.mode=n=>{md(n);mo.material.emissiveIntensity=n?1.6:0;};
 s.userData.reset=()=>{g.rotation.y=.5;};s.userData.reset();return s;}
