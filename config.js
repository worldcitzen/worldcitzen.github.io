/* Ajustes de quem publica o site. Para ligar um, apague as duas barras // do começo da linha. */

window.SITE = true;
/* 0. De quem é o jogo. O nome aparece na abertura, em Direitos e em Privacidade. */
window.DONO = 'Game Pink Leaf Clover';      // exemplo: 'Maria da Silva'
window.CONTATO = '';   // e-mail para pedidos de autorização e de privacidade (opcional)

/* 1. Letra livre. A Pixelta, letra principal do jogo, é grátis só para uso pessoal: quem ganha dinheiro com ela
      (anúncio, venda, patrocínio) precisa comprar a licença. Esta linha troca por uma letra de domínio público. */
window.FONTE_LIVRE = true;

/* 2. Leitor de páginas em outro endereço. Sem isto o jogo já procura sozinho em ./leitor e ./leitor.php (veja LEIA-ME). */
// window.LEITOR_WEB = 'https://meu-jogo.pages.dev/leitor?u=';

/* 3. Cópia própria da biblioteca do Cérebro turbo. Sem isto ela vem do jsDelivr, de graça. */
// window.TURBO_LIB = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.0';

if (window.FONTE_LIVRE) document.documentElement.style.setProperty('--pix', '"Livre","Sinais",monospace');

/* sem linha de copyright na abertura */
{ const p = () => { const e = document.getElementById('dir'); if (e) e.remove(); }; document.getElementById('dir') ? p() : addEventListener('DOMContentLoaded', p); }
