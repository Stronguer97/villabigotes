/* Dibujitos de píxeles propios de la ciudad, con los trazos de pixel.js y el estilo de dibujos.js */
window.Iconos=(()=>{
const{lienzo,sobre}=Gatos,G=(f,w=28,h=28,b='#1a0c34')=>sobre(lienzo(w,h),()=>layer(f,b,w,h));
// Banda de alcalde: prenda nueva, con el nombre del juego delante
Gatos.ROPA.ciudad_banda={t:'cue2',n:'Banda de alcalde',f(v,y){if(v==='e'){for(let i=0;i<9;i++)R(28-i*1.4,y+21+i*1.2,3,2,'#e8305a');return}for(let i=0;i<10;i++){const x=v==='d'?18+i:15+i*1.5;R(x,y+21+i*1.2,3,3,'#e8305a');R(x+1,y+22+i*1.2,1,1,'#ffd23f')}}};
Gatos.ROPA.ciudad_casco={t:'cab',n:'Casco de obra',f(v,y){E(X_,y+1,11,7,'#ffd23f');R(X_-11,y+2,23,3,'#ffd23f');R(X_-1,y-6,3,8,'#fff6c0');R(X_-13,y+4,v==='d'?30:27,2,'#c8701e')}};
const X_=22;
const I={
 carta:()=>G(()=>{R(3,7,22,15,'#fff4e0');P([[3,7],[25,7],[14,17]],'#e0c8a8');for(let i=0;i<10;i++){px(4+i,8+i*.9,'#a08868');px(24-i,8+i*.9,'#a08868')}E(14,17,3,3,'#e8305a')}),
 perito:()=>G(()=>{R(5,3,18,22,'#c07e4c');R(7,6,14,17,'#fff4e0');R(10,2,8,4,'#a8b0d8');for(const y of[10,14,18]){R(9,y,2,2,'#e8305a');R(13,y,6,1,'#7a5a40')}}),
 pez:()=>Dibujos.simbolo('sardina'),
 lata:()=>G(()=>{E(14,21,10,3.5,'#b81c3c');R(4,9,21,13,'#e8305a');E(14,9,10,3.5,'#c8d0e8');E(14,9,7.5,2.2,'#8f98c0');R(4,13,21,5,'#ffe98a');R(9,14,8,3,'#2f7f9c');R(17,14,2,3,'#2f7f9c');R(6,11,2,11,'#ff8fa8')}),
 mad:()=>G(()=>{for(const[y,x]of[[17,2],[11,5],[5,3]]){R(x,y,21,5,'#c07e4c');R(x,y,21,1,'#e8b078');R(x+6,y+2,9,1,'#8a5232');R(x+18,y,3,5,'#e8c090');R(x+19,y+2,1,1,'#8a5232')}}),
 // El bigote no tiene símbolo propio: en los avisos se dibuja la hucha
 big:()=>G(()=>{E(14,16,10,8,'#ff8fb4');E(11,12,5,2.5,'#ffc0d4');P([[5,14],[5,4],[12,9]],'#ff8fb4');P([[23,14],[23,4],[16,9]],'#ff8fb4');R(11,7,7,2,'#5a1030');R(8,14,2,4,'#120a28');R(18,14,2,4,'#120a28');R(13,18,3,2,'#e0407a');R(7,23,4,3,'#e06a94');R(17,23,4,3,'#e06a94')}),
 cafe:()=>G(()=>{R(5,11,15,12,'#fff4e0');R(7,12,11,3,'#6a3a20');E(21,16,4,4,'#fff4e0');E(21,16,2,2,'#1a0c34');R(3,23,20,2,'#c8b8e0');for(let i=0;i<6;i++){px(9+(i%2),8-i,'#d8d0f0');px(14+((i+1)%2),8-i,'#d8d0f0')}}),
 gorra:()=>G(()=>{E(13,14,10,8,'#3f7a5a');R(3,14,21,4,'#3f7a5a');R(14,17,12,3,'#2a5a40');R(5,13,16,2,'#5a9a78');R(11,5,4,2,'#ffe98a')}),
 nota:()=>G(()=>{P([[5,4],[23,3],[24,24],[6,25]],'#ffe9a8');for(const y of[9,13,17])R(9,y,11,1,'#7a5a40');R(9,21,6,1,'#7a5a40');R(12,2,5,3,'#e8305a')}),
 billete:()=>G(()=>{P([[2,9],[25,7],[26,20],[3,22]],'#8ae0d8');R(5,11,6,8,'#2f7f9c');for(const y of[11,14,17])R(14,y,9,1,'#1a5a68')}),
 bolsa:()=>G(()=>{E(14,18,9,7,'#b08050');P([[9,12],[19,12],[22,5],[6,5]],'#b08050');R(9,11,11,2,'#e8305a');E(14,18,3,3,'#ffd23f');R(13,16,2,5,'#c8701e')}),
 mas:()=>G(()=>{R(11,4,6,20,'#fff');R(4,11,20,6,'#fff')}),
 flecha:()=>G(()=>{R(10,2,9,11,'#ffd23f');P([[3,13],[25,13],[14,26]],'#ffd23f');R(11,3,2,10,'#fff6c0')}),
 brillo:()=>G(()=>{R(12,3,4,22,'#ffe98a');R(3,12,22,4,'#ffe98a');R(9,9,10,10,'#ffe98a');R(12,12,4,4,'#fff')}),
 martillo:()=>G(()=>{for(let i=0;i<15;i++)R(6+i,22-i,4,3,'#c07e4c');P([[10,5],[16,2],[26,12],[21,17]],'#a8b0d8');R(15,4,2,2,'#e8ecff')}),
 rueda:()=>G(()=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;R(12+Math.cos(a)*9,12+Math.sin(a)*9,5,5,'#fff')}E(14,14,8,8,'#fff');E(14,14,3.5,3.5,'#3a2c78')},28,28,'#0000'),
 son:()=>G(()=>{R(3,10,6,8,'#fff');P([[8,10],[16,3],[16,25],[8,18]],'#fff');R(19,10,2,8,'#fff');R(23,7,2,14,'#fff')},28,28,'#0000'),
 mudo:()=>G(()=>{R(3,10,6,8,'#8a7cc0');P([[8,10],[16,3],[16,25],[8,18]],'#8a7cc0');for(let i=0;i<7;i++){R(18+i,10+i,2,2,'#ff8fa8');R(24-i,10+i,2,2,'#ff8fa8')}},28,28,'#0000')
};
const hechos={},da=n=>hechos[n]??=I[n](),url=n=>hechos['u'+n]??=da(n).toDataURL();
const img=(n,z=28,c='')=>`<img class="ic ${c}" src="${url(n)}" width="${z}" height="${z}" alt="">`;
const cara=(g,z=48,ojos='')=>{const c=lienzo(32,32),h=g.lleva?.cab;c.getContext('2d').drawImage(Gatos.foto(g,'f',0,ojos),-6,h==='chistera'?0:h?-2:-4);return`<img class="cara" src="${c.toDataURL()}" width="${z}" height="${z}" alt="">`};
return{da,url,img,cara}})();
