// Catálogos independentes. Nenhum mapa completo é usado em mais de um modo.
// tempo: {ciclo: segundos, inicio: 0..1} ou {fixo: 0..1}. 0 amanhecer, .25 dia, .5 entardecer, .75 noite
(()=>{
const sg=v=>Math.sign(v)*Math.pow(Math.abs(v),.6),C=Math.cos,S=Math.sin;
const M=(o)=>o;
window.NEON_MAPS={
MOTORBALL_MAPS:[
 M({id:'arena',nome:'Arena Central',conceito:'O estádio oficial do Motorball',arquitetura:'Arquibancadas em anéis de aço',geografia:'Bacia oval',pois:['Portal âmbar','Tribuna alta'],interativos:'Minas, óleo e setas de impulso',dif:2,w:22,laps:7,prop:'stands',piso:'concreto',chao:'metal',cor:[0x8a8f9c,0x3a3238],edge:[0xffc14d,0xff2e55],haz:0xff7a1f,tempo:{fixo:.75},
  shape:t=>[52*C(t),36*S(t)],traps:[['oil',.15,5],['mine',.4,-4],['boost',.55,4],['mine',.65,3],['barrier',.88,-5]]}),
 M({id:'coliseu',nome:'Coliseu de Ferrugem',conceito:'Arena clandestina montada num alto-forno',arquitetura:'Galerias de tijolo e vigas',geografia:'Anel em forma de trevo suave',pois:['Chaminés','Portão da fundição'],interativos:'Lasers e barreiras',dif:3,w:19,laps:6,prop:'scrap',piso:'metal',chao:'tijolo',cor:[0x9a8a80,0x6a3a2a],edge:[0xff7a1a,0x8b98a8],haz:0xff7a1f,req:{corridas:2},tempo:{ciclo:200,inicio:.45},
  shape:t=>{const r=1+.12*C(4*t);return[58*r*C(t),50*r*S(t)];},traps:[['laser',.2,3],['barrier',.45,-4],['mine',.6,2],['boost',.78,0],['laser',.9,-3]]})],
RACING_MAPS:[
 M({id:'ferro',nome:'Ferro-Velho',conceito:'Circuito entre montanhas de sucata',arquitetura:'Guindastes e carcaças',geografia:'Oval plano',pois:['Portal vermelho','Pilhas de motores'],interativos:'Poças tóxicas, minas e barreiras',dif:1,w:18,laps:5,prop:'scrap',piso:'asfalto',chao:'ferrugem',cor:[0x8d8a94,0x7a4a34],edge:[0xff2e55,0x38e8ff],haz:0x7dff3a,tempo:{ciclo:220,inicio:.3},
  shape:t=>[70*C(t),45*S(t)],traps:[['toxic',.14,-4],['mine',.33,2],['barrier',.5,-4],['toxic',.64,3],['boost',.82,0]]}),
 M({id:'neon',nome:'Centro Neon',conceito:'Retas entre torres e telões',arquitetura:'Arranha-céus iluminados',geografia:'Retângulo de curvas fechadas',pois:['Torre dos telões'],interativos:'Lasers, óleo e impulso',dif:2,w:16,laps:4,prop:'city',piso:'asfalto',chao:'concreto',cor:[0x767c90,0x3a3e52],edge:[0xff3fd0,0x38e8ff],haz:0x38e8ff,tempo:{fixo:.75},
  shape:t=>[78*sg(C(t))+5*S(3*t),50*sg(S(t))],traps:[['boost',.1,0],['laser',.2,-4],['oil',.38,3],['mine',.5,-2],['laser',.64,4],['barrier',.86,0]]}),
 M({id:'deserto',nome:'Deserto Externo',conceito:'Ruínas engolidas pelas dunas',arquitetura:'Colunas quebradas',geografia:'Traçado sinuoso entre dunas',pois:['Obeliscos'],interativos:'Areia movediça e minas',dif:3,w:17,laps:3,prop:'desert',piso:'pedra',chao:'areia',cor:[0xb59a80,0xc8955e],edge:[0xffc14d,0xfff1d0],haz:0x3d2414,req:{corridas:2},tempo:{ciclo:180,inicio:.1},
  shape:t=>{const r=1+.15*S(3*t)+.05*C(5*t);return[86*r*C(t),66*r*S(t)];},traps:[['toxic',.12,3],['barrier',.22,-3],['oil',.4,0],['boost',.5,0],['mine',.62,-3],['laser',.84,3],['toxic',.93,-3]]}),
 M({id:'viaduto',nome:'Viaduto Âmbar',conceito:'Anel elevado sobre o bairro industrial',arquitetura:'Pilares e passarelas',geografia:'Triângulo arredondado',pois:['Três mirantes'],interativos:'Barreiras e impulso',dif:2,w:17,laps:4,prop:'city',piso:'concreto',chao:'asfalto',cor:[0x9a958c,0x2e2a30],edge:[0xff7a1a,0xf2f5f8],haz:0x38e8ff,req:{corridas:1},tempo:{ciclo:240,inicio:.55},
  shape:t=>{const r=1+.16*C(3*t);return[68*r*C(t),68*r*S(t)];},traps:[['boost',.08,0],['barrier',.3,3],['oil',.47,-3],['boost',.66,0],['barrier',.83,-3]]})],
RACING_DUEL_MAPS:[
 M({id:'beco',nome:'Beco do Vapor',conceito:'Circuito curto entre tubulações',arquitetura:'Paredes de tijolo',geografia:'Feijão com uma curva côncava',pois:['Caldeiras'],interativos:'Óleo e barreira',dif:2,w:13,laps:9,prop:'city',piso:'pedra',chao:'tijolo',cor:[0x8a8580,0x5a342a],edge:[0xff7a1a,0x8b98a8],haz:0xff7a1f,tempo:{fixo:.55},
  shape:t=>{const r=1-.22*Math.max(0,S(t))**3;return[40*C(t),28*r*S(t)];},traps:[['oil',.2,2],['barrier',.55,-2],['boost',.8,0]]}),
 M({id:'cais',nome:'Cais Partido',conceito:'Volta rápida sobre o porto seco',arquitetura:'Contêineres e guindastes',geografia:'Gota alongada',pois:['Guindaste vermelho'],interativos:'Minas e impulso',dif:1,w:13,laps:9,prop:'scrap',piso:'metal',chao:'concreto',cor:[0x8c96a0,0x4a5058],edge:[0x38e8ff,0xff7a1a],haz:0x7dff3a,tempo:{ciclo:160,inicio:.2},
  shape:t=>[46*C(t),(20+8*C(t))*S(t)],traps:[['boost',.15,0],['mine',.45,2],['mine',.7,-2]]})],
// obst: [x, z, raio, tipo]  armadilhas: [tipo, x, z]
BATTLE_3X3_MAPS:[
 M({id:'forja',nome:'Forja 9',conceito:'Oficina de prensas',arquitetura:'Quatro prensas e uma fornalha central',geografia:'Pátio circular',pois:['Fornalha'],interativos:'Óleo',raio:24,prop:'metal',chao:'metal',cor:[0x8a8078],edge:0xff7a1a,part:6,tempo:{fixo:.55},obst:[[0,0,3.5,'torre'],[11,11,2.4,'bloco'],[-11,11,2.4,'bloco'],[11,-11,2.4,'bloco'],[-11,-11,2.4,'bloco']],traps:[['oil',0,12],['oil',0,-12]]}),
 M({id:'docas',nome:'Docas Ferrugem',conceito:'Pilhas de contêineres',arquitetura:'Dois corredores paralelos',geografia:'Quadrado',pois:['Corredor central'],interativos:'Minas',raio:26,quadrado:true,prop:'ferrugem',chao:'concreto',cor:[0x8a9098],edge:0x38e8ff,part:6,tempo:{ciclo:180,inicio:.3},obst:[[-8,-10,3,'bloco'],[-8,0,3,'bloco'],[-8,10,3,'bloco'],[8,-10,3,'bloco'],[8,0,3,'bloco'],[8,10,3,'bloco']],traps:[['mine',0,8],['mine',0,-8]]})],
BATTLE_5X5_MAPS:[
 M({id:'refinaria',nome:'Refinaria Morta',conceito:'Tanques e três rotas',arquitetura:'Tanques cilíndricos e torres',geografia:'Planície ampla',pois:['Torre de destilação','Lago químico'],interativos:'Poças tóxicas',raio:44,quadrado:true,prop:'metal',chao:'asfalto',cor:[0x80848c],edge:0x7dff3a,part:10,tempo:{ciclo:240,inicio:.6},obst:[[0,0,5,'torre'],[-22,-18,6,'tanque'],[22,18,6,'tanque'],[-22,20,4,'tanque'],[22,-20,4,'tanque'],[0,26,3,'bloco'],[0,-26,3,'bloco'],[-30,0,3,'bloco'],[30,0,3,'bloco']],traps:[['toxic',12,0],['toxic',-12,0],['toxic',0,14]]}),
 M({id:'estadio',nome:'Estádio Partido',conceito:'Ruínas de um ginásio',arquitetura:'Colunas em dois anéis',geografia:'Círculo aberto',pois:['Placar caído'],interativos:'Lasers',raio:40,prop:'pedra',chao:'pedra',cor:[0xa09488],edge:0xffc14d,part:10,req:{corridas:3},tempo:{fixo:.25},obst:[[14,0,2,'torre'],[7,12,2,'torre'],[-7,12,2,'torre'],[-14,0,2,'torre'],[-7,-12,2,'torre'],[7,-12,2,'torre'],[28,16,3,'bloco'],[-28,-16,3,'bloco'],[-28,16,3,'bloco'],[28,-16,3,'bloco']],traps:[['laser',0,24],['laser',0,-24]]})],
BATTLE_DUEL_MAPS:[
 M({id:'gaiola',nome:'A Gaiola',conceito:'Ringue sem cobertura',arquitetura:'Grade e holofotes',geografia:'Quadrado pequeno',pois:['Centro do ringue'],interativos:'Nenhum',raio:13,quadrado:true,prop:'metal',chao:'metal',cor:[0x9aa0aa],edge:0xff2e55,part:2,tempo:{fixo:.75},obst:[],traps:[]}),
 M({id:'poco',nome:'Poço de Óleo',conceito:'Fundo de um tanque drenado',arquitetura:'Parede curva e duas válvulas',geografia:'Círculo pequeno',pois:['Válvulas'],interativos:'Piso escorregadio',raio:15,prop:'ferrugem',chao:'ferrugem',cor:[0x9a7a66],edge:0xff7a1a,part:2,tempo:{fixo:.5},obst:[[6,0,1.6,'tanque'],[-6,0,1.6,'tanque']],traps:[['oil',0,6],['oil',0,-6]]})],
// ainda não jogáveis: precisam de servidor e de regras aprovadas
BATTLEGROUND_MAPS:[{id:'quedalunar',nome:'Vale da Queda',conceito:'Ilha industrial onde caem as cápsulas vindas da Lua',pois:['Cratera','Usina','Cidade baixa'],cor:'#54301c'}],
EXPLORATION_WORLDS:[
 {id:'ferropolis',nome:'Ferrópolis',desc:'A cidade dos cinco distritos.',amb:'Industrial e neon',nivel:1,pois:['Arena Central','Mercado Baixo','Ferro-Velho','Deserto Externo'],cor:'#14524a',jogavel:true},
 {id:'bosque',nome:'Bosque Sufocado',desc:'A primeira floresta que a deusa abandonou.',amb:'Natureza em colapso',nivel:15,pois:['Árvore mãe'],cor:'#2f4f2a'},
 {id:'orbital',nome:'Estaleiro Lunar',desc:'De onde partem as cápsulas.',amb:'Superfície da Lua',nivel:25,pois:['Trilho de lançamento'],cor:'#3a4352'}]
};
})();
