import { ipcRenderer, webUtils } from 'electron';

const fileInput = document.querySelector<HTMLInputElement>('#gif-input')!;
const chooseBtn = document.querySelector<HTMLButtonElement>('#choose-btn')!;
const applyLocal = document.querySelector<HTMLButtonElement>('#apply-local')!;
const previewLocal =
    document.querySelector<HTMLImageElement>('#preview-local')!;
const localLabel = document.querySelector<HTMLDivElement>('#local-label')!;
const dropZone = document.querySelector<HTMLDivElement>('#drop-zone')!;

const urlInput = document.querySelector<HTMLInputElement>('#url-input')!;
const applyUrl = document.querySelector<HTMLButtonElement>('#apply-url')!;
const previewUrl = document.querySelector<HTMLImageElement>('#preview-url')!;
const urlStatus = document.querySelector<HTMLSpanElement>('#url-status')!;
const urlError = document.querySelector<HTMLDivElement>('#url-error')!;

const tabBtns = document.querySelectorAll<HTMLButtonElement>('.tab-btn');
const localPanel = document.querySelector<HTMLDivElement>('#local-panel')!;
const urlPanel = document.querySelector<HTMLDivElement>('#url-panel')!;

tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const isUrl = btn.dataset['tab'] === 'url';
        localPanel.classList.toggle('active', !isUrl);
        urlPanel.classList.toggle('active', isUrl);
        if (isUrl) urlInput.focus();
    });
});

const setLocalPreview = (file: File): void => {
    const filePath = webUtils.getPathForFile(file);
    previewLocal.src = `file://${filePath}`;
    previewLocal.style.display = 'block';
    localLabel.textContent = file.name;
    applyLocal.disabled = false;
    applyLocal.dataset['src'] = filePath;
};

chooseBtn.addEventListener('click', () => fileInput.click());

fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) setLocalPreview(file);
});

dropZone.addEventListener('dragover', (event: DragEvent) => {
    event.preventDefault();
    dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', () =>
    dropZone.classList.remove('drag-over'),
);

dropZone.addEventListener('drop', (event: DragEvent) => {
    event.preventDefault();
    dropZone.classList.remove('drag-over');
    const file = event.dataTransfer?.files[0];
    if (file?.type === 'image/gif') setLocalPreview(file);
});

applyLocal.addEventListener('click', () => {
    const src = applyLocal.dataset['src'];
    if (src) ipcRenderer.send('change-gif', src);
});

let debounce: ReturnType<typeof setTimeout>;

const setUrlPreview = (url: string): void => {
    previewUrl.style.display = 'none';
    urlStatus.textContent = 'Loading…';
    urlError.textContent = '';
    applyUrl.disabled = true;

    const probe = new Image();

    probe.onload = () => {
        previewUrl.src = url;
        previewUrl.style.display = 'block';
        urlStatus.textContent = 'Ready';
        applyUrl.disabled = false;
        applyUrl.dataset['src'] = url;
    };

    probe.onerror = () => {
        urlStatus.textContent = 'Could not load image';
        urlError.textContent =
            'Make sure the URL points directly to a GIF file.';
    };

    probe.src = url;
};

urlInput.addEventListener('input', () => {
    clearTimeout(debounce);
    urlError.textContent = '';
    applyUrl.disabled = true;

    const val = urlInput.value.trim();
    if (!val) {
        urlStatus.textContent = 'Enter a GIF URL above';
        previewUrl.style.display = 'none';
        return;
    }

    debounce = setTimeout(() => setUrlPreview(val), 600);
});

applyUrl.addEventListener('click', () => {
    const src = applyUrl.dataset['src'];
    if (src) ipcRenderer.send('change-gif', src);
});
