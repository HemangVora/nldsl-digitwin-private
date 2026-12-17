#!/bin/zsh
# Build the vaccine store, its carton stack, the van and the walk map, one after the other. Usage: ./build-vaccine.sh [name ...]
set -e
cd "${0:A:h}"
OUT=../public/models; mkdir -p $OUT
names=($@); [[ ${#names} -eq 0 ]] && names=(vaccine-carton-stack van vaccine-store)
for n in $names; do
  echo "== $n"; npx -y sculta-3d@0.4.7 eval --strict --scene --out $OUT/$n.glb - < $n.sculta | grep -E "OK|ERR|WARN|NM=[1-9]|WT=[^o]" | cut -c1-300
done
[[ " $names " == *" vaccine-store "* ]] && python3 vaccine-store.nav.py
