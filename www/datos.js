/* Todo lo que se puede escribir sin programar: edificios, precios, vecinos, manías, encargos y frases. */
window.Datos=(()=>{
const MIN=60,H=3600;
// c: coste por nivel [bigotes, madera, latas] · t: segundos de obra · cada: segundos por tanda · da y pide: cantidad por nivel
const EDIF={
 muelle:{n:'Muelle',fijo:1,d:'De aquí sale el pescado. El pescado no opina.',da:'pez',cant:[2,4,9],cada:12,c:[[0,0,0],[350,25,0],[7500,400,80]],t:[0,8*MIN,2*H]},
 ayto:{n:'Ayuntamiento',d:'Pone multas pequeñas. Marca hasta qué nivel llegan los demás y cuántas obras caben a la vez.',da:'big',cant:[6,12,24],cada:30,c:[[40,0,0],[700,40,0],[16000,700,150]],t:[10,15*MIN,5*H]},
 rasca:{n:'Maderas Rasca',d:'Madera de primera. Arañada, de segunda.',da:'mad',cant:[1,2,5],cada:20,c:[[50,0,0],[400,30,0],[9000,400,80]],t:[30,10*MIN,3*H]},
 atunes:{n:'Atunes Paco',d:'Aquí nadie ha visto a Paco. Las latas salen igual.',da:'lata',cant:[1,2,5],pide:'pez',usa:[2,4,9],cada:40,c:[[120,12,0],[1200,70,0],[20000,800,200]],t:[2*MIN,40*MIN,8*H]},
 bar:{n:'Bar Paco',d:'Paco ha ido a por cambio. Se sirve igual.',da:'big',cant:[24,52,140],pide:'lata',usa:[1,2,5],cada:45,c:[[200,20,0],[900,60,0],[14000,600,150]],t:[3*MIN,20*MIN,4*H]},
 casa:{n:'Casa de vecinos',varias:1,d:'Pagan el alquiler cada minuto. Se quejan cada medio.',da:'big',cant:[8,15,28],cada:60,c:[[150,12,0],[900,60,0],[6000,350,50]],t:[MIN,30*MIN,3*H]}
};
const RES={big:'bigotes',pez:'pescado',mad:'madera',lata:'latas'};
const ADORNO={
 maceta:{n:'Maceta',c:25,e:1,d:'Nadie admite mearse en ella.'},
 cubo:{n:'Contenedor',c:35,e:1,d:'A veces parpadea.'},
 banco:{n:'Banco',c:45,e:2,gira:1,d:'Para mirar obras sentado.'},
 farola:{n:'Farola',c:60,e:2,d:'Luz para los que ya ven a oscuras.'},
 buzon:{n:'Buzón',c:70,e:2,d:'Solo llegan facturas.'},
 arbol:{n:'Árbol',c:120,e:4,d:'Subir es fácil. Lo otro, no.'},
 puesto:{n:'Puesto de ovillos',c:900,e:10,d:'Se venden. Pero primero se prueban.'},
 fuente:{n:'Fuente de leche',c:12000,e:30,g:1,d:'Semidesnatada. Hubo debate.'},
 siesta:{n:'Monumento a la Siesta',c:60000,e:80,g:1,d:'Se inauguró tarde.'}
};
const MANZANA=[{x:0,z:0,w:6,h:4,c:0},{x:0,z:6,w:6,h:4,c:0},{x:8,z:0,w:6,h:4,c:1500},{x:8,z:6,w:6,h:4,c:15000}];

/* Vecinos: gato en el formato del universo. Las manías dicen a qué ritmo trabajan en cada sitio */
const VEC={
 levi:{n:'Levi',g:{de:'levi',lleva:{cab:'chistera',cue:'pajarita',cue2:'chaleco'}},d:'Crupier en el casino. Aquí, asesor. Él sabrá.',m:{
  ayto:[1.25,'Firma lo que le pongan delante. Sin leerlo. Como tú.'],muelle:[.9,'No se moja. Los peces lo agradecen.'],rasca:[1,'Barniza la chistera. Las tablas, luego.'],atunes:[1.1,'Vende las latas antes de que existan.'],bar:[2,'Da conversación y cobra la ronda dos veces.'],casa:[1.3,'Cobra el alquiler y encima le dan las gracias.'],obra:[1.2,'Dirige. Con el dedo.']},
  f:['Yo no pierdo nunca. A veces espero a ganar.','Esta calle va a ser grande. Lo pone en un papel que he escrito yo.','No te fíes de nadie. Bueno, de mí un rato.','¿Factura? No, eso es de otro Levi.','Hoy invito yo. Tú pagas.']},
 nami:{n:'Nami',g:{de:'nami',lleva:{cue:'pajarita'}},d:'Lleva la ruleta del casino. Si algo se mueve, lo persigue.',m:{
  ayto:[1.1,'Persigue los sellos. Los acaba poniendo todos.'],muelle:[2,'Va el doble de rápido. Si el pez se mueve, el triple.'],rasca:[1.2,'El serrín se mueve. Ella también.'],atunes:[1.5,'Envasa a toda velocidad. Persigue tres latas al día.'],bar:[1.2,'Sirve corriendo. Llega la mitad, pero llega pronto.'],casa:[1,'Llama a todos los timbres. No se acuerda de para qué.'],obra:[1.4,'Trae los ladrillos rodando. Mal, pero rápido.']},
  f:['¿Has visto eso? Se ha movido.','Voy. Ya he ido. ¿A qué iba?','La sardina me ha mirado primero.','No estoy distraída, estoy atenta a otra cosa.','Rojo. Digo, buenas noches.']},
 reme:{n:'Remedios',g:{de:'mio',nombre:'Remedios',pelo:'#8a8fb0',marca:'rayas',ojos:'#6fcf57',lleva:{cue:'perlas',cara:'redondas'}},d:'Jubilada. No trabaja, supervisa.',m:{
  ayto:[2,'Pone multas por mirar. Y por no mirar.'],muelle:[1.1,'Regaña al pescado. Sale solo.'],rasca:[1.2,'Dice que eso no es madera ni es nada. Va más deprisa.'],atunes:[1.3,'Mira cada lata a contraluz. No es transparente.'],bar:[1.1,'Pide un vaso de leche y se queda seis horas.'],casa:[1.6,'Conoce a todos los vecinos y todo lo que deben.'],obra:[1.5,'Vigila. Nadie se atreve a parar.']},
  f:['En mis tiempos las grúas eran más altas.','Eso está torcido. O lo está la calle.','Yo no digo nada. Pero lo digo.','A mí esto me lo hacían en dos tardes.','He visto tres alcaldes. Tú eres el cuarto peor.']},
 carton:{n:'Cartón',g:{de:'mio',nombre:'Cartón',pelo:'#e8c090',marca:'manchas',ojos:'#4fb8f0',lleva:{cue:'corbata',cara:'redondas'}},d:'Arquitecto. Todos sus proyectos son una caja.',m:{
  ayto:[1.2,'Archiva en cajas. Se archiva dentro.'],muelle:[1,'Diseña un barco cuadrado. Flota poco.'],rasca:[2,'Convierte cualquier tronco en una caja. Pagan igual.'],atunes:[.9,'Las latas redondas le ponen nervioso.'],bar:[1.1,'Se mete en la caja registradora.'],casa:[1.2,'Ofrece reformas. Son cajas.'],obra:[2,'Por fin lo suyo. Trabaja desde dentro de una caja.']},
  f:['Es un volumen puro. Una caja, vaya.','La forma sigue a la función. La función es entrar.','Si cabe, se sienta. Eso es arquitectura.','Tengo otro proyecto. También es una caja.','Le falta algo. ¿Cuatro paredes?']}
};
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
 {q:'levi',t:['Mira cuántas luces. Hacía años que no me veía los bigotes de noche.','Dicen que cuando una calle se enciende entera, amanece antes. Es mentira. Pero ¿y si no?','Sube edificios de nivel y levanta casas. Si no te cabe nada, compra el solar de al lado.'],l:'Llega a 28 luces',g:{k:'luz',n:28},p:{big:3000,mad:150},alba:1}
];
// Después de los quince, encargos que no se acaban
const SUELTO={pez:['Me ha entrado hambre. A las cuatro. Como siempre.','Es para el gato. Yo soy el gato.','Pescado, por favor. No hagas preguntas.'],mad:['Se ha roto una pata. De la mesa.','Quiero una puerta. Para no abrirla.','Es para una caja. No, no la he pedido yo.'],lata:['Tengo visita y no tengo ganas de cocinar.','Son para apilarlas. Y luego tirarlas.','Para un emergencia. La emergencia es que quiero latas.']};
SUELTO.lata[2]='Para una emergencia. La emergencia es que quiero latas.';

const PISTA=[
 {n:'El café',i:'cafe',t:'Un café en la barra, todavía caliente. Paco acaba de salir a por cambio.'},
 {n:'La gorra',i:'gorra',t:'Es su gorra. Debajo no había nadie. Lo hemos mirado dos veces.'},
 {n:'La nota',i:'nota',t:'«Vuelvo en cinco minutos». El papel está amarillo.'},
 {n:'El billete',i:'billete',t:'Un billete de tranvía de hoy. En Villabigotes no hay tranvía.'},
 {n:'La bolsa',i:'bolsa',t:'Una bolsa llena de cambio. Así que lo encontró. ¿Y entonces?'}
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
 siesta:['Shhh.','Se aconseja visitarlo tumbado.']
};
return{MIN,H,EDIF,RES,ADORNO,MANZANA,VEC,MIRON,PASEA,ENC,SUELTO,PISTA,TIMBRE,MIRA,CALLE,COSA,NX:14,NZ:12}})();
