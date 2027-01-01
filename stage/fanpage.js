// Fanpage pictures: the round avatar (1024x1024) and the cover (1640x720).
// Facebook trims the cover's sides on phones and its top/bottom on computers, so everything important sits in x 180..1460, y 48..672.
import {SPEC,drawChar} from './characters.js';
import {P} from './props.js';
const INK='#2a1d4e';
function room(c,W,H,floor){let g=c.createLinearGradient(0,0,0,floor);g.addColorStop(0,'#ffd98a');g.addColorStop(1,'#ffb866');c.fillStyle=g;c.fillRect(0,0,W,floor);
 g=c.createRadialGradient(W/2,floor*.62,30,W/2,floor*.62,W*.5);g.addColorStop(0,'rgba(255,250,225,.85)');g.addColorStop(1,'rgba(255,250,225,0)');c.fillStyle=g;c.fillRect(0,0,W,floor);
 g=c.createLinearGradient(0,floor,0,H);g.addColorStop(0,'#c9793f');g.addColorStop(1,'#a85c30');c.fillStyle=g;c.fillRect(0,floor,W,H-floor);c.fillStyle='rgba(42,29,78,.35)';c.fillRect(0,floor-3,W,6);}
function lights(c,W,y,sag,n){const at=u=>[u*W,y+Math.sin(u*Math.PI*4)**2*sag];c.strokeStyle=INK;c.lineWidth=4;c.beginPath();for(let i=0;i<=120;i++){const p=at(i/120);i?c.lineTo(...p):c.moveTo(...p);}c.stroke();
 const cols=['#ff5d73','#ffd45c','#5cc98a','#5aa7e8'];for(let i=0;i<n;i++){const[x,yy]=at((i+.5)/n);c.save();c.translate(x,yy+13);c.fillStyle=cols[i%4];c.shadowColor=cols[i%4];c.shadowBlur=22;c.beginPath();c.ellipse(0,0,9,13,0,0,7);c.fill();c.shadowBlur=0;c.lineWidth=3;c.stroke();c.restore();}}
const shadow=(c,x,y,r)=>{c.fillStyle='rgba(42,20,50,.24)';c.beginPath();c.ellipse(x,y,r,r*.17,0,0,7);c.fill();};
const put=(c,id,x,y,k,p)=>{shadow(c,x,y+3,74*k);c.save();c.translate(x,y);c.scale(k,k);drawChar(c,id,p,.4);c.restore();};
function title(c,s,x,y,px,fill,w){c.font=`800 ${px}px 'Baloo 2'`;c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=INK;c.strokeText(s,x,y+px*.05);c.strokeText(s,x,y);c.fillStyle=fill;c.fillText(s,x,y);}
export async function fanpage(which){
 await document.fonts.load("800 40px 'Baloo 2'",'Nhà Mình Lạ Lắm');await document.fonts.load("40px 'Patrick Hand'",'Chuyện về những điều mình chưa dám nói.');
 const av=which==='avatar',W=av?1024:1640,H=av?1024:720,k=document.createElement('canvas');k.width=W;k.height=H;const c=k.getContext('2d');
 if(av){room(c,W,H,820);
  const head=(id,x,y,z,p)=>{const S=SPEC[id];c.save();c.translate(x,y);c.scale(z,z);c.translate(0,S.LL+S.TH+S.hh*.82);drawChar(c,id,p,.4);c.restore();};
  head('you',395,440,2.55,{mood:'happy',mouth:'grin',turn:.15});head('na',672,610,2.3,{mood:'happy',mouth:'smile',turn:-.12});
 }else{room(c,W,H,560);lights(c,W,14,30,26);
  title(c,'Nhà Mình Lạ Lắm',W/2,160,118,'#fff',24);
  c.font="42px 'Patrick Hand'";c.fillStyle=INK;c.fillText('Chuyện về những điều mình chưa dám nói.',W/2,250);
  const y=650;
  put(c,'ong',300,y-26,1.0,{mood:'happy',mouth:'smile'});put(c,'ba',452,y-26,1.0,{mood:'happy',mouth:'smile'});
  put(c,'bo',1180,y-26,1.0,{mood:'happy',mouth:'smile'});put(c,'me',1022,y-26,1.0,{mood:'tender',mouth:'smile'});
  put(c,'bao',1340,y-6,1.0,{mood:'grin'});
  put(c,'you',690,y,1.1,{mood:'happy',mouth:'grin',turn:.15});put(c,'na',858,y,1.1,{mood:'happy',mouth:'smile',turn:-.1});}
 return k.toDataURL('image/png');}
