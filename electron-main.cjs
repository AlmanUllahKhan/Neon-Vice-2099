const { app, BrowserWindow, nativeImage } = require('electron');
const path = require('path');

app.setName('Neon Vice 2099');

// Hardware WebGL enabled with VSync intact (smooth 60 FPS)
app.commandLine.appendSwitch('ignore-gpu-blocklist');
app.commandLine.appendSwitch('enable-gpu-rasterization');

function createWindows() {
  const iconPath = path.join(__dirname, 'assets', 'app-icon.png');

  const appIcon = nativeImage.createFromPath(iconPath);

  if (process.platform === 'darwin' && app.dock && !appIcon.isEmpty()) {
    app.dock.setIcon(appIcon);
  }

  // 1. Frameless animated startup splash window
  const splashWin = new BrowserWindow({
    width: 620,
    height: 440,
    frame: false,
    transparent: true,
    resizable: false,
    center: true,
    alwaysOnTop: true,
    backgroundColor: '#00000000',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  splashWin.loadFile(path.join(__dirname, 'splash.html'));

  // 2. Main game window (hidden until ready + splash animation finishes)
  const mainWin = new BrowserWindow({
    width: 1280,
    height: 800,
    title: 'Neon Vice 2099',
    icon: iconPath,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#04060c',
    hasShadow: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false
    }
  });

  mainWin.loadFile(path.join(__dirname, 'dist', 'index.html'));

  const minSplashMs = 2800;
  const startTime = Date.now();
  let launched = false;

  const revealMain = () => {
    if (launched) return;
    launched = true;
    const remaining = Math.max(0, minSplashMs - (Date.now() - startTime));
    setTimeout(() => {
      if (!splashWin.isDestroyed()) splashWin.close();
      if (!mainWin.isDestroyed()) {
        mainWin.show();
        mainWin.focus();
      }
    }, remaining);
  };

  mainWin.once('ready-to-show', revealMain);
}

app.whenReady().then(() => {
  createWindows();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindows();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
