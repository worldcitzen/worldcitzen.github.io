/* Roda antes do jogo: troca o progresso guardado quando outra conta entra. */
try { const q = localStorage.getItem('wcl-pendente'); if (q) {
  const J = /^(plantao-terra|wc-(?!conta))/, meus = () => Object.keys(localStorage).filter(k => J.test(k)), dono = localStorage.getItem('wcl-dono');
  if (dono && dono !== q) { const o = {}; for (const k of meus()) o[k] = localStorage.getItem(k); localStorage.setItem('wcl-jogo:' + dono, JSON.stringify(o)); }
  if (dono && dono !== q) { for (const k of meus()) localStorage.removeItem(k); const o = JSON.parse(localStorage.getItem('wcl-jogo:' + q) || '{}'); for (const k in o) if (J.test(k)) localStorage.setItem(k, o[k]); localStorage.removeItem('wcl-jogo:' + q); }
  localStorage.setItem('wcl-dono', q); localStorage.removeItem('wcl-pendente');
} } catch (e) { window.CONTA_FALHOU = 1; }
