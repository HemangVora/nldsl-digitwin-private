#!/bin/bash
# Usage: nav.sh <session-name> <url> [max-wait-seconds, default 60]
# Opens <url> in this session's own tab and waits for slow pages. Prints the load state.
# The browser's own page-load limit is 15 s; slow sites print "timed out" but keep loading, so this polls.
cd "$HOME/nldsl-digitwin" || exit 1
B="$HOME/.claude/skills/gstack/browse/dist/browse"
export BROWSE_SESSION="$1"; URL="$2"; MAX="${3:-60}"
echo "GOTO: $($B goto "$URL" 2>&1 | tail -1 | cut -c1-200)"
t=0; r=""
while [ "$t" -lt "$MAX" ]; do
  r=$($B js "location.href+' | '+document.readyState+' | chars='+(document.body?document.body.innerText.length:-1)+' | title='+document.title" 2>&1 | tail -1)
  case "$r" in *"| complete |"*) break;; *"| interactive |"*) [ "$t" -ge 10 ] && break;; esac
  sleep 5; t=$((t+5))
done
echo "STATE: $r"
