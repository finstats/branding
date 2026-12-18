#!/bin/sh
# Renders every logo's PNGs from its SVG with resvg: assets/svg/<project>-<form>.svg becomes
# assets/png/<project>-<form>-<size>.png at each size below. A wordmark is wider than it is tall, so its size is its
# height: assets/png/<project>-wordmark-<ground>-<height>.png. The SVGs are the masters; a PNG is only ever
# rendered from one, never edited. Run it after changing an SVG, then copy the SVGs into the repositories that keep them.
#
#   tools/render-png.sh           every project
#   tools/render-png.sh finui     one project
#   tools/render-png.sh --check   renders into a temporary folder and fails if a PNG here differs from its SVG
set -eu

SIZES="16 32 48 64 128 180 192 256 512 1024"
FORMS="logo mark-light mark-dark"
WORDMARKS="wordmark-light wordmark-dark"
HEIGHTS="32 64 128 256 512"
root=$(dirname "$0")/..
check=false
if [ "${1:-}" = "--check" ]; then check=true; shift; fi
projects=${1:-"finstats finui finmotion docs qa"}

command -v resvg >/dev/null || { echo "resvg is not installed (https://github.com/linebender/resvg)" >&2; exit 1; }
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

status=0
# render <svg> <png name> <resvg size flags...>: into assets/png/, or with --check into a temporary folder to compare.
render() {
  svg=$1 name=$2; shift 2
  [ -f "$svg" ] || { echo "no ${svg#"$root/"}" >&2; exit 1; }
  if $check; then
    resvg "$@" "$svg" "$tmp/$name"
    cmp -s "$tmp/$name" "$root/assets/png/$name" || { echo "differs: assets/png/$name" >&2; status=1; }
  else
    resvg "$@" "$svg" "$root/assets/png/$name"
  fi
}
for p in $projects; do
  for form in $FORMS; do
    for size in $SIZES; do render "$root/assets/svg/$p-$form.svg" "$p-$form-$size.png" -w "$size" -h "$size"; done
  done
  for form in $WORDMARKS; do
    for height in $HEIGHTS; do render "$root/assets/svg/$p-$form.svg" "$p-$form-$height.png" -h "$height"; done
  done
done
exit $status
