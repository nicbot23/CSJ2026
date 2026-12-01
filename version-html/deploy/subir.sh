#!/usr/bin/env bash
# Sube la web al servidor. Uso: ./deploy/subir.sh usuario@IP_DEL_SERVIDOR
set -euo pipefail
DEST="${1:?Uso: ./deploy/subir.sh usuario@IP}"
cd "$(dirname "$0")/.."
rsync -avz --delete --exclude '.DS_Store' --exclude '.claude' --exclude 'deploy' ./ "$DEST:/var/www/fiesta-de-todos/"
echo "Listo. Abre http://TU_DOMINIO"
