// Partida antigua que ya vio amanecer: puente roto, reparación, edificios de la Otra Orilla y segundo amanecer
(async()=>{const V=require('./base'),{p,cl,foto,espera,calla,fin}=await V({guardado:V.estado({mas:{enc:15,alba:1,dicho:true,suelto:{r:'pez',n:20,q:'levi',i:0,p:100},pistas:5,r:{big:4e6,pez:9000,mad:90000,lata:9000}}})});
const e=(f,a)=>p.evaluate(f,a);
await cl('#eIn');await espera(500);await foto('charla');await calla();
await e(()=>{const q=Ciudad.de('puente');Mapa.miraA(q,.8)});await foto('roto',900);await e(()=>Juego.ficha(Ciudad.de('puente')));await foto('fichapuente');await cl('#aMe');await espera(200);await foto('obra');await e(()=>{Juego.atras();salta(120)});await espera(500);await calla();await foto('unido',900);
await cl('#bIr');await foto('orilla0',1200);await e(()=>{salta(1)});await calla();await cl('#bCon');await foto('construir');await e(()=>Juego.atras());
console.log(await e(()=>{const S=Ciudad.S;for(const k of['lec','ovi','caja','neon'])S.r[k]=5000;S.man=[0,1,2,4,5,6];const L=[['leche',0,18],['hilos',2,18],['cajas',4,18],['neon',0,20],['cine',2,20],['hotel',4,20],['casa',0,24],['casa',2,24],['casa',8,18]];return L.map(([t,x,z])=>{const r=Ciudad.construye(t,x,z,z===20?1:0,Date.now());for(const o of Ciudad.obras())Ciudad.pata(o,Date.now());salta(300);return t+(!!Ciudad.de(t))}).join()}));
await espera(500);await calla();await e(()=>Mapa.mira(-680,480,.95));await foto('orilla1',1800);
await e(()=>{for(const q of Ciudad.S.ed)if(q.z>12&&q.t!=='muelle'){q.l=3;Mapa.pon(q)}salta(3)});await calla();await e(()=>Mapa.mira(-660,520,.8));await foto('orilla3',1500);
await e(()=>Juego.ficha(Ciudad.de('hotel')));await foto('hotel');await e(()=>Juego.atras());await cl('#alm');await foto('almacen');await e(()=>Juego.atras());await cl('#bVec');await foto('vecinos');await e(()=>Juego.atras());
console.log(await e(()=>{const S=Ciudad.S;const v={};for(const k in S.vec)v[k]=S.vec[k];return[S.enc,Object.keys(v).join(),S.man.join(),Ciudad.luzDe(0),Ciudad.luzDe(1)]}));
await cl('#bPar');await foto('bigote');await e(()=>Juego.atras());await calla();
await e(()=>{const S=Ciudad.S;S.enc=29;S.dicho=true;S.vec.lumiere={en:0};S.vec.pelusa={en:0};for(const[x,z]of[[2,26],[8,20]]){Ciudad.S.ed.push({id:S.sig++,t:'casa',x,z,g:0,l:3,t0:Date.now(),listo:0,v:1})}salta(1);Mapa.rehaz();Mapa.pueblo()});await foto('luces',3600);await foto('amanece',3500);await foto('amanece2',2500);await calla();await cl('#bIr');await foto('primera',1200);await fin()})()
