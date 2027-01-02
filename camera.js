// Câmera em terceira pessoa: giro livre de 360°, altura, zoom, recentralização e desvio de obstáculos.
// Só faz contas; quem move o objeto 3D é o jogo. O movimento do personagem não depende dela.
(()=>{
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MODOS=[{d:8.6,a:4.9},{d:8,a:4.7},{d:8,a:4.7},{d:9.6,a:5.6},{d:8.6,a:4.9}];
const c={yaw:0,pitch:0,zoom:1,parada:9,sens:1,inverterY:false,auto:true,voltando:false};
const norm=a=>Math.atan2(Math.sin(a),Math.cos(a));
window.NeonCamera={
  estado:c,
  config(o){c.sens=o.camSens||1;c.inverterY=!!o.invY;c.auto=o.camAuto!==false;},
  arrastar(dx,dy){c.yaw=norm(c.yaw-dx*.008*c.sens);c.pitch=clamp(c.pitch+dy*.005*c.sens*(c.inverterY?-1:1),-.28,.85);c.parada=0;c.voltando=false;},
  pinca(f){c.zoom=clamp(c.zoom*f,.65,1.6);c.parada=0;},
  centrar(){c.voltando=true;},
  reiniciar(){c.yaw=c.pitch=0;c.zoom=1;c.parada=9;c.voltando=false;},
  // alvo:{x,y,z,h}  obst:[{x,z,r}]  sp: 0 a 1.4 (velocidade)
  posicao(alvo,modo,dt,sp,obst){
    c.parada+=dt;
    if(c.voltando||(c.auto&&c.parada>2.5&&sp>.2)){const k=Math.min(1,dt*(c.voltando?9:2.5));c.yaw-=c.yaw*k;c.pitch-=c.pitch*k;if(Math.abs(c.yaw)<.01&&Math.abs(c.pitch)<.01)c.voltando=false;}
    const m=MODOS[modo]||MODOS[1],ang=alvo.h+c.yaw,base=m.d-sp*1.1,alt=m.a-1.8-sp*.8;
    const raio=Math.hypot(base,alt)/c.zoom,elev=clamp(Math.atan2(alt,base)+c.pitch,.04,1.25);
    let dist=raio*Math.cos(elev);const sx=-Math.sin(ang),sz=-Math.cos(ang);
    // encurta a distância se houver um obstáculo entre o personagem e a câmera
    for(const o of obst||[]){const ox=o.x-alvo.x,oz=o.z-alvo.z,t=ox*sx+oz*sz;if(t<=0||t>dist+o.r)continue;const lado=Math.abs(ox*sz-oz*sx),r=o.r+.4;if(lado>=r)continue;const entra=t-Math.sqrt(r*r-lado*lado);if(entra>0&&entra<dist)dist=Math.max(2.2,entra);}
    const olho=alvo.y+1.8+raio*Math.sin(elev),frente=6*Math.max(0,Math.cos(c.yaw));
    return{x:alvo.x+sx*dist,y:Math.max(alvo.y+.6,olho),z:alvo.z+sz*dist,lx:alvo.x+Math.sin(ang)*frente,ly:alvo.y+1.8,lz:alvo.z+Math.cos(ang)*frente};
  }
};
})();
