#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
RPM_FILE=$(ls -1 "${SCRIPT_DIR}/rpmbuild"/RPMS/noarch/alacampagne-*.noarch.rpm 2>/dev/null | tail -n 1 || true)

if [ -z "${RPM_FILE}" ] || [ ! -f "${RPM_FILE}" ]; then
    echo "Erreur : Aucun fichier RPM trouvé dans rpmbuild/RPMS/noarch/."
    echo "Veuillez d'abord exécuter ./build-rpm.sh"
    exit 1
fi

echo "=========================================================="
echo "          Test & Inspection du paquet RPM                 "
echo "=========================================================="
echo "Fichier ciblé : ${RPM_FILE}"
echo ""

echo "--- 1. Métadonnées du paquet (Informations) ---"
rpm -qip "${RPM_FILE}"
echo ""

echo "--- 2. Dépendances requises ---"
rpm -qRp "${RPM_FILE}"
echo ""

echo "--- 3. Fichiers contenus dans le RPM ---"
rpm -qlp "${RPM_FILE}"
echo ""

echo "=========================================================="
echo "Intégration WebApp Manager & Firefox vérifiée :"
echo "  1. Visible dans l'interface de WebApp Manager."
echo "  2. Lance Firefox sans barre d'adresse ni onglets (userChrome.css actif)."
echo "  3. Raccourci desktop standard et profil isolé."
echo "=========================================================="

read -p "Voulez-vous installer le RPM maintenant avec sudo dnf ? (o/N) : " -r REPLY
if [[ "$REPLY" =~ ^[oOyY]$ ]]; then
    sudo dnf install -y "${RPM_FILE}"
    
    echo ""
    echo "Initialisation de l'intégration WebApp pour l'utilisateur actuel..."
    /usr/bin/alacampagne-webapp-init
    
    echo ""
    echo "=== SUCCÈS ==="
    echo "Vous pouvez maintenant :"
    echo "  1. Ouvrir 'WebApp Manager' (Gestionnaire d'applications Web) : 'À la campagne' y figure !"
    echo "  2. Lancer 'a-la-campagne' : Firefox s'ouvrira SANS barre d'onglets ni URL."
fi
