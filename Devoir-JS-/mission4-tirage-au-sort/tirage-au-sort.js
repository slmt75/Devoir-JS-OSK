// Tableau fourni dans le document 5 [cite: 196-197]
let mangas = ["Naruto", "One Piece", "DBZ", "Bleach", "HxH", "JJK", "Spy x Family", "Sakamoto Days", "JJBA", "HnK", "Boruto"];

function tirage() {
    // On génère un index aléatoire entre 0 et la taille du tableau [cite: 91]
    let hasard = Math.floor(Math.random() * mangas.length);
    
    // On affiche le manga correspondant à cet index [cite: 91]
    document.getElementById("aleatoire").innerText = "Le gagnant est : " + mangas[hasard];
}