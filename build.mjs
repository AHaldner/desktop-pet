import { build } from 'esbuild';
import { copyFile, mkdir } from 'fs/promises';

await mkdir('dist/pet', { recursive: true });
await mkdir('dist/settings', { recursive: true });

await build({
    entryPoints: ['src/main.ts'],
    outfile: 'dist/main.js',
    platform: 'node',
    format: 'esm',
    bundle: true,
    external: ['electron'],
});

await build({
    entryPoints: ['src/pet/pet.ts'],
    outfile: 'dist/pet/pet.js',
    platform: 'node',
    format: 'cjs',
    bundle: true,
    external: ['electron'],
});

await build({
    entryPoints: ['src/settings/settings.ts'],
    outfile: 'dist/settings/settings.js',
    platform: 'node',
    format: 'cjs',
    bundle: true,
    external: ['electron'],
});

await copyFile('src/pet/pet.html', 'dist/pet/pet.html');
await copyFile('src/settings/settings.html', 'dist/settings/settings.html');

console.log('Build complete ✓');
