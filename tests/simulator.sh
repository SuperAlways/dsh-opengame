#!/usr/bin/env bash
# Run only in an ephemeral CI VM with a fresh generated Flutter project.
set -euo pipefail
test "${GITHUB_ACTIONS:-}" = true
screens="$RUNNER_TEMP/screens"
mkdir -p "$screens"
cd "$RUNNER_TEMP/app"
app=io.github.superalways.opengame

case "$1" in
ios)
  flutter build ios --simulator --debug
  device=$(xcrun simctl list devices available -j | python3 -c '
import sys,json
devices=json.load(sys.stdin)["devices"]
iphones=[d for runtime in devices.values() for d in runtime if d["name"].startswith("iPhone")]
print(iphones[-1]["udid"])')
  xcrun simctl bootstatus "$device" -b
  xcrun simctl install "$device" build/ios/iphonesimulator/Runner.app
  xcrun simctl launch "$device" "$app"
  sleep 25
  xcrun simctl io "$device" screenshot "$screens/ios-home.png"
  xcrun simctl terminate "$device" "$app"
  xcrun simctl launch "$device" "$app"
  sleep 12
  xcrun simctl io "$device" screenshot "$screens/ios-reopen.png"
  xcrun simctl terminate "$device" "$app"
  ;;
android)
  export PATH="$ANDROID_HOME/cmdline-tools/latest/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
  if ! command -v sdkmanager >/dev/null; then
    tools=$(find -L "$ANDROID_HOME/cmdline-tools" -name sdkmanager -type f -print -quit)
    test -n "$tools"
    export PATH="$(dirname "$tools"):$PATH"
  fi
  command -v sdkmanager avdmanager adb
  flutter config --jdk-dir="$JAVA_HOME"
  avd='system-images;android-35;google_apis;x86_64'
  sdkmanager --install emulator "$avd" > "$RUNNER_TEMP/sdk.log" || { tail -20 "$RUNNER_TEMP/sdk.log"; exit 1; }
  echo no | avdmanager create avd --name game --package "$avd" --device pixel_6
  if [[ ! -w /dev/kvm ]]; then
    sudo chgrp "$(id -gn)" /dev/kvm
    sudo chmod g+rw /dev/kvm
  fi
  flutter build apk --debug --target-platform android-x64
  "$ANDROID_HOME/emulator/emulator" -avd game -no-snapshot -no-window -no-audio \
     -gpu swiftshader_indirect -no-boot-anim -no-metrics > "$RUNNER_TEMP/avd.log" 2>&1 &
  emulator_pid=$!
  trap 'adb emu kill || true' EXIT
  for attempt in {1..120}; do
    if ! kill -0 "$emulator_pid"; then tail -40 "$RUNNER_TEMP/avd.log"; exit 1; fi
    if [[ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d '\r')" = 1 ]]; then break; fi
    sleep 2
  done
  adb shell input keyevent KEYCODE_WAKEUP
  adb shell wm dismiss-keyguard
  adb install -t build/app/outputs/flutter-apk/app-debug.apk
  adb shell svc wifi disable
  adb shell svc data disable
  adb shell am start -W -n "$app/.MainActivity"
  sleep 20
  adb exec-out screencap -p > "$screens/android-home.png"
  adb shell pidof "$app"
  adb shell uiautomator dump /sdcard/opengame.xml
  adb exec-out cat /sdcard/opengame.xml > "$RUNNER_TEMP/window.xml"
  python3 - "$RUNNER_TEMP/window.xml" <<'PY'
import re, sys, subprocess, xml.etree.ElementTree as ET
for el in ET.parse(sys.argv[1]).iter():
    if any('开始试玩' in el.get(k,'') for k in ['text','content-desc']):
        l,t,r,b=map(int,re.findall(r'\d+',el.get('bounds')))
        subprocess.run(['adb','shell','input','tap',str((l+r)//2),str((t+b)//2)],check=True)
        break
else:
    print('No play action in the accessibility tree. Review the captured screen.')
PY
  sleep 8
  adb exec-out screencap -p > "$screens/android-play.png"
  adb shell am force-stop "$app"
  adb shell am start -W -n "$app/.MainActivity"
  sleep 12
  adb exec-out screencap -p > "$screens/android-reopen.png"
  adb shell pidof "$app"
  ;;
*) exit 2 ;;
esac
