// Run with Node after changing the source worksheets, image parts or Codes practice set.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
const read = path => JSON.parse(fs.readFileSync(path,'utf8'));
const write = (path,data) => fs.writeFileSync(path,JSON.stringify(data));
const hoa = read('subject-hoa-0.json');
// Keep the original export intact. The UI only uses the formatted topics.
delete hoa.sourceRows;
for (const topic of hoa.topics) {
  for (const pic of topic.pictures || []) {
    const prefix = 'data:image/webp;base64,';
    if (!pic.src.startsWith(prefix)) continue;
    const bytes = Buffer.from(pic.src.slice(prefix.length),'base64');
    const hash = createHash('sha256').update(bytes).digest('hex').slice(0,16);
    pic.src = 'hoa-' + hash + '.webp';
    fs.writeFileSync(pic.src,bytes);
  }
}
write('subject-hoa-light.json',hoa);

// The original export splits a JSON string across 12 files. Store JS string
// offsets so opening an illustration only requires the part(s) it spans.
const parts = Array.from({length:12},(_,i)=>read('subject-toa-'+i+'.json'));
const source = parts.join('');
const original = JSON.parse(source).topics;
const light = read('subject-toa-light.json');
const toa = typeof light==='string' ? JSON.parse(light) : light;
let offset=0;
if(original.length!==toa.topics.length)throw Error('TOA topic count changed');
for(const [i,t] of toa.topics.entries()){
  const o=original[i];
  if(o.id!==t.id||(o.pictures||[]).length!==(t.pictures||[]).length)throw Error('Check TOA topic '+t.id);
  for(const [j,p] of (t.pictures||[]).entries()){
    const src=o.pictures[j].src, start=source.indexOf(src,offset);
    if(start<0 || !src.startsWith('data:image/'))throw Error('Check TOA image '+t.id);
    offset=start+src.length;
    p.range=[start,offset];
  }
}
if(parts.slice(0,-1).some(x=>x.length!==3000000))throw Error('Update TOA part size');
write('subject-toa-light.json',JSON.stringify(toa));
read('codes/practice.json').forEach((items,i)=>write('codes/practice-'+i+'.json',items));
