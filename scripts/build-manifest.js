import { copyFileSync, mkdirSync } from 'fs';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Ensure dist directory exists
mkdirSync('dist', { recursive: true });

// Copy manifest.json to dist
copyFileSync('manifest.json', 'dist/manifest.json');

console.log('✓ Manifest copied to dist/');

