/* Abre el juego en Chromium a tamaño de móvil para probarlo. Uso: const j=await require('./base')({guardado:estado()}) */
const{chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),raiz=path.join(__dirname,'../www'),T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.webp':'image/webp'},SALE=process.env.SALE||'/tmp/villa';
const abre=async(o={})=>{fs.mkdirSync(SALE,{recursive:true});const s=http.createServer((q,a)=>{const u=q.url.split('?')[0],f=path.join(raiz,u==='/'?'index.html':u);if(!fs.existsSync(f)){a.writeHead(404);return a.end()}a.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});a.end(fs.readFileSync(f))});await new Promise(r=>s.listen(0,'127.0.0.1',r));
 const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),c=await b.newContext({viewport:{width:o.w||390,height:o.h||844},deviceScaleFactor:o.d||1,hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.setDefaultTimeout(6000);
 p.on('pageerror',e=>{if(err.push(e.message)<4)console.log('FALLO',e.stack.slice(0,500))});p.on('console',m=>['error','warning'].includes(m.type())&&!/GPU stall|40[34]/.test(m.text())&&console.log('AVISO',m.text().slice(0,300)));
 if(o.guardado)await c.addInitScript(g=>{if(!localStorage.getItem('villabigotes1'))localStorage.setItem('villabigotes1',g)},JSON.stringify(o.guardado));
 await p.goto(`http://127.0.0.1:${s.address().port}/`);await p.waitForFunction(()=>document.documentElement.dataset.lista,null,{timeout:40000});
 await p.evaluate(()=>{const d=Date.now;window.__dt=0;Date.now=()=>d()+window.__dt;window.salta=m=>{__dt+=m*6e4;Juego._tic()}});
 const cl=s=>p.evaluate(s=>{const e=document.querySelector(s);if(!e)throw Error('no está '+s);e.click()},s),espera=ms=>p.waitForTimeout(ms),fotos=[];
 const foto=async(n,ms=350)=>{await espera(ms);const f=path.join(SALE,n+'.png');await p.screenshot({path:f});fotos.push(f)};
 // Cierra charlas y periódicos hasta que no queda nada pendiente
 const calla=async()=>{for(let i=0;i<60;i++){const s=await p.evaluate(()=>[Juego.estado.charla,Juego.estado.ocupado,Juego.estado.pend,!document.getElementById('parte').hidden]);if(s[3])await cl('#parte .px');else if(s[0])await cl('#charla');else if(!s[1]&&!s[2])return;await espera(80)}};
 const fin=async()=>{await b.close();s.close();if(fotos.length)require('child_process').execFileSync('python3',['-c',`import sys
from PIL import Image
L=[Image.open(f) for f in sys.argv[2:]];w,h=L[0].size;n=min(5,len(L));o=Image.new('RGB',(w*n,h*((len(L)-1)//n+1)))
for i,m in enumerate(L):o.paste(m,(w*(i%n),h*(i//n)))
o.save(sys.argv[1])`,path.join(SALE,'todo.png'),...fotos]);if(err.length)process.exitCode=1};
 return{p,cl,foto,espera,calla,fin,err}};
/* Una partida avanzada: calle completa, con el nivel que se pida */
const estado=(o={})=>{const t=Date.now()-(o.fuera||0),L=o.l||2,s=[['ayto',0,0],['rasca',2,0],['atunes',4,0],['bar',0,2],['casa',2,2],['casa',4,2],['casa',0,6]],ed=[{id:1,t:'muelle',x:3,z:12,g:0,l:L,t0:t,listo:4},...s.map(([k,x,z],i)=>({id:i+2,t:k,x,z,g:i%3===2?1:0,l:L,t0:t,listo:0,...(k==='casa'&&{v:i%3})}))];
 return{v:1,ini:t,gato:{de:'mio',nombre:'Croqueta',pelo:'#58b888',marca:'calcetines',ojos:'#ffd23f',lleva:{cue2:'ciudad_banda'}},r:{big:90000,pez:900,mad:900,lata:90},ed,sig:20,ad:[{t:'arbol',x:3,z:7,g:0}],man:[0,1,2],vec:{levi:{en:0},reme:{en:0},carton:{en:0},nami:{en:0}},enc:14,dicho:true,manias:{},pista:null,pistas:2,proxPista:t+9e7,est:{rec:{},pata:0,ronda:3,timbre:3,casas:3,sueltos:0},suelto:null,parte:[],diario:{},visto:t,alba:0,aj:{son:0,mus:0,vib:0},version:0,...o.mas}};
module.exports=Object.assign(abre,{estado});
