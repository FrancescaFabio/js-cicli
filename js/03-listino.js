// Traccia 03 · Il listino dei biglietti
// La consegna è nel README, alla voce "03 · Il listino dei biglietti".

/*
  STEPS
  1 - alla biglietteria del bus c'è un listino prezzi da 1 a 10 bigllietti
  2 - chiedi quanto costa un biglietto ( in euro, no centesimi)
  3 - stampa in console una riga per ogni quantità: 
  `Quantità 1: 2 €`, `Quantità 2: 4 €`… fino a `Quantità 10: 20 €`
  4 -
*/

// # Fase di preparazione


// # Fase di raccolta dati
const prezzoBiglietto = parseInt(prompt("Quanto costa un biglietto?"));

// # Fase di elaborazione
for (let i = 1; i <= 10; i++) {
  console.log(`Quantità ${i}: ${prezzoBiglietto * i} € `);

}

// # Fase di output

