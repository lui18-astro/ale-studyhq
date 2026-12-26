'use strict';
const $=id=>document.getElementById(id), app=$('app'), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const button=(act,text,cls='',val='',off=false)=>`<button class="${cls}" data-act="${act}" data-v="${val}" ${off?'disabled':''}>${text}</button>`;
const key='ale-codes-spp-1:', cache=new Map();
let subjects,id,data,prefs,mode,loadId=0;
async function fetchData(name){
 if(cache.has(name))return cache.get(name);
 const res=await fetch('./'+name+'.json');
 if(!res.ok)throw Error('Unavailable');
 const d=await res.json();cache.set(name,d);return d;
}
function read(i){
 let s;try{s=JSON.parse(localStorage.getItem(key+i))}catch{}
 return s||{seen:{},miss:{},filters:{text:'',sec:'',min:'',max:'',law:''},count:20,page:0,last:null,run:null};
}
function save(){
 try{localStorage.setItem(key+id,JSON.stringify(prefs))}
 catch{$('status').textContent='Storage unavailable. Keep this page open to retain your progress.'}
}
function topPage(){window.scrollTo(0,0)}
function go(path){if(location.hash==='#'+path)route();else location.hash=path}
function landing(){
 const count=k=>subjects.reduce((a,b)=>a+b[k],0).toLocaleString('en-US');
 const byBatch=location.hash==='#batches';
 const quiz=new URLSearchParams(location.search).get('mode')==='quiz';
 app.innerHTML=`<div class="hero panel"><div class="over">Architecture licensure review</div>
 <h1>Codes &amp; SPP${byBatch?' · Batch quizzes':quiz?' quizzes':''}</h1><p>${count(2)} study entries · ${count(3)} practice questions</p>${byBatch?'<p>Choose Batches under any subject to set your own pace.</p>':''}</div>
 <div class="grid">${subjects.map(([label,title,n,q],i)=>{
 const s=read(i),seen=Object.keys(s.seen).length,run=s.run;
 return `<article class="subject"><div><div class="row apart"><span class="no">${String(i+1).padStart(2,'0')}</span><small>${n} entries · ${q} questions</small></div><h2>${esc(label)}</h2><p class="small">${esc(title)}</p></div>
 <div><div class="bar"><i style="width:${seen/n*100}%"></i></div><small>${seen} reviewed${s.last?' · Last score '+s.last:''}</small></div>
 <div class="row">${button('study','Study','grow '+(!quiz?'primary':''),i)}${button('quiz','Quiz','grow '+(quiz?'primary':''),i)}
 ${button('batches','Batches','grow lime',i)}</div>
 ${s.plan?'<small>'+planProgress(s.plan)+'</small>':''}
 ${run?button('resume',run.done?'Quiz results':'Resume quiz','wide',i):''}</article>`}).join('')}</div>`;
}
async function route(){
 const turn=++loadId;topPage();
 try{
 subjects=await fetchData('list');
 if(turn!==loadId)return;
 const [,idx,view,num]=location.hash.match(/^#(\d+)\/(study|quiz|run|batches|deck|recall|practice)(?:\/(\d+))?$/)||[];
 if(!subjects[idx]){id=null;mode='all';landing();return}
 const loaded=await fetchData(idx);
 if(turn!==loadId)return;
 id=+idx;mode=view;data=loaded;prefs=read(id);
 if(id===3)for(const t of data.notes){
  const parent=data.headers.find(([j,,bg])=>bg==='#fff2cc'&&j<t.j&&t.j<sectionEnd(j));
  if(parent&&parent[0]!==t.sub&&!t.ctx.includes(parent[1][0].trim()))t.ctx=t.ctx.replace(' › ',' › '+parent[1][0].trim()+' › ')
 }
 if(view==='batches')return batchesPage();
 if(['practice','deck','recall'].includes(view)){
  if(!prefs.plan?.groups[+num-1])return go(id+'/batches');
  prefs.plan.active=+num-1;save();
  if(view==='practice')return activeGroup().run?quizPage():go(id+'/batches');
  return deckPage()
 }
 if(view==='run'&&prefs.run)quizPage();else{if(view==='run')mode='quiz';subjectPage()}
 }catch(e){console.error(e);app.innerHTML='<div class="panel">Could not open this subject. '+button('reload','Try again')+'</div>'}
}
function item(t){return t.n!==''?'Item '+esc(t.n):'Row '+t.j}
function line(t){return `<span class="tag">${item(t)}</span>${t.law?' <span class="tag">'+esc(t.law)+'</span>':''}`}
function rich(cell){
 const [s,marks=[]]=cell;
 let out='',last=0;
 for(const [a,b,c,bits] of marks){
  out+=esc(s.slice(last,a));let v=esc(s.slice(a,b));
  if(bits&1)v='<strong>'+v+'</strong>';if(bits&2)v='<em>'+v+'</em>';if(bits&4)v='<u>'+v+'</u>';
  out+=c&&c!=='#ffffff'?`<span class="mark" style="--c:${c}">${v}</span>`:v;last=b;
 }
 return out+esc(s.slice(last))
}
function noteContent(t){
 return `<div class="note">${rich(t.p)}</div>${[...t.a,...t.extra].map(([name,cell])=>`<div class="answer ${name==='Previous IRR'?'old':''}"><b>${esc(name||'Worksheet answer')}</b>${rich(cell)}</div>`).join('')}`;
}
function options(entries,current){return entries.map(([v,l])=>`<option value="${esc(v)}" ${String(v)===String(current)?'selected':''}>${esc(l)}</option>`).join('')}
function sectionEnd(j){
 const depth=([row,[s],bg])=>{
  if(data.notes.some(t=>t.sec===row))return 1;
  if(id===3&&bg==='#fff2cc'||id===2&&bg!=='#efefef'||id===9&&s.startsWith('ART '))return 2;
  if(id===8){
   if(/^SEC(?:TION)?[ .]/.test(s))return 2;
   if(/^\d+\.\d+\.\d+/.test(s))return 4;
  }
  return 3
 };
 const pos=data.headers.findIndex(h=>h[0]===+j);
 if(pos<0)return Infinity;
 const d=depth(data.headers[pos]);
 return data.headers.slice(pos+1).find(h=>depth(h)<=d)?.[0]||Infinity
}
function subjectPage(){
 const f=prefs.filters;
 const sections=[['','All sections'],...data.headers.filter(([j])=>{const end=sectionEnd(j);return data.notes.some(t=>t.j>j&&t.j<end)}).map(([j,[s]])=>[j,s])];
 const laws=id===5?['PD 1096','RA 9514','BP 344','BP 220','PD 957']:id===2?Array.from(new Set(data.notes.map(t=>t.law).filter(Boolean))):[];
 app.innerHTML=`<div class="row apart"><select aria-label="Subject" class="picker" id="picker">${options(subjects.map((x,i)=>[i,x[0]]),id)}</select>
 <div class="row">${button('study','Study',mode==='study'?'on':'',id)}${button('quiz','Quiz',mode==='quiz'?'on':'',id)}${button('batches','Batches','lime',id)}${prefs.run?button('resume',prefs.run.done?'Results':'Resume','lime',id):''}</div></div>
 <p class="spaced over">${esc(data.title)}</p>
 <div class="panel spaced stack"><div class="toolbar">
 <label>Section<select data-filter="sec">${options(sections,f.sec)}</select></label>
 <label>Search<input type="search" data-filter="text" placeholder="Term or #item" value="${esc(f.text)}"></label>
 <label>From item<input type="number" min="0" placeholder="First" data-filter="min" value="${esc(f.min)}"></label>
 <label>To item<input type="number" min="0" placeholder="Last" data-filter="max" value="${esc(f.max)}"></label>
 </div><div class="row apart">${laws.length?`<select aria-label="Law" data-filter="law">${options([['','All laws'],...laws.map(l=>[l,l])],f.law)}</select>`:''}
 <small id="count"></small>${button('reset','Clear filters')}</div></div>
 <div id="content" class="spaced"></div>`;
 drawContent()
}
function filtered(){
 const f=prefs.filters,x=f.text.trim().toLowerCase();
 const matches=new Set();
 const end=f.sec?sectionEnd(f.sec):Infinity;
 data.notes.forEach((t,i)=>{
 if(f.sec&&(t.j<=+f.sec||t.j>=end))return;
 if((f.min||f.max)&&(t.n===''||f.min!==''&&+t.n<+f.min||f.max!==''&&+t.n>+f.max))return;
 if(f.law&&t.law!==f.law&&!t.a.some(a=>a[0]===f.law))return;
 if(x&&(/^#?\d+$/.test(x)?t.n!==x.replace('#',''):![t.ctx,t.law,t.p[0],...t.a.map(a=>a[1][0]),...t.extra.map(a=>a[1][0])].join(' ').toLowerCase().includes(x)))return;
 matches.add(i);
 });
 return [[...matches],data.qs.flatMap(([i,tag],k)=>matches.has(i)&&(!f.law||id!==5||tag===f.law)?[k]:[])];
}
const batch=15;
function drawContent(){
 const [items,qs]=filtered(),total=items.length,miss=qs.filter(k=>prefs.miss[k]).length;
 $('count').textContent=total+' entries · '+qs.length+' questions';
 const c=$('content');
 if(mode==='quiz'){
 c.innerHTML=`<section class="panel stack narrow"><div class="row apart"><h2>Build your quiz</h2><span class="tag">${qs.length} available</span></div>
 ${button('batches',prefs.plan?'My batches · '+planProgress(prefs.plan):'Split into batches →','lime wide',id)}
 <p class="small">Choose the answer that matches the worksheet. Questions and choices are shuffled. The passing score is 70%.</p>
 <label>Questions<input id="length" type="number" required min="1" max="${qs.length}" value="${Math.min(qs.length,prefs.count)}"></label>
 <div class="row">${[10,20,50,100].filter(n=>n<qs.length).map(n=>button('length',n,'grow',n)).join('')}${button('length','All','grow',qs.length)}</div>
 ${prefs.run&&!prefs.run.done?'<p class="small">A new quiz replaces the unfinished attempt in this subject.</p>':''}
 <div class="row">${button('start','Start quiz','primary grow','',!qs.length)}${button('miss','Retry mistakes ('+miss+')','grow','',!miss)}</div>
 <p class="small">${!qs.length?'No questions match. Change your filters or review the study notes.':'Tap × to eliminate up to two choices. Eliminating the correct answer counts as a mistake.'}</p>
 <small>${prefs.last?'Last score · '+prefs.last+' · ':''}Progress saves in this browser.</small></section>`;return;
 }
 if(!total){c.innerHTML='<p class="panel">No entries match these filters. Try a wider range or clear the filters.</p>';return}
 const page=prefs.page=Math.min(Math.floor((total-1)/batch),Math.max(0,prefs.page));
 const pages=()=>`<div class="row apart">${button('prev','‹ Prev','','',page===0)}<small>${page*batch+1}–${Math.min(total,(page+1)*batch)} of ${total}</small>${button('next','Next ›','','',(page+1)*batch>=total)}</div>`;
 let html=pages(),last=page?data.notes[items[page*batch-1]].j:0;
 for(const i of items.slice(page*batch,(page+1)*batch)){
 const t=data.notes[i],checked=prefs.seen[i];
 const hs=data.headers.filter(h=>h[0]>last&&h[0]<t.j);
 const chosen=hs.filter(h=>h[0]===t.sec||h[0]===t.sub||t.ctx.includes(h[1][0].trim())||!Object.values(prefs.filters).some(Boolean));
 html+=chosen.map(([,cell,bg,...rest])=>`<h3 class="heading spaced" style="background:${bg||'#e1e9e7'}">${[cell,...rest].map(rich).join(' · ')}</h3>`).join('');
 html+=`<article class="panel spaced stack" id="note-${i}"><div class="row apart"><div>${line(t)}</div>${button('check',checked?'✓ Reviewed':'Mark reviewed',checked?'on':'',i)}</div><p class="small">${esc(t.ctx)} · Row ${t.j}</p>${noteContent(t)}</article>`;
 last=t.j;
 }
 c.innerHTML=html+'<div class="spaced">'+pages()+'</div>';
}
function shuffled(a){
 const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b
}
function start(keys){
 if(!keys.length)return;
 if(prefs.run&&!prefs.run.done&&!confirm('Replace this subject’s unfinished quiz?'))return;
 prefs.run={keys:shuffled(keys),pos:0,right:0,errors:[],done:false};prepare()
}
function currentRun(){return mode==='practice'?activeGroup().run:prefs.run}
function scoreText(r){return r.right+'/'+r.keys.length+' ('+Math.round(100*r.right/r.keys.length)+'%)'}
// Keep original local question keys for grading. New distractors are snapshots
// on the attempt so a reload or a bank update cannot change an open question.
function setChoices(r){
 const k=r.keys[r.pos],q=data.qs[k],t=data.notes[q[0]];
 const [first,...others]=q[4];
 const locals=[k,first,...shuffled(others)].map(x=>({label:data.qs[x][3],correct:x===k,x}));
 const picked=ALEChoices.mix(id,q[3],q[2]||t.p[0],locals);
 r.foreign=[];
 r.opts=shuffled([k,...picked.map(o=>{
  if(o.x!==undefined)return o.x;
  return -r.foreign.push({label:o.label,why:ALEChoices.gloss(o.i,o.label)||o.description,ref:ALEChoices.source(o.i,o.src)})
 })]);
 r.cut=[];r.pick=null;r.eliminated=false;
}
function choiceLabel(r,x){return x<0?r.foreign[-x-1].label:data.qs[x][3]}
function describeChoice(r,x){
 if(x<0)return r.foreign[-x-1];
 const [idx,tag,prompt,label]=data.qs[x],t=data.notes[idx];
 const kind=ALEChoices.classify(label)[0];
 const clue=(prompt||t.p[0]).trim(),ctx=t.ctx.split(' › ').at(-1);
 const ref=[ALEChoices.source(id,t.n!==''?'Item '+t.n:'Row '+t.j),t.law,tag].filter(Boolean).join(' · ');
 let why=ALEChoices.gloss(id,label);
 if(why&&/payment|billing|fees|compensation|expenses/i.test(ctx))why=ALEChoices.brief(clue,150)+' · '+why;
 if(['date','paired','year'].includes(kind))why=ALEChoices.lookup(id,label);
 if(!why&&id===8&&prompt)why=ctx+' — '+tag+' applies to '+prompt.replace(' · ',' in the bracket ')+'.'+(label.includes('excess')?' Add the base fee to the percentage of the excess above the lower limit.':'');
 if(!why&&id===1&&prompt)why=tag+' — '+prompt+'. This property helps distinguish the tactile block types.';
 if(!why&&id===5)why=ctx+' — '+tag+' lists this value for '+clue+'.';
 if(!why&&id===10&&/^Div\./i.test(label))why='This specification division covers '+clue.replace(/^includes?\s+/i,'');
 if(!why&&t.extra?.some(([n])=>n==='Previous IRR'))why='Amended IRR · '+clue+'. '+t.extra.find(([n])=>n==='Previous IRR')[1][0].replace(/^OLD:\s*/i,'Earlier rule — ');
 if(!why){
  const prefix=ctx&&ctx!=='Overview'&&clue.length<120&&!clue.toLowerCase().includes(ctx.toLowerCase())?ctx+' — ':'';
  const text=clue.replace(/_{2,}/g,' '+label+' ').replace(/^[-•]\s*/,'');
  why=prefix+(kind&&typeof ALEChoices.classify(label)[1]==='number'&&text.length<100?'Applies to '+text.replace(/^Minimum /,'the minimum ').replace(/^Maximum /,'the maximum '):text);
 }
 return {label,ref,why:ALEChoices.brief(why,275)}
}
function choiceNote(r,x){
 const {why,ref}=describeChoice(r,x);
 return `<div class="choice-note"><b>${esc(ref)}</b><div>${esc(why)}</div></div>`
}

function prepare(){
 setChoices(currentRun());save();
 if(mode==='run'||mode==='practice')quizPage();else go(id+'/run')
}
function respond(x,cut){
 const r=currentRun(),k=r.keys[r.pos];
 if(r.done||r.pick!==null||!r.opts.includes(x))return;
 if(cut){
  if(r.cut.includes(x))r.cut=r.cut.filter(y=>y!==x);
  else if(r.cut.length<2)r.cut.push(x);else return;
  if(x!==k){save();quizPage(false);return}
  r.eliminated=true;
 }else if(r.cut.includes(x))return;
 r.pick=x;
 if(x===k&&!cut){r.right++;delete prefs.miss[k]}
 else{r.errors.push(k);prefs.miss[k]=true}
 save();quizPage(false);
 $('verdict').scrollIntoView({block:'start'})
}
function advance(){
 const r=currentRun();if(r.done||r.pick===null)return;
 if(r.pos+1<r.keys.length){r.pos++;prepare();return}
 r.done=true;if(mode==='practice')finishBatch(r);else prefs.last=scoreText(r);save();quizPage()
}
function quizPage(scroll=true){
 if(scroll)topPage();
 const r=currentRun(),total=r.keys.length,k=r.keys[r.pos],q=data.qs[k],t=data.notes[q[0]],done=r.pick!==null;
 const isBatch=mode==='practice';
 let s=isBatch?`<div class="row apart"><span class="over">${esc(subjects[id][0])} · Batch ${prefs.plan.active+1}${r.missed?' · Retry':''}</span>${button('batches',r.done?'My batches':'Save & exit','',id)}</div>`:`<div class="row apart"><span class="over">${esc(subjects[id][0])} · Quiz</span>${button('quiz',r.done?'Quiz setup':'Save & exit','',id)}</div>`;
 if(r.done){
 s+=`<section class="hero panel spaced stack"><div class="over">${r.right/total>=.7?'Passed':'Keep practicing'}</div><h1>${scoreText(r)}</h1><p>${r.errors.length} missed · 70% to pass</p>${isBatch?batchActions():`<div class="row">${r.errors.length?button('retry','Retry missed ('+r.errors.length+')','lime'):''}${button('again','Retake','primary')}${button('quiz','New quiz','primary',id)}</div>`}</section>`;
 for(const x of r.errors){const [idx,label,p,a]=data.qs[x],n=data.notes[idx];s+=`<article class="panel spaced stack">${line(n)}<p class="small">${esc(n.ctx+' '+label)}</p><p class="prompt">${esc(p||n.p[0])}</p><div class="answer">${esc(a)}</div><details><summary>Study notes</summary>${noteContent(n)}</details></article>`}
 }else{
 s+=`<article class="panel spaced stack"><div class="row apart"><b>Question ${r.pos+1} / ${total}</b><small>${r.right} correct</small></div><div class="bar"><i style="width:${(r.pos+Number(done))*100/total}%"></i></div>
 <div class="row">${line(t)}${q[1]?'<span class="tag">'+esc(q[1])+'</span>':''}</div>
 <p class="small">${esc(t.ctx)}</p><h2 class="prompt">${esc(q[2]||t.p[0])}</h2>
 ${done?`<div id="verdict" role="status" class="panel ${r.eliminated||r.pick!==k?'wrong':'right'}"><b>${r.eliminated?'You eliminated the correct choice.':r.pick===k?'Correct':'Incorrect'} · Answer ${'ABCD'[r.opts.indexOf(k)]}</b><p class="small">Review each option below.</p></div>`:''}
 <div>${r.opts.map((x,j)=>{
 const removed=r.cut.includes(x),state=done?(x===k?'right':x===r.pick?'wrong':''):removed?'strike':'';
 const status=x===k?'Correct answer':x===r.pick?'Your choice':removed?'Eliminated':'';
 const title='<b>'+'ABCD'[j]+'</b><span>'+esc(choiceLabel(r,x))+'</span>';
 if(done)return `<section class="review-option ${state}"><div class="opt">${title}</div>${status?'<div class="review-status">'+status+'</div>':''}${choiceNote(r,x)}</section>`;
 return `<div class="optrow">${button('answer',title,'opt '+state,x,removed)}<button class="cut" aria-label="${removed?'Restore':'Eliminate'} ${'ABCD'[j]}" data-act="cut" data-v="${x}" ${r.cut.length>=2&&!removed?'disabled':''}>${removed?'↶':'×'}</button></div>${removed?choiceNote(r,x):''}`
 }).join('')}</div>
 ${done?`<div id="feedback" class="stack">
 <div class="row">${button('advance',r.pos+1===total?'View score':'Next question →','primary grow')}</div>
 <details><summary>Study notes · Row ${t.j}</summary>${noteContent(t)}</details>
</div>`:`<small>× Eliminate up to two choices. Selecting or eliminating an answer is saved automatically.</small>`}</article>`
 }
 app.innerHTML='<div class="narrow">'+s+'</div>';
}
app.addEventListener('input',e=>{
 if(['parts','scope'].includes(e.target.id))return previewPlan();
 const f=e.target.dataset.filter;
 if(f){prefs.filters[f]=e.target.value;prefs.page=0;save();drawContent()}
});
app.addEventListener('change',e=>{if(e.target.id==='picker')go(e.target.value+'/'+mode)});
document.addEventListener('click',e=>{
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 const act=b.dataset.act,x=Number(b.dataset.v);
 switch(act){
 default:batchClick(act,x);break;
 case 'all':go('subjects');break;
 case 'reload':location.reload();break;
 case 'study':case 'quiz':go(x+'/'+act);break;
 case 'resume':go(x+'/run');break;
 case 'reset':prefs.filters=read('defaults').filters;prefs.page=0;save();subjectPage();break;
 case 'prev':case 'next':prefs.page+=act==='next'?1:-1;drawContent();save();topPage();break;
 case 'check':if(prefs.seen[x])delete prefs.seen[x];else prefs.seen[x]=true;
 b.classList.toggle('on',!!prefs.seen[x]);b.textContent=prefs.seen[x]?'✓ Reviewed':'Mark reviewed';save();break;
 case 'length':$('length').value=x;break;
 case 'start':if($('length').reportValidity()&&+$('length').value>0){prefs.count=+$('length').value;start(shuffled(filtered()[1]).slice(0,prefs.count))}break;
 case 'miss':start(filtered()[1].filter(k=>prefs.miss[k]));break;
 case 'answer':case 'cut':respond(x,act==='cut');break;
 case 'advance':advance();break;
 case 'retry':start(prefs.run.errors);break;
 case 'again':start(prefs.run.keys);break;
 }
});
window.addEventListener('hashchange',route);
route();
