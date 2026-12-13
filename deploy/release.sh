#!/usr/bin/env bash
set -euo pipefail

commit=${1:?Pass a full Git commit SHA}
[[ $commit =~ ^[0-9a-f]{40}$ ]] || exit 2
base=/var/www/eng-arabuli
release="$base/releases/$commit"
umask 022
install -d -m 0755 "$base/releases"

if [[ ! -d "$release" ]]; then
    stage=$(mktemp -d "$base/releases/.stage.XXXXXX")
    curl -fsS --max-time 60 "https://codeload.github.com/ArabuliGZ/eng-arabuli/tar.gz/$commit" \
        | tar --no-same-owner --no-same-permissions -xz -C "$stage" --strip-components=1 "eng-arabuli-$commit/web"
    chmod 0755 "$stage"
    mv -T "$stage" "$release"
fi

for file in index.html app.js grammar.js style.css book.svg; do
    test -s "$release/web/$file"
done
ln -s "$release/web" "$base/.current-$$"
mv -Tf "$base/.current-$$" "$base/current"
readlink "$base/current"
