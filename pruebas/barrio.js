// Amistades, rótulos, buzón, perito, copia y reloj tramposo
(async()=>{const V=require('./base'),{p,cl,foto,espera,calla,fin}=await V({guardado:V.estado({mas:{ed:undefined}.x})});
await cl('#eIn');await espera(2800);await calla();await p.evaluate(()=>Juego.atras());
await p.evaluate(()=>{const n=(t,x)=>{const e=Ciudad.de(t);e.nom=x;Mapa.pon(e);return e};n('casa','Villa Siesta');n('rasca','Tabla 7');n('muelle','Mar y Ñu');const e=n('bar','El Gato Ñu');e.l=3;Mapa.pon(e);Ciudad.manda('nami',e.id,Date.now());Ciudad.manda('carton',e.id,Date.now());Mapa.miraA(e,1.45,110)});await espera(300);await calla();await p.evaluate(()=>Juego.ficha(Ciudad.de('bar')));await foto('ficha');
await p.evaluate(()=>Juego.atras());await p.evaluate(()=>Mapa.mira(20,150,1.1));await foto('calle',1500);
await p.evaluate(()=>Juego._buzon());await foto('carta');await cl('[data-o="0"]');await espera(300);await p.evaluate(()=>salta(24*60));await espera(300);await calla();await p.evaluate(()=>Juego._buzon());await foto('eco');await p.evaluate(()=>Juego.atras());await calla();
await p.evaluate(()=>Juego._perito());await foto('perito');await cl('[data-o="2"]');await foto('sello');await calla();
await cl('#bCon');await espera(200);await cl('#hoja [data-t=casa]');await foto('poner');await p.evaluate(()=>Juego.atras());
await cl('#bAj');await foto('ajustes');console.log(await p.evaluate(()=>{const t=JSON.stringify({app:'villabigotes',v:1,partida:Ciudad.S});let m='';try{Barrio.Copia.mira('{}')}catch(e){m=e.message}return[Barrio.Copia.mira(t).ed.length,m]}));await p.evaluate(()=>Juego.atras());
await p.evaluate(()=>{Ciudad.S.visto=Date.now()+5*36e5;document.dispatchEvent(new Event('visibilitychange'))});await foto('reloj',900);await fin()})()
