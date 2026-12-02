#!/usr/bin/env bash
# Rebuild, check and compress every SN-24 model.
# Needs: Python 3 + NumPy, and Node.js (npx downloads @gltf-transform/cli on first use).
set -euo pipefail
cd "$(dirname "$0")/../.."
GT="${GLTF_TRANSFORM:-npx --yes @gltf-transform/cli@4}"
rm -f docs/sn24/assets/sn24-w*.glb sn24/build/*.glb
mkdir -p sn24/build
python3 sn24/scripts/build_sanitary.py --all-variants > /dev/null
python3 sn24/scripts/check_models.py
for f in docs/sn24/assets/sn24-w*.glb; do
  name=$(basename "$f"); mv "$f" "sn24/build/$name"
  $GT weld "sn24/build/$name" "sn24/build/welded-$name" > /dev/null
  $GT meshopt "sn24/build/welded-$name" "docs/sn24/assets/$name" > /dev/null
  rm "sn24/build/welded-$name"
done
rm -f docs/sn24/assets/sanitary-variants.json
ls -la docs/sn24/assets/sn24-w*.glb
