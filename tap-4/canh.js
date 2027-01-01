// Danh sách cảnh tập 4. Mỗi mục: [mã câu, thứ tự chữ | "+giây sau câu" | "phần câu", cảnh].
import {boom,rays,C,armsUp} from '/dung-canh.js';
import {H,A,BB,CB1} from '/tap/canh-1.js';
import {D,E,FF,GG1} from '/tap/canh-2.js';
import {I,J,KK,L,MM,N} from '/tap/canh-3.js';
import {datDo,KN,q} from '/tap/do-dung.js';
export const SHOTS=[...H,...A,...BB,...CB1,...D,...E,...FF,...GG1,...I,...J,...KK,...L,...MM,...N];
export const before=(s,list,ud)=>datDo(s,ud);
const gian={mood:'angry',brow:[8,.55],talk:1};
export const THUMBS=[{...KN,night:0,cam:[.1,.62,1.75,.12,.5,.3,44],blur:4,ents:[C('me',.62,-.35,{...gian,turn:-.35,look:[-.8,.8],lean:-.14,handL:[-62,-10],modeL:'point',frontL:1},{k:.88}),q('you',-.34,.55,.36,{mood:'shock',turn:.2,look:[.6,-.8],...armsUp})],fx:[rays('rgba(255,120,90,.5)',34,560),boom('BỊ QUÁT',500,170,170,0,'#fff'),boom('LÀ BÉ LẠI?!',560,365,150,0)],T:2,still:1,nopop:1}];
