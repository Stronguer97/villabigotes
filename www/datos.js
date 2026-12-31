/* Todo lo que se puede escribir sin programar: edificios, precios, vecinos, manías, encargos y frases. */
window.Datos=(()=>{
const MIN=60,H=3600;
// c: coste por nivel [bigotes, madera, latas] · t: segundos de obra · cada: segundos por tanda · da y pide: cantidad por nivel
const EDIF={
 muelle:{n:'Muelle',fijo:1,d:'De aquí sale el pescado. El pescado no opina.',da:'pez',cant:[2,4,9],cada:12,c:[[0,0,0],[350,25,0],[7500,400,80]],t:[0,8*MIN,2*H]},
 ayto:{n:'Ayuntamiento',d:'Pone multas pequeñas. Marca hasta qué nivel llegan los demás y cuántas obras caben a la vez.',da:'big',cant:[6,12,24],cada:30,c:[[40,0,0],[700,40,0],[16000,700,150]],t:[10,15*MIN,5*H]},
 rasca:{n:'Maderas Rasca',d:'Madera de primera. Arañada, de segunda.',da:'mad',cant:[1,2,9],cada:20,c:[[50,0,0],[400,30,0],[9000,400,80]],t:[30,10*MIN,3*H]},
 atunes:{n:'Atunes Paco',d:'Aquí nadie ha visto a Paco. Las latas salen igual.',da:'lata',cant:[1,2,10],pide:[['pez',[2,4,9]]],cada:40,c:[[120,12,0],[1200,70,0],[20000,800,200]],t:[2*MIN,40*MIN,8*H]},
 bar:{n:'Bar Paco',d:'Paco ha ido a por cambio. Se sirve igual.',da:'big',cant:[24,52,140],pide:[['lata',[1,2,5]]],cada:45,c:[[200,20,0],[900,60,0],[14000,600,150]],t:[3*MIN,20*MIN,4*H]},
 casa:{n:'Casa de vecinos',varias:1,d:'Pagan el alquiler cada minuto. Se quejan cada medio.',da:'big',cant:[8,15,28],cada:60,c:[[150,12,0],[900,60,0],[6000,350,50]],t:[MIN,30*MIN,3*H]}
};
const RES={big:'bigotes',pez:'pescado',mad:'madera',lata:'latas',lec:'leche',ovi:'ovillos',caja:'cajas',neon:'neones'};
/* Las calles. z0 es dónde empieza cada una; res, lo que se hace en ella */
const CALLES=[{n:'Primera calle',z0:0,res:['pez','mad','lata'],mz:[0,1,2,3],luz:28,cam:[60,190]},{n:'La Otra Orilla',z0:16,res:['lec','ovi','caja','neon'],mz:[4,5,6,7],luz:34,cam:[-690,500]}];
Object.assign(EDIF,{
 puente:{n:'Puente',calle:1,fijo:1,suelta:1,d:'Une las dos orillas. Cobra peaje a quien va y también a quien duda.',da:'big',cant:[90,220,600],cada:60,c:[[30000,600,200],[160000,2500,0,{caja:120,ovi:150}],[700000,8000,0,{caja:600,neon:250}]],t:[H,3*H,7*H]},
 leche:{n:'Lechería La Nata',calle:1,d:'Llega en barco de madrugada. Nadie pregunta de qué animal.',da:'lec',cant:[2,4,8],cada:24,c:[[25000,300,100],[90000,900,300],[420000,3500,900,{ovi:300}]],t:[10*MIN,H,4*H]},
 hilos:{n:'Hilaturas Enredo',calle:1,d:'Entra lana. Lo que sale no tiene principio.',da:'ovi',cant:[1,3,7],cada:26,c:[[35000,500,120],[110000,1200,300],[480000,4000,900,{caja:200}]],t:[15*MIN,80*MIN,5*H]},
 cajas:{n:'Cajas Cartón',calle:1,d:'Fabrica cajas. La mitad sale con gato dentro.',da:'caja',cant:[1,3,7],pide:[['mad',[3,7,12]]],cada:32,c:[[50000,800,150],[140000,1800,400],[560000,6000,1000,{neon:120}]],t:[20*MIN,90*MIN,5*H]},
 neon:{n:'Neón S. A.',calle:1,d:'Luz de colores. Los de dentro llevan gafas de sol a medianoche.',da:'neon',cant:[1,2,5],pide:[['lata',[2,3,5]]],cada:38,c:[[90000,1000,300,{caja:40}],[240000,2200,600,{caja:150}],[900000,7000,1500,{caja:500,lec:500}]],t:[30*MIN,2*H,6*H]},
 cine:{n:'Cine Morro',calle:1,d:'Se estrenan siestas. Algunas, en versión original.',da:'big',cant:[520,1250,3400],pide:[['neon',[1,2,4]]],cada:48,c:[[120000,1200,0,{caja:60,neon:30}],[320000,2600,0,{caja:220,neon:120}],[1200000,8000,0,{caja:700,neon:400}]],t:[40*MIN,2.5*H,7*H]},
 hotel:{n:'Hotel Siesta',calle:1,d:'Estancias de catorce horas. Desayuno incluido, si alguien se levanta.',da:'big',cant:[900,2300,6400],pide:[['lec',[3,7,15]],['ovi',[1,3,6]]],cada:55,c:[[200000,2000,0,{caja:100,ovi:100}],[480000,3500,0,{caja:300,ovi:300}],[1800000,10000,0,{neon:500,ovi:900}]],t:[H,3*H,8*H]}
});
const ADORNO={
 maceta:{n:'Maceta',c:25,e:1,d:'Nadie admite mearse en ella.'},
 cubo:{n:'Contenedor',c:35,e:1,d:'A veces parpadea.'},
 banco:{n:'Banco',c:45,e:2,gira:1,d:'Para mirar obras sentado.'},
 farola:{n:'Farola',c:60,e:2,d:'Luz para los que ya ven a oscuras.'},
 buzon:{n:'Buzón',c:70,e:2,d:'Solo llegan facturas.'},
 arbol:{n:'Árbol',c:120,e:4,d:'Subir es fácil. Lo otro, no.'},
 puesto:{n:'Puesto de ovillos',c:900,e:10,d:'Se venden. Pero primero se prueban.'},
 tendal:{n:'Tendedero',c:300,e:5,d:'Los calcetines van de cuatro en cuatro.'},
 farolillo:{n:'Farolillos',c:2500,e:14,d:'De la verbena del año pasado. O del que viene.'},
 fuente:{n:'Fuente de leche',c:12000,e:30,g:1,d:'Semidesnatada. Hubo debate.'},
 siesta:{n:'Monumento a la Siesta',c:60000,e:80,g:1,d:'Se inauguró tarde.'},
 paco:{n:'Estatua de Paco',c:150000,e:120,d:'Es el pedestal. La estatua ha ido a por cambio.'}
};
const MANZANA=[{x:0,z:0,w:6,h:4,c:0},{x:0,z:6,w:6,h:4,c:0},{x:8,z:0,w:6,h:4,c:1500},{x:8,z:6,w:6,h:4,c:15000},{x:0,z:18,w:6,h:4,c:0},{x:0,z:24,w:6,h:4,c:0},{x:8,z:18,w:6,h:4,c:180000},{x:8,z:24,w:6,h:4,c:900000}];

/* Vecinos: gato en el formato del universo. Las manías dicen a qué ritmo trabajan en cada sitio */
const VEC={
 levi:{n:'Levi',g:{de:'levi',lleva:{cab:'chistera',cue:'pajarita',cue2:'chaleco'}},d:'Crupier en el casino. Aquí, asesor. Él sabrá.',m:{
  ayto:[1.25,'Firma lo que le pongan delante. Sin leerlo. Como tú.'],muelle:[.9,'No se moja. Los peces lo agradecen.'],rasca:[1,'Barniza la chistera. Las tablas, luego.'],atunes:[1.1,'Vende las latas antes de que existan.'],bar:[2,'Da conversación y cobra la ronda dos veces.'],casa:[1.3,'Cobra el alquiler y encima le dan las gracias.'],puente:[1.4,'Cobra el peaje y vende el puente. Las dos cosas a la vez.'],
  leche:[.9,'La bautiza. Dice que así cunde.'],
  hilos:[1.1,'Se ha hecho una pajarita de doce metros.'],
  cajas:[1.2,'Vende cajas cerradas. Lo de dentro es un misterio. No hay nada.'],
  neon:[1.3,'Ha encargado su nombre en letras grandes.'],
  cine:[1.6,'Cuenta el final en la cola. Entran a comprobarlo.'],
  hotel:[1.8,'Alquila la misma habitación tres veces. Con vistas a otra.'],
  obra:[1.2,'Dirige. Con el dedo.']},
  f:['Yo no pierdo nunca. A veces espero a ganar.','Esta calle va a ser grande. Lo pone en un papel que he escrito yo.','No te fíes de nadie. Bueno, de mí un rato.','¿Factura? No, eso es de otro Levi.','Hoy invito yo. Tú pagas.']},
 nami:{n:'Nami',g:{de:'nami',lleva:{cue:'pajarita'}},d:'Lleva la ruleta del casino. Si algo se mueve, lo persigue.',m:{
  ayto:[1.1,'Persigue los sellos. Los acaba poniendo todos.'],muelle:[2,'Va el doble de rápido. Si el pez se mueve, el triple.'],rasca:[1.2,'El serrín se mueve. Ella también.'],atunes:[1.5,'Envasa a toda velocidad. Persigue tres latas al día.'],bar:[1.2,'Sirve corriendo. Llega la mitad, pero llega pronto.'],casa:[1,'Llama a todos los timbres. No se acuerda de para qué.'],puente:[1.3,'Mira pasar los peces desde arriba. Alguno no pasa.'],
  leche:[1.2,'La nata se mueve. Ella la vigila de cerca.'],
  hilos:[.7,'Es el mejor día de su vida. El de la fábrica, no.'],
  cajas:[1.4,'Salta dentro y la cierra desde dentro. Cuenta como caja.'],
  neon:[1.7,'Los tubos parpadean. Va de uno a otro sin parar.'],
  cine:[.8,'Ataca la pantalla en las persecuciones.'],
  hotel:[1.1,'Sube las maletas corriendo. A cualquier piso.'],
  obra:[1.4,'Trae los ladrillos rodando. Mal, pero rápido.']},
  f:['¿Has visto eso? Se ha movido.','Voy. Ya he ido. ¿A qué iba?','La sardina me ha mirado primero.','No estoy distraída, estoy atenta a otra cosa.','Rojo. Digo, buenas noches.']},
 reme:{n:'Remedios',g:{de:'mio',nombre:'Remedios',pelo:'#8a8fb0',marca:'rayas',ojos:'#6fcf57',lleva:{cue:'perlas',cara:'redondas'}},d:'Jubilada. No trabaja, supervisa.',m:{
  ayto:[2,'Pone multas por mirar. Y por no mirar.'],muelle:[1.1,'Regaña al pescado. Sale solo.'],rasca:[1.2,'Dice que eso no es madera ni es nada. Va más deprisa.'],atunes:[1.3,'Mira cada lata a contraluz. No es transparente.'],bar:[1.1,'Pide un vaso de leche y se queda seis horas.'],casa:[1.6,'Conoce a todos los vecinos y todo lo que deben.'],puente:[1.6,'Sabe quién cruza, con quién y a qué hora ha vuelto.'],
  leche:[1.3,'Dice que esta leche no sabe a leche. Pide otra.'],
  hilos:[1.5,'Teje mirando por la ventana. No se le escapa un punto.'],
  cajas:[1,'Pide que le envuelvan la caja en otra caja.'],
  neon:[.8,'Va apagando las luces según pasa. Que no somos ricos.'],
  cine:[1.2,'Comenta la película. Las sillas de alrededor, libres.'],
  hotel:[1.4,'Pasa el dedo por los muebles y las camas se hacen solas.'],
  obra:[1.5,'Vigila. Nadie se atreve a parar.']},
  f:['En mis tiempos las grúas eran más altas.','Eso está torcido. O lo está la calle.','Yo no digo nada. Pero lo digo.','A mí esto me lo hacían en dos tardes.','He visto tres alcaldes. Tú eres el cuarto peor.']},
 carton:{n:'Cartón',g:{de:'mio',nombre:'Cartón',pelo:'#e8c090',marca:'manchas',ojos:'#4fb8f0',lleva:{cue:'corbata',cara:'redondas'}},d:'Arquitecto. Todos sus proyectos son una caja.',m:{
  ayto:[1.2,'Archiva en cajas. Se archiva dentro.'],muelle:[1,'Diseña un barco cuadrado. Flota poco.'],rasca:[2,'Convierte cualquier tronco en una caja. Pagan igual.'],atunes:[.9,'Las latas redondas le ponen nervioso.'],bar:[1.1,'Se mete en la caja registradora.'],casa:[1.2,'Ofrece reformas. Son cajas.'],puente:[1.2,'Dice que un puente es una caja sin tapa ni fondo.'],
  leche:[1,'Propone el envase cuadrado. Lo toman por loco.'],
  hilos:[1.1,'Guarda los ovillos por aristas. No tienen.'],
  cajas:[2.2,'Llora de emoción. El cartón se moja, pero sigue.'],
  neon:[1.1,'Ha diseñado una bombilla cúbica. Rueda menos.'],
  cine:[1.3,'Aplaude los decorados. Reconoce varias cajas.'],
  hotel:[1.2,'Todas las habitaciones son iguales. Lo considera su obra maestra.'],
  obra:[2,'Por fin lo suyo. Trabaja desde dentro de una caja.']},
  f:['Es un volumen puro. Una caja, vaya.','La forma sigue a la función. La función es entrar.','Si cabe, se sienta. Eso es arquitectura.','Tengo otro proyecto. También es una caja.','Le falta algo. ¿Cuatro paredes?']}
,
 fermin:{n:'Fermín',calle:1,g:{de:'mio',nombre:'Fermín',pelo:'#6a8ad8',marca:'calcetines',ojos:'#ffd23f',lleva:{cab:'ciudad_farol',cue:'bufanda'}},d:'Sereno. Da la hora toda la noche. La buena, a veces.',m:{
  ayto:[1.1,'Anuncia los plenos a gritos por el pasillo.'],muelle:[1.2,'Avisa a los barcos de que hay barcos.'],rasca:[.9,'Pide silencio a la sierra. La sierra no atiende.'],atunes:[1,'Cuenta latas para no dormirse. Se duerme en la nueve.'],bar:[1.3,'Avisa de que van a cerrar. Todos piden otra.'],casa:[1.5,'Abre a quien ha perdido las llaves. Y a quien no vive ahí.'],
  puente:[2,'Farol en alto y nadie cae al agua. Casi nadie.'],leche:[1.2,'Recibe el barco. Es el único despierto.'],hilos:[1,'Ha tejido una bufanda para la farola.'],cajas:[.9,'Entra a mirar una y sale por la mañana.'],neon:[.7,'Con tanta luz no sabe qué hacer con el farol.'],cine:[1.4,'De acomodador es único. Deslumbra a toda la fila.'],hotel:[1.5,'Despierta a los clientes para decirles que pueden dormir.'],obra:[1.3,'Alumbra el agujero. Luego alumbra al que se ha caído.']},
  f:['Las tres y sereno. O las cinco. Sereno, seguro.','Yo no tengo miedo a la oscuridad. La vigilo por si acaso.','He oído un ruido. Era yo.','Esta orilla se apagó la noche en que Paco salió a por cambio.','Buenas noches. Es lo único que sé decir.']},
 nobara:{n:'Nobara',calle:1,g:{de:'nobara',lleva:{cab:'flor',cue:'panuelo'}},d:'Sirve leche en la barra del casino. Lo ha visto todo con un ojo.',m:{
  ayto:[1.1,'Mira a los concejales. Votan enseguida.'],muelle:[1.2,'El pez la mira. El pez se entrega.'],rasca:[1.3,'Corta los tablones con la mirada. Casi.'],atunes:[1.2,'Abre las latas sin abrelatas. Nadie pregunta.'],bar:[1.9,'Sirve sin preguntar y siempre acierta.'],casa:[1.1,'Cobra el alquiler con un solo golpe de nudillos.'],
  puente:[1.3,'Nadie se cuela. Nadie lo intenta dos veces.'],leche:[2,'La sirve, la prueba y prefiere no preguntar.'],hilos:[1,'Ha hecho un nudo. Nadie ha podido deshacerlo.'],cajas:[1.1,'Las cierra de una patada. Quedan perfectas.'],neon:[1.4,'La luz le da en el ojo malo. Ni parpadea.'],cine:[.9,'Ya sabía quién era el asesino. Desde el cartel.'],hotel:[1.3,'Los clientes hacen la cama antes de irse.'],obra:[1.4,'Aguanta la viga con una pata y el café con la otra.']},
  f:['Lo he visto todo. Y no era para tanto.','En esta orilla la leche se toma sola. Como yo.','No busco problemas. Me conocen de vista.','¿Miedo? Eso es para quien tiene dos ojos.','Invita la casa. ¿Qué casa? La suya.']},
 pelusa:{n:'Pelusa',calle:1,g:{de:'mio',nombre:'Pelusa',pelo:'#e87ab0',marca:'peluche',ojos:'#4fb8f0',lleva:{cab:'lazo',cara:'redondas'}},d:'Modista. Todo lo que cose acaba siendo un ovillo.',m:{
  ayto:[1,'Le ha puesto volantes a la bandera.'],muelle:[.9,'Ha tejido una red preciosa. Da pena mojarla.'],rasca:[1.1,'Forra los tablones para que no pasen frío.'],atunes:[1.2,'Cada lata sale con su jersey.'],bar:[1.2,'Los posavasos son de ganchillo. Se los llevan.'],casa:[1.4,'Cortinas para todos. Remedios está furiosa.'],
  puente:[1,'Ha puesto fundas en la barandilla. Resbalan.'],leche:[1.1,'Le teje un abrigo a cada botella.'],hilos:[2.2,'Trabaja enredada hasta las orejas. Es feliz.'],cajas:[1.2,'Las forra de fieltro. Nadie quiere salir.'],neon:[1,'Intenta enhebrar un tubo de luz.'],cine:[1.5,'Cose las butacas. Con el público puesto.'],hotel:[1.7,'Mantas para todos. Ya no hay quien los eche.'],obra:[.9,'Le ha hecho una bufanda a la grúa.']},
  f:['Perdone, ¿ese hilo es suyo o mío?','No me tire del cabo, que me deshago.','Estoy con un vestido. De momento es una bola.','Le tomo medidas. Quieto. Quieto. Se ha movido.','He perdido la aguja. Siéntese con cuidado.']},
 lumiere:{n:'Lumiere',calle:1,g:{de:'lumiere',lleva:{cue:'perlas'}},d:'Recepcionista del casino. Aquí también le da la bienvenida. Con retranca.',m:{
  ayto:[1.6,'Atiende en la ventanilla. La cola sale dando las gracias.'],muelle:[.8,'No piensa tocar eso. Lo dice con mucha educación.'],rasca:[1,'Pide que barran el serrín antes, durante y después.'],atunes:[1.1,'Presenta cada lata por su nombre.'],bar:[1.3,'Aquí se pide por favor. Se cobra igual.'],casa:[1.3,'Ha puesto un libro de visitas en el portal.'],
  puente:[1.4,'Da la bienvenida a la orilla. A las dos.'],leche:[1.3,'La sirve en copa. Cuesta el doble y sabe igual.'],hilos:[1.1,'Ordena los ovillos por blancos. Hay catorce.'],cajas:[1,'Las entrega con lazo y tarjeta.'],neon:[1.2,'Ha pedido que el rosa sea menos rosa.'],cine:[1.4,'«La película ha empezado. Usted, no».'],hotel:[2.2,'Nació detrás de un mostrador. La llave ya está planchada.'],obra:[.8,'Ofrece folletos de la obra terminada.']},
  f:['Bienvenido. Límpiese las patas, si es tan amable.','Aceptamos todas las reservas que no existen.','Su habitación está lista. Usted, todavía no.','Encantada. Es una forma de hablar.','El desayuno es a las cinco. De la tarde, naturalmente.']}};
const MIRON=[{de:'mio',pelo:'#7a4a30',marca:'lisa',ojos:'#ffd23f',lleva:{cab:'cordobes'}},{de:'mio',pelo:'#6a8ad8',marca:'rayas',ojos:'#ffd23f',lleva:{cab:'gorra'}},{de:'mio',pelo:'#eef0ff',marca:'manchas',ojos:'#6fcf57',lleva:{cue:'bufanda'}}];
const PASEA=[{de:'mio',pelo:'#8a8fb0',marca:'lisa',ojos:'#4fb8f0',lleva:{cara:'redondas'}},{de:'mio',pelo:'#e87ab0',marca:'calcetines',ojos:'#6fcf57',lleva:{cab:'lazo'}},{de:'mio',pelo:'#8a54d8',marca:'rayas',ojos:'#ffd23f',lleva:{cab:'cascos'}},{de:'mio',pelo:'#eef0ff',marca:'peluche',ojos:'#4fb8f0',lleva:{cue:'cascabel'}},{de:'mio',pelo:'#7a4a30',marca:'manchas',ojos:'#c89aff',lleva:{cue:'corbata'}},{de:'mio',pelo:'#58b888',marca:'peluche',ojos:'#ff7ab0',lleva:{cab:'flor'}}];

/* Encargos. g: k es el tipo; n, cuánto. entra: vecino que llega al cumplirlo */
const ENC=[
 {q:'levi',t:['Hombre, ya era hora. Firma aquí, que es la cuenta del bar.','Perfecto. No era la cuenta del bar. Acabas de aceptar la alcaldía de Villabigotes.','La buena noticia: hay un muelle. La mala: es lo único que hay. Recoge el pescado, anda.'],l:'Recoge el pescado del muelle',g:{k:'rec',r:'pez',n:4},p:{big:30}},
 {q:'levi',t:['Un alcalde sin ayuntamiento es solo un gato con opiniones.','Colócalo donde quieras. Empezará siendo un quiosco. Todos hemos empezado siendo un quiosco.'],l:'Construye el Ayuntamiento',g:{k:'con',t:'ayto'},p:{big:50},entra:'reme'},
 {q:'reme',t:['Buenas noches. He oído martillazos y he venido a decir que están mal dados.','Yo ya no trabajo. Yo superviso. Pon una carpintería y te digo lo que falla.'],l:'Construye Maderas Rasca',g:{k:'con',t:'rasca'},p:{big:60,mad:6},entra:'carton'},
 {q:'carton',t:['Soy Cartón, arquitecto. He visto tu carpintería. Le sobra todo menos la caja.','Dame trabajo ahí dentro. Verás qué ritmo.'],l:'Pon a Cartón en Maderas Rasca',g:{k:'pon',v:'carton',t:'rasca'},p:{big:60,mad:8}},
 {q:'carton',t:['He proyectado una fábrica de latas. Es una caja que hace cajas redondas. No estoy orgulloso.'],l:'Construye Atunes Paco',g:{k:'con',t:'atunes'},p:{big:80,mad:6},entra:'nami'},
 {q:'nami',t:['Vengo por el olor. ¿Eso que se mueve en el agua es para mí?','Ponme en el muelle. Por favor. Ya.'],l:'Pon a Nami en el Muelle',g:{k:'pon',v:'nami',t:'muelle'},p:{big:80,mad:6}},
 {q:'levi',t:['Falta lo importante. Un sitio donde no pagar.','El Bar Paco. Convierte latas en bigotes, que es más de lo que hago yo.'],l:'Construye el Bar Paco',g:{k:'con',t:'bar'},p:{big:100}},
 {q:'reme',t:['Mucho bar y poca caña de leche. Que sirvan algo, que para mirar ya estoy yo.','El bar gasta latas. Recógelas en la fábrica y luego cobra en la barra.'],l:'Cobra la primera ronda del bar',g:{k:'ronda',n:1},p:{big:80}},
 {q:'nami',t:['He ido a saludar a Paco y no estaba. Pero el café quemaba.','Tiene que andar cerca. Mira por la calle, a ver si brilla algo.'],l:'Encuentra una pista de Paco',g:{k:'pista',n:1},p:{big:120}},
 {q:'reme',t:['Llevo toda la noche de pie mirando obras. Un sitio donde quitarse las zapatillas no vendría mal.'],l:'Construye una casa de vecinos',g:{k:'casa',n:1},p:{big:150,mad:15}},
 {q:'levi',t:['Ya tienes vecinos. Ahora hay que cobrarles.','Toca su casa y llama al telefonillo. Si dicen que no están, es que están.'],l:'Llama a 3 telefonillos',g:{k:'timbre',n:3},p:{big:120}},
 {q:'carton',t:['La calle está muy bien, pero parece un plano. Ponle algo que no sirva para nada.','Eso es lo que distingue una ciudad de un almacén.'],l:'Pon 3 adornos en la calle',g:{k:'adorno',n:3},p:{big:180}},
 {q:'levi',t:['Alcalde, el quiosco se nos queda pequeño. La cola llega hasta la multa.','Con un ayuntamiento de verdad podrás mejorar lo demás y llevar dos obras a la vez.'],l:'Sube el Ayuntamiento a nivel 2',g:{k:'niv',t:'ayto',n:2},p:{big:500,mad:40}},
 {q:'reme',t:['He apuntado las manías de todos. Es por seguridad. La mía de cotillear.','Cámbialos de sitio y mira qué hacen. Alguno te va a sorprender. Otro, no.'],l:'Descubre 8 manías',g:{k:'mania',n:8},p:{big:700,mad:50}},
 {q:'levi',t:['Mira cuántas luces. Hacía años que no me veía los bigotes de noche.','Dicen que cuando una calle se enciende entera, amanece antes. Es mentira. Pero ¿y si no?','Sube edificios de nivel y levanta casas. Si no te cabe nada, compra el solar de al lado.'],l:'Llega a 28 luces',g:{k:'luz',n:28},p:{big:3000,mad:150},alba:1},
 /* La Otra Orilla */
 {q:'levi',t:['¿Ves eso de ahí, al otro lado del agua? Es la Otra Orilla. También es tuya. Lo ponía en la cuenta del bar.','Hay un puente. Bueno, hay dos medios puentes que no se hablan.','Arréglalo. Si te faltan materiales, mejora lo que ya tienes. Yo te espero sentado.'],l:'Arregla el puente',g:{k:'con',t:'puente'},p:{big:20000},entra:'fermin'},
 {q:'fermin',t:['¡Alto! Ah, es usted. Soy Fermín, el sereno. Llevo once años dando la hora aquí solo.','Esto se apagó la noche en que Paco salió a por cambio. Las farolas dijeron que ya le esperaban ellas.','Se empieza por la leche. Con leche, la gente vuelve.'],l:'Construye la lechería',g:{k:'con',t:'leche'},p:{big:15000,mad:200},entra:'nobara'},
 {q:'nobara',t:['He olido la nata desde el casino. Desde allí, y contra el viento.','Déjame la barra. No hace falta que me expliques nada.'],l:'Pon a Nobara en la lechería',g:{k:'pon',v:'nobara',t:'leche'},p:{big:15000,lec:40}},
 {q:'nobara',t:['Aquí al lado vivía una modista. Se quedó enredada en el escaparate y nadie tuvo tijeras.','Abre la fábrica de hilos y tira del cabo. Con cuidado.'],l:'Construye Hilaturas Enredo',g:{k:'con',t:'hilos'},p:{big:20000,mad:300},entra:'pelusa'},
 {q:'pelusa',t:['¡Ay, gracias! ¿Qué año es? No, no me lo diga, que se me escapa el punto.','Póngame a trabajar, que tengo un pedido urgente de hace once años.'],l:'Pon a Pelusa en Hilaturas Enredo',g:{k:'pon',v:'pelusa',t:'hilos'},p:{big:20000,ovi:30}},
 {q:'carton',t:['Alcalde. He venido corriendo. Me han dicho que aquí hay sitio para una fábrica de cajas.','No es por mí. Es por las cajas. Bueno, y por mí.'],l:'Construye Cajas Cartón',g:{k:'con',t:'cajas'},p:{big:30000,mad:400}},
 {q:'reme',t:['He cruzado. Alguien tenía que mirar esto con ojos.','Está todo mal, pero tiene posibilidades de estar peor. Traiga vecinos, que no tengo a quién vigilar.'],l:'Construye 2 casas en esta orilla',g:{k:'casa2',n:2},p:{big:40000,mad:500}},
 {q:'fermin',t:['He encontrado algo haciendo la ronda. Brilla y huele a café.','Yo no lo toco. Será de Paco. O será Paco.'],l:'Encuentra 6 pistas de Paco',g:{k:'pista',n:6},p:{big:40000}},
 {q:'levi',t:['Le falta alegría. Le falta color. Le falta mi nombre en letras de tres metros.','Neón S. A. busca local. Gasta latas y deja la noche preciosa.'],l:'Construye Neón S. A.',g:{k:'con',t:'neon'},p:{big:50000,caja:20}},
 {q:'pelusa',t:['Antes había un cine. Yo cosí el telón. Sigue bajando.','Hacía falta luz para el cartel, y ahora la hay. ¿Lo abrimos?'],l:'Construye el Cine Morro',g:{k:'con',t:'cine'},p:{big:60000,ovi:60},entra:'lumiere'},
 {q:'lumiere',t:['Buenas noches. He venido a ver la película y no había dónde dormirla después.','Sería una pena que esta orilla no tuviera hotel. Lo digo con toda la amabilidad de la que dispongo.'],l:'Construye el Hotel Siesta',g:{k:'con',t:'hotel'},p:{big:80000,lec:200}},
 {q:'lumiere',t:['Precioso. ¿Quién lo va a llevar? No me conteste. Era una pregunta de cortesía.'],l:'Pon a Lumiere en el hotel',g:{k:'pon',v:'lumiere',t:'hotel'},p:{big:80000,ovi:100}},
 {q:'nobara',t:['El puente cruje. A mí no me asusta. A los demás se les cae la leche.','Hazlo de piedra.'],l:'Sube el puente a nivel 2',g:{k:'niv',t:'puente',n:2},p:{big:120000,caja:60}},
 {q:'fermin',t:['¿Sabe qué echo de menos? Tropezarme con cosas. Bancos, macetas, una fuente.','Ponga adornos. Las calles vacías hacen eco y me asusto solo.'],l:'Llega a 60 de encanto',g:{k:'encanto',n:60},p:{big:120000,neon:40}},
 {q:'fermin',t:['Señor alcalde. Llevo once años apuntando cuántas ventanas se encienden aquí. La media es cero.','Si esta orilla llega a treinta y cuatro, apago el farol y miro el cielo. Se lo prometo.'],l:'Llega a 34 luces en esta orilla',g:{k:'luz2',n:34},p:{big:600000,caja:200},alba:2}
];
// Después de los quince, encargos que no se acaban
const SUELTO={lec:['Sin nata. O con mucha nata. No sé, sorpréndame.','Es para el café. Llevo sin café desde el martes.','Un vaso. De los de litro.'],ovi:['Es para mi sobrino. Mi sobrino soy yo de pequeño.','Necesito perder la tarde.','Uno rojo. El otro se escapó.'],caja:['Me mudo. A la caja.','Grande por dentro y pequeña por fuera.','Es un regalo. El regalo es la caja.'],neon:['Quiero que mi ventana se vea desde la luna.','Me da miedo el pasillo. Pero con estilo.','Para poner «abierto». Aunque esté cerrado.'],pez:['Me ha entrado hambre. A las cuatro. Como siempre.','Es para el gato. Yo soy el gato.','Pescado, por favor. No hagas preguntas.'],mad:['Se ha roto una pata. De la mesa.','Quiero una puerta. Para no abrirla.','Es para una caja. No, no la he pedido yo.'],lata:['Tengo visita y no tengo ganas de cocinar.','Son para apilarlas. Y luego tirarlas.','Para un emergencia. La emergencia es que quiero latas.']};
SUELTO.lata[2]='Para una emergencia. La emergencia es que quiero latas.';

const PISTA=[
 {n:'El café',i:'cafe',t:'Un café en la barra, todavía caliente. Paco acaba de salir a por cambio.'},
 {n:'La gorra',i:'gorra',t:'Es su gorra. Debajo no había nadie. Lo hemos mirado dos veces.'},
 {n:'La nota',i:'nota',t:'«Vuelvo en cinco minutos». El papel está amarillo.'},
 {n:'El billete',i:'billete',t:'Un billete de tranvía de hoy. En Villabigotes no hay tranvía.'},
 {n:'La bolsa',i:'bolsa',t:'Una bolsa llena de cambio. Así que lo encontró. ¿Y entonces?'},
 {n:'Las llaves',i:'llaves',t:'Abren el Bar Paco, el portal de Paco y algo que nadie ha encontrado todavía.'},
 {n:'La entrada de cine',i:'billete',t:'Fila siete, butaca siete. La película se titula «Vuelvo enseguida».'},
 {n:'La postal',i:'carta',t:'«Esto es precioso. Ya vuelvo». El dibujo de la postal es esta misma calle.'},
 {n:'La cucharilla',i:'cuchara',t:'Todavía da vueltas. Sola.'},
 {n:'El recibo',i:'nota',t:'Una caña, un café y un puente. Pagado. Falta el cambio.'}
];
const TIMBRE=['No estoy.','Si es por el alquiler, soy otro.','Suba. No, mejor no suba.','¿Quién? Pues yo tampoco.','Ha llamado al quinto. Aquí no hay quinto.','Estoy en la ducha. Es decir, lamiéndome.','Deje el paquete y la caja. Sobre todo la caja.','¿Trae atún? Entonces no hay nadie.','Este telefonillo está averiado. Piii.','Miau. Perdón, es la costumbre.','Ya voté. Creo que a usted no.','La del segundo canta. Haga algo, alcalde.','No compramos nada. Bueno, ¿qué vende?','Dígale a Paco que me debe una caña.','Un momento, que me despierto. Ya. No, tampoco.','Aquí vive un gato serio. Vuelva mañana.','Se oye fatal. Hable más pescado.','¿Otra obra? Me encanta. Pienso quejarme.','El gato al que llama está durmiendo sobre el telefonillo.','Pase y límpiese las cuatro.','Shhh. Está a punto de caerse un vaso.','Le abro si me dice qué hay de cena.','Soy la vecina de arriba. No sé qué hago aquí.','Ha acertado la contraseña. No había contraseña.'];
const MIRA=['En mis tiempos las grúas eran más altas','Ese ladrillo lo he visto yo mejor puesto','¿Y el casco? ¿Y las orejas?','Yo aquí ponía una zanja','Llevan diez minutos y un solo clavo','Eso no aguanta ni una siesta','Mucho andamio veo yo','Mi cuñado lo hace en una tarde','Ya verás cuando llueva','A mí me gustaba más el agujero','Esto antes era todo solar','¿Quién paga esto? Ah, nosotros'];
const CALLE=['Bonita calle. La mía tenía dos aceras.','¿Es usted el alcalde? Parece más alto en las multas.','Voy al casino. A mirar. Solo a mirar.','He quedado con Paco. Hace un año.','Huele a atún. Me mudo.','No me pise la sombra.','Yo voté en blanco. Es mi color.','Buenas noches. Siempre buenas noches.','Me han puesto una multa por bostezar.','Busco piso. Con radiador y sin preguntas.','¿Esa caja es de alguien?','Hoy he hecho mucho. He cruzado.'];
const COSA={
 casino:['El casino está abierto. Tú no, que tienes una ciudad.','Dentro suena jazz. Fuera, martillazos.','La puerta dice «Entrar». La agenda dice que no.'],
 cubo:['Ocupado.','Dos minutos más.','Aquí se está mejor que en el Ayuntamiento.','Es un ático con mucha luz. Cuando abres.'],
 maceta:['La maceta no dice nada. Sabe demasiado.','Huele raro. No vamos a investigar.'],
 banco:['Recién pintado. Hace once años.','Alguien ha afilado las uñas aquí. Todos.'],
 buzon:['Hay una carta. Es otra factura.','Dentro duerme alguien muy pequeño.'],
 arbol:['Hay un gato arriba. Dice que ha subido a propósito.','Se oye «ayuda», pero con mucha dignidad.'],
 puesto:['Tres ovillos, dos bigotes. Ya desenredados, el doble.','El dependiente se ha enredado. Vuelva luego.'],
 fuente:['No beber. Bueno, un poco.','Alguien ha pedido un deseo. Era atún.'],
 tendal:['Hay tres guantes. Aquí nadie tiene manos.','Alguien se ha tendido a sí mismo.'],
 farolillo:['Se balancean. No hay viento.','Uno está fundido. Es el favorito de todos.'],
 paco:['El pedestal está caliente. Acaba de irse.','«A Paco, que vuelve enseguida».'],
 siesta:['Shhh.','Se aconseja visitarlo tumbado.']
};
/* «40 de pescado», pero «40 latas» */
const cosa=k=>(['pez','mad','lec'].includes(k)?'de ':'')+RES[k];
return{cosa,MIN,H,EDIF,RES,CALLES,ADORNO,MANZANA,VEC,MIRON,PASEA,ENC,SUELTO,PISTA,TIMBRE,MIRA,CALLE,COSA,NX:14,NZ:28}})();
