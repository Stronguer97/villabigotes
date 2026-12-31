/* El barrio que dibuja el jugador: una isla en blanco donde se pintan las calles casilla a casilla.
   Las casillas de la isla van de x 30 a 47 y de z 28 a 45. Dibujos en arte/barrio.js; el pincel, en mapa.js */
(()=>{
const D=Datos,C=Ciudad,MIN=60,H=3600,X0=30,X1=48,Z0=28,Z1=46;
for(const k in BARRIO.p)PIEZAS.p[k]={...BARRIO.p[k],h:BARRIO.p[k].h+PIEZAS.hojas+PARQUE.hojas};
D.NZ=46;D.CALLES.push({n:'Tu barrio',z0:28,res:['mad','lata','ovi'],mz:[12,13,14,15],luz:40,cam:[85,1590]});
D.MANZANA.push({x:30,z:28,w:9,h:9,c:0},{x:39,z:28,w:9,h:9,c:4e5},{x:30,z:37,w:9,h:9,c:4e6},{x:39,z:37,w:9,h:9,c:4e7});
D.EDIF.tienda={n:'Tienda de barrio',vs:['Panadería','Peluquería','Relojería','Ultramarinos'],calle:3,varias:1,d:'Pan, pelos, relojes o de todo. Va por turnos.',da:'big',cant:[420,1100,2900],pide:[['ovi',[1,2,4]]],cada:50,c:[[9e4,700,150],[4e5,1600,400,{ovi:500}],[1.8e6,3500,900,{caja:900}]],t:[10*MIN,H,3*H]};
Object.assign(D.ADORNO,{
 placa:{n:'Placa de calle',c:900,e:4,gira:1,d:'Para que la calle sepa cómo se llama. Le pones tú el nombre.'},
 cenador:{n:'Cenador con orquesta',c:3e5,e:60,g:1,d:'Tocan una pieza. La misma. Desde hace años.'},
 alcalde:{n:'Estatua del alcalde',c:0,e:150,g:1,fi:1,d:'Eres tú, en bronce, con la cuenta del bar en la pata.'}});
Object.assign(D.COSA,{placa:['Los carteros la miran, asienten y se equivocan igual.','Antes esta calle se llamaba «por ahí».'],cenador:['El de la trompeta solo sabe soplar. Le basta.','Aceptan peticiones. No las tocan.'],alcalde:['Se te parece. Tiene más cara de saber lo que hace.','En la peana pone «Firmado». No pone qué.']});
const M_={levi:[1.4,'Vende lo que hay y lo que no hay. Lo que no hay, más caro.'],reme:[1.3,'Atiende por orden de llegada. Ella llegó la primera.'],carton:[.9,'Ha tirado los estantes. Dice que con cajas basta.'],nami:[1.2,'Tira algo del mostrador y lo vende como oferta.'],fermin:[1.1,'Avisa a la clientela de que cierra. No cierra nunca.'],nobara:[1.2,'Con una mirada, el cliente ya sabe lo que quería.'],pelusa:[1.5,'Lo envuelve todo con lazo. El lazo es lo que compran.'],lumiere:[1.6,'«¿Desea algo más?». Todos desean algo más.'],tornillo:[.9,'Ha arreglado la caja registradora. Ahora pita y anda.'],ayer:[1.3,'Le cuenta a cada cliente lo que ya compró.']};
for(const v in M_)if(D.VEC[v])D.VEC[v].m.tienda=M_[v];
D.CERCA.push(['tienda','casa',.1,.15,'Bajan en zapatillas a por una cosa y suben con cuatro.'],['tienda','tienda',.1,.1,'Se recomiendan la una a la otra. Con condiciones.'],['tienda','bar',.15,.1,'Compran, celebran la compra y se la dejan en la barra.'],['tienda','ayto',-.1,.1,'Siempre falta un papel para abrir y otro para cerrar.'],['tienda','atunes',-.1,0,'Todo huele a atún. Hasta el pan. Sobre todo, el pan.'],['tienda','cine',.15,.1,'Antes de la película, algo de picar. Durante, también.']);
D.BARRIO=['Aquí antes no había nada. Yo ya venía.','¿Esta calle lleva a algún sitio? Perfecto.','He dado la vuelta. No sé a qué.','Se nota que esto lo ha dibujado alguien.','Yo la habría hecho más torcida.','El pan, de hoy. La fecha del pan, no lo sé.','¿Y esa casilla? Ah, es arte.','Me he mudado tres veces. A la misma acera.'];
/* Con qué se pinta. 1 a 3 son calle; 4 es agua; 0 borra */
D.VIA=[{n:'Borrar',c:0},{n:'Adoquín',c:500},{n:'Tablones',c:900},{n:'Tierra',c:300},{n:'Agua',c:1200}];

const k_=(x,z)=>z*48+x,S=()=>C.S,en=(x,z)=>x>=X0&&x<X1&&z>=Z0&&z<Z1,via=(x,z)=>en(x,z)?S().vias[k_(x,z)]||0:0,anda=(x,z)=>{const k=via(x,z);return k>0&&k<4};
const LADOS=[[1,0],[-1,0],[0,1],[0,-1]],casillas=f=>Object.keys(S().vias).map(Number).filter(n=>f(S().vias[n])).map(n=>[n%48,n/48|0]),calles=()=>casillas(k=>k>0&&k<4);
const dentro=(o,x,z)=>{const n=C.lado(o);return x>=o.x&&x<o.x+n&&z>=o.z&&z<o.z+n};
C.via=via;C.anda=anda;
/* Las casillas de calle que toca un edificio, con las de delante primero */
C.junto=(o,sin)=>{const n=C.lado(o),L=[],F=[];for(let i=0;i<n;i++)for(const[x,z,f]of[[o.x+n,o.z+i,!!o.g],[o.x+i,o.z+n,!o.g],[o.x-1,o.z+i,0],[o.x+i,o.z-1,0]])if(anda(x,z)&&!(sin&&sin[0]===x&&sin[1]===z))(f?F:L).push([x,z]);return[...F,...L]};
const libre=C.libre;C.libre=(t,x,z,yo)=>{if(!libre(t,x,z,yo))return false;if(x<X0||z<Z0)return D.EDIF[t]?.calle!==3;const n=C.lado({t}),ed=t in D.EDIF;for(let i=x;i<x+n;i++)for(let j=z;j<z+n;j++)if(ed?via(i,j):via(i,j)===4)return false;return!ed||C.junto({t,x,z,g:0}).length>0};
const reglaMueve=C.mueve;C.mueve=(o,x,z,g)=>{if(!C.libre(o.t,x,z,o))return false;const r=reglaMueve(o,x,z,g);C.planos();return r};
/* Pinta una casilla. Lo gastado vuelve al borrar, así que probar no cuesta nada. Devuelve 1, 0 si no cambia, o por qué no se puede */
C.pinta=(x,z,k)=>{const s=S();if(!en(x,z))return 0;const de=via(x,z);if(de===k)return 0;if(!C.abierta(x,z))return'Ese trozo de isla aún no es tuyo';if(s.ed.some(e=>dentro(e,x,z)))return'Ahí hay un edificio';if(k===4&&s.ad.some(o=>dentro(o,x,z)))return'Ese adorno no flota';
 if((!k||k===4)&&de&&de<4&&s.ed.some(e=>C.zona(e)===3&&C.junto(e).some(([a,b])=>a===x&&b===z)&&!C.junto(e,[x,z]).length))return'Un edificio se quedaría sin salida';const c=D.VIA[k].c-D.VIA[de].c;if(s.r.big<c)return`Cuesta ${c} bigotes y no llegas`;s.r.big-=c;if(k)s.vias[k_(x,z)]=k;else delete s.vias[k_(x,z)];return 1};
C.trazo=()=>{C.guarda();C.di('recursos');C.planos()};
C.abreBarrio=()=>{const s=S();if(s.bar)return false;s.bar={n:''};if(!s.man.includes(12))s.man.push(12);C.guarda();return true};
C.nombraBarrio=n=>{S().bar.n=n;C.guarda();C.planos()};C.nombra=(o,n)=>{if(n)o.nom=n;else delete o.nom;C.guarda();C.planos()};

/* ---------- Los planos de Cartón: retos que se cumplen dibujando ---------- */
const grupo=(L,min)=>{const s=new Set(L.map(([x,z])=>k_(x,z)));let m=0;while(s.size){const q=[s.values().next().value];s.delete(q[0]);let n=0;while(q.length){const c=q.pop();n++;for(const d of[1,-1,48,-48])if(s.delete(c+d))q.push(c+d)}m=Math.max(m,n)}return Math.min(m,min)};
const recta=(L,min)=>{let m=0;for(const[x,z]of L)for(const[a,b]of[[1,0],[0,1]]){if(anda(x-a,z-b))continue;let n=0;while(anda(x+a*n,z+b*n))n++;m=Math.max(m,n)}return Math.min(m,min)};
const en3=()=>S().ed.filter(e=>e.l&&C.zona(e)===3),plazas=L=>L.filter(([x,z])=>[-1,0,1].every(i=>[-1,0,1].every(j=>anda(x+i,z+j))));
/* Lo que queda encerrado entre calles: se llena la isla desde fuera, también en diagonal, y se mira dónde no llega */
const rodeado=()=>{const v=new Set(),q=[[X0-1,Z0-1]];while(q.length){const[x,z]=q.pop(),k=x+','+z;if(v.has(k)||x<X0-1||x>X1||z<Z0-1||z>Z1||anda(x,z))continue;v.add(k);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if(i||j)q.push([x+i,z+j])}return en3().some(e=>!v.has(e.x+','+e.z))};
D.PLANO=[
 {k:'calle',n:'Una calle de verdad',d:'Dibuja 8 casillas de calle.',m:3,f:L=>[Math.min(8,L.length),8]},
 {k:'cruce',n:'Cuatro esquinas',d:'Haz que se crucen dos calles.',m:4,f:L=>[L.some(([x,z])=>LADOS.every(([a,b])=>anda(x+a,z+b))&&![-1,1].some(i=>[-1,1].some(j=>anda(x+i,z+j))))?1:0,1]},
 {k:'nombre',n:'Con nombre y apellido',d:'Ponle nombre al barrio en su puerta, y a una calle con una placa.',m:4,f:()=>[(S().bar?.n?1:0)+(S().ad.some(o=>o.t==='placa'&&o.nom)?1:0),2]},
 {k:'fondo',n:'Callejón sin salida',d:'Acaba una calle entre dos edificios.',m:5,f:L=>[L.some(([x,z])=>LADOS.filter(([a,b])=>anda(x+a,z+b)).length===1&&en3().filter(e=>LADOS.some(([a,b])=>dentro(e,x+a,z+b))).length>1)?1:0,1]},
 {k:'plaza',n:'La plaza',d:'Junta un cuadrado de calle de 3 por 3.',m:5,f:L=>[plazas(L).length?1:0,1]},
 {k:'centro',n:'Algo en medio',d:'Pon un adorno en el centro de una plaza.',m:6,f:L=>[plazas(L).some(([x,z])=>S().ad.some(o=>dentro(o,x,z)))?1:0,1]},
 {k:'agua',n:'Un estanque',d:'Pinta 9 casillas de agua que se toquen.',m:6,f:()=>[grupo(casillas(k=>k===4),9),9]},
 {k:'vuelta',n:'La vuelta a la manzana',d:'Rodea un edificio de calle, sin dejar huecos.',m:8,f:()=>[rodeado()?1:0,1]},
 {k:'paseo',n:'Paseo marítimo',d:'Pon 8 casillas de tablones junto al agua. La del mar también vale.',m:8,f:()=>[Math.min(8,casillas(k=>k===2).filter(([x,z])=>LADOS.some(([a,b])=>!en(x+a,z+b)||via(x+a,z+b)===4)).length),8]},
 {k:'tiendas',n:'Una de cada',d:'Abre las cuatro tiendas: pan, pelos, relojes y de todo.',m:10,f:()=>[new Set(en3().filter(e=>e.t==='tienda').map(e=>e.v)).size,4]},
 {k:'mayor',n:'Calle Mayor',d:'Dibuja una recta de 14 casillas.',m:10,f:L=>[recta(L,14),14]},
 {k:'grande',n:'Ya no es un plano',d:'Llega a 40 luces en el barrio.',m:20,f:()=>[Math.min(40,C.luzDe(3)),40]}];
C.plano=p=>S().pla[p.k]?[1,1]:p.f(calles());
C.planos=()=>{const s=S();if(!s.bar)return;const L=calles();for(const p of D.PLANO){if(s.pla[p.k])continue;const[a,b]=p.f(L);if(a<b)continue;s.pla[p.k]=1;const n=C.paga(p.m);s.r.big+=n;const fin=D.PLANO.every(q=>s.pla[q.k]);if(fin)s.regalo.alcalde=(s.regalo.alcalde||0)+1;C.guarda();C.di('recursos');C.di('plano',p,n,fin)}};
for(const e of['acaba','adorno'])C.on(e,()=>C.planos());
})();
