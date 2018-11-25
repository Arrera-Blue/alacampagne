var CtAnimaux = new Array(0,0,0,0);
var AnimalparEnclos = new Array();
var imgAnimalparEnclos = new Array();

var solution = new Array();
var proposition = new Array();
for (var i=0; i<4; i++) {
  solution[i] = new Array(0,0,0,0);
  proposition[i] = new Array(0,0,0,0);
}
var difficulte = "";
var informationsObjet = document.getElementById("informations");
var Poubelle = document.getElementById("poubelle");

var btNiveau1 = document.getElementById("Niveau1");
var btNiveau2 = document.getElementById("Niveau2");
var btNewExo = document.getElementById("newExo");
var btVerif = document.getElementById("verifier");
btNiveau1.addEventListener("click", defNiveau1);
btNiveau2.addEventListener("click", defNiveau2);
btNewExo.addEventListener("click", nouvelExercice);
btVerif.addEventListener("click", verification);

var Modele1 = document.getElementById("modele1");
var Modele2 = document.getElementById("modele2");
var Modele3 = document.getElementById("modele3");
var Modele4 = document.getElementById("modele4");

function alea(min,max) {
    var nb = min + (max-min+1) * Math.random();
    return Math.floor(nb);
}

function estPresent(nombre, tableau) {
   var present = false;
   for (var i = 0; i < tableau.length; i++) {
       if ( tableau[i] === nombre ) {
           present = true;
           break;
       }
    }
    return present;
}

function aleaDifferent(min,max,quantite) {
    var tableau = new Array();
    var nombre;
    for ( var i = 0; i < quantite; i++) {
        do {
           nombre = alea(min, max);
           } while (estPresent(nombre, tableau));
        tableau[i] = nombre;
    }
    return tableau;
}

function melange(tableau) {
    var tirage;
    var tab_alea = new Array();

    for (var i = 0; i < tableau.length; i++) {
       do {
          tirage = alea(0, tableau.length -1);
       } while (tableau[tirage] === 0);
       tab_alea[i] = tableau[tirage];
       tableau[tirage] = 0;
    }
    return tab_alea;
}

function activeBtNiveau() {
    document.getElementById("Niveau1").disabled = false;
    document.getElementById("Niveau2").disabled = false;
}

function desactiveBtNiveau() {
    document.getElementById("Niveau1").disabled = true;
    document.getElementById("Niveau2").disabled = true;
}

function defNiveau1() {
    difficulte = btNiveau1.value;
    desactiveBtNiveau();
}

function defNiveau2() {
    difficulte = btNiveau2.value;
    desactiveBtNiveau();
}

function tirageAnimaux() {
    var EnclosAleatoire = new Array(1,2,3,4);
    EnclosAleatoire = melange(EnclosAleatoire);
    var valeurs = new Array();

    switch(difficulte) {
       case "Niveau1":
          valeurs = aleaDifferent(1,10,4);
          break;
       case "Niveau2":
          valeurs = aleaDifferent(1,10,4);
          break;
    }
    solution[0][EnclosAleatoire[0]-1] = valeurs[0];
    solution[1][EnclosAleatoire[1]-1] = valeurs[1];
    solution[2][EnclosAleatoire[2]-1] = valeurs[2];
    solution[3][EnclosAleatoire[3]-1] = valeurs[3];
    for (var i=0; i<4; i++) {
      AnimalparEnclos[EnclosAleatoire[i]-1] = i;
    }
    afficheSolution();
}

function nouvelExercice() {
    if ( difficulte === "" ) {
        alert("Vous devez d'abord choisir sur quels nombres doit porter l'exercice.");
        }
        else {
           tirageAnimaux();
           document.getElementById("newExo").disabled = true;
           afficheExercice();
        }
    document.getElementById("verifier").disabled = false;
}

function verification() {
    var IdErreur;
    var NoErreur;
    var erreur = false;
    var SolutionParEnclos = new Array();
    var PropositionParEnclos = new Array();
    for (var i = 0; i < 4; i++) {
      SolutionParEnclos[i] = new Array(0,0,0,0);
      PropositionParEnclos[i] = new Array(0,0,0,0);
    }
    for ( var i = 0; i < 4; i++ ) {
        for (var j = 0; j < 4; j++) {
             SolutionParEnclos[j][i] = solution[i][j];
             PropositionParEnclos[j][i] = proposition[i][j];
        }
    }
    for ( var i = 0; i < 4; i++ ) {
        NoErreur = i + 1;
        IdErreur = "erreur" + NoErreur;
        if ( PropositionParEnclos[i].join() === SolutionParEnclos[i].join() ) {
            document.getElementById(IdErreur).innerHTML = "";
            }
            else {
                document.getElementById(IdErreur).innerHTML = '<img src="croix.png" width="96px" height="96px">';
                erreur = true;
            }
    }
    if ( ! erreur ) {
        alert("Bravo !")
        reinitialise();
    }
}

function effaceAnimaux() {
    var tab = document.getElementsByClassName("enclos");
    var nbChild;
    for ( var i = 0; i < tab.length; i++ ) {
        while (tab[i].firstChild) {
            tab[i].removeChild(tab[i].firstChild);
        }
    }
}

function reinitialise() {
    var IdErreur;
    var NoErreur;
    for ( var i = 0; i < 4; i++ ) {
        for ( var j = 0; j < 4; j++) {
           solution[i][j] = 0;
           proposition[i][j] = 0;
        }
        NoErreur = i + 1;
        IdErreur = "erreur" + NoErreur;
        document.getElementById(IdErreur).innerHTML = "";
    }
    activeBtNiveau();
    document.getElementById("newExo").disabled = false;
    Modele1.innerHTML = "";
    Modele2.innerHTML = "";
    Modele3.innerHTML = "";
    Modele4.innerHTML = "";
    effaceAnimaux();
}

function getNomAnimal(objet) {
   var Nom = "";
   var tableau = objet.split("-");
   Nom = tableau[0];
   return Nom;
}

function getIdAnimal(objet) {
   var IdAnimal = "";
   var tableau = objet.split("-");
   IdAnimal = tableau[1];
   return IdAnimal;
}

function getIdAccueil(objet) {
   var IdAccueil = "";
   var tableau = objet.split("-");
   IdAccueil = tableau[2];
   return IdAccueil;
}

function getIndiceAnimal(animal) {
   var indice = 0;

   switch(animal) {
     case "animal1":
          indice = 0;
          break;
     case "animal2":
          indice = 1;
          break;
     case "animal3":
          indice = 2;
          break;
     case "animal4":
          indice = 3;
          break;
  }
  return indice;
}

function getIndiceEnclos(enclos) {
   var indice = 0;
   switch(enclos) {
     case "enclos1":
          indice = 0;
          break;
     case "enclos2":
          indice = 1;
          break;
     case "enclos3":
          indice = 2;
          break;
     case "enclos4":
          indice = 3;
          break;
  }
  return indice;
}

function getImgAnimalparEnclos() {
   for (var i=0; i<4; i++) {
       switch(AnimalparEnclos[i]) {
         case 0:
              imgAnimalparEnclos[i] = "lapin-mini.png";
              break;
         case 1:
              imgAnimalparEnclos[i] = "mouton-mini.png";
              break;
         case 2:
              imgAnimalparEnclos[i] = "vache-mini.png";
              break;
         case 3:
              imgAnimalparEnclos[i] = "poule-mini.png";
              break;
      }
   }
}

function allowDrop(ev) {
    ev.preventDefault();
}

function drag(ev) {
    var infosObjet;
    infosObjet = ev.target.alt + "-" + ev.target.id + "-" + ev.target.parentNode.id;
    ev.dataTransfer.setData("text", infosObjet);
    showMessage("Déplacement de alt:" + ev.target.alt + " id:" + ev.target.id + " commencé");
}

function detruit(ev) {
    ev.preventDefault();
    var IdAnimal = getIdAnimal(ev.dataTransfer.getData("text"));
    var Animal = document.getElementById(IdAnimal);
    var NomAnimal = getNomAnimal(ev.dataTransfer.getData("Text"));
    var NoAnimal = getIndiceAnimal(NomAnimal);
    var IdDepart = getIdAccueil(ev.dataTransfer.getData("text"));
    var NoEnclos = getIndiceEnclos(IdDepart);
    if ( IdDepart != "reserve" ) {
        Animal.parentNode.removeChild(Animal);
        proposition[NoAnimal][NoEnclos] -= 1;
    }
    afficheProposition();
}

function drop(ev) {
    ev.preventDefault();
    var Animal = getNomAnimal(ev.dataTransfer.getData('Text'));
    var NoAnimal = getIndiceAnimal(Animal);
    var IdAnimal = getIdAnimal(ev.dataTransfer.getData("text"));
    var IdDepart = getIdAccueil(ev.dataTransfer.getData("text"));
    var NoEnclos = getIndiceEnclos(ev.target.id);
    if (( IdDepart === "reserve" ) && ( ev.target.id.substring(0,6) === "enclos")) {
       var nodeCopy = document.getElementById(IdAnimal).cloneNode(true);
       nodeCopy.id = Animal + "_" + CtAnimaux[NoAnimal];
       ev.target.appendChild(nodeCopy);
       CtAnimaux[NoAnimal] += 1;
       proposition[NoAnimal][NoEnclos] += 1;
       showMessage("Dépôt de alt:" + nodeCopy.alt + " id:" + nodeCopy.id + " dans " + ev.target.id + " depuis " + IdDepart);
       }
       else if (( IdDepart.substring(0,6) === "enclos")  && ( ev.target.id.substring(0,6) === "enclos")) {
            ev.target.appendChild(document.getElementById(IdAnimal));
            proposition[NoAnimal][getIndiceEnclos(IdDepart)] -= 1;
            proposition[NoAnimal][NoEnclos] += 1;
            showMessage("Dépôt de alt:" + Animal + " id:" + IdAnimal + " dans " + ev.target.id + " depuis " + IdDepart);
            }
    afficheProposition();
}

function showMessage(message) {
    informationsObjet.innerHTML = message + "<br />" + informationsObjet.innerHTML;
}

function afficheExercice() {
    getImgAnimalparEnclos();
    Modele1.innerHTML = '<img src="' + imgAnimalparEnclos[0] + '"> ' + solution[AnimalparEnclos[0]][0];
    Modele2.innerHTML = '<img src="' + imgAnimalparEnclos[1] + '"> ' + solution[AnimalparEnclos[1]][1];
    Modele3.innerHTML = '<img src="' + imgAnimalparEnclos[2] + '"> ' + solution[AnimalparEnclos[2]][2];
    Modele4.innerHTML = '<img src="' + imgAnimalparEnclos[3] + '"> ' + solution[AnimalparEnclos[3]][3];
}

function afficheProposition() {
    showMessage("Nombre de lapins : " + proposition[0]);
    showMessage("Nombre de moutons : " + proposition[1]);
    showMessage("Nombre de vaches : " + proposition[2]);
    showMessage("Nombre de poules : " + proposition[3]);
}

function afficheSolution() {
    showMessage("Nombre de lapins : " + solution[0]);
    showMessage("Nombre de moutons : " + solution[1]);
    showMessage("Nombre de vaches : " + solution[2]);
    showMessage("Nombre de poules : " + solution[3]);
}

function afficheEnclos(solution, proposition) {
        showMessage("Enclos 1 - Solution :" + solution[0] + " Proposition : " + proposition[0]);
        showMessage("Enclos 2 - Solution :" + solution[1] + " Proposition : " + proposition[1]);
        showMessage("Enclos 3 - Solution :" + solution[2] + " Proposition : " + proposition[2]);
        showMessage("Enclos 4 - Solution :" + solution[3] + " Proposition : " + proposition[3]);
}