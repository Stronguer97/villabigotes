/* La calle viva: gatos en los tejados, cajas con alguien dentro, secretos y premios de los juguetes. Solo reglas y textos. */
(()=>{
const D=Datos,C=Ciudad,H=D.H*1000,g=(pelo,marca,ojos,lleva={})=>({de:'mio',pelo,marca,ojos,lleva});
/* Quien vive arriba. Sale en edificios de nivel 2 o más y cambia de tejado cada rato */
D.TEJADO={
 luna:{n:'La que mira la luna',g:g('#eef0ff','peluche','#4fb8f0',{cue:'cascabel'}),v:'e',f:['Está igual que ayer. Menos mal.','Un día la cazo.']},
 dormilon:{n:'El que duerme',g:g('#7a4a30','lisa','#ffd23f',{cue:'bufanda'}),v:'f',z:1,f:['Zzz.','Cinco horitas más.','Estoy despierto. Es que lo hago así.']},
 musico:{n:'El de la serenata',g:g('#6a8ad8','calcetines','#ffd23f',{cab:'cordobes'}),v:'f',mus:1,f:['Esta la compuse yo. Se nota.','No acepto peticiones. Ni quejas.']},
 vigia:{n:'La vigía',g:g('#8a8fb0','rayas','#6fcf57',{cab:'gorra'}),v:'d',f:['Todo en orden. Lo que se mueve soy yo.','He visto a Paco. O a una bolsa.']},
 poeta:{n:'El poeta',g:g('#8a54d8','manchas','#c89aff',{cue:'corbata'}),v:'f',f:['Oh, luna. Oh, lata. Oh, lunes.','Nada rima con pez. Es mi condena.']},
 atasco:{n:'El que no sabe bajar',g:g('#f7a850','rayas','#6fcf57'),v:'f',f:['Subí en marzo.','Bajo cuando quiera. Mañana quiero.','No llame a nadie. Bueno, llame.']},
 novios:{n:'La de la cita',g:g('#e87ab0','calcetines','#6fcf57',{cab:'lazo'}),v:'i',f:['Quedamos aquí a las nueve. No dijimos de qué día.','Si viene uno con sardina, es él.']},
 antena:{n:'El técnico de antenas',g:g('#58b888','manchas','#ffd23f',{cab:'cascos'}),v:'d',f:['Mueva la tele. No, la otra.','Se ve nieve. Es bonito, déjelo así.']}};
/* Quien puede salir de una caja. p: lo que deja al irse */
D.INQ={
 inspector:{n:'Un inspector de cajas',g:g('#2f3550','lisa','#ffd23f',{cab:'gorra',cue:'corbata'}),t:'Esta caja está bien. Me la quedo.',p:{big:3}},
 mudanza:{n:'Uno que se mudaba',g:g('#c89868','manchas','#6fcf57'),t:'¿Ya hemos llegado? Llevo aquí desde la otra ciudad.',p:{mad:3}},
 regalo:{n:'Un regalo',g:g('#e8305a','lisa','#ffd23f',{cab:'lazo'}),t:'Era una sorpresa. Para mí también.',p:{ad:'arbol'}},
 pescadora:{n:'Una pescadora perdida',g:g('#6a8ad8','calcetines','#ffd23f',{cue:'bufanda'}),t:'El mar era más grande la última vez.',p:{pez:4}},
 dos:{n:'Dos hermanos',g:g('#eef0ff','manchas','#4fb8f0'),t:'Había dos. El otro dice que no sale.',p:{big:4}},
 otra:{n:'Otra caja',g:g('#b98048','lisa','#0a0a18'),t:'Dentro había otra caja. Y dentro, alguien ofendido.',p:{lata:3}},
 mago:{n:'Un mago sin público',g:g('#2f3550','peluche','#c89aff',{cab:'chistera'}),t:'¡Tachán! Tres horas esperando para decirlo.',p:{big:5}},
 siesta:{n:'Uno que dormía',g:g('#7a4a30','rayas','#ffd23f'),t:'Cierre, que entra luz. Es de noche, pero entra.',p:{ad:'maceta'}},
 cartero:{n:'El cartero',g:g('#ffd23f','calcetines','#4fb8f0',{cab:'gorra'}),t:'Me envié a mí mismo. Sin sello.',p:{ad:'farolillo'}},
 fuga:{n:'Una sardina con patas',g:g('#8ab8e8','rayas','#ff7ab0'),t:'No era una sardina. Era un disfraz muy bueno.',p:{pez:6}},
 paco:{n:'Nadie',g:null,t:'Está vacía. En el fondo pone «ahora vuelvo».',p:{big:6}},
 alcalde:{n:'Alguien igual que tú',g:'yo',t:'Lleva la misma banda. Os saludáis. Ninguno pregunta.',p:{big:8}}};
D.SECRETO={
 agua:{n:'Alguien en el agua',t:'Tocaste el canal hasta que se quejó.'},casino:{n:'Un premio que no es para ti',t:'Insististe en la puerta del casino.'},
 farolas:{n:'Baile de farolas',t:'Encendiste cinco seguidas y se vinieron arriba.'},alcalde:{n:'El alcalde se ha dormido',t:'Demasiadas caricias en horario de oficina.'},
 buzon:{n:'La pata del buzón',t:'Llamaste al buzón vacío. Alguien contestó.'},rotulo:{n:'Un rótulo con su nombre',t:'Le pusiste PACO a un edificio. Se encendió solo.'},
 trillizas:{n:'Tres casas en fila',t:'Ahora se pasan la sal sin levantarse.'},madrugada:{n:'La hora tonta',t:'Entraste entre las tres y las cuatro. Había alguien más.'},
 pedestal:{n:'El pedestal templado',t:'Tocaste cinco veces la estatua de Paco. Tosió.'},mudanza:{n:'Mareo',t:'Moviste el mismo edificio tres veces. Los de dentro votan no.'}};
const dado=(a,b=0)=>{let x=(a*374761393+b*668265263)|0;x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296};
/* Cada 25 minutos hay hasta tres gatos arriba. Se sabe por la hora, así que no hay nada que guardar */
C.tejados=t=>{const S=C.S,E=S.ed.filter(e=>e.l>1&&!C.E(e).fijo&&C.E(e).calle!==2&&!e.obra);if(!E.length)return[];const q=Math.floor(t/15e5),K=Object.keys(D.TEJADO),n=Math.min(3,Math.ceil(E.length/3)),L=[],a=Math.floor(dado(q)*K.length);for(let i=0;i<n;i++){const e=E[Math.floor(dado(q,i+1)*E.length)];if(!L.some(o=>o.e===e))L.push({e,id:K[(a+i*3)%K.length]})}return L};
C.saluda=id=>{const S=C.S;if(S.tej[id])return 0;S.tej[id]=1;const n=C.paga(1);S.r.big+=n;C.guarda();C.di('recursos');return n};
/* Aparece una caja cada 40 minutos y esperan hasta tres. Ninguna se va sola */
const CADA=4e6;
C.cajasTic=t=>{const S=C.S;if(S.enc<9)return;S.cajaT||=t+3e5;while(t>=S.cajaT){if(S.cajas.length>=3){S.cajaT=t+CADA;break}S.cajas.push({x:0,z:0});S.cajaT+=CADA;if(S.cajaT<t-CADA*3)S.cajaT=t;C.di('caja')}};
C.abreCaja=i=>{const S=C.S,K=Object.keys(D.INQ),nu=K.filter(k=>!S.inq[k]),k=(nu.length&&Math.random()<.7?nu:K)[Math.random()*(nu.length&&Math.random()<.7?nu.length:K.length)|0]||K[0],q=D.INQ[k],nuevo=!S.inq[k],r={k,q,nuevo};S.cajas.splice(i,1);S.inq[k]=(S.inq[k]||0)+1;
 const[c,m]=Object.entries(q.p)[0];if(c==='ad'){r.ad=m;S.regalo[m]=(S.regalo[m]||0)+1}else if(c==='big'){r.r='big';r.n=C.paga(m);S.r.big+=r.n}else{const e=S.ed.find(e=>e.l&&C.E(e).da===c);r.r=c;r.n=e?C.minutos(e,m*2):10;S.r[c]+=r.n}C.guarda();C.di('recursos');return r};
C.secreto=k=>{const S=C.S;if(S.sec[k]||!D.SECRETO[k])return 0;S.sec[k]=1;const n=C.paga(3);S.r.big+=n;C.guarda();C.di('recursos');C.di('secreto',k,n);return n};
/* Tres casas seguidas, sin huecos */
C.trillizas=()=>{const L=C.S.ed.filter(e=>e.t==='casa'&&e.l);return L.some(a=>[[2,0],[0,2]].some(([i,j])=>[1,2].every(n=>L.some(b=>b.x===a.x+i*n&&b.z===a.z+j*n))))};
/* Juguetes: jugar siempre se puede; el premio vuelve a las cuatro horas */
C.juguete=(e,n,t)=>{const S=C.S,o=S.jug[e.t]??={m:0,t:0},r={mejor:n>o.m,n:0};o.m=Math.max(o.m,n);if(t>=o.t&&n){o.t=t+4*H;r.r=C.E(e).da;r.n=C.minutos(e,[0,2,5,10][n]);S.r[r.r]+=r.n;C.di('recursos')}C.guarda();return r};
C.premioJuguete=(e,t)=>t>=(C.S.jug[e.t]?.t||0);
})();
