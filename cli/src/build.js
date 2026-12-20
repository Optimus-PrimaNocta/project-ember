import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';
import { readCatalog, departments, levels, canRead, visibleEntries } from './catalog.js';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const ASSETS=path.join(ROOT,'cli/assets');
const MARKER='.project-ember-output';
export const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marked=new Marked({renderer:{
  html(token){return esc(token.text)},
  link(token){const label=this.parser.parseInline(token.tokens); return /^https?:\/\//i.test(token.href)? '<a href="'+esc(token.href)+'" rel="noopener noreferrer">'+label+'</a>':label},
  image(token){return '<span>'+esc(token.text)+'</span>'}
}});
const statusText=e=>e.status==='approved'?'Reviewed':e.status==='quarantined'?'Withheld':'Review pending';
const statusClass=e=>e.status==='approved'?'approved':e.status==='quarantined'?'withheld':'pending';
const label=e=>'<span class="status '+statusClass(e)+'">'+statusText(e)+'</span>';
const rootPath=depth=>depth?'../':'./';
function frame({title,section,body,depth=0,mode}){
  const r=rootPath(depth);
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><title>'+esc(title)+' | Project Ember</title><link rel="stylesheet" href="'+r+'assets/ember.css"><script defer src="'+r+'assets/ember.js"></script></head><body><a class="skip" href="#main">Skip to content</a><header class="top"><div class="top-inner"><a class="brand" href="'+r+'index.html"><span class="mark" aria-hidden="true">✦</span><span>PROJECT <strong>EMBER</strong><small>OFFLINE KNOWLEDGE LIBRARY</small></span></a><nav aria-label="Primary"><a '+(section==='library'?'aria-current="page" ':'')+'href="'+r+'index.html">Library</a><a '+(section==='tools'?'aria-current="page" ':'')+'href="'+r+'tools.html">Calculators</a><a '+(section==='paths'?'aria-current="page" ':'')+'href="'+r+'paths.html">Learning paths</a><a '+(section==='help'?'aria-current="page" ':'')+'href="'+r+'about.html">About</a></nav><span class="edition"><span class="dot"></span>'+ (mode==='release'?'RELEASE BUILD':'DEVELOPMENT ALPHA')+'</span></div></header><main id="main" class="wrap">'+body+'</main><footer class="footer"><div><b>Project Ember</b> <span>· Alpha 0.2</span></div><p>Adapted from <a href="https://github.com/decaylab/the-last-library">The Last Library</a> · <a href="'+r+'LICENSE.txt">CC BY-SA 4.0</a></p></footer></body></html>';
}
function card(e,mode){
  const body=canRead(e,mode)?e.content:'';
  return '<article class="card" data-entry data-dept="'+esc(e.department)+'" data-level="'+e.level+'" data-status="'+e.status+'" data-search="'+esc([e.title,e.department,e.difficulty,e.summary??'',body].join(' '))+'"><div class="card-top"><span class="dept">'+esc(e.department)+'</span>'+label(e)+'</div><h3><a href="'+esc(e.href)+'">'+esc(e.title)+'</a></h3><p>'+esc(e.summary??(canRead(e,mode)?'Read the guide and its source references.':'Instructions withheld pending review.'))+'</p><div class="card-bottom"><span>'+esc(levels[e.level-1])+' · '+esc(e.difficulty)+'</span><span>'+esc(e.time_to_learn)+'</span></div></article>';
}
function catalogPage(entries,mode){
  const approved=entries.filter(e=>e.status==='approved').length;
  const cards=entries.map(e=>card(e,mode)).join('');
  const depts=departments.map(d=>'<option value="'+esc(d)+'">'+esc(d)+' ('+entries.filter(e=>e.department===d).length+')</option>').join('');
  return frame({title:'Library',section:'library',mode,body:
  '<section class="hero"><div class="hero-copy"><p class="eyebrow">FIELD REFERENCE / KNOWLEDGE BASE</p><h1>Knowledge worth<br><em>preserving.</em></h1><p class="lead">Practical skills for preparedness, self-reliance and rebuilding. Built to work without an internet connection.</p><a href="#catalog" class="primary">Explore the library <span aria-hidden="true">↓</span></a></div><div class="hero-aside"><div class="orb" aria-hidden="true"><span>✦</span></div><div class="stats"><div><strong>'+entries.length+'</strong><span>Catalog entries</span></div><div><strong>'+approved+'</strong><span>Reviewed guides</span></div><div><strong>12</strong><span>Departments</span></div></div></div></section>'+
  (mode==='development'?'<aside class="notice"><strong>Development library</strong><span>Safety-sensitive drafts are listed for editorial planning, but their instructions are withheld. This is not an emergency-ready edition.</span></aside>':'<aside class="notice"><strong>Reviewed-only edition</strong><span>Unapproved entries are excluded. No content should be treated as a substitute for qualified advice.</span></aside>')+
  '<section id="catalog" class="catalog"><div class="section-title"><div><p class="eyebrow">BROWSE BY SUBJECT</p><h2>Library catalog</h2></div><span id="count" aria-live="polite">'+entries.length+' entries</span></div><div class="filters" data-enhanced hidden><label class="search"><span>Search the library</span><input id="search" type="search" placeholder="Search titles, topics and available text" autocomplete="off"></label><label>Department<select id="department"><option value="">All departments</option>'+depts+'</select></label><label>Level<select id="level"><option value="">All levels</option>'+levels.map((l,i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+l+'</option>').join('')+'</select></label><label>Review status<select id="review"><option value="">All statuses</option><option value="approved">Reviewed</option><option value="draft">Review pending</option><option value="quarantined">Withheld</option></select></label></div><noscript><p>Browse all entries below. Search and filters require the bundled local script.</p></noscript><div id="cards" class="cards">'+cards+'</div><p id="empty" class="empty" '+(entries.length?'hidden':'')+'>No matching guides. '+(mode==='release'?'No approved guides are available yet.':'Try another search or clear the filters.')+'</p></section>'+
  '<section class="callout"><div><h2>Learn in sequence</h2><p>Follow curated learning paths that build one skill on another.</p></div><a class="secondary" href="paths.html">Explore learning paths →</a></section>' +
  '<section class="callout"><div><h2>Practical calculators</h2><p>Run simple planning estimates locally, without an account or internet.</p></div><a class="secondary" href="tools.html">Open calculators →</a></section>'});
}
// These original, text-labeled figures require no external assets.
function learningFigure(id){
 if(id==='energy-load-inventory')return '<figure class="learning-figure"><div class="formula-flow"><span><b>5 W</b><small>Power</small></span><strong>×</strong><span><b>4 h</b><small>Time</small></span><strong>=</strong><span><b>20 Wh</b><small>Energy</small></span></div><figcaption>Energy equals power multiplied by operating time. Example arithmetic only.</figcaption></figure>';
 if(id==='map-scale')return '<figure class="learning-figure"><div class="scale-figure"><b>4 cm on a 1:25,000 map</b><div class="mapline"><span>A</span><span>B</span></div><div class="scale-tick"><span>0</span><span>1 km equivalent</span></div></div><figcaption>A four-centimeter straight line represents one kilometer on the ground at this scale. Not a travel route.</figcaption></figure>';
 if(id==='lever-principles')return '<figure class="learning-figure"><div class="lever-figure"><div class="lever-label"><span>Input point</span><span>Output point</span></div><div class="lever-bar"><div class="longarm">20 cm</div><div class="shortarm">10 cm</div></div><div class="lever-pivot"><span>▲</span><small>Pivot</small></div></div><figcaption>Idealized lever diagram: the 20 cm input arm is twice the 10 cm output arm. Ideal ratio = 2. Not a load rating.</figcaption></figure>';
 return '';
}
function articlePage(e,mode,entries){
 const readable=canRead(e,mode);
 const references=e.sources.map(s=>'<li>'+(/^https?:\/\//i.test(s)?'<a href="'+esc(s)+'">'+esc(s)+'</a>':esc(s))+'</li>').join('');
 const related=e.requires.map(id=>{const target=entries.find(r=>r.id===id);return target?'<li><a href="'+esc(target.id)+'.html">'+esc(target.title)+'</a></li>':'<li>'+esc(id)+' (not included in this edition)</li>'}).join('');
 return frame({title:e.title,section:'library',depth:1,mode,body:'<a class="back" href="../index.html#catalog">← Back to library</a><article class="article"><div class="card-top"><span class="dept">'+esc(e.department)+'</span>'+label(e)+'</div><h1>'+esc(e.title)+'</h1><p class="article-meta">'+esc(levels[e.level-1])+' · '+esc(e.difficulty)+' · '+esc(e.time_to_learn)+'</p>'+
 (readable?(e.status==='draft'?'<aside class="notice"><strong>Draft preview</strong><span>Not independently reviewed. For editorial use only.</span></aside>':'')+'<div class="prose">'+learningFigure(e.id)+marked.parse(e.content)+'</div>':'<aside class="notice"><strong>Instructions withheld</strong><span>This entry is awaiting qualified review. Its source file is preserved for editors; it is not available as an instructional guide in this build.</span></aside>')+
 '<section class="prose references"><h2>Source references</h2><p>External links may be unavailable offline. '+(e.status==='approved'?'Review recorded '+esc(e.reviewed_on)+'.':'Sources listed by the author; not independently verified.')+'</p><ul>'+references+'</ul>'+(related?'<h2>Prerequisites</h2><ul>'+related+'</ul>':'')+'</section></article>'});
}
const field=(name,label,unit,value,min=0)=>'<label>'+label+' <small>'+unit+'</small><input name="'+name+'" type="number" min="'+min+'" step="any" value="'+value+'" required></label>';
const tool=(id,title,description,fields,formula)=>'<section class="calc"><h2>'+title+'</h2><p>'+description+'</p><form data-calculator="'+id+'">'+fields+'<button class="secondary" type="submit">Calculate</button><output aria-live="polite">Enter values to calculate.</output></form><small class="formula">'+formula+'</small></section>';
function toolsPage(mode){
 return frame({title:'Calculators',section:'tools',mode,body:'<div class="page-head"><p class="eyebrow">PLANNING TOOLS</p><h1>Calculators</h1><p>Arithmetic estimates for supplies and energy. These tools do not size electrical equipment or prescribe consumption.</p></div><noscript><p>Calculators require the bundled local JavaScript. The formulas below can be used manually.</p></noscript><div class="calc-grid">'+
 tool('energy','Daily energy demand','Estimate energy for one type of device.',field('watts','Rated power','W',10)+field('hours','Hours per day','h',4)+field('count','Number of devices','',1,1),'Formula: watts × hours × devices = watt-hours/day.')+
 tool('runtime','Stored energy duration','Ideal arithmetic only, not a battery discharge recommendation. Enter known usable energy.',field('energy','Usable energy','Wh',100)+field('watts','Steady load','W',10,0.000001),'Formula: usable watt-hours ÷ watts = hours. Real duration may be shorter.')+
 tool('water','Supply inventory duration','Estimate how long a stored supply lasts at your own planned total usage rate.',field('stock','Stored volume','L',40)+field('daily','Total planned daily use','L/day',8,0.000001),'Formula: stored liters ÷ liters/day = days. This does not establish safe water intake or adequacy.')+
 tool('volume','Rectangular container volume','Calculate theoretical internal capacity.',field('length','Internal length','cm',40)+field('width','Internal width','cm',30)+field('height','Internal height','cm',20),'Formula: length × width × height ÷ 1,000 = liters. Actual usable capacity may differ.')+
 tool('area','Area and material estimate','Estimate surface coverage from a known coverage rate.',field('length','Length','m',5)+field('width','Width','m',4)+field('coverage','Coverage per unit','m²/unit',2,0.000001),'Formula: length × width ÷ coverage; units rounded up. Does not include waste or structural requirements.')+'</div>'});
}
const paths=[
 {title:'Household readiness', description:'Start with contacts, essential records, supply inventories and a shared resource directory.', ids:['contact-card','household-records','water-inventory','pantry-inventory','first-aid-inventory','home-fire-escape-plan','food-power-outage','hand-hygiene','community-resource-directory']},
 {title:'Off-grid energy foundations', description:'Learn the math behind energy demand, ideal storage duration and sun exposure before any system design.', ids:['energy-load-inventory','stored-energy-math','solar-shade-survey']},
 {title:'Garden and observation', description:'Measure the site, plan beds, track seeds and record local weather.', ids:['measure-and-mark','garden-bed-layout','seed-records','rain-observation-log']},
 {title:'Repair, measurement and mechanics', description:'Practice dimensional reasoning and nonstructural fabric repair.', ids:['measure-and-mark','lever-principles','fabric-layout','sew-on-snap','map-scale']}
];
function pathsPage(entries,mode){
 const lookup=new Map(entries.map(e=>[e.id,e]));
 const content=paths.map(p=>{const steps=p.ids.map(id=>lookup.get(id)).filter(Boolean);
 if(!steps.length)return '';
 return '<section class="path-card"><h2>'+esc(p.title)+'</h2><p>'+esc(p.description)+'</p><ol class="path-steps">'+steps.map(e=>'<li><a href="'+esc(e.href)+'">'+esc(e.title)+'</a><span>'+ (e.status==='approved'?'Reviewed':canRead(e,mode)?'Readable draft':'Review pending')+'</span></li>').join('')+'</ol></section>';}).join('');
 return frame({title:'Learning paths',section:'paths',mode,body:'<div class="page-head"><h1>Learning paths</h1><p>Follow a topic in sequence. These are suggested study orders, not certified training.</p></div>'+(mode==='development'?'<aside class="notice"><strong>Development library</strong><span>Some steps are not yet readable because they require qualified review.</span></aside>':'')+(content?'<div class="path-grid">'+content+'</div>':'<p class="empty">No reviewed guides are available for learning paths in this edition.</p>')});
}
function helpPage(mode){return frame({title:'About',section:'help',mode,body:'<div class="page-head"><p class="eyebrow">ABOUT THE PROJECT</p><h1>Built for offline use.</h1><p>Project Ember preserves practical knowledge in portable, readable formats.</p></div><div class="article prose"><h2>Using this edition</h2><ol><li>Keep the complete output folder together, including the assets and guides directories.</li><li>Open index.html in a browser. No server, sign-in or connection is required.</li><li>Use the catalog filters or calculators. If scripts are disabled, the catalog and released guide text are still readable.</li><li>Print guide pages from the browser if you need paper copies.</li></ol><h2>Review status</h2><p>Reviewed means the repository records a named reviewer, sources and a review date; it is not a guarantee. Review pending means draft. Withheld means instructions are quarantined for further review. External references are links only and are not bundled.</p><h2>Attribution</h2><p>Adapted from The Last Library by DecayLab and contributors under CC BY-SA 4.0. Project Ember has changed the software, interface, metadata and editorial workflow.</p></div>'});}
export async function build({output='./dist',tiers=[1,2,3,4,5],format='html',lang='en',minimal=false,mode='development'}={}){
 if(format!=='html'||lang!=='en'||minimal) throw Error('Only standard English HTML builds are implemented. PDF, translations and minimal builds are not supported.');
 if(!['development','release'].includes(mode)) throw Error('Mode must be development or release');
 if(!tiers.length || tiers.some(t=>!Number.isInteger(t)||t<1||t>5)) throw Error('Tiers must be 1–5');
 const entries=visibleEntries((await readCatalog(ROOT)).filter(e=>tiers.includes(e.tier)),mode);
 const dir=path.resolve(output);
 if(dir===ROOT||ROOT.startsWith(dir+path.sep)||[path.join(ROOT,'library'),path.join(ROOT,'cli'),path.join(ROOT,'templates'),path.join(ROOT,'docs')].some(p=>dir===p||dir.startsWith(p+path.sep))) throw Error('Choose a separate output directory');
 // Only replace an output directory if this builder created it, preventing accidental removal.
 try {const s=await fs.lstat(dir);if(s.isSymbolicLink()||!s.isDirectory()) throw Error('Output must be a normal directory');await fs.access(path.join(dir,MARKER));}
 catch(error){if(error.code==='ENOENT'){try{await fs.lstat(dir);throw Error('Output exists without Project Ember marker; use a new directory');}catch(e){if(e.code!=='ENOENT')throw e;}}else throw error;}
 await fs.mkdir(path.dirname(dir),{recursive:true});
 const temp=await fs.mkdtemp(path.join(path.dirname(dir),'.ember-build-'));
 try{
 await fs.mkdir(path.join(temp,'guides'));
 await fs.cp(ASSETS,path.join(temp,'assets'),{recursive:true});
 await fs.copyFile(path.join(ROOT,'LICENSE'),path.join(temp,'LICENSE.txt'));
 await fs.writeFile(path.join(temp,MARKER),'Project Ember generated output\n');
 for(const e of entries) await fs.writeFile(path.join(temp,e.href),articlePage(e,mode,entries));
 for(const [p,html] of [['index.html',catalogPage(entries,mode)],['tools.html',toolsPage(mode)],['paths.html',pathsPage(entries,mode)],['about.html',helpPage(mode)]]) await fs.writeFile(path.join(temp,p),html);
 await fs.writeFile(path.join(temp,'manifest.json'),JSON.stringify({name:'Project Ember',version:'0.2.0-alpha.1',mode,entries:entries.map(({id,title,department,level,status,risk,href,revision,reviewed_on})=>({id,title,department,level,status,risk,href,revision,reviewed_on}))},null,2)+'\n');
 await fs.rm(dir,{recursive:true,force:true});await fs.rename(temp,dir);
 }catch(e){await fs.rm(temp,{recursive:true,force:true});throw e;}
 console.log('Project Ember: '+entries.length+' entries, '+entries.filter(e=>canRead(e,mode)).length+' readable, '+mode+' build at '+dir);
 return {entries:entries.length,output:dir};
}
