#!/bin/sh
# Requiere una carpeta con node_modules (npm i three@0.170.0 esbuild). Uso: build.sh <carpeta> [rec]
# Sin "rec": produce ../loto3d.js para el sitio. Con "rec": produce loto3d.rec.js (solo para grabar video, NO va al sitio).
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
cp "$HERE/loto3d.src.js" "$1/"
cd "$1"
if [ "$2" = "rec" ]; then OUT="$1/loto3d.rec.js"; REC=true; else OUT="$HERE/../loto3d.js"; REC=false; fi
npx esbuild loto3d.src.js --bundle --minify --format=esm --target=es2019 --legal-comments=eof --define:__XD_REC__=$REC --outfile="$OUT"
