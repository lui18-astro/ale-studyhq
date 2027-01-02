/* Each topic is one numbered worksheet row. Only populated columns produce questions. */
const comparison = (() => {
 const laws = ['PD 1096','RA 9514','BP 344','BP 220','PD 957'];
 const flat = v => v.trim().replace(/\s*\n\s*/g,' · ').replace(/\s+/g,' ');
 const caption = t => (t.number===3?'Churches and Chapels':t.requirement).replace(/\s+/g,' ').trim() || 'Stair dimensions for an occupant load of at most three';
 function prepare(rows) {
   for (const t of rows) {
     t.id = 'cmp-'+t.number;
     t.title = t.answer = 'Item '+t.number+' · '+caption(t);
     t.period = t.group;
     t.clue = Object.entries(t.values).map(([law,v])=>law+' — '+flat(v)).join('\n')+(t.sourceNote?'\n\n'+t.sourceNote:'');
     t.structures=[]; t.architects=[];
   }
 }
 function highlight(value) {
   return esc(value).replace(/\b(PD|RA|BP) *\d+\b/g,
     (label,prefix)=>'<mark class="cmp-law cmp-'+prefix.toLowerCase()+'">'+label+'</mark>');
 }
 function table(t) {
   return '<div class="cmp-table">'+Object.entries(t.values).map(([law,v])=>'<div><b>'+highlight(law)+'</b><span>'+highlight(v)+'</span></div>').join('')+'</div>'+
    (t.sourceNote?'<p class="note">'+highlight(t.sourceNote)+'</p>':'');
 }
 function card(t) {
   return '<article class="card toa-compact"><p class="meta">Worksheet item '+t.number+'</p><h3>'+esc(caption(t))+'</h3>'+table(t)+
     '<div class="row"><button class="secondary" data-action="toaMark" data-value="'+t.id+'">'+(state.completed[t.id]?'✓ Studied':'Mark as studied')+'</button><button class="primary" data-action="detail" data-value="'+t.id+'">Review &amp; quiz</button></div></article>';
 }
 function context(t) {
   return '<p class="meta">Comparative Table · Item '+t.number+' · '+esc(t.era)+'</p>';
 }
 function controls() {
   return '<p class="sub">Compare the five law columns in your reviewer. Each filled cell has a direct question and a scenario. Choose the listed requirement or factor. No calculations are needed. Blank cells are skipped. Item 68 is absent from the source.</p>'+
   '<p class="note">Answers follow the saved worksheet. Check the official code for project decisions.</p>';
 }
 function subjectPicker(){
   return '<div class="chips" aria-label="Quiz subjects">'+catalog.subjects.map(x=>'<button class="chip '+(x.id===subject.id?'active':'')+'" data-action="quizSubject" data-value="'+esc(x.id)+'">'+esc(x.short)+'</button>').join('')+'</div>';
 }
 function build(rows) {
   const result=[];
   // Keep the printed factor, law and occupancy together. Never infer a project area.
   const factors=[];
   for(const t of rows) if(t.number<=40){
     for(const [law,raw] of Object.entries(t.values)){
       const label=flat(raw).replace(/\s*\/\s*/g,' / ');
       factors.push({t,law,label,value:parseFloat(label)});
     }
   }
   for(const t of rows) for(const [law,raw] of Object.entries(t.values)){
     const n=t.number, ref=law+' · Item '+n+' · '+caption(t);
     const family=t.id+'-'+law.replace(' ','');
     const base={family,topic:t.id,law,era:t.era,type:'facts'};
     function add(format,prompt,correct,why,others){
       result.push({...base,id:family+'-'+format,format,prompt,correct:{label:correct,why},others});
     }
     if(n<=40){
       const current=factors.find(x=>x.t===t && x.law===law);
       const seen=new Set([current.value]);
       const rank=x=>x.t===t?0:x.law===law&&x.t.era===t.era?1:x.law===law?2:3;
       const distance=x=>Math.abs(x.value-current.value);
       const alternatives=[];
       for(const x of [...factors].sort((a,b)=>rank(a)-rank(b)||distance(a)-distance(b))){
         if(seen.has(x.value))continue;
         seen.add(x.value);
         alternatives.push({label:x.label,why:x.law+' · Item '+x.t.number+' · '+caption(x.t)+' — '+x.label,
           sameRow:x.t===t});
       }
       const why=ref+' — '+current.label;
       add('direct','Under '+law+', what is the occupant load factor for '+caption(t)+'?',current.label,why,alternatives);
       add('situational','The occupancy schedule includes '+t.scene+'. Which occupant load factor does '+law+' list for this use?',
         current.label,why,alternatives);
       continue;
     }
     let value=flat(raw),target=caption(t),scene=t.scene;
     if(n===73 && law==='PD 1096'){value='9.00 m';target='Jeepney / Shuttle · length only';scene='A terminal needs a jeepney bay. What bay length is listed in the parking table?'}
     if(n===84){value='5%';target='Toilet and bath window area as a percentage of floor area'}
     if(n===100){value='660 mm';target='Minimum clear stair width for the load in item 100 (at most three)'}
     if(n===111){value=raw.split(' ')[0]+' mm';target='Minimum distance from the wall'}
     if(n===116&&law==='BP 344'){target='Corridor projection limit in item 116';scene='A wall fitting projects into an accessible corridor. Which maximum projection does this row give?'}
     if(n===139){value='4.50m (F)';target='R4 front setback'}
     if(n===130&&law==='BP 344'){target='Illumination for stairs and corridors';scene='A lighting schedule covers accessible stairs and corridors. Which illumination level is listed?'}
     if(n>=141&&n<=144&&law==='PD 1096'){
       scene=scene.split('. ')[0]+'. Which base width and allowance does the table list?';
     }
     const options=variants(value,t,law);
     // Prefer comparable values from adjacent law columns over invented distractors.
     const adjacent=[];
     const dimension=/^([\d.]+)\s*(mm|meters|m)(.*)$/;
     const part=value.match(dimension);
     if(part && [76,77,81,87,88,91,92,93,94,95,105,107,112,115,117,121,122,131,132,133,145].includes(n)){
       for(const [other,cell] of Object.entries(t.values)){
         const match=flat(cell).match(dimension);
         if(other===law||!match||match[3]!==part[3]) continue;
         const number=Number(match[1])*(match[2]==='mm'?1:1000)/(part[2]==='mm'?1:1000);
         if(Math.abs(number-Number(part[1]))<1e-8||adjacent.some(x=>x.number===number)) continue;
         const label=Number(number.toFixed(5))+' '+part[2]+part[3];
         adjacent.push({number,label,why:other+' lists '+flat(cell)+' for this same requirement.'});
       }
       const precision=Math.max(...[value,...adjacent.map(x=>x.label)].map(label=>(label.match(/^\d+\.(\d+)/)?.[1]||'').length));
       const formatLabel=x=>x.replace(/^[\d.]+/,a=>Number(a).toFixed(precision));
       value=formatLabel(value);
       for(const o of options)o.label=formatLabel(o.label);
       for(const o of adjacent){
         o.label=formatLabel(o.label);
         const old=options.findIndex(x=>x.label===o.label);
         if(old>=0)options.splice(old,1);
         options.unshift(o);
       }
     }
     const why=law+' · Item '+n+' · '+target+' — '+value;
     add('direct',t.era+'\nWhich entry does the table give under '+law+' for '+target+'?',value,why,options);
     add('situational',scene+' Use the '+law+' column.',value,why,options);
   }
   return result;
 }
 // Alternatives change only one parameter and retain the cell's units and conditions.
 function variants(value,t,law){
   const n=t.number;
   const set=new Map();
   function offer(label,why,rank){
     if(label!==value&&!set.has(label)) set.set(label,{label,why,rank});
   }
   if(value==='optional'||value==='No Dead End'||value==='Follow PD1096'){
     const pool=value==='optional'?['0.40 m (each side)','0.50 m (each side)','0.60 m (each side)','0.80 m (each side)','1.20 m (each side)']:
       value==='No Dead End'?['6.00 meters','6.10 meters','15.00 meters','15.50 meters','9.00 meters']:
       ['Follow BP 220','Follow BP 344','Follow RA 9514','No setback','Optional'];
     return pool.map(label=>({label,why:value==='optional'?'This assigns a fixed width to an optional provision.':value==='No Dead End'?'A positive length would allow a dead end in this occupancy.':'The PD 957 cell does not give this instruction for R1.'}));
   }
   if(n>=123&&n<=129){
     const count=parseInt(value);
     return [1,2,3,4,5,6].filter(x=>x!==count).sort((a,b)=>Math.abs(a-count)-Math.abs(b-count)).map(x=>({
       label:x+(n===129?' stairway':' Exit')+(x===1?'':'s'),why:'This count is '+(x<count?'below':'above')+' the listed minimum for '+caption(t)+'.'}));
   }
   const ratio=value.includes('1/') && value.includes('RROW');
   if(ratio){
     for(const [a,b] of [[6,4],[6,3],[4,3],[8,4],[6,5],[5,3],[5,4]]) {
       const label='(a+b) = 1/'+a+' to 1/'+b+' RROW';
       offer(label,'The proposed '+(value.includes('1/'+a+' to')?'upper':'lower')+' fraction differs from the sidewalk range for this road width.',set.size);
     }
   }else{
     let m=value.match(/\d+(?:\.\d+)?/);
     if(value.startsWith('1:')){m=/\d+/.exec(value.slice(2));m.index+=2;}
     const a=Number(m[0]),digits=(m[0].split('.')[1]||'').length;
     const unit=value.slice(m.index+m[0].length).match(/^\s*(mm|meters|meter|m\/minute|m|%|lux|deg|storeys)\b/i)?.[1]||'';
     const step=digits ? (a<1 ? 0.05 : a<5 ? 0.1 : 0.25) : a>200 ? 50 : a>=100 ? 10 : a>=30 ? 5 : 1;
     const alternatives=[1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7];
     const range=value.slice(m.index+m[0].length).match(/^\s*(?:mm|m|%)?\s*-\s*(\d+(?:\.\d+)?)/);
     for(const d of alternatives){
       const b=Number((a+d*step).toFixed(digits));
       if((n===73&&law==='BP 220'&&b>=60)||b<=0 || (range&&a<Number(range[1])&&b>=Number(range[1])) || (range&&a>Number(range[1])&&b<=Number(range[1])))continue;
       const alt=b.toFixed(digits);
       const label=value.slice(0,m.index)+alt+value.slice(m.index+m[0].length);
       let why='The '+alt+(unit?' '+unit:'')+' figure is '+(b<a?'lower':'higher')+' than the '+law+' entry for this row.';
       if(value.startsWith('1:'))why='A 1:'+alt+' slope is '+(b<a?'steeper':'flatter')+' than the slope listed here.';
       if(n>=42&&n<=48)why='The first open-space percentage is too '+(b<a?'low':'high')+' for this lot type under '+law+'.';
       if(n===73&&law==='BP 220')why='The first bay angle differs from the printed parking schedule.';
       if(n===90&&law==='BP 220')why='The mezzanine clearance differs from the listed height.';
       offer(label,why,Math.abs(d));
     }
   }
   return [...set.values()].sort((a,b)=>a.rank-b.rank);
 }
 function options(q,difficulty){
   const all=q.others;
   const pool=difficulty==='hard'?all.slice(0,4):difficulty==='easy'?all.slice(-Math.max(3,Math.ceil(all.length/2))):all;
   const real=all.filter(o=>o.sameRow||o.number!=null);
   const priority=difficulty==='hard'?real:difficulty==='medium'?real.slice(0,1):[];
   const picked=[...priority,...shuffle(pool.filter(o=>!priority.includes(o)))].slice(0,3);
   return shuffle([q.correct,...picked]).map(o=>({label:o.label,why:o.why,correct:o===q.correct}));
 }
  // An unfinished session stores full prompts and options, including the
  // obsolete area questions. Preserve the correct slot and elimination indexes.
  function refreshPending(q,rows){
    if(!q.prompt.includes('what area corresponds to that occupant load?'))return false;
    const entry=build(rows.filter(t=>t.number<=40)).find(e=>e.id===q.id);
    if(!entry)return false;
    const fresh=options(entry,q.difficulty);
    const prev=q.options.findIndex(o=>o.correct), next=fresh.findIndex(o=>o.correct);
    [fresh[prev],fresh[next]]=[fresh[next],fresh[prev]];
    q.prompt=entry.prompt;
    q.options=fresh;
    return true;
  }
  return {refreshPending,laws,highlight,prepare,build,card,context,table,controls,subjectPicker,options};
})();
