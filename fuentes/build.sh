#!/bin/sh
# Requiere: npm i three@0.170.0 esbuild (en una carpeta temporal). Uso: build.sh <carpeta con node_modules>
set -e
cp "$(dirname "$0")/loto3d.src.js" "$1/"
cd "$1" && npx esbuild loto3d.src.js --bundle --minify --format=esm --target=es2019 --legal-comments=eof --outfile="$OLDPWD/$(dirname "$0")/../loto3d.js"
