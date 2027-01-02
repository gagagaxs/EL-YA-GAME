// Sensação de velocidade: uma intensidade única (0 a 1), ligada à velocidade física, comanda todos os efeitos.
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const VERTICE='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.0,1.0);}';
// desfoque direcional radial só na periferia, leve distorção de lente, separação de cor e linhas de velocidade
const PIXEL=`uniform sampler2D tCena;uniform float forca,tempo,aspecto;varying vec2 vUv;
float h(float n){return fract(sin(n*91.7)*4375.5);}
void main(){
  vec2 c=vec2(0.5,0.46),d=vUv-c;vec2 q=d*vec2(aspecto,1.0);float r=length(q)/length(vec2(aspecto,1.0)*0.54);
  float r2=dot(d,d);vec2 uv=c+d*(1.0+forca*0.09*(r2-0.5));
  float borda=smoothstep(0.22,1.0,r);vec2 passo=(uv-c)*forca*borda*0.11/float(AMOSTRAS);
  vec3 cor=vec3(0.0);
  for(int i=0;i<AMOSTRAS;i++)cor+=texture2D(tCena,uv-passo*float(i)).rgb;
  cor/=float(AMOSTRAS);
  vec2 ab=d*forca*borda*0.008;
  cor.r=mix(cor.r,texture2D(tCena,uv+ab).r,0.5*borda);cor.b=mix(cor.b,texture2D(tCena,uv-ab).b,0.5*borda);
  float a=atan(q.y,q.x)*28.0,id=floor(a),linha=step(0.86,h(id))*smoothstep(0.5,0.1,abs(fract(a)-0.5));
  float corre=smoothstep(0.7,1.0,fract(r*1.6-tempo*(2.4+h(id+3.0)*2.0)+h(id+7.0)));
  cor+=vec3(0.75,0.88,1.0)*linha*corre*smoothstep(0.55,1.0,r)*max(forca-0.35,0.0)*0.75;
  cor*=1.0-forca*0.28*smoothstep(0.55,1.15,r);
  gl_FragColor=vec4(cor,1.0);
}`;
window.NeonVel=function(T,renderer,scene,cam){
  const est={i:0,nivel:2,tremor:true,amostras:8,lento:0,rapido:0,t:0,falhou:false};
  let alvo=null,tela=null,camTela=null,mat=null,largura=0,altura=0;
  // ---- pós-processamento (desligado na qualidade baixa)
  function preparar(){
    const w=renderer.domElement.width|0,h=renderer.domElement.height|0;if(alvo&&w===largura&&h===altura&&mat.defines.AMOSTRAS===est.amostras)return true;
    if(alvo)alvo.dispose();largura=w;altura=h;
    const ms=renderer.capabilities.isWebGL2&&T.WebGLMultisampleRenderTarget;
    alvo=ms?new T.WebGLMultisampleRenderTarget(w,h):new T.WebGLRenderTarget(w,h);if(ms)alvo.samples=4;
    if(!tela){tela=new T.Scene();camTela=new T.OrthographicCamera(-1,1,1,-1,0,1);
      mat=new T.ShaderMaterial({uniforms:{tCena:{value:null},forca:{value:0},tempo:{value:0},aspecto:{value:1}},defines:{AMOSTRAS:est.amostras},vertexShader:VERTICE,fragmentShader:PIXEL,depthTest:false,depthWrite:false});
      tela.add(new T.Mesh(new T.PlaneGeometry(2,2),mat));}
    if(mat.defines.AMOSTRAS!==est.amostras){mat.defines.AMOSTRAS=est.amostras;mat.needsUpdate=true;}
    return true;
  }
  // ---- rastros luminosos dos patins (faixas com brilho somado, apagando para trás)
  const N=26,fitas=[];
  function fita(){
    const pos=new Float32Array(N*6),cor=new Float32Array(N*6),g=new T.BufferGeometry(),idx=[];
    for(let i=0;i<N-1;i++){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2);}
    const a=new T.BufferAttribute(pos,3),b=new T.BufferAttribute(cor,3);g.setAttribute('position',a);g.setAttribute('color',b);g.setIndex(idx);
    const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}));
    m.frustumCulled=false;m.visible=false;scene.add(m);return{m,pos,cor,a,b,pts:[]};
  }
  const ponto=new T.Vector3();
  function rastro(n,origem,hex,forca){
    const f=fitas[n]||(fitas[n]=fita());origem.getWorldPosition(ponto);const p=[+ponto.x||0,+ponto.y||0,+ponto.z||0],u=f.pts[0];
    if(u&&Math.hypot(p[0]-u[0],p[2]-u[2])>8)f.pts.length=0;f.pts.unshift(p);if(f.pts.length>N)f.pts.pop();
    f.m.visible=forca>.03;if(!f.m.visible)return;
    const r=((hex>>16)&255)/255,g=((hex>>8)&255)/255,b=(hex&255)/255;
    for(let i=0;i<N;i++){const q=f.pts[Math.min(i,f.pts.length-1)],fade=Math.pow(1-i/(N-1),1.6)*forca,alt=.16*(1-i/N)+.02;
      f.pos.set([q[0],q[1]-alt,q[2],q[0],q[1]+alt,q[2]],i*6);f.cor.set([r*fade,g*fade,b*fade,r*fade,g*fade,b*fade],i*6);}
    f.a.needsUpdate=f.b.needsUpdate=true;
  }
  // ---- luz que reage à velocidade e brilho no piso (reflexo simulado)
  const luz=new T.PointLight(0xffffff,0,11,2);scene.add(luz);
  const brilho=new T.Mesh(new T.CircleGeometry(1.5,24),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
  brilho.rotation.x=-Math.PI/2;scene.add(brilho);
  return{
    estado:est,
    config(o){est.nivel=o.fx===undefined?2:o.fx;est.tremor=o.tremor!==false;est.amostras=o.qualidade==='ultra'?10:o.qualidade==='medio'?5:8;est.baixa=o.qualidade==='baixo';},
    // v: velocidade física; impulso: nitro ou avanço. Sobe rápido e desce devagar, sem saltos
    atualizar(dt,v,impulso){
      const bruto=clamp((v-12)/36+(impulso?.18:0),0,1),alvoI=bruto*bruto*(3-2*bruto);
      est.i+=(alvoI-est.i)*(1-Math.exp(-dt*(alvoI>est.i?4.5:2.2)));est.t+=dt;
      // se o aparelho não acompanhar, reduz as amostras e depois desliga o desfoque
      est.lento=dt>.028?est.lento+dt:Math.max(0,est.lento-dt*2);
      if(est.lento>3){est.lento=0;if(est.amostras>4)est.amostras=4;else est.falhou=true;}
      return est.i;
    },
    // força visual já considerando a opção escolhida (0 desligado, 1 suave, 2 total)
    forca(){return est.i*[0,.55,1][est.nivel];},
    tremor(){const k=est.tremor&&est.nivel?Math.max(0,est.i-.45)*.075*(est.nivel===2?1:.5):0,t=est.t;
      return{x:k*(Math.sin(t*83)+.6*Math.sin(t*137+1))*.6,y:k*(Math.sin(t*97+2)+.6*Math.sin(t*151))*.6};},
    rastros(lista,chao){
      const f=this.forca();let n=0;
      lista.forEach((c,k)=>c.modelo.wheels.slice(0,k?1:2).forEach(w=>rastro(n++,w,c.cor,k?clamp((c.v-18)/26,0,1)*.6*(est.nivel?1:0):f)));
      const h=lista[0];if(h){luz.color.setHex(h.cor);luz.intensity=f*1.6;luz.position.set(h.modelo.root.position.x,h.modelo.root.position.y+.7,h.modelo.root.position.z);
        brilho.material.color.setHex(h.cor);brilho.material.opacity=f*.22;brilho.position.set(h.modelo.root.position.x,chao+.07,h.modelo.root.position.z);brilho.scale.set(1,1+f*1.6,1);brilho.rotation.z=h.modelo.root.rotation.y;}
    },
    parar(){est.i=0;luz.intensity=0;brilho.material.opacity=0;fitas.forEach(f=>{f.m.visible=false;f.pts.length=0;});},
    render(){
      const f=this.forca();
      if(f<.04||est.baixa||est.falhou){renderer.render(scene,cam);return;}
      try{preparar();renderer.setRenderTarget(alvo);renderer.render(scene,cam);renderer.setRenderTarget(null);
        mat.uniforms.tCena.value=alvo.texture;mat.uniforms.forca.value=f;mat.uniforms.tempo.value=est.t;mat.uniforms.aspecto.value=cam.aspect||1.8;renderer.render(tela,camTela);}
      catch(e){est.falhou=true;renderer.setRenderTarget(null);renderer.render(scene,cam);}
    }
  };
};
window.NeonVel.shaders={VERTICE,PIXEL};
})();
