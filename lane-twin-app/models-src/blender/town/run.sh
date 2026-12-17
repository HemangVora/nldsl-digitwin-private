#!/bin/sh
# ./run.sh veh_lorry.py [more.py ...]   builds each GLB and its preview, one Blender at a time.
cd "$(dirname "$0")" || exit 1
until mkdir /tmp/lane-blender.lock 2>/dev/null; do sleep 3; done
trap 'rmdir /tmp/lane-blender.lock' EXIT INT TERM
for f in "$@"; do
  /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P "$f" 2>&1 | grep -E "Error|error|Traceback|File \"|^OK|Warning: bool" 
done
python3 check.py
