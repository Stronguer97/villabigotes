// Jugador simulado: comprueba el ritmo y que nada se rompe
global.window=global;global.localStorage={d:{},getItem(k){return this.d[k]??null},setItem(k,v){this.d[k]=v}};const fs=require('fs');for(const f of['datos','ciudad','barrio','vida','fiestas'])eval.call(null,fs.readFileSync(__dirname+'/../www/'+f+'.js','utf8'));
const C=Ciudad,D=Datos;let t=1e12;const t00=t;C.carga(t);const S=()=>C.S;let pend=[];C.on('hecho',m=>pend.push(m));C.on('pista',()=>{S().pista={x:1,z:4}});
const log=s=>console.log(((t-t00)/60000).toFixed(1).padStart(7),s,JSON.stringify(Object.fromEntries(Object.entries(S().r).map(([k,v])=>[k,Math.floor(v)]))),'luz',C.luz());
C.on('acaba',e=>log('acaba '+e.t+e.l));
const sitio=(q,sur)=>{for(const m of sur||D.EDIF[q]?.calle?[4,5,6,7]:C.casas()>6&&C.lv('puente')?[4,5,6,7,1,0,2,3]:[1,0,2,3,4,5]){if(m>3&&!C.lv('puente'))continue;const M=D.MANZANA[m];for(let z=M.z;z<M.z+M.h;z++)for(let x=M.x;x<M.x+M.w;x++)if(C.libre(q,x,z))return[x,z]}};
function juega(){if(!S().dicho&&C.actual())C.dicho();while(pend.length){pend=[];const m=C.cobraEnc();if(m){log('ENCARGO '+S().enc+' '+m.l);if(m.alba)log('*** AMANECE');if(C.actual())C.dicho()}}
 for(const e of S().ed)if(e.listo>=1&&e.l)C.recoge(e,t);for(const e of C.obras())C.pata(e,t);if(S().pista)C.encuentra(t);
 const g=C.actual()?.g;if(g){if(g.k==='pon'&&C.de(g.t)?.l)C.manda(g.v,C.de(g.t).id,t);if(g.k==='timbre')C.timbre();if(g.k==='adorno'&&S().r.big>40){const p=sitio('maceta');p&&C.adorna('maceta',...p)}if(g.k==='mania')for(const v in S().vec)for(const e of S().ed)if(e.l&&!S().manias[v+'-'+e.t]){C.manda(v,e.id,t);break}
  if(g.k==='con'&&g.t==='puente'){const e=C.de('puente');if(!e.l&&!e.obra&&C.puede(C.precio('puente',0)))C.mejora(e,t)}else if(g.k==='con'&&!C.de(g.t)){const p=sitio(g.t);p&&C.construye(g.t,...p,0,t)}if(g.k==='casa2'||g.k==='luz2'){const p=sitio('casa',1);p&&C.construye('casa',...p,0,t)}if(g.k==='encanto'){for(const q of['fuente','farolillo','arbol','maceta'])if(D.ADORNO[q]&&S().r.big>D.ADORNO[q].c*4){const p=sitio(q,1);if(p){C.adorna(q,...p);break}}}if(g.k==='casa'&&!C.casas())C.construye('casa',...sitio('casa'),0,t);if(g.k==='niv'){const e=C.de(g.t);C.mejora(e,t)}}else C.entrega();
 if(S().enc>12){for(const q of['ayto','bar','atunes','muelle','rasca','casa','leche','hilos','cajas','neon','cine','hotel','puente'])if(q!=='puente'||C.lv('puente')){for(const e of S().ed.filter(e=>e.t===q))C.mejora(e,t)}if(S().enc>20)for(const i of[3,6])if(!S().man.includes(i)&&S().r.big>D.MANZANA[i].c*1.5)C.abre(i);if(C.casas()<9){const p=sitio('casa');p&&C.construye('casa',...p,0,t)}}
 for(const k in S().r)if(!(S().r[k]>=0))throw Error('negativo '+k+S().r[k])}
// 20 min seguidos y luego visitas de 5 min, 4 al día
const seguido=m=>{for(let i=0;i<m*60;i+=2){t+=2000;C.tic(t);juega()}};
seguido(20);log('--- fin primer rato');for(let d=0;d<+(process.argv[2]||22);d++){if(S().alba<2)log('día '+(d+1)+' enc '+S().enc+' orilla '+C.luzDe(1));for(const h of[3,4,5,11.6]){t+=h*3600e3;C.ausencia(t);C.tic(t);seguido(5)}}log('fin');
const J=JSON.stringify(S());C.carga(t);console.log('guardado',JSON.stringify(C.S).length===J.length||'igual?',J.length);
