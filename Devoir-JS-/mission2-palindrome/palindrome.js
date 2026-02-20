function palindrome() {
    // Récupération de la saisie en minuscules [cite: 75]
    let mot = document.getElementById("id-mot-saisi").value.toLowerCase();
    
    // On inverse le mot : split (tableau), reverse (inverse), join (recolle)
    let motInverse = mot.split("").reverse().join("");
    
    let zoneResultat = document.getElementById("resultat");

    if (mot === motInverse && mot !== "") {
        zoneResultat.innerText = "C'est un palindrome !";
    } else {
        zoneResultat.innerText = "Ce n'est pas un palindrome.";
    }
}