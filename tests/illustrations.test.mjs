import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
test('14 imágenes WebP locales, válidas y no vacías',()=>{
 const files=readdirSync(new URL('src/assets/photos/',root));assert.equal(files.length,14);
 for(const file of files){assert.match(file,/\.webp$/);const b=readFileSync(new URL('src/assets/photos/'+file,root));assert.equal(b.subarray(0,4).toString(),'RIFF');assert.equal(b.subarray(8,12).toString(),'WEBP');assert.ok(b.length>1000);}
});
test('cada imagen importada por el lector existe y no usa una URL externa',()=>{
 const src=read('src/components/IllustratedPages.tsx');const files=[...src.matchAll(/from '\.\.\/assets\/photos\/([^']+\.webp)'/g)].map(m=>m[1]);assert.equal(new Set(files).size,14);for(const file of files)assert.ok(readFileSync(new URL('src/assets/photos/'+file,root)).length>1000);assert.ok(!/https?:\/\//.test(src));
});
test('Vite ignora los archivos temporales de Tauri y conserva el puerto de desarrollo',()=>{const v=read('vite.config.ts');assert.ok(v.includes('**/src-tauri/**'));assert.ok(v.includes('1420'));assert.equal(JSON.parse(read('src-tauri/tauri.conf.json')).build.devUrl,'http://127.0.0.1:1420');});
test('el libro usa hojas de dos caras y desactiva el giro con movimiento reducido',()=>{const ts=read('src/components/PhysicalBook.tsx'),css=read('src/style.css');assert.ok(ts.includes('visualClone'));assert.ok(ts.includes('prefers-reduced-motion'));assert.ok(css.includes('folio-forward'));assert.ok(css.includes('.folio-face.back'));assert.ok(css.includes('backface-visibility:hidden'));});

test('las 196 páginas tienen una foto asignada y Nexo conserva seis consultas por capítulo',()=>{
 const src=read('src/components/IllustratedPages.tsx');const block=src.match(/const sequences:PhotoName\[\]\[\]=\[([\s\S]+?)\n\];/)[1];const rows=[...block.matchAll(/\[([^\]]+)\]/g)];assert.equal(rows.length,7);const keys=[...src.matchAll(/const photos=\{([^}]+)\}/g)][0][1].split(',');for(const row of rows){const values=[...row[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);assert.equal(values.length,28);assert.ok(values.every(v=>keys.includes(v)));}
 const guide=read('src/components/PhysicalBook.tsx').split('const guide=[')[1].split('\n];')[0];const lines=guide.trim().split('\n');assert.equal(lines.length,7);for(const line of lines)assert.equal((line.match(/¿/g)||[]).length,6);
});
