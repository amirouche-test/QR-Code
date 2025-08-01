const { app, BrowserWindow } = require('electron');
const path = require('path');                        // ✅ ajouter ça
const remoteMain = require('@electron/remote/main');  // ✅ ajouter ça

function createWindow() {
  const win = new BrowserWindow({
    width: 600,
    height: 720,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  remoteMain.initialize();             // ✅ initialiser remote
  remoteMain.enable(win.webContents);  // ✅ activer remote pour cette fenêtre

  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
