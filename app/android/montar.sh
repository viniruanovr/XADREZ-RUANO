#!/bin/bash
# Monta o APK com o jogo de dist/ dentro. Usa só pacotes livres do Ubuntu:
#   apt install aapt apksigner zipalign dalvik-exchange android-framework-res   (e um JDK)
# ANDROID_JAR = android.jar (ou android-all do Robolectric) · CHAVE, SENHA = chave de assinatura (nunca no Git; sem a mesma chave o tablet não aceita atualizar)
set -e; cd "$(dirname "$0")"; : "${ANDROID_JAR:?}" "${CHAVE:?}" "${SENHA:?}"; S=${1:-/tmp/xadrezim.apk}; T=$(mktemp -d)
mkdir -p "$T/assets/jogo" "$T/cls"; cp -r ../dist/. "$T/assets/jogo/"; rm -rf "$T"/assets/jogo/{sw.js,troca.js,registerSW.js,android} "$T"/assets/jogo/workbox-*.js
javac -nowarn --release 8 -cp "$ANDROID_JAR" -d "$T/cls" java/br/com/xadrezim/jogo/*.java 2>&1 | grep -v "^warning\|^Picked\|JAVA_TOOL\|^Note\|warnings$" || true
(cd "$T/cls" && dalvik-exchange --dex --min-sdk-version=24 --output="$T/classes.dex" .)
aapt package -f -M AndroidManifest.xml -S res -A "$T/assets" -I "${FRAMEWORK:-/usr/share/android-framework-res/framework-res.apk}" -0 glb -0 webp --min-sdk-version 24 --target-sdk-version 34 --version-code "$(date +%y%m%d%H)" --version-name "$(date +%y.%m.%d)" -F "$T/a.apk"
(cd "$T" && aapt add a.apk classes.dex >/dev/null); zipalign -f 4 "$T/a.apk" "$T/b.apk"
apksigner sign --ks "$CHAVE" --ks-pass env:SENHA --min-sdk-version 24 --out "$S" "$T/b.apk"; rm -rf "$T"; ls -la "$S"
