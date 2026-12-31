/* Los gatos que andan por el casino: razas, ropa y posturas, dibujado todo al vuelo con pixel.js. */
window.Gatos=(()=>{
const W=44,H=54,X=22,ORO='#ffd23f',NE='#120a28';
// b pelo, l pelo claro, e ojos, w bigotes, t rayas, m manchas, c calcetines, g tuerta, fl peluchona, g2 grande
const RAZA={
 isa:{n:'Isa',d:'Grande y muy naranja',b:'#fb6a0c',l:'#ffb877',e:'#ffd84a',w:'#fff',tam:1.12},
 levi:{n:'Levi',d:'Negro y con mucha labia',b:'#2c2446',l:'#4a3d70',e:'#ffd23f',w:'#cfc4f0'},
 nobara:{n:'Nobara',d:'Tuerta y sin miedo a nada',b:'#3a2a36',l:'#5a4454',e:'#7ccf6a',w:'#cbb9c6',g:1},
 lumiere:{n:'Lumiere',d:'Blanca y peluchona',b:'#dfe4fa',l:'#ffffff',e:'#4fb8f0',w:'#6f78ac',fl:1},
 nami:{n:'Nami',d:'Atigrada y veloz',b:'#f7a850',l:'#ffe6c0',e:'#6fcf57',w:'#fff',t:'#b5540f'}};
const PELO=[['#2c2446','Negro'],['#8a8fb0','Gris'],['#eef0ff','Blanco'],['#fb6a0c','Naranja'],['#e8c090','Crema'],['#7a4a30','Marrón'],['#6a8ad8','Azul'],['#e87ab0','Rosa'],['#58b888','Menta'],['#8a54d8','Violeta']];
const MARCA=[['lisa','Liso'],['rayas','Atigrado'],['manchas','Manchas'],['calcetines','Calcetines'],['peluche','Peluchón']],OJOS=[['#ffd23f','Ámbar'],['#6fcf57','Verdes'],['#4fb8f0','Azules'],['#ff7ab0','Rosas'],['#c89aff','Lilas']];
const mez=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const raza=g=>{if(g.de!=='mio')return RAZA[g.de]||RAZA.isa;const b=g.pelo||PELO[1][0],claro=parseInt(b.slice(3,5),16)>170;return{b,l:mez(b,'#ffffff',.38),e:g.ojos||OJOS[0][0],w:claro?'#8a80b0':'#fff',t:g.marca==='rayas'&&mez(b,'#1a0a30',.45),m:g.marca==='manchas'&&(claro?'#e8863a':mez(b,'#ffffff',.72)),c:g.marca==='calcetines',fl:g.marca==='peluche'}};

/* Ropa. Cada prenda recibe el lado que se ve: f frente, e espalda, d de perfil mirando a la derecha.
   y es la altura de la coronilla; todo baja o sube con el paso. */
const flor=(x,y,c)=>{for(const[a,b]of[[-2,0],[2,0],[0,-2],[0,2]])E(x+a,y+b,1.6,1.6,c);R(x-1,y-1,2,2,ORO)};
const cristal=(v,y,f)=>v==='f'?(f(16),f(28)):v==='d'&&f(30);
const ROPA={
 chistera:{t:'cab',n:'Chistera',p:40,f(v,y){R(X-10,y,21,2,'#0f0b22');R(X-6,y-11,13,11,'#2a2148');R(X-6,y-3,13,3,'#ff3b5c');R(X-4,y-10,2,7,'#5a4a90')}},
 flor:{t:'cab',n:'Flor',p:25,f(v,y){flor(v==='e'?X+10:X-9,y+2,'#ff5a8a')}},
 lazo:{t:'cab',n:'Lazo',p:20,f(v,y){const x=v==='e'?X-8:X+8;P([[x,y+1],[x-6,y-3],[x-6,y+5]],'#ff3b5c');P([[x,y+1],[x+6,y-3],[x+6,y+5]],'#ff3b5c');R(x-1,y,3,3,'#ffb0c0')}},
 gorra:{t:'cab',n:'Gorra',p:30,f(v,y){E(X,y+1,10,6,'#2f8fe0');R(X-10,y+2,21,3,'#2f8fe0');R(X-1,y-6,3,2,'#fff');if(v==='f'){R(X-8,y+4,17,2,'#1a5aa0');R(X-2,y-1,5,3,'#fff')}else if(v==='d')R(X+7,y+3,12,2,'#1a5aa0')}},
 fiesta:{t:'cab',n:'Gorro de fiesta',p:30,f(v,y){P([[X-6,y+2],[X+7,y+2],[X,y-11]],'#a24bff');R(X-4,y-1,8,2,ORO);R(X-2,y-6,4,2,'#4fe3ec');E(X,y-11,2,2,'#ff5a8a')}},
 cordobes:{t:'cab',n:'Sombrero cordobés',p:60,f(v,y){R(X-14,y,29,2,'#1a1230');R(X-12,y-1,25,1,'#3a2c5c');R(X-7,y-7,15,7,'#241a40');R(X-7,y-2,15,2,'#e02b4c')}},
 cocinero:{t:'cab',n:'Gorro de cocina',p:50,f(v,y){R(X-7,y-3,15,5,'#e4e8ff');E(X-5,y-6,5,4,'#fff');E(X+6,y-6,5,4,'#fff');E(X,y-8,6,4,'#fff')}},
 cascos:{t:'cab',n:'Auriculares',p:80,f(v,y){for(let i=0;i<=20;i++){const a=Math.PI*i/20;R(X-Math.cos(a)*12-1,y+9-Math.sin(a)*13,2,2,'#4fe3ec')}if(v==='d')E(X-2,y+10,4,5,'#ff4f8b');else{E(X-13,y+11,3,5,'#ff4f8b');E(X+13,y+11,3,5,'#ff4f8b')}}},
 aureola:{t:'cab',n:'Aureola',p:120,f(v,y){for(let i=0;i<40;i++){const a=i/40*6.283;R(X+Math.cos(a)*9,y-7+Math.sin(a)*2.6,2,1,i%8?'#ffe98a':'#fff')}}},
 corona:{t:'cab',n:'Corona',p:180,f(v,y){R(X-8,y-2,17,4,ORO);for(const a of[-8,-1,6]){P([[X+a,y-1],[X+a+3,y-1],[X+a+1,y-8]],ORO);R(X+a+1,y-8,1,2,'#fff6c0')}R(X-8,y+1,17,1,'#c8741e');R(X-5,y-1,2,2,'#ff3b5c');R(X,y-1,2,2,'#4fe3ec');R(X+5,y-1,2,2,'#ff3b5c')}},
 redondas:{t:'cara',n:'Gafas redondas',p:25,f(v,y){cristal(v,y,x=>{for(let i=0;i<20;i++){const a=i/20*6.283;px(x+.5+Math.cos(a)*4.4,y+10.5+Math.sin(a)*4.4,ORO)}});if(v==='f')R(21,y+10,3,1,ORO);if(v==='d')R(12,y+10,14,1,ORO)}},
 sol:{t:'cara',n:'Gafas de sol',p:40,f(v,y){cristal(v,y,x=>{R(x-4,y+7,9,6,NE);R(x-3,y+8,3,1,'#6a5ab0')});if(v==='f')R(20,y+7,5,2,NE);if(v==='d')R(11,y+8,16,2,NE)}},
 corazones:{t:'cara',n:'Gafas de corazón',p:60,f(v,y){cristal(v,y,x=>{E(x-1.5,y+8.5,2.6,2.6,'#ff2f6a');E(x+2.5,y+8.5,2.6,2.6,'#ff2f6a');P([[x-4,y+9],[x+5,y+9],[x+.5,y+15]],'#ff2f6a');px(x-2,y+8,'#fff')});if(v==='f')R(21,y+9,3,1,'#ff2f6a');if(v==='d')R(12,y+9,14,1,'#ff2f6a')}},
 monoculo:{t:'cara',n:'Monóculo',p:60,f(v,y){const x=v==='f'?28:30;if(v==='e')return;for(let i=0;i<20;i++){const a=i/20*6.283;px(x+.5+Math.cos(a)*4.4,y+10.5+Math.sin(a)*4.4,ORO)}for(let i=0;i<9;i++)px(x+4+(i>4?1:0),y+13+i,i%2?ORO:'#c8741e')}},
 antifaz:{t:'cara',n:'Antifaz',p:70,bajo:1,f(v,y){if(v==='e')return R(10,y+9,24,2,'#6a1ab0');if(v==='f'){R(10,y+7,25,7,'#8a2be0');P([[9,y+7],[14,y+7],[8,y+2]],'#8a2be0');P([[31,y+7],[36,y+7],[37,y+2]],'#8a2be0')}else{R(11,y+8,14,2,'#6a1ab0');R(25,y+7,11,7,'#8a2be0')}}},
 pajarita:{t:'cue',n:'Pajarita',p:15,f(v,y){if(v==='e')return R(16,y+20,13,2,'#c81c3c');const x=v==='d'?27:X;P([[x,y+21],[x-6,y+17],[x-6,y+26]],'#ff3b5c');P([[x,y+21],[x+6,y+17],[x+6,y+26]],'#ff3b5c');R(x-1,y+20,3,3,ORO)}},
 cascabel:{t:'cue',n:'Cascabel',p:15,f(v,y){R(15,y+20,15,2,'#e02b4c');if(v!=='e'){const x=v==='d'?28:X;E(x,y+23,2.5,2.5,ORO);R(x-1,y+24,2,1,'#8a4a10')}}},
 panuelo:{t:'cue',n:'Pañuelo',p:20,f(v,y){R(14,y+19,17,3,'#e02b4c');if(v==='f')P([[15,y+21],[30,y+21],[22,y+29]],'#e02b4c');if(v==='d')P([[20,y+21],[31,y+21],[28,y+29]],'#e02b4c');if(v==='e')P([[17,y+21],[28,y+21],[22,y+27]],'#e02b4c');for(const[a,b]of[[17,20],[22,23],[26,20]])px(a,y+b,'#fff')}},
 corbata:{t:'cue',n:'Corbata',p:30,f(v,y){R(15,y+20,15,1,'#1f6ac0');if(v==='e')return;const x=v==='d'?27:X;P([[x-2,y+20],[x+3,y+20],[x+1,y+24],[x-1,y+24]],'#2f8fe0');P([[x-1,y+23],[x+2,y+23],[x+4,y+31],[x,y+34],[x-3,y+31]],'#2f8fe0');R(x-1,y+26,3,1,'#9ad0ff');R(x-2,y+29,4,1,'#9ad0ff')}},
 bufanda:{t:'cue',n:'Bufanda',p:35,f(v,y){for(let i=0;i<18;i++)R(13+i,y+19,1,4,(i>>1)%2?'#ffd23f':'#e8305a');const x=v==='e'?26:v==='d'?16:27;for(let j=0;j<9;j++)R(x,y+22+j,4,1,(j>>1)%2?'#ffd23f':'#e8305a')}},
 perlas:{t:'cue',n:'Perlas',p:80,f(v,y){for(let i=0;i<8;i++){const a=i/7;R(14+a*15,y+19+(v==='e'?0:Math.sin(a*3.14)*4),2,2,i%2?'#fff':'#e4dcff')}}},
 jersey:{t:'cue2',n:'Jersey marinero',p:45,f(v,y){for(let j=0;j<11;j++){const w=Math.round(8.4*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,(j>>1)%2?'#2f5fd0':'#fff')}}},
 chaleco:{t:'cue2',n:'Chaleco de crupier',p:60,f(v,y){for(let j=0;j<11;j++){const w=Math.round(8*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,'#b81c46')}if(v==='f'){P([[18,y+21],[27,y+21],[22,y+29]],'#fff');for(const j of[29,31])px(X,y+j,ORO)}if(v==='d'){P([[25,y+21],[31,y+21],[29,y+28]],'#fff')}if(v==='e')R(17,y+27,11,1,'#7a0f30')}},
 capa:{t:'cue2',n:'Capa',p:90,tras:1,f(v,y){if(v==='f')P([[13,y+21],[32,y+21],[37,y+36],[8,y+36]],'#8a1030');else if(v==='d')P([[15,y+20],[24,y+20],[18,y+37],[5,y+36]],'#c8203c');else{P([[13,y+20],[32,y+20],[36,y+37],[9,y+37]],'#c8203c');R(18,y+24,1,12,'#8a1030');R(26,y+24,1,12,'#8a1030')}if(v!=='f')R(13,y+19,v==='d'?14:19,2,ORO)}},
 alas:{t:'cue2',n:'Alas',p:220,tras:1,f(v,y){const a=(x,k)=>{for(let i=0;i<4;i++)E(x+k*(4+i*2.6),y+22+i*2.4-(i<2?2:0),3.4,4.6-i*.6,i%2?'#dfe8ff':'#fff')};if(v==='d')a(19,-1);else{a(X-5,-1);a(X+5,1)}}},
 pamela:{t:'cab',n:'Pamela',p:45,f(v,y){E(X,y+2,17,3,'#ffe0a0');E(X,y+1,16,2,'#fff0c8');E(X,y-2,8,5,'#ffe0a0');R(X-8,y-1,17,2,'#ff5a8a');const x=v==='e'?X-7:X+7;E(x,y-1,3,3,'#ff9ac0');px(x,y-1,'#ffd23f')}},
 visera:{t:'cab',n:'Visera de crupier',p:35,f(v,y){R(X-11,y+4,23,3,'#1f7a52');R(X-11,y+4,23,1,'#5cd09a');if(v==='f'){P([[X-11,y+7],[X+12,y+7],[X+8,y+10],[X-7,y+10]],'#2fb87a');R(X-6,y+7,8,1,'#a8f0cc')}else if(v==='d')P([[X+4,y+6],[X+18,y+8],[X+16,y+10],[X+5,y+9]],'#2fb87a')}},
 vikingo:{t:'cab',n:'Casco vikingo',p:95,f(v,y){for(const k of[-1,1]){P([[X+k*9,y+1],[X+k*9,y-5],[X+k*15,y-6],[X+k*17,y-13],[X+k*18,y-4],[X+k*13,y]],'#fff0d0');px(X+k*17,y-12,'#c8a878')}E(X,y,10,8,'#9aa6c8');E(X-3,y-3,4,3,'#d8e0f4');R(X-10,y+2,21,3,ORO);for(let i=-8;i<10;i+=4)px(X+i,y+3,'#8a4a10');R(X-1,y-7,3,9,ORO)}},
 pinguino:{t:'cab',n:'Un pingüino',p:140,f(v,y){E(X,y-6,6,8,'#1c2444');if(v!=='e'){E(X,y-4,4,5.5,'#fff');R(X-3,y-10,2,2,'#fff');R(X+2,y-10,2,2,'#fff');px(X-2,y-9,'#0a0a18');px(X+2,y-9,'#0a0a18');R(X-1,y-8,3,2,'#ff9a2a')}E(X-6,y-5,1.6,4,'#1c2444');E(X+6,y-5,1.6,4,'#1c2444');R(X-4,y+1,3,2,'#ff9a2a');R(X+2,y+1,3,2,'#ff9a2a')}},
 parche:{t:'cara',n:'Parche de pirata',p:35,f(v,y){for(let i=0;i<24;i++)px(10+i,y+4+(v==='e'?4:i*.35),NE);if(v==='e')return;const x=v==='f'?29:31;E(x,y+10,4,4,NE);R(x-2,y+8,2,1,'#5a4a90')}},
 estrellas:{t:'cara',n:'Gafas de estrella',p:75,f(v,y){cristal(v,y,x=>{P([[x+.5,y+4],[x+2.5,y+8],[x+6.5,y+8.500],[x+3.500,y+11],[x+4.5,y+16],[x+.5,y+13],[x-3.5,y+16],[x-2.5,y+11],[x-5.5,y+8.500],[x-1.5,y+8]],'#ff4fb0');E(x,y+10,2,2,'#fff0a0');px(x-1,y+9,'#fff')});if(v==='f')R(21,y+9,3,1,'#ff4fb0');if(v==='d')R(12,y+9,13,1,'#ff4fb0')}},
 rosa:{t:'cara',n:'Rosa en la boca',p:55,f(v,y){if(v==='e')return;const x=v==='d'?31:X;for(let i=0;i<15;i++)px(x-7+i,y+16-(i>9?1:0),'#2f9a58');P([[x-4,y+16],[x-7,y+13],[x-6,y+17]],'#48c878');E(x+9,y+14,3.5,3.500,'#e8204a');E(x+9,y+13,1.700,1.500,'#ff7a90')}},
 isabelino:{t:'cue',n:'Collar isabelino',p:40,f(v,y){P([[X-9,y+23],[X+9,y+23],[X+17,y+13],[X-17,y+13]],'#dff0ff60');for(let i=0;i<34;i++)px(X-17+i,y+13+(i%4===0?1:0),'#dff4ff');for(let i=0;i<10;i++){px(X-17+i*.8,y+13+i,'#a8d0f0');px(X+17-i*.8,y+13+i,'#a8d0f0')}R(X-8,y+22,17,2,'#4fb8f0')}},
 dados:{t:'cue',n:'Collar de dados',p:0,don:1,f(v,y){for(let i=0;i<5;i++){const a=i/4,x=14+a*13|0,h=y+18+(v==='e'?0:Math.sin(a*3.14)*4)|0;R(x,h,4,4,i%2?'#fff':'#e8305a');px(x+1,h+1,i%2?'#e8305a':'#fff');px(x+2,h+2,i%2?'#e8305a':'#fff')}}},
 medalla:{t:'cue',n:'Medalla de campeón',p:0,don:1,f(v,y){if(v==='e')return R(15,y+19,15,2,'#e8305a');const x=v==='d'?27:X;for(let i=0;i<8;i++){R(x-8+i,y+19+i,2,1,'#e8305a');R(x+7-i,y+19+i,2,1,'#4fb8f0')}E(x,y+29,4,4,'#c8741e');E(x,y+28.500,3.500,3.500,ORO);R(x,y+26,1,5,'#8a4a10');px(x-1,y+27,'#8a4a10');px(x-2,y+27,'#fff6c0')}},
 rombos:{t:'cue2',n:'Chaleco de rombos',p:70,f(v,y){for(let j=0;j<11;j++){const w=Math.round(8.2*Math.sqrt(1-((j-5)/9)**2));for(let i=-w;i<=w;i++)px(X+i,y+22+j,(Math.abs((i+20)%6-3)+Math.abs(j%6-3))<3?'#ffd23f':'#2a8a7a')}}},
 smoking:{t:'cue2',n:'Esmoquin blanco',p:160,f(v,y){for(let j=0;j<12;j++){const w=Math.round(8.4*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,j>9?'#c8d0ec':'#f4f6ff')}if(v==='f'){P([[18,y+21],[27,y+21],[22,y+30]],'#1a1838');P([[X,y+24],[X-4,y+21],[X-4,y+26]],'#ff3b5c');P([[X,y+24],[X+4,y+21],[X+4,y+26]],'#ff3b5c');px(X,y+31,'#1a1838');E(X+6,y+26,1,1,'#ff3b5c')}if(v==='d')P([[25,y+21],[31,y+21],[29,y+29]],'#1a1838');if(v==='e')R(X,y+28,1,6,'#c8d0ec')}},
 mochila:{t:'cue2',n:'Mochila de sardinas',p:85,tras:1,f(v,y){const a=(x,w)=>{R(x,y+20,w,15,'#2f7fd0');R(x,y+20,w,2,'#7ac0ff');R(x+1,y+28,w-2,5,'#1f5aa0')};if(v==='f'){R(12,y+20,4,12,'#1f5aa0');R(29,y+20,4,12,'#1f5aa0');E(33,y+16,2,4,'#8ac0d8')}else if(v==='d'){E(10,y+16,2,5,'#8ac0d8');E(13,y+17,2,4,'#b8e0f0');a(6,10)}else{E(18,y+16,2,5,'#8ac0d8');E(26,y+17,2,4,'#b8e0f0');a(13,19)}}},
 pompas:{t:'ras',n:'Pompas de jabón',p:55,c:['#bfe8ff','#ffc8f0']},naipes:{t:'ras',n:'Naipes',p:90,c:['#e8305a','#1a1230']},estrellitas:{t:'ras',n:'Estrellas',p:110,c:['#ffe98a','#8af0ff','#ff9ac0']},
 navidad:{t:'cab',n:'Gorro de Navidad',p:0,don:1,f(v,y){P([[X-10,y+2],[X+10,y+2],[X+(v==='d'?-7:8),y-11]],'#e02b4c');P([[X+2,y-6],[X+10,y-9],[X+13,y-2],[X+8,y-3]],'#b81c3c');E(X+12,y-1,2.5,2.5,'#fff');R(X-11,y+1,22,4,'#fff');R(X-11,y+4,22,1,'#cdd4f0')}},
 bruja:{t:'cab',n:'Sombrero de bruja',p:0,don:1,f(v,y){R(X-15,y+1,31,3,'#3a1a70');R(X-13,y,27,1,'#6a3ab0');P([[X-8,y+1],[X+9,y+1],[X+5,y-9],[X+10,y-13]],'#4a2490');R(X-8,y-2,16,3,'#ff8a2a');R(X-2,y-3,5,5,'#ffd23f');R(X-1,y-2,3,3,'#4a2490')}},
 broche:{t:'cue',n:'Broche de plata',p:0,don:1,f(v,y){R(15,y+20,15,2,'#3a4470');if(v!=='e'){const x=v==='d'?28:X;P([[x,y+18],[x+4,y+22],[x,y+27],[x-4,y+22]],'#dfe8ff');R(x-1,y+21,2,2,'#4fb8f0');px(x-1,y+20,'#fff')}}},
 chistera_oro:{t:'cab',n:'Chistera de oro',p:0,don:1,f(v,y){R(X-10,y,21,2,'#c8741e');R(X-10,y,21,1,'#ffd23f');R(X-6,y-11,13,11,'#ffd23f');R(X-6,y-3,13,3,'#8a1a40');R(X-4,y-10,2,7,'#fff6c0');R(X+4,y-11,3,8,'#e8a020')}},
 frac:{t:'cue2',n:'Frac',p:0,don:1,f(v,y){for(let j=0;j<12;j++){const w=Math.round(8.4*Math.sqrt(1-((j-5)/9)**2));R(X-w,y+22+j,w*2+1,1,'#1a1838')}if(v==='f'){P([[17,y+21],[28,y+21],[22,y+31]],'#fff');for(const j of[27,30])px(X,y+j,'#1a1838');P([[X,y+22],[X-4,y+20],[X-4,y+25]],'#fff');P([[X,y+22],[X+4,y+20],[X+4,y+25]],'#fff');px(X+6,y+26,'#ff3b5c')}if(v==='d'){P([[25,y+21],[31,y+21],[29,y+30]],'#fff');P([[12,y+27],[17,y+27],[10,y+37]],'#1a1838')}if(v==='e'){P([[15,y+30],[21,y+30],[17,y+39]],'#1a1838');P([[23,y+30],[29,y+30],[27,y+39]],'#1a1838')}}},
 diamantes:{t:'ras',n:'Lluvia de diamantes',p:0,don:1,c:['#8af0ff','#ffffff','#c89aff']},
 huellas:{t:'ras',n:'Huellas',p:40,c:['#ff9ac0']},corazon:{t:'ras',n:'Corazones',p:60,c:['#ff3b6c']},chispas:{t:'ras',n:'Chispas',p:70,c:['#ffd23f','#fff','#ff8fb4']},notas:{t:'ras',n:'Notas de jazz',p:80,c:['#4fe3ec','#c89aff']},monedas:{t:'ras',n:'Monedas',p:150,c:['#ffd23f']}
};
// Dibujitos de 9x9 para el rastro
const RAS={pompas(c){for(let i=0;i<16;i++)px(4+Math.cos(i*.4)*3.5,4+Math.sin(i*.4)*3.5,c);px(3,2,'#fff')},naipes(c){R(1,0,7,9,'#fff');P([[4.5,1.5],[7,4.5],[4.5,7.5],[2,4.500]],c)},estrellitas(c){P([[4.5,0],[6,3],[9,3.5],[6.5,5.5],[7.500,9],[4.5,7],[1.5,9],[2.500,5.5],[0,3.500],[3,3]],c)},diamantes(c){P([[1,3],[3,1],[6,1],[8,3],[4.5,8]],c);R(3,1,3,1,'#fff');px(3,3,'#fff')},queso(c){P([[1,7],[8,7],[8,2]],c);R(5,5,1,1,'#c8741e');R(7,4,1,1,'#c8741e')},huellas(c){E(4,6,2.5,2,c);px(1,3,c);R(3,1,1,2,c);R(5,1,1,2,c);px(7,3,c)},corazon(c){E(2.5,3,2,2,c);E(5.500,3,2,2,c);P([[1,4],[8,4],[4,8]],c)},chispas(c){R(4,1,1,7,c);R(1,4,7,1,c);R(3,3,3,3,c)},notas(c){E(2,6,2,1.5,c);R(4,1,1,6,c);R(5,1,2,2,c)},monedas(c){E(4,4,3.5,3.5,c);R(4,2,1,5,'#c8741e')}};

/* v: f, e, d · paso: 0-3 · ojos: '' | cerrados | feliz */
function pinta(g,v,paso=0,ojos='',cola=0,tuerta){
 const k=raza(g),L=g.lleva||{},u=paso%2?-1:0,y=13+u,Q=s=>{const p=ROPA[L[s]];if(p&&p.f)p.f(v,y)},tras=ROPA[L.cue2]?.tras,cl=k.c?'#fff':k.l;
 const rabo=()=>{const s=v==='d'?-1:1,x0=v==='d'?14:v==='e'?X:29;for(let i=0;i<15;i++)E(x0+(v==='e'?Math.sin(i/4+cola)*3:s*(3*Math.sin(i/6)+(i>8?Math.sin(cola)*1.6:0)+i*.18)),45-i+u,k.fl?3:1.7,k.fl?3:1.7,i>11?cl:k.t&&i%5<2?k.t:k.b)};
 layer(()=>{
  if(tras&&v!=='e'&&!(v==='d'))Q('cue2');if(v!=='e')rabo();if(tras&&v==='d'&&L.cue2==='alas')0;
  const pie=v==='d'?[[17,paso===1?-3:paso===3?3:0,paso===1],[26,paso===1?3:paso===3?-3:0,paso===3]]:[[17,0,paso===1],[27,0,paso===3]];
  for(const[x,dx,al]of pie)E(x+dx,49-(al?2:0),3.4,2.5,cl);
  E(X,39+u,8.4,8.600,k.b);if(v==='f')E(X,41+u,4.6,5.4,cl);if(v==='d')E(X+4,41+u,3.6,5,cl);
  if(k.t){for(const j of[35,39,43]){if(v!=='d')R(14,j+u,3,1,k.t);R(v==='d'?15:28,j+u,v==='d'?5:3,1,k.t)}}if(k.m)E(v==='d'?17:28,38+u,3.5,4,k.m);
  if(!tras)Q('cue2');else if(v==='d')Q('cue2');
  if(v!=='e'){const m=v==='d'?[[24,paso===1?-1:paso===3?1:0]]:[[14,paso===3?-1:0],[30,paso===1?-1:0]];for(const[x,d]of m)E(x,38+u+d*1.5,2.3,4.3,k.b),E(x,41+u+d*1.500,2,1.6,cl)}
  if(v==='e'){if(tras){rabo();Q('cue2')}else rabo()}
  if(k.fl&&v!=='e')E(X+(v==='d'?3:0),33+u,7,4,'#fff');
  if(v==='e')Q('cue');
  // cabeza
  const o=v==='d'?[[[12,18],[12,3],[21,12]],[[24,12],[32,4],[32,17]]]:[[[9,20],[10,4],[19,12]],[[35,20],[34,4],[25,12]]],yy=p=>p.map(([a,b])=>[a,b+u]);
  o.forEach((p,i)=>{P(yy(p),k.m&&i?k.m:k.b)});if(v==='f'){P(yy([[11,16],[12,8],[17,13]]),'#ff8fa8');P(yy([[33,16],[32,8],[27,13]]),'#ff8fa8')}if(v==='d')P(yy([[27,13],[31,8],[31,15]]),'#ff8fa8');
  E(X,22+u,v==='d'?12.5:13,10,k.b);if(k.fl)for(const q of v==='d'?[9]:[8,34])for(const j of[21,25])R(q,j+u,3,2,k.b);
  E(v==='d'?18:17,16+u,5,2.3,v==='e'?k.b:k.l);if(k.m)E(v==='d'?14:29,17+u,5,4,k.m);
  if(k.t){const c=v==='d'?24:X;R(c-.5,13+u,2,v==='e'?8:4,k.t);R(c-5,14+u,2,v==='e'?6:3,k.t);R(c+4,14+u,2,v==='e'?6:3,k.t);if(v!=='d')R(10,24+u,3,1,k.t);R(v==='d'?11:32,24+u,3,1,k.t)}
  if(v!=='e'){if(k.c)E(v==='d'?31:X,27+u,v==='d'?4:6,3.500,'#fff');if(ROPA[L.cara]?.bajo)Q('cara');
   (v==='f'?[15,27]:[29]).forEach((x,i)=>{const y=20+u,neg=k.b==='#2c2446'||k.b==='#3a2a36';if(k.g&&(v==='f'?i:tuerta)){R(x,y+3,4,1,k.w);px(x-1,y+2,k.w);return}
    if(ojos){const h=ojos==='feliz',c=neg?k.e:NE;R(x-1,y+(h?3:2),1,2,c);R(x,y+(h?2:4),3,1,c);R(x+3,y+(h?3:2),1,2,c);return}
    R(x,y,4,6,k.e);R(x+1,y,2,6,'#0a0a18');px(x+2,y+1,'#fff')});
   const n=v==='d'?33:X;R(n-1,26+u,3,1,'#ff7a90');px(n,27+u,'#ff7a90');if(v==='f'){R(n-3,28+u,3,1,k.c?NE:k.w);R(n+1,28+u,3,1,k.c?NE:k.w);R(6,25+u,4,1,k.w);R(35,25+u,4,1,k.w);R(7,28+u,3,1,k.w);R(35,28+u,3,1,k.w)}else{R(n-3,28+u,4,1,k.c?NE:k.w);R(24,26+u,4,1,k.w);R(24,29+u,4,1,k.w)}
   Q('cue');if(!ROPA[L.cara]?.bajo)Q('cara')}else Q('cara');
  Q('cab')
 },'#0b0722',W,H)}

const lienzo=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const sobre=(c,f)=>{const a=T;T=c.getContext('2d');try{f()}finally{T=a}return c};
// Una postura en un lienzo suelto
const foto=(g,v='f',paso=0,ojos='',cola=0,c)=>{c??=lienzo(W,H);c.getContext('2d').clearRect(0,0,W,H);const o=v==='i';if(!o)return sobre(c,()=>pinta(g,v,paso,ojos,cola));const t=sobre(lienzo(W,H),()=>pinta(g,'d',paso,ojos,cola,1)),q=c.getContext('2d');q.save();q.scale(-1,1);q.drawImage(t,-W,0);q.restore();return c};
/* Hoja completa para PixiJS: filas f,e,d,i · columnas: 4 pasos, 2 de cola, cerrados, feliz */
const VISTAS=['f','e','d','i'],COLS=8;
const hoja=g=>{const c=lienzo(W*COLS,H*4),q=c.getContext('2d');VISTAS.forEach((v,j)=>{for(let i=0;i<COLS;i++)q.drawImage(i<4?foto(g,v,i,'',i*.8):i<6?foto(g,v,0,'',i===4?1.5:-1.500):foto(g,v,0,i===6?'cerrados':'feliz',0),i*W,j*H)});return c};
const dibujo=(n,c)=>sobre(lienzo(9,9),()=>RAS[n](c||ROPA[n].c[0]));
return{letras:s=>[...s.toUpperCase()].filter(c=>F[c]).join('').trim(),W,H,RAZA,ROPA,PELO,MARCA,OJOS,VISTAS,COLS,foto,hoja,dibujo,raza,sobre,lienzo,
 nombre:g=>g.nombre?.trim()||RAZA[g.de]?.n||'Gato'}})();
