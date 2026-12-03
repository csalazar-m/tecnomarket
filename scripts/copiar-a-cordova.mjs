/**
 * Copia el build de React (dist/) a la carpeta www/ del proyecto Cordova.
 * Se ejecuta con: npm run build:cordova
 */
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const origen = resolve(raiz, 'dist');
const destino = resolve(raiz, 'cordova', 'www');

if (!existsSync(origen)) {
  console.error('No existe dist/. Ejecuta primero "npm run build".');
  process.exit(1);
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(destino, { recursive: true });
cpSync(origen, destino, { recursive: true });
writeFileSync(resolve(destino, '.gitkeep'), '');

console.log('✔ Build copiado a cordova/www');
