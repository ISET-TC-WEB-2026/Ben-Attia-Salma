var panier = JSON.parse(localStorage.getItem("babyCarePanier")) || [];
function enregistrerPanier() {
    localStorage.setItem("babyCarePanier", JSON.stringify(panier));
}
function afficherPanier() {
    var contenu = document.getElementById("contenu-panier");
    var message = document.getElementById("message-panier");
    var tableau = document.getElementById("table-panier");
    var resume = document.getElementById("resume-panier");
    var total = 0;
    contenu.innerHTML = "";
    if (panier.length === 0) {
        message.innerHTML =
            'Votre panier est vide ! <br><br>' +
            '<a href="produits.html">Découvrir nos produits</a>';
        tableau.style.display = "none";
        resume.style.display = "none";
        return;
    }
    message.innerHTML = "Voici les produits que vous avez sélectionnés.";
    tableau.style.display = "table";
    resume.style.display = "block";
    for (var i = 0; i < panier.length; i++) {
        var produit = panier[i];
        var sousTotal = produit.prix * produit.quantite;
        total = total + sousTotal;
        var ligne = document.createElement("tr");
        var celluleProduit = document.createElement("td");
        var image = document.createElement("img");
        image.src = produit.image;
        image.alt = produit.nom;
        image.className = "image-panier";
        var nom = document.createElement("p");
        nom.textContent = produit.nom;
        nom.className = "nom-produit-panier";
        celluleProduit.appendChild(image);
        celluleProduit.appendChild(nom);
        var cellulePrix = document.createElement("td");
        cellulePrix.textContent = produit.prix.toFixed(3) + " DT";
        var celluleQuantite = document.createElement("td");
        var quantite = document.createElement("input");
        quantite.type = "number";
        quantite.min = "1";
        quantite.max = "99";
        quantite.value = produit.quantite;
        quantite.className = "quantite-panier";
        quantite.setAttribute("data-id", produit.id);
        celluleQuantite.appendChild(quantite);
        var celluleSousTotal = document.createElement("td");
        celluleSousTotal.textContent =
            sousTotal.toFixed(3) + " DT";
        var celluleAction = document.createElement("td");
        var bouton = document.createElement("button");
        bouton.textContent = "Supprimer";
        bouton.className = "bouton-supprimer";
        bouton.setAttribute("data-id", produit.id);
        celluleAction.appendChild(bouton);
        ligne.appendChild(celluleProduit);
        ligne.appendChild(cellulePrix);
        ligne.appendChild(celluleQuantite);
        ligne.appendChild(celluleSousTotal);
        ligne.appendChild(celluleAction);
        contenu.appendChild(ligne);
    }
    document.getElementById("total-panier").textContent =
        total.toFixed(3) + " DT";
}
document.getElementById("contenu-panier").addEventListener("change", function(e) {
    if (e.target.className === "quantite-panier") {
        var id = e.target.getAttribute("data-id");
        var nouvelleQuantite = parseInt(e.target.value);
        if (isNaN(nouvelleQuantite) || nouvelleQuantite < 1) {
            nouvelleQuantite = 1;
        }
        if (nouvelleQuantite > 99) {
            nouvelleQuantite = 99;
        }
        for (var i = 0; i < panier.length; i++) {
            if (panier[i].id == id) {
                panier[i].quantite = nouvelleQuantite;
            }
        }
        enregistrerPanier();
        afficherPanier();
    }
});
document.getElementById("contenu-panier").addEventListener("click", function(e) {
    if (e.target.className === "bouton-supprimer") {
        var confirmation = confirm("Voulez-vous vraiment supprimer ce produit de votre panier ?");
        if (confirmation) {
            var id = e.target.getAttribute("data-id");
            var nouveauPanier = [];
            for (var i = 0; i < panier.length; i++) {
                if (panier[i].id != id) {
                    nouveauPanier.push(panier[i]);
                }
            }
            panier = nouveauPanier;
            enregistrerPanier();
            afficherPanier();
        }
    }
});
document.getElementById("confirmer-commande").addEventListener("click", function() {
    if (panier.length === 0) {
        alert("Votre panier est vide !");
    } else {
        window.location.href = "commande.html";
    }
});
afficherPanier();
