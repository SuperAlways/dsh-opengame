#!/usr/bin/env bash
# Linux, Node.js 22, Java 17, curl, Python 3 and unzip.
set -euo pipefail
cd "$(dirname "$0")/.."
destination="${1:?Supply an output path for the unsigned HAP}"
destination="$(realpath -m "$destination")"
work="$(mktemp -d "${RUNNER_TEMP:-/tmp}/opengame.XXXXXXXX")"
echo "Building OpenGame in $work"
export OHOS_BASE_SDK_HOME="$work/sdk"
export HVIGOR_USER_HOME="$work/home"
sdk="$OHOS_BASE_SDK_HOME/26.0.0"
mkdir -p "$sdk" "$work/distribution"

fetch() {
  curl --fail --silent --show-error --location --proto '=https' --retry 2 --connect-timeout 30 --output "$2" "$1"
}

archive=ohos-sdk-windows_linux-public.tar.gz
mirror=https://github.com/openharmony-rs/ohos-sdk/releases/download/v7.0
echo 'Fetching OpenHarmony 7.0 (API 26)'
if fetch "$mirror/$archive.aa" "$work/first" && fetch "$mirror/$archive.ab" "$work/second"; then
  cat "$work/second" >> "$work/first"
  unlink "$work/second"
else
  fetch "https://repo.huaweicloud.com/openharmony/os/7.0-Release/$archive" "$work/first"
fi
echo "130a438cbcddd46a2a5b09ee9925339cddf4cca99223329b860f96a5c72f338f  $work/first" | sha256sum -c -
tar -xf "$work/first" -C "$work/distribution" --wildcards --no-anchored 'linux/*.zip'
unlink "$work/first"
linux=$(find "$work/distribution" -type d -name linux -print -quit)
test -d "$linux"
for part in ets js native toolchains; do
  unzip -q "$linux/$part"-linux-*.zip -d "$sdk"
  test -f "$sdk/$part/oh-uni-package.json"
done

# The public Linux SDK omits the graphical previewer. Hvigor still looks up
# its component descriptor when building a headless release.
python3 - "$sdk" <<'PY'
import json, pathlib, sys
root = pathlib.Path(sys.argv[1])
descriptor = json.loads((root/'ets/oh-uni-package.json').read_text())
descriptor.update(displayName='Previewer',path='previewer')
(root/'previewer').mkdir()
(root/'previewer/oh-uni-package.json').write_text(json.dumps(descriptor))
PY

node ohos/prepare.mjs "$work/app" "$OHOS_BASE_SDK_HOME"
cd "$work/app"
install_tool() {
  local name="$1" digest="$2" out="node_modules/@ohos/$1"
  fetch "https://repo.harmonyos.com/npm/@ohos/$name/-/@ohos/$name-6.26.9.tgz" "$work/$name.tgz"
  echo "$digest  $work/$name.tgz" | sha512sum -c -
  mkdir -p "$out"
  tar -xzf "$work/$name.tgz" -C "$out" --strip-components=1
}
install_tool hvigor 0b6579ffc2b7358c0c59ec3008a6e743722a616e32a714a1ab9a6899a0b48be80031809359df1f1010ad5e85d11014e36d31e30ce97acd06783520fd25d19837
install_tool hvigor-ohos-plugin 54b84b5f857fd53376fbaabe358ba8bb0fafac786813306de25e391da048bddc9406a249a18505e4354daeeb360b798c521cc7d589ebe86b24c709336f064853
node --max-old-space-size=2048 node_modules/@ohos/hvigor/bin/hvigor.js \
  --mode module -p product=default -p module=entry@default -p buildMode=release \
  assembleHap --no-daemon --no-parallel --no-incremental
hap=entry/build/default/outputs/default/entry-default-unsigned.hap
unzip -tq "$hap"
cp "$hap" "$destination"
