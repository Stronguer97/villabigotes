# Villabigotes

Levantas una ciudad de gatos, edificio a edificio y calle a calle. Del género de Los Simpson: Springfield. App de Android sin conexión, en español de España.

## Antes de empezar

1. Lee `universo.md` y `juegos.md` del repositorio privado `universo-sinblanca`, en su rama predeterminada, y mira sus imágenes. Ahí están el mundo, los personajes, el estilo y qué es de cada juego. Si no lo tienes a mano, pide a Gabriel que lo añada al proyecto: no te lo inventes.
2. Lee `docs/backlog.md`: etapas, alcance e ideas.

## Reglas

- No lleva las necesidades del gato, decorar su casa ni apostar. Eso es de los otros juegos. Tampoco lleva tráfico, servicios ni simulación de ciudad.
- Siempre se puede seguir construyendo y mejorando: las misiones acompañan, no son el tope.
- El jugador coloca los edificios donde quiere y los sube de nivel.
- Paco nunca sale: "ha ido a por cambio".
- Los bigotes de este juego son solo suyos: no pasan a otros juegos ni vienen de ellos.
- El gato del jugador usa desde el primer día el formato del apartado 7 de `universo.md`.
- Identificador de la app: `com.stronguer97.villabigotes`. Clave de guardado: `villabigotes1`. No cambiarlos una vez publicada la primera versión: se perderían las partidas.
- Este repositorio es público, porque la app se actualiza desde él. No subas aquí nada privado, ni copies la guía del universo, ni guardes la clave de firma.
- Se firma con la misma clave que el casino. Va en el secreto `FIRMA` del repositorio: antes de publicar la primera versión, pide a Gabriel que la ponga en https://github.com/Stronguer97/villabigotes/settings/secrets/actions/new. Nunca la pidas por el chat.
- Nunca dinero real, anuncios ni marcas reales.

## Cómo trabajar con Gabriel

- No programa: explica las decisiones en lenguaje llano y breve.
- Decide viendo. Enséñale imágenes o algo que pueda tocar, con varias opciones.
- Pregunta todo junto al principio. Con el visto bueno a una etapa, avanza sin parar a preguntar en cada paso.
- Una etapa cada vez. Si pide algo de otra etapa, apúntalo en el backlog y recuérdaselo.
- De la técnica del casino (Capacitor, PixiJS, APK con GitHub Actions y botón Actualizar) se puede copiar lo que sirva: su repositorio es público.

## Cómo está hecho

- `www/` es el juego entero, sin compilar. `datos.js`: edificios, precios, vecinos, encargos y textos. `ciudad.js`: las reglas, sin dibujar nada y con la hora como dato, así que se prueban solas. `barrio.js`: amistades, buzón, Perito Pulgas, avisos y copia. `vida.js`: tejados, cajas, secretos y premios de los juguetes. `fiestas.js`: calendario de fiestas, papelillos y grandes obras. `juguetes.js`: los juegos de cinco segundos. `dentro.js`: el interior de los edificios. `parque.js`: datos del parque La Voltereta; `juguetes-parque.js`: sus nueve juegos. `plano.js`: el barrio que dibuja el jugador (casillas, tiendas y los planos de Cartón). `mapa.js`: la calle en PixiJS. `juego.js`: pantallas, guía y ajustes. `bigote.js`: el periódico. `novedades.js`: el botón Actualizar.
- `gatos.js`, `pixel.js`, `dibujos.js`, las letras y parte del sonido vienen del casino.
- `arte/dibuja.js` monta edificios y adornos en 3D y `node arte/generar.js` los fotografía en `www/img` y `www/piezas.js` (antes: `npm i --prefix arte three`). `arte/dentro.js` tiene las habitaciones: `node arte/generar.js dentro` las deja en `www/dentro`. `arte/parque.js` tiene el parque: `node arte/generar.js parque` lo deja en `www/parque` y `www/piezas-parque.js`. `arte/barrio.js` tiene el barrio dibujable: `node arte/generar.js barrio` lo deja en `www/barrio` y `www/piezas-barrio.js`. `arte/icono.py` hace el icono. No se retocan las imágenes a mano.
- Cada cambio en `main` compila, firma y publica una versión. El mensaje del commit sale como novedades en la app: escríbelo para quien juega.
- Gabriel aprobó el 31-12-2026 publicar cada versión sin consultar.
- Al salir de la app, la primera hora se produce a pleno ritmo y después a la quinta parte. Nada se para ni se pierde.
- Las dos calles comparten mapa: la primera acaba en z 11, el canal va de z 12 a 15 y la Otra Orilla empieza en z 16. El parque es una isla aparte, de x 30 a 47 y z 6 a 21, y sus dibujos solo se cargan tras el segundo amanecer. El barrio dibujable es otra isla, de x 30 a 47 y z 28 a 45, y aparece desde el encargo 21. Sus calles se guardan en `S.vias`, con la clave z·48+x: no cambiar ese 48. `CALLES` en `datos.js` dice qué recursos salen arriba en cada una.
- Los precios y lo que pide un edificio admiten cualquier recurso.
- `pruebas/`: `node pruebas/simula.js` juega sola con las reglas y mide el ritmo; las demás abren el juego en un navegador y dejan fotos en `/tmp/villa`. `base.js` tiene una partida avanzada de ejemplo.
- Al añadir encargos, partidas antiguas que ya los habían acabado siguen por el siguiente.
