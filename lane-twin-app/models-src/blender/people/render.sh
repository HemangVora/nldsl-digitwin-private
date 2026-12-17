#!/bin/sh
set -eu
cd "$(dirname "$0")/../../.."
until mkdir /tmp/lane-blender.lock 2>/dev/null; do sleep 3; done
trap 'rmdir /tmp/lane-blender.lock' EXIT
trap 'exit 1' INT TERM HUP
/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python-exit-code 1 -P models-src/blender/people/worker.py -- "$@"
