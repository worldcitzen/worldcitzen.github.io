/* Limites da cidade: sem cerca nenhuma; quem segura o repórter é o mapa de passos, e a névoa mais perto disfarça o fim do mundo. */
(() => {
const C = CIDADE;
const criarG0 = C.criarG;
C.criarG = function* (cenaR, T, LUG = 'bairro') {
  yield* criarG0.call(this, cenaR, T, LUG);
  if (LUG === 'bairro' || LUG === 'natureza') {
    if (cenaR.fog) { cenaR.fog.near = 55; cenaR.fog.far = 140; }
  }
};
})();
