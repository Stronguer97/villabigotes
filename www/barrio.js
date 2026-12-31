/* Vida de barrio: quién se lleva bien con quién, el buzón de quejas, Perito Pulgas, el reloj tramposo,
   los avisos del móvil y la copia de seguridad. Amplía Datos y Ciudad. */
window.Barrio=(()=>{
const D=Datos,C=Ciudad,H=3600e3,uno=a=>a[Math.random()*a.length|0];
/* Edificios que se tocan: [a, b, lo que gana a, lo que gana b, por qué] */
D.CERCA=[
 ['atunes','bar',.1,.2,'Las latas llegan rodando.'],
 ['atunes','casa',0,.2,'Huele a atún todo el día. Nadie se queja.'],
 ['atunes','rasca',-.1,-.1,'Serrín en las latas y escamas en las tablas.'],
 ['atunes','ayto',.1,-.1,'Alguien paga las multas en especie.'],
 ['bar','casa',.15,-.2,'El bar se llena. Los vecinos no duermen de noche. De día, sí.'],
 ['bar','rasca',.1,.1,'Se rompe una silla, se arregla y se vuelve a romper.'],
 ['bar','ayto',.2,-.15,'Los plenos se celebran en la barra.'],
 ['rasca','casa',0,-.15,'El serrucho empieza a las siete. De la tarde.'],
 ['rasca','ayto',.15,0,'El Ayuntamiento estrena mesa cada semana. La anterior se la afilan.'],
 ['ayto','casa',.15,-.1,'Las multas caben por debajo de la puerta.'],
 ['casa','casa',.1,.1,'Se piden sal. Nunca la devuelven.'],
 ['casa','leche',.15,.1,'El reparto es dejarla en la ventana. Y mirar.'],
 ['casa','hilos',.1,0,'Los vecinos se llevan los hilos sueltos. Llevan tres jerséis.'],
 ['cajas','casa',.1,.15,'Cada caja vacía es una habitación más.'],
 ['casa','neon',-.15,0,'Duermen con antifaz. El antifaz también brilla.'],
 ['casa','cine',-.1,.2,'Vienen en zapatillas y se quejan del volumen desde casa.'],
 ['casa','hotel',.1,-.1,'Alquilan el sofá a mitad de precio.'],
 ['hotel','leche',.25,.1,'Desayuno en la cama. A cualquier hora.'],
 ['hilos','hotel',.1,.25,'Mantas recién hechas. Los clientes no se van.'],
 ['cine','neon',.3,.1,'El cartel se ve desde la luna. La luna se ha quejado.'],
 ['cine','hotel',.15,-.15,'Salen del cine dormidos. Alguno se queda en la butaca.'],
 ['cajas','neon',.1,.1,'Los tubos llegan enteros. Casi todos.'],
 ['cajas','hilos',.1,-.1,'Los ovillos se meten en las cajas solos.'],
 ['hilos','neon',0,-.1,'Alguien ha tejido el cable.'],
 ['hotel','neon',-.2,.1,'Habitaciones con vistas a un rosa que no se apaga.'],
 ['cajas','leche',0,.1,'Leche en caja. Nadie creía en ello.']
];
/* Dos vecinos en el mismo edificio */
D.PAREJA={
 'levi-nami':[.3,'Uno habla y la otra corre. Juntos, llegan.'],
 'levi-reme':[-.2,'Ella le cuenta las mentiras. Van cuarenta y dos.'],
 'carton-levi':[.1,'Levi le ha vendido la misma caja tres veces.'],
 'nami-reme':[-.1,'Una corre. La otra dice que así no se corre.'],
 'carton-nami':[.4,'Ella empuja la caja. Él va dentro.'],
 'nami-pelusa':[-.3,'Una lo teje y la otra lo persigue.'],
 'fermin-reme':[.35,'Él da la hora y ella le corrige.'],
 'lumiere-nobara':[.3,'Se entienden sin mirarse. Con un ojo sobra.'],
 'levi-lumiere':[.15,'Él presume y ella toma nota. Para usarla.'],
 'levi-nobara':[-.15,'Ella ya se sabe el truco. Él hace otro igual.'],
 'carton-pelusa':[.35,'Él pone la caja y ella, el lazo.'],
 'fermin-nami':[-.2,'Ella persigue la luz del farol. Él corre.'],
 'fermin-nobara':[.25,'Con ella al lado, a él se le pasa el miedo.'],
 'lumiere-pelusa':[-.1,'Una deja pelo y la otra lo recoge. Las dos sueltan.'],
 'lumiere-reme':[.2,'Compiten en cortesía. Da un poco de miedo.'],
 'carton-reme':[.2,'Discuten por un tornillo. Queda perfecto.']
};
const par=(a,b)=>[a,b].sort().join('-');
const toca=(a,n,b,m)=>a.x<=b.x+m&&b.x<=a.x+n&&a.z<=b.z+m&&b.z<=a.z+n;
/* Lo que nota un edificio de los que tiene pegados. Vale también para uno que aún se está colocando */
C.vecindad=(o,yo)=>{const L=[];if(!D.EDIF[o.t]||D.EDIF[o.t].fijo)return L;for(const e of C.S.ed){if(e===o||e===yo||C.E(e).fijo||!toca(o,C.lado(o),e,C.lado(e)))continue;for(const[a,b,p,q,t]of D.CERCA){if(a===o.t&&b===e.t)L.push({e,f:p,g:q,t});else if(b===o.t&&a===e.t)L.push({e,f:q,g:p,t})}}return L};
const acota=v=>Math.max(-.4,Math.min(.6,v));
C.barrio=e=>acota(C.vecindad(e).filter(v=>v.e.l).reduce((s,v)=>s+v.f,0));
C.parejas=e=>{const v=C.enEd(e),L=[];for(let i=0;i<v.length;i++)for(let j=i+1;j<v.length;j++){const k=par(v[i],v[j]);if(D.PAREJA[k])L.push([k,...D.PAREJA[k]])}return L};
C.on('vecinos',()=>{for(const e of C.S.ed)for(const[k]of C.parejas(e))if(!C.S.parejas[k]){C.S.parejas[k]=1;C.di('pareja',k)}});
/* Lo que da un edificio en unos minutos, y una paga a la medida de la calle */
C.minutos=(e,m)=>Math.max(1,Math.round(C.E(e).cant[Math.max(0,e.l-1)]*60*m/C.E(e).cada));
C.paga=k=>Math.max(20,Math.round(k*18*C.luz()/10)*10,Math.round(k*.5*C.S.ed.reduce((s,e)=>s+(e.l&&C.E(e).da==='big'?C.minutos(e,1):0),0)/100)*100);

/* ---------- Perito Pulgas ---------- */
D.PERITO={n:'Perito Pulgas',g:{de:'mio',nombre:'Pulgas',pelo:'#7a4a30',marca:'peluche',ojos:'#6fcf57',lleva:{cab:'ciudad_casco',cara:'redondas',cue:'corbata'}}};
D.PEGA=['Esta puerta se abre hacia dentro y hacia fuera. Elija.','La altura es la correcta. Eso me preocupa.','Faltan tres extintores y sobra uno.','Hay una ventana que me ha mirado mal.','El suelo está demasiado abajo.','No encuentro ninguna pega. Eso es una pega.','El rótulo tiene letras. Muchas.','Esta pared está recta. ¿Quién lo ha autorizado?','La siesta reglamentaria son catorce horas. Aquí se hacen trece.','El tejado está mojado por fuera.','Los cimientos no tienen vistas.','Hay un gato dentro. Y otro midiéndolo.','La escalera sube, pero no me convence cómo baja.','Este tornillo gira. Los tornillos no deberían moverse.','Huele a legal. Sospechoso.','Le falta un cartel que diga que no hay cartel.'];
const PER=[
 {l:'Darle la razón',d:'Se va contento. Dentro de lo suyo.',f:e=>[12,uno(['Apunta «conforme» con cara de pena.','Le has dado la razón. No sabe qué hacer con ella.','Se va con la cabeza alta y el metro sin recoger.'])]},
 {l:'Discutir',d:'Puede salir muy bien o volver enseguida.',f:e=>Math.random()<.5?[90,uno(['Has citado un artículo que no existe. Él tampoco lo sabía.','Se ha quedado sin argumentos y se ha ido por la puerta que se abre hacia los dos lados.'])]:[0,uno(['Ha sacado otro formulario. Vuelve en un rato, y con más papeles.','Dice que eso lo quiere por escrito. Volverá a por ello.']),1]},
 {l:'Invitarle a unas latas',lata:1,d:'Las inspecciona una a una. Por dentro.',f:e=>[45,uno(['Todo en regla. De pronto.','Ha puesto un sello de calidad. Con la pata. Con atún.'])]}
];
D.PER=PER;C.latasPerito=()=>4+C.luz();
C.tapaPerito=()=>{const S=C.S,e=C.ed(S.per.ed);return e?.l?e:null};
C.perito=(i,t)=>{const S=C.S,e=C.tapaPerito();if(!S.per.aqui||!e)return null;const o=PER[i];if(o.lata){const n=C.latasPerito();if(S.r.lata<n)return null;S.r.lata-=n}const[m,tx,vuelve]=o.f(e),n=m?C.minutos(e,m):0;e.listo+=n;S.per={aqui:0,t:t+(vuelve?.75:5)*H};S.est.perito=(S.est.perito||0)+1;C.guarda();C.di('recursos');C.di('perito',0);return{e,n,tx}};

/* ---------- Buzón de quejas: una carta al día; lo contestado se nota al siguiente ---------- */
// Cada respuesta: [lo que dices, titular de mañana, texto, premio]. big va a la medida de la calle; ad regala un adorno
D.CARTA=[
 {q:'El del tercero',t:'Señor alcalde: alguien camina por mi tejado todas las noches. Soy yo, pero quiero que conste.',op:[['Que conste','Consta que camina por su tejado','El afectado ha pedido una copia para enmarcarla.',{big:1.5}],['Poner una alfombra','El tejado estrena alfombra','Ahora camina sin ruido y se asusta solo.',{big:1}],['Prohibir los tejados','Prohibidos los tejados durante once minutos','El tiempo que tardó en subir el que tenía que vigilarlo.',{big:2}]]},
 {q:'Una vecina discreta',t:'No me gusta meterme en la vida de nadie. Adjunto lista de lo que ha hecho cada uno, con horas.',op:[['Leer la lista','El alcalde lee la lista y se sienta','Tiene cuarenta páginas. Sale él en doce.',{big:2}],['Devolver la lista','Vuelve la lista, con anotaciones','La autora ha corregido las comas y ha añadido al cartero.',{ad:'buzon'}]]},
 {q:'Asociación de Amigos de la Caja',t:'Solicitamos que se declare la caja de cartón bien de interés cultural. Estamos dentro de una mientras escribimos.',op:[['Declararla','La caja ya es monumento','Hay cola para entrar. No hay cola para salir.',{big:2}],['Pedir un informe','El informe viene en una caja','Nadie ha visto el informe. La caja, preciosa.',{mad:12}]]},
 {q:'Anónimo (Levi)',t:'Le escribe alguien que no soy yo. Ese tal Levi debería cobrar el doble.',op:[['Pagarle el doble','Levi cobra el doble de cero','Ha firmado encantado. Tampoco ha leído la letra pequeña.',{big:1}],['Contestar al anónimo','El anónimo exige que no lo llamen Levi','Firmado: Levi.',{big:2}]]},
 {q:'Un gato con prisa',t:'El semáforo de mi calle lleva en rojo desde el martes. No hay semáforo. Es un tomate.',op:[['Cambiarlo por uno verde','Instalan un pepino en el cruce','El paso se ha agilizado muchísimo.',{ad:'maceta'}],['Retirar el tomate','Retirado el tomate del cruce','Nadie sabe ya cuándo pasar. Llevan allí desde ayer.',{big:1.5}]]},
 {q:'Paco (dice)',t:'Que no me espere levantado. Voy a tardar un pelín. ¿Le queda cambio de veinte?',op:[['Dejarle cambio en la barra','Desaparece el cambio de la barra','En su lugar hay un billete de veinte y una mancha de café.',{big:3}],['Esperarle levantado','El alcalde pasa la noche en vela','Paco entró por detrás. Dejó recuerdos.',{lata:12}]]},
 {q:'La del segundo',t:'Mi vecino canta a las cuatro de la madrugada. Lo hace muy bien y eso es lo peor.',op:[['Organizar un concierto','Lleno total en el portal','Pidieron un bis. Pidieron también que se callara.',{big:2.5}],['Regalarle una bufanda','Canta más bajo y mejor abrigado','La del segundo echa de menos los agudos.',{big:1.5}]]},
 {q:'Colegio de la calle',t:'Los gatitos preguntan por qué la luna está tan lejos si tiene ese tamaño de galleta.',op:[['Enviar una galleta','La luna, por fin en clase','Duró lo que dura una galleta.',{big:1.5}],['Prometer acercarla','El alcalde promete acercar la luna','Las obras empezarán cuando haya andamio.',{mad:15}]]},
 {q:'Un jubilado de las obras',t:'Llevan dos días sin abrir ninguna zanja. ¿Es que ya no se nos quiere?',op:[['Abrir una zanja','Inaugurada una zanja sin motivo','Aforo completo. Se ha tapado y se abrirá otra mañana.',{big:2}],['Mandarle un banco','Un banco nuevo para mirar lo que haya','De momento miran el banco.',{ad:'banco'}]]},
 {q:'El gato del ático',t:'Quiero denunciar un robo. Me han quitado el sitio del sofá. El ladrón dice que es su sofá.',op:[['Dividir el sofá','El sofá se reparte por horas','Los dos eligen la misma hora.',{big:2}],['Enviar otro sofá','Dos sofás y siguen en el mismo','El otro lo usa un tercero que no conocen.',{mad:10}]]},
 {q:'Peluquería Remolino',t:'Pedimos que el viento sople siempre hacia la izquierda. Es por los flequillos.',op:[['Hablar con el viento','El viento se lo piensa','De momento ha soplado hacia arriba. Tendencia nueva.',{big:1.5}],['Girar la peluquería','La peluquería se da la vuelta','Los flequillos, perfectos. La puerta da a un muro.',{ad:'arbol'}]]},
 {q:'Un turista',t:'He visitado su ciudad en tres minutos. Muy bonita. ¿Dónde está el resto?',op:[['Está en obras','El turista vuelve para ver las obras','Se ha hecho amigo de los mirones. No piensa irse.',{big:2.5}],['Darle la vuelta al plano','El plano tenía otra cara','En ella ponía «propaganda». Le ha gustado mucho.',{big:1.5}]]},
 {q:'Sindicato de la Siesta',t:'Exigimos ocho horas de siesta, ocho de sueño y ocho de descanso. No es negociable. Estamos cansados.',op:[['Aceptar','Firmado el convenio de la siesta','La firma tuvo lugar tras un breve descanso de nueve horas.',{big:2}],['Ofrecer un café','El sindicato rechaza el café','Lo han usado para calentarse las patas.',{big:1}]]},
 {q:'La farola número siete',t:'Me encienden y me apagan sin preguntar. Atentamente, una farola. No la estoy escribiendo yo por ella.',op:[['Pedirle perdón','El alcalde se disculpa con una farola','La farola parpadeó. Lo tomamos como un sí.',{ad:'farola'}],['Subirle el sueldo','Primera farola con nómina','Se lo gasta todo en luz.',{big:2}]]},
 {q:'Comunidad del número 4',t:'Hemos votado quién baja la basura. Ha ganado la basura.',op:[['Repetir la votación','La basura gana por segunda vez','Ha prometido bajar ella sola. La gente la cree.',{big:1.5}],['Regalarles un contenedor','Contenedor nuevo, vecino nuevo','A la media hora ya había alguien viviendo dentro.',{ad:'cubo'}]]},
 {q:'Alguien muy pequeño',t:'Vivo en este buzón. Dejen de echar cartas, por favor, que ya no quepo.',op:[['Mandarle una carta de disculpa','Llega la disculpa y ya no cabe nada','El inquilino la usa de colchón. Dice que gracias.',{big:2}],['Buscarle otro buzón','Mudanza en el buzón','Se ha llevado las facturas. Le gustan crujientes.',{ad:'buzon'}]]}
];
const dia=t=>{const d=new Date(t);return d.getFullYear()*1e4+(d.getMonth()+1)*100+d.getDate()};
C.dia=dia;
C.contesta=(op)=>{const S=C.S;if(S.carta==null)return false;S.eco={c:S.carta,op,d:S.cartaDia};S.carta=null;S.est.cartas=(S.est.cartas||0)+1;C.guarda();C.di('carta');return true};
C.cobraEco=()=>{const S=C.S,o=S.eco;if(!o?.ya)return null;const[,t,p,pr]=D.CARTA[o.c].op[o.op],r={t,p};S.eco=null;if(pr.big){r.k='big';r.n=C.paga(pr.big);S.r.big+=r.n}else if(pr.ad){r.ad=pr.ad;S.regalo[pr.ad]=(S.regalo[pr.ad]||0)+1}else{const k=Object.keys(pr)[0];r.k=k;r.n=pr[k]*Math.max(1,C.luz()/3|0);S.r[k]+=r.n}C.guarda();C.di('recursos');C.di('carta');return r};

/* Lo que pasa con las horas: llega el perito y cae una carta */
C.barrioTic=t=>{const S=C.S;if(S.enc>=12||S.alba){const h=dia(t);if(S.cartaDia>h)S.cartaDia=h;if(S.eco&&!S.eco.ya&&h>S.eco.d){S.eco.ya=1;C.di('carta')}
  if(h>(S.cartaDia||0)&&S.carta==null){if(!S.cartas.length)S.cartas=D.CARTA.map((_,i)=>i).sort(()=>Math.random()-.5);S.carta=S.cartas.shift();S.cartaDia=h;C.di('carta',1)}}
 if(S.enc>=13||S.alba){if(!S.per.t)S.per.t=t+4*60e3;if(S.per.t>t+6*H)S.per.t=t+H;if(!S.per.aqui&&t>=S.per.t){const L=S.ed.filter(e=>e.l&&!C.E(e).fijo&&!e.obra);if(L.length){S.per.aqui=1;S.per.ed=uno(L).id;S.per.pega=Math.random()*D.PEGA.length|0;C.di('perito',1)}}else if(S.per.aqui&&!C.tapaPerito()){S.per={aqui:0,t:t+60e3}}}};
/* El reloj tramposo: si la hora va hacia atrás es que antes fue hacia delante */
D.TRAMPA=[['Anoche le vi mañana, alcalde. Iba usted con prisa.','A mí no me engaña un reloj. Yo he engañado a varios.'],['Hoy es ayer otra vez. Ya que estamos, podría repetir la cena.'],['Se ha dejado usted el futuro abierto y entra corriente.'],['Otra vez con el reloj. Paco también empezó así.']];
C.trampa=t=>{const S=C.S;if(t>=S.visto-10*60e3)return null;S.trampas=(S.trampas||0)+1;if(S.proxPista>t+24*H)S.proxPista=t+H;S.visto=t;return D.TRAMPA[Math.min(S.trampas,D.TRAMPA.length)-1]};

/* ---------- Avisos del móvil ---------- */
const plu=()=>window.Capacitor?.isNativePlatform?.()?window.Capacitor.Plugins:null,not=()=>plu()?.LocalNotifications;
const Avisos={hay:()=>!!not(),
 async pide(){try{return(await not().requestPermissions()).display==='granted'}catch{return false}},
 async pon(){const n=not();if(!n||!C.S?.aj.avi)return;try{await this.quita();const L=C.S.ed.filter(e=>e.obra&&C.quedaObra(e)>5*60e3).map(e=>({id:e.id,title:C.nom(e),body:e.l?`Ya tiene el nivel ${e.l+1}. Remedios dice que está torcido.`:'La obra ha terminado. Los mirones se han quedado sin plan.',schedule:{at:new Date(Date.now()+C.quedaObra(e)),allowWhileIdle:true},smallIcon:'ic_aviso',iconColor:'#FFD23F'}));if(L.length)await n.schedule({notifications:L})}catch(e){console.warn(e)}},
 async quita(){const n=not();if(!n)return;try{const p=await n.getPending();if(p.notifications.length)await n.cancel({notifications:p.notifications.map(({id})=>({id}))})}catch{}}};

/* ---------- Copia de seguridad ---------- */
const Copia={
 async guarda(){C.guarda();const f=new Date().toISOString().slice(0,10),nombre=`villabigotes-${f}.json`,texto=JSON.stringify({app:'villabigotes',v:1,fecha:f,partida:C.S}),p=plu()?.Copia;if(p)return(await p.guardar({nombre,texto})).ok;const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([texto],{type:'application/json'}));a.download=nombre;a.click();return true},
 async abre(){const p=plu()?.Copia;let x;if(p)x=(await p.abrir()).texto;else x=await new Promise(r=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=()=>i.files[0]?i.files[0].text().then(r):r(null);i.oncancel=()=>r(null);i.click()});if(!x)return null;return this.mira(x)},
 mira(x){const j=JSON.parse(x),s=j?.partida;if(j.app!=='villabigotes'||s?.v!==1||!Array.isArray(s.ed)||!s.ed.some(e=>e.t==='muelle')||!s.r||!s.vec||!Array.isArray(s.ad)||!Number.isFinite(s.r.big))throw Error('formato');return s},
 pon(s){try{localStorage.setItem(C.CLAVE,JSON.stringify(s));return true}catch{return false}}};
return{Avisos,Copia,par}})();
