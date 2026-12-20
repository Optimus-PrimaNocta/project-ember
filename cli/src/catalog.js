import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export const departments = ['Fire & Heat','Water','Food','Agriculture','Shelter','Medicine & Sanitation','Energy & Electricity','Engineering','Materials & Manufacturing','Communications & Navigation','Chemistry & Science','Community & Reconstruction'];
export const levels = ['Survive','Stabilize','Sustain','Engineer','Manufacture','Rebuild'];
const legacy = {'survival/fire':'Fire & Heat','survival/water':'Water','survival/food':'Food','survival/shelter':'Shelter','survival/navigation':'Communications & Navigation','survival/weather':'Chemistry & Science'};
const legacyLevel = {1:1,2:3,3:4,4:6,5:6};
const statusSet = ['draft','quarantined','approved'];
const riskSet = ['low','high','critical'];

export async function readCatalog(root) {
  const entries = [];
  const ids = new Set();
  for (const dir of (await fs.readdir(path.join(root,'library'), {withFileTypes:true})).filter(d=>d.isDirectory() && /^tier-[1-5]$/.test(d.name))) {
    const tier = Number(dir.name.slice(5));
    for (const file of (await fs.readdir(path.join(root,'library',dir.name))).filter(f=>f.endsWith('.md')).sort()) {
      const location = path.join('library',dir.name,file);
      const {data:d,content} = matter(await fs.readFile(path.join(root,location),'utf8'));
      const slug = file.slice(0,-3);
      const id = d.id ?? slug;
      const department = d.department ?? legacy[d.category];
      const level = d.level ?? legacyLevel[tier];
      const status = d.status ?? 'draft';
      const risk = d.risk ?? 'high';
      const issues = [];
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id)) issues.push('Invalid or duplicate id');
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) issues.push('Invalid filename');
      if (typeof d.title !== 'string' || !d.title.trim()) issues.push('Missing title');
      if (d.tier !== tier) issues.push('Tier must match directory');
      if (!departments.includes(department)) issues.push('Invalid department');
      if (!Number.isInteger(level) || level<1 || level>6) issues.push('Invalid level');
      if (!statusSet.includes(status) || !riskSet.includes(risk)) issues.push('Invalid status or risk');
      if (!['beginner','intermediate','advanced'].includes(d.difficulty)) issues.push('Invalid difficulty');
      if (typeof d.time_to_learn !== 'string') issues.push('Missing time_to_learn');
      for (const k of ['sources','reviewed_by','requires']) if (!Array.isArray(d[k]) || !d[k].every(v=>typeof v==='string'&&v.trim())) issues.push('Invalid '+k);
      if (!d.sources?.length) issues.push('At least one source required');
      if (status==='approved' && (!d.reviewed_by?.length || !/^\d{4}-\d{2}-\d{2}$/.test(String(d.reviewed_on ?? '')) || !d.revision)) issues.push('Approved guides require reviewer, review date and revision');
      if (issues.length) throw Error(location+': '+issues.join('; '));
      ids.add(id);
      entries.push({...d,id,slug,tier,department,level,status,risk,content,location,href:'guides/'+id+'.html'});
    }
  }
  if (!entries.length) throw Error('No library entries found');
  for (const e of entries) for (const required of e.requires) if (!ids.has(required)) throw Error(e.id+': missing prerequisite '+required);
  return entries.sort((a,b)=>a.level-b.level || a.title.localeCompare(b.title));
}
export const canRead = (entry,mode) => entry.status==='approved' || (mode==='development' && entry.status==='draft' && entry.risk==='low');
export const visibleEntries = (entries,mode) => mode==='release' ? entries.filter(e=>e.status==='approved') : entries;
