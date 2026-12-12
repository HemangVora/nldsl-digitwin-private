#!/bin/bash
# Usage: fetch.sh <session-name> <file-url> <absolute-destination-path>
# Downloads one public file (PDF, XLS, CSV, ZIP). Tries the browser's own download first; if that
# fails or times out (slow sites), falls back to a plain download with a 4-minute limit.
# Prints which method worked, the HTTP code, the size and the detected file type.
cd "$HOME/nldsl-digitwin" || exit 1
B="$HOME/.claude/skills/gstack/browse/dist/browse"
export BROWSE_SESSION="$1"; URL="$2"; DEST="$3"
mkdir -p "$(dirname "$DEST")"
case "$DEST" in "$HOME/nldsl-digitwin/data-sources/downloads/"*) ;; *) echo "REFUSED: destination must be under ~/nldsl-digitwin/data-sources/downloads/"; exit 2;; esac
out=$($B download "$URL" "$DEST" 2>&1 | tail -1 | cut -c1-200)
if [ -s "$DEST" ]; then echo "METHOD: browser | $out"
else
  code=$(curl -sS -L -m 240 -A "Mozilla/5.0" -o "$DEST" -w "%{http_code} %{content_type}" "$URL" 2>&1 | tail -1)
  echo "METHOD: plain download (browser said: $out) | HTTP: $code"
fi
if [ -s "$DEST" ]; then echo "SIZE: $(wc -c < "$DEST") bytes | TYPE: $(file -b "$DEST" | cut -c1-80)"; else echo "FAILED: no file saved"; rm -f "$DEST"; fi
