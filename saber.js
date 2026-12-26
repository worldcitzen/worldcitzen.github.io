/* Saber do jogo: o que todo mundo aqui sabe, as contas, a lógica e as brincadeiras. Tudo no aparelho, nada vem de fora. */
(() => {
const S=window.SABER={},um=a=>a[Math.random()*a.length|0];
const L=t=>String(t).normalize('NFC').split('').map(c=>c.normalize('NFD')[0]).join('').toLowerCase();S.limpa=L;
const Mai=t=>t.charAt(0).toUpperCase()+t.slice(1);
/* ---------- países: nome|capital|língua|continente ---------- */
const P=`Afeganistão|Cabul|dari e pachto|Ásia;África do Sul|Pretória (a do governo)|zulu, xhosa, africâner, inglês e outras|África;Albânia|Tirana|albanês|Europa;Alemanha|Berlim|alemão|Europa;Angola|Luanda|português|África;Arábia Saudita|Riad|árabe|Ásia;Argélia|Argel|árabe e berbere|África;Argentina|Buenos Aires|espanhol|América do Sul;Armênia|Ierevan|armênio|Ásia;Austrália|Camberra|inglês|Oceania;Áustria|Viena|alemão|Europa;Azerbaijão|Baku|azeri|Ásia;Bahamas|Nassau|inglês|América Central;Bangladesh|Daca|bengali|Ásia;Barbados|Bridgetown|inglês|América Central;Bélgica|Bruxelas|holandês, francês e alemão|Europa;Benin|Porto Novo|francês|África;Bolívia|Sucre (o governo fica em La Paz)|espanhol, quéchua e aimará|América do Sul;Bósnia e Herzegovina|Sarajevo|bósnio, croata e sérvio|Europa;Botsuana|Gaborone|inglês e tswana|África;Brasil|Brasília|português|América do Sul;Bulgária|Sófia|búlgaro|Europa;Burkina Faso|Uagadugu|francês|África;Butão|Thimphu|dzongkha|Ásia;Cabo Verde|Praia|português|África;Camarões|Iaundé|francês e inglês|África;Camboja|Phnom Penh|khmer|Ásia;Canadá|Ottawa|inglês e francês|América do Norte;Catar|Doha|árabe|Ásia;Chade|N'Djamena|francês e árabe|África;Chile|Santiago|espanhol|América do Sul;China|Pequim|mandarim|Ásia;Chipre|Nicósia|grego e turco|Europa;Cingapura|Cingapura|inglês, mandarim, malaio e tâmil|Ásia;Colômbia|Bogotá|espanhol|América do Sul;Congo|Brazzaville|francês|África;Coreia do Norte|Pyongyang|coreano|Ásia;Coreia do Sul|Seul|coreano|Ásia;Costa do Marfim|Yamoussoukro|francês|África;Costa Rica|San José|espanhol|América Central;Croácia|Zagreb|croata|Europa;Cuba|Havana|espanhol|América Central;Dinamarca|Copenhague|dinamarquês|Europa;Egito|Cairo|árabe|África;El Salvador|San Salvador|espanhol|América Central;Emirados Árabes Unidos|Abu Dhabi|árabe|Ásia;Equador|Quito|espanhol|América do Sul;Escócia|Edimburgo|inglês, scots e gaélico|Europa;Eslováquia|Bratislava|eslovaco|Europa;Eslovênia|Liubliana|esloveno|Europa;Espanha|Madri|espanhol, catalão, galego e basco|Europa;Estados Unidos|Washington|inglês|América do Norte;Estônia|Tallinn|estoniano|Europa;Etiópia|Adis Abeba|amárico|África;Filipinas|Manila|filipino e inglês|Ásia;Finlândia|Helsinque|finlandês e sueco|Europa;França|Paris|francês|Europa;Gana|Acra|inglês|África;Geórgia|Tbilisi|georgiano|Ásia;Grécia|Atenas|grego|Europa;Guatemala|Cidade da Guatemala|espanhol e línguas maias|América Central;Guiana|Georgetown|inglês|América do Sul;Guiné-Bissau|Bissau|português e crioulo|África;Haiti|Porto Príncipe|crioulo haitiano e francês|América Central;Holanda|Amsterdã|holandês|Europa;Honduras|Tegucigalpa|espanhol|América Central;Hungria|Budapeste|húngaro|Europa;Iêmen|Sanaa|árabe|Ásia;Índia|Nova Délhi|hindi, inglês e mais de vinte outras|Ásia;Indonésia|Jacarta|indonésio|Ásia;Inglaterra|Londres|inglês|Europa;Irã|Teerã|persa|Ásia;Iraque|Bagdá|árabe e curdo|Ásia;Irlanda|Dublin|inglês e irlandês|Europa;Islândia|Reykjavik|islandês|Europa;Israel|Jerusalém (o governo fica lá, mas o status é disputado e muitas embaixadas ficam em Tel Aviv)|hebraico e árabe|Ásia;Itália|Roma|italiano|Europa;Jamaica|Kingston|inglês e patoá|América Central;Japão|Tóquio|japonês|Ásia;Jordânia|Amã|árabe|Ásia;Kuwait|Cidade do Kuwait|árabe|Ásia;Laos|Vientiane|laosiano|Ásia;Letônia|Riga|letão|Europa;Líbano|Beirute|árabe|Ásia;Libéria|Monróvia|inglês|África;Líbia|Trípoli|árabe|África;Lituânia|Vilnius|lituano|Europa;Luxemburgo|Luxemburgo|luxemburguês, francês e alemão|Europa;Madagascar|Antananarivo|malgaxe e francês|África;Malásia|Kuala Lumpur|malaio|Ásia;Mali|Bamako|francês e bambara|África;Malta|Valeta|maltês e inglês|Europa;Marrocos|Rabat|árabe e berbere|África;México|Cidade do México|espanhol e dezenas de línguas indígenas|América do Norte;Moçambique|Maputo|português|África;Mongólia|Ulan Bator|mongol|Ásia;Namíbia|Windhoek|inglês|África;Nepal|Katmandu|nepali|Ásia;Nicarágua|Manágua|espanhol|América Central;Níger|Niamei|francês|África;Nigéria|Abuja|inglês, hauçá, iorubá e igbo|África;Noruega|Oslo|norueguês|Europa;Nova Zelândia|Wellington|inglês e maori|Oceania;País de Gales|Cardiff|galês e inglês|Europa;Palestina|Ramallah (sede do governo, a capital reivindicada é Jerusalém Oriental)|árabe|Ásia;Panamá|Cidade do Panamá|espanhol|América Central;Papua-Nova Guiné|Port Moresby|mais de oitocentas línguas|Oceania;Paquistão|Islamabad|urdu e inglês|Ásia;Paraguai|Assunção|espanhol e guarani|América do Sul;Peru|Lima|espanhol e quéchua|América do Sul;Polônia|Varsóvia|polonês|Europa;Portugal|Lisboa|português|Europa;Quênia|Nairóbi|suaíli e inglês|África;Reino Unido|Londres|inglês|Europa;República Dominicana|Santo Domingo|espanhol|América Central;República Tcheca|Praga|tcheco|Europa;Romênia|Bucareste|romeno|Europa;Ruanda|Kigali|kinyarwanda|África;Rússia|Moscou|russo|Europa e Ásia;São Tomé e Príncipe|São Tomé|português|África;Senegal|Dacar|francês e wolof|África;Sérvia|Belgrado|sérvio|Europa;Síria|Damasco|árabe|Ásia;Somália|Mogadíscio|somali e árabe|África;Sri Lanka|Colombo (o Parlamento fica em Kotte)|cingalês e tâmil|Ásia;Sudão|Cartum|árabe|África;Suécia|Estocolmo|sueco|Europa;Suíça|Berna|alemão, francês, italiano e romanche|Europa;Suriname|Paramaribo|holandês|América do Sul;Tailândia|Bangcoc|tailandês|Ásia;Taiwan|Taipé|mandarim|Ásia;Tanzânia|Dodoma|suaíli e inglês|África;Timor-Leste|Díli|tétum e português|Ásia;Trinidad e Tobago|Porto da Espanha|inglês|América Central;Tunísia|Túnis|árabe|África;Turquia|Ancara|turco|Ásia e Europa;Ucrânia|Kiev|ucraniano|Europa;Uganda|Kampala|inglês e suaíli|África;Uruguai|Montevidéu|espanhol|América do Sul;Uzbequistão|Tashkent|uzbeque|Ásia;Venezuela|Caracas|espanhol|América do Sul;Vietnã|Hanói|vietnamita|Ásia;Zâmbia|Lusaka|inglês|África;Zimbábue|Harare|inglês, shona e ndebele|África`.split(';').map(l=>{const[n,c,g,k]=l.split('|');return{n,c,g,k,l:L(n)};});
const pais=t=>P.filter(p=>new RegExp('\\b'+p.l+'\\b').test(t)).sort((a,b)=>b.l.length-a.l.length)[0];
const CAP=P.map(p=>({p,l:L(p.c.replace(/ \(.*/,''))}));S.PAISES=P;
/* ---------- o que se sabe: [palavras que puxam, resposta]. "!" marca palavra obrigatória ---------- */
const K=[
['!napoleao quem','General francês que virou imperador, conquistou meia Europa e perdeu de vez em Waterloo, em 1815. A Rússia gelada ajudou.'],
['!joana !arc quem','Camponesa francesa que liderou soldados aos dezessete anos, no século quinze. Foi queimada e depois virou santa.'],
['!tiradentes quem','Joaquim José da Silva Xavier, da Inconfidência Mineira. Enforcado em 21 de abril de 1792, virou feriado.'],
['!lampiao !maria|lampiao bonita quem cangaco','Rei do cangaço no sertão. Uns chamam de herói, outros de bandido, e as duas turmas têm história para contar. Morreu em 1938, ao lado de Maria Bonita.'],
['!pedro !segundo imperador quem','Dom Pedro II governou o Brasil por 49 anos. Gostava mais de livro e telescópio que de coroa.'],
['!getulio vargas quem','Governou de 1930 a 1945 e voltou em 1951. Criou leis do trabalho e também uma ditadura, o Estado Novo. Morreu em 1954, no cargo.'],
['!santos !dumont quem','Mineiro que voou em Paris em 1906 e popularizou o relógio de pulso. Andava de balão para ir ao café.'],
['!luiz !gonzaga quem baiao','O Rei do Baião, de Exu, Pernambuco. Sanfona, zabumba e triângulo: o sertão inteiro cabia ali.'],
['!chico !science mangue beat manguebeat','De Olinda, misturou maracatu com rock e hip hop nos anos 90. Parabólica na lama, como ele dizia.'],
['!maracatu origem o que','Cortejo de Pernambuco com rei, rainha e tambor, nascido das coroações dos reis do Congo.'],
['!paulo !freire quem','Educador de Recife. Ensinava a ler a partir da vida de quem aprendia, e o mundo inteiro estudou isso.'],
['!leonardo !vinci quem','Pintor, inventor e curioso profissional. Desenhou máquina de voar quatrocentos anos antes do avião.'],
['!tesla nikola quem','Engenheiro que fez a corrente alternada funcionar. É ela que chega na sua tomada.'],
['!aristoteles quem','Aluno de Platão e professor de Alexandre, o Grande. Escreveu sobre tudo, de lógica a lula.'],
['!confucio quem','Pensador chinês que dizia para não fazer aos outros o que você não quer para si. Simples e difícil.'],
['!alexandre !grande quem','Rei da Macedônia que aos trinta já tinha um império da Grécia à Índia. Morreu aos 32.'],
['!cesar !julio quem roma','General romano que virou ditador e foi morto por senadores em 44 antes de Cristo. Nunca foi imperador.'],
['!lincoln abraham quem','Presidente dos Estados Unidos na guerra civil. Assinou a emancipação dos escravizados e foi morto em 1865, no teatro.'],
['!chaplin carlitos quem','Inglês do cinema mudo, de bengala e chapéu-coco. Fez rir de fome, de fábrica e de ditador.'],
['!beatles banda quem','Quatro rapazes de Liverpool que mudaram a música em menos de dez anos.'],
['!elvis quem','Cantor do Mississippi que misturou blues, gospel e country e chocou a TV mexendo o quadril.'],
['!turing alan quem','Matemático inglês que ajudou a quebrar o código nazista e imaginou o computador. Foi perseguido por ser gay, uma vergonha.'],
['!ada !lovelace quem','Inglesa que escreveu o primeiro programa de computador, em 1843. Sem computador.'],
['!anne|ana !frank quem diario','Menina judia que escreveu um diário escondida dos nazistas, em Amsterdã. Morreu em 1945, e o diário ficou.'],
['!tereza|teresa !calcuta quem','Freira que cuidou de pobres e doentes em Calcutá, na Índia. Ganhou o Nobel da Paz em 1979.'],
['!dalai lama quem','Líder espiritual do budismo tibetano. Vive na Índia desde 1959 e ri com o corpo todo.'],
['!inteligencia !artificial o que','São programas que aprendem com exemplos. Eu não sou um deles: sou feito de frases, contas e boa vontade.'],
['!amor existe o que e','É querer que a outra pessoa fique bem, inclusive quando ela está errada. O resto é novela.'],
['!felicidade o que e ser feliz','Para mim são momentos, não um endereço. Dá para passar por ela várias vezes no mesmo dia.'],
['!morrer|morte acontece depois gente','Ninguém voltou com fotos. Cada fé tem a sua resposta, e eu cuido é do que acontece antes.'],
['!sentido !vida qual','O mais famoso diz que é 42. Eu acho que a gente não acha o sentido, a gente faz, um pouco por dia.'],
['!musica gosta cerebro porque','O cérebro adora adivinhar o que vem, e a música brinca de acertar e errar com ele.'],
['!cocegas sente sozinho','Não dá para fazer em si mesmo: o cérebro já sabe onde a sua mão vai.'],
['!frio arrepio pele','São musculinhos levantando os pelos. Em bicho peludo esquenta; na gente, só enfeita.'],
['!cabelo branco fica velho','As células que dão cor vão se aposentando. Susto não deixa branco de uma noite para outra.'],
['!sangue !tipos tipo quantos','Quatro letras, A, B, AB e O, cada uma positiva ou negativa. O negativo serve para quase todo mundo.'],
['!estrela !cadente','É um grãozinho de poeira do espaço queimando no ar. Pode pedir assim mesmo.'],
['!maca gala raiz|pereira','Maçã nasce de enxerto: se plantar a semente, vem surpresa.'],
['!ceu azul cor','O ar espalha mais a luz azul do sol do que a vermelha, e o azul chega de todo lado.'],
['!ceu vermelho laranja por do sol !tarde entardecer','No fim da tarde a luz atravessa mais ar, o azul se perde no caminho e sobra o laranja.'],
['!arco !iris cores forma','É a luz do sol entrando e saindo das gotas de chuva, e cada cor dobra um pouquinho diferente.'],
['!trovao relampago raio barulho','O raio esquenta o ar tão depressa que ele explode: isso é o trovão. A luz chega antes porque corre mais que o som.'],
['!chuva forma chove agua','A água evapora, sobe, esfria, vira gotinha na nuvem e cai quando fica pesada demais.'],
['!neve forma cai floco','Vapor de água que congela no alto em cristais de seis pontas.'],
['!vento forma sopra causa','O sol esquenta uns lugares mais que outros. O ar quente sobe, o frio corre para ocupar o lugar, e isso é vento.'],
['!mar salgado sal oceano','Os rios carregam sais das rochas há milhões de anos. A água evapora, o sal fica.'],
['!mare sobe desce mares lua','A lua puxa a água do mar. Como a Terra gira, o nível sobe e desce duas vezes por dia na maioria dos lugares.'],
['!onda mar forma ondas','O vento empurra a superfície do mar e a energia viaja até a praia.'],
['!terremoto causa treme tremor','As placas da crosta se esfregam, travam e de repente escorregam.'],
['!vulcao erupcao lava','É uma saída para a rocha derretida de baixo da crosta. Fora da Terra ela se chama lava; lá dentro, magma.'],
['!gravidade cai !gravidade','Massa puxa massa. A Terra é enorme, então ela ganha a discussão com a maçã.'],
['!luz velocidade rapida','Uns trezentos mil quilômetros por segundo. Daria sete voltas e meia na Terra em um segundo.'],
['!som velocidade','Uns 340 metros por segundo no ar. Por isso dá para contar os segundos entre o raio e o trovão.'],
['!sol distancia longe terra','Uns 150 milhões de quilômetros. A luz dele leva oito minutos para chegar.'],
['!sol estrela tamanho idade o que e','Uma estrela média, uma bola de gás quente que funde hidrogênio. Tem uns quatro bilhões e meio de anos.'],
['!lua distancia longe','Uns 384 mil quilômetros. De carro, sem parar, uns seis meses.'],
['!lua !homem pisou primeiro chegou pessoa','Em 20 de julho de 1969. Neil Armstrong desceu primeiro, Buzz Aldrin logo depois.'],
['!lua fases cheia nova muda','Ela é sempre a mesma. O que muda é o pedaço iluminado pelo sol que a gente consegue ver.'],
['!planetas quantos sistema solar','{plan}'],
['!plutao planeta','{plut}'],
['maior !planeta sistema solar jupiter','Júpiter. Caberiam mais de mil Terras dentro dele.'],
['menor !planeta mercurio','{menor}'],
['!marte vermelho planeta cor','É vermelho de ferrugem: o solo é cheio de óxido de ferro.'],
['!saturno aneis anel','Os anéis são pedaços de gelo e pedra girando em volta, alguns do tamanho de um grão, outros de uma casa.'],
['!buraco !negro','Um lugar com tanta massa espremida que nem a luz consegue sair. Dá para notar pelo que gira em volta dele.'],
['!big !bang universo comecou origem idade','Há uns 13,7 bilhões de anos tudo estava muito junto e quente, e começou a se expandir. Ainda está.'],
['!estrela brilha brilham','Elas fundem hidrogênio em hélio e soltam luz. Algumas que a gente vê talvez já nem existam.'],
['!eclipse acontece solar lunar','No solar, a lua passa na frente do sol. No lunar, a Terra faz sombra na lua.'],
['!estacoes ano verao inverno existe','O eixo da Terra é inclinado. Quem está virado para o sol tem verão, quem está do outro lado, inverno.'],
['!terra redonda formato plana','É quase uma bola, um pouco achatada nos polos. Os gregos já tinham medido a volta dela há mais de dois mil anos.'],
['!bissexto ano fevereiro 29','A volta no sol leva 365 dias e umas seis horas. De quatro em quatro anos as sobras viram o 29 de fevereiro.'],
['!dinossauros extintos morreram sumiram desapareceram extincao','Um asteroide caiu há uns 65 milhões de anos e o clima virou. As aves são parentes dos que sobraram.'],
['!evolucao darwin especies macaco','As espécies mudam aos poucos, e o que ajuda a sobreviver vai passando adiante. Humanos e macacos tiveram um avô em comum.'],
['!dna gene genetica','É a receita do corpo, escrita com quatro letras químicas dentro de cada célula.'],
['!celula o que e','O menor tijolo vivo. O corpo tem dezenas de trilhões.'],
['!fotossintese planta respira luz','A planta usa luz, água e gás carbônico para fazer açúcar, e solta oxigênio.'],
['!folhas verdes verde planta cor','É a clorofila, que pega a luz vermelha e azul e devolve a verde.'],
['!abelha mel importancia abelhas fazem','Elas juntam néctar, secam e viram mel. De quebra, polinizam boa parte do que a gente come.'],
['maior !animal mundo baleia','A baleia-azul. Passa de vinte e cinco metros, e o coração pesa mais que uma pessoa.'],
['!animal rapido veloz guepardo terrestre','Em terra, o guepardo, perto de 110 por hora. No ar, o falcão-peregrino mergulhando passa de 300.'],
['!baleia peixe mamifero','É mamífero: respira ar e dá leite. Peixe é só a fantasia.'],
['!golfinho dorme inteligente','Dorme com metade do cérebro de cada vez, para não esquecer de subir e respirar.'],
['!morcego cego enxerga','Ele enxerga, sim. Mas no escuro se guia pelo eco do próprio grito.'],
['!aranha patas inseto','Oito patas. Inseto tem seis, então ela é de outra família: a dos aracnídeos.'],
['!polvo coracoes tentaculos','Três corações, oito braços e sangue azul. Parece inventado.'],
['!gato cai em pe sete vidas','Ele vira o corpo no ar em um instante. Vidas ele tem uma, mas administra bem.'],
['!gato ronrona ronronar','É a garganta vibrando. Faz quando está feliz e às vezes para se acalmar.'],
['!cachorro chocolate pode comer','Não pode! Chocolate faz mal de verdade para cachorro. Se comeu, veterinário.'],
['!cachorro abana rabo','Geralmente é animação, mas pode ser nervoso também. Olha o resto do corpo.'],
['!galinha ovo !primeiro veio antes','O ovo. Já existia bicho botando ovo milhões de anos antes da primeira galinha.'],
['!girafa pescoco osso lingua','Sete ossos no pescoço, igual à gente. Só que enormes.'],
['!camelo corcova agua','A corcova guarda gordura, não água.'],
['!elefante memoria medo rato','Memória boa é verdade. Medo de rato, nem tanto: ele só não gosta de surpresa.'],
['!peixe dorme memoria','Dorme, de olho aberto, porque não tem pálpebra. E lembra de mais coisa do que dizem.'],
['!formiga forte carrega peso','Carrega várias vezes o próprio peso. Se fosse gente, levantava um carro.'],
['!borboleta lagarta metamorfose','A lagarta faz o casulo, se desmonta quase inteira e se monta de novo com asas.'],
['!capivara roedor','É o maior roedor do mundo, e o mais calmo. Todo bicho quer sentar perto.'],
['!pinguim voa polo urso','Não voa, nada. E mora no sul: urso-polar mora no norte, eles nunca se encontram.'],
['!tartaruga vive idade anos','Algumas passam dos cem anos. Devagar tem suas vantagens.'],
['!corpo !ossos quantos humano adulto','206 no adulto. Bebê nasce com quase trezentos, e alguns se juntam.'],
['!coracao bate vezes sangue','Bate umas cem mil vezes por dia e empurra uns cinco litros de sangue sem parar.'],
['!cerebro usa dez por cento porcento','Essa dos dez por cento é lenda. A gente usa ele quase todo, só não ao mesmo tempo.'],
['!sangue vermelho cor','É o ferro da hemoglobina, que carrega o oxigênio.'],
['!sono horas dormir precisa !quantas','Adulto costuma precisar de sete a nove horas. Criança, mais.'],
['!sonhamos sonhar !sonhos por que','Ninguém sabe ao certo. Parece ajudar o cérebro a arrumar memórias e emoções.'],
['!boceja|bocejo contagioso gente','Talvez ajude a despertar o cérebro. E pega mesmo: eu bocejei só de responder.'],
['!soluco parar passar','É um espasmo do diafragma. Prender a respiração ou beber água devagar costuma ajudar.'],
['!espirro olho aberto espirrar','É o nariz expulsando o que não gostou. Fechar o olho é reflexo.'],
['!lagrima chorar cebola','A cebola solta um gás que irrita o olho, e o olho lava. Faca afiada e cebola gelada ajudam.'],
['!vacina funciona serve','Ela mostra ao corpo um pedaço inofensivo da doença, e ele aprende a se defender antes.'],
['!virus bacteria diferenca','Bactéria é viva e se vira sozinha. Vírus precisa invadir uma célula. Antibiótico só serve para bactéria.'],
['!gripe resfriado cura','É vírus: descanso, água e tempo. Se a febre não baixar ou faltar ar, médico.'],
['!sal agua ferver temperatura !ferve','Cem graus no nível do mar. Na montanha, ferve antes.'],
['!gelo flutua boia','A água se expande ao congelar e fica menos densa. Coisa rara, e salva os peixes no inverno.'],
['!agua !formula quimica h2o','H2O: dois hidrogênios e um oxigênio.'],
['!ouro simbolo quimico','Au, do latim aurum. Prata é Ag, ferro é Fe.'],
['!diamante carvao feito','Carbono puro, espremido e aquecido lá embaixo por muito tempo. Primo do grafite do lápis.'],
['!fogo o que e queima','É uma reação rápida com oxigênio que solta luz e calor. Tirou o ar, o fogo acaba.'],
['!ima magnetismo atrai','Os átomos dele estão alinhados, e juntos puxam ferro.'],
['!eletricidade energia o que e','São elétrons em movimento num fio. Igual fila de banco, só que anda.'],
['!choque tomada perigo','Tomada e água não combinam. Se alguém levar choque, desliga a chave antes de encostar.'],
['!aviao voa como asa','A asa empurra ar para baixo, e o ar empurra o avião para cima. O motor só mantém ele correndo.'],
['!navio flutua ferro pesado','Porque ele empurra um peso de água igual ao dele. Quem explicou foi Arquimedes, na banheira.'],
['!bicicleta equilibrio cai parada','Andando, pequenas correções no guidão colocam a roda sempre debaixo do peso.'],
['!microondas funciona esquenta','Ondas fazem as moléculas de água da comida se agitar. Agito é calor.'],
['!geladeira funciona gela','Um gás evapora lá dentro e rouba calor, depois devolve o calor atrás. Por isso as costas dela são quentes.'],
['!internet funciona como','Computadores do mundo todo trocando pacotinhos de dados por cabos, muitos no fundo do mar.'],
['!modem barulho faz','É ele negociando velocidade com o outro lado pela linha de telefone. Conversa de robô, literalmente.'],
['!computador primeiro inventou','O ENIAC, de 1945, ocupava uma sala. Antes, Ada Lovelace já escrevia instruções para uma máquina que nem existia.'],
['!bug milenio 2000 ano','Computador guardava o ano com dois números, e 00 podia virar 1900. Consertaram a tempo, quase tudo.'],
['!telefone inventou quem','Graham Bell ficou com a patente, em 1876. Antonio Meucci já tinha um parecido.'],
['!lampada inventou quem','Edison fez a que durava e vendia. Vários já tinham tentado antes.'],
['!radio inventou quem','Marconi levou a fama. O padre Landell de Moura já transmitia voz em São Paulo por volta de 1900.'],
['!aviao inventou quem dumont wright','Santos Dumont voou com o 14-Bis em Paris, em 1906, na frente de todo mundo. Os irmãos Wright voaram em 1903, com pouca plateia. A briga continua.'],
['!televisao inventou quem','Foi aos poucos: Baird mostrou uma em 1926, e Farnsworth fez a eletrônica em 1927.'],
['!imprensa gutenberg inventou','Gutenberg, na Europa, por volta de 1450. China e Coreia já imprimiam antes.'],
['!papel inventou china','Os chineses, há uns dois mil anos.'],
['!roda inventou quando','Há mais de cinco mil anos, na região da Mesopotâmia. Ninguém patenteou.'],
['!penicilina fleming antibiotico','Fleming, em 1928, viu um mofo matando bactérias num prato esquecido. Salve a bagunça.'],
['!relatividade einstein','Tempo e espaço se esticam conforme a velocidade e a gravidade. É por isso que fila demora mais.'],
['!einstein quem foi','Físico alemão que mudou a ideia de tempo e espaço. Tirava nota boa em matemática, ao contrário do que contam.'],
['!newton quem foi','Inglês que explicou gravidade e movimento com a mesma conta. A maçã ajudou, sem cair na cabeça.'],
['!curie marie quem','Marie Curie descobriu o polônio e o rádio, e ganhou dois Nobel em ciências diferentes.'],
['!galileu quem foi','Apontou a luneta para o céu e viu luas em Júpiter. Deu um trabalhão para ele na época.'],
['!brasil !descobriu chegou cabral descoberto quando','Cabral chegou em 22 de abril de 1500. Mas já moravam milhões de indígenas aqui, então descobrir é modo de dizer.'],
['!independencia brasil quando','7 de setembro de 1822, com Dom Pedro I.'],
['!republica brasil proclamacao quando','15 de novembro de 1889, com o marechal Deodoro.'],
['!escravidao abolicao lei aurea brasil','13 de maio de 1888, com a Lei Áurea, depois de muita luta de gente negra como Luiz Gama e José do Patrocínio. O Brasil foi o último das Américas a abolir.'],
['!zumbi !palmares quem foi quilombo','Líder do Quilombo dos Palmares, na Serra da Barriga. Morreu em 20 de novembro de 1695, e a data virou Dia da Consciência Negra.'],
['!ditadura militar brasil golpe','Durou de 1964 a 1985, com censura, perseguição e tortura. A Constituição de 1988 fechou a conta.'],
['!constituicao brasil quando','A atual é de 1988. Chamam de Constituição Cidadã.'],
['!brasilia construiu inaugurou quando','Inaugurada em 21 de abril de 1960. Traço de Lúcio Costa, prédios de Oscar Niemeyer.'],
['!nassau holandeses recife pernambuco','Os holandeses ficaram em Pernambuco de 1630 a 1654. Maurício de Nassau encheu Recife de pontes.'],
['!frevo origem nasceu','Nasceu em Recife, no fim do século dezenove, da mistura de marcha, dobrado e capoeira. A sombrinha veio de brinde.'],
['!samba origem nasceu','Veio da Bahia com as tias baianas e cresceu no Rio. O primeiro gravado com esse nome foi Pelo Telefone, em 1917.'],
['!capoeira origem','Criada por africanos escravizados no Brasil: luta disfarçada de dança.'],
['!carnaval origem quando','Festa de antes da Quaresma, muito antiga na Europa. No Brasil ganhou tambor, e aí ninguém segurou.'],
['!primeira !guerra mundial quando','De 1914 a 1918. Começou depois do atentado contra o arquiduque em Sarajevo.'],
['!segunda !guerra mundial quando','De 1939 a 1945. Morreram mais de sessenta milhões de pessoas.'],
['!holocausto nazismo','O regime nazista assassinou seis milhões de judeus, além de ciganos, pessoas com deficiência e outros. A gente lembra para não repetir.'],
['!hiroshima nagasaki bomba atomica','Agosto de 1945. Os Estados Unidos lançaram bombas atômicas em Hiroshima e Nagasaki. Que ninguém faça de novo.'],
['!guerra !fria o que','Estados Unidos e União Soviética disputando o mundo sem guerra direta, de 1947 até 1991.'],
['!muro berlim caiu quando','Caiu em 9 de novembro de 1989. Teve gente levando pedacinho para casa.'],
['!revolucao francesa quando','Começou em 1789. Liberdade, igualdade, fraternidade, e muita cabeça rolando.'],
['!roma imperio caiu romanos','O do Ocidente caiu em 476. O do Oriente aguentou até 1453.'],
['!piramides egito construiu quem','Trabalhadores egípcios, há uns 4.500 anos, com rampa, corda e muita organização. Sem alienígena.'],
['!cleopatra quem foi','Última rainha do Egito antigo, de família grega. Falava várias línguas e viveu mais perto da chegada à lua do que das pirâmides.'],
['!vikings america','Chegaram à América do Norte por volta do ano 1000, quase quinhentos anos antes de Colombo.'],
['!colombo america chegou','Chegou em 12 de outubro de 1492, achando que era a Ásia.'],
['!incas machu picchu','Cidade inca no alto dos Andes, do século quinze. As pedras se encaixam sem cimento.'],
['!maias astecas','Os maias, na América Central, eram craques em astronomia. Os astecas ergueram Tenochtitlán, onde hoje é a Cidade do México.'],
['!muralha china espaco','Milhares de quilômetros, feita em várias épocas. E não, da lua não dá para ver.'],
['!titanic afundou quando','Na madrugada de 15 de abril de 1912, depois de bater num iceberg.'],
['!gandhi quem foi','Levou a Índia à independência, em 1947, sem pegar em arma.'],
['!mandela quem','Passou 27 anos preso por lutar contra o apartheid e virou presidente da África do Sul em 1994.'],
['!luther king quem foi','Pastor que lutou por direitos civis nos Estados Unidos. O discurso do sonho foi em 1963.'],
['!rosa parks quem','Recusou ceder o lugar no ônibus em 1955, e o boicote mudou um país.'],
['!frida kahlo quem','Pintora mexicana que transformou dor em cor. Um terço dos quadros é retrato dela mesma.'],
['!mona lisa pintou quem','Leonardo da Vinci, no começo dos anos 1500. Está no Louvre, e é menor do que parece.'],
['!van gogh quem','Holandês que pintou noites que giram. Vendeu pouquíssimo em vida.'],
['!picasso quem guernica','Espanhol que desmontou o rosto e montou do jeito dele. Guernica é contra a guerra.'],
['!tarsila abaporu','Tarsila do Amaral pintou o Abaporu em 1928, e ele inspirou o movimento antropofágico.'],
['!machado assis quem livro','O maior escritor do Brasil, neto de escravizados e fundador da Academia. Comece por Memórias Póstumas de Brás Cubas.'],
['!capitu traiu bentinho','Ninguém sabe! Só o Bentinho conta a história, e ele é ciumento. Esse é o truque do livro.'],
['!clarice lispector quem','Nasceu na Ucrânia e cresceu em Recife. Escrevia o pensamento enquanto ele acontecia.'],
['!shakespeare quem obra','Inglês que escreveu Romeu e Julieta, Hamlet e umas trinta e tantas peças.'],
['!romeu julieta final acaba','Os dois morrem por causa de uma carta que não chegou. Um torpedo resolvia.'],
['!dom quixote escreveu cervantes','Miguel de Cervantes, em 1605. Um senhor leu romance demais e brigou com moinhos.'],
['!beethoven surdo compositor','Compôs a Nona Sinfonia já surdo. Ouvia por dentro.'],
['!mozart quem','Austríaco que compunha aos cinco anos. Eu aos cinco comia giz.'],
['!copa !mundo brasil vezes ganhou titulos','{copas}'],
['ultima !copa campeao ganhou','{ultcopa}'],
['!pele quem foi futebol gols','Edson, o Rei. Único jogador com três Copas: 58, 62 e 70.'],
['!marta quem futebol','{marta}'],
['!olimpiadas origem comecou','Começaram na Grécia, em 776 antes de Cristo. As modernas voltaram em Atenas, em 1896.'],
['!impedimento futebol regra','O atacante recebe o passe no campo do outro time estando mais perto do gol que a bola e o penúltimo defensor. Pronto, agora explique para mim.'],
['!xadrez !cavalo move','Em L: duas casas para um lado e uma para o outro. É o único que pula.'],
['maior !pais mundo tamanho','A Rússia, com folga. Depois vêm Canadá, China, Estados Unidos e Brasil.'],
['menor !pais mundo','O Vaticano, com menos de meio quilômetro quadrado.'],
['!pais populoso populacao mais gente','China e Índia, com mais de um bilhão cada.'],
['!pessoas|habitantes|populacao !mundo|terra|planeta quantas tem','Uns seis bilhões, e todo mundo quer sentar na janela.'],
['maior !rio mundo','O Amazonas tem mais água que qualquer outro. Em comprimento, ele e o Nilo vivem disputando.'],
['!montanha alta maior everest','O Everest, com 8.848 metros, entre o Nepal e a China.'],
['!deserto maior saara','O Saara é o maior dos quentes. Contando os gelados, ganha a Antártida.'],
['maior !oceano pacifico','O Pacífico. Sozinho cobre quase um terço do planeta.'],
['lugar !fundo oceano marianas','A Fossa das Marianas, com uns onze quilômetros. O Everest caberia em pé, e sobrava.'],
['!continentes quantos','Depende da escola: seis ou sete. Ninguém desempata.'],
['!estados brasil quantos','Vinte e seis e o Distrito Federal.'],
['!amazonia floresta tamanho importancia','A maior floresta tropical do mundo. Ela manda chuva para meio continente e guarda bicho que a ciência nem conhece.'],
['!efeito estufa aquecimento global clima','Gases como o CO2 seguram calor. Um pouco é bom, mas estamos pondo cobertor demais.'],
['!reciclar lixo reciclagem','Separe o seco do molhado, lave por cima e amasse. O melhor lixo é o que nem nasceu.'],
['!filosofia o que e','É a arte de fazer pergunta boa e aguentar ficar um tempo sem resposta.'],
['!socrates filosofo quem','Grego que perguntava até irritar. Dizia saber que nada sabia, e já era mais do que os outros.'],
['!platao caverna','Ele imaginou gente presa vendo sombras e achando que era o mundo. Hoje seria um sofá e uma TV.'],
['!descartes penso logo existo','Ele duvidou de tudo, e só não conseguiu duvidar de que estava duvidando.'],
['!navio teseu troca','Se trocam todas as tábuas, ainda é o mesmo barco? Eu digo que é o mesmo se a tripulação ainda briga pelo mesmo motivo.'],
['!arvore cai floresta ninguem ouve barulho','Faz a vibração, sim. Som, do jeito que a gente sente, precisa de ouvido. Nem que seja de esquilo.'],
['!livre arbitrio existe','Eu escolho acreditar que sim. Se não existir, fui obrigado.'],
['!democracia o que e','O povo escolhe quem governa, pode reclamar e pode trocar. Dá trabalho, e é para dar.'],
['!inflacao o que e preco sobe','É quando o dinheiro compra menos do que antes. O pão continua igual, a moeda é que encolhe.'],
['!juros o que e banco','É o aluguel do dinheiro. Quem pega emprestado paga, e juro sobre juro cresce escondido.'],
['!imposto serve para que','É a vaquinha do país: escola, hospital, rua. A briga é sobre quem paga e onde gasta.'],
['!euro moeda quando comecou','As contas começaram em 1999, e as notas chegam ao bolso em 2002.'],
['!real moeda brasil quando','Desde 1º de julho de 1994. Antes teve cruzeiro, cruzado e muita remarcação de preço.'],
['!pi valor numero 3,14','3,14159 e segue sem fim nem repetição. É a volta do círculo dividida pela largura.'],
['!primo numero o que e','É o que só se divide por um e por ele mesmo: 2, 3, 5, 7, 11… O 2 é o único par.'],
['!infinito maior existe','Não é um número, é não acabar. E o mais estranho: existem infinitos maiores que outros.'],
['!pitagoras teorema','No triângulo de canto reto, o quadrado do lado maior é a soma dos quadrados dos outros dois.'],
['!triangulo angulos soma','180 graus, sempre. No papel plano, pelo menos.'],
['!fibonacci sequencia','Cada número é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13. Aparece até no girassol.'],
['!porque !separado junto uso usar','“Por que” pergunta, “porque” responde, “por quê” fica no fim, “o porquê” é o motivo.'],
['!crase usar quando','É o encontro de dois “a”. Troque por palavra masculina: se virar “ao”, tem crase.'],
['!mas !mais diferenca','“Mas” é porém, “mais” é quantidade. Eu queria mais, mas acabou.'],
['!palavra maior portugues','Pneumoultramicroscopicossilicovulcanoconiótico. Quem tem isso nem consegue contar.'],
['!saudade traduzir palavra','Outras línguas chegam perto. Nenhuma vem com a mesma chuva.'],
['!arroz !fazer|receita|cozinhar soltinho','Refogue alho e cebola, ponha uma xícara de arroz e mexa. Duas de água fervendo, sal, fogo baixo e tampa. Quinze minutos e não mexa mais.'],
['!feijao !fazer|receita|cozinhar','Deixe de molho na véspera, cozinhe com louro na pressão uns vinte e cinco minutos e tempere com alho dourado.'],
['!bolo !fazer|receita assar chocolate cenoura','Três ovos, duas xícaras de açúcar, meia de óleo, uma de leite, três de farinha e uma colher de fermento no fim. Forno médio, uns quarenta minutos.'],
['!cafe !fazer|coar|receita bom','Água quase fervendo, uma colher cheia por xícara, despeje devagar em círculo. E não requente, por favor.'],
['!ovo !cozinhar minutos cozido','Depois que ferve: seis minutos para gema mole, dez para dura. Água gelada para descascar.'],
['!pipoca estoura milho','A gota de água dentro do grão vira vapor e explode a casca. Óleo, tampa e panela mexendo.'],
['!brigadeiro !fazer|receita','Uma lata de leite condensado, três colheres de chocolate em pó, uma de manteiga. Mexe até soltar do fundo.'],
['!tapioca !fazer|receita','Goma peneirada na frigideira quente, sem óleo. Quando soltar, vira. Queijo coalho e coco, e não se fala mais nisso.'],
['!mancha tirar roupa','Depressa, água fria e sabão. Vinho e molho: não esfregue, aperte. Quente fixa a mancha.'],
['!estudar !dica prova concentrar memorizar','Pedaços curtos, com pausa, e se pergunte em voz alta em vez de só reler. Dormir também é estudar.'],
['!entrevista emprego dica','Chegue dez minutos antes, conte um problema que você resolveu e faça uma pergunta no fim.'],
['!dormir|insonia consigo melhor dica conseguir bem fazer','Luz baixa, tela longe, horário fixo. Se não vier em vinte minutos, levante e faça algo chato. Se virar rotina, vale ver um médico.'],
['!economizar !dinheiro juntar guardar','Separe no dia em que recebe, antes de gastar. Pouco e sempre ganha de muito e nunca.'],
['!amigo !fazer amizade amigos como','Apareça no mesmo lugar sempre e pergunte as coisas de verdade. Amizade é repetição com carinho.'],
['!desculpa pedir briguei !brigamos','Diga o que fez, sem “mas”, e pergunte como consertar. Depois, dê tempo.'],
['!coracao !partido termino superar ex','Dói mesmo, e passa em zigue-zague. Coma, durma, fale com quem te quer bem e guarde as fotos numa caixa.'],
['!timido timidez vergonha !perder','Comece pequeno: uma pergunta por dia para alguém. As pessoas estão ocupadas demais com a própria vergonha.'],
['!declarar !gosto dela dele contar crush paquera','Fale simples e deixe a pessoa livre para dizer não. Bilhete também vale, sem poema de doze páginas.'],
['!presente !dar aniversario ideia','Algo que a pessoa usa e nunca compra para si. E um bilhete: ele dura mais que o presente.'],
['!plantar !planta cuidar regar','Dedo na terra: se estiver seca, regue. A maioria morre de água demais, não de falta.'],
['!primeiros !socorros queimadura queimei','Água corrente fresca por uns vinte minutos. Nada de manteiga nem pasta. Se for grande, hospital.'],
['!engasgou engasgado engasgar','Abrace por trás e aperte para dentro e para cima, acima do umbigo. No Brasil, ligue 192.'],
['!noruega !fiorde','São vales cavados por geleiras e invadidos pelo mar.'],
['!samurai japao quem','Guerreiros do Japão antigo, que também estudavam poesia. Espada e caneta.'],
['!sushi origem','Começou como jeito de conservar peixe no arroz azedo. O de mão, rapidinho, nasceu em Tóquio por volta de 1820.'],
['!pizza origem inventou','Nápoles, na Itália. A margherita, de 1889, tem as cores da bandeira.'],
['!halloween origem','Vem do Samhain, festa celta do fim da colheita.'],
['!natal dezembro 25 origem','Celebra o nascimento de Jesus. O dia 25 foi escolhido séculos depois, perto das festas do inverno europeu.'],
['!pascoa muda data','É no primeiro domingo depois da primeira lua cheia do outono daqui. Por isso vive mudando.'],
['!ramada jejum islamismo !ramada','Mês em que muçulmanos jejuam do nascer ao pôr do sol. À noite, mesa cheia e família.'],
['!hanukkah judaico festa','Festa judaica das luzes: oito noites, porque o óleo de um dia durou oito.'],
['!orixas candomble umbanda','Religiões de raiz africana. Os orixás são ligados às forças da natureza, e merecem o mesmo respeito que qualquer fé.'],
['!budismo buda','Buda foi Sidarta, um príncipe que largou tudo para entender o sofrimento. A saída, para ele, passa por desapego e compaixão.'],
['!papagaio fala entende','Ele imita e, às vezes, aprende a usar no contexto certo. O daqui só repete o jornal.'],
['!cor favorita !cores primarias','Na tinta: azul, amarelo e vermelho. Na luz da TV: vermelho, verde e azul.'],
['!branco preto cor e','Branco junta todas as luzes; preto é a falta delas.'],
['!espelho inverte esquerda','Ele inverte frente e fundo. A esquerda e a direita somos nós que confundimos.'],
['!tempo viajar !tempo possivel maquina','Para a frente, dá: quanto mais rápido, mais devagar o seu relógio anda. Para trás, ninguém voltou para contar.'],
['!astrologia signo funciona','A ciência nunca achou prova. Mas é um ótimo jeito de começar conversa.'],
['!horoscopo hoje','Seu horóscopo: alguém vai te fazer perguntas com um microfone. Ah, não, esse é o meu.'],
['!fada !dentes existe','Minha tia viu. Ela também viu o preço do dentista, e acho que a fada fugiu.'],
['!papai !noel existe','Existe em dezembro, com pressa, e em toda pessoa que guarda segredo de presente.']
];
/* ---------- procura: radicais, peso das palavras raras e cobertura da pergunta ---------- */
const PARA=new Set('o a os as um uma uns umas de do da dos das em no na nos nas por pelo pela para pra pro com sem e ou que qual quais quem como quando onde porque pq por quanto quantos quantas quanta eu tu voce vc ele ela eles elas me te se lhe meu minha seu sua isso isto aquilo esse essa este esta aquele aquela ser e sao foi era esta estao tem ter tinha ha existe faz fazer sabe dizer explica explicar conta contar fala falar me diz pode poderia gostaria queria quero acha sobre mais muito mesmo assim ai la aqui entao ne ta hein algum alguma coisa tipo significa quer acontece ja nao ajuda ajudar dica favor hoje'.split(' '));
K.push(...(window.SABER_MAIS||[]));
const rad=w=>{if(/^capitalis/.test(w))return'kapism';if(/^comunis/.test(w))return'komuni';if(/^(faco|faz|fazem|fazer|fazia|fez|fiz|preparar|preparo)$/.test(w))return'fazer';if(/^(durmo|dorme|dormem|dormir|dormi)$/.test(w))return'dormir';if(w.length<4)return w;w=w.replace(/(oes|aes)$/,'ao').replace(/ais$/,'al').replace(/eis$/,'el').replace(/ns$/,'m').replace(/([^s])s$/,'$1');return w.length>6?w.slice(0,6):w;};
const toks=t=>L(t).replace(/[^a-z0-9, ]/g,' ').split(/\s+/).filter(Boolean);
const DF={};const IDX=K.map(([k,r])=>{const o=k.split(' '),g={},ob=[];for(const w of o){const b=w[0]==='!',X=(b?w.slice(1):w).split('|').map(z=>rad(L(z)));for(const x of X)g[x]=1;if(b)ob.push(X);}for(const x in g)DF[x]=(DF[x]||0)+1;return{g,ob,r};});
const peso=x=>Math.log(1+IDX.length/(DF[x]||.9));
/* nome próprio ou ano da pergunta tem que estar na resposta: Dom Casmurro não é Dom Quixote */
const confere=(e,o)=>{if(!o)return true;const tem=new Set([...Object.keys(e.g),...toks(e.r).map(rad)]),P=/[a-zà-ÿ]/.test(o)?(o.slice(1).match(/[\s“"(][A-ZÀ-Ý][\wÀ-ÿ]+/g)||[]).map(w=>w.slice(1)).filter(w=>!/^(Eu|Você|Deus|Sr|Dona|Seu|Dom|São|Santo|Santa|Rei|Copa|Mundo)$/.test(w)):[];for(const w of P)if(!toks(w).map(rad).some(x=>tem.has(x)))return false;const an=o.match(/\b(?:1[0-9]|20)\d\d\b/g);return!an||/\{/.test(e.r)?!an:an.every(y=>e.r.includes(y)||tem.has(y));};
S.busca=(t,o)=>{const q=[...new Set(toks(t).filter(w=>!PARA.has(w)).map(rad))],qq=new Set(toks(t).map(rad));if(!q.length)return null;const tot=q.reduce((s,x)=>s+peso(x),0);let B=null;for(const e of IDX){if(!e.ob.every(X=>X.some(x=>qq.has(x))))continue;let s=0;for(const x of q)if(e.g[x])s+=peso(x);const c=s/tot,v=c+e.ob.length*.04+Object.keys(e.g).filter(x=>qq.has(x)).length*.015;if(c>=.46&&(!B||v>B.v)&&confere(e,o))B={v,c,e};}return B&&B.e.r;};
/* ---------- contas ---------- */
const NU={zero:0,um:1,uma:1,dois:2,duas:2,tres:3,quatro:4,cinco:5,seis:6,sete:7,oito:8,nove:9,dez:10,onze:11,doze:12,treze:13,quatorze:14,catorze:14,quinze:15,dezesseis:16,dezessete:17,dezoito:18,dezenove:19,vinte:20,trinta:30,quarenta:40,cinquenta:50,sessenta:60,setenta:70,oitenta:80,noventa:90,cem:100,cento:100,duzentos:200,trezentos:300,quatrocentos:400,quinhentos:500,seiscentos:600,setecentos:700,oitocentos:800,novecentos:900,mil:1000};
const algar=n=>{/* "vinte e cinco" vira 25 */const w=n.split(' '),o=[];for(let i=0;i<w.length;i++){if(NU[w[i]]===undefined||/^(um|uma)$/.test(w[i])&&!/^(mais|menos|vezes|dividido|e)$/.test(w[i+1]||'')&&!/^(mais|menos|vezes|por|e)$/.test(w[i-1]||'')){o.push(w[i]);continue;}let t=0,p=0;for(;;){const v=NU[w[i]];if(v===1000)t=(t+p||1)*1000,p=0;else p+=v;if(w[i+1]==='e'&&NU[w[i+2]]!==undefined&&NU[w[i+2]]<NU[w[i]])i+=2;else if(w[i+1]==='mil')i++;else break;}o.push(String(t+p));}return o.join(' ');};
const fm=x=>!isFinite(x)?null:(Math.round(x*1e4)/1e4).toString().replace('.',',').replace(/\B(?=(\d{3})+(?!\d)(?=,|$))/g,(m,a,off,str)=>str.indexOf(',')>=0&&off>str.indexOf(',')?'':'.');
const expr=s=>{/* + - * / ^ ( ) com precedência */let i=0;const P0=()=>{let v=P1();for(;;){if(s[i]==='+'){i++;v+=P1();}else if(s[i]==='-'){i++;v-=P1();}else return v;}},P1=()=>{let v=P2();for(;;){if(s[i]==='*'){i++;v*=P2();}else if(s[i]==='/'){i++;v/=P2();}else return v;}},P2=()=>{const b=P3();if(s[i]==='^'){i++;return Math.pow(b,P2());}return b;},P3=()=>{if(s[i]==='-'){i++;return-P3();}if(s[i]==='('){i++;const v=P0();if(s[i]!==')')throw 0;i++;return v;}const m=/^\d+(\.\d+)?/.exec(s.slice(i));if(!m)throw 0;i+=m[0].length;return+m[0];};const v=P0();if(i<s.length)throw 0;return v;};
S.conta=n0=>{let n=algar(n0.replace(/[?!]/g,' ').replace(/\.(?=\s|$)/g,' ').replace(/\s+/g,' ').trim().replace(/(\d)\.(\d{3})\b/g,'$1$2').replace(/(\d),(\d)/g,'$1.$2'));const N='(\\d+(?:\\.\\d+)?)';let m;
 if(m=new RegExp(N+' ?(?:%|por ?cento) de '+N).exec(n))return[m[1]*m[2]/100,`${fm(+m[1])}% de ${fm(+m[2])}`];
 if(m=new RegExp('raiz (?:quadrada )?(?:de )?'+N).exec(n))return[Math.sqrt(+m[1]),`a raiz de ${fm(+m[1])}`];
 if(m=new RegExp('(metade|dobro|triplo|terco|quadrado|cubo|fatorial) d[eo] '+N).exec(n)){const x=+m[2],f={metade:x/2,dobro:x*2,triplo:x*3,terco:x/3,quadrado:x*x,cubo:x**3}[m[1]];if(m[1]==='fatorial'){if(x>20)return null;let r=1;for(let i=2;i<=x;i++)r*=i;return[r,'o fatorial'];}return[f,'o '+m[1]];}
 if(/media/.test(n)){const a=(n.match(/\d+(\.\d+)?/g)||[]).map(Number);if(a.length>1)return[a.reduce((s,x)=>s+x,0)/a.length,'a média'];}
 let e=n.replace(/elevado a(o)?/g,'^').replace(/dividido por|sobre(?= \d)|÷/g,'/').replace(/\bmais\b/g,'+').replace(/\bmenos\b/g,'-').replace(/\bvezes\b|×/g,'*').replace(/(\d) ?x ?(?=\d)/g,'$1*');m=/[\d(][\d+\-*/^(). ]*[\d)]/.exec(e);if(m&&/[+\-*/^]/.test(m[0])&&!/\d{1,2}\/\d{1,2}\/\d{2,4}|\bdia \d{1,2}\/\d/.test(n0))try{return[expr(m[0].replace(/ /g,'')),''];}catch(_){}return null;};
const UN=[[/(milhas?) (?:em|para|sao quantos) (?:quilometros|km)/,1.60934,'km'],[/(km|quilometros?) (?:em|para|sao quantas) milhas/,.621371,'milhas'],[/(libras?) (?:em|para|sao quantos) (?:quilos|kg)/,.453592,'kg'],[/(kg|quilos?) (?:em|para|sao quantas) libras/,2.20462,'libras'],[/(pes) (?:em|para|sao quantos) metros/,.3048,'metros'],[/(metros?) (?:em|para|sao quantos) pes/,3.28084,'pés'],[/(polegadas?) (?:em|para|sao quantos) (?:centimetros|cm)/,2.54,'cm'],[/(horas?) (?:em|para|sao quantos|tem quantos) minutos/,60,'minutos'],[/(dias?) (?:em|para|sao quantas|tem quantas) horas/,24,'horas'],[/(anos?) (?:em|para|sao quantos|tem quantos) dias/,365,'dias'],[/(semanas?) (?:em|para|sao quantos|tem quantos) dias/,7,'dias'],[/(gigabytes?|gb) (?:em|para|sao quantos) (?:megabytes|mb)/,1024,'megabytes']];
const unidade=n=>{n=algar(n).replace(/,(\d)/g,'.$1');let m=/(-?\d+(?:\.\d+)?)\s*(?:graus )?(celsius|fahrenheit|c|f)\b.*\b(fahrenheit|celsius)/.exec(n);if(m&&m[2][0]!==m[3][0])return m[2][0]==='c'?fm(m[1]*9/5+32)+' graus Fahrenheit':fm(Math.round((m[1]-32)*50/9)/10)+' graus Celsius';for(const[r,f,u]of UN){if(r.test(n)){const q=/(\d+(?:\.\d+)?)/.exec(n);return fm(Math.round((q?+q[1]:1)*f*100)/100)+' '+u;}}return null;};
const MES={janeiro:0,fevereiro:1,marco:2,abril:3,maio:4,junho:5,julho:6,agosto:7,setembro:8,outubro:9,novembro:10,dezembro:11},DS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'];
const quandoDia=(n,ano)=>{let m=/(\d{1,2})(?:\/| de )(\d{1,2}|[a-z]+)(?:(?:\/| de )(\d{4}))?/.exec(n);if(!m)return null;const me=MES[m[2]]!==undefined?MES[m[2]]:+m[2]-1;if(!(me>=0&&me<12))return null;const d=new Date(+(m[3]||ano),me,+m[1]);if(+(m[3]||ano)<100)d.setFullYear(+m[3]);return d.getMonth()===me?[d,m[3]||ano]:null;};
/* ---------- lógica ---------- */
const sequencia=n=>{const a=(n.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);if(a.length<3||!/(proximo|sequencia|continua|depois|vem|\?)/.test(n)||!/\d\s*,\s*\d+\s*,/.test(n))return null;const D=a.slice(1).map((x,i)=>x-a[i]),k=a.length;if(D.every(d=>d===D[0]))return[a[k-1]+D[0],D[0]>=0?`vai de ${fm(D[0])} em ${fm(D[0])}`:`cai ${fm(-D[0])} de cada vez`];if(a.every(x=>x)&&a.slice(1).every((x,i)=>Math.abs(x/a[i]-a[1]/a[0])<1e-9))return[a[k-1]*a[1]/a[0],`multiplica por ${fm(a[1]/a[0])}`];if(a.slice(2).every((x,i)=>x===a[i]+a[i+1]))return[a[k-1]+a[k-2],'cada um soma os dois de trás'];const D2=D.slice(1).map((x,i)=>x-D[i]);if(D2.length>1&&D2.every(d=>d===D2[0]))return[a[k-1]+D[D.length-1]+D2[0],`o salto cresce ${fm(D2[0])} por vez`];if(a.every((x,i)=>Math.sqrt(x)%1===0&&i+Math.sqrt(a[0])===Math.sqrt(x)))return[(Math.sqrt(a[k-1])+1)**2,'são quadrados'];const pr=x=>{if(x<2)return false;for(let i=2;i*i<=x;i++)if(x%i===0)return false;return true;};if(a.every(pr)){let x=a[k-1]+1;while(!pr(x))x++;return[x,'são números primos'];}return null;};
const ordem=(o,n)=>{const R=[],re=/([a-z]+) (?:e|eh|esta|corre|chegou|tem|mora|ganha) (mais|menos) ([a-z]+) (?:do )?que (?:o |a )?([a-z]+)/g;let m;while(m=re.exec(n))R.push(m);if(!R.length)return null;const q=/(?:quem|qual)(?: deles| delas)? (?:e|eh|esta|corre|chegou|tem|mora|ganha) (?:o |a )?(mais|menos) ([a-z]+)/.exec(n);if(!q)return null;const r5=w=>w.replace(/[oa]s?$/,'').slice(0,6),G={},no=new Set(),ad=r5(q[2]),OP={alt:'baix',baix:'alt',velh:'nov',nov:'velh',grand:'pequen',pequen:'grand',fort:'frac',frac:'fort',rapid:'lent',lent:'rapid',pesad:'lev',lev:'pesad',ric:'pobr',pobr:'ric',longe:'perto',perto:'longe',bonit:'fei',fei:'bonit',quente:'fri',fri:'quente'};for(const x of R){let[,a,s,j,b]=x;j=r5(j);let g=s==='mais';if(j!==ad){if(OP[j]===ad||OP[ad]===j)g=!g;else continue;}if(!g)[a,b]=[b,a];(G[a]=G[a]||[]).push(b);no.add(a);no.add(b);}if(!no.size)return null;const alc=a=>{const v=new Set(),f=x=>(G[x]||[]).forEach(y=>{if(!v.has(y)){v.add(y);f(y);}});f(a);return v;},A=[...no],topo=A.filter(a=>alc(a).size===A.length-1),fundo=A.filter(a=>A.every(b=>b===a||alc(b).has(a)));const r=q[1]==='mais'?topo:fundo,nm=w=>{const i=n.indexOf(w);return Mai(o.slice(i,i+w.length));};if(r.length===1){const S2=A.slice().sort((a,b)=>alc(b).size-alc(a).size);return`${nm(r[0])}. A ordem fica ${S2.map(nm).join(', ')}.`;}return'Com o que você contou não dá para saber. Falta comparar mais um par.';};
const silog=(o,n)=>{const g=/tod[oa](s?)(?: os| as| o| a)? ([a-z]+) ([a-z ]+?)[.,;] ?(?:(?:e|o|a) )?([a-z]+) e (?:um|uma) ([a-z]+)/.exec(n);if(g&&rad(g[2]).slice(0,5)===rad(g[5]).slice(0,5)){const pi=n.indexOf(g[3],n.indexOf(g[2])+g[2].length),ni=n.indexOf(g[4]+' e ',pi+g[3].length),nome=Mai(o.substr(ni,g[4].length));let w=o.substr(pi,g[3].length).split(' ');if(g[1]){w=w.map((x,i)=>i?(/[aeiou]s$/.test(L(x))?x.slice(0,-1):x):({sao:'é',tem:'tem',vao:'vai'})[L(x)]||x.replace(/m$/,''));}const neg=/ nao [a-z]+\?$/.test(n);return`${neg?'Pelo contrário':'Sim'}: se vale para todos, vale para ${nome}. Então ${nome} ${w.join(' ')}.`;}const m=/tod[oa]s?(?: os| as| o| a)? ([a-z]+) (?:e|sao|tem|gosta[m]?|come[m]?|voa[m]?|sabe[m]?) ?(?:um |uma )?([a-z ]*)[.,;]/.exec(n);if(!m)return null;const v=/tod[oa]s?(?: os| as| o| a)? [a-z]+ ([a-z]+)/.exec(n)[1],c=rad(m[1]),r=n.slice(m.index+m[0].length),z=/(?:o |a )?([a-z]+) e (?:um |uma |o |a )?([a-z]+)/.exec(r);if(!z)return null;const i=n.length-r.length+z.index+z[0].indexOf(z[1]),nome=Mai(o.slice(i,i+z[1].length)),pi=n.indexOf(m[2],m.index),pl=/tod[oa]s /.test(m[0]),pred=o.slice(pi,pi+m[2].length).trim().split(' ').map(w=>pl&&/[aeiou]s$/.test(L(w))?w.slice(0,-1):w).join(' ');if(rad(z[2])===c||rad(z[2]).slice(0,4)===c.slice(0,4))return`Sim: se vale para todos, vale para ${nome}. Então ${nome} ${{sao:'é',e:'é',tem:'tem'}[v]||v.replace(/m$/,'')} ${pred}.`.replace(/ \./,'.');if(rad(z[2]).slice(0,4)===rad(m[2].trim().split(' ').pop()).slice(0,4))return`Não dá para garantir. Todo ${m[1].replace(/s$/,'')} pode ser assim, mas nem tudo que é assim é ${m[1].replace(/s$/,'')}.`;return null;};
/* medidas para comparar: [tamanho em m, peso em kg, velocidade em km/h, quanto vive] */
const MD={formiga:[.005,.000005,.3,2],abelha:[.015,.0001,25,.2],rato:[.1,.03,13,2],hamster:[.12,.1,8,3],pombo:[.33,.35,90,10],galinha:[.45,2.5,14,8],coelho:[.4,2.5,55,9],gato:[.5,4.5,48,15],raposa:[.8,7,50,5],cachorro:[.9,25,45,13],capivara:[1.2,55,35,10],pinguim:[1,25,9,20],lobo:[1.4,45,60,13],ovelha:[1.3,70,40,11],porco:[1.5,120,17,15],pessoa:[1.7,70,28,75],panda:[1.6,110,32,20],onca:[1.6,90,80,14],leao:[1.9,190,80,14],tigre:[2,220,65,15],urso:[2.2,300,50,25],vaca:[2.4,650,40,20],cavalo:[2.4,500,70,28],camelo:[3,500,65,45],girafa:[5.2,1000,55,25],elefante:[6,5000,40,65],hipopotamo:[4,1800,30,45],rinoceronte:[3.8,2000,50,45],tubarao:[4.5,1000,50,70],golfinho:[2.5,180,55,40],baleia:[27,140000,40,85],tartaruga:[1,150,.5,100],guepardo:[1.3,50,110,11],avestruz:[2.5,120,70,40],canguru:[1.6,70,60,15],macaco:[.6,8,40,25],falcao:[.45,1,320,15],bicicleta:[1.7,12,25,20],moto:[2.1,180,180,20],carro:[4.2,1200,180,15],onibus:[12,12000,100,15],trem:[200,400000,300,40],aviao:[60,180000,900,30],foguete:[56,2000000,28000,1],lua:[3474000,7e22,3680,4.5e9],terra:[12742000,6e24,107000,4.5e9],marte:[6779000,6e23,86000,4.5e9],venus:[12104000,5e24,126000,4.5e9],mercurio:[4879000,3e23,170000,4.5e9],jupiter:[139820000,2e27,47000,4.5e9],saturno:[116460000,6e26,35000,4.5e9],urano:[50724000,9e25,24500,4.5e9],netuno:[49244000,1e26,19500,4.5e9],sol:[1392700000,2e30,0,4.6e9]};
const compara=n=>{const i=/rapid|veloz|lent|devagar/.test(n)?2:/pesad|leve|pesa/.test(n)?1:/vive|idade|velh/.test(n)?3:/maior|menor|grande|pequen|alt|comprid/.test(n)?0:-1;if(i<0)return null;const A=Object.keys(MD).filter(k=>new RegExp('\\b'+k+'s?\\b').test(n)).sort((a,b)=>n.search(new RegExp('\\b'+a))-n.search(new RegExp('\\b'+b)));if(A.length<2)return null;const inv=/menor|menos|pequen|lent|devagar|leve\b/.test(n),O={leao:'leão',onca:'onça',tubarao:'tubarão',hipopotamo:'hipopótamo',aviao:'avião',onibus:'ônibus',falcao:'falcão',venus:'Vênus',mercurio:'Mercúrio',jupiter:'Júpiter',terra:'Terra',marte:'Marte',saturno:'Saturno',urano:'Urano',netuno:'Netuno'},N=k=>O[k]||k,[a,b]=A,x=MD[a][i],y=MD[b][i],g=(x>y)!==inv?a:b,o2=g===a?b:a,z=Math.max(x,y)/Math.max(1e-9,Math.min(x,y)),q=z>=1e6?'milhões de vezes':z>=1000?'milhares de vezes':z>=2?`umas ${Math.round(z)} vezes`:'por pouco';return`${Mai(N(g))}. Ganha de ${N(o2)}${z<2?', mas '+q:': a diferença é de '+q}.`;};
/* ---------- palavras ---------- */
const DIC='amor|love|amor|amour|ai;casa|house|casa|maison|ie;agua|water|agua|eau|mizu;gato|cat|gato|chat|neko;cachorro|dog|perro|chien|inu;obrigado|thank you|gracias|merci|arigatou;ola|hello|hola|bonjour|konnichiwa;tchau|bye|adiós|au revoir|sayonara;bom dia|good morning|buenos días|bonjour|ohayou;boa noite|good night|buenas noches|bonne nuit|oyasumi;amigo|friend|amigo|ami|tomodachi;comida|food|comida|nourriture|tabemono;pao|bread|pan|pain|pan;livro|book|libro|livre|hon;sol|sun|sol|soleil|taiyou;lua|moon|luna|lune|tsuki;estrela|star|estrella|étoile|hoshi;flor|flower|flor|fleur|hana;coracao|heart|corazón|coeur|kokoro;feliz|happy|feliz|heureux|shiawase;triste|sad|triste|triste|kanashii;mae|mother|madre|mère|okaasan;pai|father|padre|père|otousan;irmao|brother|hermano|frère|kyoudai;escola|school|escuela|école|gakkou;musica|music|música|musique|ongaku;vermelho|red|rojo|rouge|aka;azul|blue|azul|bleu|ao;verde|green|verde|vert|midori;amarelo|yellow|amarillo|jaune|kiiro;preto|black|negro|noir|kuro;branco|white|blanco|blanc|shiro;mar|sea|mar|mer|umi;ceu|sky|cielo|ciel|sora;chuva|rain|lluvia|pluie|ame;neve|snow|nieve|neige|yuki;fogo|fire|fuego|feu|hi;terra|earth|tierra|terre|chikyuu;vida|life|vida|vie|inochi;sonho|dream|sueño|rêve|yume;trabalho|work|trabajo|travail|shigoto;dinheiro|money|dinero|argent|okane;tempo|time|tiempo|temps|jikan;hoje|today|hoy|aujourd\'hui|kyou;amanha|tomorrow|mañana|demain|ashita;sim|yes|sí|oui|hai;nao|no|no|non|iie;desculpa|sorry|perdón|pardon|gomen nasai;eu te amo|I love you|te quiero|je t\'aime|aishiteru;cidade|city|ciudad|ville|machi;mundo|world|mundo|monde|sekai;cidadao|citizen|ciudadano|citoyen|shimin;passaro|bird|pájaro|oiseau|tori;peixe|fish|pez|poisson|sakana;cafe|coffee|café|café|koohii;bolo|cake|pastel|gâteau|keeki;saudade|longing|añoranza|manque|natsukashisa;janela|window|ventana|fenêtre|mado;porta|door|puerta|porte|doa;carro|car|coche|voiture|kuruma;praia|beach|playa|plage|umibe;crianca|child|niño|enfant|kodomo;noite|night|noche|nuit|yoru;dia|day|día|jour|hi;bonito|beautiful|hermoso|beau|utsukushii'.split(';').map(l=>l.split('|'));
const LI={ingles:[1,'inglês'],espanhol:[2,'espanhol'],frances:[3,'francês'],japones:[4,'japonês']};
const OPS='alto|baixo;grande|pequeno;feliz|triste;quente|frio;rico|pobre;novo|velho;bonito|feio;claro|escuro;rapido|lento;forte|fraco;facil|dificil;cheio|vazio;limpo|sujo;amor|ódio;dia|noite;vida|morte;paz|guerra;bom|mau;bem|mal;certo|errado;doce|amargo;aberto|fechado;subir|descer;entrar|sair;ganhar|perder;lembrar|esquecer;coragem|medo;verdade|mentira;silencio|barulho;inicio|fim;perto|longe;cedo|tarde;duro|mole;seco|molhado;corajoso|covarde;educado|grosseiro;generoso|mesquinho;calmo|agitado'.split(';').map(x=>x.split('|'));
const SIN={feliz:'contente, alegre, radiante',triste:'abatido, melancólico, cabisbaixo',bonito:'belo, lindo, formoso',rapido:'veloz, ligeiro, ágil',inteligente:'esperto, sagaz, perspicaz',casa:'lar, moradia, residência',medo:'temor, receio, pavor',grande:'enorme, imenso, vasto',pequeno:'miúdo, diminuto, minúsculo',bravo:'zangado, irritado, furioso',amigo:'companheiro, parceiro, camarada',comecar:'iniciar, principiar',acabar:'terminar, encerrar, concluir',dificil:'árduo, complicado, penoso',corajoso:'valente, destemido, audaz',legal:'bacana, joia, supimpa',cansado:'exausto, esgotado, fatigado',dinheiro:'grana, bufunfa, tutu',engracado:'cômico, divertido, hilário',falar:'dizer, conversar, prosear'};
const RI='coração ilusão canção violão paixão verão sertão limão avião balão sabão portão mamão multidão solidão|amor flor calor cor sabor tambor vapor favor beija-flor cobertor|mar luar cantar sonhar olhar lugar par voar dançar abraçar|dia alegria poesia magia fantasia melodia Maria bateria folia|noite açoite pernoite|lua rua nua sua recua|vida querida ferida partida comida corrida despedida|vento pensamento momento sentimento cimento tormento lamento|gato pato sapato rato mato retrato carrapato|bola escola cola mola sacola viola esmola|panela janela canela novela vela tigela aquarela|cidade saudade amizade verdade felicidade liberdade vontade tempestade|dinheiro brasileiro padeiro chuveiro travesseiro janeiro|caneta borboleta bicicleta careta trombeta etiqueta|menino destino sino pequenino violino|estrela vê-la querê-la|bolo rolo tijolo consolo|amigo abrigo comigo perigo trigo umbigo|rei sei lei darei amarei|café fé pé jacaré maré chulé|sol futebol caracol girassol anzol farol lençol|cabelo gelo selo camelo castelo martelo|mundo fundo segundo profundo vagabundo'.split('|').map(x=>x.split(' '));
/* ---------- piadas, adivinhas, histórias ---------- */
const PIA=['O que o zero disse para o oito? Belo cinto!','Por que o livro de matemática é triste? Porque tem muitos problemas.','Qual é o cúmulo da paciência? Esvaziar a piscina com conta-gotas e, no fim, pedir nota.','O que é um pontinho verde no canto da sala? Uma ervilha de castigo.','Por que a planta não fala no celular? Porque ela ainda é muda.','Fui ao médico e disse: doutor, eu quebrei o braço em dois lugares. Ele disse: então não volte nesses lugares.','O que a impressora falou para a outra? Essa folha é sua ou é impressão minha?','Por que o pombo não usa celular? Porque ele já tem correio.','Qual é o peixe que caiu do quinto andar? Aaaaaatum.','Meu relógio parou de falar comigo. Deve ser questão de tempo.','O que o tijolo falou para o outro? Há um ciumento entre nós.','Sabe por que o mar é azul? Porque os peixinhos fazem blu, blu, blu.'];
const ADV=[['O que é que quanto mais se tira, maior fica?','buraco'],['O que tem dentes mas não morde?','pente|alho|serrote'],['O que cai em pé e corre deitado?','chuva'],['O que tem coroa mas não é rei?','abacaxi|moeda|dente'],['O que é seu, mas os outros usam mais que você?','nome'],['O que enche uma casa, mas não enche uma mão?','botao|luz'],['O que tem pescoço e não tem cabeça?','garrafa|camisa'],['O que anda com os pés na cabeça?','piolho'],['O que sobe quando a chuva desce?','guarda'],['O que passa na água e não se molha?','sombra'],['O que tem cidades sem casas e rios sem água?','mapa'],['Quanto mais se seca, mais molhada fica. O que é?','toalha'],['O que quebra quando a gente fala o nome dele?','silencio']];
const TRV=['O rato roeu a roupa do rei de Roma.','Três pratos de trigo para três tigres tristes.','Num ninho de mafagafos há sete mafagafinhos. Quem os desmafagafizar, bom desmafagafizador será.','O sapo dentro do saco, o saco com o sapo dentro, o sapo batendo papo e o papo soltando vento.'];
const CUR=['Mel não estraga. Acharam potes em tumbas egípcias.','O dia em Vênus dura mais que o ano dele.','A cor do flamingo vem do que ele come.','Banana é levemente radioativa. Pode comer tranquilo.','O coração da baleia-azul bate umas oito vezes por minuto no mergulho.','A Escócia tem o unicórnio como animal nacional.','O cheiro de terra molhada tem nome: petricor.','Cada língua de gente tem uma marca única, igual à digital.','Vacas têm melhores amigas, e ficam nervosas longe delas.'];
const hist=x=>{const h=um(['um carteiro míope','uma menina que colecionava ecos','um padeiro insone','uma senhora que falava com rádios','um cobrador de ônibus poeta']),l=um(['numa ilha do tamanho de uma praça','num prédio sem o sétimo andar','numa rua que mudava de lugar à noite']),o=x||um(['um guarda-chuva falante','uma chave sem porta','um relógio que andava para trás']);return`Era uma vez ${h}, ${l}. Um dia achou ${o}, e ninguém acreditou. ${um(['Levou para casa assim mesmo, e naquela noite choveu para cima.','Tentou devolver três vezes. Na quarta, quem voltou foi a saudade.','Contou o segredo para o mar, e o mar respondeu.'])} ${um(['Moral: escute as coisas pequenas.','Desde então, deixa a janela aberta.','Dizem que ainda está lá, rindo.'])}`;};
const verso=x=>{const a=um(RI.filter(r=>r.length>5)),e=a.slice().sort(()=>Math.random()-.5);return`${Mai(x||'a rua')} guarda ${um(['um resto de','um pouco de','um cheiro de'])} ${e[0]}, / eu passo devagar, pensando em ${e[1]}. / ${um(['O tempo dobra a esquina','A tarde fecha a janela','Um rádio toca longe'])} e leva ${e[2]}, / mas deixa no meu bolso ${e[3]}.`;};
/* ---------- tudo junto ----------  c: {ano, data, mem, quem, crianca} */
S.responde=(o,c={})=>{o=o.trim().normalize('NFC');const n=L(o).replace(/[“”"]/g,'').replace(/\s+/g,' '),ano=c.ano||2000,est=c.est=c.est||{};let m;
 const R=(t,tipo,x)=>({t,tipo:tipo||'fato',...x});
 /* brincadeira em andamento */
 if(est.adv){const a=est.adv;if(new RegExp('\\b('+a[1]+')').test(n)){est.adv=null;return R(um(['Acertou! ','Isso! ','Na mosca! '])+'Quer outra? É só pedir.','jogo',{e:'animado'});}if(/desisto|nao sei|qual e|fala|conta|resposta/.test(n)){est.adv=null;return R(`É ${a[1].split('|')[0].replace('botao','botão').replace('silencio','o silêncio').replace('guarda','o guarda-chuva')}! Estava na ponta da língua, né?`,'jogo',{e:'piscadela'});}if(n.split(' ').length<5&&!/\?/.test(o)){est.er=(est.er||0)+1;if(est.er>2){est.er=0;est.adv=null;return R(`Não é. Vou contar: ${a[1].split('|')[0].replace('botao','botão')}.`,'jogo');}return R(um(['Quase! Tenta de novo ou diz “desisto”.','Não é essa. Pensa torto.']),'jogo',{e:'ironico'});}est.adv=null;}
 if(est.num!==undefined&&(m=/^\D*(\d+)\D*$/.exec(n))){const x=+m[1];est.tn=(est.tn||0)+1;if(x===est.num){const k=est.tn;delete est.num;est.tn=0;return R(`É esse! Em ${k} tentativa${k>1?'s':''}. ${k<6?'Você lê pensamento?':'Na teimosia também vale.'}`,'jogo',{e:'animado'});}return R(x<est.num?'Maior.':'Menor.','jogo');}
 if(est.ppt&&(m=/\b(pedra|papel|tesoura)\b/.exec(n))){const a=um(['pedra','papel','tesoura']),v={pedra:'tesoura',papel:'pedra',tesoura:'papel'};return R(a===m[1]?`${Mai(a)} também! Empate. De novo?`:v[m[1]]===a?`Eu fui de ${a}. Você ganhou! Melhor de três?`:`${Mai(a)}! Ganhei. Posso fazer isso o dia todo.`,'jogo',{e:'animado'});}
 if(/adivinha(cao)?\b|charada|enigma/.test(n)&&!/numero/.test(n)){const a=um(ADV.filter(x=>x!==est.ua));est.adv=est.ua=a;est.er=0;return R(a[0],'jogo',{e:'piscadela'});}
 if(/(adivinhar?|pensa(r)? (em|num)|jogo do) (um |o )?numero/.test(n)){est.num=1+(Math.random()*100|0);est.tn=0;return R('Pensei num número de 1 a 100. Chuta, que eu digo maior ou menor.','jogo',{e:'piscadela'});}
 if(/pedra,? papel/.test(n)){est.ppt=1;return R('Fechado! Escreve pedra, papel ou tesoura.','jogo',{e:'animado'});}
 if(/piada|me faz rir|algo engracado/.test(n))return R(um(PIA),'piada',{e:'gargalhada'});
 if(/trava.?lingua/.test(n))return R(um(TRV)+' Agora você, sem rir.','piada',{e:'gargalhada'});
 if(/curiosidade|fato (curioso|interessante)|me ensina algo|algo interessante/.test(n))return R(um(CUR),'fato',{e:'animado'});
 if(m=/(?:conta|inventa|cria|quero ouvir).*(?:historia|conto|lenda)(?: (?:de|sobre) (.+))?/.exec(n)){const i=m[1]?n.lastIndexOf(m[1]):-1;return R(hist(i>=0?o.slice(i).replace(/[?.!]+$/,''):''),'historia',{e:'feliz'});}
 if(m=/(?:poema|poesia|verso|versinho)(?:.*(?:sobre|para|pra|de) (.+))?/.exec(n)){if(/(faz|escreve|cria|inventa|recita|diz|manda)/.test(n)){const i=m[1]?n.lastIndexOf(m[1]):-1;return R(verso(i>=0?o.slice(i).replace(/[?.!]+$/,''):''),'historia',{e:'apaixonado'});}}
 /* lógica e números */
 const or=ordem(o,n);if(or)return R(or,'logica',{e:'orgulhoso'});const si=silog(o,n);if(si)return R(si,'logica',{e:'orgulhoso'});const sq=sequencia(n);if(sq)return R(`${fm(sq[0])}. Porque ${sq[1]}.`,'logica',{e:'orgulhoso'});
 if(/(quilo|kg|1 ?kg).*(algodao|pena|pluma).*(ferro|chumbo)|(quilo|kg).*(ferro|chumbo).*(algodao|pena|pluma)/.test(n))return R('Pesam igual! Um quilo é um quilo. Só muda o tamanho do saco.','logica',{e:'piscadela'});
 const un=unidade(n);if(un)return R(`Dá ${un}.`,'conta',{e:'orgulhoso'});
 if(m=/(\d+) e (?:um )?(?:numero )?(primo|par|impar)/.exec(n)){const x=+m[1];let p=x>1;for(let i=2;i*i<=x&&p;i++)if(x%i===0){p=i;break;}if(m[2]==='primo')return R(p===true?`${x} é primo.`:x<2?`${x} não conta como primo.`:`Não. ${x} é ${p} vezes ${x/p}.`,'conta');return R(`${x} é ${x%2?'ímpar':'par'}.`,'conta');}
 if(/que dia (da semana )?(foi|e|sera|cai)|caiu em que dia|dia da semana/.test(n)){const q=quandoDia(n,ano);if(q)return R(`${Mai(DS[q[0].getDay()])}. Fiz a conta de cabeça, com a mão no calendário.`,'conta',{e:'orgulhoso'});}
 if(c.data&&(m=/(?:quantos dias )?falta[m]? (?:quantos dias )?(?:para|pro|pra) (?:o )?(natal|ano novo|sao joao|dia das criancas|halloween)/.exec(n))){const D={natal:[11,25],'ano novo':[0,1],'sao joao':[5,24],'dia das criancas':[9,12],halloween:[9,31]}[m[1]],h=new Date(c.data.getFullYear(),c.data.getMonth(),c.data.getDate());let d=new Date(h.getFullYear(),...D);if(d<h)d=new Date(h.getFullYear()+1,...D);const k=Math.round((d-h)/864e5);return R(k?`Faltam ${k} dias. Eu já comecei a contar.`:'É hoje!','conta',{e:'animado'});}
 const ct=S.conta(n);if(ct&&ct[0]!==undefined){const f=fm(ct[0]);return R(f===null?'Dividir por zero? Nem dividindo a conta do bar.':um([`Dá ${f}.`,`${f}. Pode conferir.`]),'conta',{e:'orgulhoso'});}
 const cp=compara(n);if(cp)return R(cp,'fato',{e:'orgulhoso'});
 /* palavras */
 if(m=/(?:como (?:se )?(?:diz|fala|escreve)|traduz(?:a|ir)?|o que e) (.+?) (?:em|para o|pro|para) (ingles|espanhol|frances|japones)/.exec(n)){const w=m[1].replace(/^(a palavra|o|a) /,'').trim(),d=DIC.find(x=>x[0]===w),l=LI[m[2]];return R(d?`“${Mai(d[l[0]])}”. ${l[0]===4?'Fala devagar que fica bonito.':'Com sotaque fica melhor ainda.'}`:`“${o.substr(n.indexOf(m[1]),m[1].length)}” em ${l[1]} eu não sei, e não vou inventar.`,d?'fato':'naosei',{molde:`como se diz ${w} em {}`});}
 if(m=/(?:contrario|oposto|antonimo) (?:de |da |do )([a-z-]+)/.exec(n)){const w=m[1],p=OPS.find(x=>L(x[0])===w||L(x[1])===w);if(p)return R(`É ${L(p[0])===w?p[1]:({rapido:'rápido',facil:'fácil',silencio:'silêncio',inicio:'início'})[p[0]]||p[0]}.`,'fato',{molde:'contrario de {}'});const z=o.substr(n.indexOf(w,n.indexOf(m[0])),w.length);return R(`De trás para a frente fica “${[...z].reverse().join('')}”. O antônimo eu não sei.`,'naosei');}
 if((m=/sinonimo (?:de |da |do )([a-z-]+)/.exec(n))&&SIN[m[1]])return R(Mai(SIN[m[1]])+'.','fato',{molde:'sinonimo de {}'});
 if(m=/(?:rima com|rimas? (?:para|de)) ([a-z-]+)/.exec(n)){const w=m[1],f=RI.find(r=>r.some(x=>L(x)===w))||RI.find(r=>L(r[0]).slice(-3)===w.slice(-3))||RI.find(r=>r.some(x=>L(x).slice(-3)===w.slice(-3)));return R(f?`${Mai(f.filter(x=>L(x)!==w).sort(()=>Math.random()-.5).slice(0,4).join(', '))}. Já dá um forró.`:`Com ${w}? Essa palavra nasceu solteira.`,f?'fato':'naosei',{molde:'rima com {}'});}
 if(m=/quantas letras (?:tem|ha em) (?:a palavra )?([a-z-]+)/.exec(n))return R(`${m[1].replace(/-/g,'').length} letras. Contei nos dedos.`,'conta',{molde:'quantas letras tem {}'});
 if(m=/(?:escrev[ae]|fala|diz|como fica) (.+) (?:ao contrario|de tras para (?:a )?frente)/.exec(n)){const z=o.substr(n.indexOf(m[1]),m[1].length),r=[...z].reverse().join('');return R(L(r).replace(/[^a-z]/g,'')===L(z).replace(/[^a-z]/g,'')?`“${r}”. Igualzinho! É um palíndromo.`:`“${r}”.`,'fato');}
 if(m=/soletr[ae] (?:a palavra )?([a-z-]+)/.exec(n))return R(o.substr(n.lastIndexOf(m[1]),m[1].length).toUpperCase().split('').join('-')+'.','fato');
 /* países */
 const p=pais(n);
 if(/capital/.test(n)){if(p)return R(`${p.c}.`,'fato',{molde:'qual a capital de {}'});const k=CAP.find(x=>x.l&&new RegExp('\\b'+x.l+'\\b').test(n));if(k)return R(`${k.p.n}! ${k.p.c.replace(/ \(.*/,'')} é a capital de lá.`,'fato',{molde:'{} é capital de qual país'});}
 if(p&&/(lingua|idioma|fala(m|-se)?|se fala)/.test(n))return R(`${Mai(p.g)}.`,'fato',{molde:'que lingua se fala em {}'});
 if(p&&/(onde fica|continente|em que parte)/.test(n))return R(`${p.n} fica em: ${p.k}.${p.l===L(p.c)?'':' A capital é '+p.c+'.'}`,'fato',{molde:'onde fica {}'});
 {const m=/\bcopa\b/.test(n)&&!/copa (america|do brasil|davis|do nordeste)/.test(n)&&/ganhou|venceu|campea|campeao/.test(n)&&/\b(19\d\d|20\d\d)\b/.exec(n);if(m){const y=+m[1],w={1930:'O Uruguai',1934:'A Itália',1938:'A Itália',1950:'O Uruguai, no Maracanã. Meu avô não gosta de lembrar',1954:'A Alemanha Ocidental',1958:'O Brasil, com um menino de 17 anos chamado Pelé',1962:'O Brasil, com o Garrincha',1966:'A Inglaterra',1970:'O Brasil, o tri',1974:'A Alemanha Ocidental',1978:'A Argentina',1982:'A Itália',1986:'A Argentina, com o Maradona',1990:'A Alemanha Ocidental',1994:'O Brasil, nos pênaltis',1998:'A França',2002:'O Brasil, o penta',2006:'A Itália, nos pênaltis'}[y];if(y<=ano&&w)return R(w+'.','fato',{e:'animado'});if(y<=ano)return R(`Em ${y} não teve Copa.`,'fato');}}
 /* livro da memória */
 const pess=/\b(voce|vc|tu|te|seu|sua|teu|tua|eu|meu|minha)\b/.test(n.replace(/voce sabe|sabe me dizer|voce pode|pode me/g,'')),perg=/\?/.test(o)||/^(quem|qual|quais|quando|onde|como|por ?que|pq|quant|o que|oq|explica|me (explica|diz|fala|ensina|conta|ajuda))/.test(n),op=/\bacha(m|s)?\b|gosta|prefere|favorit|sua opiniao|curte|\bama\b|odeia|acredita/.test(n),como=/como (eu )?(faco|faz|fazer|posso|se faz)|receita|consigo|comeu|pode (comer|dar)/.test(n);const b=perg&&!op&&(!pess||como)&&S.busca(n,o);if(b){const e=b.replace('{plan}',ano<2006?'Nove, contando Plutão. Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano, Netuno e ele.':'Oito. Plutão virou planeta anão em 2006, coitado.').replace('{plut}',ano<2006?'É o nono planeta, pequeno e gelado. Tem astrônomo querendo rebaixar, imagina.':'Virou planeta anão em 2006. Ainda não perdoei.').replace('{menor}',ano<2006?'Plutão, menor até que a nossa lua.':'Mercúrio, agora que Plutão perdeu o título.').replace('{marta}',ano<2004?'Tem uma menina de Dois Riachos, em Alagoas, que joga com os meninos e dá baile. Anota o nome: Marta.':'De Dois Riachos, Alagoas, para o mundo. Uma das maiores que já pisaram num campo.').replace('{copas}',ano<2002||ano===2002&&c.data&&c.data.getMonth()<6?'Quatro: 58, 62, 70 e 94. A quinta está vindo, eu sinto.':'Cinco: 58, 62, 70, 94 e 2002.').replace('{ultcopa}',ano<2002?'A França, em 98, em cima da gente. Ainda dói.':ano<2006?'O Brasil, em 2002, com dois gols do Ronaldo na final.':'A Itália, em 2006, nos pênaltis contra a França.');return R(e,'fato');}
 return null;};
S.K=K;S.rad=rad;S.algar=algar;S.fm=fm;
})();
