# À la campagne

Jeu éducatif libre destiné aux enfants (maternelle et début de primaire) pour l'apprentissage de la numération et du comptage.

Ce dépôt fournit l'application web ainsi que son **paquetage RPM officiel** optimisé pour les distributions Linux éducatives (Fedora, Arrera OS Éducation, etc.).

---

## 🎯 Description du jeu

L'activité consiste à constituer des collections d'animaux de la ferme par glisser-déposer dans des enclos, selon une quantité demandée aléatoirement :
* **Niveau 1** : Nombres de 1 à 10.
* **Niveau 2** : Nombres de 10 à 20.

L'enfant déplace les animaux (lapins, moutons, vaches, poules) depuis les réserves vers les enclos correspondants, puis valide sa réponse pour recevoir une confirmation visuelle. Les animaux peuvent être retirés en les glissant dans le petit enclos de gauche.

---

## ✨ Fonctionnalités de cette édition (Fedora / RPM)

Cette version a été adaptée pour une intégration fluide et sécurisée dans un environnement scolaire :
* **Fenêtre d'application autonome (Web App)** :
  * Fonctionne avec Mozilla Firefox en profil isolé.
  * **Aucun onglet et aucune barre d'adresses** affichés, évitant toute distraction ou fausse manipulation par les élèves.
  * Une vraie barre de titre système avec le bouton **Fermer** pour quitter simplement l'application.
* **Intégration WebApp Manager** :
  * Détectée et gérable directement depuis le gestionnaire d'applications Web.
* **Intégration Dock / Barre des tâches** :
  * Déclarée avec sa propre identité (`WebApp-alacampagne`) sous Wayland et X11.
  * Apparaît avec sa propre icône dans le dock et peut être épinglée aux favoris sans se confondre avec Firefox.
* **Installation système globale** :
  * Disponible pour tous les utilisateurs (élèves, enseignants) dès l'installation du RPM.

---

## 📦 Construction et test du paquet RPM

Des scripts prêts à l'emploi sont fournis à la racine du dépôt :

### 1. Construire le RPM et le SRPM
```bash
./build-rpm.sh
```
Génère le RPM binaire (`.noarch.rpm`) et le paquet source (`.src.rpm`) dans le dossier `rpmbuild/`.

### 2. Tester l'installation localement
```bash
./test-rpm.sh
```
Affiche les informations du paquet et propose de l'installer avec `sudo dnf install` pour vérifier son bon fonctionnement.

### 3. Publier sur Fedora Copr
```bash
./push-copr.sh <utilisateur>/<projet_copr>
```

---

## 👥 Crédits et Licence

* **Auteurs d'origine** : Philippe Dpt35 et [mothsart](https://framagit.org/mothsart) (graphismes originaux disponibles sur [primtux_graphics](https://framagit.org/mothsart/primtux_graphics)).
* **Origine** : Adaptation du jeu issu de la compilation d'applications pédagogiques Clicmenu / PrimTux.
* **Packaging RPM & Intégration Éducation** : Baptiste Pauchet ([Arrera Software](https://github.com/Arrera-Blue)).
* **Licence** : GNU General Public License v3.0 ([GPL-3.0-or-later](LICENSE)).
