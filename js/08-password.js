// Traccia 08 · La password in 3 tentativi
// La consegna è nel README, alla voce "08 · La password in 3 tentativi".

/*
  STEPS
  1 - la password giusta è `segreta26`, 
  e l'utente ha 3 tentativi
  2 - A ogni tentativo sbagliato stampa in console quanti tentativi restano:
   `Password errata. Tentativi rimasti: 2`
  3 -  Se indovina entro 3 tentativi, mostra con `alert` `Benvenuto`
  4 - Se sbaglia 3 volte, mostra `Bloccato`
  5- 
*/

// # Fase di preparazione
const passwordSegreta = "segreta26";
let passwordUtente;
let tentativiRimasti = 3;

// # Fase di raccolta dati
while ((passwordUtente !== passwordSegreta) && tentativiRimasti > 0) {
  passwordUtente = prompt("Inserisci password");
  if (passwordUtente !== passwordSegreta) {
    tentativiRimasti--;
    console.log(`Password errata. Tentativi rimasti: ${tentativiRimasti}`);
  }

}

// # Fase di elaborazione


// # Fase di output
if (passwordUtente === passwordSegreta) {
  alert("Benvenuto")
} else {
  alert("Bloccato");
}
