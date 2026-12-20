// Regole fiscali: se cambia la legge si modifica solo questo file.
(function (g) {
  // Coefficienti di redditività: allegato D del D.Lgs. 117/2026, come riportati dall'Upb
  const ATTIVITA = {
    architetto:   { nome: 'Architetto', art: 'un architetto', coef: .78 },
    avvocato:     { nome: 'Avvocato', art: 'un avvocato', coef: .78 },
    commerciante: { nome: 'Commerciante', art: 'un commerciante', coef: .40 },
    ristoratore:  { nome: 'Ristoratore', art: 'un ristoratore', coef: .40 },
    ambulante:    { nome: 'Ambulante (non alimentari)', breve: 'Ambulante', art: 'un ambulante', coef: .54 },
    agente:       { nome: 'Agente di commercio', art: 'un agente di commercio', coef: .62 },
    edile:        { nome: 'Impresa edile', art: "un'impresa edile", coef: .86 },
    altro:        { nome: 'Altre attività', art: "chi svolge un'altra attività", coef: .67 }
  };
  const ALIQUOTA = .15;
  // Scaglioni 2027 con il secondo esteso a 55.000 euro (solo per il 2027)
  const lorda = (r, soglia = 55000) => .23 * Math.min(r, 28000) + .33 * Math.max(0, Math.min(r, soglia) - 28000) + .43 * Math.max(0, r - soglia);
  // Detrazione per redditi di lavoro autonomo e d'impresa
  function detrazione(r) {
    let d = r <= 5500 ? 1265 : r <= 28000 ? 500 + 765 * (28000 - r) / 22500 : r <= 50000 ? 500 * (50000 - r) / 22000 : 0;
    if (r > 11000 && r <= 17000) d += 50;
    return d;
  }
  const irpef = r => Math.max(0, lorda(r) - detrazione(r));
  function confronta(att, ricavi, costi) {
    const reddito = Math.max(0, ricavi - costi);
    const ordinario = irpef(reddito), forfettario = ricavi * ATTIVITA[att].coef * ALIQUOTA;
    return { reddito, ordinario, forfettario, risparmio: ordinario - forfettario };
  }
  // La stessa partita Iva senza e con la manovra, con le spese presunte dal fisco.
  // Senza manovra, sopra 85.000 euro di ricavi: Irpef con il secondo scaglione fino a 50.000 euro.
  function effettoManovra(att, ricavi) {
    const reddito = Math.round(ricavi * ATTIVITA[att].coef);
    const senza = lorda(reddito, 50000) - detrazione(reddito), con = reddito * ALIQUOTA;
    return { reddito, senza, con, risparmio: senza - con };
  }
  // Costi oltre i quali il forfettario non conviene più
  function pareggio(att, ricavi) {
    let a = 0, b = ricavi;
    for (let i = 0; i < 50; i++) { const m = (a + b) / 2; confronta(att, ricavi, m).risparmio > 0 ? a = m : b = m; }
    return a;
  }
  const api = { ATTIVITA, confronta, pareggio, effettoManovra };
  if (typeof module !== 'undefined') module.exports = api; else g.Calcolo = api;
})(this);
