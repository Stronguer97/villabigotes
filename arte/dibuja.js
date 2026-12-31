/* Monta en 3D cada pieza de la calle y la fotografía en diagonal. El 3D no viaja en la app: solo las imágenes. */
import * as THREE from './node_modules/three/build/three.module.js';

const S=16,ESC=30,D=2,EL=Math.PI/6,YAW=Math.PI/4;
let seed=5;const semilla=n=>seed=n*7919+13,rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const r=(c,x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const mat=(w,h,f)=>{const a=cv(w*S,h*S),b=cv(w*S,h*S),c=a.getContext('2d'),e=b.getContext('2d');r(e,0,0,b.width,b.height,'#000');f(c,e,a.width,a.height);
 const t=x=>{const q=new THREE.CanvasTexture(x);q.magFilter=THREE.NearestFilter;q.minFilter=THREE.LinearMipmapLinearFilter;q.anisotropy=8;q.colorSpace=THREE.SRGBColorSpace;return q};
 return new THREE.MeshLambertMaterial({map:t(a),emissiveMap:t(b),emissive:0xffffff})};
const liso=(k,e)=>new THREE.MeshLambertMaterial({color:k,emissive:e||'#000'});
// Muros
const ladrillo=(a,b,l)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let y=0;y<H;y+=4)for(let x=(y/4%2)*4-4;x<W;x+=8){if(rnd()<.35)r(c,x,y,7,3,b);r(c,x+7,y,1,3,l);r(c,x,y+3,8,1,l)}};
const tablas=(a,b,l)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let y=0;y<H;y+=5){r(c,0,y+4,W,1,l);for(let i=0;i<W/14;i++)r(c,rnd()*W,y+1+rnd()*2,4+rnd()*6,1,b)}};
const chapa=(a,b,l)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let x=0;x<W;x+=4){r(c,x,0,1,H,b);r(c,x+2,0,1,H,l)}};
const yeso=(a,b,l)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let i=0;i<W*H/60;i++)r(c,rnd()*W,rnd()*H,2,1,rnd()<.5?b:l)};
const tejas=(a,b,l)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let y=0,j=0;y<H;y+=5,j++)for(let x=(j%2)*3-3;x<W;x+=6){r(c,x,y,5,4,rnd()<.4?b:a);r(c,x,y+4,6,1,l);r(c,x+5,y,1,4,l)}};
const ven=(c,e,x,y,w,h,on,k='#ffc860',m='#1a0f38')=>{r(c,x-1,y-1,w+2,h+2,m);const g=on?k:'#2a2358';r(c,x,y,w,h,g);if(on){r(e,x,y,w,h,k);r(c,x,y,w,2,'#fff0b8');r(e,x,y,w,2,'#ffe9a8')}else r(c,x+1,y+1,2,2,'#41377c');r(c,x+(w>>1),y,1,h,m);r(e,x+(w>>1),y,1,h,'#000');r(c,x,y+(h>>1),w,1,m);r(e,x,y+(h>>1),w,1,'#000');r(c,x-2,y+h+1,w+4,2,'#8a7cc8')};
const luzp=(c,e,x,y,w,h,k,q)=>{r(c,x,y,w,h,k);r(e,x,y,w,h,q||k)};

// Una pieza: grupo con sus luces y sus resplandores. El frente mira a +z y el centro de su sitio es el origen
export class Pieza{
 constructor(){this.g=new THREE.Group();this.halos=[]}
 box(w,h,d,x,y,z,m){const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof m==='string'?liso(m):m);q.position.set(x,y+h/2,z);q.castShadow=q.receiveShadow=true;this.g.add(q);return q}
 cil(a,b,h,x,y,z,m,n=12){const q=new THREE.Mesh(new THREE.CylinderGeometry(a,b,h,n),typeof m==='string'?liso(m):m);q.position.set(x,y+h/2,z);q.castShadow=q.receiveShadow=true;this.g.add(q);return q}
 cono(a,h,x,y,z,m,n=4){const q=this.cil(0,a,h,x,y,z,m,n);q.rotation.y=Math.PI/4;return q}
 luz(x,y,z,k,i=12,d=6){const p=new THREE.PointLight(k,i*.75,d,1.7);p.position.set(x,y,z);this.g.add(p)}
 halo(x,y,z,k,rad,a=.5,suelo=0){this.halos.push([x,y,z,k,rad,a,suelo])}
 charco(x,z,k,rad=60,a=.3){this.halo(x,0,z,k,rad,a,1)}
 casa(p){const{x=0,z=1.3,w,h,d,y=0,muro}=p,fr=mat(w,h,(c,e,W,H)=>{muro(c,W,H);p.fren?.(c,e,W,H)}),la=mat(d,h,(c,e,W,H)=>{muro(c,W,H);p.lado?.(c,e,W,H)}),tr=mat(w,h,(c,e,W,H)=>muro(c,W,H)),te=mat(w,d,(c,e,W,H)=>(p.techo||yeso('#3c3278','#463b88','#332a68'))(c,W,H));
  this.box(w,h,d,x,y,z-d/2,[la,la,te,te,fr,tr]);if(p.borde){const b=liso(p.borde),t=y+h;this.box(w+.2,.2,.2,x,t,z-.05,b);this.box(w+.2,.2,.2,x,t,z-d+.05,b);this.box(.2,.2,d,x-w/2,t,z-d/2,b);this.box(.2,.2,d,x+w/2,t,z-d/2,b)}}
 sitio(k,bg,x,y,z,w,h){this.rot=[x,y,z,w,h,k,bg]}
 rotulo(s,k,bg,x,y,z,sz=1){const w=(s.length*6*sz+7)/S,h=(7*sz+6)/S;this.sitio(k,bg,x,y,z,w,h);const m=mat(w,h,(c,e,W,H)=>{r(c,0,0,W,H,bg);for(const q of[c,e]){r(q,0,0,W,1,k);r(q,0,H-1,W,1,k);r(q,0,0,1,H,k);r(q,W-1,0,1,H,k)}const o=T;T=c;word(s,4,3,sz,k);T=e;word(s,4,3,sz,k);T=o}),n=liso('#140a30');
  this.box(w,h,.18,x,y,z,[n,n,n,n,m,n]);this.luz(x,y+.1,z+1.1,k,8,4.5);this.halo(x,y+h/2,z,k,40+w*9,.38);return w}
 toldo(x,y,z,w,a,b){const m=mat(w,.8,(c,e,W,H)=>{for(let i=0;i<W;i+=6)r(c,i,0,6,H,(i/6)%2?a:b);r(c,0,H-1,W,1,'#00000050')});this.box(w,.08,.85,x,y,z+.38,m).rotation.x=.42}
 aire(x,y,z){this.box(.8,.5,.6,x,y,z,'#a8b0d8');this.box(.5,.3,.03,x,y+.1,z+.31,'#4a5490')}
 maceta(x,z,s=1,y=0){this.box(.42*s,.36*s,.42*s,x,y,z,'#b8583a');this.box(.55*s,.4*s,.55*s,x,y+.36*s,z,'#2f9a68');this.box(.3*s,.25*s,.3*s,x+.05,y+.72*s,z,'#52c98c')}
 caja(x,z,s=.6,y=0,ry=0){this.box(s,s,s,x,y,z,mat(s,s,(c,e,W,H)=>{r(c,0,0,W,H,'#b98048');r(c,0,0,W,1,'#d8a468');r(c,W/2-1,0,2,H,'#e0c088');r(c,0,H-1,W,1,'#7a4c28')})).rotation.y=ry}
 mesa(x,z,y=0){this.box(.6,.07,.6,x,y+.55,z,'#d89a5c');this.box(.09,.55,.09,x,y,z,'#5a3a40');for(const a of[-.48,.48])this.box(.26,.32,.26,x+a,y,z,'#a84a5c')}
}
const puerta=(c,e,x,H,w,h,k,v='#ffc860')=>{r(c,x-1,H-h-1,w+2,h+1,'#1a0f38');r(c,x,H-h,w,h,k);luzp(c,e,x+2,H-h+2,w-4,Math.round(h*.42),v,'#d89a40');r(c,x+w-3,H-(h>>1),1,2,'#ffd23f')};

const AYTO=ladrillo('#b08a5c','#c49c6c','#846040'),PIEDRA=yeso('#d8cce8','#e8def4','#b8aad0');
export const PIEZAS={
 ayto(p,l){
  if(l===1){// un quiosco con aspiraciones
   p.casa({w:2.3,h:1.7,d:1.9,z:.7,muro:tablas('#6a5ac0','#7a6ad0','#4c3e98'),techo:tejas('#e8305a','#f04a70','#a81c40'),borde:'#ffd23f',fren:(c,e,W,H)=>{luzp(c,e,5,6,W-10,10,'#ffc860','#c88a30');r(c,5,16,W-10,2,'#ffe98a');r(c,4,H-7,W-8,1,'#4c3e98');for(let i=0;i<3;i++)r(c,8+i*8,10,5,6,['#fff','#ffe9e0','#dfe4ff'][i])},lado:(c,e,W,H)=>ven(c,e,10,6,10,9,1)});
   p.toldo(0,1.55,.7,2.4,'#fff4e0','#5a48a8');p.rotulo('AYTO','#ffd23f','#2a1650',0,1.72,.82,1);p.charco(0,1.6,'#ffc060',70,.34);p.luz(0,1,1.7,'#ffb858',9,4);
   p.box(.06,1.5,.06,.95,1.7,-.8,'#efe8ff');p.box(.6,.36,.04,1.25,2.8,-.8,'#e8305a');p.maceta(-1.45,1.1,.9);p.box(.5,.75,.05,1.45,0,1.2,'#efe8ff').rotation.y=.25;return}
  const h=l===2?2.4:3.7,w=3.5;
  p.casa({w,h,d:3,z:1.05,muro:AYTO,borde:'#fff0d0',techo:yeso('#5a4a8c','#66569c','#4a3c78'),fren:(c,e,W,H)=>{for(let q=0;q<(l===3?2:1);q++)for(const x of[5,W-15])ven(c,e,x,8+q*21,10,12,1);if(l===3)ven(c,e,W/2-5,7,10,14,1);r(c,W/2-9,H-26,18,26,'#fff0d0');puerta(c,e,Math.round(W/2)-7,H,14,23,'#7a2c50')},lado:(c,e,W,H)=>{for(let q=0;q<(l===3?2:1);q++)for(const x of[8,29])ven(c,e,x,8+q*21,10,12,rnd()<.7)}});
  for(const x of[-1.55,-.78,.78,1.55])p.box(.24,l===3?1.9:h-.35,.24,x,.18,1.38,liso('#f0e4f8'));p.box(w+.3,.18,.7,0,0,1.38,'#c8b8e0');p.box(w+.2,.22,.6,0,l===3?2.05:h-.2,1.3,'#fff0d0');
  if(l===3){for(let i=0;i<9;i++)p.box(.08,.4,.08,-1.6+i*.4,2.27,1.5,'#fff0d0');p.box(3.4,.07,.1,0,2.65,1.5,'#fff0d0')}
  p.rotulo('ALCALDÍA','#ffd23f','#2a1650',0,l===3?1.55:h-.65,1.62);
  const t=l===3?1.9:1.1;p.casa({w:1.25,h:t,d:1.25,z:.2,y:h,muro:AYTO,borde:'#fff0d0',fren:(c,e,W,H)=>{E2(c,e,W/2,9)},lado:(c,e,W,H)=>{E2(c,e,W/2,9)}});p.cono(1,1.1,0,h+t+.1,-.42,'#e8305a');p.halo(0,h+t-.5,.25,'#ffe9a8',36,.5);
  p.box(.05,1.3,.05,1.4,h,.7,'#efe8ff');p.box(.7,.4,.04,1.75,h+.9,.7,'#e8305a');p.charco(0,2,'#ffc060',90,.36);p.luz(0,1,2.1,'#ffb858',12,5);p.maceta(-1.55,1.85,.8);p.maceta(1.55,1.85,.8)},
 bar(p,l){
  const h=l===1?2.2:l===2?2.5:3.9;
  p.casa({w:3.5,h,d:3,z:.9,muro:ladrillo('#a03a48','#b4465a','#74243a'),borde:'#e07860',techo:yeso('#6a2c4c','#783458','#5c2442'),fren:(c,e,W,H)=>{r(c,4,H-25,30,16,'#1a0f38');luzp(c,e,5,H-24,28,14,'#ffc860','#e0a040');for(const[x,a,k]of[[8,6,'#2f9a68'],[12,7,'#c8501e'],[16,5,'#8a3a9c'],[24,7,'#2f6fe0'],[29,6,'#c81c3c']]){r(c,x,H-10-a,3,a,k);r(e,x,H-10-a,3,a,'#201008')}puerta(c,e,40,H,12,24,'#4a1a30');if(l===3)for(const x of[6,23,40])ven(c,e,x,7,10,12,1,x===23?'#4fe3ec':'#ffc860')},lado:(c,e,W,H)=>{ven(c,e,8,H-24,10,12,1);ven(c,e,30,H-24,10,12,l>1);if(l===3){ven(c,e,8,7,10,12,1);ven(c,e,30,7,10,12,0)}}});
  p.toldo(-.55,1.62,.9,2.2,'#fff4e0','#e8305a');p.rotulo('BAR PACO','#4fe3ec','#0c1238',0,h-(l===3?1.75:.35),1.05);p.charco(-.3,1.8,'#ffb050',80,.36);p.luz(-.3,1,1.9,'#ffb050',13,4.5);
  p.mesa(-1.1,1.6);if(l>1){p.mesa(.35,1.65);p.maceta(1.6,1.45,.8);p.aire(-1,h,-1.2)}
  if(l>1){p.box(.1,1.2,.1,1.3,h,-.2,'#8a94c0');const m=mat(1,1,(c,e,W,H)=>{r(c,0,0,W,H,'#0c1238');for(const q of[c,e]){r(q,4,4,8,8,'#ffd23f');r(q,12,6,2,4,'#ffd23f');r(q,4,2,8,3,'#fff')}});p.box(1,1,.14,1.3,h+1,-.1,[liso('#140a30'),liso('#140a30'),liso('#140a30'),liso('#140a30'),m,m]);p.halo(1.3,h+1.5,0,'#ffd23f',50,.45)}
  if(l===3){for(let i=0;i<9;i++){const k=['#ffd23f','#ff4f8b','#4fe3ec'][i%3];p.box(.12,.12,.12,-1.6+i*.4,h+.85-.25*Math.sin(i/8*Math.PI),.8,liso(k,k));if(i%2===0)p.halo(-1.6+i*.4,h+.9-.25*Math.sin(i/8*Math.PI),.8,k,16,.6)}p.box(.07,1,.07,-1.65,h,.8,'#c8c0f0');p.box(.07,1,.07,1.65,h,.8,'#c8c0f0');p.mesa(-.7,-.4,h)}},
 rasca(p,l){
  const h=l===1?1.7:l===2?2:2.4,w=l===1?2.9:3.4;
  p.casa({w,h,d:l===1?2.6:3,z:.8,muro:tablas('#a8683c','#c07e4c','#744226'),borde:'#e0a868',techo:tejas('#7e5040','#8e5e4a','#5c382c'),fren:(c,e,W,H)=>{r(c,5,H-22,24,22,'#2a1628');luzp(c,e,7,H-20,20,20,'#ffb850','#c07a28');r(c,9,H-9,16,3,'#8a4c28');r(c,11,H-6,3,6,'#8a4c28');r(c,21,H-6,3,6,'#8a4c28');r(c,12,H-18,9,4,'#b06a30');ven(c,e,W-14,H-19,9,10,1)},lado:(c,e,W,H)=>{ven(c,e,8,H-20,11,10,1);if(l>1)ven(c,e,29,H-20,11,10,1)}});
  p.rotulo('RASCA','#ffd23f','#3a1a20',l===1?-.2:0,h-.3,.95,l===3?2:1);p.charco(-.5,1.7,'#ffa848',70,.32);p.luz(-.5,.9,1.7,'#ffa848',10,4.5);
  const n=l+1;for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){const q=p.cil(.16,.16,1.1,.75+j*.33+i*.165,-.4+i*.28,1.45,[liso('#8a5232'),liso('#f0c080'),liso('#f0c080')],8);q.rotation.x=Math.PI/2}
  if(l>1){p.box(.6,.9,.6,-1,h,-1,'#8a94b0');p.box(.75,.14,.75,-1,h+.9,-1,'#b8c0dc');for(let i=0;i<4;i++)p.box(.5,.1,1,-1.6,.1*i,1.45,i%2?'#c8905c':'#b07a48')}
  if(l===3){p.box(1.3,.18,1.3,.6,h,-.9,'#7a5ac0');const m=mat(.6,2,(c,e,W,H)=>{r(c,0,0,W,H,'#e0c088');for(let y=0;y<H;y+=2)r(c,0,y,W,1,'#b89058')});p.cil(.28,.28,1.9,.6,h+.18,-.9,m);p.box(1.1,.18,1.1,.6,h+2.05,-.9,'#7a5ac0');p.box(.02,.5,.02,1.05,h+1.55,-.4,'#fff');const o=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),liso('#ff4f8b','#601830'));o.position.set(1.05,h+1.45,-.4);p.g.add(o)}},
 atunes(p,l){
  const h=l===1?1.9:l===2?2.2:2.8,w=l===1?3:3.5;
  p.casa({w,h,d:3,z:.9,muro:chapa('#2f6f9c','#3c84b4','#265a84'),borde:'#8ad0f0',techo:chapa('#28527c','#306090','#204468'),fren:(c,e,W,H)=>{r(c,4,H-23,22,23,'#132448');for(let y=H-21;y<H;y+=4)r(c,6,y,18,2,'#4a78a0');ven(c,e,W-21,H-24,16,9,1);puerta(c,e,W-15,H,10,12,'#1c3a60');if(l===3)for(const x of[6,22,38])ven(c,e,x,6,10,7,1,'#8af0ff')},lado:(c,e,W,H)=>{ven(c,e,7,H-24,14,9,1);ven(c,e,28,H-24,14,9,l>1)}});
  p.rotulo('ATUNES','#ffd23f','#0c1c3c',0,h-(l===3?1:.3),1.05);p.charco(.4,1.8,'#ffb050',70,.3);p.luz(.6,1,1.9,'#ffb050',10,4.5);
  for(let i=0;i<Math.min(l,2);i++){p.box(.4,1.1,.4,-1.2+i*.7,h,-1.4,'#b84a5c');p.box(.5,.16,.5,-1.2+i*.7,h+1.1,-1.4,'#ffe6e0')}
  p.caja(-1.3,1.5,.55);if(l>1){p.caja(-.75,1.6,.45);p.caja(-1.1,1.5,.4,.55,.3)}
  if(l===3){const m=mat(5,1.2,(c,e,W,H)=>{r(c,0,0,W,H,'#e8305a');r(c,0,3,W,2,'#ffd23f');r(c,0,H-5,W,2,'#ffd23f');for(let i=0;i<3;i++){const x=i*27+4;r(c,x,8,12,4,'#fff');r(c,x+12,7,3,6,'#fff');r(c,x+2,9,1,1,'#120a28')}}),t=liso('#d8dcf4');const q=p.cil(.95,.95,1.2,.7,h+.25,-.7,[m,t,t],20);q.rotation.y=.6;p.box(1.2,.25,1.2,.7,h,-.7,'#4a5490');p.halo(.7,h+.9,.2,'#ff6a8a',70,.35)}},
 casa(p,l,v){
  const K=[['#3f8f96','#4aa0a4','#347c86','#a8f0e8','#2c5a78'],['#c8744c','#d8865c','#a85c3c','#ffd8a8','#6a3c5c'],['#8a5ab8','#9a6ac8','#7448a0','#e8c8ff','#443080']][v],h=[2,3.2,4.5][l-1],w=l===1?2.9:3.3;
  p.casa({w,h,d:l===1?2.6:3,z:.9,muro:v===1?ladrillo(K[0],K[1],K[2]):yeso(K[0],K[1],K[2]),borde:K[3],techo:yeso(K[4],K[4],'#1c1848'),fren:(c,e,W,H)=>{for(let q=0;q<l-1;q++)for(const[i,x]of[[0,5],[1,Math.round(W/2)-5],[2,W-15]]){ven(c,e,x,6+q*20,10,10,(i+q+v)%3!==1,(i+q)%4===2?'#ff9ac0':'#ffc860');if(l>1&&i!==1){r(c,x-2,17+q*20,14,3,'#efe8ff')}}puerta(c,e,Math.round(W/2)-6,H,12,18,['#7a2c50','#2f6f9c','#c8501e'][v]);ven(c,e,5,H-17,9,9,1);r(c,W-13,H-15,7,10,'#d8d0f0');for(let i=0;i<3;i++){r(c,W-12,H-13+i*3,2,1,'#3a2c78');r(c,W-9,H-13+i*3,2,1,'#3a2c78')}},lado:(c,e,W,H)=>{for(let q=0;q<l;q++)for(const x of[7,27])ven(c,e,x,H-17-q*20,10,10,rnd()<.65)}});
  p.sitio('#ffe98a','#2a1650',0,1.2,.98,1.8,13/16);p.charco(0,1.8,'#ffb458',60,.3);p.luz(0,1.2,1.9,'#ffb458',8,4);p.maceta(-1.35,1.4,.75);
  if(l>1){p.box(.5,.6,.5,1.1,h,-1.4,'#c06a50');p.box(.05,1,.05,-1.1,h,-1.2,'#c8c0f0');p.box(.7,.05,.05,-1.1,h+.8,-1.2,'#c8c0f0');for(const a of[-1.2,1.2])p.box(.05,.8,.05,a,h,.1,'#c8c0f0');p.box(2.4,.03,.03,0,h+.75,.1,'#efe8ff');for(const[a,k]of[[-.8,'#ff4f8b'],[-.2,'#ffd23f'],[.4,'#4fe3ec'],[.85,'#efe8ff']])p.box(.32,.4,.03,a,h+.35,.1,k)}
  if(l===3){p.box(1.4,.5,1.1,.2,h,-1.1,K[0]);p.aire(-1,h,-.6);p.box(.9,.07,.4,-1.1,2.25,1.1,'#efe8ff');p.box(.9,.07,.4,1.1,2.25,1.1,'#efe8ff')}},
 muelle(p,l){
  const w=mat(2.4,5,(c,e,W,H)=>{r(c,0,0,W,H,'#8a5a3c');for(let y=0;y<H;y+=5)r(c,0,y,W,1,'#5a3830');for(let i=0;i<40;i++)r(c,rnd()*W,rnd()*H,4,1,'#a87048')});
  p.box(2.4,.18,5,-.6,-.12,.6,w);for(const x of[-1.7,.5])for(const z of[-.8,1.2,3])p.box(.2,1,.2,x,-.65,z,'#6a4434');
  const bote=(x,z,k,s=1)=>{p.box(1.3*s,.45,2.4*s,x,-.7,z,k);p.box(1.05*s,.08,2*s,x,-.27,z,'#f0d0a0');p.box(.7*s,.7*s,.75*s,x,-.2,z-.4*s,'#efe8ff');p.box(.3,.24,.03,x,.1,z-.01*s,liso('#ffc860','#ffc860'));p.box(.03,.24,.3,x+.36*s,.1,z-.4*s,liso('#ffc860','#ffc860'));p.halo(x,.25,z,'#ffc860',34,.5)};
  bote(1.6,1,'#d8405a',l===3?1.25:1);if(l>1)bote(-2.9,1.4,'#2f8fb0',.9);
  p.box(.1,1.9,.1,-1.7,0,-.8,'#6a4434');p.box(.26,.3,.26,-1.7,1.9,-.8,liso('#ffe9b0','#ffe090'));p.halo(-1.7,2.05,-.8,'#ffcf80',44,.75);p.charco(-1.3,-.4,'#ffb050',70,.35);p.luz(-1.7,1.8,-.4,'#ffb050',12,6);
  p.box(.5,.4,.5,.2,.06,-.6,'#3c84b4');p.box(.4,.05,.4,.2,.44,-.6,'#c8ecff');
  if(l>1){p.casa({x:-.6,z:-1,w:2.2,h:1.5,d:1.4,muro:tablas('#3c84a0','#4c98b4','#2c6480'),borde:'#c8f0f8',techo:tejas('#e8305a','#f04a70','#a81c40'),fren:(c,e,W,H)=>{puerta(c,e,5,H,9,17,'#1c3a60');ven(c,e,20,6,10,9,1)},lado:(c,e,W,H)=>ven(c,e,7,6,9,9,1)});p.rotulo('MUELLE','#4fe3ec','#0c1238',-.6,1.42,-.9)}
  if(l===3){p.box(.2,2.6,.2,.8,0,-1.2,'#ffd23f');p.box(.16,.16,2.2,.8,2.5,-.3,'#ffd23f');p.box(.03,1.1,.03,.8,1.4,.7,'#fff');const q=p.box(.34,.7,.2,.8,.75,.7,'#58b0cb');q.rotation.z=.1;p.caja(-1.2,.3,.45,.06);p.caja(-.7,.2,.45,.06)}},
 casino(p){
  p.casa({z:1.9,w:6,h:3.3,d:3.8,muro:ladrillo('#6a3a8c','#7a469c','#4c2670'),borde:'#ffcf50',techo:yeso('#4a2a78','#553288','#40236a'),fren:(c,e,W,H)=>{for(const x of[8,W-22])ven(c,e,x,22,13,15,1);luzp(c,e,W/2-14,H-34,28,34,'#ffc040','#a86a10');luzp(c,e,W/2-12,H-32,24,32,'#c81c3c','#6a1024');luzp(c,e,W/2-6,H-25,12,25,'#ffe9a0','#ffd070')},lado:(c,e,W,H)=>{for(const x of[10,38])ven(c,e,x,20,11,13,1)}});
  p.rotulo('CASINO','#ff4f8b','#2a0c34',0,2.55,2.1,2);for(const s of[-1,1])p.cono(1,2,s*2.2,3.4,1,liso('#e8305a','#4a0c1c'));for(let i=0;i<13;i++){p.box(.12,.12,.12,-2.7+i*.45,3.52,1.95,liso('#fff0b0','#ffd060'));if(i%2)p.halo(-2.7+i*.45,3.58,1.95,'#ffd060',14,.6)}
  p.box(1.8,.05,2.2,0,0,3,mat(1.8,2.2,(c,e,W,H)=>{r(c,0,0,W,H,'#c81c46');r(c,0,0,2,H,'#ffd23f');r(c,W-2,0,2,H,'#ffd23f')}));p.charco(0,3.2,'#ff6a9a',120,.4);p.luz(0,1.2,3,'#ffb050',14,5);p.maceta(-1.7,2.5);p.maceta(1.7,2.5)},
 leche(p,l){// la lechería: loza blanca y azul, y una botella que se ve desde la otra orilla
  const h=[1.9,2.3,3][l-1],w=l===1?3:3.5;
  p.casa({w,h,d:3,z:.9,muro:azulejo('#e8ecff','#cfd8f8','#a8b4e0','#4f86d8'),borde:'#4f86d8',techo:yeso('#5a6cb0','#667abf','#4a5a98'),fren:(c,e,W,H)=>{r(c,4,H-24,24,17,'#1a2c5a');luzp(c,e,5,H-23,22,15,'#fff0c8','#d8b878');for(let i=0;i<4;i++){r(c,7+i*5,H-16,3,7,'#fff');r(c,8+i*5,H-18,1,2,'#fff');r(e,7+i*5,H-16,3,7,'#807890')}puerta(c,e,W-18,H,12,20,'#2f5fae');if(l===3)for(const x of[6,23,40])ven(c,e,x,6,10,10,1)},lado:(c,e,W,H)=>{ven(c,e,8,H-22,10,11,1);ven(c,e,29,H-22,10,11,l>1);if(l===3){ven(c,e,8,6,10,10,0);ven(c,e,29,6,10,10,1)}}});
  p.toldo(-.6,1.6,.9,1.9,'#fff','#4f86d8');p.rotulo('LA NATA','#8ae0ff','#122050',0,h-(l===3?1.05:.35),1.02);p.charco(-.3,1.8,'#ffe0a8',72,.34);p.luz(-.4,1,1.9,'#ffe0b0',11,4.5);
  const cant=(x,z,s=1)=>{p.cil(.2*s,.24*s,.5*s,x,0,z,'#c8d0e8');p.cil(.1*s,.2*s,.16*s,x,.5*s,z,'#aab4d8');p.cil(.14*s,.14*s,.08*s,x,.66*s,z,'#e8ecff')};cant(-1.45,1.4);if(l>1){cant(-1.05,1.6);cant(-1.5,1.85,.8)}if(l>1)p.aire(1,h,-1.3);
  if(l===3){const v=liso('#ffffff','#6a6880');p.cil(.62,.66,1.5,-.5,h,-.7,v,16);p.cil(.24,.62,.55,-.5,h+1.5,-.7,v,16);p.cil(.27,.27,.3,-.5,h+2.05,-.7,'#e8305a',16);p.cil(.68,.68,.5,-.5,h+.5,-.7,liso('#4f86d8','#1c3c78'),16);p.halo(-.5,h+1.1,-.2,'#dfe8ff',80,.45)}},
 hilos(p,l){
  const h=[1.8,2.2,2.9][l-1],w=l===1?2.9:3.4,K=['#ff8fb4','#ffd23f','#4fe3ec','#a24bff'];
  const bola=(x,y,z,s,k)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(s,14,10),mat(3,1.5,(c,e,W,H)=>{r(c,0,0,W,H,k);for(let i=0;i<W;i+=4)for(let y=0;y<H;y++)r(c,(i+y*.7)%W,y,1,1,'#00000040');for(let i=0;i<W;i+=9)for(let y=0;y<H;y++)r(c,(i+W-y*.9)%W,y,1,1,'#ffffff50')}));m.position.set(x,y+s,z);m.castShadow=true;m.rotation.set(.4,.7,.3);p.g.add(m)};
  p.casa({w,h,d:3,z:.9,muro:yeso('#c85a8c','#d86a9c','#a84474'),borde:'#ffd8e8',techo:tejas('#7a3a78','#8a4888','#5c2a5c'),fren:(c,e,W,H)=>{r(c,4,H-22,26,16,'#3a1438');luzp(c,e,5,H-21,24,14,'#ffd8a0','#c89050');for(let i=0;i<4;i++){r(c,7+i*6,H-13,4,5,K[i]);r(e,7+i*6,H-13,4,5,'#302028')}puerta(c,e,W-16,H,11,19,'#6a2c78');if(l===3)for(const x of[6,22,38])ven(c,e,x,6,10,9,1,x===22?'#ff9ac0':'#ffc860')},lado:(c,e,W,H)=>{ven(c,e,8,H-20,10,10,1);ven(c,e,29,H-20,10,10,l>1)}});
  p.rotulo('ENREDO','#ff8fb4','#34103c',0,h-(l===3?1:.3),1.02);p.charco(-.3,1.8,'#ffa8c0',70,.32);p.luz(-.4,1,1.8,'#ffb0a0',10,4.5);
  bola(-1.35,0,1.5,.3,K[0]);if(l>1){bola(-.75,0,1.7,.22,K[1]);bola(1.55,0,1.4,.26,K[2]);p.box(1.6,.03,.04,-.6,.03,1.95,'#ffd23f')}
  if(l>1){bola(.7,h,-.8,l===3?.95:.6,K[0]);const n=l===3?1.9:1.2;for(const s of[-1,1]){const a=p.cil(.05,.05,n*1.3,.7+s*.25,h+n*.35,-.8,'#ffe9b0',8);a.rotation.z=s*.6}}
  if(l===3){p.cil(.4,.4,.12,-1,h,-.9,'#c88a50');p.cil(.26,.26,.7,-1,h+.12,-.9,K[2]);p.cil(.4,.4,.12,-1,h+.82,-.9,'#c88a50');p.halo(.7,h+1,-.2,'#ff8fb4',70,.35)}},
 cajas(p,l){
  const h=[1.8,2.3,2.7][l-1],w=l===1?2.9:3.5,CA=(c,W,H)=>{r(c,0,0,W,H,'#c08a50');for(let x=0;x<W;x+=3)r(c,x,0,1,H,'#b57f47');for(let i=0;i<W*H/220;i++)r(c,rnd()*W,rnd()*H,5,1,'#a87240');r(c,W/2-3,0,6,H,'#e0c490');r(c,W/2-3,0,1,H,'#c8a870');r(c,0,0,W,1,'#dca868');r(c,0,H-1,W,1,'#8a5a30')};
  p.casa({w,h,d:3,z:.9,muro:CA,techo:(c,W,H)=>{r(c,0,0,W,H,'#a87240');r(c,0,H/2-3,W,6,'#d8bc88');r(c,0,H/2,W,1,'#8a5a30')},fren:(c,e,W,H)=>{puerta(c,e,6,H,13,19,'#8a5a30');ven(c,e,W-19,H-19,12,10,1);r(c,W-10,4,1,6,'#5a3820');r(c,W-13,6,3,1,'#5a3820');if(l===3){ven(c,e,8,6,10,9,1);ven(c,e,W-19,6,10,9,1)}},lado:(c,e,W,H)=>{ven(c,e,9,H-20,10,10,1);if(l>1)ven(c,e,29,H-20,10,10,0)}});
  for(const s of[-1,1]){const q=p.box(w*.48,.05,.6,s*w*.25,h+.2,1.1,'#c89058');q.rotation.x=-1.05}
  p.rotulo('CAJAS','#ffe98a','#4a2a14',0,h-(l===3?1.05:.35),1.02,1);p.charco(-.4,1.8,'#ffb860',66,.32);p.luz(-.4,1,1.8,'#ffb060',10,4.5);
  p.caja(1.4,1.5,.6);if(l>1){p.caja(.85,1.65,.5);p.caja(1.3,1.5,.45,.6,.3);p.caja(-1.55,1.4,.5)}
  if(l>1){const y=h,s=l===3?1.5:1;p.caja(-.4,-.7,s,y,.15);const o=liso('#2c2446');for(const a of[-.28,.28])p.cono(.18*s,.35*s,-.4+a*s,y+s,-.7,o);p.box(.9*s,.18*s,.6*s,-.4,y+s,-.7,o);for(const a of[-.16,.16])p.box(.12*s,.1*s,.04,-.4+a*s,y+s+.05,-.7+.31*s,liso('#ffd23f','#ffc020'));p.halo(-.4,y+s+.1,-.2,'#ffd23f',26,.4)}},
 neon(p,l){
  const h=[2,2.6,3.4][l-1],w=l===1?3:3.5,K=['#ff4f8b','#4fe3ec','#a24bff','#ffd23f'],tubo=(a,b,d,x,y,z,k)=>{p.box(a,b,d,x,y,z,liso(k,k))};
  p.casa({w,h,d:3,z:.9,muro:chapa('#3a2c78','#46368a','#2c2060'),borde:'#6a54c0',techo:chapa('#2a2060','#33286e','#221a50'),fren:(c,e,W,H)=>{r(c,4,H-22,W-26,22,'#120a30');for(let i=0;i<4;i++)luzp(c,e,7+i*(W>50?7:5),H-20,2,18,K[i],K[i]);puerta(c,e,W-17,H,12,20,'#1c1244','#4fe3ec');},lado:(c,e,W,H)=>{ven(c,e,8,H-22,10,11,1,'#ff4f8b');ven(c,e,29,H-22,10,11,1,'#4fe3ec')}});
  p.rotulo('NEON','#ff4f8b','#16082c',l===1?-.2:0,h-(l===1?.4:.9),1.02,l===3?2:1);p.charco(0,1.8,'#ff5aa8',90,.4);p.charco(-1,1.6,'#4fe3ec',60,.3);p.luz(-.6,1,1.9,'#ff5aa0',12,5);
  tubo(w+.1,.06,.06,0,h+.22,.95,K[1]);tubo(.06,.06,3,w/2+.05,h+.22,-.6,K[0]);p.halo(0,h+.25,.95,K[1],70,.3);
  if(l>1){for(let i=0;i<3;i++)tubo(.08,1.1,.08,-1.3+i*.3,h,-1,K[i]);p.halo(-1,h+.6,-1,'#ff4f8b',50,.4);p.aire(1,h,-1.3)}
  if(l===3){const y=h+.3,z=-.3;p.box(.08,1.2,.08,-.6,h,z-.1,'#8a94c0');p.box(.08,1.2,.08,1.2,h,z-.1,'#8a94c0');const g=(x,yy,a,b,k)=>tubo(a,b,.08,.3+x,y+yy,z,k);g(0,.1,1.7,.09,K[0]);g(-.85,.1,.09,1.2,K[0]);g(.85,.1,.09,1.2,K[0]);for(const s of[-1,1]){const q=p.box(.09,.75,.08,.3+s*.62,y+1.2,z,liso(K[0],K[0]));q.rotation.z=s*.62;g(s*.4,1.25,.09,.35,K[0]);g(s*.4,.7,.16,.3,K[3])}g(0,1.25,.8,.09,K[0]);g(0,.5,.2,.1,'#ffffff');for(const s of[-1,1])for(const a of[.42,.6])g(s*1.12,a,.45,.05,K[1]);p.halo(.3,y+.8,z+.2,'#ff4f8b',120,.5)}},
 cine(p,l){
  const h=[2.3,2.8,3.6][l-1],w=3.5;
  p.casa({w,h,d:3,z:.7,muro:ladrillo('#8a2c4c','#9c3a5c','#641c38'),borde:'#ffd23f',techo:yeso('#5a2448','#662c54','#4a1c3c'),fren:(c,e,W,H)=>{for(const x of[4,W-14]){r(c,x-1,H-25,12,17,'#ffd23f');r(c,x,H-24,10,15,x<9?'#2f6fe0':'#2f9a68');r(c,x+3,H-20,4,4,'#ffe6c0');r(c,x+2,H-14,6,2,'#fff');r(e,x,H-24,10,15,'#101828')}luzp(c,e,W/2-10,H-22,20,22,'#ffc860','#c08840');r(c,W/2-1,H-22,2,22,'#5a1030');if(l===3)for(const x of[7,23,39])ven(c,e,x,7,9,12,1,'#ffe98a')},lado:(c,e,W,H)=>{for(let i=0;i<2;i++){r(c,8+i*21,H-24,13,16,'#ffd23f');r(c,9+i*21,H-23,11,14,['#c81c46','#5a3ab0'][i]);r(c,12+i*21,H-19,5,5,'#fff0c8')}}});
  const y=1.55;p.box(w+.2,.75,.95,0,y,1.15,'#3a1030');const m=mat(w+.2,.75,(c,e,W,H)=>{r(c,0,0,W,H,'#fff0c8');r(e,0,0,W,H,'#b08a50');for(let x=1;x<W;x+=4){r(c,x,0,2,1,'#ffd23f');r(e,x,0,2,1,'#ffd23f');r(c,x,H-1,2,1,'#ffd23f');r(e,x,H-1,2,1,'#ffd23f')}});p.box(w+.22,.75,.04,0,y,1.64,m);p.rotulo('CINE MORRO','#b0103c','#ffe9b0',0,y-.02,1.64);
  p.charco(0,2,'#ffd080',110,.42);p.luz(0,1,2.2,'#ffc870',14,5);for(let i=0;i<6;i++)p.halo(-1.6+i*.64,y,1.7,'#ffd060',14,.6);
  if(l>1){p.box(.5,2.4,.16,1.65,h-.6,.85,'#16082c');const q=mat(.46,2.3,(c,e,W,H)=>{r(c,0,0,W,H,'#16082c');const o=T;for(const g of[c,e]){T=g;[...'CINE'].forEach((a,i)=>word(a,1,3+i*9,1,i%2?'#4fe3ec':'#ff4f8b'))}T=o});p.box(.46,2.3,.02,1.65,h-.55,.95,q);p.halo(1.65,h+.6,1,'#ff4f8b',60,.45)}
  if(l===3){for(const s of[-1,1])p.cono(.5,1,s*.9-.2,h+.1,-.6,liso('#ffd23f','#5a3a08'));p.cil(.7,.7,.2,-.2,h,-.6,'#5a2448',16);p.box(.5,.5,.8,-.2,h+.25,-.6,'#2a1e60');p.cil(.18,.18,.3,-.2,h+.35,-.1,liso('#fff','#ffe9b0'),10).rotation.x=Math.PI/2;p.halo(-.2,h+.5,.1,'#fff2c8',60,.6)}},
 hotel(p,l){
  const h=[2.4,3.7,5.2][l-1],w=3.4;
  p.casa({w,h,d:3,z:.8,muro:yeso('#4a6cc0','#587cd0','#3c5aa4'),borde:'#ffe9b0',techo:yeso('#3a4a98','#4454a4','#303f84'),fren:(c,e,W,H)=>{for(let q=0;q<l;q++)for(const x of[6,W/2-5,W-16]){if(q===l-1&&x===W/2-5)continue;ven(c,e,Math.round(x),H-20-q*21,10,12,(x+q*3)%4<3,q%2?'#ff9ac0':'#ffc860');r(c,Math.round(x)-1,H-7-q*21,12,2,'#ffe9b0')}puerta(c,e,Math.round(W/2)-8,H,16,21,'#7a2c50')},lado:(c,e,W,H)=>{for(let q=0;q<l;q++)for(const x of[8,28])ven(c,e,x,H-20-q*21,10,12,rnd()<.6)}});
  p.toldo(0,1.5,.85,1.7,'#ffe9b0','#c81c46');p.rotulo('HOTEL','#ffd23f','#141c50',0,l===1?1.75:h-.95,.92,l>1?2:1);p.box(1.2,.04,1.1,0,0,1.5,'#c81c46');p.maceta(-1.05,1.3,.9);p.maceta(1.05,1.3,.9);p.charco(0,1.9,'#ffcf80',86,.38);p.luz(0,1.1,2,'#ffc070',12,5);
  if(l>1){p.aire(-1,h,-1.4);p.box(1.3,.06,.5,1,h-.0,-1.6,'#8a94c0')}
  if(l===3){p.casa({x:-.2,z:-.1,w:1.8,h:1,d:1.4,y:h,muro:yeso('#587cd0','#668ada','#4766b4'),borde:'#ffe9b0',fren:(c,e,W,H)=>ven(c,e,W/2-5,3,10,9,1,'#ff9ac0')});for(let i=0;i<3;i++){const s=1+i*.45,x=.4+i*.42,y=h+1.2+i*.62,k='#4fe3ec',t=(a,b,X,Y,ro=0)=>{const q=p.box(a*s*.3,b*s*.3,.06,x+X*s*.3,y+Y*s*.3,-.6,liso(k,k));q.rotation.z=ro};t(1,.2,0,0);t(1.25,.2,0,.5,.8);t(1,.2,0,1);}p.halo(.9,h+1.8,-.5,'#4fe3ec',90,.5)}},
 puente(p,l){// cruza el canal: 8 m a lo largo de z
  const M='#8a5a3c',tab=(a,b)=>mat(3.6,b-a,(c,e,W,H)=>{r(c,0,0,W,H,l>1?'#7a70b8':M);for(let y=0;y<H;y+=l>1?8:5){r(c,0,y,W,1,l>1?'#5a5098':'#5a3830');if(l>1)for(let x=(y/8%2)*6;x<W;x+=12)r(c,x,y,1,8,'#5a5098')}for(let i=0;i<30;i++)r(c,rnd()*W,rnd()*H,4,1,l>1?'#8a80c8':'#a87048')});
  const suelo=(a,b)=>p.box(3.6,.22,b-a,0,-.16,(a+b)/2,tab(a,b)),poste=(x,z,h=.8,y=0)=>p.box(.16,h,.16,x,y,z,l>1?'#a898e0':'#6a4434');
  if(!l){suelo(-4.2,-2);suelo(2.6,4.2);for(const x of[-1.7,1.7])for(const z of[-3.9,-2.4,2.9,4])poste(x,z);for(let i=0;i<3;i++){const q=p.box(.3,.08,1.3,-1.1+i*.9,-.1,-1.6,M);q.rotation.x=.25+i*.12}for(const z of[-.6,1.2])for(const x of[-1.5,1.5])p.box(.24,.9,.24,x,-.9,z,'#5a3830');p.box(1.9,.7,.08,0,.35,-3.9,mat(1.9,.7,(c,e,W,H)=>{r(c,0,0,W,H,'#ffd23f');for(let x=-H;x<W;x+=10)for(let y=0;y<H;y++)r(c,x+y,y,5,1,'#2a1650')}));p.box(.1,.5,.1,-.7,0,-3.9,'#6a4434');p.box(.1,.5,.1,.7,0,-3.9,'#6a4434');p.box(.2,.2,.2,.8,1.05,-3.9,liso('#ff5a4a','#ff3a2a'));p.halo(.8,1.15,-3.9,'#ff4a3a',44,.7);return}
  suelo(-4.3,4.3);if(l>1)for(const z of[-2.2,2.2]){p.box(3.7,1,.8,0,-1.1,z,'#6a5eac')}else for(const z of[-2.4,0,2.4])for(const x of[-1.5,1.5])p.box(.26,1,.26,x,-1,z,'#5a3830');
  for(const x of[-1.8,1.8]){for(let z=-4;z<=4;z+=1.6)poste(x,z,.75,.06);p.box(.12,.1,8.4,x,.72,0,l>1?'#c8b8f0':M);if(l===1)p.box(.08,.08,8.4,x,.4,0,M)}
  const fa=(x,z)=>{p.box(.12,1.1,.12,x,.8,z,'#2a8a90');p.box(.3,.3,.3,x,1.85,z,liso('#fff2c8','#ffe9b0'));p.halo(x,2,z,'#ffcf80',44,.75);p.charco(x*.7,z,'#ffb458',80,.34);p.luz(x*.8,1.8,z,'#ffb458',6,4)};
  if(l===1){fa(-1.8,-4);fa(1.8,4)}else for(const x of[-1.8,1.8])for(const z of[-4,0,4])fa(x,z);
  if(l===3){for(const z of[-4.2]){for(const x of[-1.9,1.9]){p.casa({x,z:z+.45,w:.9,h:2.6,d:.9,muro:ladrillo('#7a6ac8','#8a7ad8','#5a4ca0'),borde:'#ffd23f',fren:(c,e,W,H)=>ven(c,e,3,10,8,10,1),lado:(c,e,W,H)=>ven(c,e,3,10,8,10,1)});p.cono(.75,1.1,x,2.7,z,'#e8305a')}p.box(3,.3,.3,0,2.2,z,'#ffd23f')}}},
 paco(p){p.box(1.1,.2,1.1,0,0,0,'#8a7cc8');p.box(.85,.9,.85,0,.2,0,yesoMat('#d8cce8','#e8def4','#b8aad0'));p.box(1,.14,1,0,1.1,0,'#efe6fa');const m=mat(.6,.34,(c,e,W,H)=>{r(c,0,0,W,H,'#ffd23f');r(c,1,1,W-2,H-2,'#c8901e');for(const y of[1,3])r(c,2,y,W-4,1,'#fff2b8')});p.box(.6,.34,.03,0,.5,.44,m);for(const a of[-.18,.18])p.box(.2,.03,.3,a,1.24,.05,'#a898c8');p.halo(0,1.4,.2,'#ffe98a',40,.3);p.charco(0,.6,'#ffe0a0',50,.3)},
 tendal(p){for(const x of[-.8,.8])p.box(.09,1.6,.09,x,0,0,'#c8b8e0');p.box(1.7,.03,.03,0,1.5,0,'#fff');for(const[a,k,h]of[[-.55,'#ff4f8b',.55],[-.1,'#fff',.4],[.25,'#ffd23f',.5],[.6,'#4fe3ec',.35]])p.box(.28,h,.03,a,1.5-h,0,k)},
 farolillo(p){p.box(.7,.1,.7,0,0,0,'#5a48a8');p.box(.1,2.3,.1,0,0,0,'#c8901e');p.box(1.5,.08,.08,0,2.1,0,'#c8901e');[['#ff4f8b',-.65],['#ffd23f',0],['#4fe3ec',.65]].forEach(([k,x],i)=>{const y=i===1?1.4:1.55;p.cil(.2,.2,.34,x,y,.06,liso(k,k),10);p.halo(x,y+.17,.1,k,34,.6)});p.charco(0,.2,'#ffb0a0',70,.36)},
 obra(p){
  p.casa({z:.9,w:2.9,h:1.3,d:2.6,muro:ladrillo('#b8644a','#cc7858','#7e3c38'),techo:tablas('#8a5a3c','#a87048','#5c3a30'),fren:(c,e,W,H)=>{r(c,17,H-17,12,17,'#1a0f38');r(c,W-14,H-16,9,9,'#1a0f38')},lado:(c,e,W,H)=>r(c,15,6,10,10,'#1a0f38')});PIEZAS.andamio(p,2.5);
  for(let i=0;i<3;i++)p.box(.4,.22,.24,-.7+i*.45,1.3,.3,'#cc6a4c');for(let i=0;i<2;i++)p.box(.4,.22,.24,-.5+i*.45,1.52,.3,'#d87a58');p.cil(.02,.5,.4,1.5,0,1.7,'#d8b088')},
 andamio(p,h=3){
  const m='#e8b04a',n='#c07a3c';for(const a of[-1.75,-.58,.58,1.75])p.box(.08,h,.08,a,0,1.25,m);for(const b of[.1,-1,-1.85])p.box(.08,h,.08,1.75,0,b,m);
  for(let y=1.2;y<h;y+=1.2){p.box(3.7,.08,.45,0,y,1.2,n);p.box(3.6,.06,.06,0,y+.42,1.4,m);p.box(.45,.08,3.2,1.72,y,-.3,n);p.box(.06,.06,3.2,1.92,y+.42,-.3,m)}
  p.box(.24,.2,.2,1.1,h-.5,1.34,liso('#fff0c0','#ffe090'));p.halo(1.1,h-.4,1.35,'#ffd070',34,.7);p.charco(0,1.9,'#ffc060',70,.32);p.luz(.6,h-.6,2.2,'#ffc060',8,5)},
 farola(p,on){p.box(.34,.12,.34,0,0,0,'#1f6a70');p.box(.12,2.1,.12,0,0,0,'#2a8a90');p.box(.36,.36,.36,0,2.1,0,liso(on?'#fff2c8':'#3a3270',on?'#ffe9b0':'#000'));p.box(.46,.08,.46,0,2.46,0,'#1f6a70');if(on){p.halo(0,2.28,0,'#ffcf80',50,.8);p.charco(0,0,'#ffb458',95,.42)}},
 maceta(p){p.maceta(0,0,1.25)},
 banco(p){for(let i=0;i<3;i++)p.box(1.5,.08,.16,0,.42,-.12+i*.2,'#c88a50');for(let i=0;i<2;i++)p.box(1.5,.16,.07,0,.62+i*.22,-.25,'#c88a50');for(const x of[-.6,.6]){p.box(.1,.42,.5,x,0,.05,'#1f6a70');p.box(.1,.55,.08,x,.4,-.3,'#1f6a70')}},
 arbol(p){p.box(1,.14,1,0,0,0,'#6a5ab8');p.box(.8,.16,.8,0,.02,0,'#4a2c30');p.box(.24,1.1,.24,0,.1,0,'#7a4a38');p.box(1.25,.8,1.25,0,1,0,'#1f7a58');p.box(1,.6,1,.05,1.7,0,'#2f9a68');p.box(.6,.4,.6,-.05,2.25,.05,'#52c98c');for(const[x,y,z]of[[.5,1.3,.64],[-.3,1.6,.64],[.64,1.7,.1],[.2,2,.5]])p.box(.12,.12,.12,x,y,z,'#ff8fb4')},
 cubo(p){p.box(1.3,.85,.8,0,.1,0,'#2f8a78');for(let i=0;i<4;i++)p.box(.06,.7,.04,-.48+i*.32,.16,.41,'#1f5f58');p.box(1.4,.12,.95,0,.95,0,'#48b09a');for(const x of[-.5,.5])p.box(.16,.14,.16,x,0,.3,'#120a28')},
 buzon(p){p.box(.12,.7,.12,0,0,0,'#5a48a8');p.box(.62,.6,.5,0,.65,0,'#ffd23f');p.box(.62,.12,.5,0,1.25,0,'#c8701e');p.box(.4,.06,.02,0,1,.26,'#5a1030')},
 puesto(p){for(const x of[-.7,.7])for(const z of[-.45,.45])p.box(.08,1.5,.08,x,0,z,'#c88a50');p.box(1.5,.6,1,0,.1,0,tablasMat('#c07e4c'));p.toldo(0,1.6,-.2,1.7,'#fff4e0','#2fb87a');p.toldo(0,1.75,-.75,1.7,'#fff4e0','#2fb87a');for(let i=0;i<4;i++)p.box(.24,.2,.3,-.5+i*.33,.7,.2,['#ff8fb4','#ffd23f','#4fe3ec','#ff8fb4'][i]);p.halo(0,1,.4,'#ffc860',40,.4);p.charco(0,.7,'#ffb050',50,.3)},
 fuente(p){const a=liso('#fff8f0','#8a88a0');p.cil(1.65,1.75,.4,0,0,0,'#8a7cc8',20);p.cil(1.5,1.5,.06,0,.38,0,a,20);p.cil(.3,.4,1.1,0,.2,0,'#a898e0');p.cil(.85,.5,.25,0,1.2,0,'#a898e0',16);p.cil(.75,.75,.05,0,1.42,0,a,16);p.cil(.12,.16,.5,0,1.4,0,'#a898e0');for(let i=0;i<8;i++){const t=i*Math.PI/4;p.box(.09,1,.09,Math.cos(t)*.85,.42,Math.sin(t)*.85,a)}p.box(.09,.5,.09,0,1.8,0,a);p.halo(0,1.3,0,'#e8e4ff',90,.4);p.charco(0,.8,'#c8c0ff',100,.35)},
 siesta(p){const o=()=>liso('#ffd23f','#5a3a08');p.box(3,.5,2.6,0,0,0,'#5a48a8');p.box(2.6,.3,2.2,0,.5,0,'#7a68c8');const e=(x,y,z,a,b,c)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),o());q.scale.set(a,b,c);q.position.set(x,y,z);q.castShadow=true;p.g.add(q)};e(0,1.25,0,1.15,.6,.85);e(.75,1.35,.45,.55,.5,.5);p.cono(.24,.45,.5,1.7,.45,o());p.cono(.24,.45,1,1.7,.45,o());e(-.7,1,.75,.75,.17,.17);p.rotulo('ZZZ','#ffe98a','#2a1650',0,.06,1.32,1);p.halo(0,1.4,.3,'#ffd23f',90,.4);p.charco(0,1.5,'#ffd060',90,.35)},
 valla(p){const m=mat(1.9,.8,(c,e,W,H)=>{for(let x=0;x<W;x+=5){r(c,x,0,4,H,'#7a5a9c');r(c,x+4,0,1,H,'#2a1c50')}r(c,0,3,W,1,'#4c3870')});p.box(1.95,.85,.1,0,0,0,m)},
 gran0(p){p.box(4,.08,4,0,0,0,tierraMat());for(const x of[-1.9,1.9])for(const z of[-1.9,1.9])p.box(.14,.7,.14,x,0,z,'#c88a50');for(const s of[-1,1]){p.box(3.8,.06,.04,0,.55,s*1.9,'#ffd23f');p.box(.04,.06,3.8,s*1.9,.55,0,'#ffd23f')}for(const x of[-.9,.9])p.box(.1,1.3,.1,x,0,.6,'#8a5a3c');p.rotulo('OBRA','#ffd23f','#5a1030',0,1,.68,1);p.box(.9,.5,.7,-1,.08,-.8,'#b8644a');p.cil(.02,.7,.6,1,.08,-.8,'#d8b088')},
 faro(p,l){const R=(a,b,h,y,k)=>p.cil(a,b,h,0,y,0,k,18);p.cil(2,2.3,.9,0,-.75,0,'#6a5eac',9);p.cil(1.7,2,.3,0,.15,0,'#7a6ec0',9);
  const h=[1.6,3.6,5.4][l-1],n=l*2;for(let i=0;i<n;i++){const a=1.1-i*.07,q=h/n;R(a-.05,a,q,.45+i*q,i%2?'#f4f0ff':'#e8305a')}p.box(.6,1,.1,0,.45,1.06,'#3a1438');p.box(.3,.35,.05,0,.95,1.12,liso('#ffc860','#ffc860'));
  if(l>1){for(let i=1;i<l+1;i++)p.box(.32,.42,.08,.1,.6+i*1.3,1.02-i*.1,liso('#ffd080','#ffc860'));R(1.05,1.05,.14,.45+h,'#c8b8f0');for(let i=0;i<10;i++){const a=i/10*6.28;p.box(.06,.4,.06,Math.cos(a)*.95,.55+h,Math.sin(a)*.95,'#ffd23f')}R(.5,.5,.85,.58+h,liso('#fff6d0','#ffe9a0'));p.cono(.85,.8,0,1.4+h,0,'#e8305a',12);p.halo(0,1+h,.3,'#ffe9a0',l>2?130:70,.6);p.luz(0,1+h,1.6,'#ffe0a0',10,6)}
  if(l>2){p.cil(1.1,1.2,.35,1.6,-.6,2.5,'#8a5a3c',12);p.box(1.5,.35,1.2,1.6,-.2,2.5,'#ff8fb4');p.box(1.3,.12,1,1.6,.15,2.5,'#ffc0d8');for(const x of[-.75,.75])for(const z of[-.6,.6])p.box(.16,.16,.16,1.6+x,-.1,2.5+z,'#ffd23f');p.halo(1.6,.2,2.5,'#ffe9a0',90,.65);p.luz(1.6,2,2.5,'#fff0c0',14,4)}p.charco(0,1.6,'#ffd890',90,.3)},
 luna(p,l){const m='#e8a83c',n='#b87a28';p.box(4,.12,4,0,0,0,tierraMat());p.box(1.5,.5,1.5,-1.1,.1,-1,'#6a5eac');const H=5.6;for(const a of[-1.55,-.65])for(const b of[-1.45,-.55])p.box(.11,H,.11,a,.5,b,m);for(let y=.9;y<H;y+=.8){p.box(1,.07,.07,-1.1,y,-.55,n);p.box(.07,.07,1,-.65,y,-1,n);const q=p.box(.07,1.15,.06,-1.1,y-.1,-.55,n);q.rotation.z=.85}
  p.box(4.4,.22,.22,.5,H+.4,-1,m);p.box(.9,.6,.7,-1.5,H,-1,'#e8305a');p.box(.9,.5,.8,-1.1,H-.4,-.6,'#ffe9b0');p.box(.04,l===1?2.6:.7,.04,1.5,l===1?H-2.2:H-.3,-1,'#fff');p.box(.2,.2,.2,2.6,H+.62,-1,liso('#ff5a4a','#ff3a2a'));p.halo(2.6,H+.75,-1,'#ff4a3a',40,.6);
  if(l===1){p.box(1.6,1.6,1.6,1.1,.12,.6,mat(1.6,1.6,(c,e,W,H)=>{tablas('#a8784c','#b88858','#7a5030')(c,W,H);r(c,2,8,W-4,9,'#5a3420');word2(c,'LUNA',2,9,'#ffd23f')}));p.box(.7,.7,.7,-.6,.12,1.3,'#b98048')}
  else{const s=l===2?1.25:1.75,y=l===2?H-1.7:H-2.1,g=new THREE.SphereGeometry(s,26,18,0,l===2?Math.PI:Math.PI*2),q=new THREE.Mesh(g,mat(8,4,(c,e,W,H)=>{r(c,0,0,W,H,'#fff0b8');r(e,0,0,W,H,'#b89a50');for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H,t=2+rnd()*5;r(c,x,y,t,t*.8,'#e0c078');r(e,x,y,t,t*.8,'#8a7038')}}));q.material.side=THREE.DoubleSide;q.position.set(1.5,y,-1);q.rotation.y=l===2?.2:.6;q.castShadow=true;p.g.add(q);p.halo(1.5,y,-1,'#ffe9a0',l===2?120:190,.5);p.charco(1.5,.4,'#ffe9a0',130,.4);p.luz(1.6,y-.6,1.4,'#ffe8a8',22,8)}},
 ovillo(p,l){const s=[1,1.55,2.2][l-1];p.box(4,.12,4,0,0,0,tierraMat());p.cil(s*.8,s*.95,.35,0,.12,0,'#8a7cc8',18);const q=new THREE.Mesh(new THREE.SphereGeometry(s,26,18),mat(7,3.5,(c,e,W,H)=>{r(c,0,0,W,H,'#ff6a9a');for(let i=0;i<W;i+=5)for(let y=0;y<H;y++)r(c,(i+y*.7)%W,y,2,1,'#d8457a');for(let i=0;i<W;i+=11)for(let y=0;y<H;y++)r(c,(i+W-y*.9)%W,y,2,1,'#ffc0d4')}));q.position.set(0,s+.35,0);q.rotation.set(.4,.7,.3);q.castShadow=true;p.g.add(q);
  for(const a of l>1?[-1,1]:[1]){const g=p.cil(.07,.09,s*3,a*s*.15,s*.7,-s*.2,'#ffe0a8',8);g.rotation.z=a*.55;g.position.y=s*1.6;const b=p.box(.26,.26,.26,-a*s*.72,s*2.75,-s*.2,'#ffd23f')}
  for(let i=0;i<9;i++)p.box(.35,.05,.09,s*.7+i*.13,.13,1+Math.sin(i)*.25,'#ff8fb4').rotation.y=Math.sin(i*1.3)*.8;if(l>1)for(const x of[-1.7,1.7]){p.box(.12,1,.12,x,.1,1.75,'#2a8a90');p.box(.26,.26,.26,x,1.1,1.75,liso('#fff2c8','#ffe9b0'));p.halo(x,1.25,1.75,'#ffcf80',44,.7)}p.halo(0,s,.6,'#ff8fb4',70+l*28,.28);p.charco(0,1.4,'#ff9ac0',110,.36);p.luz(.4,s,s+1.6,'#ffc0d8',14,7)},
 rascador(p,l){const c=mat(3,3,(c,e,W,H)=>{r(c,0,0,W,H,'#d8b078');for(let y=0;y<H;y+=3){r(c,0,y,W,1,'#a87c48');if(rnd()<.5)r(c,rnd()*W,y+1,6,1,'#f0d0a0')}}),f='#8a54c8',g='#a878e0';p.box(4,.12,4,0,0,0,tierraMat());p.box(3.2,.35,3.2,0,.12,0,f);p.box(3,.08,3,0,.47,0,g);
  const pl=(x,y,z,w)=>{p.box(w,.24,w,x,y,z,f);p.box(w-.15,.07,w-.15,x,y+.24,z,g)};p.cil(.42,.42,2,-.6,.5,-.5,c,14);pl(-.4,2.5,-.4,1.9);p.cil(.3,.3,1.1,1,.5,1,c,12);pl(1,1.6,1,1.1);
  if(l>1){p.cil(.4,.4,2,.1,2.8,-.6,c,14);pl(.1,4.8,-.5,1.8);p.box(1.1,.9,1.1,-1,2.8,-.7,f);p.box(.5,.5,.05,-1,2.95,-.13,'#1a0c34');p.box(.03,.8,.03,.75,4,.2,'#fff');p.box(.26,.26,.26,.75,3.8,.2,'#ff4f8b')}
  if(l>2){p.cil(.36,.36,1.9,-.2,5.1,-.6,c,14);pl(-.2,7,-.6,1.7);p.box(.05,1.1,.05,.3,7.3,-1,'#fff');p.box(.7,.42,.04,.67,7.95,-1,'#ffd23f');for(const x of[-.85,.45])p.halo(x,7.2,.2,'#ffd23f',26,.6)}p.halo(.75,3.9,.3,'#ff8fb4',30,l>1?.35:0);p.charco(0,1.7,'#ffc890',100,.32);p.luz(1,3,2.6,'#ffd0a0',14,8);if(l>1)p.luz(.6,6,2,'#ffd0a0',12,7)},
 reloj(p){p.box(.8,.2,.8,0,0,0,'#5a48a8');p.box(.3,1.3,.3,0,.2,0,'#8a5a3c');p.box(1.3,1.3,.3,0,1.4,0,mat(1.3,1.3,(c,e,W,H)=>{r(c,0,0,W,H,'#ffd23f');r(c,2,2,W-4,H-4,'#fff4dc');r(e,2,2,W-4,H-4,'#a89868');for(let i=0;i<12;i++){const a=i/12*6.28;r(c,W/2+Math.sin(a)*6.5-1,H/2-Math.cos(a)*6.5-1,2,2,'#4f86d8')}r(c,W/2,H/2-5,1,5,'#1a0c34');r(c,W/2-3,H/2+1,4,1,'#1a0c34')}));p.cono(.55,.5,0,2.7,0,'#e8305a');p.halo(0,2.05,.2,'#ffe9a0',50,.45);p.charco(0,.6,'#ffe0a0',50,.3)},
 arco(p){for(const x of[-.8,.8]){p.box(.16,2,.16,x,0,0,'#e8305a');p.box(.3,.2,.3,x,0,0,'#5a48a8')}p.box(1.9,.3,.18,0,2,0,'#e8305a');p.box(1.3,.3,.18,0,2.3,0,'#e8305a');for(let i=0;i<7;i++){const k=['#ffd23f','#4fe3ec','#5cf08a','#ff8fb4'][i%4],y=i<1||i>5?2.05:2.2;p.box(.14,.14,.1,-.78+i*.26,y,.14,liso(k,k));p.halo(-.78+i*.26,y+.07,.2,k,20,.7)}p.charco(0,.4,'#ff9ac0',60,.34)},
 monolito(p){p.caja(0,0,1.1,0,.1);p.caja(.1,-.05,.85,1.1,.5);p.caja(-.05,0,.65,1.95,.2);p.caja(.05,0,.4,2.6,.7);p.box(.2,.1,.2,.05,3,0,'#ff4f8b');p.halo(0,1.6,.4,'#ffd8a0',50,.25)},
 mascaron(p){p.box(.8,.2,.8,0,0,0,'#5a48a8');p.box(.12,1.6,.12,0,.2,0,'#c8901e');p.box(1.7,.85,.16,0,1.5,0,mat(1.7,.85,(c,e,W,H)=>{r(c,0,0,W,H,'#8a2be0');r(c,0,0,W,2,'#c89aff');for(const x of[4,W-11]){r(c,x,4,7,5,'#1a0c34');r(e,x+2,5,3,3,'#ffd23f');r(c,x+2,5,3,3,'#ffd23f')}r(c,W/2-1,2,3,3,'#ffd23f')}));for(const s of[-1,1]){const q=p.box(.34,.34,.12,s*.62,2.25,0,'#8a2be0');q.rotation.z=.78}for(const[x,k]of[[-.6,'#5cf08a'],[0,'#ffd23f'],[.6,'#ff4f8b']])p.box(.12,.55,.06,x,2.35+(x?0:.15),-.05,k);p.halo(0,1.9,.2,'#c89aff',50,.4)},
 cama(p){for(const x of[-.75,.75])for(const z of[-.45,.45])p.box(.12,.3,.12,x,0,z,'#7a4a38');p.box(1.7,.22,1.05,0,.3,0,'#a8684a');p.box(1.6,.22,.95,0,.5,0,'#eef0ff');p.box(1.05,.1,1.02,.3,.68,0,'#4f6ad8');p.box(.4,.18,.7,-.55,.7,0,'#ffffff');p.box(.12,.95,1.05,-.86,.3,0,'#7a4a38');for(let i=0;i<4;i++)p.box(.12,.02,.12,.05+i*.22,.785,(i%2-.5)*.5,'#ffe98a');p.halo(0,.9,.2,'#c8b8ff',46,.3)},
 sardinon(p){p.box(1,.4,1,0,0,0,'#8a7cc8');p.box(.14,.5,.14,0,.4,0,'#ffd23f');const e=(x,y,a,b,c,k)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),liso(k,'#1a2c50'));q.scale.set(a,b,c);q.position.set(x,y,0);q.castShadow=true;p.g.add(q)};e(0,1.35,.95,.42,.3,'#8ab8e8');e(.05,1.24,.8,.3,.32,'#d8ecff');const c=p.cono(.45,.6,-1.05,1.05,0,'#5a8ac8');c.rotation.z=-1.57;c.position.set(-1.05,1.35,0);p.box(.12,.12,.68,.6,1.38,0,'#0a0a18');p.box(.4,.25,.06,0,1.72,0,'#5a8ac8');p.halo(0,1.4,.3,'#8ae0ff',56,.4)},
 sabana(p){const m=liso('#eef0ff','#4a4c78');p.cil(.45,.75,1.3,0,.1,0,m,12);const q=new THREE.Mesh(new THREE.SphereGeometry(.5,14,10),m);q.position.set(0,1.5,0);q.castShadow=true;p.g.add(q);for(const s of[-1,1])p.cono(.22,.42,s*.28,1.78,0,m);for(const s of[-1,1])p.box(.13,.24,.08,s*.17,1.42,.46,'#1a0c34');p.halo(0,1.3,.3,'#c8d0ff',70,.5);p.charco(0,.5,'#c8d0ff',54,.34)},
 cajon(p){p.caja(0,0,.8,0,.35);for(const s of[-1,1]){const q=p.box(.34,.04,.8,s*.52,.86,0,'#d8a468');q.rotation.z=s*-.5}p.box(.62,.02,.62,0,.8,0,'#3a2010')},
 cartel(p){for(const x of[-.7,.7])p.box(.1,1.4,.1,x,0,0,'#8a5a3c');p.rotulo('SOLAR','#ffd23f','#5a1030',0,1,.05,1)}
};
const tierraMat=()=>mat(4,4,(c,e,W,H)=>{r(c,0,0,W,H,'#4a3f8e');for(let y=0;y<H;y+=8)for(let x=0;x<W;x+=8){r(c,x,y,8,1,'#3a3078');r(c,x,y,1,8,'#3a3078');if(rnd()<.3)r(c,x+1,y+1,7,7,'#564aa0')}}),word2=(c,s,x,y,k)=>{const o=T;T=c;word(s,x,y,1,k);T=o};
const E2=(c,e,x,y)=>{for(let j=-6;j<=6;j++)for(let i=-6;i<=6;i++){const q=Math.hypot(i,j);if(q<6.4){r(c,x+i,y+j,1,1,q>5?'#5a48a8':'#fff6d8');if(q<=5)r(e,x+i,y+j,1,1,'#d8c890')}}r(c,x,y-4,1,5,'#120a28');r(c,x,y,4,1,'#120a28');r(e,x,y-4,1,5,'#000');r(e,x,y,4,1,'#000')};
const azulejo=(a,b,l,k)=>(c,W,H)=>{r(c,0,0,W,H,a);for(let y=0;y<H;y+=6)for(let x=0;x<W;x+=6){if(rnd()<.25)r(c,x,y,5,5,b);r(c,x+5,y,1,6,l);r(c,x,y+5,6,1,l)}r(c,0,H-7,W,7,k)};
const yesoMat=(a,b,l)=>mat(.85,.9,(c,e,W,H)=>yeso(a,b,l)(c,W,H));
const tablasMat=k=>mat(1.5,.6,(c,e,W,H)=>{r(c,0,0,W,H,k);for(let x=0;x<W;x+=4)r(c,x,0,1,H,'#8a5232')});

/* ---------- Fondo: suelo, calles, agua y barrio a oscuras ---------- */
export const NX=14,NZ=28;
function fondo(){
 const p=new Pieza(),A=40,B=84,ox=-13,oz=-15; // metros: esquina del dibujo
 const pinta=mat(A+16,B,(c,e,W,H)=>{const X=x=>(x-ox)*S,Y=z=>(z-oz)*S,Z=(x0,z0,x1,z1,f)=>f(X(x0),Y(z0),(x1-x0)*S,(z1-z0)*S);
  const adoq=(x,y,w,h,giro)=>{r(c,x,y,w,h,'#221a52');const m=giro?h:w,n=giro?w:h;for(let b=0,j=0;b<n;b+=5,j++)for(let a=(j%2)*4;a<m;a+=9){const q=rnd(),k=q<.3?'#3e337e':q<.6?'#372d72':'#312868';if(giro){r(c,x+b,y+a,4,8,k);r(c,x+b,y+a,1,8,'#4a3e90')}else{r(c,x+a,y+b,8,4,k);r(c,x+a,y+b,8,1,'#4a3e90')}}};
  const acera=(x,y,w,h)=>{r(c,x,y,w,h,'#54489c');for(let b=0;b<h;b+=8)for(let a=0;a<w;a+=8){r(c,x+a,y+b,8,1,'#41367e');r(c,x+a,y+b,1,8,'#41367e');if(rnd()<.2)r(c,x+a+1,y+b+1,7,7,'#5e52aa')}};
  const solar=(x,y,w,h)=>{r(c,x,y,w,h,'#3a2f7c');for(let i=0;i<w*h/90;i++)r(c,x+rnd()*w,y+rnd()*h,3,1,rnd()<.5?'#45398c':'#322870');for(let i=0;i<=w;i+=32)for(let j=0;j<=h;j+=32){r(c,x+i-2,y+j,5,1,'#5e50ae');r(c,x+i,y+j-2,1,5,'#5e50ae')}};
  r(c,0,0,W,H,'#231a54');for(let i=0;i<9000;i++)r(c,rnd()*W,rnd()*H,3,1,rnd()<.5?'#292060':'#1e164a');
  const L=ox,R1=ox+A+16,T0=oz,T1=oz+B;
  // calles que siguen fuera del mapa
  Z(L,8,R1,12,adoq);Z(12,T0,16,24,(x,y,w,h)=>adoq(x,y,w,h,1));Z(-5,T0,-2,8,(x,y,w,h)=>adoq(x,y,w,h,1));Z(28,T0,31,20,(x,y,w,h)=>adoq(x,y,w,h,1));Z(L,-5,R1,-2,adoq);
  Z(L,20,R1,24,acera);Z(L,32,R1,36,acera);Z(L,44,R1,48,adoq);Z(12,36,16,T1,(x,y,w,h)=>adoq(x,y,w,h,1));Z(-5,36,-2,T1,(x,y,w,h)=>adoq(x,y,w,h,1));Z(28.9,36,31.9,T1,(x,y,w,h)=>adoq(x,y,w,h,1));Z(L,56.9,R1,60,adoq);Z(12.8,8.8,15.2,11.2,adoq);
  for(const[a,b,q,d]of[[0,0,12,8],[16,0,28,8],[0,12,12,20],[16,12,28,20],[0,36,12,44],[16,36,28,44],[0,48,12,56],[16,48,28,56]]){Z(a,b,q,d,solar);Z(a-.9,b-.9,q+.9,b,acera);Z(a-.9,d,q+.9,d+.9,acera);Z(a-.9,b,a,d,acera);Z(q,b,q+.9,d,acera)}
  for(let z=T0;z<20;z+=1.6)if(z<7||z>12.5)Z(13.9,z,14.1,z+.8,(x,y,w,h)=>r(c,x,y,w,h,'#8a7cd0'));for(let x=0;x<28;x+=1.6)if(x<11.5||x>16)Z(x,9.9,x+.8,10.1,(a,y,w,h)=>r(c,a,y,w,h,'#8a7cd0'));
  for(let z=36.4;z<56;z+=1.6)if(z<43||z>48.5)Z(13.9,z,14.1,z+.8,(x,y,w,h)=>r(c,x,y,w,h,'#8a7cd0'));for(let x=0;x<28;x+=1.6)if(x<11.5||x>16)Z(x,45.9,x+.8,46.1,(a,y,w,h)=>r(c,a,y,w,h,'#8a7cd0'));Z(12.8,44.8,15.2,47.2,adoq);for(let i=0;i<5;i++)for(const z of[44.1,47.2])Z(12.2+i*.75,z,12.6+i*.75,z+.7,(x,y,w,h)=>r(c,x,y,w,h,'#b8acf0'));
  for(let i=0;i<5;i++){Z(12.2+i*.75,8.1,12.6+i*.75,8.8,(x,y,w,h)=>r(c,x,y,w,h,'#b8acf0'));Z(12.2+i*.75,11.2,12.6+i*.75,11.9,(x,y,w,h)=>r(c,x,y,w,h,'#b8acf0'))}
 });
 const plano=(w,d,m,x,y,z)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,d),m);q.rotation.x=-Math.PI/2;q.position.set(x+w/2,y,z+d/2);q.receiveShadow=true;p.g.add(q);return q};
 // Dos trozos de tierra con el canal en medio (z de 24 a 32)
 const tierra=(z0,z1)=>{const m=pinta.clone(),u=(z1-z0)/B,v=1-(z1-oz)/B;for(const k of['map','emissiveMap']){m[k]=pinta[k].clone();m[k].repeat.set(1,u);m[k].offset.set(0,v);m[k].needsUpdate=true}plano(A+16,z1-z0,m,ox,0,z0)};tierra(oz,24);tierra(32,oz+B);
 plano(80,8,mat(80,8,(c,e,W,H)=>{r(c,0,0,W,H,'#152a6a');for(let i=0;i<1900;i++){const x=rnd()*W,y=rnd()*H,l=4+rnd()*12;r(c,x,y,l,1,rnd()<.5?'#2450a0':'#1b3a86')}for(let i=0;i<260;i++){const x=W*.2+rnd()*W*.5,y=rnd()*H;r(c,x,y,3+rnd()*6,1,'#c88a50');r(e,x,y,3,1,'#5a3a14')}}),-25,-.7,24);
 p.box(80,.7,.3,15,-.7,24.05,'#4a3f8e');p.box(80,.12,.3,15,0,32.15,'#6a5eb4');
 const osc=(x,z,w,h,d=3.4)=>p.casa({x,z,w,h,d,muro:[ladrillo('#33286c','#3a2e78','#281f58'),yeso('#30276a','#382e76','#2a2160'),ladrillo('#2b2562','#332c6e','#221c50')][rnd()*3|0],borde:'#41367e',techo:yeso('#2a2160','#30276a','#241c54'),fren:(c,e,W,H)=>{for(let y=8;y<H-22;y+=16)for(let i=6;i<W-9;i+=15)ven(c,e,i,y,8,9,rnd()<.08);r(c,W/2-6,H-17,12,17,'#1a1240')},lado:(c,e,W,H)=>{for(let y=8;y<H-14;y+=16)for(let i=8;i<W-9;i+=16)ven(c,e,i,y,8,9,rnd()<.06)}});
 for(const z of[-5.4,-10,-14])for(let x=-10;x<44;x+=4.1){if(x>10.4&&x<17.6)continue;osc(x,z,3.5,2.4+rnd()*2.6)}
 for(const x of[-7.2,-11])for(const z of[2.6,6.9,16,20,39.5,43.8,52,56])if(x<-8||z<30||z>45)osc(x,z,3.5,2.2+rnd()*1.8);
 for(const x of[33.2,37.4,41.6])for(const z of[2.6,6.9,16,20,39.5,43.8,52,56])if(x>34||(z>7&&z<30)||z>45)osc(x,z,3.5,1.7+rnd()*.8);
 return p}

/* ---------- Fotos ---------- */
const cam=(w,h,x=0,y=0,z=0)=>{const c=new THREE.OrthographicCamera(-w/2/ESC,w/2/ESC,h/2/ESC,-h/2/ESC,.1,400);c.position.set(x+Math.sin(YAW)*Math.cos(EL)*150,y+Math.sin(EL)*150,z+Math.cos(YAW)*Math.cos(EL)*150);c.lookAt(x,y,z);c.updateMatrixWorld();return c};
export const foto=(p,w,h,c,sombra=1)=>{const s=new THREE.Scene();s.add(p.g);s.add(new THREE.AmbientLight(sombra?'#8878e8':'#a48cf0',sombra?1.35:1.9));const m=new THREE.DirectionalLight('#b0b4ff',1.45);const t=c.userData.t||[0,0,0];m.position.set(t[0]+10,26,t[2]+22);m.target.position.set(...t);s.add(m,m.target);m.castShadow=true;m.shadow.mapSize.set(4096,4096);const q=c.userData.q||9;Object.assign(m.shadow.camera,{left:-q,right:q,top:q,bottom:-q,far:120});m.shadow.bias=-.0005;m.shadow.normalBias=.03;
 if(sombra&&!p.aire0){const f=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.ShadowMaterial({color:'#0a0628',opacity:.42}));f.rotation.x=-Math.PI/2;f.position.y=.002;f.receiveShadow=true;s.add(f)}
 const g=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});g.setClearColor(0,0);g.setPixelRatio(D);g.setSize(w,h);g.shadowMap.enabled=true;g.shadowMap.type=THREE.PCFShadowMap;g.render(s,c);const o=cv(w*D,h*D);o.getContext('2d').drawImage(g.domElement,0,0);g.dispose();g.forceContextLoss();return o};
const recorta=o=>{const d=o.getContext('2d').getImageData(0,0,o.width,o.height).data;let a=1e9,b=1e9,c=0,e=0;for(let y=0;y<o.height;y++)for(let x=0;x<o.width;x++)if(d[(y*o.width+x)*4+3]>6){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);e=Math.max(e,y)}const q=cv(c-a+1,e-b+1);q.getContext('2d').drawImage(o,-a,-b);return[q,a,b]};
const W=560,H=520,PX=280,PY=350;
const hacer=(n,args=[],giro=0)=>{semilla(n.length*31+(args[0]||0)*7+(args[1]||0));const p=new Pieza();PIEZAS[n](p,...args);p.g.rotation.y=giro?Math.PI/2:0;p.g.updateMatrixWorld();
 // la cámara apunta de modo que el origen caiga en (PX,PY)
 const c=cam(W,H);c.setViewOffset(W,H,W/2-PX,H/2-PY,W,H);c.updateProjectionMatrix();const[o,x,y]=recorta(foto(p,W,H,c));
 const hs=p.halos.map(([a,b,d,k,rad,al,s])=>{const v=new THREE.Vector3(a,b,d).applyMatrix4(p.g.matrixWorld).project(c);return[+((v.x+1)/2*W-PX).toFixed(1),+((1-v.y)/2*H-PY).toFixed(1),k,rad,al,s]});
 let rot;if(p.rot){const[a,b,d,w,h,k,bg]=p.rot,v=new THREE.Vector3(a-w/2,b+h,d+.1).applyMatrix4(p.g.matrixWorld).project(c);rot=[+((v.x+1)/2*W-PX).toFixed(1),+((1-v.y)/2*H-PY).toFixed(1),w,h,k,bg]}
 /* camino de un vagón: punto en la foto, hacia dónde mira, si lo tapa algo y su altura */
 let via;if(p.via){const ray=new THREE.Raycaster(),oj=new THREE.Vector3(Math.sin(YAW)*Math.cos(EL),Math.sin(EL),Math.cos(YAW)*Math.cos(EL)),n=p.via.length;via=p.via.map((q,i)=>{const a=p.via[(i+n-1)%n],b=p.via[(i+1)%n],v=new THREE.Vector3(...q);ray.set(new THREE.Vector3(q[0],q[1]+.75,q[2]),oj);const t=ray.intersectObject(p.tapa||new THREE.Group(),true).length?1:0,u=v.project(c);return[+((u.x+1)/2*W-PX).toFixed(1),+((1-u.y)/2*H-PY).toFixed(1),((Math.round(Math.atan2(b[0]-a[0],b[2]-a[2])/Math.PI*8)%16)+16)%16,t,+q[1].toFixed(2)]})}
 let tej;if(DEC.includes(n)&&args[0]>1)tej=tejado(p,c);
 return{img:o,x:x/D-PX,y:y/D-PY,halos:hs,rot,tej,via}};
/* Un sitio llano del tejado, a la vista de la cámara, donde quepa un gato */
const DEC=['ayto','bar','rasca','atunes','leche','hilos','cajas','neon','cine','hotel','casa','tienda'];
function tejado(p,c){const r=new THREE.Raycaster(),ab=new THREE.Vector3(0,-1,0),oj=new THREE.Vector3(Math.sin(YAW)*Math.cos(EL),Math.sin(EL),Math.cos(YAW)*Math.cos(EL)),alto=(x,z)=>{r.set(new THREE.Vector3(x,20,z),ab);const h=r.intersectObject(p.g,true)[0];return h?h.point.y:0};let m=null,v=-1e9;
 for(let x=-1.6;x<=1.4;x+=.2)for(let z=-1.6;z<=1.4;z+=.2){const y=alto(x,z);if(y<1.4)continue;let ok=1;for(const[a,b]of[[.3,0],[-.3,0],[0,.3],[0,-.3]])if(Math.abs(alto(x+a,z+b)-y)>.04){ok=0;break}if(!ok)continue;let tapado=0;for(const h of[.4,.75,1.1]){r.set(new THREE.Vector3(x,y+h,z),oj);if(r.intersectObject(p.g,true).length)tapado++}const q=y-tapado*3+(x+z)*.25;if(q>v){v=q;m=[x,y,z]}}
 if(!m)return;const w=new THREE.Vector3(...m).project(c);return[+((w.x+1)/2*W-PX).toFixed(1),+((1-w.y)/2*H-PY).toFixed(1)]}
export const LISTA=[];
for(const g of[0,1]){for(const n of['ayto','bar','rasca','atunes','leche','hilos','cajas','neon','cine','hotel'])for(const l of[1,2,3])LISTA.push([`${n}${l}${g?'g':''}`,n,[l],g]);for(const v of[0,1,2])for(const l of[1,2,3])LISTA.push([`casa${v}${l}${g?'g':''}`,'casa',[l,v],g]);LISTA.push([`obra${g?'g':''}`,'obra',[],g],[`andamio${g?'g':''}`,'andamio',[3],g],[`banco${g?'g':''}`,'banco',[],g],[`valla${g?'g':''}`,'valla',[],g])}
for(const l of[1,2,3])LISTA.push([`muelle${l}`,'muelle',[l],0]);for(const l of[0,1,2,3])LISTA.push([`puente${l}`,'puente',[l],0]);LISTA.push(['casino','casino',[],1],['farola','farola',[1],0],['farola0','farola',[0],0]);for(const n of['maceta','arbol','cubo','buzon','puesto','fuente','siesta','cartel','paco','tendal','farolillo','cajon','reloj','arco','monolito','mascaron','cama','sardinon','sabana','gran0'])LISTA.push([n,n,[],0]);
for(const n of['faro','luna','ovillo','rascador'])for(const l of[1,2,3])LISTA.push([n+l,n,[l],0]);
export const pieza=n=>{const[,k,a,g]=LISTA.find(q=>q[0]===n);return hacer(k,a,g)};
// Hoja con todas las piezas y sus medidas
export function hojas(ancho=2048,L=LISTA){const P=L.map(([n,k,a,g])=>({n,...hacer(k,a,g)})).sort((a,b)=>b.img.height-a.img.height),M={},H=[];let c,x=0,y=0,f=0;const nueva=()=>{c=cv(ancho,ancho);H.push({c,alto:0});x=y=f=0};nueva();
 for(const p of P){const w=p.img.width+4,h=p.img.height+4;if(x+w>ancho){x=0;y+=f;f=0}if(y+h>ancho)nueva();c.getContext('2d').drawImage(p.img,x+2,y+2);M[p.n]={h:H.length-1,m:[x+2,y+2,p.img.width,p.img.height],o:[p.x,p.y],luz:p.halos,...(p.rot&&{rot:p.rot}),...(p.tej&&{tej:p.tej}),...(p.via&&{via:p.via})};x+=w;f=Math.max(f,h);H.at(-1).alto=Math.max(H.at(-1).alto,y+h)}
 return{M,img:H.map(q=>{const o=cv(ancho,q.alto);o.getContext('2d').drawImage(q.c,0,0);return o.toDataURL('image/webp',.92)})}}
export function suelo(){semilla(3);const w=2500,h=1720,x0=14,z0=27,c=cam(w,h,x0,0,z0);c.userData={t:[x0,0,z0],q:62};const o=foto(fondo(),w,h,c,0),q=o.getContext('2d'),v=new THREE.Vector3(0,0,0).project(c);
 // los bordes se funden con la noche
 const tapa=(a,b,eje)=>{q.setTransform(21.2132*D,10.6066*D,-21.2132*D,10.6066*D,(v.x+1)/2*w*D,(1-v.y)/2*h*D);const g=eje?q.createLinearGradient(0,a,0,b):q.createLinearGradient(a,0,b,0);g.addColorStop(0,'#0a0820');g.addColorStop(1,'#0a082000');q.fillStyle=g;q.fillRect(-200,-200,500,500)};
 q.globalCompositeOperation='destination-over';q.fillStyle='#0a0820';q.fillRect(0,0,w*D,h*D);q.globalCompositeOperation='source-over';tapa(-12,-3.5,0);tapa(43,31.5,0);tapa(-17,-4,1);tapa(69,58,1);q.setTransform(1,0,0,1,0,0);
 // en cuatro trozos, para no pasar del tamaño que admiten los móviles antiguos
 const tz=[];for(const j of[0,1])for(const i of[0,1]){const t=cv(w*D/2,h*D/2);t.getContext('2d').drawImage(o,-i*w*D/2,-j*h*D/2);tz.push(t.toDataURL('image/webp',.84))}
 return{img:tz,o:[-(v.x+1)/2*w,-(1-v.y)/2*h],w,h}}

// Para los interiores
export const luces=0;export{mat,liso,r,rnd,semilla,ladrillo,tablas,chapa,yeso,azulejo,ven,luzp,cam,cv};
