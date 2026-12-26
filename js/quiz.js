/* ==========================================
   QUIZ PERSONNEL
   ========================================== */

var bonnesReponses = [0, 1, 2, 0, 1, 0, 2, 1, 0, 2];

var corrections = [
    "L'intelligence artificielle",
    "Institut International de Technologie",
    "Le recrutement intelligent",
    "Python",
    "All Soft Multimedia",
    "EduMatch",
    "IEEEXTREME",
    "AI Data Analyst Agent",
    "LangGraph",
    "Le théâtre et le slam"
];

var quizForm = document.getElementById("quizForm");

quizForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var score = 0;

    for (var i = 1; i <= 10; i++) {

        var choix = document.getElementsByName("q" + i);
        var reponseUtilisateur = -1;

        for (var j = 0; j < choix.length; j++) {
            if (choix[j].checked) {
                reponseUtilisateur = Number(choix[j].value);
            }
        }

        var correction = document.getElementById("correction" + i);

        if (reponseUtilisateur === bonnesReponses[i - 1]) {
            score++;
            correction.textContent = "✓ Bonne réponse !";
            correction.style.color = "#059669";
        } else {
            correction.textContent =
                "✗ Bonne réponse : " + corrections[i - 1];
            correction.style.color = "#dc2626";
        }

        correction.hidden = false;
    }

    document.getElementById("resultat").textContent =
        "Tu as obtenu " + score + " / 10 !";

    var message = "";

    if (score === 10) {
        message = "Incroyable ! Tu connais Mohamed mieux que personne !";
    } else if (score >= 7) {
        message = "Bravo ! Tu connais très bien l'univers de Mohamed !";
    } else if (score >= 4) {
        message = "Pas mal ! Tu as encore quelques découvertes à faire.";
    } else {
        message = "Explore le portfolio et réessaie !";
    }

    document.getElementById("quizMessage").textContent = message;

    document.getElementById("quizResultBox").hidden = false;
});


quizForm.addEventListener("reset", function () {

    for (var i = 1; i <= 10; i++) {

        var correction = document.getElementById("correction" + i);

        correction.hidden = true;
        correction.textContent = "";
    }

    document.getElementById("resultat").textContent = "";
    document.getElementById("quizMessage").textContent = "";

    document.getElementById("quizResultBox").hidden = true;
});


