// Fonte única dos personagens. Para criar um novo, copie um bloco e troque os dados.
window.NEON_CHARS=[
{id:'luna',name:'Lia Kurogane',title:'A Lâmina Lunar',cls:'CyberBlade',role:'Guerreira equilibrada',desc:'26 anos. Ex-duelista de templo que trocou a arena de espadas pela pista. Lê o movimento do rival e corta na hora certa.',hit:'Corte de Plasma: arco curto ao redor dela.',sup:'Avanço Lunar: dispara e rouba a bola no caminho.',st:[4,3,4],
 b:{h:1,sh:.42,waist:.23,hip:.37,depth:.66,limb:.14,fem:1},c:[0xf2eef8,0xb81438,0x191522,0xff2e55],skin:0xf0c3a4,hair:0xc4c0c8,style:'buns',gear:'blade'},
{id:'arq',name:'Caio Verane',title:'O Arquivista',cls:'Netcaster',role:'Mago de hologramas, controle',desc:'29 anos. Guardou em um códice digital os últimos registros da magia antiga. Frio, calculista e elegante.',hit:'Raio de Dados: acerta à distância, para a frente.',sup:'Trava de Rede: deixa todos os rivais lentos.',st:[3,2,5],
 b:{h:1.06,sh:.47,waist:.28,hip:.31,depth:.62,limb:.13},c:[0x241a2e,0x6e1230,0x100c16,0xffc14d],skin:0xe6b695,hair:0x2b1b16,style:'messy',gear:'codex'},
{id:'tita',name:'Bruno Brasa',title:'O Titã de Ferro',cls:'Juggernaut',role:'Tanque',desc:'34 anos. Operário de fundição que blindou o próprio corpo. Lento para arrancar, quase impossível de parar.',hit:'Marreta: pancada que atordoa por mais tempo.',sup:'Investida Sísmica: atropela numa área larga.',st:[2,5,2],
 b:{h:1.14,sh:.74,waist:.48,hip:.46,depth:.75,limb:.24},c:[0x8b4a22,0x3b3a42,0x1c1a1e,0xff7a1f],skin:0x9a6444,hair:0x17100d,style:'mohawk',gear:'gauntlets'},
{id:'iris',name:'Íris Rebite',title:'A Mecânica do Ferro-Velho',cls:'Mechanist',role:'Reparo e proteção',desc:'31 anos. Monta patins com o que os outros jogam fora. Sempre volta para a corrida.',hit:'Chave-Bastão: golpe giratório próximo.',sup:'Reparo Total: enche o nitro e fica imune por 6 s.',st:[3,4,3],
 b:{h:.92,sh:.46,waist:.32,hip:.43,depth:.72,limb:.17,fem:1},c:[0xd8a51f,0x2f6b60,0x20242a,0x7dff3a],skin:0xc98a62,hair:0xb8531f,style:'pony',gear:'wrench'},
{id:'nyx',name:'Nyx Sakari',title:'A Rainha do Enxame',cls:'Neuro-Summoner',role:'Invocadora de drones',desc:'27 anos. Conectou a mente a três drones que pensam com ela. Fala pouco e vê tudo.',hit:'Ferrão: um drone ataca o rival mais próximo.',sup:'Enxame: derruba todos os rivais de uma vez.',st:[3,2,4],
 b:{h:1.1,sh:.37,waist:.2,hip:.33,depth:.6,limb:.115,fem:1},c:[0x3b2a78,0x120f22,0x0c0a14,0xb46cff],skin:0x7e5138,hair:0xeae6ff,style:'long',gear:'drones'},
{id:'vulto',name:'Théo Navarro',title:'O Vulto',cls:'Ghostrunner',role:'Assassino veloz',desc:'23 anos. Mensageiro dos becos de Ferrópolis. Ninguém vê de onde ele vem.',hit:'Lâminas Gêmeas: golpe curto e muito rápido.',sup:'Passo Fantasma: surge ao lado da bola e a toma.',st:[5,1,4],
 b:{h:.98,sh:.4,waist:.24,hip:.27,depth:.62,limb:.115},c:[0x16222b,0x0c3f4a,0x0a0d11,0x38e8ff],skin:0xd9a47f,hair:0x10161c,style:'hood',gear:'daggers'},
{id:'rosa',name:'Rosa Calibre',title:'O Gatilho do Deserto',cls:'Gunslinger',role:'Atiradora de plasma',desc:'30 anos. Caçou recompensas no Deserto Externo antes de entrar na liga. Mira primeiro, conversa depois.',hit:'Disparo de Plasma: o tiro de maior alcance.',sup:'Rajada: acerta todos que estiverem à frente.',st:[4,3,3],
 b:{h:1.02,sh:.45,waist:.27,hip:.39,depth:.68,limb:.15,fem:1},c:[0x7a2334,0xd9b98a,0x2a1c18,0xff5fa2],skin:0xa86b4a,hair:0x3a1c12,style:'hat',gear:'guns'}];
// dados do Hub: raridade, nível inicial, atributos base, equipamentos, asset visual e desbloqueio
(()=>{
const H={
 luna:{raridade:'SSR',nivel:8,hp:1180,atk:164,def:92,vel:128,passiva:'Leitura de Lâmina: o vácuo atrás do rival é a marca dela.',equip:['Katana de Plasma','Patins Exodash BasicBoost','Faixa do Templo']},
 arq:{raridade:'SSR',nivel:6,hp:960,atk:172,def:78,vel:112,passiva:'Memória Arcana: domina as curvas com o maior controle da liga.',equip:['Códice Holográfico','Patins Exodash BasicBoost','Manto Dourado']},
 tita:{raridade:'SR',nivel:5,hp:1640,atk:148,def:170,vel:84,passiva:'Casco de Fundição: quase não perde ritmo levando a bola.',equip:['Manoplas Industriais','Patins Exodash Tank','Núcleo de Forja']},
 iris:{raridade:'SR',nivel:4,hp:1290,atk:112,def:130,vel:98,passiva:'Gambiarra: mantém o patim rodando em qualquer terreno.',equip:['Chave-Bastão','Patins Exodash BasicBoost','Mochila de Reparo']},
 vulto:{raridade:'SR',nivel:3,hp:880,atk:156,def:64,vel:156,passiva:'Pés Leves: a maior velocidade de cruzeiro.',equip:['Lâminas Gêmeas','Patins Exodash BasicBoost','Capuz Noturno']},
 nyx:{raridade:'SSR',nivel:1,hp:940,atk:168,def:80,vel:110,passiva:'Mente Coletiva: os drones vigiam por ela.',equip:['Trio de Drones','Patins Exodash BasicBoost','Coroa Neural'],unlock:{tipo:'corridas',meta:3,texto:'Termine 3 corridas.'}},
 rosa:{raridade:'SR',nivel:1,hp:1040,atk:160,def:96,vel:108,passiva:'Olho de Caçadora: o tiro de maior alcance.',equip:['Pistolas de Plasma','Patins Exodash BasicBoost','Chapéu do Deserto'],unlock:{tipo:'nivel',meta:10,texto:'Leve qualquer personagem ao nível 10.'}}};
// asset.modelo: caminho de um .glb/.vrm publicado junto do jogo (ex.: 'modelos/luna.glb')
window.NEON_CHARS.forEach(c=>Object.assign(c,{asset:{modelo:null}},H[c.id]));
})();
