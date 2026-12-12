#!/bin/bash
# Downloads the AAI traffic files listed in files_still_needed.csv, one at a time, after the site's form was submitted.
D="$HOME/nldsl-digitwin/data-sources/downloads/aai-traffic"; L="$HOME/nldsl-digitwin/tools/scratch-aai-traffic/files_still_needed.csv"; LOG="$HOME/nldsl-digitwin/tools/scratch-aai-traffic/fetch_log.csv"
mkdir -p "$D"; echo "url,http,bytes,type" > "$LOG"
tail -n +2 "$L" | awk -F, '{print $NF}' | tr -d '\r' | while read -r u; do
  [ -z "$u" ] && continue; f="$D/$(basename "$u")"
  if [ -s "$f" ] && file -b "$f" | grep -q PDF; then echo "$u,cached,$(wc -c <"$f" | tr -d ' '),PDF" >> "$LOG"; continue; fi
  code=$(curl -sS -L -m 300 --retry 2 --retry-delay 10 -A "Mozilla/5.0" -o "$f" -w "%{http_code}" "$u" 2>/dev/null)
  t=$(file -b "$f" 2>/dev/null | cut -c1-20); echo "$u,$code,$(wc -c <"$f" 2>/dev/null | tr -d ' '),$t" >> "$LOG"
  sleep 2
done
echo DONE >> "$LOG"
