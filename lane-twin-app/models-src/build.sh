#!/bin/zsh
# Build every .sculta source to public/models/*.glb. Usage: ./build.sh [name ...]
set -e
cd "${0:A:h}"
OUT=../public/models; mkdir -p $OUT
SC=(npx -y sculta-3d@0.4.7)
names=($@); [[ ${#names} -eq 0 ]] && names=(cold-store potato-bag potato-bag-stack compressor truck-reefer truck-tarpaulin jedisense-node vaccine-room)
for n in $names; do
  src=$n.sculta; tmp=$(mktemp)
  # truck variants share one chassis and cab
  if [[ $n == truck-* ]]; then cat truck-common.sculta $src > $tmp; else cat $src > $tmp; fi
  echo "== $n"; $SC eval --strict --scene --out $OUT/$n.glb - < $tmp | grep -E "OK|ERR|WARN|NM=[1-9]|WT=[^o]" | cut -c1-300
  rm -f $tmp
done
