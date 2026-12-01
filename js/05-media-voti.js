// Traccia 05 · La media dei voti
// La consegna è nel README, alla voce "05 · La media dei voti".

/*
  STEPS
  1 - chiedi quanti voti hai preso, poi chiedi i voti uno alla volta
  2 - Ogni domanda dice quale voto stai scrivendo: `Voto 1 di 3`, `Voto 2 di 3`
  3 - Alla fine mostra con `alert` la media con un decimale: `Media: 7.3`
  4 - Se il numero di voti non è un numero o è minore di 1, mostra 
  `Nessun voto da calcolare` senza fare altre domande.
*/

// # Fase di preparazione
let sommaVoti = 0;
// # Fase di raccolta dati
const numeroVoti = parseInt(prompt("Quanti voti ho preso?"));



// # Fase di elaborazione
if (isNaN(numeroVoti) || (numeroVoti < 1)) {
  alert("Nessun voto da calcolare");
} else {
  for (let i = 1; i <= numeroVoti; i++) {
    const voto = parseInt(prompt(`Voto ${i} di ${numeroVoti} `))
    sommaVoti = sommaVoti + voto;
  }

  const media = sommaVoti / numeroVoti
  alert(`Media: ${media.toFixed(1)} `);
}
// # Fase di output

