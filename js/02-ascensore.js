// Traccia 02 · L'ascensore
// La consegna è nel README, alla voce "02 · L'ascensore".

/*
  STEPS
  1 - Chedi a che piano l'utente vuole andare.
  2 - stampa in console un piano per riga, dal piano terra:
  `Piano 0`, `Piano 1`… fino al piano scelto.
  3 - Poi mostra con `alert` `Sei arrivato al piano 3`
  4 - ve un numero, o scrive un numero negativo,
   mostra solo `Piano non valido`: niente piani in console.
*/

// # Fase di preparazione


// # Fase di raccolta dati
const pianoScelto = parseInt(prompt("A che piano vuoi andare?"));
if (isNaN(pianoScelto) || pianoScelto < 0) {
  alert("Piano non valido");
} else {
  for (let i = 0; i <= pianoScelto; i++) {
    console.log("Piano " + i)
  }
  alert("Sei arrivato al piano " + pianoScelto);
}
// # Fase di elaborazione


// # Fase di output

