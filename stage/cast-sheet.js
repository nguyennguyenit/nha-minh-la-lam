// Reference pictures of the main and supporting cast, drawn with the same puppets as the film.
import {SPEC,drawChar} from './characters.js';
import {P} from './props.js';
const CAST=[['you','Tuấn',['smug','sweat','tender']],['na','Na',['angry','sad','happy']],['me','Mẹ (Mai)',['tired','tender','shock']],['bo','Bố (Dũng)',['grin','tired','tender']],['ong','Ông nội',['deadpan','shock','happy']],['ba','Bà nội',['suspicious','angry','happy']],['bao','Bảo',['grin','sad','yell']]];
const EXTRA=[['fish','Cá "Chó"'],['bear','Gấu Bông'],['cat','Mèo Mướp'],['tu','Cô Tư',['suspicious','shock','yell']],['co','Cô Thảo',['suspicious','deadpan','happy']]];
const BAN=[['bao','Bảo',['grin','sad','yell']],['vu','Vú Hiền',['worry','tender','happy']],['manh','Minh Anh',['neutral','tired','happy']],['hanh','Cô Hạnh',['tired','worry','tender']]];
const NGOAI=[['ongn','Ông ngoại',['yell','grin','sad']],['ban','Bà ngoại',['worry','happy','tired']],['cau','Cậu',['grin','smug','tender']],['dog','Chó "Cá"']];
const PROPS={dog:c=>{c.scale(1.5,1.5);P.dog(c,{t:.3});},fish:c=>{c.translate(0,-104);c.scale(.95,.95);P.fish(c,{t:.9,renamed:1});},cat:c=>{c.scale(1.6,1.6);P.cat(c,{t:.4,lx:-1});},bear:c=>{c.scale(1.45,1.45);P.bear(c,{paper:1});}};
export async function castSheet(which){
 const list={extra:EXTRA,ngoai:NGOAI,ban:BAN}[which]||CAST;await document.fonts.load("28px 'Patrick Hand'",'Lu Chó (chó)');
 await document.fonts.load("800 40px 'Baloo 2'",'Tuấn Mẹ (Mai) Bố (Dũng) Ông Bà Bảo Cá Chó Gấu Cô Tư Thảo Mèo Mướp ngoại Cậu Vú Hiền Minh Anh Hạnh');
 const k=document.createElement('canvas');k.width=1920;k.height=1080;const c=k.getContext('2d');
 c.fillStyle='#fdf3e1';c.fillRect(0,0,1920,1080);c.fillStyle='#f2dfbf';c.fillRect(0,610,1920,470);
 const W=1920/list.length;
 list.forEach(([id,name,moods],i)=>{const S=SPEC[id],x=W*(i+.5);
  c.fillStyle='rgba(60,30,60,.16)';c.beginPath();c.ellipse(x,655,92,15,0,0,Math.PI*2);c.fill();
  c.save();c.translate(x,652);if(PROPS[id])PROPS[id](c);else{c.scale(1.42,1.42);drawChar(c,id,{mood:moods[2]==='shock'?'tender':'neutral',lid:.12,mouth:'smallsmile'},.4);}c.restore();
  c.fillStyle='#2a1d4e';c.font="800 46px 'Baloo 2'";c.textAlign='center';c.fillText(name,x,748);
  if(moods)moods.forEach((m,j)=>{const r=j===0?72:54,px=j===0?x:x+(j===1?-61:61),py=j===0?848:990;c.save();c.beginPath();c.arc(px,py,r,0,Math.PI*2);c.fillStyle='#fff';c.fill();c.lineWidth=5;c.strokeStyle='#2a1d4e';c.stroke();c.clip();
   const z=r/Math.max(S.hw,S.hh)*.8;c.translate(px,py+r*.06);c.scale(z,z);c.translate(0,S.LL+S.TH+S.hh*.82);drawChar(c,id,{mood:m},.4);c.restore();});});
 return k.toDataURL('image/png');}
