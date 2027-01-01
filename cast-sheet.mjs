// node cast-sheet.mjs out.png [extra|ban|ngoai]  -> reference picture of the main cast, the supporting cast, the friends' homes, or mum's family (drawn by stage/cast-sheet.js)
// node cast-sheet.mjs out.png avatar|cover  -> fanpage pictures (drawn by stage/fanpage.js)
import http from 'http';import fs from 'fs';import path from 'path';import puppeteer from 'puppeteer-core';
const mime={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const u=q.url.split('?')[0];if(u==='/'){r.setHeader('content-type','text/html');return r.end(fs.readFileSync('stage/index.html','utf8').replace(/<script type="module".*?<\/script>/,''));}
 fs.readFile(u.startsWith('/nm/')?path.join('node_modules',u.slice(4)):path.join('stage',u),(e,d)=>{if(e){r.statusCode=404;return r.end();}r.setHeader('content-type',mime[path.extname(u)]||'application/octet-stream');r.end(d);});});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const br=await puppeteer.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{const p=await br.newPage();p.on('pageerror',e=>{console.log('[err]',e.message);process.exitCode=1;});await p.goto(`http://127.0.0.1:${srv.address().port}/`);
 const d=await p.evaluate(async x=>/^(avatar|cover)$/.test(x)?(await import('/fanpage.js')).fanpage(x):(await import('/cast-sheet.js')).castSheet(x),process.argv[3]||'');fs.writeFileSync(process.argv[2],Buffer.from(d.split(',')[1],'base64'));console.log('ok');}
finally{await br.close();srv.close();}
