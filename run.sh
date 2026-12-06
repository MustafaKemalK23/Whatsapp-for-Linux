#!/usr/bin/env bash
# WhatsApp Masaüstü Uygulaması (Chromium Engine)

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

echo "WhatsApp Masaüstü Uygulaması (Chromium Engine) Başlatılıyor..."
exec "$DIR/electron_runtime/electron" "$DIR/app/" "$@"
