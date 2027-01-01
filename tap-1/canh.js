// Episode 1: what main.js needs from an episode.
import {SHOTS as FIRST,THUMB as T0} from './shots.js';
import {LONG,LONG_THUMB} from './shots-long.js';
// the long episode replaces the kitchen version of these lines with the night-sky one
const redone=new Set(LONG.map(s=>s[0]));
export const SHOTS=[...FIRST.filter(s=>!redone.has(s[0])),...LONG];
export const THUMBS=[T0,LONG_THUMB];
// the scoreboard follows the match
export const before=(s,list,ud)=>{if(ud.score){const n=list.indexOf(s),k8=list.findIndex(q=>q.id==='K8'),k10=list.findIndex(q=>q.id==='K10');ud.score(n>=k8?60:41,61,n>=k10?'00:03':n>=k8?'00:12':'00:58');}};
