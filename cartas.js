/* Cartas, desenhos e comparação de palpites */
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,E=(x,y,a,b,f)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/>`,R=(x,y,w,h,f,r=0,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${t}/>`,L=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const K='#2b1030';
const eyes=(c=K)=>E(86,100,4.5,5.5,c)+E(114,100,4.5,5.5,c)+E(87.5,98,1.5,1.5,'#fff')+E(115.5,98,1.5,1.5,'#fff');
const brow=(c,w=4)=>L('M77 89q9-6 17-1M106 88q9-5 17 1',c,w);
const svg=s=>`<svg viewBox="0 0 200 240" aria-hidden="true">${s}</svg>`;
/* o: s pele, c roupa, back, body, hair, b sobrancelha, top */
const bust=o=>(o.back||'')+P('M28 240C28 188 58 176 84 168H116C142 176 172 188 172 240Z',o.c)+P('M128 172C152 180 172 194 172 240H146C146 205 142 186 128 172Z','#0002')+(o.body||'')+P('M86 130H114V168Q100 184 86 168Z',o.s)+P('M86 140Q100 156 114 140V150Q100 164 86 152Z','#0002')+E(62,103,7,10,o.s)+E(138,103,7,10,o.s)+E(100,100,38,44,o.s)+P('M112 58A38 44 0 0 1 112 142A62 62 0 0 0 112 58Z','#0000001c')+brow(o.b||K,o.bw)+eyes(o.e)+L('M100 103q-5 10 1 12','#0004',3)+(o.mouth||L('M88 124q12 10 24 0','#8f1427',4))+(o.top||'');
const longHair=c=>P('M52 100C48 40 152 40 148 100C150 150 164 170 156 206H44C36 170 50 150 52 100Z',c);
const fringe=c=>P('M60 98C58 40 142 40 140 98C134 80 120 70 100 70C80 70 66 80 60 98Z',c);
const beard=(c,l=170)=>P(`M61 104C66 118 82 112 100 112C118 112 134 118 139 104C142 140 126 ${l} 100 ${l}C74 ${l} 58 140 61 104Z`,c)+L('M90 126q10 7 20 0','#8f1427',4);
const stache=c=>P('M100 113C92 106 78 112 74 121C84 124 94 122 100 117C106 122 116 124 126 121C122 112 108 106 100 113Z',c);
const collar=P('M84 166L100 190L116 166L126 174L106 206H94L74 174Z','#fff');
const tie=P('M94 190H106L103 200L108 232L100 240L92 232L97 200Z','#d1263a'),bow=P('M100 190L80 180V202ZM100 190L120 180V202Z',K);

const C=[
['Saci-Pererê',0,['saci','saci perere','perere'],['Adoro dar nó na crina dos cavalos.','Viajo dentro de redemoinhos de vento.','Quem quer me capturar usa uma peneira.','Sem o meu gorro vermelho, perco os poderes.','Pulo numa perna só, de cachimbo na boca.'],'É lembrado em 31 de outubro, o Dia do Saci.',
 ()=>bust({s:'#6b3a22',c:'#d1263a',top:P('M58 88C54 40 96 18 150 30C166 36 162 56 150 50C144 48 140 60 142 88C120 76 80 76 58 88Z','#e8283d')+P('M57 84C80 70 120 70 143 84V94C120 80 80 80 57 94Z','#a3172c')+L('M108 126L134 134','#8a4b1f',5)+P('M130 124H148V140Q139 148 130 140Z','#8a4b1f')+L('M139 118q-6-8 0-14t0-14','#fff',4)})],
['Curupira',0,['o curupira'],['Confundo quem entra na mata para fazer mal.','Protejo os animais e as árvores.','Meus rastros enganam qualquer caçador.','Meu cabelo é cor de fogo.','Meus pés são virados para trás.'],'José de Anchieta já falava dele em 1560, numa das primeiras menções a um mito brasileiro.',
 ()=>bust({s:'#a5673f',c:'#2f8f4e',b:'#c2410c',back:P('M56 110L34 92L50 82L30 58L56 60L50 28L76 42L88 10L104 36L128 12L132 42L158 32L148 62L172 66L152 86L166 104L144 112Z','#f26419'),body:P('M60 184L72 214L86 186L100 218L114 186L128 214L140 184L100 172Z','#6fc276'),top:P('M61 96L66 66L78 78L88 58L100 76L112 58L122 78L134 66L139 96C130 80 70 80 61 96Z','#ff8c2e')})],
['Iara',0,['yara','mae dagua','mae d agua','uiara'],['Moro no fundo dos rios.','Passo horas penteando os cabelos.','Meu canto encanta os pescadores.','Também me chamam de Mãe-d’Água.','Sou metade mulher, metade peixe.'],'O nome vem do tupi e costuma ser traduzido como “senhora das águas”.',
 ()=>bust({s:'#b87446',c:'#b87446',back:longHair('#1c1430'),body:P('M52 240C54 206 74 200 100 212C126 200 146 206 148 240Z','#17a398')+L('M62 228q10-12 20 0q10-12 20 0q10-12 20 0q8-12 18 0','#8ff0dc',4),top:fringe('#1c1430')+[0,72,144,216,288].map(a=>`<ellipse cx="134" cy="58" rx="6" ry="10" fill="#ff7aa2" transform="rotate(${a} 134 68)"/>`).join('')+E(134,68,5,5,'#ffd23f')})],
['Boto-cor-de-rosa',0,['boto','boto cor de rosa','boto rosa'],['Apareço nas festas de junho, e só à noite.','Danço muito bem e sou um conquistador.','Antes de amanhecer, volto correndo para o rio.','Não tiro o chapéu: ele esconde um furo na cabeça.','Sou um animal rosado da Amazônia que vira homem.'],'Na lenda, o furo que o chapéu esconde é a narina por onde o animal respira.',
 ()=>bust({s:'#e9a58a',c:'#fff',body:P('M84 168L100 214L116 168L128 174L104 240H96L72 174Z','#f58fb0'),top:P('M66 72C68 30 132 30 134 72Z','#fff')+R(66,62,68,12,'#f0527f')+E(100,76,66,10,'#f3f0ea')+L('M88 124q12 8 24-2','#8f1427',4)})],
['Mula sem cabeça',0,['mula','mula-sem-cabeca'],['Fui amaldiçoada por causa de um amor proibido.','Galopo na noite de quinta para sexta-feira.','Quem me ouve de longe escuta relinchos e cascos.','Dizem que namorei um padre.','No lugar onde deveria haver pescoço para cima, solto fogo.'],'Conta a lenda que tirar o freio de ferro que ela carrega desfaz o encanto.',
 ()=>P('M42 240C36 200 34 168 56 146C76 126 94 128 112 104L146 122C150 160 164 190 168 240Z','#7a4a2b')+P('M130 114L146 122C150 160 164 190 168 240H138C142 200 126 160 130 114Z','#0003')+P('M104 110C76 100 78 70 92 54C92 66 100 68 102 62C98 40 112 22 128 8C124 28 138 36 144 48C148 44 148 38 146 32C166 52 172 96 146 124Z','#f26419')+P('M112 108C98 98 102 80 112 70C116 78 122 74 122 62C136 72 150 100 138 118Z','#ffd23f')+L('M100 126L144 146','#d1263a',8)+P('M56 146C40 160 34 190 40 214C48 190 56 170 78 134Z','#3d2212')],
['Lobisomem',0,['homem lobo','lobis homem'],['Durante o dia, pareço uma pessoa comum.','Dizem que nasci depois de sete irmãs.','Bala de prata não me faz bem.','Uivo bastante.','Viro fera nas noites de lua cheia.'],'O mito veio da Europa e ganhou versões por todo o Brasil.',
 ()=>P('M24 240C26 190 60 172 100 172S174 190 176 240Z','#3f6fb0')+P('M76 176L88 240H112L124 176Z','#6d6470')+P('M54 92L46 26L82 54Q100 46 118 54L154 26L146 92L162 110L148 124L152 144L134 146L122 172L100 184L78 172L66 146L48 144L52 124L38 110Z','#6d6470')+P('M56 68L54 42L72 58ZM144 68L146 42L128 58Z','#e39a9a')+P('M100 112C122 112 128 134 122 150Q100 170 78 150C72 134 78 112 100 112Z','#a79dab')+E(82,98,8,7,'#ffd23f')+E(118,98,8,7,'#ffd23f')+E(83,98,3,5,K)+E(117,98,3,5,K)+L('M70 84L90 91M130 84L110 91',K,5)+E(100,122,10,7,K)+P('M82 140Q100 152 118 140Q116 158 100 160Q84 158 82 140Z','#8f1427')+P('M86 142L90 154L95 146ZM114 142L110 154L105 146Z','#fff')],
['Cuca',0,['a cuca'],['Sou uma bruxa que dorme muito pouco.','Moro em uma caverna.','Assusto criança que não quer dormir.','Numa canção de ninar, dizem que eu “vem pegar”.','Muitas vezes apareço com cara de jacaré.'],'Ela é parente da Coca, um bicho-papão de Portugal e da Espanha.',
 ()=>P('M48 90C40 30 160 30 152 90C160 130 170 160 158 196H42C30 160 40 130 48 90Z','#f7c948')+P('M28 240C28 196 62 178 100 178S172 196 172 240Z','#7b3fa0')+R(80,130,40,54,'#4c9f50')+P('M62 88C60 56 140 56 138 88L146 134C146 158 54 158 54 134Z','#5cb860')+P('M54 134C54 158 146 158 146 134Q100 148 54 134Z','#3b7f42')+P('M64 138L70 149L76 141L82 152L89 143L96 153L103 143L110 153L117 142L124 151L130 140Z','#fff')+E(80,78,14,14,'#5cb860')+E(120,78,14,14,'#5cb860')+E(80,78,9,9,'#ffe98a')+E(120,78,9,9,'#ffe98a')+E(80,78,3,8,K)+E(120,78,3,8,K)+E(86,120,4,3,K)+E(114,120,4,3,K)+P('M58 72C64 40 92 44 100 56C108 44 136 40 142 72C126 56 112 58 100 66C88 58 74 56 58 72Z','#ffdb6e')],
['Boitatá',0,['boi tata','mboitata','cobra de fogo'],['Protejo os campos contra quem provoca incêndios.','Melhor fechar os olhos se me encontrar.','Meu nome vem do tupi e fala de “coisa de fogo”.','Já me explicaram como sendo o fogo-fátuo dos pântanos.','Sou uma cobra gigante e brilhante, feita de fogo.'],'Assim como o Curupira, aparece em uma carta de José de Anchieta, de 1560.',
 ()=>L('M30 222C70 246 170 236 166 200C162 168 50 190 46 150C42 114 130 132 118 84','#c2410c',34)+L('M30 222C70 246 170 236 166 200C162 168 50 190 46 150C42 114 130 132 118 84','#ff8c2e',22)+L('M30 222C70 246 170 236 166 200C162 168 50 190 46 150C42 114 130 132 118 84','#ffd23f',7)+P('M84 58L78 26L98 40L108 8L122 36L142 16L144 52Z','#ffd23f')+P('M76 82C72 44 150 36 156 72C158 102 126 108 104 104C90 102 78 96 76 82Z','#f26419')+E(100,68,9,9,'#fff')+E(134,64,9,9,'#fff')+E(101,69,4,6,K)+E(133,65,4,6,K)+L('M90 90Q116 100 144 84',K,4)+L('M112 98L108 116L100 122M108 116L116 123','#d1263a',4)],
['Papai Noel',0,['noel','sao nicolau','santa claus'],['Trabalho muito em uma única noite do ano.','Fui inspirado em um bispo chamado Nicolau.','Recebo cartas do mundo inteiro.','Minhas renas conhecem bem o caminho.','Desço pela chaminé e deixo presentes no Natal.'],'São Nicolau viveu em Mira, na atual Turquia, por volta do século IV.',
 ()=>bust({s:'#f2b48f',c:'#d1263a',b:'#fff',bw:6,body:R(88,176,24,64,'#fff'),top:beard('#fff',196)+stache('#ece6df')+P('M60 74C64 26 120 10 158 40C168 54 170 70 166 84C156 70 146 58 138 62L140 76Z','#e8283d')+R(54,66,92,20,'#fff',10)+E(166,88,12,12,'#fff')+E(74,113,7,4,'#e8776f')+E(126,113,7,4,'#e8776f')})],

['Chapeuzinho Vermelho',1,['chapeuzinho'],['Minha mãe me pediu para não sair do caminho.','Levo uma cesta com comida.','Fui visitar alguém que estava doente.','Achei os olhos, as orelhas e a boca da vovó grandes demais.','Um lobo tentou me devorar.'],'Charles Perrault publicou a história em 1697; os irmãos Grimm, em 1812.',
 ()=>bust({s:'#f6c6a5',c:'#d1263a',b:'#6b3a1f',back:P('M46 110C40 20 160 20 154 110C156 150 160 170 150 190H50C40 170 44 150 46 110Z','#d1263a'),top:fringe('#6b3a1f')+P('M54 116C44 18 156 18 146 116C144 62 126 56 100 56C74 56 56 62 54 116Z','#e8283d')+L('M100 176L86 196M100 176L114 196','#ffd23f',5)})],
['Branca de Neve',1,['a branca de neve'],['Fugi para a floresta e encontrei uma casinha.','Minha madrasta morria de inveja de mim.','Um espelho falava de mim.','Mordi uma maçã envenenada.','Morei com sete anões.'],'No conto dos irmãos Grimm, ela tinha só sete anos no começo da história.',
 ()=>bust({s:'#fbdcc9',c:'#2f62b5',back:P('M50 96C46 36 154 36 150 96C158 130 146 150 130 150H70C54 150 42 130 50 96Z','#1c1430'),body:P('M66 176L50 150L88 172L100 190L112 172L150 150L134 176L100 200Z','#fff'),mouth:P('M88 122Q100 118 112 122Q100 136 88 122Z','#d1263a'),top:fringe('#1c1430')+P('M100 52L74 36V64ZM100 52L126 36V64Z','#e8283d')+E(100,52,6,6,'#a3172c')})],
['Cinderela',1,['gata borralheira','cinderella'],['Dormia perto das cinzas da lareira.','Fazia todo o serviço da casa.','Fui a um baile com uma ajudinha mágica.','Meu transporte tinha hora para virar abóbora.','Perdi um sapatinho de cristal na escada.'],'O apelido Gata Borralheira vem de borralho, a cinza da lareira.',
 ()=>bust({s:'#fbd3b8',c:'#7cc3ee',b:'#b07a1c',back:E(100,40,26,22,'#f0b93a')+P('M52 104C46 40 154 40 148 104L138 126H62Z','#f0b93a'),body:P('M56 180C70 166 84 176 100 192C116 176 130 166 144 180L130 200H70Z','#dff2ff'),top:fringe('#f7c948')+P('M66 66Q100 44 134 66L130 74Q100 54 70 74Z','#7cc3ee')+E(62,118,4,4,'#fff')+E(138,118,4,4,'#fff')+L('M86 158q14 10 28 0',K,4)})],
['Pinóquio',1,['pinocchio'],['Meu pai era um velho carpinteiro.','Meu maior sonho era ser um menino de verdade.','Fui parar na barriga de um monstro marinho.','Um grilo tentou me dar bons conselhos.','Quando minto, meu nariz cresce.'],'O italiano Carlo Collodi publicou o livro em 1883.',
 ()=>bust({s:'#e0a366',c:'#d1263a',b:'#5b3216',body:P('M66 174L78 240H122L134 174L118 170V206H82V170Z','#2f62b5')+P('M100 182L82 172V194ZM100 182L118 172V194Z','#17a398'),top:fringe('#5b3216')+P('M60 72L122 8L140 72Z','#ffd23f')+R(54,66,92,12,'#e39a1f',6)+L('M122 60L150 26','#d1263a',7)+P('M100 104L180 98Q188 104 180 110L100 116Z','#c98645')+E(100,110,6,7,'#c98645')})],
['Rapunzel',1,[],['Fui trocada ainda bebê por folhas de uma horta.','Uma feiticeira me criou longe de todos.','Morava em um lugar sem porta nem escada.','Alguém gritava lá de baixo pedindo que eu jogasse algo.','Minhas longas tranças serviam de corda na torre.'],'O nome dela é o de uma verdura de folhas usada em saladas na Alemanha.',
 ()=>bust({s:'#fbd3b8',c:'#8e4fb5',b:'#b07a1c',back:P('M50 104C44 36 156 36 150 104L140 140H60Z','#f0b93a'),body:P('M84 170L100 200L116 170L124 174L104 240H96L76 174Z','#e7c6f5'),top:fringe('#f7c948')+[0,1,2,3,4].map(i=>E(148,122+i*25,15,16,i%2?'#f7c948':'#e8ab2c')).join('')+R(136,232,24,8,'#d1263a')+E(78,60,6,6,'#ff7aa2')+E(94,54,6,6,'#fff')+E(110,54,6,6,'#ff7aa2')+E(125,62,6,6,'#fff')})],
['Drácula',1,['conde dracula','dracula','vampiro'],['Moro em um castelo na Transilvânia.','Espelhos não mostram o meu reflexo.','Durmo de dia, em um caixão.','Fujo de alho e de crucifixo.','Sou o conde vampiro mais famoso do mundo.'],'O romance é do irlandês Bram Stoker e saiu em 1897.',
 ()=>bust({s:'#dfe3dc',c:K,e:'#b3122a',back:P('M24 160L58 132L100 176L142 132L176 160L168 240H32Z','#a3172c')+P('M24 160L58 132L72 178L40 240H32ZM176 160L142 132L128 178L160 240H168Z',K),body:collar+bow,mouth:P('M84 122Q100 130 116 122Q100 136 84 122Z','#8f1427')+P('M90 125L93 136L97 127ZM110 125L107 136L103 127Z','#fff'),top:P('M60 100C54 36 146 36 140 100L130 74L100 90L70 74Z','#1a1024')})],
['Sherlock Holmes',1,['sherlock','holmes'],['Toco violino para pensar melhor.','Moro no número 221B de uma rua de Londres.','Meu melhor amigo é médico e escreve sobre mim.','Meu grande inimigo é o professor Moriarty.','Sou o detetive da lupa e do Dr. Watson.'],'“Elementar, meu caro Watson” não aparece com essas palavras nos livros originais.',
 ()=>bust({s:'#f0bd98',c:'#8a6a45',b:'#4a2e17',back:P('M30 200L64 166H136L170 200L160 226H40Z','#6d5133'),body:collar+tie,mouth:L('M90 126h20','#8f1427',4),top:P('M60 82C58 26 142 26 140 82Z','#a07c52')+P('M46 88Q56 70 72 78V88ZM154 88Q144 70 128 78V88Z','#7a5b38')+P('M62 82Q100 66 138 82L132 92Q100 78 68 92Z','#7a5b38')+L('M100 40V72M78 48Q74 60 74 76M122 48Q126 60 126 76','#6d5133',3)+E(100,36,7,5,'#6d5133')+L('M160 206L148 176',K,8)+`<circle cx="142" cy="156" r="20" fill="#cdeef5" fill-opacity=".85" stroke="#ffd23f" stroke-width="6"/>`})],
['Robin Hood',1,['robin hood','robin wood','robin dos bosques'],['Vivi escondido na floresta de Sherwood.','O xerife de Nottingham vivia atrás de mim.','João Pequeno faz parte do meu bando.','Minha pontaria com arco e flecha é famosa.','Tiro dos ricos para dar aos pobres.'],'Baladas sobre ele já circulavam na Inglaterra na Idade Média.',
 ()=>bust({s:'#eeb48c',c:'#2f8f4e',b:'#8a4b1f',back:P('M138 214L164 100L184 106L158 222Z','#7a4a2b')+L('M168 104L176 70M178 106L186 74','#d9a066',4)+P('M170 74L172 54L184 60L180 78ZM182 78L184 58L196 66L190 82Z','#fff'),body:P('M80 170L100 206L120 170L130 176L104 228H96L70 176Z','#1f6636')+L('M50 190L146 240','#7a4a2b',9),top:fringe('#8a4b1f')+P('M48 84Q70 46 112 36Q136 44 152 72Q100 62 48 84Z','#2f8f4e')+P('M44 86Q100 58 156 74L150 86Q100 74 50 96Z','#1f6636')+P('M118 62Q122 26 154 8Q152 42 128 66Z','#d1263a')+P('M90 140Q100 134 110 140L100 156Z','#8a4b1f')+stache('#8a4b1f')})],
['Dom Quixote',1,['d quixote','don quixote','quixote','dom quixote de la mancha'],['Li tantos livros que perdi o juízo.','Meu cavalo se chama Rocinante.','Dediquei minhas façanhas a Dulcineia.','Sancho Pança é o meu escudeiro.','Lutei contra moinhos de vento, achando que eram gigantes.'],'A primeira parte do livro de Miguel de Cervantes saiu em 1605.',
 ()=>bust({s:'#e8b28a',c:'#9aa7b4',b:'#d8d2cb',back:L('M176 240V20','#7a4a2b',7)+P('M176 -2L186 26H166Z','#c9d2db'),body:P('M66 176L100 200L134 176L128 240H72Z','#c9d2db')+L('M100 200V240','#6f7d8b',4),top:P('M90 134H110L100 184Z','#d8d2cb')+P('M100 113C88 104 70 114 60 106C68 126 90 126 100 118C110 126 132 126 140 106C130 114 112 104 100 113Z','#d8d2cb')+P('M62 78C62 34 138 34 138 78Z','#d9a83a')+E(100,78,58,9,'#f0c659')+P('M88 80Q100 90 112 80Z','#a87c1f')})],
['Frankenstein',1,['monstro de frankenstein','monstro do frankenstein','criatura de frankenstein','frankstein','frankenstain','criatura'],['Quase todo mundo erra o meu nome.','Aprendi a falar escondido, observando uma família.','Uma escritora de 18 anos começou a me imaginar em 1816.','Fui montado em laboratório por um cientista.','No cinema, tenho pele verde e parafusos no pescoço.'],'No livro de Mary Shelley, Frankenstein é o cientista. A criatura não tem nome.',
 ()=>P('M20 240C22 188 58 176 84 170H116C142 176 178 188 180 240Z','#4a3a5c')+P('M84 170L100 206L116 170L128 174V240H72V174Z','#6f7d8b')+R(80,130,40,48,'#7fae6a')+R(62,142,20,11,'#9aa7b4',2)+R(118,142,20,11,'#9aa7b4',2)+R(56,136,8,23,'#6f7d8b',2)+R(136,136,8,23,'#6f7d8b',2)+P('M60 54H140V128Q136 148 116 150H84Q64 148 60 128Z','#93c47d')+P('M122 54H140V128Q136 148 116 150Q126 110 122 54Z','#0002')+P('M56 78V38Q100 28 144 38V78L132 62L122 76L110 62L98 76L86 62L74 76L66 64Z','#1c1430')+R(66,84,68,9,'#6d9c58',4)+eyes()+L('M84 130H116','#4b6b3c',5)+L('M118 72L134 82M121 80L127 70M127 84L133 74','#8f1427',3)],

['Santos Dumont',2,['alberto santos dumont','santos-dumont','dumont'],['Minha casa em Petrópolis tem uma escada curiosa.','Ajudei a tornar popular o relógio de pulso.','Contornei a Torre Eiffel em um dirigível.','Nasci em Minas Gerais e fiquei famoso em Paris.','Voei com o 14-Bis em 1906.'],'A casa se chama A Encantada; na escada, só se sobe começando com o pé direito.',
 ()=>bust({s:'#e9b48e',c:'#3b4a63',b:'#33200f',body:P('M78 172L100 160L122 172L112 200H88Z','#fff')+tie,mouth:L('M90 127h20','#8f1427',4),top:stache('#33200f')+P('M64 74C64 40 80 48 100 42C120 48 136 40 136 74Z','#f3e3b8')+R(64,60,72,13,K)+P('M36 74Q100 60 164 74Q168 84 150 86Q100 74 50 86Q32 84 36 74Z','#f3e3b8')})],
['Albert Einstein',2,['einstein','albert einsten'],['Tocar violino era um dos meus prazeres.','Trabalhei em um escritório de patentes na Suíça.','Recusei o convite para ser presidente de Israel.','Uma foto minha mostrando a língua ficou famosa.','Criei a teoria da relatividade: E=mc².'],'O Nobel dele veio pelo efeito fotoelétrico, e não pela relatividade.',
 ()=>bust({s:'#f0c3a2',c:'#6d7f6a',b:'#cfc9c4',bw:7,back:P('M60 120L36 118L46 102L26 88L46 78L36 54L60 54L64 28L86 38L102 20L118 38L140 28L142 54L166 56L156 78L174 92L154 102L162 120L140 120Z','#e9e4df'),body:P('M80 170L100 204L120 170Z','#fff')+tie,mouth:L('M88 128q12 6 24 0','#8f1427',4),top:P('M62 88C62 50 138 50 138 88C126 66 74 66 62 88Z','#f7f4f0')+stache('#d6d0ca')})],
['Cleópatra',2,['cleopatra vii','cleopatra'],['Falava várias línguas.','Minha família era de origem grega.','Tive um filho com Júlio César.','Eu e Marco Antônio perdemos uma guerra para Otaviano.','Fui a última rainha do Egito antigo.'],'Ela viveu mais perto da chegada à Lua do que da construção da Grande Pirâmide.',
 ()=>bust({s:'#c98d5e',c:'#fff',back:P('M50 80Q100 26 150 80L158 178H42Z','#1c1430'),body:P('M50 186Q100 160 150 186L138 212Q100 232 62 212Z','#17a398')+L('M54 192Q100 224 146 192','#ffd23f',6)+L('M62 208Q100 238 138 208','#d1263a',5),mouth:P('M89 123Q100 119 111 123Q100 134 89 123Z','#a3172c'),top:P('M60 102V72Q100 40 140 72V102L132 78H68Z','#1c1430')+L('M76 101L66 105M124 101L134 105',K,4)+R(58,64,84,11,'#ffd23f',4)+L('M100 68C84 50 112 46 100 28','#ffd23f',8)+E(100,26,8,7,'#ffd23f')})],
['Napoleão Bonaparte',2,['napoleao','bonaparte','napoleon'],['Nasci na ilha da Córsega.','Por minha causa, a corte portuguesa fugiu para o Brasil.','Eu mesmo coloquei a coroa na minha cabeça.','Fui derrotado em Waterloo.','Imperador francês, sou lembrado com a mão dentro do casaco.'],'A fama de baixinho é exagerada: a altura dele era comum entre os franceses da época.',
 ()=>bust({s:'#f3c5a5',c:'#22407e',b:'#33200f',body:P('M76 172L100 186L124 172L118 240H82Z','#fff')+P('M76 172L82 240L62 240L58 184ZM124 172L118 240L138 240L142 184Z','#d1263a')+R(26,186,34,10,'#ffd23f',5)+R(140,186,34,10,'#ffd23f',5),mouth:L('M91 126h18','#8f1427',4),top:P('M62 96Q60 70 80 68H120Q140 70 138 96L128 80L110 86L98 78L80 84Z','#33200f')+P('M22 78Q50 18 100 18T178 78Q140 62 100 66T22 78Z','#1c1430')+L('M26 76Q60 56 100 60T174 76','#ffd23f',5)+E(100,42,10,10,'#d1263a')+E(100,42,6,6,'#fff')+E(100,42,3,3,'#22407e')})],
['Leonardo da Vinci',2,['da vinci','leonardo','davinci'],['Escrevia da direita para a esquerda, como em um espelho.','Desenhei máquinas de voar séculos antes do avião.','Estudei o corpo humano abrindo cadáveres.','Pintei A Última Ceia.','Pintei a Mona Lisa.'],'“Da Vinci” não é sobrenome: quer dizer que ele era da cidade de Vinci.',
 ()=>bust({s:'#eebb95',c:'#8f1427',b:'#b9aea3',bw:6,back:longHair('#cfc5ba'),top:beard('#ded6cc',216)+stache('#cfc5ba')+P('M52 78C44 32 150 20 152 62Q152 78 146 82Q100 60 54 84Z','#5b2a4a')+P('M54 84Q100 58 146 80V88Q100 70 56 92Z','#3f1b33')})],
['Dom Pedro II',2,['pedro ii','d pedro ii','pedro segundo','dom pedro segundo','dom pedro 2','d pedro 2','pedro 2'],['Virei governante com apenas cinco anos de idade.','Gostava de fotografia, astronomia e línguas.','Testei o telefone de Graham Bell em 1876.','Fui mandado para o exílio em 1889.','De longa barba branca, fui o último imperador do Brasil.'],'Foi declarado maior de idade aos 14 anos para poder governar.',
 ()=>bust({s:'#f0c3a2',c:'#1f2a44',b:'#cfc9c4',body:collar+L('M60 184L132 240','#2f8f4e',12)+L('M68 180L140 236','#ffd23f',5),top:P('M62 96C56 44 144 44 138 96L130 74Q112 60 92 68L70 78Z','#d9d4ce')+beard('#f4f1ec',206)+stache('#ddd7d0')+P('M146 206L150 215L160 216L152 222L155 232L146 226L137 232L140 222L132 216L142 215Z','#ffd23f')})],
['Tiradentes',2,['joaquim jose da silva xavier','joaquim jose'],['Fui alferes, um posto militar.','Também tive trabalho de tropeiro e de minerador.','Lutei contra os impostos cobrados por Portugal.','Participei da Inconfidência Mineira.','Meu apelido vem de cuidar da boca dos outros, e tenho feriado em 21 de abril.'],'A barba longa é invenção de pintores: não existe retrato dele feito em vida.',
 ()=>bust({s:'#e0a67c',c:'#efe9dd',b:'#3a2312',back:longHair('#3a2312'),mouth:'',body:P('M84 168L100 196L116 168L124 172L104 212H96L76 172Z','#cfc5b4'),top:P('M60 100C56 38 144 38 140 100C134 74 116 66 100 58C84 66 66 74 60 100Z','#3a2312')+beard('#4b2e18',192)+stache('#3a2312')})],
['William Shakespeare',2,['shakespeare','shakespear','sheakespeare'],['Fui ator, poeta e sócio de um teatro.','Nasci em Stratford-upon-Avon.','Minhas peças estreavam em lugares como o Globe, em Londres.','Escrevi “ser ou não ser, eis a questão”.','Sou o autor de Romeu e Julieta.'],'São atribuídas a ele cerca de 37 peças e 154 sonetos.',
 ()=>bust({s:'#f0c3a2',c:'#33283f',b:'#4a2e17',back:P('M54 100C48 66 60 58 70 62H130C140 58 152 66 146 100C152 130 146 146 134 150H66C54 146 48 130 54 100Z','#4a2e17'),body:[0,1,2,3,4,5,6].map(i=>E(58+i*14,168+(3-Math.abs(i-3))*4,12,14,i%2?'#e6e2da':'#fff')).join(''),top:P('M60 104C56 78 60 66 72 62C66 78 68 90 60 104ZM140 104C144 78 140 66 128 62C134 78 132 90 140 104Z','#4a2e17')+stache('#4a2e17')+P('M92 132H108L100 152Z','#4a2e17')+L('M150 226L178 150','#fff',6)+P('M168 176Q160 130 188 104Q200 140 180 178Z','#17a398')})],
['Frida Kahlo',2,['frida','kahlo','frida calo','frida kalo'],['Nasci e morri na mesma casa azul.','Sofri um grave acidente de ônibus aos 18 anos.','Fui casada com o pintor Diego Rivera.','Pintei dezenas de autorretratos.','Mexicana, usava flores no cabelo e tinha sobrancelhas marcantes.'],'A Casa Azul, em Coyoacán, na Cidade do México, hoje é um museu.',
 ()=>bust({s:'#d49a70',c:'#d1263a',back:P('M56 100C50 44 150 44 144 100L136 124H64Z','#1c1430'),body:P('M62 178Q100 206 138 178L130 200Q100 222 70 200Z','#17a398')+L('M72 176Q100 206 128 176','#ffd23f',6),mouth:P('M88 123Q100 118 112 123Q100 135 88 123Z','#a3172c'),top:P('M60 98C58 44 142 44 140 98C134 78 116 72 100 62C84 72 66 78 60 98Z','#1c1430')+L('M76 91Q90 82 100 90Q110 82 124 91',K,6)+E(62,122,5,7,'#ffd23f')+E(138,122,5,7,'#ffd23f')+[[66,56,'#ff7aa2'],[88,40,'#e8283d'],[113,40,'#ffd23f'],[135,56,'#f26419']].map(([x,y,c])=>[0,60,120].map(a=>`<ellipse cx="${x}" cy="${y}" rx="16" ry="7" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')+E(x,y,5,5,'#fff')).join('')})],
['Charlie Chaplin',2,['chaplin','carlitos','charles chaplin','charlie chaplim','chaplim'],['Nasci em Londres e tive uma infância pobre.','Fui um dos fundadores do estúdio United Artists.','Escrevia, dirigia, atuava e até compunha a trilha.','Fiz Tempos Modernos e O Grande Ditador.','Meu vagabundo usa bigodinho, chapéu-coco e bengala.'],'No Brasil, o vagabundo ganhou um nome próprio: Carlitos.',
 ()=>bust({s:'#f7dccb',c:'#2a2530',body:collar+bow,back:P('M56 104C48 70 60 62 80 62H120C140 62 152 70 144 104L138 116H62Z','#1c1430'),mouth:L('M91 129q9 5 18 0','#8f1427',4),top:R(91,113,18,10,'#1c1430',2)+P('M64 70C60 20 140 20 136 70Z','#2a2530')+R(64,58,72,10,'#6f6676')+P('M44 66Q100 82 156 66Q160 78 144 80Q100 88 56 80Q40 78 44 66Z','#2a2530')+L('M168 240V176Q168 158 182 160T192 178','#8a4b1f',7)})],
['Machado de Assis',2,['machado','joaquim maria machado de assis'],['Nasci no Morro do Livramento, no Rio de Janeiro.','Comecei a trabalhar cedo e fui aprendiz de tipógrafo.','Fui o primeiro presidente da Academia Brasileira de Letras.','Um dos meus narradores já começa o livro morto.','Escrevi Dom Casmurro, com a Capitu e o Bentinho.'],'O narrador morto é Brás Cubas, que dedica o livro ao verme que roeu suas carnes.',
 ()=>bust({s:'#9a6240',c:'#2a2a3a',b:'#3b3436',body:collar+bow,mouth:'',top:P('M58 100C50 44 150 44 142 100L134 74Q100 54 66 74Z','#3b3436')+beard('#5a5254',164)+stache('#3b3436')+`<g fill="#fff" fill-opacity=".3" stroke="${K}" stroke-width="3"><circle cx="86" cy="100" r="11"/><circle cx="114" cy="100" r="11"/></g>`+L('M97 98q3-3 6 0M125 102Q140 130 134 176',K,2.5)})],
['Tutancâmon',2,['tutankamon','tutankhamon','tutancamon','tutankamun','tut','rei tut'],['Comecei a reinar ainda criança.','Morri com mais ou menos 18 anos.','Encontraram dezenas de bengalas entre as minhas coisas.','Howard Carter achou a minha tumba em 1922.','Sou o jovem faraó da máscara de ouro.'],'A máscara dele pesa cerca de 10 quilos.',
 ()=>P('M100 34C48 34 46 80 40 128L28 190H172L160 128C154 80 152 34 100 34Z','#e8ab2c')+L('M58 70L42 184M72 150L60 188M142 70L158 184M128 150L140 188M50 112L60 116M150 112L140 116','#22407e',8)+P('M30 240C34 204 62 184 100 184S166 204 170 240Z','#ffd23f')+L('M44 220Q100 176 156 220','#17a398',8)+L('M54 236Q100 196 146 236','#d1263a',8)+E(100,102,37,46,'#ffd23f')+P('M112 58A37 46 0 0 1 112 146A64 64 0 0 0 112 58Z','#0000001c')+L('M75 87Q86 80 95 87M105 87Q114 80 125 87','#22407e',5)+E(86,100,8,5,'#fff')+E(114,100,8,5,'#fff')+E(86,100,4,4.5,K)+E(114,100,4,4.5,K)+L('M78 100L68 104M122 100L132 104','#22407e',4)+L('M100 104V116','#c98a12',4)+L('M90 128Q100 134 110 128','#a3172c',5)+R(94,144,12,46,'#22407e',5)+P('M62 72Q100 40 138 72L134 82Q100 56 66 82Z','#22407e')+L('M100 56V30','#d1263a',9)+E(100,26,8,9,'#d1263a')],
['Mozart',2,['wolfgang amadeus mozart','amadeus mozart','wolfgang mozart','amadeus','mozar'],['Nasci em Salzburgo, na Áustria.','Já compunha aos cinco anos.','Viajei pela Europa criança, tocando para reis.','Morri sem terminar o meu Réquiem.','Compus A Flauta Mágica e a Marcha Turca.'],'Ele viveu só 35 anos e deixou mais de 600 obras.',
 ()=>bust({s:'#f8d2bb',c:'#c22f4a',b:'#8b8078',back:P('M52 100C44 34 156 34 148 100V130H52Z','#e4ded8')+R(82,140,36,40,'#e4ded8')+P('M100 160L64 146V176ZM100 160L136 146V176Z',K),body:P('M82 170H118L112 186L122 200L108 210L112 226H88L92 210L78 200L88 186Z','#fff')+L('M62 180L72 240M138 180L128 240','#ffd23f',6),top:P('M60 94C56 44 144 44 140 94C130 70 116 66 100 66S70 70 60 94Z','#f7f4f0')+R(44,92,22,13,'#f7f4f0',6)+R(44,108,22,13,'#e4ded8',6)+R(134,92,22,13,'#f7f4f0',6)+R(134,108,22,13,'#e4ded8',6)})]
].map(([name,cat,alias,clues,fact,draw])=>({name,cat,alias,clues,fact,draw}));

const LVC={'Saci-Pererê':1,'Curupira':1,'Iara':1,'Boto-cor-de-rosa':2,'Mula sem cabeça':1,'Lobisomem':1,'Cuca':1,'Boitatá':3,'Robin Hood':2,'Dom Quixote':2,'Sherlock Holmes':2,'Frankenstein':2,'Rapunzel':1,'Napoleão Bonaparte':2,'Leonardo da Vinci':2,'Dom Pedro II':2,'Tiradentes':2,'William Shakespeare':2,'Frida Kahlo':2,'Machado de Assis':2,'Tutancâmon':3,'Mozart':2};

/* ---------- demais cartas: Nome|tipo|nível|temas|dicas|outros nomes ----------
tipo: 0 pessoa 1 personagem 2 objeto 3 lugar 4 animal 5 comida   nível: 1 fácil 2 médio 3 difícil
temas: b Brasil, h História, c Contos e lendas, d Dia a dia, m Volta ao mundo, n Natureza */
const TXT=`Cristo Redentor|3|1|bm|Estou sempre de braços abertos.;Fico no alto do Corcovado.;Sou o cartão-postal do Rio de Janeiro.|cristo,corcovado
Pão de Açúcar|3|1|b|Meu nome lembra algo doce, mas sou de pedra.;Subo no turismo com um bondinho.;Fico na entrada da Baía de Guanabara.|
Cataratas do Iguaçu|3|1|bmn|Faço muito barulho e molho quem chega perto.;Divido-me entre dois países.;Fico no Paraná, na fronteira com a Argentina.|cataratas,foz do iguacu
Amazônia|3|1|bn|Sou enorme e muito úmida.;Passo por vários países da América do Sul.;Sou a maior floresta tropical do mundo.|floresta amazonica,amazonas
Pantanal|3|2|bn|Metade do ano mudo de aparência com a água.;Tenho muitos jacarés e tuiuiús.;Sou uma grande planície alagada no Centro-Oeste.|
Pelourinho|3|2|bh|Tenho ladeiras e casarões coloridos.;Ouvem-se tambores nas minhas ruas.;Sou o centro histórico de Salvador.|pelo
Brasília|3|1|bh|Fui planejada antes de existir.;Vista de cima, pareço um avião.;Sou a capital do Brasil.|
Fernando de Noronha|3|2|bn|Tenho golfinhos como vizinhos.;Limito o número de visitantes.;Sou um arquipélago de Pernambuco.|noronha
Ouro Preto|3|2|bh|Tenho muitas igrejas e muitas ladeiras.;Já me chamei Vila Rica.;Sou uma cidade histórica de Minas Gerais.|vila rica
Lençóis Maranhenses|3|2|bn|Meu nome faz pensar em cama.;Pareço um deserto, mas tenho lagoas.;Tenho dunas brancas no Maranhão.|lencois
Maracanã|3|1|bh|Já recebi duas finais de Copa do Mundo.;Fico cheio quando a bola rola.;Sou o estádio mais famoso do Rio.|estadio do maracana
Inhotim|3|3|b|Misturo jardim e museu.;Fico em Brumadinho.;Sou um grande centro de arte ao ar livre em Minas.|
Torre Eiffel|3|1|mh|Fui criticada por artistas quando nasci.;Sou feita de ferro.;Sou o símbolo de Paris.|eiffel
Coliseu|3|1|mh|Já tive lugar para dezenas de milhares de pessoas.;Gladiadores lutavam em mim.;Sou o anfiteatro mais famoso de Roma.|coliseu de roma
Pirâmides de Gizé|3|1|mh|Fomos construídas há mais de quatro mil anos.;Guardávamos o descanso de reis.;Ficamos no Egito, perto da Esfinge.|piramides,piramide,piramides do egito
Muralha da China|3|1|mh|Levei séculos para ficar pronta.;Passo por montanhas e desertos.;Sou uma defesa de milhares de quilômetros na Ásia.|grande muralha,muralha
Machu Picchu|3|2|mh|Fico entre montanhas e nuvens.;Lhamas passeiam por mim.;Sou a cidade inca mais famosa do Peru.|machu pichu,macchu picchu
Taj Mahal|3|2|mh|Nasci de uma história de amor.;Sou de mármore branco.;Sou um mausoléu na Índia.|
Estátua da Liberdade|3|1|mh|Fui um presente da França.;Uso coroa e seguro uma tocha.;Fico em Nova York.|liberdade
Veneza|3|2|m|Aqui quase ninguém usa carro.;Tenho máscaras e carnaval.;Sou a cidade italiana das gôndolas.|
Petra|3|3|mh|Meu tom é rosado.;Chega-se a mim por um desfiladeiro estreito.;Sou uma cidade esculpida na rocha, na Jordânia.|
Stonehenge|3|3|mh|Ninguém sabe ao certo para que eu servia.;Sou bem alinhado com o sol no solstício.;Sou um círculo de pedras na Inglaterra.|
Antártida|3|2|mn|Não tenho habitantes permanentes.;Pinguins gostam de mim.;Sou o continente mais frio.|antartica,polo sul
Deserto do Saara|3|1|mn|De dia fervo, de noite esfrio.;Camelos me atravessam.;Sou um mar de areia no norte da África.|saara
Monte Everest|3|1|mn|Muita gente treina anos para me visitar.;Fico no Himalaia.;Sou a montanha mais alta do mundo acima do mar.|everest
Ilha de Páscoa|3|3|mh|Fico muito longe de tudo, no Pacífico.;Pertenço ao Chile.;Sou famosa pelas estátuas de cabeças gigantes.|rapa nui
Escola|3|1|d|Tenho sinal, mas não sou de trânsito.;Fico vazia nas férias.;Tenho salas, professores e recreio.|colegio
Hospital|3|1|d|Funciono dia e noite.;Muita gente nasce em mim.;Tenho médicos e enfermeiros.|
Supermercado|3|1|d|As pessoas chegam a mim com uma lista.;Tenho corredores e carrinhos.;Vendo comida e produtos de limpeza.|mercado
Biblioteca|3|2|d|Em mim se fala baixinho.;Empresto coisas de graça.;Sou cheia de livros.|
Aeroporto|3|2|dm|Vivo cheio de abraços e despedidas.;Tenho esteira que não é de ginástica.;É de mim que partem os aviões.|
Farol|3|3|dm|Trabalho melhor à noite.;Fico sozinho perto do mar.;Minha luz orienta os navios.|
Pelé|0|1|bh|Meu nome verdadeiro é Edson.;Joguei muitos anos no Santos.;Ganhei três Copas do Mundo.|edson arantes do nascimento,rei pele
Ayrton Senna|0|1|bh|Eu era muito bom na chuva.;Meu capacete era amarelo.;Fui três vezes campeão de Fórmula 1.|senna
Carmen Miranda|0|2|bh|Nasci em Portugal, mas fiquei famosa pelo Brasil.;Fiz sucesso em Hollywood.;Usava turbante enfeitado com frutas.|carmem miranda
Tarsila do Amaral|0|2|bh|Nasci no interior de São Paulo.;Fui importante para o modernismo.;Pintei o Abaporu.|tarsila
Oscar Niemeyer|0|2|bh|Eu amava as curvas.;Vivi mais de cem anos.;Projetei os palácios de Brasília.|niemeyer
Zumbi dos Palmares|0|2|bh|Sou lembrado no dia 20 de novembro.;Lutei pela liberdade.;Liderei um grande quilombo.|zumbi
Princesa Isabel|0|1|bh|Governei no lugar do meu pai.;Fui filha de Dom Pedro II.;Assinei a Lei Áurea.|isabel
Pedro Álvares Cabral|0|1|bh|Eu ia para as Índias.;Nasci em Portugal.;Cheguei ao Brasil em 1500.|cabral,pedro alvares
Dom Pedro I|0|1|bh|Compus música, inclusive um hino.;Fui imperador e também rei de Portugal.;Declarei a Independência do Brasil.|pedro i,d pedro i,pedro primeiro,dom pedro primeiro,dom pedro 1
Clarice Lispector|0|3|bh|Nasci na Ucrânia e cresci no Nordeste.;Fui cronista de jornal.;Escrevi A Hora da Estrela.|clarice
Luiz Gonzaga|0|2|bh|Eu usava chapéu de couro.;Tocava sanfona.;Sou o Rei do Baião.|gonzagao,rei do baiao
Lampião|0|2|bh|Meu nome de batismo era Virgulino.;Maria Bonita foi minha companheira.;Fui o cangaceiro mais famoso.|virgulino
Oswaldo Cruz|0|3|bh|Estudei em Paris, no Instituto Pasteur.;Combati a febre amarela no Rio.;Fui o médico no centro da Revolta da Vacina.|osvaldo cruz
Chiquinha Gonzaga|0|3|bh|Desafiei a sociedade para viver de música.;Fui pianista e maestrina.;Compus Ó Abre Alas.|chiquinha
Anita Garibaldi|0|3|bh|Nasci em Laguna, Santa Catarina.;Lutei no Brasil e na Itália.;Sou a “heroína dos dois mundos”.|anita
Marie Curie|0|2|h|Nasci na Polônia e trabalhei na França.;Ganhei dois prêmios Nobel.;Estudei a radioatividade.|curie,madame curie
Isaac Newton|0|2|h|Estudei a luz com prismas.;Escrevi três leis do movimento.;Dizem que uma maçã me inspirou.|newton
Galileu Galilei|0|2|h|Vi luas em volta de Júpiter.;Usei a luneta para olhar o céu.;Fui julgado por dizer que a Terra gira em volta do Sol.|galileu,galilei
Cristóvão Colombo|0|1|hm|Viajei com o apoio da Espanha.;Usei Santa Maria, Pinta e Niña.;Cheguei à América em 1492.|colombo
Joana d’Arc|0|2|h|Eu dizia ouvir vozes.;Comandei tropas ainda adolescente.;Fui a heroína francesa queimada na fogueira.|joana darc,joana d arc
Mahatma Gandhi|0|2|h|Estudei Direito em Londres.;Fiz uma longa marcha por causa do sal.;Lutei sem violência pela independência da Índia.|gandhi,ghandi
Nelson Mandela|0|2|h|Fiquei 27 anos preso.;Ganhei o Nobel da Paz.;Combati o apartheid e presidi a África do Sul.|mandela
Martin Luther King|0|2|h|Fui pastor.;Lutei pelos direitos civis nos Estados Unidos.;Meu discurso dizia “Eu tenho um sonho”.|luther king,martin luther king jr
Beethoven|0|2|h|Nasci na Alemanha.;Compus a Nona Sinfonia.;Continuei compondo depois de ficar surdo.|ludwig van beethoven
Van Gogh|0|2|h|Meu irmão Theo me ajudava.;Pintei girassóis.;Pintei A Noite Estrelada.|vincent van gogh,vangogh
Neil Armstrong|0|2|h|Fui piloto.;Dei um passo muito famoso.;Fui o primeiro a pisar na Lua.|armstrong
Ada Lovelace|0|3|h|Meu pai era um poeta famoso.;Escrevi notas sobre uma máquina de calcular.;Sou lembrada como a primeira programadora.|ada
Marco Polo|0|3|hm|Nasci na República de Veneza.;Convivi com Kublai Khan.;Contei minhas viagens pela Ásia em um livro.|
Peter Pan|1|1|c|Não quero crescer.;Vivo na Terra do Nunca.;Meu inimigo é o Capitão Gancho.|
Capitão Gancho|1|1|c|Tenho pavor de um certo tique-taque.;Comando um navio.;Um crocodilo comeu a minha mão.|gancho
Alice|1|2|c|Segui um coelho apressado.;Cresci e encolhi várias vezes.;Fui parar no País das Maravilhas.|alice no pais das maravilhas
Chapeleiro Maluco|1|2|c|Para mim é sempre hora do chá.;Faço charadas sem resposta.;Sou o anfitrião esquisito que Alice conheceu.|chapeleiro
Lobo Mau|1|1|c|Tenho fôlego de sobra.;Derrubei casas de palha e de madeira.;Persegui três porquinhos.|lobo
Aladim|1|1|c|Vim das Mil e Uma Noites.;Achei um objeto mágico em uma caverna.;Esfreguei uma lâmpada e saiu um gênio.|aladdin,aladin
Bela Adormecida|1|1|c|Fui amaldiçoada ainda bebê.;Espetei o dedo em um fuso.;Dormi por cem anos.|
Patinho Feio|1|1|c|Riam de mim quando eu era pequeno.;Passei um inverno muito triste.;Cresci e virei cisne.|
Hércules|1|1|ch|Sou filho de um deus com uma mortal.;Tenho uma força enorme.;Cumpri doze trabalhos.|heracles
Medusa|1|1|ch|Fui vencida por Perseu.;Quem me olha vira pedra.;Tenho serpentes no lugar dos cabelos.|
Minotauro|1|2|ch|Moro em um lugar cheio de corredores.;Teseu me encontrou com a ajuda de um fio.;Tenho cabeça de touro.|
Rei Arthur|1|2|ch|Meu conselheiro era um mago.;Reunia cavaleiros em uma mesa redonda.;Tirei a espada da pedra.|rei artur,arthur,artur
Merlin|1|2|c|Tenho barba longa e muita sabedoria.;Aconselhei um rei.;Sou o mago das histórias de Arthur.|merlim,mago merlin
Emília|1|2|bc|Falo pelos cotovelos.;Fui feita de pano por Tia Nastácia.;Moro no Sítio do Picapau Amarelo.|emilia do sitio,boneca emilia
Visconde de Sabugosa|1|3|bc|Sou muito estudioso.;Moro no Sítio do Picapau Amarelo.;Fui feito de um sabugo de milho.|visconde
Capitu|1|2|bc|Meu marido desconfiou de mim.;Tenho olhos de ressaca.;Sou personagem de Dom Casmurro.|capitolina
Macunaíma|1|3|bc|Vivo com preguiça.;Procurei o meu muiraquitã em São Paulo.;Sou o “herói sem nenhum caráter”.|
Caipora|1|3|bcn|Ando montado em um porco-do-mato.;Gosto de ganhar fumo de presente.;Protejo a caça na mata e trago azar a quem abusa.|
Negrinho do Pastoreio|1|3|bc|Minha lenda é do Sul.;Cuidava de cavalos.;Acendem velas para que eu encontre coisas perdidas.|
Sereia|1|1|cn|Canto muito bem.;Marinheiros têm medo de mim.;Sou metade mulher, metade peixe.|
Fênix|1|2|c|Sou uma ave que ninguém nunca viu.;Tenho a ver com fogo.;Renasço das minhas cinzas.|fenix
Geladeira|2|1|d|Trabalho o dia inteiro sem descanso.;Tenho luz, mas só quando me abrem.;Conservo a comida fria.|refrigerador
Guarda-chuva|2|1|d|Vivo sendo esquecido por aí.;Abro e fecho.;Protejo você em dias molhados.|sombrinha
Escova de dentes|2|1|d|Você me vê de manhã e à noite.;Moro no banheiro.;Uso pasta para limpar o seu sorriso.|escova
Travesseiro|2|1|d|Sou macio.;Passo a noite com a sua cabeça.;Fico em cima da cama.|almofada
Controle remoto|2|1|d|Sumo no meio do sofá.;Tenho muitos botões.;Mudo o canal da televisão.|controle,controle da tv
Celular|2|1|d|Vivo na sua mão.;Fico sem energia na pior hora.;Faço ligações e tiro fotos.|telefone,smartphone
Espelho|2|1|dc|Imito tudo o que você faz.;Troco a esquerda pela direita.;Mostro o seu rosto.|
Tesoura|2|1|d|Tenho duas partes iguais.;Perco para a pedra e ganho do papel.;Sirvo para cortar.|
Relógio|2|1|dh|Tenho ponteiros, ou só números.;Nunca paro, se tudo der certo.;Mostro as horas.|relogio de pulso,relogio de parede
Panela de pressão|2|2|d|Faço um chiado de dar medo.;Tenho uma válvula.;Cozinho feijão bem rápido.|panela
Filtro de barro|2|2|bd|Mantenho algo fresquinho sem usar energia.;Tenho uma vela que não acende.;Sou de argila e limpo a água.|filtro de agua,filtro
Rede|2|2|bd|Preciso de dois ganchos.;Balanço.;Sou ótima para uma soneca na varanda.|rede de dormir
Chinelo|2|1|bd|Tenho duas tiras.;Mães sabem me usar à distância.;Vou nos pés, na praia.|havaianas,sandalia,chinelos
Berimbau|2|2|bh|Tenho uma cabaça.;Meu som vem de um arame.;Dito o ritmo da capoeira.|
Cuíca|2|3|b|Pareço chorar ou rir.;Toco com um pano úmido por dentro.;Sou um instrumento de samba.|
Pandeiro|2|2|b|Sou redondo e cabe na mão.;Tenho platinelas.;Apareço em rodas de samba e de choro.|
Bússola|2|2|hm|Fui essencial para os navegadores.;Tenho uma agulha.;Aponto para o norte.|
Lâmpada|2|1|dh|Esquento quando sou antiga.;Apareço nos desenhos quando alguém tem uma ideia.;Ilumino a sala.|
Telescópio|2|2|hn|Tenho lentes ou espelhos.;Prefiro noites sem nuvens.;Aproximo os planetas dos seus olhos.|luneta
Máquina de escrever|2|2|h|Faço barulho a cada letra.;Tenho uma fita com tinta.;Sou a avó do teclado do computador.|
Ampulheta|2|3|h|Funciono melhor se me virarem.;Tenho duas partes de vidro.;Meço o tempo com areia.|
Astrolábio|2|3|h|Fui usado por árabes e portugueses.;Olho para as estrelas.;Ajudava a saber a posição do navio.|
Lamparina|2|3|dh|Já iluminei muitas casas.;Uso pavio.;Queimo óleo ou querosene.|lampiao a gas
Passaporte|2|2|dm|Tenho a sua foto, quase nunca bonita.;Coleciono carimbos.;Sem mim você não entra em muitos países.|
Mala de viagem|2|1|dm|Fico guardada a maior parte do ano.;Tenho rodinhas.;Levo as suas roupas nas férias.|mala
Sapatinho de cristal|2|1|c|Só tenho a ver com um pé certo.;Fui perdido em uma escada.;Uma princesa me usou no baile.|sapato de cristal,sapatinho
Lâmpada mágica|2|1|c|Preciso que me esfreguem.;Tem alguém morando em mim.;Realizo três desejos, ou quase.|lampada do genio,lampada do aladim
Tapete voador|2|2|c|Não preciso de gasolina.;Não costumo ficar no chão.;Levo passageiros nas histórias das Mil e Uma Noites.|tapete magico
Varinha mágica|2|1|c|Sou fina e comprida.;Fadas me carregam.;Faço encantamentos.|varinha,varinha de condao
Excalibur|2|3|ch|Sou uma arma com nome próprio.;Em algumas versões, vim da Dama do Lago.;Sou a espada do Rei Arthur.|
Cavalo de Troia|2|2|ch|Fui dado de presente.;Sou enorme e de madeira.;Levei soldados gregos escondidos dentro de mim.|cavalo de madeira
Vulcão|3|1|nm|Posso dormir por séculos.;Tenho cratera.;Solto lava.|
Capivara|4|1|bn|Sou calma e amiga de quase todo mundo.;Gosto muito de água.;Sou o maior roedor do mundo.|
Onça-pintada|4|1|bn|Tenho uma mordida muito forte.;Estou na nota de cinquenta reais.;Sou o maior felino das Américas.|onca,jaguar
Arara-azul|4|2|bn|Faço bastante barulho.;Gosto de coquinhos e vivo em casal.;Sou uma ave azul do Pantanal.|arara
Mico-leão-dourado|4|1|bn|Sou pequeno e cabeludo.;Estou na nota de vinte reais.;Sou um macaquinho alaranjado da Mata Atlântica.|mico leao,mico
Tamanduá-bandeira|4|2|bn|Não tenho dentes.;Meu rabo parece uma vassoura.;Como formigas com a língua comprida.|tamandua
Bicho-preguiça|4|1|bn|Não tenho pressa nenhuma.;Desço da árvore poucas vezes.;Tenho garras longas e me movo devagarinho.|preguica
Lobo-guará|4|2|bn|Tenho pernas muito compridas.;Vivo no Cerrado e gosto de uma fruta que leva meu nome.;Estou na nota de duzentos reais.|lobo guara
Tatu|4|1|bn|Sei cavar muito bem.;Tenho uma carapaça.;Algumas das minhas espécies viram uma bola.|tatu bola
Tucano|4|1|bn|Sou colorido e gosto de fruta.;Roubo ovos de outros ninhos.;Tenho um bico enorme.|
Pirarucu|4|3|bn|Preciso subir para respirar.;Minhas escamas servem de lixa.;Sou um peixe gigante da Amazônia.|
Ararinha-azul|4|3|bn|Desapareci da natureza por anos.;Sou da Caatinga, na Bahia.;Sou uma ave azul, menor que minha prima famosa.|
Elefante|4|1|nm|Dizem que tenho boa memória.;Tenho presas de marfim.;Tenho tromba.|
Girafa|4|1|nm|Durmo muito pouco.;Minha língua é escura.;Tenho o pescoço mais comprido.|
Canguru|4|1|nm|Sou da Austrália.;Ando aos pulos.;Levo o filhote em uma bolsa.|
Pinguim|4|1|nm|Sou ave, mas não voo.;Pareço estar de terno.;Nado muito bem em águas frias.|
Polvo|4|1|n|Tenho três corações.;Solto tinta para fugir.;Tenho oito braços.|
Camaleão|4|2|n|Meus olhos se mexem separados.;Minha língua é muito rápida.;Mudo de cor.|
Ornitorrinco|4|3|nm|Ponho ovos, mas sou mamífero.;O macho tem veneno.;Tenho bico de pato e rabo de castor.|
Axolote|4|3|nm|Consigo regenerar partes do corpo.;Sou do México.;Pareço uma salamandra eternamente bebê.|axolotl,axolote mexicano
Baleia-azul|4|1|n|Como bichinhos minúsculos.;Meu coração é gigante.;Sou o maior animal do planeta.|baleia
Vaga-lume|4|2|n|Apareço nas noites quentes.;Sou um besouro, não uma mosca.;Pisco com luz própria.|vagalume,pirilampo
Cachorro|4|1|dn|Sou parente do lobo.;Festejo quando você chega.;Dizem que sou o melhor amigo do ser humano.|cao,dog
Gato|4|1|dn|Durmo quase o dia inteiro.;Dizem que tenho sete vidas.;Mio e ronrono.|
Cavalo|4|1|dn|Consigo dormir em pé.;Uso ferradura.;Relincho e galopo.|
Vitória-régia|2|2|bcn|Tenho uma lenda indígena sobre a Lua.;Minha flor abre à noite.;Sou uma planta aquática com folhas enormes e redondas.|vitoria regia
Pão de queijo|5|1|bd|Sou melhor quentinho.;Levo polvilho.;Sou orgulho de Minas Gerais.|
Feijoada|5|1|bd|Costumo aparecer às quartas e aos sábados.;Vou bem com couve, farofa e laranja.;Levo feijão-preto e carne de porco.|
Brigadeiro|5|1|bd|Tenho nome de patente militar.;Sou enrolado na mão.;Estou em toda festa de aniversário, com granulado.|negrinho
Acarajé|5|2|b|Sou frito em azeite de dendê.;Baianas me vendem na rua.;Sou um bolinho recheado com vatapá e camarão.|
Açaí|5|1|bn|Sou da Amazônia.;Deixo os dentes roxos.;Sou servido gelado na tigela.|
Coxinha|5|1|bd|Pareço uma gota.;Sou frita e empanada.;Meu recheio clássico é frango.|
Tapioca|5|2|bd|Sou branquinha e feita na frigideira.;Venho da mandioca.;Posso ter recheio de queijo ou coco.|beiju
Tacacá|5|3|b|Sou servido em uma cuia.;Faço a boca formigar.;Levo tucupi, jambu e camarão.|
Moqueca|5|2|b|Baianos e capixabas discutem por mim.;Sou feita em panela de barro.;Sou um ensopado de peixe.|
Caju|5|2|bn|Minha castanha fica do lado de fora.;Deixo a boca meio travada.;Sou uma fruta do Nordeste.|
Jabuticaba|5|2|bn|Sou pequena e preta.;Nasço grudada no tronco.;Todo mundo diz que só existo no Brasil.|
Pipoca|5|1|d|Eu era dura e fiquei fofa.;Dou uns estouros.;Combino com cinema.|
Pizza|5|1|dm|Sou redonda e dividida em triângulos.;Chego em uma caixa quadrada.;Nasci na Itália.|
Sushi|5|1|m|Muita gente me come com pauzinhos.;Levo arroz e, em geral, peixe cru.;Vim do Japão.|
Croissant|5|2|m|Sou folhado e amanteigado.;Pareço uma meia-lua.;Sou um clássico das padarias da França.|
Paella|5|3|m|Dou nome também à panela.;Levo açafrão.;Sou um prato de arroz da Espanha.|paelha
Maçã envenenada|5|1|c|Pareço deliciosa, mas não me morda.;Uma velhinha me ofereceu.;Fiz Branca de Neve cair no sono.|maca da branca de neve
Especiarias|5|3|hm|Já valemos quase tanto quanto ouro.;Navegadores deram a volta na África por nossa causa.;Somos cravo, canela, pimenta e noz-moscada.|temperos,especiaria`;
const TH=[['todos','Tudo junto'],['b','Brasil'],['h','História'],['c','Contos e lendas'],['d','Dia a dia'],['m','Volta ao mundo'],['n','Natureza'],['x','Tema próprio']];
const TY=['Pessoas','Personagens','Objetos','Lugares','Animais','Comidas'];
const LV=['Misturada','Fácil','Média','Difícil'];
const DECK=[...C.map((c,i)=>({n:c.name,t:c.cat===2?0:1,
 l:LVC[c.name]||1,
 h:c.cat===0?(c.name==='Papai Noel'?'c':'bc'):c.cat===1?'c':['Santos Dumont','Dom Pedro II','Tiradentes','Machado de Assis'].includes(c.name)?'bh':'h',c:c.clues,a:c.alias,f:c.fact})),
 ...TXT.split('\n').map(r=>{const[n,t,l,h,c,a]=r.split('|');return{n,t:+t,l:+l,h,c:c.split(';'),a:a?a.split(','):[]}})];
/* desenho genérico por tipo, usado quando a carta não tem retrato */
const ICON=[
 ()=>bust({s:'#d49a70',c:'#7b3fa0',b:K,top:fringe('#33200f')}),
 ()=>bust({s:'#eeb48c',c:'#d1263a',b:K,top:fringe('#8a4b1f')+P('M62 70L56 22L80 46L100 14L120 46L144 22L138 70Z','#ffd23f')}),
 ()=>P('M26 116L100 92L174 116V212L100 238L26 212Z','#d98534')+P('M100 142L174 116V212L100 238Z','#b5651d')+P('M26 116L100 92L174 116L100 142Z','#f0b36b')+P('M54 107L128 133V160L112 154V138L40 112Z','#ffe98a'),
 ()=>P('M20 240Q40 196 100 200T180 240Z','#6fc276')+P('M100 214C60 160 44 134 44 100A56 56 0 0 1 156 100C156 134 140 160 100 214Z','#d1263a')+E(100,100,24,24,'#fff'),
 ()=>E(100,182,46,38,'#7a4a2b')+E(44,132,19,26,'#7a4a2b')+E(82,96,19,28,'#7a4a2b')+E(122,96,19,28,'#7a4a2b')+E(158,132,19,26,'#7a4a2b'),
 ()=>P('M24 150H176Q172 226 100 230Q28 226 24 150Z','#d1263a')+E(100,150,76,18,'#ffe98a')+L('M70 116q-12-14 0-28t0-28M100 110q-12-14 0-28t0-28M130 116q-12-14 0-28t0-28','#fff',7)];
const draw=c=>{const a=C.find(x=>x.name===c.n);return svg(a?a.draw():(ICON[c.t]||ICON[1])())};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim().replace(/^(voce |vc )?(eu )?(sou |e |eh )?(o |a |os |as |um |uma )?/,'').trim();
const dist=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const same=(g,t)=>g===t||/\d$|\bi+$/.test(t)===false&&t.length>4&&dist(g,t)<=(t.length>8?2:1);
/* um palpite que é exatamente outra carta nunca vale por semelhança */
const right=(g,c)=>{g=norm(g);if(!g)return false;const own=[c.n,...c.a].map(norm);if(own.includes(g))return true;if(DECK.some(d=>d.n!==c.n&&[d.n,...d.a].some(t=>norm(t)===g)))return false;return own.some(t=>same(g,t))};
