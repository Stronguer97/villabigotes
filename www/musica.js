/* Música suave de noche, tocada al vuelo y sin archivos: bajo, acordes de piano eléctrico, escobillas y una melodía que nunca se repite. */
window.Musica=(()=>{
let ac,bus,ruido,reloj=0,sig=0,paso=0,vol=.4,suena=false,frase=[],mel=5;
const N=60/76/2,mt=n=>440*2**((n-69)/12),M=[0,2,4,7,9,12,14,16],m=[0,3,5,7,10,12,15,17];
const RUEDA=[[41,[0,4,7,11],M],[40,[0,3,7,10],m],[38,[0,3,7,10],m],[43,[0,4,7,10],M],[36,[0,4,7,11],M],[45,[0,3,7,10],m],[38,[0,3,7,10],m],[43,[0,5,7,10],M]];
const monta=()=>{if(ac)return;ac=Sonido.ctx();bus=ac.createGain();bus.gain.value=0;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=3800;bus.connect(f).connect(ac.destination);ruido=ac.createBuffer(1,ac.sampleRate/2,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const voz=(f,t,d,v,w='sine',a=.012)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=w;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(bus);o.start(t);o.stop(t+d+.05)};
const escoba=(t,d,v,f)=>{const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=ruido;b.type='bandpass';b.frequency.value=f;b.Q.value=.6;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(bus);s.start(t,Math.random()*.2);s.stop(t+d+.02)};
const toca=(k,t)=>{const[r,a,e]=RUEDA[(k>>3)%RUEDA.length],q=k%8;
 if(q===0||q===5)voz(mt(r),t,N*2.6,.3,'triangle');if(q===3)voz(mt(r+7),t,N*1.4,.17,'triangle');
 if(q===0||q===3)a.forEach((n,i)=>{const f=mt(r+n+24);voz(f,t+i*.014,N*(q?2:4),.045);voz(f*2,t+i*.014,N,.009)});
 escoba(t,.06,q%2?.012:.022,6400);if(q===2||q===6)escoba(t,.2,.035,1900);
 if(k%16===0){frase=[];if(Math.random()<.72)for(let p=Math.random()*3|0;p<14;p+=[1,2,2,3][Math.random()*4|0])frase.push(p)}
 if(frase.includes(k%16)){mel=Math.max(0,Math.min(7,mel+[-2,-1,-1,1,1,2][Math.random()*6|0]));const f=mt(r+e[mel]+36);voz(f,t,1.3,.06);voz(f*4,t,.16,.012)}};
const sigue=()=>{if(!suena)return;if(sig<ac.currentTime)sig=ac.currentTime+.05;while(sig<ac.currentTime+.5){toca(paso++,sig);sig+=N*(paso%2?1.12:.88)}};
const nivel=()=>{if(bus)bus.gain.setTargetAtTime(suena?vol*.9:0,ac.currentTime,.4)};
return{volumen(v){vol=v;if(v<=0)this.para();else if(!suena&&ac)this.empieza();else nivel()},
 empieza(){if(vol<=0||suena)return;try{monta();ac.resume();suena=true;sig=0;nivel();clearInterval(reloj);reloj=setInterval(sigue,150);sigue()}catch{}},
 para(){suena=false;clearInterval(reloj);if(ac)nivel()}}})();
