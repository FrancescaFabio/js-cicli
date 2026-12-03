// Traccia 07 · La cassa del supermercato
// La consegna è nel README, alla voce "07 · La cassa del supermercato".

/*
  STEPS
  1 - alla cassa si battono i prezzi uno alla volta
  2 - Chiedi il prezzo di un prodotto (in euro, senza centesimi),
   poi un altro, finché il cassiere non scrive `0`
  3 - Se il prezzo non è un numero o è negativo,
  stampa in console `Prezzo non valido` e non contarlo
  4 - Alla fine mostra con `alert` quanti prodotti e il totale:
   `Prodotti: 3 · Totale: 23 €`
*/

// # Fase di preparazione
let totaleDaPagare = 0;
let prodottiTotali = 0;
let prezzoProdotto;

// # Fase di raccolta dati


// # Fase di elaborazione
while (prezzoProdotto !== 0) {
  prezzoProdotto = parseInt(prompt("Prezzo del prodotto?"));
  if (isNaN(prezzoProdotto) || prezzoProdotto < 0) {

    console.log("Prezzo non valido")

  } else if (prezzoProdotto > 0) {
    totaleDaPagare = totaleDaPagare + prezzoProdotto;
    prodottiTotali++;
  }
}

// # Fase di output

alert(`Prodotti: ${prodottiTotali} · Totale: ${totaleDaPagare} € `);