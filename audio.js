// Som sintetizado no próprio aparelho (WebAudio). Não usa arquivos de áudio de terceiros.
(()=>{
let ctx=null,ligado=true,ronco=null,ganho=null;
function iniciar(){if(ctx||!window.AudioContext&&!window.webkitAudioContext)return;
  try{ctx=new (window.AudioContext||window.webkitAudioContext)();
    ronco=ctx.createOscillator();ronco.type='sawtooth';const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=420;ganho=ctx.createGain();ganho.gain.value=0;
    ronco.connect(f);f.connect(ganho);ganho.connect(ctx.destination);ronco.start();}catch(e){ctx=null;}}
function tom(freq,fim,dur,tipo,vol){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type=tipo;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,fim),t+dur);
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+dur);}
const SONS={contagem:[440,440,.18,'square',.12],largada:[660,990,.4,'square',.16],golpe:[220,60,.14,'square',.18],impacto:[120,35,.25,'sawtooth',.25],
  clash:[900,80,.6,'sawtooth',.22],derrapa:[1400,500,.22,'triangle',.06],pulo:[240,520,.16,'triangle',.1],pouso:[140,50,.18,'sine',.25]};
window.NeonSom={
  iniciar,
  ligar(v){ligado=!!v;if(!ligado&&ganho)ganho.gain.value=0;},
  tocar(nome){if(!ligado||!ctx)return;try{tom(...SONS[nome]);}catch(e){}},
  rodas(v,ativo){if(!ctx||!ganho)return;const alvo=ligado&&ativo?Math.min(.05,.006+v*.001):0;ganho.gain.value+=(alvo-ganho.gain.value)*.2;ronco.frequency.value=45+v*3.2;}
};
})();
