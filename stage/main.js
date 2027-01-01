import * as T from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {makeSets} from './sets.js';
import {longSets} from './sets-long.js';
import {khach} from './sets-khach.js';
import {dem} from './sets-dem.js';
import {drawChar,SPEC} from './characters.js';
import {P} from './props.js';
// /tap/ is the folder of the episode being built (see render.mjs)
import * as EP from '/tap/canh.js';
const {SHOTS,THUMBS,before}=EP;
// an episode is 1920x1080 unless it says otherwise (reels are 1080x1920)
const [W,H]=EP.SIZE||[1920,1080],U=1/215;
const tl=await (await fetch('/timeline.json')).json();
for(const [f,s] of [["800 40px 'Baloo 2'",'Ấơưđ Abc'],["40px 'Patrick Hand'",'Ấơưđ Abc']])await document.fonts.load(f,s);
const R=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.toneMapping=T.NeutralToneMapping;R.toneMappingExposure=1;
const sets={...makeSets(),...longSets(),khach:khach(),dem:dem()},cam=new T.PerspectiveCamera(35,W/H,.05,1200);
const comp=new EffectComposer(R,new T.WebGLRenderTarget(W,H,{samples:4,type:T.HalfFloatType}));const rp=new RenderPass(sets.home,cam),ao=new GTAOPass(sets.home,cam,W,H);ao.updateGtaoMaterial({radius:.45,distanceExponent:1.4,thickness:1,scale:1.25,samples:12});ao.updatePdMaterial({rings:2,samples:12,radius:6});comp.addPass(rp);comp.addPass(ao);comp.addPass(new OutputPass());
const out=document.getElementById('out');out.width=W;out.height=H;const g=out.getContext('2d',{willReadFrequently:true});const chl=new OffscreenCanvas(W,H),cg=chl.getContext('2d');
const pm=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}),pool=[];
function proxy(i){if(!pool[i]){const q=new T.Group(),h=new T.Mesh(new T.SphereGeometry(1,16,12),pm),b=new T.Mesh(new T.CapsuleGeometry(1,1,4,12),pm);h.castShadow=b.castShadow=true;q.add(h,b);q.h=h;q.b=b;pool[i]=q;}return pool[i];}
const tiny=new T.WebGLRenderTarget(8,8);
const lines=Object.fromEntries(tl.lines.map(l=>[l.id,l]));
const order=new Map(tl.lines.map((l,i)=>[l.id,i]));
const ALL=SHOTS.map((s,i)=>[s,i]).sort((a,b)=>order.get(a[0][0])-order.get(b[0][0])||a[1]-b[1]).map(x=>x[0]);
export const list=ALL.map(([id,w,s])=>{const l=lines[id];if(!l)throw Error('line '+id);let at=l.start;if(typeof w==='number'&&w){const wd=l.words[Math.min(w,l.words.length-1)];at+=wd?wd[0]-.04:0;}if(typeof w==='string')at=w[0]==='+'?l.start+l.dur+parseFloat(w.slice(1)):l.start+l.dur*parseFloat(w);if(s.pre)at-=s.pre;return{...s,id,at};});
list.forEach((s,i)=>{s.end=i+1<list.length?list[i+1].at:tl.total;s.T=s.end-s.at;if(s.T<.2)console.warn('short',s.id,i,s.T.toFixed(2));});list[0].at=0;list[0].T=list[0].end;
const WHO={BE:['k2'],B:['you','youteam','youcape','youbad','youpj'],BO:['bo'],MC:['mc'],BS:['bs'],BAO:['bao'],CO:['co'],NA:['na','na10'],NAT:['nat'],NAL:['nal'],CHU:['chu'],ME:['me'],ONG:['ong'],BA:['ba']};
const talkAt=(c,t)=>{for(const l of tl.lines)if(t>=l.start&&t<l.start+l.dur&&(WHO[l.v]||[]).includes(c)){const k=(t-l.start)*30,i=Math.floor(k);return (l.env[i]||0)*(1-k%1)+(l.env[i+1]||0)*(k%1);}return 0;};
const v=new T.Vector3(),vd=new T.Vector3();
function proj(x,y,z){v.set(x,y,z).project(cam);const px=(v.x+1)/2*W,py=(1-v.y)/2*H;vd.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);const d=-vd.z;return{x:px,y:py,d,s:H/(2*Math.tan(cam.fov*Math.PI/360)*d)};}
const E3=u=>1-Math.pow(1-Math.min(1,Math.max(0,u)),3);
window.sfx=()=>{const o=[];for(const s of list)for(const[n,dt,vol]of s.sfx||[])o.push([n,+(s.at+dt).toFixed(3),vol??1]);return o;};
window.shotInfo=()=>list.map((s,i)=>[i,s.id,+s.at.toFixed(2),+s.T.toFixed(2)]);window.total=tl.total;
window.frame=(time)=>{let s=list[0];for(const q of list)if(q.at<=time+1e-6)s=q;draw(s,time-s.at,time);if(EP.overlay){g.save();EP.overlay(g,time,tl);g.restore();}};
function draw(s,t,time){
 g.setTransform(1,0,0,1,0,0);g.filter='none';g.globalAlpha=1;g.setLineDash([]);g.clearRect(0,0,W,H);
 if(s.flat){g.save();s.flat(g,t,s.T,{drawChar,P,time,talkAt});g.restore();}
 else{
 const sc=sets[s.set],ud=sc.userData,c=s.cam;if(ud.mode)ud.mode(s.night?1:0);if(ud.reset)ud.reset();if(before)before(s,list,ud);if(ud.bed)ud.bed.position.y=0;if(ud.drawer)ud.drawer.position.z=-1.56;if(s.on)s.on(ud,t,s.T,sc);
 if(ud.clouds)ud.clouds.forEach((k,i)=>{k.userData.x??=k.position.x;k.userData.y??=k.position.y;k.position.x=k.userData.x-((time*.12*(1+i%3*.4))%3);k.position.y=k.userData.y+(s.wind||0)*time%16*(s.wind?-1:0);if(s.wind){const r=((k.userData.y+8-(t*s.wind)*(1+i%3*.3))%18+18)%18-8;k.position.y=r;}});
 const e=s.ease==='lin'?t/s.T:E3(t/(s.move||s.T)),p=c.slice(0,3),l=c.slice(3,6);const c2=s.cam2;
 if(c2)for(let i=0;i<3;i++){p[i]+=(c2[i]-p[i])*e;l[i]+=(c2[i+3]-l[i])*e;}else if(!s.still){const k=.05*(t/s.T);for(let i=0;i<3;i++)p[i]+=(l[i]-p[i])*k;}
 if((s.ents||[]).some(e=>e.seat)){p[1]+=.18;l[1]+=.18;}const sh=(s.shake||0)*Math.exp(-t*(s.shakeDecay??5));p[0]+=Math.sin(t*71)*sh;p[1]+=Math.cos(t*83)*sh;l[0]+=Math.sin(t*61)*sh;l[1]+=Math.cos(t*77)*sh;
 cam.fov=c2&&c2[6]?(c[6]||35)+(c2[6]-(c[6]||35))*e:(c[6]||35);cam.near=.05;cam.far=1200;cam.position.set(...p);cam.up.set(Math.sin(s.dutch||0),Math.cos(s.dutch||0),0);cam.lookAt(...l);cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.layers.set(0);
 const ents=(s.ents||[]).map((en,i)=>{const a=en.a?en.a(t,s.T,time):{};const q={...en,...a,i};q.p={...(en.p||{}),...(a.p||{})};q.y=(q.y||0);return q;}).filter(q=>!q.hide);
 // shadow casters stand in for the flat puppets
 const used=[];ents.forEach((q,i)=>{if(!q.c||q.noShadow||q.alpha<=0)return;const m=proxy(i),S=SPEC[q.c],k=(q.k||1)*(q.alpha??1);m.position.set(q.x,q.y,q.z);const by=(S.LL+S.TH*.45)*U*k,hy=(S.LL+S.TH+S.hh*.82)*U*k;m.b.position.set(0,by,0);m.b.scale.set(S.TH*.36*U*k,(S.LL+S.TH)*.32*U*k,S.TH*.25*U*k);m.h.position.set(0,hy,0);m.h.scale.set(S.hw*U*k,S.hh*U*k,S.hw*.7*U*k);sc.add(m);used.push(m);});
 R.shadowMap.needsUpdate=true;R.setRenderTarget(tiny);R.render(sc,cam);R.setRenderTarget(null);used.forEach(m=>sc.remove(m));
 rp.scene=sc;rp.camera=cam;ao.scene=sc;ao.camera=cam;ao.enabled=s.set!=='sky';R.setClearColor(0,1);comp.render();
 const bl=s.blur??1.6;g.filter=bl?`blur(${bl}px)`:'none';const m=bl*2;g.drawImage(R.domElement,-m,-m,W+2*m,H+2*m);g.filter='none';
 for(const q of ents){const pr=proj(q.x,q.y,q.z);q.pr=pr;}
 const vis=ents.filter(q=>q.pr.d>.1).sort((a,b)=>b.pr.d-a.pr.d||a.i-b.i);
 const bg=null,flush=(d)=>{cg.setTransform(1,0,0,1,0,0);g.drawImage(chl,0,0);cg.clearRect(0,0,W,H);if(s.fg===false||d<.6)return;cam.far=Math.max(.2,d-.14);cam.updateProjectionMatrix();cam.layers.set(1);R.setRenderTarget(null);R.setClearColor(0,0);R.clear();R.render(sc,cam);g.drawImage(R.domElement,0,0);cam.far=1200;cam.updateProjectionMatrix();cam.layers.set(0);};
 let last=null;cg.setTransform(1,0,0,1,0,0);cg.clearRect(0,0,W,H);
 for(let i=0;i<vis.length;i++){const q=vis[i];if(last!==null&&last-q.pr.d>.35&&!q.over){flush(last);last=q.pr.d;}if(last===null)last=q.pr.d;
  const k=q.pr.s*U*(q.k||1);cg.save();cg.setTransform(k,0,0,k,q.pr.x,q.pr.y);
  if(q.alpha!==undefined)cg.globalAlpha=q.alpha;
  if(q.c){const h=Math.sin((q.i+1)*37.7)*3,b=((time+h+9)%3.1)<.13;const pop=s.nopop?0:-.055*Math.exp(-t*8)*Math.cos(t*24);const ps={blink:b?1:0,talk:q.mute?0:talkAt(q.c,time),phase:q.i*1.7,...q.p};ps.squash=(ps.squash||0)+pop;if(ps.spin!==undefined){const cs=Math.cos(ps.spin);cg.scale(Math.abs(cs)<.14?.14*Math.sign(cs||1):cs,1);}drawChar(cg,q.c,ps,time);}
  else{if(q.rot)cg.rotate(q.rot);if(q.flip)cg.scale(-1,1);P[q.pr0||q.prop](cg,{t:time,...(q.o||{})});}
  cg.restore();}
 if(last!==null){if(s.tint!==0){const n=s.night;cg.setTransform(1,0,0,1,0,0);cg.globalCompositeOperation='source-atop';const gr=cg.createLinearGradient(0,0,0,H);if(n){gr.addColorStop(0,'rgba(255,190,90,.14)');gr.addColorStop(1,'rgba(50,30,110,.26)');}else{gr.addColorStop(0,'rgba(255,240,200,.05)');gr.addColorStop(1,'rgba(70,50,110,.1)');}cg.fillStyle=gr;cg.fillRect(0,0,W,H);cg.globalCompositeOperation='source-over';}flush(last);}
 if(s.night){const gr=g.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.5,H*1.1);gr.addColorStop(0,'rgba(20,8,50,0)');gr.addColorStop(1,'rgba(20,8,50,.5)');g.fillStyle=gr;g.fillRect(0,0,W,H);}
 }
 g.setTransform(1,0,0,1,0,0);g.filter='none';for(const f of s.fx||[]){g.save();f(g,t,s.T,time,proj);g.restore();}
}
window.grab=(time,q)=>{window.frame(time);return new Promise(r=>out.toBlob(b=>b.arrayBuffer().then(r),'image/jpeg',q||.93));};
window.post=async(a,b,fps,ch)=>{for(let i=a;i<b;i++){const buf=await window.grab(i/fps,.94);await fetch(`/f/${ch}`,{method:'POST',body:buf});}return b-a;};
window.sheet=async(times,cols,w,plain)=>{const h=Math.round(w*H/W),c=document.createElement('canvas');c.width=cols*w;c.height=Math.ceil(times.length/cols)*h;const x=c.getContext('2d');times.forEach((t,i)=>{window.frame(t);x.drawImage(out,(i%cols)*w,Math.floor(i/cols)*h,w,h);if(plain)return;x.fillStyle='#000';x.fillRect((i%cols)*w,Math.floor(i/cols)*h,78,20);x.fillStyle='#ff0';x.font='15px sans-serif';let k=0;list.forEach((s,j)=>{if(s.at<=t+1e-6)k=j;});x.fillText(k+' '+list[k].id,(i%cols)*w+4,Math.floor(i/cols)*h+15);});return c.toDataURL('image/jpeg',.85);};
window.thumb=(long)=>{draw(THUMBS[long]||THUMBS[0],1.4,500);return out.toDataURL('image/png');};
window.ready=true;
