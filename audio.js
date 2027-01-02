// Som sintetizado no próprio aparelho (WebAudio). Não usa arquivos de áudio de terceiros.
(()=>{
let ctx=null,ligado=true,ronco=null,ganho=null,vento=null,filtro=null,outros=[];
// vento: ruído filtrado que abre com a velocidade; rivais: um motor cada, com lado e Doppler
function extras(){const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
  const f=ctx.createBufferSource();f.buffer=b;f.loop=true;filtro=ctx.createBiquadFilter();filtro.type='bandpass';filtro.Q.value=.6;vento=ctx.createGain();vento.gain.value=0;f.connect(filtro);filtro.connect(vento);vento.connect(ctx.destination);f.start();
  outros=[0,1,2].map(()=>{const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():null;o.type='triangle';g.gain.value=0;o.connect(g);if(p){g.connect(p);p.connect(ctx.destination);}else g.connect(ctx.destination);o.start();return{o,g,p};});}
function iniciar(){if(ctx||!window.AudioContext&&!window.webkitAudioContext)return;
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();
    ronco=ctx.createOscillator();ronco.type='sawtooth';const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;ganho=ctx.createGain();ganho.gain.value=0;
    ronco.connect(f);f.connect(ganho);ganho.connect(ctx.destination);ronco.start();extras();}catch(e){ctx=null;}}
function tom(freq,fim,dur,tipo,vol){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=tipo;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,fim),t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+dur);}
const SONS={impulso:[90,420,.55,'sawtooth',.2],contagem:[440,440,.18,'square',.12],largada:[660,990,.4,'square',.16],golpe:[220,60,.14,'square',.18],impacto:[120,35,.25,'sawtooth',.25],
  clash:[900,80,.6,'sawtooth',.22],derrapa:[1400,500,.22,'triangle',.06],pulo:[240,520,.16,'triangle',.1],pouso:[140,50,.18,'sine',.25]};
window.NeonSom={
  iniciar,
  ambiente(v,noChao,rivais){
    this.rodas(v,noChao);if(!ctx||!vento)return;const k=Math.max(0,Math.min(1,(v-8)/38)),t=ctx.currentTime;
    vento.gain.setTargetAtTime(ligado?k*k*.22:0,t,.12);filtro.frequency.setTargetAtTime(350+k*1900,t,.12);
    outros.forEach((x,i)=>{const r=rivais[i];if(!r||!ligado){x.g.gain.setTargetAtTime(0,t,.1);return;}
      const doppler=Math.max(.7,Math.min(1.4,1-r.vr/90));x.o.frequency.setTargetAtTime((60+r.v*3.4)*doppler,t,.05);x.g.gain.setTargetAtTime(.045*Math.max(0,1-r.d/26),t,.08);if(x.p)x.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,r.lado)),t,.05);});
  },
  ligar(v){ligado=!!v;if(!ligado)this.calar();},
  calar(){if(!ctx)return;[ganho,vento,...outros.map(x=>x.g)].forEach(g=>{if(g){g.gain.cancelScheduledValues(0);g.gain.value=0;}});},
  tocar(nome){if(!ligado||!ctx)return;try{tom(...SONS[nome]);}catch(e){}},
  rodas(v,ativo){if(!ctx||!ganho)return;if(!ativo&&!v){this.calar();return;}const alvo=ligado&&ativo?Math.min(.05,.006+v*.001):0;ganho.gain.value+=(alvo-ganho.gain.value)*.2;ronco.frequency.value=45+v*3.2+Math.sin(ctx.currentTime*(8+v*.4))*v*.25;}
};
})();
