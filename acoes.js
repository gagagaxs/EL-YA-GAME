// Regras e poses de movimento, combate e Clash.
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2;
// golpe: preparo (s) até acertar, duração total com recuperação, força (multiplica o atordoamento)
const G=(pose,prep,dur,forca,queda)=>({pose,prep,dur,forca,queda:!!queda});
const COMBOS={
  CyberBlade:[G('corteD',.12,.34,1),G('corteE',.12,.34,1),G('estocada',.2,.55,1.5,true)],
  Ghostrunner:[G('corteD',.07,.24,.8),G('corteE',.07,.24,.8),G('chute',.14,.45,1.4,true)],
  Juggernaut:[G('socoD',.18,.45,1),G('socoE',.18,.45,1),G('marreta',.34,.8,1.7,true)],
  Mechanist:[G('corteD',.16,.42,1),G('socoE',.12,.34,1),G('marreta',.28,.68,1.5,true)],
  Netcaster:[G('lancar',.16,.45,1)],'Neuro-Summoner':[G('lancar',.2,.5,1)],Gunslinger:[G('tiro',.08,.32,1)]};
const VOADORA=G('voadora',.1,.5,1.6,true);
const CORPO_A_CORPO=['CyberBlade','Ghostrunner','Juggernaut','Mechanist'];
window.NeonAcoes={
  CLASH_CHANCE:.3,CLASH_DURACAO:2.6,
  corpoACorpo:cls=>CORPO_A_CORPO.includes(cls),
  golpe(cls,passo,noAr){const l=COMBOS[cls]||COMBOS.CyberBlade;if(noAr&&CORPO_A_CORPO.includes(cls))return{...VOADORA,ultimo:true};const i=passo%l.length;return{...l[i],ultimo:i===l.length-1};},
  // só há Clash entre dois lutadores de corpo a corpo
  compativel:(a,b)=>CORPO_A_CORPO.includes(a)&&CORPO_A_CORPO.includes(b),
  // placar do Clash: força (1 a 5) + toques no GOLPE (até 8) + sorte
  resolver(forca,toques,forcaRival,sorte,sorteRival){return forca+Math.min(8,toques)*.6+sorte*2>=forcaRival+2+sorteRival*2;},
  acrobacia(v,direcao,mega){if(Math.abs(direcao)>.5)return'giro';return mega||v>26?'mortal':null;},

  // sobrepõe uma pose à animação de patinação; p vai de 0 a 1
  pose(r,nome,p,peso){
    const w=peso===undefined?Math.sin(clamp(p,0,1)*Math.PI)**.5:peso,m=(o,x,y,z,k)=>{const f=k===undefined?w:k;o.rotation.x+=(x-o.rotation.x)*f;o.rotation.y+=(y-o.rotation.y)*f;o.rotation.z+=(z-o.rotation.z)*f;};
    const[aE,aD]=r.arms,[pE,pD]=r.legs,forte=p<.35?-1:1;
    if(nome==='corteD'||nome==='corteE'){const a=nome==='corteD'?aD:aE,d=a.d;m(a.sh,forte<0?-2.4:-.6,0,d*(forte<0?1.5:-.5));m(a.el,-.25,0,0);m(r.chest,.25,-d*forte*.8,0);}
    else if(nome==='socoD'||nome==='socoE'){const a=nome==='socoD'?aD:aE,d=a.d;m(a.sh,forte<0?.9:-1.6,0,d*.15);m(a.el,forte<0?-1.9:-.05,0,0);m(r.chest,.2,-d*forte*.6,0);}
    else if(nome==='estocada'){m(aD.sh,forte<0?.8:-1.55,0,.1);m(aD.el,forte<0?-1.6:0,0,0);m(r.chest,.55,forte*-.4,0);m(pE.hip,.5,0,-.1);m(pD.hip,-1,0,.1);m(pD.knee,1.1,0,0);}
    else if(nome==='chute'){m(pD.hip,forte<0?.6:-1.7,0,.15);m(pD.knee,forte<0?1.8:.05,0,0);m(pE.knee,.4,0,0);m(r.chest,-.35,.3,0);m(aE.sh,.4,0,-1);m(aD.sh,.6,0,1);}
    else if(nome==='marreta'){[aE,aD].forEach(a=>{m(a.sh,forte<0?-2.9:-.5,0,a.d*.2);m(a.el,-.3,0,0);});m(r.chest,forte<0?-.4:.8,0,0);r.pelvis.position.y-=(forte<0?0:.35)*w;}
    else if(nome==='voadora'){m(pD.hip,-1.5,0,.05);m(pD.knee,.05,0,0);m(pE.hip,.3,0,-.2);m(pE.knee,2,0,0);m(r.chest,-.4,.3,0);m(aE.sh,.5,0,-1.2);m(aD.sh,.7,0,1.2);}
    else if(nome==='lancar'||nome==='tiro'){[aE,aD].forEach(a=>{if(nome==='tiro'||a.d>0||forte>0){m(a.sh,-1.55+(forte>0&&nome==='tiro'?-.25:0),0,a.d*.05);m(a.el,-.1,0,0);}});m(r.chest,.15,0,0);}
    else if(nome==='largada'){m(r.chest,.75,0,0);m(r.head,-.65,0,0);m(pE.hip,-1.25,0,-.2);m(pE.knee,1.5,0,0);m(pD.hip,.25,0,.35);m(pD.knee,.35,0,0);m(aE.sh,-.9,0,-.25);m(aD.sh,.9,0,.25);[aE,aD].forEach(a=>m(a.el,-1,0,0));r.pelvis.position.y-=.34*w;}
    else if(nome==='aero'){m(r.chest,.34,0,0);m(r.head,-.5,0,0);[aE,aD].forEach(a=>{m(a.sh,.62,0,a.d*.28);m(a.el,-.25,0,0);});r.pelvis.position.y-=.2*w;}
    else if(nome==='derrapa'){m(r.chest,-.25,.5,0);m(r.pelvis,-.15,.85,0);m(pE.hip,-.9,0,-.45);m(pE.knee,1.2,0,0);m(pD.hip,-.35,0,.5);m(pD.knee,.25,0,0);m(aE.sh,-.3,0,-1.3);m(aD.sh,.2,0,1.3);r.pelvis.position.y-=.38*w;}
    else if(nome==='maoE'||nome==='maoD'){const a=nome==='maoD'?aD:aE,d=a.d;m(a.sh,-.35,0,d*.55);m(a.el,0,0,0);m(r.chest,.75,0,-d*.55);m(r.pelvis,.35,0,-d*.35);[pE,pD].forEach(l=>{m(l.hip,-1.15,0,l.d===d?d*.1:l.d*.45);m(l.knee,l.d===d?1.9:.7,0,0);});r.pelvis.position.y-=.62*w;}
    else if(nome==='encolhe'){[pE,pD].forEach(l=>{m(l.hip,-1.7,0,l.d*.12);m(l.knee,2.1,0,0);});[aE,aD].forEach(a=>{m(a.sh,-1,0,a.d*.3);m(a.el,-1.5,0,0);});m(r.chest,.7,0,0);m(r.head,.3,0,0);}
    else if(nome==='choque'){[aE,aD].forEach(a=>{m(a.sh,-1.45,0,-a.d*.12);m(a.el,-.45,0,0);});m(r.chest,.5,0,0);m(pE.hip,-.9,0,-.2);m(pE.knee,1.1,0,0);m(pD.hip,.55,0,.2);m(pD.knee,.3,0,0);r.pelvis.position.y-=.28*w;}
    else if(nome==='queda'){m(r.chest,-.5,0,0);m(r.head,-.4,0,0);[aE,aD].forEach(a=>m(a.sh,-.3,0,a.d*1.6));[pE,pD].forEach(l=>{m(l.hip,-.8,0,l.d*.3);m(l.knee,.9,0,0);});}
  },
  // giro do corpo inteiro em torno do centro (mortal, giro, rolamento e queda)
  corpo(r,mortal,giro,deita){
    const a=mortal+deita,h=1.6*r.def.b.h;r.lean.rotation.x+=a;r.lean.rotation.y=giro;
    r.lean.position.set(0,h*(1-Math.cos(mortal))+Math.abs(Math.sin(deita))*.25,-h*Math.sin(mortal));
  },
  // cabeça acompanha o olhar da câmera, dentro do limite do pescoço
  olhar(r,yaw){const a=Math.abs(yaw)>2.5?0:clamp(yaw,-1.15,1.15);r.head.rotation.y+=(a-r.head.rotation.y)*.65;},
  TAU
};
})();
