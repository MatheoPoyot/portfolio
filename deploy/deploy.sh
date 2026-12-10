#!/usr/bin/env bash
# Construit le site statique et le copie sur le VPS (alias SSH « vps »). Nginx sert les fichiers tels quels.
set -euo pipefail
cd "$(dirname "$0")/.."
npm run build
rsync -az --delete out/ vps:/var/www/portfolio/
echo "En ligne : https://matheopoyot.fr"
