// Episode 3 cut list. Each entry: [script line, word index | "+seconds after line" | "fraction of line", shot].
import {basic,sign} from '/sets.js';
import {boom,rays,cross} from '/dung-canh.js';
import {K,lung,tuLop,khungCua} from '/tap/do-dung.js';
import {H,G,TT,UU} from '/tap/canh-1.js';
import {Q,DD,LL,KK} from '/tap/canh-2.js';
import {CC,M,XX,YY,V,Z} from '/tap/canh-3.js';
export const SHOTS=[...H,...G,...TT,...UU,...Q,...DD,...LL,...KK,...CC,...M,...XX,...YY,...V,...Z];
// Episode 1's blackboard says Friday; this lesson is on Monday. Built on first use, once the handwriting font has loaded.
const bang={},taoBang=q=>basic(sign(1024,300,'#2f6b55',[['Thứ Hai — Tiết 1: TOÁN',512,70,48,'#f5fff5','Patrick Hand'],[q,330,200,80,'#ffe98a','Patrick Hand'],['Lớp 1A',840,240,44,'#ffffff','Patrick Hand']]));
export const before=(s,list,ud)=>{if(ud.tent){ud.khung||=khungCua(ud.tent.parent);ud.khung.visible=!!s.khung;}if(ud.bang){ud.tuCuoi||=tuLop(ud.bang.parent);const q=s.bang2?'7 + 2 = ?':'3 + 5 = ?';ud.bang.material=bang[q]||=taoBang(q);}};
const nang=c=>({mood:'angry',...cross,...c});
export const THUMBS=[{...K,cam:[.1,.8,2.5,-.05,.88,.3,40],blur:4,ents:lung(.45,.3,nang(),nang()),fx:[rays('rgba(255,255,255,.45)',30,560),boom('GIẬN NHAU',430,170,148,0,'#fff'),boom('DÍNH CHẶT?!',440,355,144,0)],T:2,still:1,nopop:1}];
