const { app, BrowserWindow, shell, session } = require('electron');
const path = require('path');

let mainWindow;

// Disable hardware acceleration issues if any, keep native performance
app.commandLine.appendSwitch('ignore-certificate-errors');
app.commandLine.appendSwitch('allow-insecure-localhost');

app.whenReady().then(() => {
    // Official Desktop Chrome User-Agent
    const customUserAgent = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36";
    session.defaultSession.setUserAgent(customUserAgent);

    // Auto-grant Microphone, Camera, Notification permissions for Calling
    session.defaultSession.setPermissionRequestHandler((webContents, permission, callback) => {
        callback(true);
    });

    // Create Compact Clean Window
    const iconPath = path.join(__dirname, '..', 'whatsapplogo.png');
    mainWindow = new BrowserWindow({
        width: 1050,
        height: 720,
        title: "WhatsApp",
        icon: iconPath,
        autoHideMenuBar: true,
        useContentSize: true,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: false,
            webSecurity: true
        }
    });

    // Remove menu bar completely
    mainWindow.setMenu(null);

    // External link handler (Open non-WhatsApp links in system browser)
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (!url.includes('whatsapp.com') && !url.includes('whatsapp.net')) {
            shell.openExternal(url);
            return { action: 'deny' };
        }
        return { action: 'allow' };
    });

    // Load WhatsApp Web
    mainWindow.loadURL('https://web.whatsapp.com');

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
});

app.on('window-all-closed', () => {
    app.quit();
});
