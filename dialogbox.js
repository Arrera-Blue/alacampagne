var newImage = new Image();
var imageBox = document.getElementById("image-dlgBox");
// newImage.name = "imageDlgBox";

function dlgExit(){
    var whitebg = document.getElementById("white-background");
    var dlg = document.getElementById("dlgbox");
    whitebg.style.display = "none";
    dlg.style.display = "none";
    imageBox.removeChild(newImage);
}

function showDialog(Texte, cheminImg = '', Place = 'left', Opacite = "0.5") {
    var largeur;
    var hauteur;
    var whitebg = document.getElementById("white-background");
    var dlg = document.getElementById("dlgbox");
    var dlgBody = document.getElementById("dlg-body");
    var dlgFooter = document.getElementById("dlg-footer");

    function positionne() {
        let winWidth = window.innerWidth;
        let winHeight = window.innerHeight;
        dlg.style.left = 50 - (dlg.clientWidth / winWidth) * 50 + "%" ;
        dlg.style.width = dlg.clientWidth + 40 + "px";
        dlg.style.top = 50 - (dlg.clientHeight / winHeight) * 50 - 10 + "%" ;
      }

    //Charge l'image dans le DOM afin d'en connaitre les dimensions
    newImage.src = cheminImg;
    imageBox.appendChild(newImage);
    setTimeout(function () {function chargeImage() {let imgs = document.images;
    largeur = imgs['imageDlgBox'].width;
    hauteur = imgs['imageDlgBox'].height; }},20);
    //----------------
    whitebg.style.display = "block";
    whitebg.style.opacity = Opacite;
    dlg.style.display = "flex";
    dlg.style.flexDirection = "column";
    switch(Place) {
      case "left":
        dlgBody.innerHTML = '<div><img src="' + cheminImg + '"></div><div id="dlg-texte">' + Texte + '</div>';
        break;
      case "right":
        dlgBody.innerHTML = '<div id="dlg-texte">' + Texte + '</div><div><img src="' + cheminImg + '"></div>';
        break;
      case "top":
        dlgBody.style.flexDirection = "column";
        dlgBody.innerHTML = '<div><img src="' + cheminImg + '"></div><div id="dlg-texte">' + Texte + '</div>';
        break;
      case "bottom":
        dlgBody.style.flexDirection = "column";
        dlgBody.innerHTML = '<div id="dlg-texte">' + Texte + '</div><div><img src="' + cheminImg + '"></div>';
        break;
    }
    dlgFooter.innerHTML = '<button onclick="dlgExit()">OK</button></div>';
    setTimeout(function () {positionne()},20);
}
