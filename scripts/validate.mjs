import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json')));
const ids=new Set(), data={}; let errors=[];
for(const kind of ['vehicles','nations','manufacturers']) {
  data[kind]=manifest[kind].map(file=>{
    if(!file.startsWith(`${kind}/`)||file.includes('..')) errors.push(`Chemin invalide: ${file}`);
    const item=JSON.parse(fs.readFileSync(path.join(root,file)));
    if(!/^[a-z0-9][a-z0-9_-]*$/.test(item.id||'')||!item.name) errors.push(`Identité invalide: ${file}`);
    if(ids.has(`${kind}:${item.id}`)) errors.push(`Doublon: ${kind}:${item.id}`);
    ids.add(`${kind}:${item.id}`); return item;
  });
}
const nations=new Set(data.nations.map(x=>x.id)), makers=new Set(data.manufacturers.map(x=>x.id));
for(const m of data.manufacturers)if(m.nation_id&&!nations.has(m.nation_id))errors.push(`${m.id}: nation absente`);
for(const asset of manifest.assets||[])if(!asset.startsWith('assets/')||asset.includes('..')||!fs.existsSync(path.join(root,asset)))errors.push(`Asset absent ou interdit: ${asset}`);
for(const v of data.vehicles) {
  if(!['ww1','interwar','earlywar','midwar','latewar','postwar'].includes(v.era))errors.push(`${v.id}: époque invalide`);
  if(v.base_cost!==null&&(!Number.isFinite(v.base_cost)||v.base_cost<0))errors.push(`${v.id}: prix invalide`);
  for(const stat of ['hp','armor','mobility','damage','penetration','accuracy','vision','concealment','evasion'])if(!(stat in (v.rpg_stats||{})))errors.push(`${v.id}: statistique manquante ${stat}`);
  if(v.manufacturer_id&&!makers.has(v.manufacturer_id)) errors.push(`${v.id}: constructeur absent`);
  for(const a of v.access||[]) if(!nations.has(a.nation_id)) errors.push(`${v.id}: nation absente ${a.nation_id}`);
  for(const [k,n] of Object.entries(v.rpg_stats||{})) if(n!==null&&(!Number.isFinite(n)||n<0)) errors.push(`${v.id}: statistique ${k} invalide`);
  for(const media of [v.image,v.gif]) if(media&&!fs.existsSync(path.join(root,media))) errors.push(`${v.id}: média absent ${media}`);
}
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log(`Catalogue valide : ${data.vehicles.length} véhicules, ${data.nations.length} nations.`);
