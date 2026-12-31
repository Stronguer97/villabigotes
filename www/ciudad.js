/* Las reglas de la calle, sin dibujos: partida guardada, producción, obras, vecinos y encargos.
   El tiempo entra siempre como dato, así que se puede probar sin esperar. */
window.Ciudad=(()=>{
const D=Datos,CLAVE='villabigotes1',oye={};
let S=null;
const on=(e,f)=>(oye[e]??=[]).push(f),di=(e,...a)=>(oye[e]||[]).forEach(f=>f(...a));
const lee=()=>{try{return JSON.parse(localStorage.getItem(CLAVE))}catch{return null}},guarda=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(S))}catch{}};
const nueva=t=>({v:1,ini:t,gato:null,r:{...Object.fromEntries(Object.keys(D.RES).map(k=>[k,0])),big:60,mad:6},ed:[{id:1,t:'muelle',x:3,z:12,g:0,l:1,t0:t,listo:4}],sig:2,ad:[],man:[0,1],vec:{levi:{en:0}},enc:0,dicho:false,manias:{},pista:null,pistas:0,proxPista:0,
 est:{rec:{},pata:0,ronda:0,timbre:0,casas:0,sueltos:0},suelto:null,parte:[],diario:{},visto:t,alba:0,aj:{son:1,mus:.4,vib:1},version:0,parejas:{},per:{aqui:0,t:0},carta:null,cartas:[],cartaDia:0,eco:null,regalo:{},tej:{},inq:{},sec:{},jug:{},cajas:[],cajaT:0,fi:{},ropa:{},gr:{},ojos:{},vias:{},pla:{},bar:null});
function carga(t){const q=lee();S=nueva(t);if(q&&q.v===1){const b=S;S={...b,...q,r:{...b.r,...q.r},est:{...b.est,...q.est},aj:{...b.aj,...q.aj}}}if(S.suelto&&S.enc<D.ENC.length){S.suelto=null;S.dicho=false}abrePuente(t);if(S.gato&&!actual()&&!S.suelto)otroSuelto();api.S=S;return!!q}
/* Al amanecer la primera calle aparece el puente roto, y con él la segunda. Al amanecer la segunda, la puerta del parque */
function abrePuente(t){if(S.alba>1&&!de('taquilla'))S.ed.push({id:S.sig++,t:'taquilla',x:30,z:13,g:0,l:0,t0:t,listo:0});if(lv('taquilla'))for(const i of[8,10])if(!S.man.includes(i))S.man.push(i);if(S.alba&&!de('puente'))S.ed.push({id:S.sig++,t:'puente',x:6,z:13,g:0,l:0,t0:t,listo:0});if(lv('puente'))for(const i of[4,5])if(!S.man.includes(i))S.man.push(i)}
const ed=id=>S.ed.find(e=>e.id===id),de=t=>S.ed.find(e=>e.t===t),lv=t=>de(t)?.l||0,E=e=>D.EDIF[e.t];
const nVec=()=>Object.keys(S.vec),enEd=e=>nVec().filter(v=>S.vec[v].en===e.id);
const plazas=e=>e.l>=3?2:1;
// Ritmo de un edificio con quien trabaja en él: cada vecino suma lo que pasa de uno
const ritmo=(e,obra)=>Math.max(.4,enEd(e).reduce((s,v)=>s+D.VEC[v].m[obra?'obra':e.t][0]-1,1)+(obra?.1*api.gran('rascador'):.05*api.gran('faro')+api.barrio(e)+api.parejas(e).reduce((s,p)=>s+p[1],0)));
const nom=e=>e.nom||E(e).vs?.[e.v]||E(e).n;
const encanto=()=>S.ad.reduce((s,a)=>s+D.ADORNO[a.t].e,0),extra=()=>1+Math.min(.5,encanto()/200)+.05*api.gran('ovillo');
const zona=o=>o.x>=24?o.z>=26?3:2:o.z>=13?1:0,luz=()=>S.ed.reduce((s,e)=>s+e.l,0),luzDe=k=>S.ed.reduce((s,e)=>s+(calleDe(e)===k?e.l:0),0),calleDe=e=>e.t==='muelle'?0:e.t==='puente'?1:zona(e);
const cuadrillas=()=>Math.max(1,lv('ayto'))+(lv('puente')?1:0)+(lv('taquilla')?1:0),maxPis=()=>lv('taquilla')?15:lv('puente')?10:5,obras=()=>S.ed.filter(e=>e.obra);
/* Producción. t0 es el arranque de la tanda en curso; si faltan materiales, la tanda espera sin perder nada */
function produce(e,t){const q=E(e);if(!e.l||t<=e.t0){if(t<e.t0-1000)e.t0=t;return}const T=q.cada*1000/(e.obra?1:ritmo(e));let n=Math.floor((t-e.t0)/T);if(q.pide){const l=e.l-1,m=Math.min(...q.pide.map(([k,u])=>Math.floor(S.r[k]/u[l]))),gasta=n=>{for(const[k,u]of q.pide)S.r[k]-=u[l]*n};if(!m&&!e.dentro){e.t0=t;e.seco=q.pide.find(([k,u])=>S.r[k]<u[l])[0];return}
  e.seco=0;if(!e.dentro){gasta(1);e.dentro=1;di('recursos')}if(n<1)return;const m2=Math.min(...q.pide.map(([k,u])=>Math.floor(S.r[k]/u[l]))),k=Math.min(n,m2+1);gasta(k-1);e.dentro=0;e.listo+=k*q.cant[l];if(k<n)e.t0=t;else e.t0+=k*T;apunta('pro',q.da,k*q.cant[l]);if(m2-(k-1)>=1){gasta(1);e.dentro=1}else e.t0=t;di('recursos');return}
 if(n>0){e.listo+=n*q.cant[e.l-1];e.t0+=n*T;apunta('pro',q.da,n*q.cant[e.l-1])}}
const apunta=(k,a,n=1)=>{const d=S.diario;(d[k]??={})[a]=(d[k][a]||0)+n};
/* Obras. Falta q de trabajo; un vecino lo hace correr más deprisa */
const quedaObra=e=>e.obra?e.obra.q/ritmo(e,1):0;
function avanza(e,t){const o=e.obra,f=ritmo(e,1),fin=o.t+o.q/f;if(t>=fin){produce(e,fin);acaba(e,fin);return}if(t>o.t){o.q-=(t-o.t)*f;o.t=t}else if(t<o.t-1000)o.t=t}
function acaba(e,t){delete e.obra;e.l++;e.t0=t;e.dentro=0;e.listo??=0;if(e.t==='casa'&&e.l===1)S.est.casas++;if(E(e).suelta&&e.l===1)abrePuente(t);for(const v of enEd(e))mania(v,'obra');apunta('obra',`${e.id}:${e.l}`);if(enEd(e).length>plazas(e))for(const v of enEd(e).slice(plazas(e)))S.vec[v].en=0;di('acaba',e);encargo()}
/* Sin nadie mirando: la primera hora, a pleno ritmo; después, a la quinta parte. Nada se para ni se pierde, y las obras van igual */
function ausencia(t){const x=t-S.visto-D.H*1000;if(x>0)for(const e of S.ed)e.t0+=x*[.8,.74,.67,.58][api.gran('luna')]}
function tic(t){for(const e of[...S.ed]){if(e.obra)avanza(e,t);produce(e,t)}
 if(S.proxPista&&actual()?.g.k==='pista'&&S.dicho)S.proxPista=Math.min(S.proxPista,t);if(!S.pista&&S.pistas<maxPis()&&de('bar')?.l&&S.proxPista&&t>=S.proxPista)di('pista');
 api.barrioTic(t);api.cajasTic(t);S.visto=t}
// Precio del siguiente nivel, o de uno nuevo
const casas=()=>S.ed.filter(e=>e.t==='casa').length;
function precio(t,l=0){const q=D.EDIF[t],c=[...q.c[l]];let s=q.t[l];if(t==='casa'&&!l){const n=casas();c[0]=Math.round(c[0]*1.55**n/10)*10;c[1]=Math.round(c[1]*1.3**n);s=Math.min(D.H,s*[1,5,15,30][Math.min(3,n)])}if(t==='caseta'&&!l){const n=S.ed.filter(e=>e.t==='caseta').length;c[0]=Math.round(c[0]*1.35**n/1e4)*1e4;c[1]=Math.round(c[1]*1.2**n/10)*10}if(t==='tienda'&&!l){const n=S.ed.filter(e=>e.t==='tienda').length;c[0]=Math.round(c[0]*1.4**n/1e3)*1e3;c[1]=Math.round(c[1]*1.2**n/10)*10}return{big:c[0],mad:c[1],lata:c[2],...c[3],t:s}}
const COB=Object.keys(D.RES);
const puede=p=>COB.every(k=>S.r[k]>=(p[k]||0)),falta=p=>COB.filter(k=>S.r[k]<(p[k]||0)).map(k=>`${(p[k]-Math.floor(S.r[k])).toLocaleString('es-ES',{useGrouping:'always'})} ${D.cosa(k)}`);
const cobra=p=>{for(const k of COB)S.r[k]-=p[k]||0;di('recursos')};
const abierta=(x,z)=>S.man.some(i=>{const m=D.MANZANA[i];return x>=m.x&&x<m.x+m.w&&z>=m.z&&z<m.z+m.h});
const lado=o=>o.t in D.EDIF?D.EDIF[o.t].w||2:D.ADORNO[o.t]?.g?2:1;
function libre(t,x,z,yo){const n=lado({t});for(let i=x;i<x+n;i++)for(let j=z;j<z+n;j++){if(!abierta(i,j))return false;for(const o of[...S.ed,...S.ad]){if(o===yo||D.EDIF[o.t]?.suelta||o.t==='muelle')continue;const m=lado(o);if(i>=o.x&&i<o.x+m&&j>=o.z&&j<o.z+m)return false}}
 const k=zona({x,z});if(n>1&&k<3){const m=D.MANZANA.find(m=>x>=m.x&&x<m.x+m.w&&z>=m.z&&z<m.z+m.h);if(!m||x+n>m.x+m.w||z+n>m.z+m.h)return false}const q=D.EDIF[t];return!q||((q.calle===2)===(k===2)&&(q.calle!==1||k===1||k===3))}
const porque=(t,l)=>{if(t!=='ayto'&&l>=1&&lv('ayto')<l+1)return`Antes, sube el Ayuntamiento a nivel ${l+1}`;if(obras().length>=cuadrillas())return cuadrillas()>1?'Todas las cuadrillas están ocupadas':'La cuadrilla está ocupada con otra obra';return''};
function construye(t,x,z,g,ahora){const p=precio(t);if(porque(t,0)||!puede(p)||!api.libre(t,x,z)||(!D.EDIF[t].varias&&de(t)))return null;cobra(p);const e={id:S.sig++,t,x,z,g:g?1:0,l:0,t0:ahora,listo:0,obra:{q:p.t*1000,tot:p.t*1000,t:ahora,pata:0}};if(t==='casa')e.v=(e.id*7+casas())%3;if(t==='caseta')e.v=S.ed.filter(q=>q.t==='caseta').length%3;if(t==='tienda')e.v=S.ed.filter(q=>q.t==='tienda').length%4;S.ed.push(e);guarda();di('obra',e);encargo();return e}
function mejora(e,ahora){if(e.obra||e.l>=3)return false;const p=precio(e.t,e.l);if(porque(e.t,e.l)||!puede(p))return false;produce(e,ahora);cobra(p);e.obra={q:p.t*1000,tot:p.t*1000,t:ahora,pata:0};guarda();di('obra',e);return true}
/* Echar una pata: en obras cortas se nota mucho; en largas ayuda hasta un cuarto del total */
function pata(e,ahora){const o=e.obra;if(!o)return 0;avanza(e,ahora);if(!e.obra)return 1;const tope=o.tot<=3*D.MIN*1000?o.tot:o.tot*.25,paso=Math.max(1500,o.tot*.01);if(o.pata>=tope)return 0;const k=Math.min(paso,tope-o.pata);o.pata+=k;o.q=Math.max(0,o.q-k);S.est.pata++;avanza(e,ahora);return 1}
function recoge(e,ahora){produce(e,ahora);const q=E(e);let n=Math.floor(e.listo);if(!n)return null;e.listo=0;if(q.da==='big')n=Math.round(n*extra());S.r[q.da]+=n;S.est.rec[q.da]=(S.est.rec[q.da]||0)+n;if(e.t==='bar'){S.est.ronda++;if(!S.pistas&&!S.pista&&!S.proxPista)S.proxPista=ahora+4000}produce(e,ahora);guarda();di('recursos');encargo();return{r:q.da,n}}
function mania(v,t){const k=v+'-'+t;if(S.manias[k])return;S.manias[k]=1;di('mania',v,t)}
function manda(v,id,ahora){for(const e of S.ed)if(e.id===S.vec[v].en||e.id===id){if(e.obra)avanza(e,ahora);produce(e,ahora);/* la fracción de tanda ya hecha se conserva */}
 const e=id&&ed(id),prog=q=>q?.l?Math.min(1,(ahora-q.t0)/(E(q).cada*1000/(q.obra?1:ritmo(q)))):0,viejo=ed(S.vec[v].en),a=prog(viejo),b=prog(e);
 if(e){const ya=enEd(e).filter(q=>q!==v);while(ya.length>=(e.l?plazas(e):1))S.vec[ya.shift()].en=0}S.vec[v].en=id||0;
 for(const[q,f]of[[viejo,a],[e,b]])if(q?.l&&!(E(q).pide&&!q.dentro))q.t0=ahora-f*E(q).cada*1000/(q.obra?1:ritmo(q));
 if(e)mania(v,e.obra?'obra':e.t);guarda();di('vecinos');encargo()}
function adorna(t,x,z,g){const a=D.ADORNO[t],gratis=S.regalo[t]>0;if(!gratis&&(a.fi||S.r.big<a.c)||!api.libre(t,x,z))return null;if(gratis)S.regalo[t]--;else cobra({big:a.c});const o={t,x,z,g:g?1:0};S.ad.push(o);guarda();di('adorno',o);encargo();return o}
const quita=o=>{S.ad.splice(S.ad.indexOf(o),1);if(D.ADORNO[o.t].fi)S.regalo[o.t]=(S.regalo[o.t]||0)+1;S.r.big+=D.ADORNO[o.t].c;guarda();di('recursos')};
const mueve=(o,x,z,g)=>{if(!libre(o.t,x,z,o))return false;o.x=x;o.z=z;o.g=g?1:0;guarda();return true};
function abre(i){const m=D.MANZANA[i];if(S.man.includes(i)||S.r.big<m.c)return false;cobra({big:m.c});S.man.push(i);guarda();di('manzana',i);return true}
/* Encargos */
const actual=()=>S.enc<D.ENC.length?D.ENC[S.enc]:null;
function avance(){const m=actual();if(!m){const s=S.suelto;return s?[Math.min(s.n,Math.floor(S.r[s.r])),s.n]:[0,1]}const g=m.g,n=g.n||1,e=g.t&&de(g.t);
 return[Math.min(n,{rec:()=>S.est.rec[g.r]||0,con:()=>e?.l?1:0,niv:()=>e?.l||0,pon:()=>{const b=ed(S.vec[g.v]?.en||0);return b?.t===g.t&&b.l?1:0},ronda:()=>S.est.ronda,pista:()=>S.pistas,casa:()=>S.est.casas,casa2:()=>S.ed.filter(q=>q.t==='casa'&&q.l&&zona(q)).length,encanto,luz2:()=>luzDe(1),luz3:()=>luzDe(2),monta:()=>S.est.monta||0,timbre:()=>S.est.timbre,adorno:()=>S.ad.length,mania:()=>Object.keys(S.manias).length,luz}[g.k]()),n]}
const hecho=()=>{const[a,b]=avance();return a>=b};
let espera=false;
// Solo avisa; el premio se cobra al cerrar el encargo, y así nunca se pierde
function encargo(){if(!S.dicho||espera||!actual()||!hecho())return;espera=true;di('hecho',actual())}
function cobraEnc(){const m=actual();espera=false;if(!m||!hecho())return null;S.enc++;S.dicho=false;for(const k in m.p)S.r[k]+=m.p[k];if(m.entra&&!S.vec[m.entra])S.vec[m.entra]={en:0};if(m.alba)S.alba=m.alba;if(m.alba)abrePuente(S.visto);if(!actual())otroSuelto();guarda();di('recursos');di('vecinos');return m}
const VALE={pez:4,mad:14,lata:26,lec:60,ovi:110,caja:150,neon:260};
function otroSuelto(){const P=S.ed.filter(e=>e.l&&E(e).da!=='big'),e=P[Math.random()*P.length|0],r=E(e).da,por=E(e).cant[e.l-1]*60/E(e).cada,n=Math.max(5,Math.round(por*(10+Math.random()*25)/5)*5),v=nVec();S.suelto={r,n,q:v[Math.random()*v.length|0],i:Math.random()*3|0,p:Math.round(n*VALE[r]/10)*10};S.dicho=true}
function entrega(){const s=S.suelto;if(!s||S.r[s.r]<s.n)return null;S.r[s.r]-=s.n;S.r.big+=s.p;S.est.sueltos++;otroSuelto();guarda();di('recursos');return s}
const dicho=()=>{S.dicho=true;guarda();encargo()};
function encuentra(ahora){const p=D.PISTA[S.pistas];S.pista=null;S.pistas++;S.proxPista=ahora+[0,1,3,8,20,2,4,8,16,24,2,3,6,12,24][Math.min(14,S.pistas)]*D.H*1000;apunta('paco',S.pistas);guarda();encargo();return p}
const timbre=()=>{S.est.timbre++;guarda();encargo()};
const api={barrio:()=>0,parejas:()=>[],barrioTic(){},cajasTic(){},gran:()=>0,S,on,di,D,carga,guarda,nueva,ed,de,lv,E,enEd,plazas,ritmo,encanto,extra,luz,cuadrillas,obras,quedaObra,ausencia,tic,precio,puede,falta,porque,libre,lado,abierta,construye,mejora,pata,recoge,manda,adorna,quita,mueve,abre,encargo,actual,avance,hecho,cobraEnc,entrega,dicho,encuentra,timbre,mania,casas,nom,luzDe,zona,calleDe,maxPis,VALE,CLAVE};
return api})();
