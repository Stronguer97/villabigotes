/* Símbolos de 28x28, monedas y la tarjeta. Usa los trazos de pixel.js. */
window.Dibujos=(()=>{
const{lienzo,sobre}=Gatos,G28=f=>()=>layer(f,'#1a0c34',28,28),con=k=>()=>{const l=lienzo(34,34);sobre(l,()=>cara(3,3,k));T.drawImage(l,-3,-2)};
const SIMBOLO={
 levi:['Levi, comodín',con(LEVI)],nobara:['Nobara',con(NOB)],lumiere:['Lumiere',con(LUMI)],isa:['Isa',con(ISA)],nami:['Nami',con(NAMI)],
 sardina:['Sardina',G28(()=>{P([[19,14],[27,7],[25,14],[27,21]],'#2f7f9c');E(12,14,10.5,6,'#58b0cb');for(let x=2;x<22;x++){const h=6*Math.sqrt(Math.max(0,1-((x-12)/10.5)**2));R(x,14,1,h,'#d5eef2')}P([[10,9],[17,4],[18,10]],'#2f7f9c');R(9,10,1,8,'#2f7f9c');for(const[x,y]of[[13,12],[16,14],[13,16]])R(x,y,2,1,'#2f7f9c');R(4,11,3,3,'#fff');R(5,12,2,2,'#0a0a18')})],
 ovillo:['Ovillo',G28(()=>{E(13,14,11,11,'#e02b6a');for(let y=3;y<26;y++)for(let x=2;x<25;x++)if(Math.hypot(x-13,y-14)<10.5){if((x+y)%6===0&&x+y<28)px(x,y,'#ff9ac0');if((x-y+40)%6===0&&x+y>=28)px(x,y,'#98103b')}for(let i=0;i<9;i++)R(17+i,24+Math.round(Math.sin(i/2)),1,2,'#98103b')})],
 raton:['Ratón',G28(()=>{for(let i=0;i<9;i++)R(21+Math.min(i,5),18-i,2,2,'#e87a90');E(13,17,10.5,7,'#9a94b8');P([[1,19],[10,11],[10,23]],'#9a94b8');E(10,9,4,4,'#9a94b8');E(10,9,2.3,2.3,'#ffb0c0');E(16,9,3.5,3.5,'#8780a8');R(6,14,2,3,'#0a0a18');px(7,14,'#fff');R(0,18,2,2,'#ff5a8a');R(6,23,12,1,'#6a6490')})],
 siete:['Siete',G28(()=>{P([[4,3],[24,3],[24,9],[15,25],[7,25],[16,10],[4,10]],'#e02b3c');R(5,4,18,1,'#ff9c9c')})],
 cerezas:['Cerezas',G28(()=>{for(let i=0;i<14;i++){px(16-i*.6,4+i,'#5aa040');R(16+i*.35,4+i,1,1,'#5aa040')}P([[16,4],[26,2],[22,8]],'#4fb84f');E(8,20,6,6,'#d5162f');E(20,20,6,6,'#d5162f');R(5,17,2,2,'#ffb3b3');R(17,17,2,2,'#ffb3b3')})],
 corona:['Corona',G28(()=>{P([[3,8],[9,15],[14,5],[19,15],[25,8],[23,23],[5,23]],'#ffd23f');R(5,21,18,2,'#c8741e');R(8,17,2,2,'#ff3b5c');R(13,17,2,2,'#4fe3ec');R(18,17,2,2,'#ff3b5c')})],
 huella:['Huella',G28(()=>{E(14,18,7,6,'#ff9ac0');E(5,12,2.500,3.5,'#ff9ac0');E(10,6,2.5,3.5,'#ff9ac0');E(18,6,2.500,3.5,'#ff9ac0');E(23,12,2.5,3.5,'#ff9ac0')})],
 corazon:['Corazón',G28(()=>{E(9,10,6,6,'#ff3b6c');E(19,10,6,6,'#ff3b6c');P([[3,12],[25,12],[14,25]],'#ff3b6c');R(6,7,3,2,'#ffc0d0')})],
 luna:['Luna',G28(()=>{for(let y=2;y<27;y++)for(let x=2;x<27;x++)if(Math.hypot(x-13,y-14)<11&&Math.hypot(x-18,y-11)>9)px(x,y,'#ffe98a')})]};
// La fruta de Bar Paco y los tubos de Neón van aparte: no salen ni en la garra ni en las tarjetas
const FRUTA={siete:SIMBOLO.siete,bar:['BAR',G28(()=>{for(const y of[2,11,20]){R(2,y,24,7,'#0b0722');R(3,y+1,22,5,'#e8305a')}word('BAR',5,11,1,'#fff');R(5,4,18,1,'#ffb3c0');R(5,22,18,1,'#ffb3c0')})],
 campana:['Campana',G28(()=>{E(14,11,8,8,'#ffd23f');P([[6,11],[22,11],[25,21],[3,21]],'#ffd23f');R(2,20,24,3,'#e8a020');E(14,24,3,2.5,'#c8741e');R(9,7,2,9,'#fff6c0');R(12,2,4,2,'#c8741e')})],
 sandia:['Sandía',G28(()=>{for(let y=6;y<25;y++)for(let x=1;x<27;x++){const d=Math.hypot(x-14,y-6);if(d<13)px(x,y,d>11.5?'#1f7a3a':d>9.8?'#c8f0a0':'#e8304a')}for(const[x,y]of[[8,9],[14,8],[20,9],[11,13],[17,13],[14,16]])R(x,y,1,2,'#2a0c14')})],
 uvas:['Uvas',G28(()=>{for(const[x,y]of[[7,10],[14,9],[21,10],[10,15],[18,15],[14,20],[14,14]]){E(x,y,4,4,'#8a3ad0');R(x-2,y-2,2,2,'#d8a8ff')}R(13,1,2,5,'#6a4a20');P([[15,4],[23,1],[21,7]],'#4fb84f')})],
 naranja:['Naranja',G28(()=>{E(14,15,11,11,'#ff8a1a');E(13,14,9,9,'#ffa03a');for(const[x,y]of[[10,18],[16,20],[19,14],[14,11]])px(x,y,'#e06a08');R(7,9,4,2,'#ffe0b0');P([[14,5],[22,1],[20,7]],'#4fb84f')})],
 limon:['Limón',G28(()=>{E(14,14,11,8.5,'#ffe03a');E(3,14,2.5,2.5,'#ffe03a');E(25,14,2.5,2.5,'#ffe03a');E(13,13,8,5.5,'#fff06a');R(7,9,5,2,'#fffbd0');for(const[x,y]of[[12,18],[17,17],[19,12]])px(x,y,'#d8a818')})],
 cerezas:SIMBOLO.cerezas};
const tubo=(c,l,extra)=>()=>{const v=(k,g)=>{for(const p of l)for(let i=0;i<p.length-1;i++){const[a,b]=p[i],[x,y]=p[i+1],n=Math.max(1,Math.ceil(Math.hypot(x-a,y-b)*1.5));for(let j=0;j<=n;j++)R(Math.round(a+(x-a)*j/n)-g,Math.round(b+(y-b)*j/n)-g,1+g*2,1+g*2,k)}};v(c+'38',2);v(c,1);v('#ffffff',0);extra?.()},arco=(x,y,r,a=0,b=6.29,s=1)=>Array.from({length:19},(_,i)=>{const t=a+(b-a)*i/18;return[x+Math.cos(t)*r,y+Math.sin(t)*r*s]});
const TUBO={gato:['Gato, comodín',tubo('#ffe04a',[[[5,12],[5,4],[10,8],[18,8],[23,4],[23,12],[23,18],[19,23],[9,23],[5,18],[5,12]],[[10,13],[10,16]],[[18,13],[18,16]],[[13,19],[15,19]]])],
 rayo:['Rayo, tiradas gratis',tubo('#fff04a',[[[17,3],[7,15],[13,15],[10,25],[21,12],[15,12],[17,3]]])],
 diamante:['Diamante',tubo('#5ad8ff',[[[8,5],[20,5],[25,11],[14,24],[3,11],[8,5]],[[3,11],[25,11]],[[10,11],[14,23],[18,11]]])],
 corazon:['Corazón',tubo('#ff3a7a',[[[14,24],[4,14],[4,8],[8,5],[12,6],[14,10],[16,6],[20,5],[24,8],[24,14],[14,24]]])],
 luna:['Luna',tubo('#c88aff',[[...arco(13,14,10,-1.0,-5.2)],[[18.4,5.5],[13,10],[12,15],[14,19],[17.8,22.8]]])],
 copa:['Copa',tubo('#4affb0',[[[4,5],[24,5],[14,16],[4,5]],[[14,16],[14,24]],[[9,24],[19,24]],[[17,9],[22,2]]])],
 pez:['Pez',tubo('#ff9a3a',[arco(11,14,8,0,6.29,.7),[[19,14],[25,8],[25,20],[19,14]],[[7,12],[7,13]]])],
 nota:['Nota',tubo('#ff7ae0',[arco(8,21,3,0,6.29,.8),arco(20,18,3,0,6.29,.8),[[11,20],[11,6],[23,3],[23,17]]])],
 cereza:['Cereza',tubo('#ff5a5a',[arco(8,20,4.5),arco(20,20,4.5),[[9,15],[16,4],[20,15]],[[16,4],[23,5]]])]};
const PACO=['siete','bar','campana','sandia','uvas','naranja','limon','cerezas'],NEON=['gato','rayo','diamante','corazon','luna','copa','pez','nota','cereza'];
const fruta=n=>sobre(lienzo(28,28),()=>FRUTA[n][1]()),neon=n=>sobre(lienzo(28,28),()=>TUBO[n][1]());
const SLOT=['levi','nobara','lumiere','isa','nami','sardina','ovillo','raton'];
const simbolo=n=>sobre(lienzo(28,28),()=>SIMBOLO[n][1]());
// Las fichas de cada estilo están en tienda.js
const ficha=(c='#e8305a',e=Tienda.puesto('fic'))=>sobre(lienzo(15,15),()=>layer(()=>Tienda.FICHA[e].f(c),'#0b0722',15,15));
const chapa=()=>sobre(lienzo(15,15),()=>layer(()=>{for(let i=0;i<10;i++)px(7+Math.round(Math.cos(i*.628)*6),7+Math.round(Math.sin(i*.628)*6),'#c8741e');E(7,7,5,5,'#ffd23f');E(7,8,2,1.5,'#8a4a10');px(5,6,'#8a4a10');px(7,5,'#8a4a10');px(9,6,'#8a4a10')},'#0b0722',15,15));
// Ficha vista de lado para los montones
const canto=(c,e=Tienda.puesto('fic'))=>sobre(lienzo(34,12),()=>{const[k,m,t]=Tienda.FICHA[e].l(c);layer(()=>{E(16.5,5,15,3.6,k);R(2,5,30,4,k);E(16.5,8,15,2.6,k);for(const x of[5,13,20,28])R(x,7,3,3,m);E(16.5,4,9,1.8,t);E(16.5,4,7,1.2,k)},'#0b0722',34,12)});

/* ---------- Tarjeta de 150x90 ---------- */
const FONDO=[['#0d4b54','Petróleo'],['#98103b','Frambuesa'],['#241d32','Negro'],['#5b2f86','Morado'],['#1a6b42','Verde'],['#c8541a','Naranja'],['#1f4fa8','Azul'],['#e8709a','Rosa'],['#c89a2a','Dorado'],['#c8d0e8','Plata'],['#ffffff','Blanco'],['#7af0ff','Celeste'],['#c8f060','Lima'],['#ff4f5a','Coral'],['#7a4a30','Chocolate']];
const TINTA=[['#ffffff','Blanco'],['#ffd23f','Oro'],['#ffb0d0','Rosa'],['#7af0ff','Neón'],['#1a1030','Negro']];
const DIBUJO=[['liso','Lisa'],['degradado','Degradado'],['rayas','Rayas'],['rombos','Rombos'],['lunares','Lunares'],['huellas','Huellas'],['estrellas','Estrellas'],['olas','Olas'],['ciudad','Ciudad'],['holo','Holográfica'],['damero','Damero'],['corazones','Corazones'],['atardecer','Atardecer'],['circuito','Circuito'],['camuflaje','Camuflaje']];
const MARCO=[['','Sin marco'],['#ffd23f','Oro'],['#dfe4fa','Plata'],['#ff4f8b','Neón rosa'],['#4fe3ec','Neón azul']],PINTA=['','#ffffff','#0b0722','#ff3b5c','#ffd23f','#5cf08a','#4fb8f0','#a24bff','#ff9ac0','#ff8a3a','#8a4a24','#8a86a8'];
const CHIP=[['#ffd23f','Dorado'],['#dfe4fa','Plateado'],['#ff9ac0','Rosa']];
const pat={liso(){},degradado(a,b){grad(0,0,150,90,[a,b])},rayas(a,b){for(let y=0;y<90;y++)for(let x=0;x<150;x++)if((x+y)%22<9)px(x,y,b)},
 rombos(a,b){for(let y=0;y<90;y++)for(let x=0;x<150;x++){const d=Math.abs(x%24-12)+Math.abs(y%24-12);if(d===11||d<3)px(x,y,b)}},lunares(a,b){for(let j=0;j<6;j++)for(let i=0;i<9;i++)E(i*18+(j%2)*9,j*17+4,4,4,b)},
 huellas(a,b){for(let j=0;j<4;j++)for(let i=0;i<6;i++){const x=i*28+(j%2)*14,y=j*24+10;E(x,y+3,4,3,b);E(x-5,y-1,1.5,2,b);E(x-2,y-4,1.5,2,b);E(x+2,y-4,1.500,2,b);E(x+5,y-1,1.5,2,b)}},
 estrellas(a,b){let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<46;i++){const x=r()*150|0,y=r()*90|0;px(x,y,b);if(i%3===0){R(x-2,y,5,1,b);R(x,y-2,1,5,b)}}},
 olas(a,b){for(let x=0;x<150;x++)for(let j=0;j<4;j++){const y=30+j*17+Math.sin(x/11+j*1.4)*5;R(x,y,1,j===3?40:4,b)}},
 ciudad(a,b){let s=4;const r=()=>(s=s*16807%2147483647)/2147483647;E(122,20,9,9,'#ffe98a');for(let x=0;x<150;x+=13){const h=22+r()*34|0;R(x,90-h,12,h,b);for(let y=93-h;y<88;y+=5)for(let i=2;i<10;i+=4)if(r()>.45)R(x+i,y,2,2,'#ffd23f')}},
 damero(a,b){for(let y=0;y<90;y+=10)for(let x=0;x<150;x+=10)if((x+y)/10%2)R(x,y,10,10,b)},corazones(a,b){for(let j=0;j<5;j++)for(let i=0;i<8;i++){const x=i*20+(j%2)*10,y=j*20+6;E(x-2,y,2.5,2.5,b);E(x+3,y,2.5,2.5,b);P([[x-5,y+1],[x+6,y+1],[x+.5,y+7]],b)}},
 atardecer(a,b){grad(0,0,150,62,['#3a1670','#a83a90','#ff7a5a','#ffd23f']);E(75,56,20,20,'#fff0a0');R(0,62,150,28,b);for(let y=64;y<90;y+=4)R(75-(90-y),y,(90-y)*2,1,'#fff0a0')},
 circuito(a,b){let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<26;i++){let x=r()*150|0,y=r()*90|0;for(let j=0;j<4;j++){const d=6+r()*20|0;if(j%2){R(x,y,1,d,b);y+=d}else{R(x,y,d,1,b);x+=d}}R(x-1,y-1,3,3,b)}},
 camuflaje(a,b){let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<34;i++)E(r()*150,r()*90,5+r()*11,3+r()*7,i%3?b:'#00000055')},
 holo(){const c=['#ff9ad8','#c8a4ff','#9ad0ff','#9affd8','#fff0a0','#ffb8a0'];for(let y=0;y<90;y++)for(let x=0;x<150;x++){const v=(x*.6+y+Math.sin(y/9)*9)/18,i=Math.floor(v);px(x,y,c[((v-i)*16>B[(x&3)+(y&3)*4]?i+1:i)%6])}}};
const letra=(t,x,y,c,o={})=>{const l=lienzo(170,30),q=l.getContext('2d',{willReadFrequently:true});q.font='18.6667px "Jersey 10"';q.textBaseline='alphabetic';q.fillText(t,2,20);const d=q.getImageData(0,0,170,30).data,w=Math.min(168,Math.ceil(q.measureText(t).width)),dx=o.der?x-w:x;for(let j=0;j<30;j++)for(let i=0;i<170;i++)if(d[(j*170+i)*4+3]>110)px(dx+i-2,y+j-20,c)};
const luz=c=>parseInt(c.slice(1,3),16)*.3+parseInt(c.slice(3,5),16)*.6+parseInt(c.slice(5),16)*.1;
const tarjeta=(k,c)=>{c??=lienzo(150,90);if(c.width!==150||c.height!==90){c.width=150;c.height=90}c.getContext('2d').clearRect(0,0,150,90);return sobre(c,()=>{
 const f=lienzo(150,90);sobre(f,()=>{R(0,0,150,90,k.col);pat[k.pat]?.(k.col,k.col2);
  // letras con sombra para que se lean sobre cualquier dibujo
  const clara=luz(k.tinta)>120,s=clara?'#0b0722':'#ffffff',t=(a,x,y,o)=>{for(const[i,j]of[[-1,0],[1,0],[0,-1],[0,1],[1,1]])letra(a,x+i,y+j,s,o);letra(a,x,y,k.tinta,o)};
  const v=k.ver||{},z=56*(k.tam||1);T.imageSmoothingEnabled=false;if(SIMBOLO[k.pic])T.drawImage(simbolo(k.pic),116-z/2,48-z/2,z,z);
  if(v.chip)layer(()=>{R(9,27,19,14,k.chip);R(10,26,17,16,k.chip);R(9,33,6,1,'#0b0722');R(22,33,6,1,'#0b0722');R(15,27,1,14,'#0b0722');R(21,27,1,14,'#0b0722')},'#0b0722',150,90);
  if(k.dib)for(let i=0;i<3375;i++){const c=PINTA[parseInt(k.dib[i],16)];if(c)R(i%75*2,(i/75|0)*2,2,2,c)}
  for(const p of k.peg||[])if(SIMBOLO[p.s]){const w=28*p.z;T.drawImage(simbolo(p.s),Math.round(p.x-w/2),Math.round(p.y-w/2),w,w)}
  if(v.banco)t(k.banco||'Banco Miau',9,17);if(v.num)t((k.num||'').replace(/(.{4})(?=.)/g,'$1 '),9,59);if(v.name)t(k.name||'Don Sin Blanca',9,78);
  if(k.marco){for(const[i,c]of[[0,k.marco],[1,k.marco],[2,'#0b0722']]){R(i,i,150-2*i,1,c);R(i,89-i,150-2*i,1,c);R(i,i,1,90-2*i,c);R(149-i,i,1,90-2*i,c)}}
  R(1,0,148,1,'#ffffff66');R(0,1,1,88,'#ffffff44');R(1,89,148,1,'#00000066');R(149,1,1,88,'#00000055')});
 T.drawImage(f,0,0);for(const[x,y]of[[0,0],[148,0],[0,88],[148,88]])T.clearRect(x,y,2,2);T.fillStyle='#ffffff66';})};
return{FRUTA,TUBO,PACO,NEON,fruta,neon,SIMBOLO,SLOT,simbolo,ficha,chapa,canto,tarjeta,FONDO,TINTA,DIBUJO,CHIP,MARCO,PINTA}})();
