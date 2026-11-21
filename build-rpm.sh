#!/bin/bash
set -euo pipefail

PKG_NAME="alacampagne"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
VERSION=$(grep -E "^Version:" "${SCRIPT_DIR}/${PKG_NAME}.spec" | awk '{print $2}')

# Répertoire de build (dans le workspace par défaut pour rester autonome et propre)
RPMBUILD_DIR="${SCRIPT_DIR}/rpmbuild"

echo "=== 1. Initialisation de l'arborescence rpmbuild dans ${RPMBUILD_DIR} ==="
mkdir -p "${RPMBUILD_DIR}"/{BUILD,BUILDROOT,RPMS,SOURCES,SPECS,SRPMS}

echo "=== 2. Création de l'archive tar.gz source ==="
tar --exclude-vcs \
    --exclude="rpmbuild" \
    --exclude="build-rpm.sh" \
    --exclude="test-rpm.sh" \
    --exclude="push-copr.sh" \
    --transform "s,^\.,${PKG_NAME}-${VERSION}," \
    -czf "${RPMBUILD_DIR}/SOURCES/${PKG_NAME}-${VERSION}.tar.gz" \
    -C "${SCRIPT_DIR}" .

echo "Archive créée : ${RPMBUILD_DIR}/SOURCES/${PKG_NAME}-${VERSION}.tar.gz"

echo "=== 3. Copie du fichier .spec ==="
cp "${SCRIPT_DIR}/${PKG_NAME}.spec" "${RPMBUILD_DIR}/SPECS/"

echo "=== 4. Construction du RPM binaire et du SRPM source ==="
rpmbuild --define "_topdir ${RPMBUILD_DIR}" --define "_tmppath /tmp" -ba "${RPMBUILD_DIR}/SPECS/${PKG_NAME}.spec"

echo ""
echo "=========================================================="
echo "SUCCÈS ! Paquets générés avec succès :"
RPM_FILE=$(ls -1 "${RPMBUILD_DIR}"/RPMS/noarch/${PKG_NAME}-${VERSION}-*.noarch.rpm 2>/dev/null | tail -n 1)
SRPM_FILE=$(ls -1 "${RPMBUILD_DIR}"/SRPMS/${PKG_NAME}-${VERSION}-*.src.rpm 2>/dev/null | tail -n 1)
echo " - RPM binaire : ${RPM_FILE}"
echo " - SRPM source : ${SRPM_FILE}"
echo "=========================================================="
