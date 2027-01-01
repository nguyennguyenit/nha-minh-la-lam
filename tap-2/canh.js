// Episode 2 cut list. Each entry: [script line, word index | "+seconds after line" | "fraction of line", shot].
import {H,O,R} from '/tap/canh-1.js';
import {V,S,KK} from '/tap/canh-2.js';
import {CC,L,M,WW} from '/tap/canh-3.js';
import {D,EE,Z} from '/tap/canh-4.js';
export const SHOTS=[...H,...O,...R,...V,...S,...KK,...CC,...L,...M,...WW,...D,...EE,...Z];
// some shots squash the blanket house while it is put up or taken down
export const before=(s,list,ud)=>{if(ud.tent)ud.tent.scale.set(1,1,1);};
export const THUMBS=[{...SHOTS.find(s=>s[0]==='H4')[2],T:2,still:1,nopop:1}];
