#!/bin/zsh
# Build the air cargo models to public/models/*.glb, one at a time. Usage: ./build-air.sh [name ...]
set -e
cd "${0:A:h}"
OUT=../public/models
names=($@); [[ ${#names} -eq 0 ]] && names=(air-terminal air-pallet air-freighter air-tug)
for n in $names; do
  echo "== $n"
  npx -y sculta-3d@0.4.7 eval --strict --scene --out $OUT/$n.glb $n.sculta | grep -E "OK|ERR|WARN|NM=[1-9]|WT=[^o]" | cut -c1-300
done
