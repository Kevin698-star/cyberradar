import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPages} from '../src/lib/book.ts';
const modules=JSON.parse(readFileSync(new URL('../src/data/modules.json',import.meta.url),'utf8'));
test('cada capítulo contiene apertura, lectura íntegra y cierre',()=>{
 for(const m of modules){
  const pages=createPages(m);
  assert.equal(pages[0].kind,'opening');
  assert.equal(pages.at(-1).kind,'end');
  assert.ok(pages.length>=3);
  for(const line of m.content){
   assert.ok(pages.some(p=>p.paragraphs.includes(line)||`${p.title} — ${p.paragraphs[0]}`===line),`Se perdió contenido en módulo ${m.id}: ${line}`);
  }
 }
});
test('el capítulo de canales añade SMS/MMS como página independiente',()=>{
 const p=createPages(modules[2]);assert.equal(p.filter(x=>x.title==='SMS / MMS').length,1);
});
test('148 páginas complementarias: todos los capítulos amplían conceptos y consejos',()=>{
 let n=0;
 for(const m of modules){const extra=createPages(m).filter(x=>x.kind==='extension');assert.ok(extra.length>=5);n+=extra.length;for(const p of extra){assert.ok(p.title&&p.paragraphs.length>=2&&p.tip);}}
 assert.equal(n,148);
});

test('28 páginas por capítulo, 196 en total, títulos no repetidos en las ampliaciones',()=>{
 const all=[];
 for(const m of modules){const pages=createPages(m);assert.equal(pages.length,28);const ext=pages.filter(p=>p.kind==='extension');for(const p of ext){assert.ok(p.paragraphs.every(x=>x.length>=75));assert.ok(p.tip.length>=15);all.push(p.title);}}
 assert.equal(all.length,148);assert.equal(new Set(all).size,all.length);
});
