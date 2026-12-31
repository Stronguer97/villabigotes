/* La Voltereta: el parque de atracciones, en una isla al final del canal. Precios, vecinos, manías, encargos y textos.
   Las casillas de la isla van de x 30 a 47 y de z 6 a 21. Dibujos en arte/parque.js, juegos en juguetes-parque.js */
(()=>{
const D=Datos,C=Ciudad,MIN=60,H=3600;
for(const k in PARQUE.p)PIEZAS.p[k]={...PARQUE.p[k],h:PARQUE.p[k].h+PIEZAS.hojas};
D.NX=48;D.RES.ent='entradas';D.RES.alg='algodón';
D.CALLES.push({n:'La Voltereta',z0:6,res:['ent','alg'],mz:[8,9,10,11],luz:30,cam:[880,1040]});
D.MANZANA.push({x:32,z:8,w:6,h:4,c:0},{x:40,z:8,w:6,h:4,c:5e6},{x:32,z:16,w:6,h:4,c:0},{x:40,z:16,w:6,h:4,c:2.5e7});
/* w: casillas de lado · recta: no se gira */
Object.assign(D.EDIF,{
 taquilla:{n:'La Voltereta',calle:2,fijo:1,suelta:1,d:'La puerta del parque. Se paga al entrar, al salir y al dudar.',da:'ent',cant:[6,14,32],cada:28,c:[[3e6,2000,400,{caja:400,ovi:400}],[9e6,3500,800,{lec:6000}],[3e7,6000,1500,{alg:2500}]],t:[2*H,4*H,8*H]},
 tiovivo:{n:'Tiovivo Sardina',calle:2,recta:1,d:'Da vueltas y no llega. Como el Ayuntamiento.',da:'big',cant:[2600,6500,17000],pide:[['ent',[2,5,11]]],cada:50,c:[[2.5e6,1200,250,{ovi:300}],[1e7,3000,700,{ovi:1500}],[3.6e7,6000,1500,{alg:1500}]],t:[30*MIN,2*H,6*H]},
 algodon:{n:'Algodón Pelusa',calle:2,recta:1,d:'Dulce, rosa y con algún bigote. No es de Pelusa. Es de pelusa.',da:'alg',cant:[3,7,16],pide:[['ovi',[1,2,5]]],cada:30,c:[[4e6,1500,300,{lec:1000}],[1.4e7,3000,700,{lec:4000}],[4.2e7,5000,1300,{lec:20000}]],t:[40*MIN,2.5*H,6*H]},
 caseta:{n:'Caseta de feria',calle:2,varias:1,d:'Siempre toca. Casi nunca lo que quieres.',da:'big',cant:[900,2300,6000],cada:60,c:[[1.5e6,600,100],[6e6,1200,300],[2e7,2500,700,{alg:600}]],t:[20*MIN,1.5*H,4*H]},
 choque:{n:'Cajas de Choque',calle:2,recta:1,w:3,d:'Coches de cartón. El seguro también es de cartón.',da:'big',cant:[4200,10500,27000],pide:[['ent',[3,7,15]],['caja',[1,3,7]]],cada:55,c:[[6e6,2000,500,{caja:1200}],[2e7,4000,1000,{caja:4000}],[5.5e7,6500,1700,{alg:3000}]],t:[H,3*H,7*H]},
 aspira:{n:'El Aspirador',calle:2,d:'El pasaje del terror. Dentro hay uno encendido.',da:'big',cant:[6000,15000,39000],pide:[['ent',[3,7,15]],['alg',[1,3,6]]],cada:60,c:[[1e7,2500,600,{caja:2000}],[3e7,4500,1100,{caja:6000}],[8e7,7000,1800,{alg:5000}]],t:[1.5*H,4*H,8*H]},
 chapuzon:{n:'El Chapuzón',calle:2,recta:1,w:3,d:'Nadie quiere subir. Todos pagan por mirar.',da:'big',cant:[7500,19000,48000],pide:[['ent',[4,9,20]],['pez',[30,70,150]]],cada:60,c:[[1.5e7,3000,700,{lec:3000}],[4.2e7,5500,1300,{lec:12000}],[1.1e8,8000,2100,{alg:7000}]],t:[2*H,5*H,8*H]},
 noria:{n:'La Noria Perezosa',calle:2,recta:1,d:'Se para arriba a echar la siesta. Con vaso de leche incluido.',da:'big',cant:[10000,25000,64000],pide:[['ent',[4,9,20]],['lec',[20,45,90]]],cada:65,c:[[2.4e7,3500,800,{ovi:6000}],[6.5e7,6000,1500,{ovi:20000}],[1.6e8,9000,2300,{alg:10000}]],t:[3*H,6*H,8*H]},
 rusa:{n:'El Bufido',calle:2,recta:1,w:4,d:'La montaña rusa. Se sube con las patas arriba y se baja con el pelo de punta.',da:'big',cant:[26000,66000,165000],pide:[['ent',[8,18,38]],['alg',[4,9,18]]],cada:75,c:[[6e7,5000,1300,{ovi:12000,alg:1500}],[1.5e8,8000,2000,{caja:20000,alg:6000}],[4e8,12000,3000,{ovi:60000,alg:20000}]],t:[5*H,8*H,8*H]}
});
Object.assign(C.VALE,{ent:420,alg:800});
Object.assign(D.ADORNO,{
 globos:{n:'Carrito de globos',c:4e5,e:16,d:'Se venden atados. Los que no, se despiden.'},
 espejo:{n:'Espejo que engorda',c:3e5,e:14,d:'Los demás dicen que es un espejo normal.'},
 canon:{n:'Cañón de confeti',c:6e5,e:18,d:'Cargado. No se sabe por quién.'},
 patos:{n:'Estanque de patos',c:2e6,e:45,g:1,d:'Son de goma. Nami no lo acepta.'}
});
Object.assign(D.COSA,{
 globos:['Uno se ha soltado. Le desean lo mejor.','Dentro llevan aire de otra ciudad.'],espejo:['Has salido guapo. El de detrás, no.','Refleja lo que has cenado.'],canon:['¡Pum! Era confeti. Esta vez.','Alguien ha dormido dentro. Lleva papelillos.'],patos:['Uno de los patos tiene orejas.','Flotan. Miran. Saben.']});

/* Dos vecinos nuevos y las manías de todos en el parque */
Object.assign(D.VEC,{
 tornillo:{n:'Tornillo',calle:2,g:{de:'mio',nombre:'Tornillo',pelo:'#c89868',marca:'manchas',ojos:'#4fb8f0',lleva:{cab:'gorra',cue:'panuelo'}},d:'Mecánico del parque. Lo monta todo y siempre le sobra uno.',m:{
  ayto:[1,'Ha arreglado el reloj. Ahora atrasa con más fuerza.'],muelle:[1.1,'Le ha puesto motor a la caña.'],rasca:[1.5,'Afila la sierra con otra sierra.'],atunes:[1.3,'Ha abierto una lata para ver cómo funciona.'],bar:[.9,'Desmonta el grifo a cada caña.'],casa:[1.2,'Arregla una gotera y aparecen dos.'],puente:[1.3,'Ha apretado el puente. Ahora es un poco más corto.'],
  leche:[1.2,'Le ha cambiado el aceite a la nata.'],hilos:[1.1,'Engrasa las agujas. Los jerséis resbalan.'],cajas:[1.1,'Ha puesto bisagras a una caja. Cartón no le habla.'],neon:[1.7,'Une dos cables y se peina solo.'],cine:[1.4,'El proyector va perfecto. La película, al revés.'],hotel:[1,'Ha arreglado el ascensor. No había ascensor.'],
  taquilla:[1.2,'Vende entradas y, de paso, aprieta la puerta.'],tiovivo:[2,'Le ha subido una marcha. Las sardinas van despeinadas.'],algodon:[1.1,'Usa la máquina de algodón para limpiar bujías.'],caseta:[1.2,'Ha enderezado las escopetas. Los feriantes, furiosos.'],choque:[1.6,'Arregla abolladuras con cinta de embalar.'],aspira:[1.8,'Es el único que sabe apagarlo. No quiere.'],chapuzon:[1.3,'Hay una fuga. Es la atracción.'],noria:[1.5,'Le da cuerda con una llave enorme.'],rusa:[2,'«Este tornillo sobra», dice. Y se lo guarda.'],
  obra:[1.8,'Termina antes que nadie. Con tres piezas en la mano.']},
  f:['Funciona. No pregunte por qué.','Me ha sobrado uno. Siempre sobra uno.','Si hace ruido, es que está vivo.','Eso lo arreglo yo con dos golpes y una siesta.','¿Ha visto mi llave inglesa? Contesta por Marisa.']},
 ayer:{n:'Madame Ayer',calle:2,g:{de:'mio',nombre:'Madame Ayer',pelo:'#5a3a8c',marca:'peluche',ojos:'#ffd23f',lleva:{cab:'flor',cue:'perlas'}},d:'Vidente. Adivina el pasado. Acierta casi siempre.',m:{
  ayto:[1.3,'Predice lo que se votó ayer. El pleno, impresionado.'],muelle:[1,'«Aquí hubo un pez», anuncia. Lo hubo.'],rasca:[.9,'Lee el futuro en los nudos. Pone «mesa».'],atunes:[1.1,'Adivina qué había en la lata. Cuando está vacía.'],bar:[1.4,'Lee los posos de la leche. Dicen «otra».'],casa:[1.2,'Sabe quién ha llamado. Porque ha visto quién se iba.'],puente:[1.1,'Avisa a los que ya se han caído.'],
  leche:[1.2,'Ve una vaca en su bola. Luego ve que no.'],hilos:[1.3,'Tira las cartas. Con hilo. Salen enredadas.'],cajas:[1.2,'Sabe lo que hay en cada caja. Lo mete ella.'],neon:[1.1,'Su cartel pone «Vidente». El neón ya lo sabía.'],cine:[1.5,'Cuenta el final. De la película de la semana pasada.'],hotel:[1.3,'Reserva habitaciones para ayer. Están todas libres.'],
  taquilla:[1.6,'«Usted ha venido al parque». Y pagan por oírlo.'],tiovivo:[1.2,'Asegura que esta vuelta ya la ha vivido.'],algodon:[1.3,'Ve formas en el algodón. Todas son algodón.'],caseta:[2.1,'Tiene cola. La vio venir. Después de que viniera.'],choque:[1,'Avisa del golpe justo después del golpe.'],aspira:[1.7,'Habla con los espíritus. Preguntan por el enchufe.'],chapuzon:[1.1,'«Se va a mojar usted», le dice a uno empapado.'],noria:[1.6,'Desde arriba ve el pasado. Queda detrás del hotel.'],rusa:[1.2,'Sabía que gritarían. Ya habían gritado.'],
  obra:[1,'Asegura que aquí antes había un solar.']},
  f:['Veo… veo que ha venido usted.','Ayer será un gran día.','Las cartas dicen que ya lo sabía.','Se va a llevar una sorpresa. ¿No? Entonces ya se la llevó.','Paco volverá. Lo que no sé es si fue antes o después.']}
});
const M_={
 levi:{taquilla:[1.7,'Vende dos entradas por el precio de tres.'],tiovivo:[1.1,'Apuesta por la sardina número cuatro. Va segunda desde siempre.'],algodon:[1.2,'Vende el palo aparte.'],caseta:[1.8,'Conoce todos los trucos. Los inventó su primo. Su primo es él.'],choque:[1.1,'Conduce sin manos y sin carné. Y sin mirar.'],aspira:[.8,'Entró sonriendo. Salió por otra ciudad.'],chapuzon:[1.3,'Alquila paraguas a los de la primera fila.'],noria:[1.4,'Cobra extra por las vistas. Y por bajar.'],rusa:[1.2,'La chistera ha hecho el viaje sola. Tres veces.']},
 nami:{taquilla:[1.1,'Pica las entradas. Y las persigue.'],tiovivo:[1.6,'Lleva dos horas detrás de la misma sardina.'],algodon:[1.2,'Caza el algodón al vuelo. Se queda pegada.'],caseta:[1.3,'Derriba las latas sin escopeta.'],choque:[2,'No frena. Tampoco sabía que se podía.'],aspira:[1.1,'Ha perseguido el cable hasta el enchufe. Fin del terror.'],chapuzon:[.8,'Solo mira el agua. Muy fijamente.'],noria:[.9,'Intenta cazar la cabina de delante.'],rusa:[1.8,'Ha repetido veinte veces. Baja mareada y vuelve a la cola.']},
 reme:{taquilla:[1.5,'Pide el carné a todos. Hasta a los conocidos.'],tiovivo:[1.1,'Dice que en sus tiempos giraba hacia el otro lado.'],algodon:[.9,'«Eso es azúcar con aire». Pide dos.'],caseta:[1.2,'Quiere el peluche grande. Lo va a conseguir hablando.'],choque:[1.3,'Conduce despacio. La esquivan todos.'],aspira:[2,'Pasó revista. Dice que por fin alguien limpia.'],chapuzon:[1.2,'Se ha traído la silla y la toalla. De casa.'],noria:[1.6,'Desde arriba ve todas las ventanas. No piensa bajar.'],rusa:[1,'Ha hecho el viaje entero sin cambiar de cara.']},
 carton:{taquilla:[1,'Propone una puerta cuadrada. Ya lo es. Llora.'],tiovivo:[.9,'Algo que gira no es arquitectura. Es un disgusto.'],algodon:[.8,'No tiene aristas. No sabe por dónde cogerlo.'],caseta:[1.4,'Una caja abierta por delante. Aprobada.'],choque:[2.2,'Cajas con ruedas. Ha llamado a su madre para contárselo.'],aspira:[1,'Se ha escondido en una caja. El aspirador también quería una.'],chapuzon:[.7,'El cartón y el agua no se hablan.'],noria:[1.3,'Ocho cajas dando vueltas. Lo ve y suspira.'],rusa:[1.2,'Pide que el looping sea cuadrado.']},
 fermin:{taquilla:[1.4,'Anuncia la hora de cierre. No cierra nunca.'],tiovivo:[1.2,'Se ha dormido encima. Ya va por mañana.'],algodon:[1,'Confunde el algodón con una almohada. Acierta.'],caseta:[1.1,'Alumbra las latas para que se vean mejor.'],choque:[.9,'Pone el intermitente. Nadie sabe qué es.'],aspira:[1.4,'Entra a dar las buenas noches. Le contestan.'],chapuzon:[1,'Se le ha apagado el farol dos veces.'],noria:[1.7,'Da la hora desde arriba. Se oye en las dos orillas.'],rusa:[.8,'¡Las tres y sereeeeeeno!']},
 nobara:{taquilla:[1.6,'Nadie se cuela. Uno lo pensó y pidió perdón.'],tiovivo:[1,'Se ha subido a la sardina. La sardina va más recta.'],algodon:[1.1,'Lo sirve en vaso. Con hielo.'],caseta:[1.6,'Un ojo le basta para apuntar. Le sobra.'],choque:[1.4,'Los demás coches se apartan solos.'],aspira:[1.9,'Miró al aspirador. El aspirador se apagó.'],chapuzon:[1.5,'Bajó sin parpadear y salió seca. No se explica.'],noria:[1.2,'Arriba no hace frío. Arriba hace silencio.'],rusa:[1.6,'Se ha tomado un vaso de leche en el looping. Entero.']},
 pelusa:{taquilla:[1,'Las entradas llevan bordado. Da pena romperlas.'],tiovivo:[1.4,'Le ha hecho una mantita a cada sardina.'],algodon:[2.2,'Por fin un hilo que se come. Trabaja con babero.'],caseta:[1.5,'Los peluches los cose ella. Todos la miran mal.'],choque:[1.2,'Ha acolchado los coches. Ahora rebotan más.'],aspira:[.6,'Un sitio que se traga la pelusa. Ha pedido abogado.'],chapuzon:[.9,'Ha encogido dos tallas.'],noria:[1.3,'Desde arriba se le ha caído el ovillo. Sigue cayendo.'],rusa:[1.1,'Ha dejado el recorrido marcado con hilo rosa.']},
 lumiere:{taquilla:[2,'«Bienvenido. La salida es por la tienda». No hay tienda. Todavía.'],tiovivo:[1.2,'Saluda en cada vuelta. A los mismos. Con la misma ilusión.'],algodon:[1,'Lo ofrece con cubiertos.'],caseta:[1.3,'«Ha perdido usted estupendamente».'],choque:[.8,'Cede el paso. Provoca un atasco histórico.'],aspira:[1.2,'Ha pedido que el susto sea más cortés.'],chapuzon:[1,'Reparte toallas calientes y una mirada fría.'],noria:[1.5,'Presenta cada cabina como si fuera una suite.'],rusa:[.9,'Grita bajito.']}};
for(const v in M_){const{obra,...m}=D.VEC[v].m;D.VEC[v].m={...m,...M_[v],obra}}
Object.assign(D.PAREJA,{
 'levi-tornillo':[-.15,'Uno vende el tornillo que le sobra al otro.'],'carton-tornillo':[.35,'Uno dibuja la caja y el otro le pone ruedas.'],'nami-tornillo':[.25,'Ella persigue los tornillos y él los recupera.'],'ayer-reme':[.3,'Una sabe lo que pasó. La otra, con quién.'],'ayer-fermin':[-.1,'Él da la hora y ella dice que esa ya fue.'],'ayer-levi':[.25,'Se han leído el futuro y se han cobrado el uno al otro.'],'ayer-pelusa':[.15,'Las cartas salen con fundas de ganchillo.'],'lumiere-tornillo':[-.2,'Él deja huellas de grasa. Ella las cuenta en voz alta.']});
D.CERCA.push(
 ['algodon','tiovivo',.2,.1,'Dan una vuelta, comen algodón y dan otra. Por orden.'],
 ['algodon','rusa',.15,-.1,'Algodón antes del looping. Mala idea. Buen negocio.'],
 ['caseta','caseta',.05,.05,'Las casetas se pican entre ellas. Bajan los premios y sube la cola.'],
 ['caseta','noria',.1,0,'Desde la noria se ve qué caseta hace trampa. Todas.'],
 ['aspira','tiovivo',.1,-.15,'Se oye el aspirador. Las sardinas giran con miedo.'],
 ['aspira','algodon',-.1,-.15,'El aspirador se come el algodón.'],
 ['chapuzon','choque',.1,-.2,'Salpica la pista. Los coches de cartón se deprimen.'],
 ['chapuzon','caseta',.15,.05,'Se venden toallas como premio. Mojadas.'],
 ['noria','rusa',.15,.15,'Los de la noria oyen gritar a los otros. Relaja muchísimo.'],
 ['choque','aspira',.15,.1,'Quien sobrevive a uno se atreve con el otro.']);
D.PISTA.push(
 {n:'La entrada del parque',i:'ent',t:'Entrada número uno. Se vendió la noche de la inauguración, hace once años. Está sin picar.'},
 {n:'La foto de El Bufido',i:'foto',t:'Todos gritan menos el de la última fila. Ha salido movido. Va mirando el cambio.'},
 {n:'El palo de algodón',i:'alg',t:'Recién acabado. Rosa. Hay huellas que van hacia la barca y otras que vuelven. Todas son suyas.'},
 {n:'El zapato izquierdo',i:'bota',t:'Los gatos no llevan zapatos. Paco, por lo visto, uno.'},
 {n:'El recado',i:'nota',t:'«He estado en todas partes. No hay cambio en ninguna. Lo intento en la primera calle». La tinta está fresca.'});
D.FERIA=['Otra vez. Otra vez. Otra vez.','Me he mareado de pie.','Aquí la cola es lo mejor. Hay sombra.','He ganado un peluche. Era un señor.','¿Dónde está la salida? Es por si acaso.','Yo solo venía a oler el algodón.','Mido lo justo. Estirado.','El aspirador me ha mirado.','He gritado antes de subir, por adelantar.','Vine de niño. Bueno, ayer.','Pago por no subir al Chapuzón.','¿Esto se puede morder?'];

Object.assign(D.SUELTO,{ent:['Somos siete y un primo. El primo paga.','Para la noria. Para una cabina. Para dormir.','Es un regalo. A mí me da miedo.'],alg:['Del rosa. Si no hay rosa, del rosa.','Es para rellenar un cojín. Y a mí.','Lo quiero grande. Que no se me vea detrás.']});

D.ENC.push(
 {q:'levi',t:['¿Ves aquella lucecita, al final del canal? Ahí hay una isla. Y en la isla, un parque de atracciones. También es tuyo.','Se cerró hace once años, la misma noche que lo demás. Paco tenía la entrada número uno.','Hay una barca. No lleva barquero: ha ido a por cambio. Pero se sabe el camino.'],l:'Arregla la puerta de La Voltereta',g:{k:'con',t:'taquilla'},p:{big:1500000},entra:'tornillo'},
 {q:'tornillo',t:['¡Por fin alguien! Soy Tornillo. Cerraron el parque conmigo dentro, apretando una cosa.','Empecemos por algo tranquilo. Un tiovivo. De sardinas, que es lo que piden.'],l:'Construye el Tiovivo Sardina',g:{k:'con',t:'tiovivo'},p:{big:1200000,ent:40}},
 {q:'tornillo',t:['Le falta alma. Y aceite. Déjeme a mí.'],l:'Pon a Tornillo en el tiovivo',g:{k:'pon',v:'tornillo',t:'tiovivo'},p:{big:1000000,ent:60}},
 {q:'nami',t:['He visto algo rosa. Era grande y se movía. No sé si se comía o me comía él.','Tornillo dice que es un puesto de algodón. Hay que abrirlo. Es urgentísimo.'],l:'Construye Algodón Pelusa',g:{k:'con',t:'algodon'},p:{big:2000000,ovi:800}},
 {q:'levi',t:['Un parque no se levanta con atracciones. Se levanta con casetas.','Tiros torcidos, premios enormes que no tocan nunca… Se me saltan las lágrimas.'],l:'Construye una caseta de feria',g:{k:'con',t:'caseta'},p:{big:1500000,ent:80},entra:'ayer'},
 {q:'ayer',t:['No diga nada. Usted… es el alcalde. Lo he visto en la bola. Y en la banda que lleva.','Adivino el pasado. El futuro lo dejé, que se equivoca mucho. Déme una caseta y una silla.'],l:'Pon a Madame Ayer en una caseta',g:{k:'pon',v:'ayer',t:'caseta'},p:{big:2000000,alg:40}},
 {q:'carton',t:['He tenido un sueño. Cajas. Con ruedas. Chocando.','Me he despertado llorando. Por favor.'],l:'Construye las Cajas de Choque',g:{k:'con',t:'choque'},p:{big:3000000,caja:800}},
 {q:'tornillo',t:['Alcalde, usted firma mucho, pero ¿se ha subido a algo?','No se puede dirigir un parque sin marearse. Toque una atracción y súbase.'],l:'Súbete 3 veces a las atracciones',g:{k:'monta',n:3},p:{big:3000000,ent:150}},
 {q:'reme',t:['Me han contado que había un pasaje del terror. Con un aspirador de verdad.','Ábralo. Alguien tiene que comprobar si limpia.'],l:'Construye El Aspirador',g:{k:'con',t:'aspira'},p:{big:4000000,alg:100}},
 {q:'fermin',t:['Señor alcalde, la cola llega hasta el agua. Y sigue.','Haga más grande la puerta. O a los gatos, más pequeños.'],l:'Sube la puerta del parque a nivel 2',g:{k:'niv',t:'taquilla',n:2},p:{big:5000000,neon:300}},
 {q:'nobara',t:['Hay una atracción de agua. Nadie ha subido jamás.','Constrúyela. No la van a usar. Pero van a pagar por mirar quién se atreve.'],l:'Construye El Chapuzón',g:{k:'con',t:'chapuzon'},p:{big:6000000,pez:20000}},
 {q:'ayer',t:['He visto a Paco. En la bola. Estaba aquí.','No sé cuándo. Puede que hace once años. Puede que hace un rato. Busque.'],l:'Encuentra 12 pistas de Paco',g:{k:'pista',n:12},p:{big:8000000,alg:200}},
 {q:'lumiere',t:['Los clientes del hotel preguntan por las vistas. Les enseño el pasillo.','Una noria sería muy de agradecer. Se lo ruego. Una vez. No me gusta repetirme.'],l:'Construye La Noria Perezosa',g:{k:'con',t:'noria'},p:{big:12000000,neon:300}},
 {q:'tornillo',t:['Queda una cosa. La grande. El Bufido.','La desmontaron pieza a pieza y me dejaron las piezas. Todas. Y una de más, que no sé de dónde es.','Hace falta mucho sitio: un cuadrado de cuatro por cuatro.'],l:'Construye El Bufido',g:{k:'con',t:'rusa'},p:{big:30000000,alg:500}},
 {q:'tornillo',t:['Escuche. ¿Lo oye? Gritan. Hacía once años que aquí no gritaba nadie.','Si el parque llega a treinta luces, enciendo lo que tengo guardado. No le digo qué es. Pero hace pum.'],l:'Llega a 30 luces en el parque',g:{k:'luz3',n:30},p:{big:60000000,ent:2000},alba:3});
Object.assign(D.SECRETO,{barca:{n:'La barca sin barquero',t:'La saludaste cuatro veces. A la quinta contestó.'},globo:{n:'Un globo se va de viaje',t:'Insististe con el carrito. Uno se soltó. Manda postales.'}});
/* Subirse cuenta para el encargo */
const jug=C.juguete;C.juguete=(e,n,t)=>{if(C.E(e).calle===2)C.S.est.monta=(C.S.est.monta||0)+1;const r=jug(e,n,t);C.encargo();return r};
})();
