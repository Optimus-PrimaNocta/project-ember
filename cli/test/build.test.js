import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {build} from '../src/build.js';
import {canRead,readCatalog} from '../src/catalog.js';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
test('development catalog validates and withholds unsafe and unreviewed instructions',async()=>{
 const entries=await readCatalog(root);
 assert.ok(entries.length>=26);
 assert.equal(canRead(entries.find(e=>e.id==='edible-plants'),'development'),false);
 assert.equal(canRead(entries.find(e=>e.id==='water-purification'),'development'),false);
 assert.equal(canRead(entries.find(e=>e.id==='contact-card'),'development'),true);
 assert.equal(canRead(entries.find(e=>e.id==='food-power-outage'),'development'),false);
 assert.equal(canRead(entries.find(e=>e.id==='energy-load-inventory'),'development'),true);
 assert.equal(new Set(entries.map(e=>e.department)).size,12);
});
test('portable builds have valid links and release omits drafts',async()=>{
 const temp=await fs.mkdtemp(path.join(os.tmpdir(),'ember-test-'));
 try{
 for(const mode of ['development','release']){
  const output=path.join(temp,mode);
  await build({output,mode});
  const manifest=JSON.parse(await fs.readFile(path.join(output,'manifest.json'),'utf8'));
  const paths=['index.html','tools.html','paths.html','about.html',...manifest.entries.map(e=>e.href)];
  for(const p of paths){
   const html=await fs.readFile(path.join(output,p),'utf8');
   for(const [,href] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^https?:\/\//.test(href)||href.startsWith('#'))continue;
    await fs.access(path.resolve(output,path.dirname(p),href.split('#')[0]));
   }
   assert.doesNotMatch(html,/src="https?:/);
  }
  if(mode==='release')assert.ok(manifest.entries.every(e=>e.status==='approved'));
  else {
   const held=await fs.readFile(path.join(output,'guides/edible-plants.html'),'utf8');
   assert.match(held,/Instructions withheld/);
   assert.doesNotMatch(held,/Universal Edibility Test/);
   const paths=await fs.readFile(path.join(output,'paths.html'),'utf8');
   assert.match(paths,/Off-grid energy foundations/);
   assert.match(paths,/guides\/energy-load-inventory.html/);
  }
 }
 await build({output:path.join(temp,'development'),tiers:[1]});
 await assert.rejects(build({output:path.join(temp,'development'),format:'pdf'}),/not supported/);
 await fs.mkdir(path.join(temp,'unrelated'));await fs.writeFile(path.join(temp,'unrelated','keep.txt'),'keep');
 await assert.rejects(build({output:path.join(temp,'unrelated')}),/without Project Ember marker/);
 assert.equal(await fs.readFile(path.join(temp,'unrelated','keep.txt'),'utf8'),'keep');
 }finally{await fs.rm(temp,{recursive:true,force:true});}
});
