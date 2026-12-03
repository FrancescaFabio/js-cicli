// Traccia 06 · Il lucchetto
// La consegna è nel README, alla voce "06 · Il lucchetto".

/*
  STEPS
  1 - il lucchetto della bici si apre con la combinazione `482`
  2 - Chiedi la combinazione finché l'utente non la indovina
  3 -  A ogni tentativo sbagliato stampa in console `Combinazione sbagliata, riprova`
  4 - Quando è giusta, mostra con `alert` `Lucchetto aperto!`
*/

// # Fase di preparazione
const combinazioneSegreta = 482;
let combinazioneUtente = 0;

// # Fase di raccolta dati


// # Fase di elaborazione
while (combinazioneUtente !== combinazioneSegreta) {
  combinazioneUtente = parseInt(prompt("Combinazione lucchetto"));
  if (combinazioneUtente !== combinazioneSegreta) {
    console.log("Combinazione sbagliata, riprova");
  }
}
// # Fase di output
alert("Lucchetto aperto!");
