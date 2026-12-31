#!/bin/bash
# Usage: bash publish.sh "What changed"
# Gives the page a new build number (so open pages show the reload popup), then commits and pushes.
set -e
cd "$(dirname "$0")"
old=$(cat build.txt); day=$(date +%F); n=1
case "$old" in "$day"-*) n=$((10#${old##*-} + 1));; esac
new=$(printf '%s-%02d' "$day" "$n")
sed -i "s/$old/$new/g" index.html
printf '%s' "$new" > build.txt
[ "$(grep -c "$new" index.html)" = 5 ] || { echo "Build number missing from index.html"; exit 1; }
git add -A
git commit -qm "$1

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
git push -q
echo "Pushed build $new"
