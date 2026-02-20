// On récupère la phrase dans le HTML [cite: 65]
let phrase = document.getElementById("citation").innerText;

// On retire les points pour ne pas fausser la longueur [cite: 61, 68]
let phraseSansPoints = phrase.replace(".", "");

// On transforme la phrase en tableau de mots [cite: 61, 68]
let tableauMots = phraseSansPoints.split(" ");

let motGagnant = "";

// On parcourt le tableau pour comparer la taille des mots
for (let i = 0; i < tableauMots.length; i++) {
    if (tableauMots[i].length > motGagnant.length) {
        motGagnant = tableauMots[i];
    }
}

// Affichage du résultat [cite: 66]
document.getElementById("mot Plus Long").innerText = "Le mot le plus long est : " + motGagnant;