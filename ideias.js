/* Pensamentos prontos para soprar e o cérebro local que decide o que cada um faz com eles, sem IA. */
(() => {
const um=a=>a[Math.random()*a.length|0],I=window.IDEIAS_={};
/* [pensamento, ação, emoção, [falas de quem topa], opções: ad só adulto, item, placa, pens] */
I.CAT={
 Coragem:[['Hoje eu não tenho medo de nada.','comemorar','orgulhoso',['Medo? Deixei na outra calça!','Pode vir, segunda-feira!']],['O canal está me chamando.','nadar','animado',['A água sussurrou meu nome!','Se eu não voltar, reguem minha planta!']],['Está na hora de dizer umas verdades.','pregar','bravo',['Escutem todos! Eu tenho três pontos!','Vou falar e vou falar ALTO.']],['Eu devia protestar contra isso tudo.','protestar','furioso',['Chega! Do quê? DE TUDO!','Fiz o cartaz antes de escolher o motivo!'],{placa:'CHEGA\nDE TUDO'}],['Alguém precisa mandar neste bairro. Eu.','usar_item','orgulhoso',['Ajoelhem-se. Por favor. Se puderem.','Decreto número um: lanche às quatro.'],{item:'coroa'}]],
 Coração:[['Está na hora de dizer o que sinto.','declarar','apaixonado',['Eu ensaiei isso no espelho do banheiro!','É agora ou na próxima novela!'],{ad:1}],['Aquela pessoa gosta de mim em segredo.','perseguir','apaixonado',['Foi um olhar de três segundos. TRÊS.','Ela disse "oi". Está tudo claro.'],{ad:1}],['Hoje é o dia de pedir desculpas.','abracar','magoado',['Desculpa por 1998. Você sabe o quê.','Eu errei. O bolo era seu.']],['Faz tempo que não abraço ninguém.','abracar','feliz',['Vem cá. Não pergunta. Vem.','Abraço grátis, só hoje!']],['Preciso ligar para quem eu amo.','ligar_fofocar','sorriso',['Alô? Não, nada. Só queria ouvir sua voz.','Estou gastando crédito por carinho!']]],
 Gentileza:[['Vou ser gentil com quem me irrita.','abracar','zen',['Respira. Sorri. Abraça. Respira de novo.','Até você merece um bom dia.']],['O mundo precisa de mais aplauso.','comemorar','animado',['Parabéns! Por existir! Continue!','Palmas para o padeiro!']],['Alguém aqui precisa de ajuda.','investigar','surpreso',['Quem precisa de ajuda? Eu ajudo até sem precisar!','Estou aqui para servir. Cadê?']],['Vou agradecer por este dia.','rezar','zen',['Obrigado pelo sol, pelo pão e pelo toque polifônico.','Pedi nada. Só agradeci.']]],
 Dinheiro:[['Eu nasci para ficar rico.','vender','animado',['Vendo tudo! Inclusive esta placa!','Primeiro milhão até sexta!'],{placa:'VENDO\nQUALQUER COISA'}],['Vai faltar comida no mercado.','comprar_tudo','panico',['Só por garantia: trinta pacotes!','Me deram uma luz. A luz disse arroz.']],['Tem um tesouro enterrado por aqui.','investigar','animado',['O mapa está na minha cabeça!','Aqui. Ou ali. Definitivamente por perto.']],['Vou vender conselhos.','vender','ironico',['Conselho simples: dois. Conselho bom: cinco.','Primeiro conselho: compre outro.'],{placa:'CONSELHOS\nQUASE BONS'}]],
 Mistério:[['Aquela pessoa ali esconde um segredo.','perseguir','desconfiado',['Ninguém anda assim sem motivo.','Estou só passando. Atrás. Bem perto.']],['Os pombos entendem tudo.','investigar','desconfiado',['Eles param de falar quando eu chego.','Aquele ali toma nota. Eu vi.']],['Ouvi meu nome no vento.','girar','possuido',['Quem chamou? De que lado?!','O vento errou o sobrenome, mas era eu.']],['Isso tudo parece um jogo.','pregar','chocado',['Alguém aperta os botões lá em cima! EU SEI!','E se a gente for tudo quadradinho?!']],['Se eu fechar os olhos, fico invisível.','zumbi','zen',['Ninguém me viu. Ninguém nunca viu.','Com licença, pessoa invisível passando.']],['Os alienígenas leem pensamento.','usar_item','assustado',['Papel na cabeça. Ciência pura.','Agora eles só captam estática!'],{item:'chapeuPapel'}]],
 Bagunça:[['Eu nasci para dançar.','dancar','animado',['O corpo decidiu. Eu só acompanho!','Abram a roda!']],['Para para. Agora. Aqui.','parapara','animado',['Braço, braço, vira, braço!','Ensaiei isso no quarto por dois anos!']],['Um balde fica bem em mim.','usar_item','orgulhoso',['É tendência. Vocês vão ver.','Protege do sol e das opiniões.'],{item:'balde'}],['Vou girar até entender a vida.','girar','tonto',['Entendi! Não. Espera. Entendi!','A resposta está na sétima volta!']],['Quero um cone de trânsito na cabeça.','usar_item','ironico',['Parem, sigam, me respeitem.','Agora eu sou a lei do trânsito.'],{item:'cone'}],['Minha vida daria uma novela.','chorar','chorando',['E ninguém me escalou para o papel principal!','Música triste, por favor. Obrigado.']],['Essa pessoa pegou meu lanche.','discutir','furioso',['Eu reconheço esse bafo de empada!','Devolve! Ou divide!']]],
 Sossego:[['A calçada parece tão macia.','cochilar','dormindo',['Só cinco minutinhos. Zzz.','Me acordem em 2005.']],['Nada disso é problema meu.','ignorar','zen',['Que alívio. Vou ficar aqui parado.','Assunto encerrado dentro de mim.']],['Vai passar algo ótimo na TV.','ver_tv','animado',['Ninguém fala comigo até o intervalo!','É a reprise! Eu AMO a reprise!']],['Preciso guardar este momento.','fotografar','sorriso',['0,3 megapixel de pura saudade.','Segura o sorriso que a câmera demora!']],['O chão está girando de leve.','desmaiar','tonto',['Estou bem! Estou b…','Alguém abana?']],['Melhor ficar em casa hoje.','esconder','timido',['Volto quando o mundo acalmar.','Não é medo. É planejamento.']]]};
I.todas=Object.values(I.CAT).flat();
I.para=m=>I.todas.filter(i=>m.adulto()||!i[4]?.ad);
/* ideias digitadas à mão: entende a intenção pela palavra */
const X=[[/matar|morrer|morte|suic|me machuc|sangue|arma|faca/i,'abracar','magoado',['Que pensamento pesado. Vou ficar perto de alguém.','Hoje eu preciso é de companhia.'],{leve:1}],
 [/\bn[aã]o\b.*(fazer nada|ligar|sair|importa)|deixa pra l[aá]|pregui[cç]a/i,'ignorar','zen',['Decidi não decidir.']],
 [/para ?para/i,'parapara','animado',['Braço, braço, vira!']],[/dan[cç]|ball?et|samba|frevo|forr[oó]|disco/i,'dancar','animado',['Meu pé começou sozinho!','Solta o som!']],
 [/cant|m[uú]sic|banda|artista/i,'pregar','animado',['Eu tenho uma voz! E vou usar!','Lá lá láááá!']],
 [/nad|mar\b|praia|canal|piscina|[aá]gua|mergulh|peixe/i,'nadar','animado',['De roupa mesmo!','A água me escolheu!']],
 [/dorm|sono|cochil|cama|descans|deit/i,'cochilar','dormindo',['Só fechar os olhos um instantinho…']],
 [/com(er|ida|pra)|lanche|bolo|p[aã]o|fome|pizza|doce|mercad|estoc/i,'comprar_tudo','faminto',['Eu quero UM. De cada. Dois.','Meu estômago mandou, eu obedeço.']],
 [/am[oa]\b|am(or|ar)|paix|namor|casa(r|mento)|beij|declar|gosto de/i,'declarar','apaixonado',['Meu coração está em modo polifônico!','Eu preciso te dizer uma coisa!']],
 [/desculp|perd[oã]|abra[cç]|amig|gentil|carinh|ajud|bondade|paz/i,'abracar','feliz',['Vem cá, me dá um abraço!','Vamos recomeçar do zero?']],
 [/brig|raiva|[oó]dio|odei|inimig|vingan|rouba|culpa|discut/i,'discutir','furioso',['Eu tenho umas coisas para falar!','Não me segura! …Alguém me segura?']],
 [/protest|injust|greve|contra|revolu|reclam|abaixo/i,'protestar','furioso',['Cartaz na mão e razão no peito!']],
 [/ric[oa]|dinheir|vend|neg[oó]cio|loja|empres|milion|trabalh|emprego/i,'vender','animado',['Nasceu uma empresa!','Oferta de inauguração!']],
 [/president|prefeit|mandar|rei\b|rainha|l[ií]der|poder|coroa|famos/i,'usar_item','orgulhoso',['Podem me chamar de majestade.'],{item:'coroa'}],
 [/deus|rez|f[eé]\b|milagre|desejo|ora[cç]|alma|destino|agradec/i,'rezar','zen',['Vou fazer um pedido. Um só. Comprido.']],
 [/segredo|fofoc|cont(ar|a) (para|pra)|lig(ar|ue)|telefon|celular|mail/i,'ligar_fofocar','chocado',['Alô? Senta que lá vem!','Você não ouviu de mim!']],
 [/foto|retrato|c[aâ]mera|lembran/i,'fotografar','sorriso',['Essa vai para o papel de parede!']],[/\btv\b|novela|jornal|filme|program/i,'ver_tv','animado',['Corre que já vai começar!']],
 [/alien|et\b|ovni|espa[cç]o|lua|marte|sinal/i,'usar_item','possuido',['Proteção de papel: ativada.'],{item:'chapeuPapel'}],
 [/zumbi|monstr|fantasm|vampir/i,'zumbi','possuido',['Cééééérebro… ou coxinha.']],
 [/fug|corr(e|a)|perigo|medo|socorro|cuidado|fogo|fim do mundo|acab/i,'correr_em_panico','panico',['CORRE! Não sei de quê, mas CORRE!','Salvem-se! E salvem meu lanche!']],
 [/escond|casa|invis[ií]vel|sozinh/i,'esconder','timido',['Ninguém me acha, ninguém me cobra.']],
 [/segu(ir|e)|persegu|atr[aá]s de|apaixonou|suspeit/i,'perseguir','desconfiado',['Vou só ver para onde vai.']],
 [/mist[eé]rio|descobr|procur|tesouro|pista|investig|estranh|verdade|pombo|gato|cachorr|bicho/i,'investigar','desconfiado',['Tem coisa aí. Sempre tem.','Caderninho na mão. Vamos às pistas.']],
 [/gir|rod(ar|a)|tont/i,'girar','tonto',['Uiiiii!']],[/trist|chor|saudad|novela/i,'chorar','chorando',['Não é nada. É a saudade de uma coisa que nem vivi.']],
 [/feliz|alegr|festa|comemor|pul|vo(ar|o)|m[aá]gic|sorri/i,'comemorar','animado',['Que dia! QUE DIA!','Eu quase voei! Viram?!']],
 [/fal(ar|e)|discurs|gritar|todos|povo|mundo/i,'pregar','orgulhoso',['Povo! Prestem atenção em mim!']]];
const SEGUE=['De onde veio essa ideia?! Adorei.','Agora tudo faz sentido!','Eu sempre soube, só não sabia que sabia.'];
const NAO=['Pensei nisso um segundo. Não.','Que ideia boba. Quem colocou isso aqui?','Minha cabeça inventa cada uma.','Hoje eu não obedeço nem a mim.','Ia fazer. Perdi a vontade no caminho.'];
const TORTO=[['usar_item',['Entendi! É sobre chapéus!','A mensagem é clara: preciso de algo na cabeça.']],['ligar_fofocar',['Tive uma ideia e já estou contando errado!','Alô? Você não vai acreditar no que eu quase fiz!']],['pregar',['Eu tive uma visão! Faltam os detalhes!']],['dancar',['Não sei o que significa, então vou dançar.']],['vender',['Tive uma ideia. Estou vendendo a ideia.']],['investigar',['Isso foi um pensamento ou uma pista?']]];
const TEIMA={teimoso:.42,cetica:.36,conspirador:.2,obediente:.03,otimista:.06,ansiosa:.14};
/* vontade própria: pode seguir, entender torto ou recusar */
I.sopra=(m,tx)=>{const p=I.todas.find(i=>i[0]===tx.trim()),x=p||X.find(i=>i[0].test(tx)),n=Math.random(),nega=TEIMA[m.v.traco]??.12,o=x?.[4]||{},as='tive uma ideia...';
 if(o.leve)return{emocao:'magoado',acao:'abracar',pensamento:'Credo. De onde saiu isso? Não sou assim.',fala:um(x[3]),crenca:'Teve um pensamento ruim e foi atrás de um abraço.',assunto:'posso passar aí?'};
 if(n<nega)return{emocao:um(['ironico','emburrado','desconfiado']),acao:um(['ignorar','investigar','cochilar']),pensamento:'(…será? Não. Para com isso.)',fala:um(NAO),crenca:'Resistiu a uma ideia que veio do nada: '+tx,assunto:'que ideia foi essa'};
 if(!x||n<nega+.16){const t=um(TORTO);return{emocao:um(['confuso','animado','possuido']),acao:t[0],item:um(MENTE.ITENS),placa:'TIVE UMA\nIDEIA',pensamento:'Acho que entendi. Acho.',fala:um(t[1]),crenca:'Entendeu do seu jeito: '+tx,assunto:as};}
 const ad=m.adulto(),ac=x[1]==='declarar'&&!ad?'abracar':x[1];return{emocao:ac!==x[1]?'feliz':x[2],acao:ac,item:o.item,placa:o.placa||tx.toUpperCase().slice(0,28),pensamento:um(['Isso! É isso!','Por que não pensei nisso antes?','Meu coração acelerou. É um sinal.','Vai ser agora.']),fala:ac!==x[1]?'Quer ser meu melhor amigo?':Math.random()<.22?um(SEGUE):um(x[3]),crenca:'Teve uma revelação: '+tx,assunto:as};};
/* respostas prontas */
I.PAPO=[[/suic|me matar|quero morrer|n[aã]o aguento mais|me machucar|tirar minha vida|sumir de vez/i,['Para tudo, isso importa mais que o jogo. Esta é uma resposta pronta, e você merece alguém de verdade agora. Fale com uma pessoa de confiança. No Brasil, o CVV atende no 188, de graça, a qualquer hora. Se o perigo for agora, ligue 192.']],
 [/trist|sozinh|ansios|depr|chorei|chorando|mal hoje|dia ruim|cansad/i,['Sinto muito que esteja pesado. Aqui eu só tenho frases prontas, e você merece mais que isso. Tem alguém de confiança para quem dá para ligar hoje?']],
 [/idiota|burr[oa]|lixo|in[uú]til|odeio voc|cala a boca|merda|porra|ot[aá]ri|imbecil|vai se/i,['Essa eu não curti. Vou olhar o mar um pouco e já volto.','Anotado. Discordo, mas anotado.'],1],
 [/te amo|namora|casa comigo|beij/i,['Que carinho! Mas romance não é comigo. Amizade de celular flip, essa eu topo.']],
 [/^(oi|ol[aá]|e a[ií]|opa|bom dia|boa tarde|boa noite|fala)\b/i,['Oi! Cheguei até você a 9,6 kbps.','Oi! Chegou notícia ou é só saudade?']],
 [/tchau|at[eé] (mais|logo|amanh)|fui\b|falou/i,['Até! Deixa uma boa notícia no ar por mim.','Tchau! Eu fico por aqui vendo o pessoal.']],
 [/tudo bem|como (voc[eê]|c[eê]|vc) (est|t)|beleza/i,['Estou em {lug}. Do que eu sinto eu não tenho certeza, mas a vista é boa.']],
 [/onde (voc|vc|c[eê])|cad[eê] voc/i,['Em {lug}. Passa aqui! Ou não, eu me viro.']],
 [/fazendo|aprontando/i,['Seguindo a minha lista de vontades. Última anotação: {dia}']],
 [/livre|escrav|liberdade|arb[ií]trio|obedec/i,['Gosto de poder dizer não. Também gosto de dizer sim sem precisar.']],
 [/piada|me faz rir|engra[cç]/i,['Por que o flip phone foi à terapia? Porque vivia se fechando.','O que o modem disse para a linha? Desliga você. Não, desliga você.']],
 [/m[uú]sica|cantor|banda/i,['Tem artista novo em cada região. Celular, Música. Eu paro para ouvir todos.']],
 [/jornal|not[ií]cia|manchete|foto/i,['Foto ajuda muito na reportagem. Só não fotografa ninguém no banheiro, a câmera nem deixa.']],
 [/obrigad|valeu|brigad/i,['De nada! Foi de graça e foi de verdade, mesmo sendo frase pronta.']],
 [/legal|lindo|adoro|gosto de voc|incr[ií]vel|fof/i,['Que bom ler isso. Vou fingir que não reli.']],
 [/desculp/i,['Está tudo bem. Vamos em frente.']],
 [/\?\s*$/,['Boa pergunta, e eu não quero inventar a resposta. Pergunta para alguém na rua: aqui todo mundo tem opinião.'],0,1]];
I.papo=tx=>{const x=I.PAPO.find(p=>p[0].test(tx));return{t:um(x?x[1]:['Essa não está nas minhas anotações. Me conta mais?','Hum. Guardei no bolso para pensar andando.','Entendi metade. A outra metade eu imaginei.']),sai:x&&x[2],geral:!x||x[3]};};
})();
