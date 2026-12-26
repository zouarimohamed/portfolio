/* ==========================================
   CONTACT
   ========================================== */

var contactForm = document.getElementById("contactForm");

function afficherStatut(texte, type) {
    var zone = document.getElementById("contactStatus");
    zone.textContent = texte;
    zone.className = "form-status " + type;
}

// Plan B : envoi classique du formulaire (action="..." method="POST").
// Fonctionne même si fetch est bloqué (ex. page ouverte depuis un fichier).
function envoyerClassique(sujet) {
    contactForm.elements["_subject"].value = "Portfolio : " + sujet;

    // Après l'envoi, FormSubmit renvoie vers cette page (uniquement en ligne)
    if (window.location.protocol.indexOf("http") === 0) {
        contactForm.elements["_next"].value = window.location.href.split("#")[0] + "#contact";
    }

    contactForm.submit();   // n'appelle pas l'événement "submit" : pas de boucle
}

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var sujet = document.getElementById("sujet").value.trim();
    var message = document.getElementById("message").value.trim();
    var bouton = document.getElementById("sendButton");

    // Champ piège anti-spam : un robot le remplit, pas un humain
    if (contactForm.elements["_honey"].value !== "") {
        return;
    }

    if (nom === "" || email === "" || sujet === "" || message === "") {
        afficherStatut("Merci de remplir tous les champs.", "erreur");
        return;
    }

    bouton.disabled = true;
    afficherStatut("Envoi en cours...", "attente");

    // Envoi de l'e-mail avec FormSubmit (aucun serveur à installer)
    fetch("https://formsubmit.co/ajax/mohamedzouari427@gmail.com", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
        },
        body: JSON.stringify({
            name: nom,
            email: email,
            _subject: "Portfolio : " + sujet,
            message: message,
            _replyto: email,
            _captcha: "false",
            _template: "table"
        })
    })
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (donnees) {
        bouton.disabled = false;

        // FormSubmit répond success = "true" (ou true) quand l'e-mail est parti
        if (donnees.success === "true" || donnees.success === true) {
            afficherStatut("Merci " + nom + " ! Votre message a bien été envoyé.", "succes");
            contactForm.reset();
        } else {
            // Par exemple : formulaire pas encore activé par e-mail
            afficherStatut(
                "Envoi non terminé : " + (donnees.message || "réponse inattendue") +
                " Vérifiez votre boîte Gmail (et les spams) pour activer le formulaire.",
                "erreur"
            );
        }
    })
    .catch(function () {
        // Réseau ou navigateur qui bloque la requête : envoi classique
        afficherStatut("Envoi en cours...", "attente");
        envoyerClassique(sujet);
    });
});

