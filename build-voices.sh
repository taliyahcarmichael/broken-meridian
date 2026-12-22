#!/bin/bash
# Run from repository root before packaging public/ for Pages.
set -eu
src=${1:-$(mktemp -d)}
dir=public/kokoro
mkdir -p "$dir"
test -e "$src/model.onnx" || curl -fLsS https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/onnx/model_quantized.onnx -o "$src/model.onnx"
echo "fbae9257e1e05ffc727e951ef9b9c98418e6d79f1c9b6b13bd59f5c9028a1478  $src/model.onnx" | sha256sum -c -
split -b 20000000 -d "$src/model.onnx" "$dir/model-"
test -d "$src/node_modules" || npm install --prefix "$src" --ignore-scripts kokoro-js@1.2.1 onnxruntime-web@1.20.1 phonemizer@1.2.1 @breezystack/lamejs@1.2.7
deps="$src/node_modules"
cp "$deps"/onnxruntime-web/dist/{ort.wasm.min.mjs,ort-wasm-simd-threaded.mjs,ort-wasm-simd-threaded.wasm} "$dir"
cp "$deps"/kokoro-js/voices/[ab]*.bin "$deps"/phonemizer/dist/phonemizer.js "$deps"/@breezystack/lamejs/dist/lamejs.js "$dir"
for lib in phonemizer @breezystack/lamejs kokoro-js; do cp "$deps/$lib/LICENSE" "$dir/${lib##*/}-license.txt"; done
curl -fsSL https://raw.githubusercontent.com/microsoft/onnxruntime/v1.20.1/LICENSE -o "$dir/ort-license.txt"
