import { app, BrowserWindow, ipcMain, Menu, screen } from 'electron';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

let petWindow: BrowserWindow | null = null;
let settingsWindow: BrowserWindow | null = null;

const createPetWindow = (): void => {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;

    petWindow = new BrowserWindow({
        width: 130,
        height: 130,
        x: width - 160,
        y: height - 160,
        transparent: true,
        frame: false,
        alwaysOnTop: true,
        resizable: false,
        skipTaskbar: true,
        hasShadow: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    petWindow.loadFile(join(__dirname, 'pet/pet.html'));
};

const createSettingsWindow = (): void => {
    if (settingsWindow) {
        settingsWindow.focus();
        return;
    }

    settingsWindow = new BrowserWindow({
        width: 400,
        height: 380,
        title: 'Pet Settings',
        resizable: false,
        minimizable: false,
        maximizable: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    });

    settingsWindow.setMenuBarVisibility(false);
    settingsWindow.loadFile(join(__dirname, 'settings/settings.html'));

    settingsWindow.on('closed', () => {
        settingsWindow = null;
    });
};

app.whenReady().then(() => {
    if (!app.isPackaged) {
        app.dock?.setIcon(join(__dirname, '../assets/icon.png'));
    }

    createPetWindow();

    ipcMain.on('show-context-menu', () => {
        const menu = Menu.buildFromTemplate([
            { label: 'Settings', click: () => createSettingsWindow() },
            { type: 'separator' },
            { label: 'Quit', click: () => app.quit() },
        ]);
        menu.popup({ window: petWindow ?? undefined });
    });
});

ipcMain.on(
    'move-window',
    (_event, { deltaX, deltaY }: { deltaX: number; deltaY: number }) => {
        const [x, y] = petWindow!.getPosition();
        petWindow!.setPosition(x + deltaX, y + deltaY);
    },
);

ipcMain.on('change-gif', (_event, filePath: string) => {
    petWindow?.webContents.send('update-gif', filePath);
    settingsWindow?.close();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
