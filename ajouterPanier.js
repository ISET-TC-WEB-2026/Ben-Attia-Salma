
var bouton = document.getElementById("ajouter-panier");
var champQuantite = document.getElementById("quantite");
champQuantite.addEventListener("input", function() {
    var quantite = Number(champQuantite.value);
    if (champQuantite.value === "" || !Number.isInteger(quantite) || quantite < 1) {
        champQuantite.style.border = "2px solid red";
    } else {
        champQuantite.style.border = "";
    }
});
bouton.addEventListener("click", function() {
    var quantite = Number(champQuantite.value);
    if (champQuantite.value === "" || !Number.isInteger(quantite) || quantite < 1) {
        alert("Il faut saisir au minimum un produit !");
        champQuantite.style.border = "2px solid red";
        return;
    }
    var produit = {
        id: bouton.dataset.id,
        nom: bouton.dataset.nom,
        prix: Number(bouton.dataset.prix),
        image: bouton.dataset.image,
        quantite: quantite
    };
    var panier = JSON.parse(localStorage.getItem("babyCarePanier")) || [];
    var existe = panier.find(function(element) {
        return element.id === produit.id;
    });
    if (existe) {
        existe.quantite += quantite;
    } else {
        panier.push(produit);
    }
    localStorage.setItem("babyCarePanier", JSON.stringify(panier));
    alert("Produit ajouté au panier !");
});