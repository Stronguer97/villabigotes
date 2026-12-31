/* La calle dibujada: PixiJS coloca las piezas en diagonal, mueve a los gatos y atiende al dedo. */
window.Mapa=(()=>{
const D=Datos,C=Ciudad,K=42.4264,suave=matchMedia('(prefers-reduced-motion:reduce)');
const iso=(x,z)=>[(x-z)*K,(x+z)*K/2],casilla=(X,Y)=>[(Y/(K/2)+X/K)/2,(Y/(K/2)-X/K)/2],az=(a,b)=>a+Math.random()*(b-a),uno=a=>a[Math.random()*a.length|0],lim=(v,a,b)=>Math.max(a,Math.min(b,v));
let app,mundo,capa={},hoja=[],alfa=[],tex={},t=0,cam={x:0,y:0,z:1},meta=null,oye={},obj=new Map(),fijos=[],gatos=[],fx=[],obraA=null,globos=[],flecha,fant=null,rejilla,alba=null,listo=false,congelado=false;
const on=(e,f)=>oye[e]=f,di=(e,...a)=>oye[e]?.(...a);
const nitida=c=>{const q=PIXI.Texture.from(c,true);q.source.scaleMode='nearest';return q};
const halo=k=>tex['h'+k]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32),n=[1,3,5].map(i=>parseInt(k.slice(i,i+2),16)).join();q.addColorStop(0,`rgba(${n},.72)`);q.addColorStop(.28,`rgba(${n},.28)`);q.addColorStop(1,`rgba(${n},0)`);g.fillStyle=q;g.fillRect(0,0,64,64);return PIXI.Texture.from(c)})();
const icono=n=>tex['i'+n]??=nitida(Iconos.da(n));
const trozo=n=>tex['p'+n]??=(()=>{const m=PIEZAS.p[n].m;return new PIXI.Texture({source:hoja[PIEZAS.p[n].h].source,frame:new PIXI.Rectangle(...m)})})();

async function montar(sitio){
 app=new PIXI.Application();await app.init({preference:'webgl',backgroundColor:0x0a0820,resolution:Math.min(devicePixelRatio||1,2),autoDensity:true,antialias:false,resizeTo:sitio,autoStart:false});
 PIXI.Assets.setPreferences({preferWorkers:false});const cg=await Promise.all([0,1,2,3].map(i=>'suelo'+i).concat(Array.from({length:PIEZAS.hojas},(_,i)=>'piezas'+i)).map(n=>PIXI.Assets.load(`img/${n}.webp`)));hoja=cg.slice(4);
 // Silueta de cada pieza a un cuarto de tamaño, para saber qué se ha tocado de verdad
 alfa=hoja.map(h=>{const s=h.source.resource,c=document.createElement('canvas');c.width=s.width>>2;c.height=s.height>>2;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(s,0,0,c.width,c.height);return{d:g.getImageData(0,0,c.width,c.height).data,w:c.width}});
 sitio.append(app.canvas);mundo=new PIXI.Container();app.stage.addChild(mundo);
 for(const n of['suelo','solar','charco','rejilla','obj','luz','fx','marca'])mundo.addChild(capa[n]=new PIXI.Container());capa.obj.sortableChildren=true;
 {const{o,w,h}=PIEZAS.suelo;for(let i=0;i<4;i++){const s=new PIXI.Sprite(cg[i]);s.position.set(o[0]+(i%2)*w/2,o[1]+(i>>1)*h/2);s.width=w/2;s.height=h/2;capa.suelo.addChild(s)}}
 sombra();
 rejilla=new PIXI.Graphics();capa.rejilla.addChild(rejilla);flecha=new PIXI.Sprite(icono('flecha'));flecha.anchor.set(.5,1);flecha.visible=false;capa.marca.addChild(flecha);
 alba=new PIXI.Sprite(PIXI.Texture.from((()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'#ff7a5a');q.addColorStop(.35,'#ffb46a');q.addColorStop(.7,'#ff9ac0');q.addColorStop(1,'#6a4ac0');g.fillStyle=q;g.fillRect(0,0,4,128);return c})()));alba.blendMode='add';alba.alpha=0;app.stage.addChild(alba);
 dedos(sitio);app.renderer.on('resize',()=>{limita();pinta(0)});app.ticker.add(q=>paso(Math.min(q.deltaMS,60)/1000));listo=true}

/* La oscuridad de cada calle, que se va levantando con sus luces. En el canal se funden una con otra */
let velo=[];
function sombra(){const banda=(a,b)=>{const g=new PIXI.Graphics().poly([iso(-14,a),iso(34,a),iso(34,b),iso(-14,b)].flat()).fill(0x07051c);capa.suelo.addChild(g);return g};velo=[{g:banda(-14,12),k:0}];for(let i=0;i<8;i++)velo.push({g:banda(12+i/2,12.5+i/2),k:(i+.5)/8});velo.push({g:banda(16,44),k:1})}
const abierta2=()=>C.lv('puente')>0;
/* Una pieza con su sombra y sus luces, puesta en un punto de la cuadrícula */
function pieza(n,x,z,o={}){const p=PIEZAS.p[n],[X,Y]=iso(x,z),nodo=new PIXI.Container();nodo.position.set(X,Y);nodo.zIndex=(o.prof??x+z)*10;const s=new PIXI.Sprite(trozo(n));s.position.set(p.o[0],p.o[1]);s.scale.set(.5);nodo.addChild(s);capa.obj.addChild(nodo);
 if(o.rot&&p.rot)rotulo(nodo,p.rot,o.rot,n.endsWith('g'));
 const luces=[];for(const[a,b,k,rad,al,suelo]of o.sinluz?[]:p.luz){const h=new PIXI.Sprite(halo(k));h.anchor.set(.5);h.position.set(X+a,Y+b);h.width=rad*2;h.height=rad*(suelo?1:2);h.blendMode='add';h.alpha=al;h.a0=al;(suelo?capa.charco:capa.luz).addChild(h);luces.push(h)}
 return{n,x,z,nodo,s,luces,X,Y,p,bote:9,quita(){nodo.destroy({children:true});luces.forEach(l=>l.destroy())}}}
/* Rótulo propio: se pinta sobre el cartel de la pieza, siguiendo su inclinación */
function rotulo(nodo,[x,y,w,h,k,bg],tx,g){const W=Math.round(w*16),H=Math.round(h*16),z=H>=20&&tx.length*12+7<=W?2:1,q=Math.max(W,tx.length*6*z+7),c=document.createElement('canvas');c.width=q;c.height=H;const o=T;T=c.getContext('2d');R(0,0,q,H,bg);R(0,0,q,1,k);R(0,H-1,q,1,k);R(0,0,1,H,k);R(q-1,0,1,H,k);word(tx,Math.round((q-tx.length*6*z+z)/2),Math.round((H-7*z)/2),z,k);T=o;
 const tex=PIXI.Texture.from(c,true);tex.source.scaleMode='nearest';const s=new PIXI.Sprite(tex),e=Math.min(1,3.75*16/q),u=e/16,D_=q/16*e,m0=(w-D_)/2,dy=g?-10.607:10.607;s.setFromMatrix(new PIXI.Matrix(21.213*u,dy*u,0,25.98/16,x+m0*21.213,y+m0*dy));nodo.addChild(s)}
const nombre=e=>{const g=e.g?'g':'';if(e.t==='puente')return'puente'+e.l;if(!e.l)return'obra'+g;if(e.t==='muelle')return'muelle'+e.l;return(e.t==='casa'?`casa${e.v||0}${e.l}`:e.t+e.l)+g};
const centro=o=>{const n=C.lado(o)/2;return[o.x+n,o.z+n]};
// Pone o cambia el dibujo de un edificio o adorno según su estado
function pon(o){const v=obj.get(o),[x,z]=centro(o),n=o.t in D.EDIF?nombre(o):o.t+(D.ADORNO[o.t].gira&&o.g?'g':''),andamio=o.obra&&o.l>0&&!D.EDIF[o.t]?.fijo,clave=[n,x,z,andamio,o.nom].join();if(v?.clave===clave)return v;
 const nuevo=!v;v?.partes.forEach(p=>p.quita());v?.marca?.destroy({children:true});const partes=[pieza(n,x,z,{rot:o.l&&o.nom?Gatos.letras(o.nom):''})];if(andamio)partes.push(pieza('andamio'+(o.g?'g':''),x,z,{prof:x+z+.02}));const w={o,clave,partes,cuerpo:partes[0],marca:null,mk:''};obj.set(o,w);if(!nuevo||listo)w.cuerpo.bote=0;if(o.t==='puente')w.cuerpo.nodo.zIndex=150;return w}
function rehaz(){for(const[o,v]of obj)if(!C.S.ed.includes(o)&&!C.S.ad.includes(o)){v.partes.forEach(p=>p.quita());v.marca?.destroy({children:true});obj.delete(o)}[...C.S.ed,...C.S.ad].forEach(pon);solares();farolas()}
const MZ=[];
function solares(){D.MANZANA.forEach((m,i)=>{const ab=C.S.man.includes(i);if(ab||i>3&&!abierta2()){MZ[i]?.forEach(q=>q.destroy?q.destroy():q.quita());MZ[i]=null;return}if(MZ[i])return;const g=new PIXI.Graphics().poly([iso(m.x,m.z),iso(m.x+m.w,m.z),iso(m.x+m.w,m.z+m.h),iso(m.x,m.z+m.h)].flat()).fill({color:0x0a0628,alpha:.5});capa.solar.addChild(g);const L=[g];
  for(let a=0;a<m.w;a++)L.push(pieza('valla',m.x+a+.5,m.z+.08),pieza('valla',m.x+a+.5,m.z+m.h-.08));for(let a=0;a<m.h;a++)L.push(pieza('vallag',m.x+.08,m.z+a+.5),pieza('vallag',m.x+m.w-.08,m.z+a+.5));const c=pieza('cartel',m.x+m.w/2,m.z+m.h/2);c.solar=i;L.push(c);MZ[i]=L})}
const FAR=[[1.5,4.2],[4.5,5.8],[4.5,4.2],[1.5,5.8],[8.5,4.2],[9.5,5.8],[6.2,1.5],[7.8,2.5],[6.2,8.5],[7.8,7.5],[11.5,4.2],[12.5,5.8],[2,10.2],[5.6,10.2],[8.4,10.2],[12,10.2]],FAR2=[[1.5,22.2],[4.5,23.8],[4.5,22.2],[1.5,23.8],[2,16.3],[5.6,17.7],[8.4,16.3],[12,17.7],[8.5,22.2],[9.5,23.8],[6.2,19.5],[7.8,20.5],[6.2,26.5],[7.8,25.5],[11.5,22.2],[12.5,23.8]];
function farolas(){const n=2+Math.floor(C.luzDe(0)/2),n2=Math.floor(C.luzDe(1)/2);[...FAR,...FAR2].forEach((f,i)=>{const e=i<16?i<n?1:0:i-16<n2?1:0;if(fijos[i]?.e===e)return;const nueva=fijos[i]&&e;fijos[i]?.quita();fijos[i]=pieza(e?'farola':'farola0',...f);fijos[i].e=e;fijos[i].far=1;if(nueva){fijos[i].bote=0;chispas(fijos[i].X,fijos[i].Y-65,10)}});
 if(!capa.buzon)capa.buzon=pieza('buzon',3.1,4.12);
 if(!capa.casino){capa.casino=pieza('casino',-3.75,5);capa.casino.casino=1}
 const a=.42*(1-lim(C.luzDe(0)/28,0,1)),b=abierta2()?.42*(1-lim(C.luzDe(1)/34,0,1)):.66;velo.forEach(v=>v.g.alpha=a+(b-a)*v.k)}

/* ---------- Gatos ---------- */
const hojas=new Map(),hojaDe=g=>{const k=JSON.stringify(g);if(!hojas.has(k)){const b=nitida(Gatos.hoja(g)),f={};Gatos.VISTAS.forEach((v,j)=>{for(let i=0;i<8;i++)f[v+i]=new PIXI.Texture({source:b.source,frame:new PIXI.Rectangle(i*44,j*54,44,54)})});hojas.set(k,f)}return hojas.get(k)};
const pasa=(x,z)=>{if(x<0||z<0||x>=D.NX||z>=D.NZ)return false;if(z>=12&&!abierta2())return false;const calle=z>=12&&z<16?x===6||x===7:z===4||z===5||x===6||x===7||z===10||z===11||z===16||z===17||z===22||z===23;if(calle)return true;if(z>=12&&z<16)return false;if(!C.abierta(x,z))return false;for(const o of obj.keys()){if(D.EDIF[o.t]?.fijo)continue;const n=C.lado(o);if(x>=o.x&&x<o.x+n&&z>=o.z&&z<o.z+n)return false}return true};
function camino(a,b){const k=(x,z)=>z*D.NX+x,A=[lim(Math.floor(a[0]),0,D.NX-1),lim(Math.floor(a[1]),0,D.NZ-1)],B=[Math.floor(b[0]),Math.floor(b[1])];if(!pasa(...B))return null;const de=new Map([[k(...A),null]]),q=[A];while(q.length){const c=q.shift();if(c[0]===B[0]&&c[1]===B[1]){const L=[];let p=c;while(p){L.unshift([p[0]+.5,p[1]+.5]);p=de.get(k(...p))}L[L.length-1]=b;return L.slice(L.length>1?1:0)}for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=[c[0]+i,c[1]+j];if(pasa(...n)&&!de.has(k(...n))){de.set(k(...n),c);q.push(n)}}}return null}
function gato(id,g,x,z,o={}){const n=new PIXI.Container(),so=new PIXI.Graphics().ellipse(0,0,9,3.5).fill({color:0x0a0628,alpha:.45}),s=new PIXI.Sprite(hojaDe(g).f0);s.anchor.set(.5,.95);s.scale.set(2/3*(g.de==='isa'?1.12:1));n.addChild(so,s);capa.obj.addChild(n);const q={id,g,h:hojaDe(g),x,z,n,s,ruta:[],v:'f',vel:az(1.1,1.5),esp:az(0,3),t:az(0,9),ciego:az(1,5),feliz:0,salto:9,...o};gatos.push(q);return q}
const quitaGato=q=>{globos.filter(g=>g.q===q).forEach(cierra);q.n.destroy({children:true});gatos.splice(gatos.indexOf(q),1)};
const frente=(o,i=0)=>{const n=C.lado(o),k=[.5,1.5,1,0,2][i%5];if(o.t==='puente')return o.l?[6.4+(i%2)*1.1,12.6+i]:[6.5+i*.4,11.5];if(o.t==='muelle')return[o.x+[.6,.9,.3][i%3],o.z+[.3,1,1.7][i%3]-1.2+1.2];return o.g?[o.x+n+.35,o.z+k*n/2]:[o.x+k*n/2,o.z+n+.35]};
// Reparte a los gatos: el alcalde, los vecinos, los mirones y quien pasea
function pueblo(){const S=C.S;if(!S.gato)return;const quiero=new Map();quiero.set('yo',{g:S.gato,x:3.5,z:5});for(const v in S.vec)quiero.set(v,{g:D.vecino(v).g,x:v==='levi'?2.5:0.5,z:D.VEC[v].calle?16.6:4.6});
 const np=lim(1+C.casas()+Math.floor(C.encanto()/12),1,abierta2()?12:7);for(let i=0;i<np;i++)quiero.set('p'+i,{g:i%3?viste(D.PASEA[i%D.PASEA.length]):D.PASEA[i%D.PASEA.length],x:az(0,13),z:uno(i>6?[16.4,22.4,23.5]:[4.3,5.5,10.5])});const ob=C.obras().length;for(let i=0;i<(ob?3:0);i++)quiero.set('m'+i,{g:D.MIRON[i],x:[0,13,6.5][i],z:4.5});
 if(S.per.aqui)quiero.set('perito',{g:D.PERITO.g,x:13.5,z:5});
 for(const q of[...gatos])if(!quiero.has(q.id)&&!q.carro){if(q.id[0]==='m'&&!q.adios){q.adios=1;ir(q,[uno([0.3,13.6]),4.5]);continue}if(!q.adios||!q.ruta.length)quitaGato(q)}
 for(const[id,o]of quiero){const q=gatos.find(q=>q.id===id);if(!q)gato(id,o.g,o.x,o.z);else{q.adios=0;if(JSON.stringify(q.g)!==JSON.stringify(o.g)){q.g=o.g;q.h=hojaDe(o.g)}}}}
const FIJA={};
const ir=(q,p)=>{const r=camino([q.x,q.z],p);if(r){q.ruta=r;return true}return false};
function piensa(q){const S=C.S;q.esp=az(2.5,7);const vec=S.vec[q.id],ob=C.obras();
 if(vec?.en){const e=C.ed(vec.en);if(e){if(e.t==='muelle'){q.x=e.x+az(.3,.95);q.z=e.z+az(.2,2.2);q.v=uno(['f','d','i']);q.esp=q.id==='nami'?az(.6,1.6):az(3,6);q.salto=q.id==='nami'?0:9;return}ir(q,frente(e,Math.random()*3|0));q.mira=e.obra?'e':'f';return}}
 if(q.id==='perito'){const e=C.tapaPerito();if(e){const[a,b]=frente(e,uno([0,1]));if(Math.hypot(q.x-a,q.z-b)>.3)ir(q,[a,b]);q.mira=uno(['e','e','f']);if(Math.random()<.35)habla(q,uno(['Mmm.','Ajá.','Esto mide. Mucho.','¿Y este tornillo?','Lo apunto.']),1)}return}
 if((q.id[0]==='m'||(q.id==='reme'&&!vec?.en))&&ob.length&&!q.adios){const e=ob[0],i=q.id==='reme'?2:[0,1,3][+q.id[1]],[a,b]=frente(e,i),p=e.t==='muelle'?[e.x+.4+i*.35,11.4]:e.g?[Math.min(13.9,a+.5),lim(b,0,11.9)]:[lim(a,0.1,13.9),b+.5];if(Math.hypot(q.x-p[0],q.z-p[1])>.3)ir(q,p);q.mira='e';if(Math.random()<.4)habla(q,uno(D.MIRA),1);return}
 q.mira='f';if(q.id==='yo'){if(q.manual>0){q.manual--;return}q.esp=az(6,14)}for(let i=0;i<5;i++){const sur=abierta2()&&(q.z>14?Math.random()<.75:Math.random()<.25);if(ir(q,[az(0.2,13.8),uno(sur?[16.4,17.3,22.2,22.6,23.3,23.7]:[4.2,4.6,5.3,5.7,10.4,11.3])]))break}if(q.id[0]==='p'&&Math.random()<.1)habla(q,uno(D.CALLE),1)}
function mueveGato(q,dt){q.t+=dt;q.salto+=dt;q.feliz=Math.max(0,q.feliz-dt);q.ciego-=dt;if(q.ciego<-.13)q.ciego=az(2,6);let f;
 if(q.ruta.length){const[a,b]=q.ruta[0],dx=a-q.x,dz=b-q.z,d=Math.hypot(dx,dz),p=q.vel*(q.prisa||1)*dt;if(d<=p){q.x=a;q.z=b;q.ruta.shift();if(!q.ruta.length){q.v=q.mira||'f';q.prisa=1;q.esp=Math.max(q.esp,1.5)}}else{q.x+=dx/d*p;q.z+=dz/d*p;q.v=dx-dz>=0?'d':'i'}f=q.ruta.length?Math.floor(q.t*7)%4:0}
 else{q.esp-=dt;if(q.esp<0&&!q.carro)piensa(q);f=q.feliz>0?7:q.ciego<0?6:Math.floor(q.t*1.6)%4===1?4:Math.floor(q.t*1.6)%4===3?5:0}
 if(q.id===obraA?.salta)q.salto=0;q.s.texture=q.h[q.v+f];const[X,Y]=iso(q.x,q.z);q.n.position.set(X,Y+(C.S.vec[q.id]?.en&&C.ed(C.S.vec[q.id].en)?.t==='muelle'?-1:0));q.n.zIndex=(q.x+q.z)*10+(q.z>=12&&q.z<16?14:1);const k=q.salto;q.s.y=suave.matches||k>.45?0:-Math.sin(k/.45*Math.PI)*14}

/* ---------- La calle viva: tejados, cajas y carretillas ---------- */
let arriba=[],carros=[];const cajones=[];
function tejados(){const L=C.tejados(Date.now()),k=L.map(o=>o.e.id+o.id+nombre(o.e)).join();if(k===tejados.k&&arriba.every(a=>obj.get(a.e)===a.v&&a.v.cuerpo===a.c))return;tejados.k=k;arriba.forEach(a=>a.n.destroyed||a.n.destroy({children:true}));arriba=[];
 for(const{e,id}of L){const v=obj.get(e),p=v?.cuerpo.p;if(!p?.tej)continue;const q=D.TEJADO[id],n=new PIXI.Container(),so=new PIXI.Graphics().ellipse(0,0,9,3.5).fill({color:0x0a0628,alpha:.45}),s=new PIXI.Sprite(hojaDe(q.g).f0);s.anchor.set(.5,.95);s.scale.set(2/3);n.addChild(so,s);let tx=null;if(q.z||q.mus){tx=new PIXI.Text({text:q.z?'z':'♪',style:{fontFamily:'Jersey 10',fontSize:20,fill:q.z?'#c8b8ff':'#ffe98a',stroke:{color:'#0b0722',width:4}},resolution:3});tx.anchor.set(.5);n.addChild(tx)}n.position.set(...p.tej);v.cuerpo.nodo.addChild(n);arriba.push({id,e,v,c:v.cuerpo,q,h:hojaDe(q.g),n,s,tx,t:az(0,9),feliz:0,salto:9})}}
function mueveArriba(dt){for(const a of arriba){if(a.n.destroyed){tejados.k='';continue}a.t+=dt;a.salto+=dt;a.feliz=Math.max(0,a.feliz-dt);const m=Math.floor(a.t*1.6)%4,f=a.feliz?7:a.q.z||a.t%5<.13?6:m===1?4:m===3?5:0;a.s.texture=a.h[(a.feliz?'f':a.q.v)+f];a.s.y=suave.matches||a.salto>.45?0:-Math.sin(a.salto/.45*Math.PI)*12;if(a.tx){const k=(a.t*.5)%1;a.tx.position.set(8+Math.sin(k*6)*4,-30-k*20);a.tx.alpha=Math.sin(k*Math.PI)}}}
const posA=a=>[a.c.X+a.n.x,a.c.Y+a.n.y];
/* Cajas cerradas en la calle, con alguien dentro */
function cajas(){const L=C.S.cajas;for(const c of L)if(!c.x){for(let i=0;i<60;i++){const x=(Math.random()*13|0)+.5,z=uno(abierta2()?[4,5,10,11,16,17,22,23]:[4,5,10,11])+.5;if(pasa(Math.floor(x),Math.floor(z))&&!L.some(o=>o!==c&&Math.hypot(o.x-x,o.z-z)<2)&&!(C.S.pista&&Math.hypot(C.S.pista.x-x,C.S.pista.z-z)<1.5)){c.x=x;c.z=z;break}}}for(const p of[...cajones])if(!L.includes(p.caja)){p.quita();cajones.splice(cajones.indexOf(p),1)}for(const c of L)if(c.x&&!cajones.some(p=>p.caja===c)){const p=pieza('cajon',c.x,c.z);p.caja=c;p.bote=0;p.w=az(2,6);cajones.push(p)}}
/* El reparto: quien lleva lo que hace un edificio a otro que lo necesita */
const RUTA=[['muelle','atunes','pez'],['atunes','bar','lata'],['rasca','cajas','mad'],['atunes','neon','lata'],['neon','cine','neon'],['leche','hotel','lec'],['hilos','hotel','ovi']],KC=['#c89868','#8a8fb0','#e87ab0','#58b888','#6a8ad8','#eef0ff','#f7a850'];
let espC=3;
function reparte(dt){espC-=dt;if(espC<0){espC=az(5,11);const L=RUTA.map((r,i)=>[...r,i]).filter(([a,b,k,i])=>C.lv(a)&&C.lv(b)&&!carros.some(c=>c.i===i));if(L.length&&carros.length<(abierta2()?4:2)){const[a,b,k,i]=uno(L),A=frente(C.de(a)),B=frente(C.de(b));if(a==='muelle')A[1]=11.4;const r=camino(A,B);if(r&&r.length>1){const q=gato('c'+i,{de:'mio',pelo:KC[i],marca:uno(['lisa','rayas','manchas','calcetines']),ojos:'#ffd23f',lleva:{cab:'gorra'}},A[0],A[1],{ruta:r,vel:1.15,carga:k,i});const n=new PIXI.Container(),c=new PIXI.Sprite(icono('carro')),m=new PIXI.Sprite(icono(k));c.anchor.set(.5,1);m.anchor.set(.5,1);m.scale.set(.62);m.y=-11;c.scale.set(.8);n.addChild(m,c);q.carro=n;q.n.addChild(n);carros.push(q)}}}
 for(const q of[...carros]){const d=q.v==='i'?-1:1,v=q.ruta.length?Math.abs(Math.sin(q.t*14)):0;q.carro.position.set(d*17,(q.v==='d'||q.v==='i')?(q.dz??0):2-v);q.carro.scale.x=d;if(!q.ruta.length){if(!q.sale){q.sale=1;q.feliz=1;q.carro.children[0].visible=false;q.esp=9}q.fin=(q.fin||0)+dt;q.n.alpha=lim(2.2-q.fin*1.4,0,1);if(q.fin>1.6){carros.splice(carros.indexOf(q),1);quitaGato(q)}}}}
/* Las grandes obras tienen su sitio fijo, fuera de las manzanas */
const magnas={};
function grandes(){for(const k in D.GRAN){const g=D.GRAN[k],n=C.hayGran(k)?(C.gran(k)?k+C.gran(k):'gran0'):'';if(magnas[k]?.n===n||!n&&!magnas[k])continue;magnas[k]?.quita();delete magnas[k];if(n){const p=magnas[k]=pieza(n,g.x,g.z);p.gran=k;p.bote=0}}}
/* Fiesta: guirnaldas entre farolas, confeti y paseantes con su prenda */
let fiesta=null,guir=null,espF=0;
const HILO=[[0,2],[1,3],[4,10],[5,11],[2,4],[3,5],[12,13],[13,14],[14,15],[16,18],[17,19],[20,21],[24,30],[25,31],[18,24],[19,25],[22,23]];
function festeja(){const f=C.S.enc>8?C.fiesta(Date.now()):null,k=f?f.k+[C.luzDe(0)>>1,abierta2()?C.luzDe(1)>>1:-1]:'';if(k===festeja.k)return;festeja.k=k;const era=fiesta?.k;fiesta=f;guir?.destroy({children:true});guir=null;if(era!==f?.k)pueblo();if(!f)return;guir=new PIXI.Container();capa.luz.addChild(guir);const F=[...FAR,...FAR2],K=f.q.k;let n=0;
 for(const[a,b]of HILO){if(!fijos[a]?.e||!fijos[b]?.e)continue;const p=[fijos[a].X,fijos[a].Y-60],q=[fijos[b].X,fijos[b].Y-60],m=Math.max(4,Math.round(Math.hypot(p[0]-q[0],p[1]-q[1])/17)),g=new PIXI.Graphics(),P=[];for(let i=0;i<=m;i++){const u=i/m;P.push([p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u+Math.sin(u*Math.PI)*15])}g.moveTo(...P[0]);P.slice(1).forEach(x=>g.lineTo(...x));g.stroke({color:0x1a0c34,width:1.5,alpha:.9});P.slice(1,-1).forEach(([x,y])=>{const c=K[n++%K.length];g.rect(x-2,y,4,5).fill(c);const h=new PIXI.Sprite(halo(c));h.anchor.set(.5);h.position.set(x,y+3);h.width=h.height=22;h.blendMode='add';h.alpha=.7;guir.addChild(h)});guir.addChildAt(g,0)}}
function confeti(dt){if(!fiesta||suave.matches||(espF-=dt)>0||fx.length>90)return;espF=.16;const[X,Y]=delMundo(az(0,app.screen.width),az(-20,app.screen.height*.5)),s=new PIXI.Graphics().rect(-1.5,-1.5,3,uno([3,4])).fill(uno(fiesta.q.cae));capa.fx.addChild(s);fx.push({s,x:X,y:Y,vx:az(-14,14),vy:az(18,34),g:2,t:0,d:az(2.5,4.5),a:.8})}
const viste=g=>fiesta?{...g,lleva:{...g.lleva,[Gatos.ROPA[fiesta.q.ro].t]:fiesta.q.ro}}:g;

/* Las farolas bailan un rato */
let baile=0;const baila=()=>baile=5;

/* ---------- Bocadillos, chispas y cifras ---------- */
function habla(q,tx,bajo){if(bajo&&(globos.length||!vista(q)||document.querySelector('.tapa')))return;globos.filter(g=>g.q===q||bajo).forEach(cierra);while(globos.length>1)cierra(globos[0]);const e=document.createElement('div');e.className='globo';e.textContent=tx;document.getElementById('globos').append(e);globos.push({q,e,t:0,d:1.8+tx.length*.055,w:0})}
const cierra=g=>{g.e.remove();globos.splice(globos.indexOf(g),1)};
const vista=q=>{const[X,Y]=pant(...iso(q.x,q.z));return X>30&&X<app.screen.width-30&&Y>190&&Y<app.screen.height-120};
const chispas=(X,Y,n=16,ks=['#ffd23f','#ff8fb4','#4fe3ec','#ffffff'])=>{if(suave.matches)return;for(let i=0;i<n;i++){const s=new PIXI.Graphics().rect(-1.5,-1.5,3,3).fill(uno(ks));capa.fx.addChild(s);const a=az(-2.9,-.25),v=az(50,150);fx.push({s,x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:260,t:0,d:az(.5,1)})}};
const humo=(X,Y,n=10)=>{for(let i=0;i<n;i++){const s=new PIXI.Graphics().rect(-3,-3,6,6).fill('#c8b8e8');capa.fx.addChild(s);fx.push({s,x:X+az(-50,50),y:Y+az(-10,16),vx:az(-22,22),vy:az(-36,-10),g:-10,t:0,d:az(.5,1.1),a:.55})}};
const cifra=(X,Y,tx,ic)=>{const n=new PIXI.Container(),a=new PIXI.Text({text:tx,style:{fontFamily:'Jersey 10',fontSize:26,fill:'#ffffff',stroke:{color:'#0b0722',width:5}},resolution:3});a.anchor.set(0,.5);n.addChild(a);let w=a.width;if(ic){const s=new PIXI.Sprite(icono(ic));s.anchor.set(0,.5);s.scale.set(.8);s.x=w+4;n.addChild(s);w+=27}n.pivot.x=w/2;capa.fx.addChild(n);n.scale.set(1/cam.z);fx.push({s:n,x:X,y:Y,vx:0,vy:-46,g:26,t:0,d:1.25})};
function vuela(X,Y,ic,n){const h=document.querySelector(`[data-r="${ic}"]`);if(!h||suave.matches)return;const r=h.getBoundingClientRect(),[a,b]=pant(X,Y);for(let i=0;i<Math.min(6,n);i++){const e=document.createElement('img');e.src=Iconos.url(ic);e.className='vuela';e.style.transform=`translate(${a-14}px,${b-14}px)`;document.body.append(e);e.animate([{transform:`translate(${a-14}px,${b-14}px) scale(1)`},{transform:`translate(${a-14+az(-40,40)}px,${b-14+az(-50,-10)}px) scale(1.15)`,offset:.35},{transform:`translate(${r.left+4}px,${r.top}px) scale(.6)`}],{duration:620+i*70,easing:'cubic-bezier(.4,0,.5,1)',fill:'forwards'}).onfinish=()=>e.remove()}}

/* ---------- Avisos sobre los edificios ---------- */
const alto=e=>{const p=PIEZAS.p[nombre(e)];return e.t==='muelle'?70:e.t==='puente'?46:-p.o[1]};
function marca(v){const e=v.o;if(!(e.t in D.EDIF))return;const q=D.EDIF[e.t],k=e.obra?'obra':Math.floor(e.listo)>=1?'rec':e.seco?'seco':'';if(v.mk!==k+e.l+(e.seco||'')){v.marca?.destroy({children:true});v.marca=null;v.mk=k+e.l+(e.seco||'');if(k){const m=v.marca=new PIXI.Container();m.zIndex=e.x+e.z;capa.marca.addChildAt(m,0);
  if(k==='obra'){m.tx=new PIXI.Text({text:'',style:{fontFamily:'Jersey 10',fontSize:23,fill:'#ffffff',stroke:{color:'#0b0722',width:5}},resolution:3});m.tx.anchor.set(.5,1);m.tx.y=-8;m.ba=new PIXI.Graphics();m.addChild(m.ba,m.tx)}
  else{const b=new PIXI.Graphics().rect(-23,-50,46,42).rect(-20,-53,40,48).fill('#0b0722').rect(-20,-50,40,42).fill(k==='seco'?'#d8c8e8':'#ffffff').rect(-5,-8,10,4).fill(k==='seco'?'#d8c8e8':'#ffffff').rect(-3,-4,6,3).fill('#ffffff');const s=new PIXI.Sprite(icono(q.da));s.anchor.set(.5);s.y=-29;s.scale.set(1.15);m.addChild(b,s);if(k==='seco')s.texture=icono(e.seco===1?q.pide[0][0]:e.seco);if(k==='seco'){s.alpha=.45;const f=new PIXI.Text({text:'Falta',style:{fontFamily:'Jersey 10',fontSize:18,fill:'#c81c46'},resolution:3});f.anchor.set(.5);f.y=-29;m.addChild(f)}}}}
 const m=v.marca;if(!m)return;m.visible=!fant&&!congelado;const Y=v.cuerpo.Y-alto(e)-(k==='obra'&&e.l?24:4);m.position.set(v.cuerpo.X,Y+(k==='rec'&&!suave.matches?Math.sin(t*3+e.id)*2.5:0));m.scale.set(1/Math.max(.75,cam.z));
 if(k==='obra'){const s=Math.ceil(C.quedaObra(e)/1000),p=1-e.obra.q/e.obra.tot,x=tiempo(s);if(m.tx.text!==x)m.tx.text=x;m.ba.clear().rect(-47,-9,94,13).fill('#080a1c').rect(-45,-7,90,9).fill('#0d0828').rect(-45,-7,90*lim(p,0,1),9).fill('#5cf08a')}}
const tiempo=s=>s<60?`${s} s`:s<3600?`${Math.floor(s/60)} min${s<600&&s%60?` ${s%60} s`:''}`:`${Math.floor(s/3600)} h${Math.floor(s%3600/60)?` ${Math.floor(s%3600/60)} min`:''}`;
/* Avisos sueltos sobre cosas que no son edificios: el buzón y el perito */
const sueltas=new Map();
function avisa(k,ic,pos,f){const v=sueltas.get(k);if(v&&v.ic===ic)return;if(v){v.n.destroy({children:true});sueltas.delete(k)}if(!ic)return;const n=new PIXI.Container(),b=new PIXI.Graphics().rect(-23,-50,46,42).rect(-20,-53,40,48).fill('#0b0722').rect(-20,-50,40,42).fill('#ffe98a').rect(-5,-8,10,4).fill('#ffe98a').rect(-3,-4,6,3).fill('#ffe98a'),s=new PIXI.Sprite(icono(ic));s.anchor.set(.5);s.y=-29;s.scale.set(1.15);n.addChild(b,s);capa.marca.addChild(n);sueltas.set(k,{ic,n,pos,f})}
// La pista de Paco brilla en la calle
function pista(){const p=C.S.pista;if(p&&!capa.pista){const n=capa.pista=new PIXI.Container(),h=new PIXI.Sprite(halo('#ffe98a'));h.anchor.set(.5);h.width=h.height=90;h.blendMode='add';const s=new PIXI.Sprite(icono(D.PISTA[C.S.pistas].i)),b=new PIXI.Sprite(icono('brillo'));s.anchor.set(.5,1);b.anchor.set(.5);b.scale.set(.6);b.position.set(14,-26);n.addChild(h,s,b);n.b=b;n.h=h;const[X,Y]=iso(p.x,p.z);n.position.set(X,Y);n.zIndex=(p.x+p.z)*10+5;capa.obj.addChild(n)}else if(!p&&capa.pista){capa.pista.destroy({children:true});capa.pista=null}}

/* ---------- Cámara y dedo ---------- */
const pant=(X,Y)=>[(X-cam.x)*cam.z+app.screen.width/2,(Y-cam.y)*cam.z+app.screen.height*.5],delMundo=(a,b)=>[(a-app.screen.width/2)/cam.z+cam.x,(b-app.screen.height*.5)/cam.z+cam.y];
const limita=()=>{cam.z=lim(cam.z,.62,2.2);cam.x=lim(cam.x,abierta2()?-1150:-520,690);cam.y=lim(cam.y,-20,abierta2()?920:640)};
function mira(X,Y,z,dy=0){meta={x:X,y:Y+dy/(z||cam.z),z:z||cam.z}}
const miraA=(o,z=1.35,dy=0)=>{const v=obj.get(o)?.cuerpo;if(v)mira(v.X,v.Y-45,z,dy)};
function dedos(el){const P=new Map();let ini=null,mov=false,vel=[0,0],ult=0;const c=app.canvas;c.style.touchAction='none';
 const pos=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 c.addEventListener('pointerdown',e=>{c.setPointerCapture?.(e.pointerId);P.set(e.pointerId,pos(e));meta=null;inercia=null;if(P.size===1){ini=pos(e);mov=false;vel=[0,0];if(fant){const[x,z]=casilla(...delMundo(...ini));fant.coge=x>=fant.x-.6&&x<fant.x+fant.n+.6&&z>=fant.z-.6&&z<fant.z+fant.n+.6}}else mov=true});
 c.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const a=P.get(e.pointerId),b=pos(e);if(P.size===2){const o=[...P].find(([i])=>i!==e.pointerId)[1],d0=Math.hypot(a[0]-o[0],a[1]-o[1]),d1=Math.hypot(b[0]-o[0],b[1]-o[1]),m=[(b[0]+o[0])/2,(b[1]+o[1])/2],w=delMundo(...m);cam.z*=d1/Math.max(20,d0);limita();const w2=delMundo(...m);cam.x+=w[0]-w2[0]-(b[0]-a[0])/2/cam.z;cam.y+=w[1]-w2[1]-(b[1]-a[1])/2/cam.z;limita()}
  else{if(!mov&&Math.hypot(b[0]-ini[0],b[1]-ini[1])>9)mov=true;if(mov){if(fant?.coge){lleva(...b)}else{cam.x-=(b[0]-a[0])/cam.z;cam.y-=(b[1]-a[1])/cam.z;const n=performance.now(),dt=Math.max(8,n-ult);vel=[(b[0]-a[0])/dt,(b[1]-a[1])/dt];ult=n;limita()}}}P.set(e.pointerId,b)});
 const fin=e=>{if(!P.has(e.pointerId))return;const b=pos(e);P.delete(e.pointerId);if(e.type==='pointercancel')return;if(!mov&&P.size===0)toca(...b);else if(P.size===0&&!fant?.coge&&performance.now()-ult<60&&!suave.matches)inercia=[...vel]};c.addEventListener('pointerup',fin);c.addEventListener('pointercancel',fin);
 c.addEventListener('wheel',e=>{e.preventDefault();const w=delMundo(...pos(e));cam.z*=e.deltaY<0?1.1:.9;limita();const q=delMundo(...pos(e));cam.x+=w[0]-q[0];cam.y+=w[1]-q[1];limita()},{passive:false})}
let inercia=null,lenta=9;
const lleva=(a,b)=>{const[x,z]=casilla(...delMundo(a,b));fant.x=lim(Math.round(x-fant.n/2),0,D.NX-fant.n);fant.z=lim(Math.round(z-fant.n/2),0,D.NZ-fant.n);dibujaFant()};
const dentro=(p,X,Y)=>{const a=(X-p.X-p.p.o[0])*2,b=(Y-p.Y-p.p.o[1])*2,m=p.p.m;if(a<0||b<0||a>=m[2]||b>=m[3])return false;const h=alfa[p.p.h],i=((m[1]+b>>2)*h.w+(m[0]+a>>2))*4+3;return h.d[i]>170};
function toca(a,b){if(fant){lleva(a,b);Sonido.clic();return}const[X,Y]=delMundo(a,b);
 for(const v of obj.values())if(v.marca&&v.marca.visible){const m=v.marca,k=m.scale.x;if(Math.abs(X-m.x)<(v.o.obra?50:26)*k&&Y>m.y-(v.o.obra?36:58)*k&&Y<m.y+6*k)return di('edificio',v.o,1)}
 for(const v of sueltas.values()){const k=v.n.scale.x;if(v.n.visible&&Math.abs(X-v.n.x)<27*k&&Y>v.n.y-58*k&&Y<v.n.y+6*k)return v.f()}
 if(dentro(capa.buzon,X,Y)){capa.buzon.bote=0;return di('buzon')}
 if(capa.pista&&Math.hypot(X-capa.pista.x,Y-capa.pista.y+14)<30)return di('pista',X,capa.pista.y-20);
 for(const a of arriba){const[x,y]=posA(a);if(Math.abs(X-x)<14&&Y>y-34&&Y<y+6){a.feliz=1.4;a.salto=0;return di('tejado',a)}}
 const L=[];for(const p of cajones)if(Math.abs(X-p.X)<22&&Y>p.Y-34&&Y<p.Y+12)L.push([p.nodo.zIndex+3,()=>di('cajon',p)]);
 for(const q of gatos)if(Math.abs(X-q.n.x)<13&&Y>q.n.y-36&&Y<q.n.y+5)L.push([q.n.zIndex+4,()=>{q.salto=0;if(q.carro)return di('carro',q);q.feliz=1.4;q.v='f';q.ruta=[];q.esp=2.5;di('gato',q)}]);
 for(const v of obj.values())if(v.partes.some(p=>dentro(p,X,Y)))L.push([v.cuerpo.nodo.zIndex,()=>di(v.o.t in D.EDIF?'edificio':'adorno',v.o,0)]);
 for(const k in magnas)if(dentro(magnas[k],X,Y))L.push([magnas[k].nodo.zIndex,()=>{magnas[k].bote=0;di('gran',k)}]);
 for(const f of fijos)if(dentro(f,X,Y))L.push([f.nodo.zIndex,()=>{f.bote=0;di('farola',f)}]);if(dentro(capa.casino,X,Y))L.push([capa.casino.nodo.zIndex,()=>{capa.casino.bote=0;di('casino',capa.casino)}]);
 MZ.forEach(m=>m?.forEach(p=>{if(p.solar!=null&&dentro(p,X,Y))L.push([p.nodo.zIndex,()=>di('solar',p.solar)])}));
 if(L.length)return L.sort((a,b)=>b[0]-a[0])[0][1]();
 const[x,z]=casilla(X,Y),i=D.MANZANA.findIndex((m,i)=>!C.S.man.includes(i)&&(i<4||abierta2())&&x>=m.x&&x<m.x+m.w&&z>=m.z&&z<m.z+m.h);if(i>=0)return di('solar',i);
 if(z>=12&&z<16&&!pasa(Math.floor(x),Math.floor(z))){chispas(X,Y,12,['#4fe3ec','#c8f0ff','#2450a0']);return di('agua')}const yo=gatos.find(q=>q.id==='yo');if(yo&&ir(yo,[x,z])){yo.manual=2;yo.prisa=1.9;yo.mira='f';const s=new PIXI.Graphics().ellipse(0,0,10,5).stroke({color:0xffe98a,width:2});capa.fx.addChild(s);fx.push({s,x:X,y:Y,vx:0,vy:0,g:0,t:0,d:.45});di('anda')}else di('suelo')}

/* ---------- Colocar ---------- */
function dibujaFant(){const f=fant;f.p?.quita();const o={t:f.t,x:f.x,z:f.z,g:f.g,l:f.l||1,v:f.v||0};f.p=pieza(f.t in D.EDIF?nombre(o):f.t+(D.ADORNO[f.t].gira&&f.g?'g':''),f.x+f.n/2,f.z+f.n/2,{sinluz:1});f.ok=C.libre(f.t,f.x,f.z,f.yo);f.p.s.tint=f.ok?0xffffff:0xff8090;f.p.nodo.alpha=.88;f.p.nodo.zIndex+=6;
 rejilla.clear();for(const i of C.S.man){const m=D.MANZANA[i];for(let a=0;a<=m.w;a++)rejilla.moveTo(...iso(m.x+a,m.z)).lineTo(...iso(m.x+a,m.z+m.h));for(let a=0;a<=m.h;a++)rejilla.moveTo(...iso(m.x,m.z+a)).lineTo(...iso(m.x+m.w,m.z+a))}rejilla.stroke({color:0xb8a8f0,width:1,alpha:.55});
 rejilla.poly([iso(f.x,f.z),iso(f.x+f.n,f.z),iso(f.x+f.n,f.z+f.n),iso(f.x,f.z+f.n)].flat()).fill({color:f.ok?0x5cf08a:0xff3b5c,alpha:.45}).stroke({color:f.ok?0x8af0b8:0xff8fa8,width:2});for(const v of f.t in D.EDIF?C.vecindad(f,f.yo):[]){const s=v.f+v.g,c=s>0?0x5cf08a:s<0?0xff5a78:0xb8a8f0,a=iso(f.x+1,f.z+1),b=iso(v.e.x+1,v.e.z+1);rejilla.moveTo(...a).lineTo(...b).stroke({color:c,width:5,alpha:.8}).poly([iso(v.e.x,v.e.z),iso(v.e.x+2,v.e.z),iso(v.e.x+2,v.e.z+2),iso(v.e.x,v.e.z+2)].flat()).stroke({color:c,width:4,alpha:.9})}di('fantasma',f)}
function coloca(q){suelta();const n=C.lado(q);let p=q.yo?[q.yo.x,q.yo.z]:null;if(!p){const[cx,cz]=casilla(...delMundo(app.screen.width/2,app.screen.height*.45));let m=1e9;for(let x=0;x<D.NX;x++)for(let z=0;z<D.NZ;z++)if(C.libre(q.t,x,z)){const d=Math.hypot(x+n/2-cx,z+n/2-cz)+(n===2&&(x%2||z%2)?.7:0);if(d<m){m=d;p=[x,z]}}if(!p)return false}
 fant={...q,n,x:p[0],z:p[1],g:q.yo?.g||0,l:q.yo?.l,v:q.yo?.v??(q.t==='casa'?(C.S.sig*7+C.casas()+1)%3:0)};if(q.yo){const v=obj.get(q.yo);v.partes.forEach(p=>{p.nodo.visible=false;p.luces.forEach(l=>l.visible=false)})}dibujaFant();const[X,Y]=iso(fant.x+n/2,fant.z+n/2);mira(X,Y,Math.max(1,Math.min(cam.z,1.4)),40);return true}
const gira=()=>{fant.g=1-fant.g;dibujaFant()},suelta=()=>{if(!fant)return;fant.p?.quita();rejilla.clear();const y=fant.yo;fant=null;if(y){const v=obj.get(y);if(v){v.clave='';pon(y)}}};

/* ---------- Cada fotograma ---------- */
function paso(dt){t+=dt;pinta(dt)}
function pinta(dt){if(!listo)return;
 if(meta){const k=suave.matches?1:1-Math.exp(-dt*7);cam.x+=(meta.x-cam.x)*k;cam.y+=(meta.y-cam.y)*k;cam.z+=(meta.z-cam.z)*k;if(Math.abs(meta.x-cam.x)+Math.abs(meta.y-cam.y)<.4&&Math.abs(meta.z-cam.z)<.004)meta=null}
 if(inercia){cam.x-=inercia[0]*dt*1000/cam.z;cam.y-=inercia[1]*dt*1000/cam.z;inercia=inercia.map(v=>v*Math.exp(-dt*5));if(Math.hypot(...inercia)<.02)inercia=null;limita()}
 mundo.scale.set(cam.z);mundo.position.set(...pant(0,0));alba.width=app.screen.width;alba.height=app.screen.height;
 for(const q of[...gatos])mueveGato(q,dt);reparte(dt);if((lenta+=dt)>1){lenta=0;tejados();cajas();grandes();festeja()}confeti(dt);mueveArriba(dt);for(const p of cajones){p.w-=dt;if(p.w<0){p.w=az(3,8);p.bote=.02}}if(baile>0){baile-=dt;fijos.forEach((f,i)=>{if(f.e)f.luces.forEach(l=>l.alpha=baile>0?l.a0*((Math.floor(t*6)+i)%2?1.5:.1):l.a0)})}pista();if(capa.pista){capa.pista.b.rotation=t;capa.pista.h.alpha=.5+.25*Math.sin(t*4)}
 const bota=p=>{p.bote+=dt;const k=p.bote,a=suave.matches||k>.7?0:Math.sin(k*20)*Math.exp(-k*6)*.14;p.nodo.scale.set(1-a*.6,1+a)};for(const v of obj.values()){v.partes.forEach(bota);marca(v)}fijos.forEach(bota);cajones.forEach(bota);for(const k in magnas)bota(magnas[k]);capa.buzon&&bota(capa.buzon);for(const v of sueltas.values()){const p=v.pos();v.n.visible=!!p&&!fant&&!congelado;if(p){v.n.position.set(p[0],p[1]+(suave.matches?0:Math.sin(t*3)*2.5));v.n.scale.set(1/Math.max(.75,cam.z))}}
 capa.casino&&bota(capa.casino);
 if(!suave.matches){const b=.9+.1*Math.sin(t*2.3);capa.charco.alpha=b;const c=capa.casino;c&&c.luces.forEach((l,i)=>l.alpha=l.a0*(i>1?((Math.floor(t*5)+i)%3?1:.25):1))}
 fx=fx.filter(p=>{p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.s.position.set(p.x,p.y);p.s.alpha=(p.a||1)*lim((1-p.t/p.d)*2,0,1);if(p.t<p.d)return true;p.s.destroy({children:true});return false});
 for(const g of[...globos]){g.t+=dt;if(g.t>g.d||!(gatos.includes(g.q)||arriba.includes(g.q))){cierra(g);continue}g.w||=g.e.offsetWidth;const[X,Y]=pant(g.q.n.x+(g.q.c?g.q.c.X:0),g.q.n.y-38+(g.q.c?g.q.c.Y:0)),W=app.screen.width,x=lim(X,g.w/2+10,W-g.w/2-10);g.e.style.transform=`translate(${Math.round(x-g.w/2)}px,${Math.round(Y)}px) translateY(-100%)`;g.e.style.setProperty('--dx',X-x+'px')}
 if(flecha.d){const p=flecha.d();flecha.visible=!!p&&!fant;if(p){flecha.position.set(p[0],p[1]+Math.abs(Math.sin(t*4.5))*-12);flecha.scale.set(1.3/cam.z)}}else flecha.visible=false}
// Flecha que señala un edificio, una pista o un punto
function senala(o){flecha.o=o;flecha.d=!o?null:()=>{if(o.pista)return capa.pista?[capa.pista.x,capa.pista.y-34]:null;const v=obj.get(o);if(!v)return null;const m=v.marca?.visible?58/Math.max(.75,cam.z):8;return[v.cuerpo.X,v.cuerpo.Y-alto(o)-m]}}
// Foto para el periódico: un trozo de la calle de verdad
function foto(o,w=326,h=206){const v=obj.get(o)?.cuerpo||capa.casino,k=1.5,f=new PIXI.Rectangle(v.X-w/k/2,v.Y-52-h/k/2,w/k,h/k);capa.marca.visible=false;try{const c=app.renderer.extract.canvas({target:mundo,frame:f,resolution:k*1.5,clearColor:'#0a0820'}),q=document.createElement('canvas');q.width=w*1.5;q.height=h*1.5;q.getContext('2d').drawImage(c,0,0,q.width,q.height);return q.toDataURL('image/jpeg',.82)}catch(e){console.warn(e);return''}finally{capa.marca.visible=true}}
async function amanece(k=0){const T=suave.matches?1200:9000;gatos.forEach(q=>{q.feliz=9;q.salto=0});mira(...(k?[-600,650]:[140,200]),.72);const i=performance.now();return new Promise(r=>{const f=()=>{const k=(performance.now()-i)/T;alba.alpha=k<.35?k/.35*.5:k<.75?.5:Math.max(0,(1-k)/.25*.5);if(!suave.matches&&Math.random()<.35){const[X,Y]=delMundo(az(20,app.screen.width-20),az(120,app.screen.height*.6));chispas(X,Y,9)}for(const q of gatos)if(Math.random()<.03){q.salto=0;q.feliz=2}if(k<1)requestAnimationFrame(f);else{alba.alpha=0;r()}};f()})}
return{on,avisa,baila,magnas,grandes,get fiesta(){return fiesta},posA,get arriba(){return arriba},get carros(){return carros},cajones,casilla,get zona(){return casilla(cam.x,cam.y)[1]>14?1:0},gato:id=>gatos.find(q=>q.id===id),montar,rehaz,pon,pueblo,coloca,gira,suelta,senala,foto,amanece,mira,miraA,habla,chispas,humo,cifra,vuela,tiempo,pant,iso,pasa,
 get fant(){return fant},get gatos(){return gatos},de:o=>obj.get(o),bota:o=>{const v=obj.get(o);if(v)v.partes.forEach(p=>p.bote=0)},cam,
 arranca(){app.start()},para(){app.stop()},_app:()=>app,_flecha:()=>flecha,capa}})();
