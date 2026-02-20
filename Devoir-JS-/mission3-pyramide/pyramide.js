function construirePyramide() {
    let etages = document.getElementById("ligne-pyramide").value;
    let zonePyramide = document.getElementById("pyramide");
    let bloc = "**********"; // Stock de caractères
    let resultat = "";

    for (let i = 1; i <= etages; i++) {
        // Utilisation de slice pour prendre i caractères [cite: 82]
        resultat += bloc.slice(0, i) + "<br>";
    }

    zonePyramide.innerHTML = resultat;
}