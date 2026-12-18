#!/bin/sh
# Builds the guidelines into _site/ (git-ignored) with FinUI from ../finui (or FINUI_DIR), then serves them on this
# machine: http://localhost:8097/ (or PORT=… tools/serve.sh). Run it again after a change. The bundler comes from
# node_modules/: npm ci once first.
set -eu
root=$(dirname "$0")/..
[ -d "$root/node_modules/esbuild" ] || { echo "run npm ci first: the site is bundled with esbuild" >&2; exit 1; }
node "$root/tools/build-site.mjs" "$root/_site" --mockups
exec python3 -m http.server "${PORT:-8097}" --bind 127.0.0.1 --directory "$root/_site"
