/* Sonidos hechos al vuelo, sin archivos: un bus con algo de sala y un limitador para que nada sature. */
window.Sonido=(()=>{
let ac,bus,sala,ruido,fin,nivel=.8;
const api={si:true,ctx(){montar();return ac},
 volumen(v){nivel=v;if(bus)bus.gain.value=3.25*v}};
const montar=(c)=>{if(ac&&!c)return;const A=window.AudioContext||window.webkitAudioContext;ac=c||new A();
 const lim=fin=ac.createDynamicsCompressor();lim.threshold.value=-14;lim.ratio.value=8;lim.attack.value=.002;lim.release.value=.12;
 bus=ac.createGain();bus.gain.value=3.25*nivel;bus.connect(lim).connect(ac.destination);
 const n=ac.sampleRate*1.1|0,ir=ac.createBuffer(2,n,ac.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n)**3.2}
 const eco=ac.createConvolver();eco.buffer=ir;sala=ac.createGain();sala.gain.value=.16;sala.connect(eco).connect(bus);
 ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1};
const env=(t,v,a,d,moja)=>{const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(bus);if(moja)g.connect(sala);return g};
const nota=(f,t,d,v,o={})=>{const q=ac.createOscillator();q.type=o.w||'sine';q.frequency.setValueAtTime(f,t);if(o.f)q.frequency.exponentialRampToValueAtTime(o.f,t+(o.en||d));q.connect(env(t,v,o.a||.004,d,o.eco??1));q.start(t);q.stop(t+d+.1)};
const soplo=(t,d,v,f0,f1,o={})=>{const q=ac.createBufferSource(),b=ac.createBiquadFilter();q.buffer=ruido;q.loop=true;b.type=o.w||'bandpass';b.Q.value=o.q||1;b.frequency.setValueAtTime(f0,t);b.frequency.exponentialRampToValueAtTime(f1,t+d);q.connect(b).connect(env(t,v,o.a||.003,d,o.eco??1));q.start(t,Math.random()*.5);q.stop(t+d+.2)};
// Campanita: fundamental y dos parciales
const campana=(f,t,v=.12,d=.7)=>{nota(f,t,d,v);nota(f*2.01,t,d*.5,v*.35);nota(f*3.02,t,d*.25,v*.16)};
const S={
 // clac de botón grande de recreativa
 toque(t){nota(230,t,.07,.4,{f:120,eco:0});soplo(t,.025,.22,3200,1800,{eco:0});campana(880,t+.02,.035,.18)},
 cerrar(t){nota(200,t,.08,.3,{f:95,eco:0});soplo(t,.02,.14,1800,900,{eco:0})},
 encender(t){soplo(t,.05,.1,2400,900);nota(118,t,.35,.05,{w:'sawtooth',eco:0});campana(1319,t+.03,.03,.3)},
 bombilla(t){campana(1568+Math.random()*500,t,.03,.12)},
 entrar(t){nota(110,t,.22,.45,{f:55});soplo(t+.02,.9,.16,300,2600,{q:.7,a:.35});[523,659,784,1047,1319].forEach((f,i)=>campana(f,t+.1+i*.075,.1,.7));[523,784,1047,1568].forEach(f=>campana(f,t+.62,.06,1.3))},
 aviso(t){campana(784,t,.09,.4);campana(1175,t+.11,.1,.6)},
 miau(t,alto){const f=alto?640:430,q=ac.createOscillator(),b=ac.createBiquadFilter(),c=ac.createBiquadFilter();q.type='sawtooth';q.frequency.setValueAtTime(f*.82,t);q.frequency.linearRampToValueAtTime(f*1.25,t+.12);q.frequency.linearRampToValueAtTime(f*.78,t+.46);b.type='bandpass';b.Q.value=3.5;b.frequency.setValueAtTime(700,t);b.frequency.linearRampToValueAtTime(1900,t+.16);b.frequency.linearRampToValueAtTime(800,t+.46);c.type='lowpass';c.frequency.value=3200;q.connect(b).connect(c).connect(env(t,.4,.06,.42,1));q.start(t);q.stop(t+.7)},
 ronroneo(t){for(let i=0;i<18;i++)soplo(t+i*.042,.03,.55+.2*Math.sin(i/5),170,120,{q:1.5,a:.008,eco:0})},
 paso(t,k){soplo(t,.03,.07,k?520:430,260,{eco:0});nota(k?150:135,t,.035,.05,{f:90,eco:0})},
 monedas(t,n=8){for(let i=0;i<n;i++)campana(1800+Math.random()*1500,t+i*.05+Math.random()*.03,.035,.16)},
 caja(t){nota(180,t,.08,.3,{f:90,eco:0});soplo(t,.05,.2,3000,1500);campana(2093,t+.06,.13,.9);campana(2637,t+.06,.09,.9)},
 prenda(t){soplo(t,.12,.16,700,2400,{a:.03});[784,988,1319].forEach((f,i)=>campana(f,t+.06+i*.055,.07,.35))},
 no(t){nota(196,t,.1,.16,{w:'triangle',f:180});nota(156,t+.11,.16,.16,{w:'triangle',f:140})},
 marimba(t,f=523){nota(f,t,.22,.16);nota(f*4,t,.05,.045)},
 bocado(t){soplo(t,.05,.3,1500,700,{eco:0});soplo(t+.05,.04,.18,900,500,{eco:0})},
 burbuja(t){const f=500+Math.random()*700;nota(f,t,.06,.09,{f:f*1.7,eco:0})},
 frota(t){const f=1300+Math.random()*500;nota(f,t,.07,.035,{f:f*1.25,eco:0});soplo(t,.05,.06,2600,1800,{eco:0})},
 clic(t){const f=2100+Math.random()*700;nota(f,t,.03,.1,{w:'triangle',eco:0});soplo(t,.012,.12,4200,3000,{eco:0})},
 golpe(t){nota(95,t,.16,.45,{f:48,eco:0});soplo(t,.08,.28,1500,400);nota(620,t+.01,.12,.05,{w:'square',f:480})},
 nada(t){nota(330,t,.09,.07,{w:'triangle'});nota(277,t+.09,.14,.07,{w:'triangle'})},
 cuenta(t,k=0){campana(660*2**(k*1.5),t,.06,.12)},
 // ciudad
 martillo(t){for(let i=0;i<2;i++){nota(520+Math.random()*160,t+i*.11,.05,.13,{w:'square',f:380,eco:0});soplo(t+i*.11,.03,.26,2600,1200,{eco:0})}},
 pon(t){nota(120,t,.18,.5,{f:52,eco:0});soplo(t,.16,.3,900,260);campana(659,t+.08,.06,.4)},
 agua(t){soplo(t,.25,.2,1400,500,{a:.02});nota(420,t+.05,.09,.08,{f:760})},
 timbre(t){for(let i=0;i<14;i++)nota(610,t+i*.035,.03,.09,{w:'square',eco:0});soplo(t+.6,.5,.05,1800,1500,{q:4,eco:0})},
 obra(t){for(let i=0;i<4;i++)S.martillo(t+i*.24)},
 papel(t){soplo(t,.16,.2,2400,5200,{a:.05,eco:0});soplo(t+.14,.1,.14,4200,2400,{eco:0})},
 voz(t,f=300){for(let i=0;i<4;i++)nota(f*(1+Math.random()*.25),t+i*.075,.05,.09,{w:'triangle',f:f*.9,eco:0})},
 paco(t){[392,466,440,349].forEach((f,i)=>campana(f,t+i*.16,.09,.9))},
 fiesta(t){[523,659,784,1047,784,1047,1319,1568].forEach((f,i)=>{campana(f,t+i*.13,.11,1);nota(f/2,t+i*.13,.2,.05,{w:'square'})});for(let k=0;k<5;k++)soplo(t+1.2+k*.5,.5,.12,500,3600,{a:.02})},
 premio(t,n=1){const a=[[659,784],[523,659,784,1047],[523,659,784,1047,1319,1568],[523,659,784,1047,1319,1568,2093,1568,2093]][n];a.forEach((f,i)=>{campana(f,t+i*.085,.1,.5);if(n>1)nota(f/2,t+i*.085,.16,.05,{w:'square'})});if(n>1){const e=t+a.length*.085;[523,659,784,1047].forEach(f=>campana(f,e,.055,1.6));soplo(t,.9,.08,600,5000,{a:.5})}if(n>2)S.monedas(t+.5,20)}
};
// Cada sonido lleva su golpecito en la mano, al mismo compás. Funciona también sin sonido
const rep=(n,a,b)=>Array.from({length:n*2-1},(_,i)=>i%2?b:a);
const TACTO={toque:()=>8,clic:()=>9,monedas:()=>rep(4,6,40),caja:()=>[20,40,30],golpe:()=>35,martillo:()=>12,pon:()=>[30,40,14],timbre:()=>rep(6,8,30),premio:()=>[30,40,60],agua:()=>10,paco:()=>[14,120,14]};
for(const k in S)api[k]=(x,espera=0)=>{if(TACTO[k]&&api.vibra){const v=()=>api.vibra(TACTO[k](x));espera?setTimeout(v,espera*1000):v()}if(!api.si)return;try{montar();const va=()=>S[k](ac.currentTime+.005+espera,x);if(ac.state==='running')va();else ac.resume().then(()=>{if(!['bombilla','encender','paso'].includes(k))va()})}catch{}};
api.prueba=(c)=>{montar(c);return S};
return api})();
