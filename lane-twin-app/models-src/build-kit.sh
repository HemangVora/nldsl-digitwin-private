#!/bin/zsh
# Build the yard kit, one model at a time. Usage: ./build-kit.sh [-p] [kit-name ...]   (-p also writes previews/<name>.png)
set -e
cd "${0:A:h}"
OUT=../public/models; mkdir -p $OUT previews
SC=(npx -y sculta-3d@0.4.7)
typeset -A shot=(   # preview views: azimuth,elevation,zoom[,target]
  kit-ramp "35,20,1.15" kit-generator "28,16,1.25 -38,20,1.25 205,18,1.25 20,10,3,1.1,1.1,0.7" kit-transformer "25,4,0.95 35,-8,2.6,0,5.6,0" kit-pole "25,5,0.95 35,-5,3.5,0,7.2,0"
  kit-forklift "40,16,1.1 215,16,1.1" kit-trolley "35,16,1.0 200,16,1.0" kit-fence "25,14,1.2" kit-gate "22,12,1.2" kit-lamp "30,4,0.95 35,-8,4,0,6,0.7"
  kit-neem "20,4,1.15 110,4,1.15 40,28,1.2 30,-4,2.6,0,4,0" kit-babul "20,4,1.15 110,4,1.15 40,28,1.2 30,-2,2.4,0,2.8,0" kit-house "28,14,1.0 210,14,1.0"
)
pics=0; [[ $1 == -p ]] && { pics=1; shift }
names=($@); [[ ${#names} -eq 0 ]] && names=(${(ko)shot})
for n in $names; do
  tmp=$(mktemp); cat kit-common.sculta $n.sculta > $tmp
  echo "== $n"; $SC eval --strict --scene --out $OUT/$n.glb - < $tmp 2>&1 | grep -E "OK|ERR|WARN|rror|NM=[1-9]|WT=[^o]" | cut -c1-400 || true
  rm -f $tmp
  [[ $pics == 1 ]] && node kit-render.mjs previews/$n.png ${SIZE:-$([[ ${#${=shot[$n]}} -eq 2 ]] && echo 1600x800 || echo 1600x1000)} $OUT/$n.glb ${=shot[$n]}
done
