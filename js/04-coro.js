// Traccia 04 · Il coro dello stadio
// La consegna è nel README, alla voce "04 · Il coro dello stadio".

/*
  STEPS
  1 - chiedi una parola del coro e quante volte ripeterla
  2 -  In console stampa una riga per volta, numerata: `1 · Forza`, `2 · Forza`
  3 -  Alla fine mostra con `alert` tutto il coro su una riga sola: `Forza Forza Forza`.
  4 -
*/

// # Fase di preparazione
let coro = "";

// # Fase di raccolta dati
const parolaCoro = prompt("Che parola del coro vuoi?");
const parolaVolte = parseInt(prompt("Quante volte vuoi che si ripeti?"));

// # Fase di elaborazione
for (let i = 1; i <= parolaVolte; i++) {
  coro = coro + parolaCoro + " "
  console.log(` ${i} · ${parolaCoro} `);
}

// # Fase di output
alert(`${coro}`);
