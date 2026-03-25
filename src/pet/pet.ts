import { ipcRenderer } from 'electron';

const spriteEl = document.querySelector<HTMLImageElement>('#sprite')!;

const loadGif = (src: string): void => {
    const isRemote = src.startsWith('http://') || src.startsWith('https://');
    spriteEl.src = isRemote ? src : `file://${src}`;
    localStorage.setItem('gifSrc', src);
};

const savedSrc = localStorage.getItem('gifSrc');
if (savedSrc) loadGif(savedSrc);

let dragging = false;
let lastX = 0;
let lastY = 0;

document
    .querySelector<HTMLDivElement>('#container')!
    .addEventListener('mousedown', (event: MouseEvent) => {
        if ((event.target as HTMLElement).id === 'gear-btn') return;
        if (event.button !== 0) return;
        dragging = true;
        lastX = event.screenX;
        lastY = event.screenY;
    });

window.addEventListener('mousemove', (event: MouseEvent) => {
    if (!dragging) return;
    const deltaX = event.screenX - lastX;
    const deltaY = event.screenY - lastY;
    ipcRenderer.send('move-window', { deltaX, deltaY });
    lastX = event.screenX;
    lastY = event.screenY;
});

window.addEventListener('mouseup', () => {
    dragging = false;
});

document
    .querySelector<HTMLButtonElement>('#gear-btn')!
    .addEventListener('click', (event: MouseEvent) => {
        event.stopPropagation();
        ipcRenderer.send('show-context-menu');
    });

window.addEventListener('contextmenu', () => {
    ipcRenderer.send('show-context-menu');
});

ipcRenderer.on('update-gif', (_event, src: string) => {
    loadGif(src);
});
