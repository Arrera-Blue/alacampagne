# TODO : `alacampagne`

## 📦 Passage au dépôt repos.arrera-software.fr (01/01/2027)

Les paquets quittent COPR pour le dépôt d'Arrera ([depots](https://github.com/Arrera-Blue/depots)). **COPR reste actif jusqu'à la fin de la migration.**
Essai de compilation dans Fedora 44 (x86_64) : **réussi**. Éducatif : mettre `categorie = "education"` dans `meta.toml`.

- [ ] **Remettre la bonne version dans `alacampagne.spec` :** Git contient `1.0.0-1`, alors que COPR distribue `1.1.0-1`. Les fichiers installés sont les mêmes, sauf le readme. Mettre `Version: 1.1.0` et `Release: 2%{?dist}`, avec l'entrée `%changelog`. Sinon, `dnf` verrait le nouveau paquet comme plus ancien.
- [ ] Pousser, puis ajouter le commit dans `packages/<paquet>/meta.toml` du dépôt `depots` (`alacampagne`) : le VPS compile et publie dans testing.
- [ ] Installer la version de testing sur une machine ou une VM et la tester.
- [ ] La publier dans stable avec `arrera-repo promote` (responsable seulement).
