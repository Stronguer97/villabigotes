/* Regenera www/img y www/piezas.js: node arte/generar.js. Hace falta Playwright con Chromium. */
/* Los interiores, aparte: node arte/generar.js dentro [bar rasca...] */
const SOLO=process.argv[2]==='dentro',CUAL=process.argv.slice(3);
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const raiz=path.join(__dirname,'..'),tipo={'.js':'text/javascript','.html':'text/html'};
const s=http.createServer((q,a)=>{const f=path.join(raiz,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(raiz)||!fs.existsSync(f)){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':tipo[path.extname(f)]||'application/octet-stream'});a.end(fs.readFileSync(f))}).listen(0,'127.0.0.1',async()=>{
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('pageerror',e=>console.log(e.message));p.on('console',m=>m.type()==='error'&&console.log(m.text()));
 await p.goto(`http://127.0.0.1:${s.address().port}/arte/generar.html`);
 if(SOLO){const dir=path.join(raiz,'www/dentro');fs.mkdirSync(dir,{recursive:true});const L=await p.evaluate(async()=>(await import('./dentro.js')).lista());let t=0;for(const[n,l]of L){if(CUAL.length&&!CUAL.includes(n))continue;const f=await p.evaluate(async([n,l])=>(await import('./dentro.js')).sala(n,l),[n,l]);f.forEach((u,i)=>{const x=Buffer.from(u.split(',')[1],'base64');t+=x.length;fs.writeFileSync(path.join(dir,`${n}${l}${i?'b':''}.webp`),x)})}console.log('interiores',t>>10,'KB');await b.close();return s.close()}
 const r=await p.evaluate(async()=>{const d=await import('./dibuja.js');return{f:d.suelo(),h:d.hojas()}});
 const img=path.join(raiz,'www/img');fs.mkdirSync(img,{recursive:true});const g=(n,u)=>fs.writeFileSync(path.join(img,n),Buffer.from(u.split(',')[1],'base64'));
 for(const f of fs.readdirSync(img))fs.unlinkSync(path.join(img,f));r.f.img.forEach((u,i)=>g(`suelo${i}.webp`,u));r.h.img.forEach((u,i)=>g(`piezas${i}.webp`,u));
 fs.writeFileSync(path.join(raiz,'www/piezas.js'),`/* Generado por arte/generar.js: no se toca a mano. */\nwindow.PIEZAS=${JSON.stringify({hojas:r.h.img.length,suelo:{o:r.f.o,w:r.f.w,h:r.f.h},p:r.h.M})};\n`);
 console.log(fs.readdirSync(img).map(n=>n+' '+(fs.statSync(path.join(img,n)).size>>10)+' KB').join(', '));await b.close();s.close()});
