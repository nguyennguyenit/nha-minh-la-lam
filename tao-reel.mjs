// Lấy lời đã thu của một tập làm thành reel:  TAP=reel/1 node tao-reel.mjs
// reel/N/cat.json: tu = tập nguồn, dong = mã câu theo thứ tự, nghi = số giây nghỉ trước một câu (bỏ trống thì giữ nhịp của phim), duoi = số giây sau câu cuối
import fs from 'fs';
const R=process.env.TAP;if(!/^reel\/\d+$/.test(R||'')){console.error('Chưa chọn reel. Ví dụ: TAP=reel/1 node tao-reel.mjs');process.exit(1);}
// reel có loi.json thì câu trong đó là lời thu riêng (thu bằng make-voices.py, căn bằng align.py), không lấy từ tập
const cfg=JSON.parse(fs.readFileSync(`${R}/cat.json`)),src=JSON.parse(fs.readFileSync(`${cfg.tu}/work/timeline.json`)).lines,rieng=fs.existsSync(`${R}/loi.json`)?JSON.parse(fs.readFileSync(`${R}/work/loi-rieng.json`)).lines:[];
fs.mkdirSync(`${R}/audio`,{recursive:true});fs.mkdirSync(`${R}/work`,{recursive:true});
let end=0,prev=-2;const lines=cfg.dong.map((id,k)=>{const r=rieng.find(l=>l.id===id);if(r){const start=+(end+(cfg.nghi?.[id]??(k===0?.15:.35))).toFixed(3);end=start+r.dur;prev=-2;return{...r,start};}
 const i=src.findIndex(l=>l.id===id);if(i<0)throw Error('Không có câu '+id);const l=src[i];
 const gap=cfg.nghi?.[id]??(k===0?.15:i===prev+1?l.start-src[prev].start-src[prev].dur:.35);
 const start=+(end+gap).toFixed(3);end=start+l.dur;prev=i;fs.copyFileSync(`${cfg.tu}/audio/${id}.npy`,`${R}/audio/${id}.npy`);return{...l,start};});
const total=+(end+(cfg.duoi??1)).toFixed(2);fs.writeFileSync(`${R}/work/timeline.json`,JSON.stringify({total,lines}));
console.log(R,'dài',total,'giây;',lines.map(l=>l.id+' '+l.start).join(', '));
