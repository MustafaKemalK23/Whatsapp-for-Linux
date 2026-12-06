# WhatsApp Desktop (Linux)

A lightweight, standalone WhatsApp Web desktop application for Linux powered by Electron (Chromium Engine). It runs WhatsApp Web in a clean, distraction-free window without browser tabs or address bars.

## Features

- **Fast & Responsive:** Built on the Chromium (Blink & V8) engine for instant message delivery and smooth media handling.
- **Voice & Video Calls:** Full WebRTC support with automatic microphone, camera, and notification permissions.
- **Clean Desktop UI:** Compact `1050x720` window with no browser clutter.
- **External Links:** Non-WhatsApp links automatically open in your default system browser.

## Project Structure

- `app/` — Electron application source (`index.js`, `package.json`)
- `run.sh` — Launcher script
- `whatsapplogo.png` — Application icon
- `electron_runtime/` — Local Electron v30.0.0 runtime (excluded from Git via `.gitignore`)

## Setup & Usage

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd whatsapp
   ```

2. **Download the Electron runtime (Linux x64):**
   ```bash
   wget https://github.com/electron/electron/releases/download/v30.0.0/electron-v30.0.0-linux-x64.zip
   unzip electron-v30.0.0-linux-x64.zip -d electron_runtime
   rm electron-v30.0.0-linux-x64.zip
   chmod +x electron_runtime/electron run.sh
   ```

3. **Run the application:**
   ```bash
   ./run.sh
   ```
