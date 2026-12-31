/* Interiores: una habitación de 6x6 m sin techo ni paredes delanteras, para cada edificio y nivel.
   Quien trabaja se pone detrás del mostrador (-.4,-2.2) o de la mesa lateral (-2.2,1), por eso esos muebles van en una capa aparte. */
import * as THREE from './node_modules/three/build/three.module.js';
import{Pieza,mat,liso,r,rnd,semilla,ladrillo,tablas,chapa,yeso,azulejo,ven,luzp,cam,cv,luces}from './dibuja.js';
const D=2,Z=1.6,W=420,H=400,k=1;
const suelo=(a,b)=>(c,e,W,H)=>{r(c,0,0,W,H,a);for(let y=0;y<H;y+=12)for(let x=0;x<W;x+=12)if((x+y)/12%2)r(c,x,y,12,12,b)};
const tarima=(a,b,l)=>(c,e,W,H)=>tablas(a,b,l)(c,W,H);
class Sala extends Pieza{
 del(f){const n=this.g.children.length;f();this.g.children.slice(n).forEach(q=>q.userData.del=1)}
 // Fondo: suelo, pared del fondo y pared izquierda, con lo que se pinte en ellas
 base(piso,muro,zoc,fondo,izq){const P=(f)=>mat(6,3.2,(c,e,W,H)=>{muro(c,W,H);r(c,0,H-6,W,6,zoc);r(c,0,0,W,2,zoc);f?.(c,e,W,H)}),o=liso('#1a1040');this.box(6,.2,6,0,-.2,0,mat(6,6,piso));this.box(6.2,3.2,.2,.1,0,-3.1,[o,o,liso(zoc),o,P(fondo),o]);this.box(.2,3.2,6.2,-3.1,0,.1,[P(izq),o,liso(zoc),o,o,o])}
 mostrador(x,z,w,d,h,k,t){this.box(w,h,d,x,0,z,typeof k==='string'?mat(w,h,(c,e,W,H)=>{tablas(k,k,'#00000040')(c,W,H);r(c,0,H-3,W,3,'#00000050')}):k);this.box(w+.12,.1,d+.12,x,h,z,t)}
 estante(x,y,w,n,f){this.box(w,.07,.4,x,y,-2.8,'#8a5a3c');for(let i=0;i<n;i++)f(x-w/2+(i+.5)*w/n,y+.07,-2.8,i)}
 estanteI(z,y,w,n,f){this.box(.4,.07,w,-2.8,y,z,'#8a5a3c');for(let i=0;i<n;i++)f(-2.8,y+.07,z-w/2+(i+.5)*w/n,i)}
 botella(x,y,z,k='#f4f6ff',t='#e8305a',s=1){this.cil(.08*s,.1*s,.3*s,x,y,z,k,8);this.cil(.04*s,.06*s,.12*s,x,y+.3*s,z,t,8)}
 lampara(x,z,k='#ffd88a',y=2.5){this.box(.03,3.2-y,.03,x,y,z,'#1a1040');this.cil(.12,.3,.22,x,y-.15,z,'#e8305a',12);this.box(.14,.1,.14,x,y-.2,z,liso('#fff4d0','#ffe9b0'));this.luz(x,y-.4,z,k,14,7)}
 taburete(x,z,k='#e8305a'){this.cil(.05,.05,.5,x,0,z,'#a8b0d8',8);this.cil(.22,.22,.1,x,.5,z,k,12)}
 cuadro(x,y,w,h,f){this.box(w,h,.08,x,y,-2.95,mat(w,h,(c,e,W,H)=>{r(c,0,0,W,H,'#c8901e');r(c,1,1,W-2,H-2,'#120a34');f(c,e,W,H)}))}
 ovillo(x,y,z,s,k){const q=new THREE.Mesh(new THREE.SphereGeometry(s,14,10),mat(3,1.5,(c,e,W,H)=>{r(c,0,0,W,H,k);for(let i=0;i<W;i+=4)for(let y=0;y<H;y++)r(c,(i+y*.7)%W,y,1,1,'#00000040');for(let i=0;i<W;i+=9)for(let y=0;y<H;y++)r(c,(i+W-y*.9)%W,y,1,1,'#ffffff60')}));q.position.set(x,y+s,z);q.rotation.set(.4,.7,.3);q.castShadow=true;this.g.add(q)}
 lata(x,y,z,s=1){this.cil(.13*s,.13*s,.2*s,x,y,z,'#e8305a',12);this.cil(.135*s,.135*s,.03,x,y+.2*s,z,'#e8ecff',12)}
 alfombra(x,z,w,d,a,b){this.box(w,.03,d,x,0,z,mat(w,d,(c,e,W,H)=>{r(c,0,0,W,H,a);r(c,2,2,W-4,H-4,b);r(c,4,4,W-8,H-8,a)}))}
 tubo(x,y,z,w,k,eje='x'){this.box(eje==='x'?w:.08,eje==='y'?w:.08,eje==='z'?w:.08,x,y,z,liso('#fff',k));this.luz(x+(eje==='x'?0:.5),y,z+.5,k,5,3.5)}
}
const gatito=(c,x,y,k)=>{r(c,x,y+2,9,6,k);r(c,x,y,2,2,k);r(c,x+7,y,2,2,k);r(c,x+2,y+4,1,2,'#0a0a18');r(c,x+6,y+4,1,2,'#0a0a18')},reloj=(c,e,x,y)=>{for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const q=Math.hypot(i,j);if(q<6.4)r(c,x+i,y+j,1,1,q>5?'#5a48a8':'#fff6d8')}r(c,x,y-4,1,5,'#120a28');r(c,x,y,4,1,'#120a28')};
const letras=(c,e,s,x,y,z,k)=>{let o=T;T=c;word(s,x,y,z,k);T=e;word(s,x,y,z,k);T=o};
const VK='#ffc860';
export const SALAS={
 ayto(p,l){p.base(suelo('#6a5ab0','#5a4aa0'),yeso('#3c5a8c','#466698','#324c78'),'#c8901e',(c,e)=>{ven(c,e,70,12,14,20,1,'#6a8ad8');reloj(c,e,50,14)},(c,e)=>ven(c,e,20,12,14,20,1,'#6a8ad8'));p.alfombra(.9,1,3,3,'#a81c40','#ffd23f');
  p.del(()=>{p.mostrador(-.4,-1.4,2.4,.7,.85,'#8a4a34','#c88a50');for(let i=0;i<3+l*2;i++)p.box(.4,.04,.3,-1.2,.95+i*.045,-1.35,i%3?'#fff4dc':'#e8d8b8').rotation.y=i*.2;p.box(.14,.2,.14,.1,.95,-1.3,'#e8963c');p.box(.24,.07,.18,.1,.95,-1.3,'#e8305a')});p.lampara(.9,.4);
  p.cuadro(-1.2,1.7,.9,.9,(c,e,W,H)=>{gatito(c,3,3,'#f7a850')});for(let i=0;i<l;i++){p.box(.7,1.3,.55,1.3+i*.75,0,-2.65,mat(.7,1.3,(c,e,W,H)=>{r(c,0,0,W,H,'#7a88b8');for(let y=0;y<H;y+=7){r(c,1,y+1,W-2,5,'#9aa8d8');r(c,W/2-1,y+3,3,1,'#2a2148')}}));p.box(.4,.25,.3,1.3+i*.75,1.3,-2.65,'#fff4dc')}
  if(l>1){p.box(.06,2.3,.06,-2.6,0,-2.4,'#ffd23f');p.box(.5,.9,.05,-2.3,1.3,-2.4,'#e8305a');p.maceta(2.6,2.5,1.2);p.cuadro(.1,1.8,.7,.8,(c)=>gatito(c,1,2,'#8a8fb0'))}
  if(l>2){p.del(()=>{p.mostrador(-1.4,1,.7,1.8,.85,'#8a4a34','#c88a50');for(let i=0;i<9;i++)p.box(.3,.04,.4,-1.4,.95+i*.045,.6,'#fff4dc').rotation.y=i*.3;p.box(.16,.3,.16,-1.35,.95,1.4,'#4fe3ec')});p.cil(.3,.42,.9,2.5,0,.2,'#d8cce8',12);p.ovillo(2.5,.9,.2,.28,'#ffd23f')}},
 bar(p,l){p.base(suelo('#5a2c50','#48204a'),ladrillo('#7a3448','#8a4054','#5a2436'),'#c8701e',(c,e)=>{},(c,e)=>{ven(c,e,30,14,18,16,1,'#ff9ac0')});
  for(const y of[1.25,1.85])p.estante(-.5,y,3.4,9,(x,y,z,i)=>i%4===3?p.lata(x,y,z):p.botella(x,y,z,['#f4f6ff','#ffe9b0','#c8e8ff'][i%3],['#e8305a','#4f86d8','#5cf08a'][i%3]));p.box(1.5,.5,.1,-.5,2.5,-2.95,mat(1.5,.5,(c,e,W,H)=>{r(c,0,0,W,H,'#0c1238');letras(c,e,'PACO',1,1,1,'#4fe3ec')}));p.luz(-.5,2.4,-2.2,'#4fe3ec',7,4);
  p.del(()=>{p.mostrador(-.4,-1.4,3.4,.7,.95,'#6a2c34','#d89a5c');for(const x of[-1.4,.2,.9])p.botella(x,1.05,-1.3,'#fff','#fff',.7);p.cil(.12,.14,.5,-.6,1.05,-1.45,'#ffd23f',10);p.box(.3,.08,.08,-.6,1.5,-1.35,'#ffd23f')});for(const x of[-1.5,-.4,.7])p.taburete(x,-.65);p.lampara(-1.2,-.8);p.lampara(.8,-.8);
  p.mesa(2.2,1.4);if(l>1){p.mesa(2.2,-.6);p.mesa(.4,2.3);p.lampara(2,1);p.maceta(2.6,-2.6,1.3)}
  if(l>2){p.box(.6,1.5,1,-2.65,0,1.9,'#a81c40');p.box(.5,.4,.8,-2.6,1.5,1.9,liso('#ffd23f','#c88a20'));p.box(.05,.5,.7,-2.33,.6,1.9,liso('#4fe3ec','#2fa8b8'));p.luz(-1.8,1.4,1.9,'#ff8fb4',8,4);p.del(()=>{p.mostrador(-1.4,.7,.6,1.3,.95,'#6a2c34','#d89a5c');p.botella(-1.4,1.05,.5);p.lata(-1.4,1.05,1)})}},
 rasca(p,l){p.base(tarima('#7a5038','#8a5c40','#5c3a28'),tablas('#8a5a3c','#9a684a','#6a4430'),'#5a3828',(c,e,W,H)=>{for(let i=0;i<5;i++){r(c,52+i*8,10,2,12,'#c88a50');r(c,49+i*8,8,7,4,'#a8b0d8')}},(c,e)=>ven(c,e,26,12,18,16,1));
  p.del(()=>{p.mostrador(-.4,-1.4,2.6,.8,.8,'#a8703c','#d89a5c');const q=p.cil(.45,.45,.05,-.2,.75,-1.4,'#d8dcf4',20);q.rotation.x=1.57;q.position.y=.95;p.box(1.1,.14,.4,-1.1,.9,-1.4,'#e0b078')});p.lampara(-.4,-1);
  for(let i=0;i<2+l;i++)for(let j=0;j<=i&&j<3;j++){const q=p.cil(.22,.22,1.7,2.2,0,-2.4+0,'#a86c40',10);q.rotation.x=1.57;q.position.set(1.7+j*.48+(i%2)*.0,.24+(2-Math.min(2,i))*.42,-2)}
  for(let i=0;i<9*l;i++)p.box(.12,.03,.06,-1+rnd()*3.4,0,-.7+rnd()*2.6,'#f0cc98').rotation.y=rnd()*3;p.cil(.3,.3,1.5,2.4,0,1.9,mat(2,1.5,(c,e,W,H)=>{r(c,0,0,W,H,'#d8b078');for(let y=0;y<H;y+=3)r(c,0,y,W,1,'#a87c48')}),14);p.box(1,.12,1,2.4,1.5,1.9,'#8a54c8');
  if(l>1){for(let i=0;i<5;i++)p.box(1.6,.1,.3,.6,.05+i*.12,2.5,'#c88a50');p.estanteI(1.2,1.7,2,4,(x,y,z,i)=>p.box(.25,.3,.25,x,y,z,['#e8305a','#4f86d8','#ffd23f','#5cf08a'][i]))}
  if(l>2){p.del(()=>{p.mostrador(-1.4,1,.8,1.9,.8,'#a8703c','#d89a5c');p.box(.5,.5,.5,-1.4,.9,.5,'#e8305a');p.box(.2,.7,.2,-1.4,.9,1.3,'#a8b0d8')});p.lampara(-1,1.2)}},
 atunes(p,l){p.base(suelo('#3c5a78','#34506c'),chapa('#4a7a98','#3a6484','#6a9ab8'),'#ffd23f',(c,e)=>{for(let i=0;i<2;i++)ven(c,e,56+i*20,12,12,12,1)},(c,e)=>ven(c,e,30,12,18,12,1));
  p.del(()=>{p.box(3.8,.7,.8,-.3,0,-1.4,mat(3.8,.7,(c,e,W,H)=>{r(c,0,0,W,H,'#3a4a78');for(let x=0;x<W;x+=6)r(c,x,3,3,3,'#8a92c0')}));p.box(3.8,.06,.7,-.3,.7,-1.4,'#1c2444');for(let i=0;i<6;i++)p.lata(-1.9+i*.62,.76,-1.4,1.2)});p.box(.8,1.2,.7,1.2,1.3,-2.5,'#a8b0d8');p.box(.24,1.4,.24,1.2,0,-2.6,'#5a6498');p.lampara(-.8,-.8,'#d8ecff');
  for(let i=0;i<3+l*3;i++){const a=i%4,b=i>>2;p.lata(1.7+a*.32,b*.24,-.2+(b%2)*.1,1.15)}p.cil(.55,.5,.7,-2.4,0,2.3,'#8a5a3c',14);for(let i=0;i<4;i++)p.box(.5,.1,.16,-2.4+Math.cos(i*1.6)*.15,.72,2.3+Math.sin(i*1.6)*.2,'#8ab8e8').rotation.y=i;
  if(l>1){p.cil(.7,.7,1.9,2.2,0,-2.2,'#c8d0e8',18);p.cil(.72,.72,.2,2.2,1.2,-2.2,'#e8305a',18);p.estanteI(-.6,1.8,2,6,(x,y,z)=>p.lata(x,y,z))}
  if(l>2){p.del(()=>{p.mostrador(-1.4,1,.8,1.8,.75,chapa2('#5a6498'),'#a8b0d8');p.box(.5,.9,.5,-1.4,.85,.5,'#e8305a');p.lata(-1.4,.85,1.1,1.3)});p.lampara(-1,1.2,'#d8ecff')}},
 muelle(p,l){p.base(tarima('#6a5a48','#7a6a54','#4a3c30'),tablas('#3c84a0','#4c98b4','#2c6480'),'#c8f0f8',(c,e,W,H)=>{ven(c,e,54,10,30,18,1,'#2450a0')},(c,e)=>{r(c,20,8,26,18,'#fff4dc');r(c,22,10,9,8,'#5cc0e0');r(c,34,12,9,10,'#5cc0e0');r(c,30,19,3,3,'#e8305a')});
  p.del(()=>{p.mostrador(-.4,-1.4,2.6,.8,.8,'#5a7a88','#c8d8d8');for(let i=0;i<2+l;i++)p.box(.55,.1,.18,-1.3+i*.45,.9,-1.4+(i%2)*.1,'#8ab8e8').rotation.y=.3});p.lampara(-.3,-1);
  for(const[x,z]of[[2.4,-2.4],[2.4,-1.5]]){p.cil(.42,.38,.8,x,0,z,'#8a5a3c',14);for(let i=0;i<4;i++)p.box(.4,.09,.15,x+Math.cos(i*1.6)*.12,.8,z+Math.sin(i*1.6)*.15,'#8ab8e8').rotation.y=i}for(let i=0;i<4;i++){const q=p.box(.05,2.3,.05,-2.7,0,-1.2+i*.25,'#c89868');q.rotation.z=.08}
  if(l>1){p.box(1.6,.5,.8,1.9,.0,2.2,'#e8305a');p.box(1.3,.1,.55,1.9,.5,2.2,'#5a3a2c');p.cuadro(-.9,1.8,1.1,.6,(c,e,W,H)=>{r(c,3,4,10,4,'#8ab8e8');r(c,13,3,2,6,'#5a8ac8')})}
  if(l>2){p.del(()=>{p.mostrador(-1.4,1.1,.7,1.7,.8,'#5a7a88','#c8d8d8');p.cil(.25,.25,.1,-1.4,.9,1.4,'#e8305a',14)});p.cil(.5,.5,.14,-2.85,1.7,1.8,'#fff',16).rotation.z=1.57;p.lampara(-1,1.2)}},
 casa(p,l){p.base(tarima('#8a5a48','#9a6854','#6a4236'),yeso('#7a4a98','#8656a4','#6a3e86'),'#ffd8a0',(c,e)=>ven(c,e,60,10,18,18,1,'#4a5ac8'),(c,e)=>ven(c,e,30,10,18,18,1,'#4a5ac8'));p.alfombra(.7,.8,2.8,2.6,'#2f8a78','#ffe98a');
  p.box(2.2,.45,.9,-.4,0,-2.4,'#e8305a');p.box(2.2,.6,.3,-.4,.45,-2.75,'#c81c46');for(const x of[-1.5,.7])p.box(.25,.7,.9,x,0,-2.4,'#c81c46');p.box(.5,.3,.15,-1,.48,-2.5,'#ffd23f');p.lampara(.6,.4);
  p.box(1,.5,.5,2.3,0,-2.5,'#6a4030');p.box(.9,.65,.4,2.3,.5,-2.5,'#2a2148');p.box(.7,.45,.03,2.3,.6,-2.28,liso('#8ae0ff','#4a9ac0'));p.luz(2.1,.9,-1.6,'#8ae0ff',5,3);
  if(l>1){p.del(()=>{p.box(.7,.5,1.6,-2.3,0,1.2,'#a8684a');p.box(.6,.2,1.5,-2.3,.5,1.2,'#eef0ff');p.box(.64,.1,1,-2.3,.66,1.45,'#4f6ad8')});p.maceta(2.6,2.5,1.3);p.cuadro(-1.6,1.9,.6,.7,c=>gatito(c,0,1,'#58b888'))}
  if(l>2){p.box(.6,2.2,1.2,-2.65,0,-1,mat(1.2,2.2,(c,e,W,H)=>{r(c,0,0,W,H,'#8a5a3c');for(let y=2;y<H-6;y+=9){r(c,2,y,W-4,7,'#3a2018');for(let x=3;x<W-4;x+=3)r(c,x,y+1,2,6,['#e8305a','#4fe3ec','#ffd23f','#5cf08a','#c89aff'][(x+y)%5])}}));p.cil(.3,.3,1.1,2.5,0,.4,'#d8b078',12);p.box(.9,.12,.9,2.5,1.1,.4,'#8a54c8');p.ovillo(1.8,0,2.5,.22,'#ff6a9a');p.ovillo(-.6,0,2.5,.16,'#ffd23f')}},
 leche(p,l){p.base(suelo('#c8d8f0','#a8bce0'),azulejo('#5a88c8','#6a98d8','#4a74b0','#e8f0ff'),'#ffffff',(c,e)=>ven(c,e,64,12,16,14,1,'#4a5ac8'),(c,e)=>ven(c,e,30,12,16,14,1,'#4a5ac8'));
  for(const y of[1.3,1.9])p.estante(-.8,y,2.6,7,(x,y,z)=>p.botella(x,y,z));p.del(()=>{p.mostrador(-.4,-1.4,3,.7,.9,azulMat(),'#ffffff');for(let i=0;i<4;i++)p.botella(-1.4+i*.35,1,-1.35);p.cil(.3,.2,.3,.6,1,-1.4,'#fff4e0',14)});p.lampara(-.4,-.8);
  const can=(x,z)=>{p.cil(.26,.3,.6,x,0,z,'#c8d0e8',14);p.cil(.16,.24,.2,x,.6,z,'#c8d0e8',14);p.cil(.19,.19,.07,x,.8,z,'#e8305a',14)};for(let i=0;i<1+l*2;i++)can(1.7+(i%2)*.7,-2.5+(i>>1)*.7);
  if(l>1){p.cil(.75,.75,1.5,-2.2,.3,2.1,'#e8ecff',18);p.cil(.77,.77,.2,-2.2,.9,2.1,'#4f86d8',18);p.mesa(1.9,2)}
  if(l>2){p.del(()=>{p.mostrador(-1.4,.4,.7,1.5,.9,azulMat(),'#ffffff');p.box(.4,.5,.4,-1.4,1,.1,'#e8305a');p.botella(-1.4,1,.8,'#ffc0d8')});p.lampara(1.6,1.4)}},
 hilos(p,l){const K=['#ff6a9a','#ffd23f','#4fe3ec','#a24bff','#5cf08a'];p.base(tarima('#7a4a6a','#8a5678','#5a3450'),yeso('#c85a8c','#d86a9c','#a84474'),'#ffd8e8',(c,e)=>ven(c,e,66,12,18,14,1,'#4a5ac8'),(c,e)=>ven(c,e,30,12,16,14,1,'#4a5ac8'));
  for(const y of[1.2,1.8])p.estante(-.8,y,2.8,6,(x,y,z,i)=>p.ovillo(x,y,z,.17,K[(i+(y>1.5?2:0))%5]));p.del(()=>{p.mostrador(-.4,-1.4,2.8,.8,.8,'#8a4a78','#e8b0c8');p.box(.8,.12,.4,-.7,.9,-1.4,'#2a1638');p.box(.16,.5,.2,-.4,1,-1.4,'#2a1638');p.box(.7,.16,.2,-.65,1.4,-1.4,'#2a1638');p.box(1.1,.04,.6,.4,.9,-1.4,'#4fe3ec')});p.lampara(-.4,-.9);
  p.ovillo(2.2,0,-2.1,.35+l*.18,K[0]);p.ovillo(1.2,0,2.5,.2,K[1]);if(l>1){p.ovillo(2.5,0,-.7,.35,K[2]);p.box(.5,1.5,.5,2.4,0,2.3,'#d8b088');p.ovillo(2.4,1.4,2.3,.2,'#d8b088');p.box(.7,.6,.6,2.4,.7,2.3,'#e8305a')}
  if(l>2){p.del(()=>{for(const z of[.3,1.7])p.box(.7,1.5,.1,-1.4,0,z,'#8a5a3c');for(const y of[.3,1.4])p.box(.12,.1,1.5,-1.4,y,1,'#8a5a3c');for(let i=0;i<7;i++)p.box(.03,1,.05,-1.4,.4,.45+i*.18,K[i%5]);p.box(.06,.4,1.3,-1.4,.4,1,'#ffd23f')});p.lampara(-1,1.2)}},
 cajas(p,l){p.base(tarima('#8a6038','#9a6c42','#6a4828'),tablas('#b98048','#c88e54','#966434'),'#e0c088',(c,e)=>ven(c,e,64,12,18,14,1),(c,e,W,H)=>{r(c,22,8,40,18,'#fff4dc');r(c,28,12,12,10,'#b98048');r(c,33,12,2,10,'#e0c088');r(c,46,11,10,1,'#4f86d8');r(c,46,15,10,1,'#4f86d8')});
  p.del(()=>{p.mostrador(-.4,-1.4,2.8,.8,.75,'#7a5030','#c8905a');p.caja(-1.2,-1.4,.5,.85,.2);p.box(.9,.03,.6,.2,.85,-1.4,'#c89058');p.box(.24,.18,.12,.8,.85,-1.3,'#e8305a')});p.lampara(-.4,-.8);
  const n=[5,9,14][l-1];for(let i=0;i<n;i++){const y=Math.floor(i/5),q=i%5;p.caja([2.4,1.6,2.45,.9,2.4][q]+rnd()*.1,[-2.5,-2.55,-1.6,-2.6,-.7][q],.72-y*.08,y*.7,rnd()*.4)}if(l>1){p.caja(2.3,2.2,.9,0,.3);p.caja(-2.4,2.4,.8,0,.2);p.caja(-2.3,2.3,.5,.8,.6)}
  if(l>2){p.del(()=>{p.mostrador(-1.4,.8,.8,1.7,.75,'#7a5030','#c8905a');p.box(.7,1,.7,-1.4,.85,.4,'#4f86d8');p.box(.5,.1,.5,-1.4,1.85,.4,'#ffd23f');p.caja(-1.4,1.2,.4,.85,.3)});p.lampara(-1,1.2)}},
 neon(p,l){p.base(suelo('#2c1c58','#24164a'),yeso('#2a1850','#342060','#201240'),'#4fe3ec',(c,e)=>{},(c,e)=>ven(c,e,34,12,16,14,1,'#a24bff'));
  p.tubo(-1.6,2.4,-2.9,1.3,'#ff4f8b');p.tubo(-1.6,1.9,-2.9,.9,'#ffd23f');p.box(1.7,.75,.1,.6,1.7,-2.95,mat(1.7,.75,(c,e,W,H)=>{r(c,0,0,W,H,'#0c0620');letras(c,e,'MIAU',2,2,1,'#5cf08a');r(e,1,H-2,W-2,1,'#5cf08a')}));p.luz(.6,2,-2.2,'#5cf08a',7,4);
  p.del(()=>{p.mostrador(-.4,-1.4,2.8,.8,.8,'#3c2a78','#8a78d8');p.box(1.3,.08,.08,-.7,.92,-1.4,liso('#fff','#4fe3ec'));p.box(.7,.08,.08,.4,.92,-1.3,liso('#fff','#ff4f8b')).rotation.y=.6;p.cil(.08,.1,.3,.8,.9,-1.5,'#ffd23f',10)});p.luz(-.4,1.3,-1,'#4fe3ec',9,4);p.lampara(1.6,.8,'#c8b8ff');
  for(let i=0;i<4+l*2;i++){const q=p.box(.07,1.6,.07,2.6-(i%4)*.18,0,-2.7+(i>>2)*.2,liso('#fff',['#ff4f8b','#4fe3ec','#ffd23f','#5cf08a'][i%4]));q.rotation.z=.08}p.luz(2.2,1,-2,'#ff4f8b',7,4);
  if(l>1){p.tubo(-2.9,2.1,-1.4,1.2,'#ff8a3c','z');p.caja(2.4,2.3,.8,0,.3);p.tubo(2.4,.95,2.3,.7,'#5cf08a')}
  if(l>2){p.del(()=>{p.mostrador(-1.4,1,.8,1.8,.8,'#3c2a78','#8a78d8');p.box(.08,.08,1.3,-1.4,.92,1,liso('#fff','#ffd23f'))});p.luz(-1.2,1.4,1,'#ffd23f',8,4);p.tubo(-2.9,2.4,1.2,1.5,'#a24bff','z');p.tubo(-2.9,1.7,1.2,.8,'#4fe3ec','z')}},
 cine(p,l){p.base(tarima('#5a2430','#6a2c38','#441a24'),yeso('#7a1c34','#8a2440','#641428'),'#ffd23f',()=>{},()=>{});p.box(.1,2.1,3.6,-2.95,.75,.9,mat(3.6,2.1,(c,e,W,H)=>{r(c,0,0,W,H,'#120a18');r(c,2,2,W-4,H-4,'#e8dcc8');r(e,2,2,W-4,H-4,'#8a8068');gatito(c,14,14,'#2c2446');gatito(c,34,14,'#f7a850');r(c,2,H-9,W-4,1,'#a89878')}));p.luz(-2,1.6,.9,'#fff0d0',14,5);for(const z of[-1.1,2.85])p.box(.14,2.6,.3,-2.9,.5,z,'#c81c46');
  p.del(()=>{p.mostrador(-.2,-1.4,2.2,.7,.9,'#a81c40','#ffd23f');p.box(.7,.6,.45,-.7,1,-1.4,liso('#ffe9a0','#a87a30'));p.box(.76,.1,.5,-.7,1.6,-1.4,'#e8305a');for(let i=0;i<3;i++){p.cil(.12,.08,.24,.2+i*.28,1,-1.3,'#fff',10);p.cil(.12,.12,.08,.2+i*.28,1.22,-1.3,'#ffe9a0',8)}});p.lampara(0,-1.8);p.cuadro(1.8,1.3,.9,1.3,(c,e,W,H)=>{r(c,2,2,W-4,H-4,'#4fe3ec');gatito(c,2,7,'#e8305a')});
  for(let f=0;f<l;f++)for(let i=0;i<3;i++){const x=-.6+f*1.15,z=.2+i*.95;p.box(.6,.35,.7,x,0,z,'#4a1020');p.box(.55,.12,.66,x,.35,z,'#e8305a');p.box(.16,.6,.7,x+.28,.35,z,'#c81c46')}if(l>1){p.box(.5,.4,.7,2.6,1.6,-1.2,'#2a2148');p.box(.1,1.6,.1,2.6,0,-1.2,'#5a5490');p.cil(.14,.14,.2,2.25,1.7,-1.2,liso('#fff','#fff0c0'),10).rotation.z=1.57}},
 hotel(p,l){p.base(suelo('#d8c8a8','#3a4a98'),yeso('#3a4aa0','#4656b0','#2e3c88'),'#ffd23f',(c,e,W,H)=>{for(let y=0;y<3;y++)for(let x=0;x<6;x++){r(c,28+x*5,8+y*6,4,5,'#1c1648');if((x+y)%3)r(c,29+x*5,9+y*6,2,3,'#ffd23f')}},(c,e)=>ven(c,e,34,10,16,18,1,'#4a5ac8'));p.alfombra(.9,1,2.6,3.4,'#a81c40','#ffd23f');
  p.del(()=>{p.mostrador(-.4,-1.4,2.8,.7,.95,'#7a4030','#ffd23f');p.cil(.12,.14,.08,.3,1.05,-1.3,'#ffe98a',12);p.cil(.03,.03,.06,.3,1.13,-1.3,'#fff',8);p.box(.5,.05,.35,-.8,1.05,-1.35,'#fff4dc')});p.lampara(-.4,-.8);
  p.box(.7,.5,.35,2.3,0,-2.5,'#a8684a');p.box(.55,.4,.3,2.2,.5,-2.5,'#e8305a');p.maceta(2.6,2.5,1.4);if(l>1){p.del(()=>{p.box(.8,.4,1.7,-2.3,0,1.3,'#4f6ad8');p.box(.25,.5,1.7,-2.65,.4,1.3,'#3a52b8')});p.lampara(1,1.4);p.box(.5,.7,.35,2.5,0,-1.7,'#2f8a78')}
  if(l>2){for(let i=0;i<5;i++)p.box(.45,.28+i*.28,1.1,.95+i*.42,0,-2.4,i%2?'#e8d8c0':'#d8c4a8');p.cil(.3,.4,1,2.5,0,.6,'#d8cce8',12);p.cil(.45,.2,.4,2.5,1,.6,'#ffd23f',12);p.ovillo(2.5,1.3,.6,.22,'#ff8fb4')}}
};
const chapa2=k=>mat(1.8,.8,(c,e,W,H)=>chapa(k,'#4a5488','#7a84b8')(c,W,H)),azulMat=()=>mat(3,.9,(c,e,W,H)=>azulejo('#eaf2ff','#ffffff','#b8cce8','#4f86d8')(c,W,H));
const foto=(p,del)=>{const s=new THREE.Scene();s.add(p.g);s.add(new THREE.AmbientLight('#b8a0ff',1.7));const m=new THREE.DirectionalLight('#ffe8d8',1.1);m.position.set(6,14,9);s.add(m);m.castShadow=true;m.shadow.mapSize.set(2048,2048);Object.assign(m.shadow.camera,{left:-6,right:6,top:6,bottom:-6,far:40});m.shadow.bias=-.0005;m.shadow.normalBias=.03;const c=cam(W,H,0,1,0);c.zoom=Z;c.updateProjectionMatrix();
 if(del)p.g.children.forEach(q=>{if(!q.isMesh||q.userData.del)return;const L=[q.material].flat().map(m=>{const n=m.clone();n.colorWrite=false;return n});q.material=Array.isArray(q.material)?L:L[0]});
 const g=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});g.setClearColor(0,0);g.setPixelRatio(D);g.setSize(W,H);g.shadowMap.enabled=true;g.shadowMap.type=THREE.PCFShadowMap;g.render(s,c);const o=cv(W*D,H*D);o.getContext('2d').drawImage(g.domElement,0,0);g.dispose();g.forceContextLoss();return o.toDataURL('image/webp',.86)};
export const lista=()=>Object.keys(SALAS).flatMap(n=>[1,2,3].map(l=>[n,l]));
export function sala(n,l){semilla(n.length*17+l);const p=new Sala();SALAS[n](p,l);p.g.updateMatrixWorld();return[foto(p),foto(p,1)]}
