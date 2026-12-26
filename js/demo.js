/* ================= LIVE DEMO MODAL ================= */

function ouvrirDemo(cheminVideo) {

    var modal = document.getElementById("demoModal");
    var video = document.getElementById("demoVideo");

    // Charger la vidéo
    video.src = cheminVideo;

    // Afficher la fenêtre
    modal.hidden = false;

    // Bloquer le défilement
    document.body.classList.add("modal-open");

    // Charger la vidéo
    video.load();

    // Démarrer la lecture si le navigateur l'autorise
    video.play().catch(function () {
        // L'utilisateur peut lancer la vidéo manuellement.
    });
}


function fermerDemo() {

    var modal = document.getElementById("demoModal");
    var video = document.getElementById("demoVideo");

    // Arrêter la lecture
    video.pause();

    // Réinitialiser la vidéo
    video.removeAttribute("src");
    video.load();

    // Masquer la fenêtre
    modal.hidden = true;

    // Réactiver le défilement
    document.body.classList.remove("modal-open");
}


// Fermer en cliquant sur l'arrière-plan
document.getElementById("demoModal").addEventListener(
    "click",
    function (event) {

        if (event.target === this) {
            fermerDemo();
        }

    }
);


// Fermer avec la touche Échap
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        fermerDemo();
    }

});