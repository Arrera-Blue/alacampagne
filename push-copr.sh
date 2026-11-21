#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRPM_FILE=$(ls -1 "${SCRIPT_DIR}/rpmbuild"/SRPMS/alacampagne-*.src.rpm 2>/dev/null | tail -n 1 || true)

if [ -z "${SRPM_FILE}" ] || [ ! -f "${SRPM_FILE}" ]; then
    echo "Erreur : Aucun fichier SRPM (.src.rpm) trouvé dans rpmbuild/SRPMS/."
    echo "Veuillez d'abord exécuter ./build-rpm.sh"
    exit 1
fi

PROJECT="${1:-}"

if [ -z "${PROJECT}" ]; then
    echo "Usage : $0 <nom_du_projet_copr>"
    echo "Exemple : $0 baptiste/education"
    echo ""
    read -p "Entrez le nom de votre projet Copr (ex: utilisateur/projet) : " -r PROJECT
    if [ -z "${PROJECT}" ]; then
        echo "Annulé : aucun projet spécifié."
        exit 1
    fi
fi

if [ ! -f "${HOME}/.config/copr" ]; then
    echo "Attention : Aucun fichier ~/.config/copr trouvé."
    echo "Pour configurer copr-cli :"
    echo "  1. Rendez-vous sur https://copr.fedorainfracloud.org/api/"
    echo "  2. Connectez-vous avec votre compte FAS"
    echo "  3. Copiez le contenu de configuration dans ~/.config/copr"
    echo ""
    read -p "Continuer quand même ? (o/N) : " -r REPLY
    if [[ ! "$REPLY" =~ ^[oOyY]$ ]]; then
        exit 1
    fi
fi

echo "=== Envoi du SRPM vers Copr [${PROJECT}] ==="
echo "Fichier : ${SRPM_FILE}"
copr-cli build "${PROJECT}" "${SRPM_FILE}"
