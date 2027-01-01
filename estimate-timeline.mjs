// Provisional timing so the picture can be staged before the voices exist.
import fs from 'fs';let t=.15;const lines=JSON.parse(fs.readFileSync(`${process.env.TAP}/loi.json`,'utf8')).map(([id,v,text,gap])=>{const w=text.split(/\s+/),dur=.25+w.length*.215;const l={id,v,text,gap,dur,start:t,words:w.map((x,i)=>[.05+i*.215,.2,x]),env:Array.from({length:Math.ceil(dur*30)},(_,i)=>.5+.5*Math.sin(i*1.1))};t+=dur+gap;return l;});
fs.writeFileSync(`${process.env.TAP}/work/timeline.json`,JSON.stringify({total:t,lines}));console.log(t);
