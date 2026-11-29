function corrigerNom(champ) {
    champ.addEventListener("input", function() {
        var position = champ.selectionStart;
        var texte = champ.value;
        texte = texte.replace(/[^a-zA-ZÀ-ÿ\s]/g, "");
        texte = texte.replace(/\s+/g, " ");
        texte = texte.toLowerCase();
        texte = texte.replace(/(^|\s)([a-zà-öø-ÿ])/g, function(lettre) {
            return lettre.toUpperCase();
        });
        champ.value = texte;
        champ.setSelectionRange(position, position);
    });
}
corrigerNom(document.getElementById("nom"));
corrigerNom(document.getElementById("prenom"));
var email = document.getElementById("email");
email.addEventListener("input", function() {
    email.value = email.value.replace(/\s/g, "");
});
document.getElementById("form-commande").addEventListener("submit", function(e) {
    e.preventDefault();
    var nom = document.getElementById("nom").value.trim();
    var prenom = document.getElementById("prenom").value.trim();
    var email = document.getElementById("email").value.trim();
    var regNom = /^[A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]*(?: [A-ZÀ-ÖØ-Þ][a-zà-öø-ÿ]*)*$/;
    if (!regNom.test(nom)) {
        alert("Veuillez vérifier votre nom.");
        return;
    }
    if (!regNom.test(prenom)) {
        alert("Veuillez vérifier votre prénom.");
        return;
    }
    var regEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regEmail.test(email)) {
        alert("Veuillez saisir une adresse e-mail valide.");
        return;
    }
    var panier = JSON.parse(localStorage.getItem("babyCarePanier")) || [];
    if (panier.length === 0) {
        alert("Votre panier est vide !");
        window.location.href = "panier.html";
        return;
    }
    alert("Félicitations ! Votre commande a été validée avec succès. Merci d'avoir choisi BabyCare !");
    localStorage.removeItem("babyCarePanier");
    window.location.href = "index.html";
});