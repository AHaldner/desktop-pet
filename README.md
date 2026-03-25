# 🐢 Desktop Pet

Keep a small GIF-based companion on your desktop.

Desktop Pet is a lightweight Electron app that opens a transparent, always-on-top pet window. You can drag it anywhere on screen, swap the pet from a local GIF or remote URL, and keep that choice between launches.

## Features

- Transparent, frameless pet window that stays on top
- Drag-to-move interaction directly on the pet
- Settings flow for local GIF files and remote GIF URLs
- Preview before applying a new pet
- Saved pet selection across app restarts
- Simple macOS release packaging with `electron-builder`

## Requirements

You need the following tools installed:

- `bun`
- `node`

The development app is Electron-based. The bundled release configuration in this repo currently targets macOS.

## Installation

```bash
bun install
```

## Quick Start

Start the app in development mode:

```bash
bun run start
```

This command builds the project and launches Electron.

## How To Use

1. Launch the app.
2. Drag the pet to move it around your desktop.
3. Hover the pet and click the gear button, or right-click the pet, to open the menu.
4. Open **Settings**.
5. Choose one of these input methods:
   - **Local File**: browse for a GIF or drag one into the drop zone
   - **Remote URL**: paste a direct URL to a GIF file
6. Click **Apply** to update the pet.

The selected GIF is stored in local app storage and reloaded the next time the app starts.

## Scripts

| Command | Description |
| --- | --- |
| `bun run start` | Build the app and launch Electron |
| `bun run build` | Bundle TypeScript files and copy HTML into `dist/` |
| `bun run release` | Build and package a macOS release into `release/` |
| `bun run format` | Format source files with Prettier |

## Project Structure

```text
src/
├── main.ts              # Electron main process
├── pet/
│   ├── pet.html         # Floating pet window markup
│   └── pet.ts           # Dragging, menu, and GIF loading logic
└── settings/
    ├── settings.html    # Settings window UI
    └── settings.ts      # Local file and remote URL handlers
build.mjs                # esbuild entry point
assets/                  # App icons
```

## Development Notes

- The pet window is transparent, frameless, and excluded from the taskbar.
- The last selected GIF path or URL is stored with `localStorage` in the renderer.
- Local GIFs are loaded from the filesystem with a `file://` URL.
- Remote pets must be direct image URLs that the browser can load successfully.

## Troubleshooting

### The remote GIF does not load

Make sure the URL points directly to a GIF file, not to a web page that contains a GIF.

### The Apply button stays disabled for a URL

Wait for the preview check to finish. The app validates the image before enabling **Apply**.

### The packaged release is not created

The release command depends on the macOS Electron Builder configuration in `package.json`. If you want Windows or Linux packages, add build targets for those platforms first.

## Contributing

Small improvements are easy to make:

1. Install dependencies with `bun install`.
2. Run the app with `bun run start`.
3. Make your changes.
4. Format the source with `bun run format`.

## License

MIT. See `LICENSE` for the full text.
