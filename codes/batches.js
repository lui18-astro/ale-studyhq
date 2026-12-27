'use strict';
// Each plan holds fixed question IDs. Attempts shuffle only within their own batch.
function splitBatches(ids,n){
 if(!Number.isInteger(n)||n<1||n>ids.length)throw RangeError('Invalid batch count');
 const base=Math.floor(ids.length/n),extra=ids.length%n;
 return Array.from({length:n},(_,i)=>{
  const start=i*base+Math.min(i,extra);
  return {ids:ids.slice(start,start+base+Number(i<extra)),card:0,attempts:0,miss:[]}
 })
}
function planProgress(p){return p.groups.filter(g=>g.attempts).length+' / '+p.groups.length+' batches completed'}
function batchBuilder(){
 const all=bankKeys().length,subset=filtered()[1].length;
 const html=`<section class="panel stack narrow spaced">
 <div class="row apart"><h2>Split into batches</h2><span class="tag">${all} questions</span></div>
 <b>Question type</b>${kindButtons()}
 <label>Include<select id="scope"><option value="all">Entire subject (${all})</option>${subset<all?`<option value="filtered" ${subset?'':'disabled'}>Current quiz filters (${subset})</option>`:''}</select></label>
 <label>Number of batches<input id="parts" inputmode="numeric" type="number" min="1" required max="${all}" value="${Math.min(all,prefs.plan?.groups.length||Math.ceil(all/30))}"></label>
 <div class="row">${[2,5,10,15,20].filter(n=>n<=all).map(n=>button('parts',n,'grow',n)).join('')}</div>
 <div id="batch-preview" class="answer" aria-live="polite"></div>
 <label>Group questions<select id="ordering"><option value="ordered">In worksheet order</option><option value="shuffle">Shuffle before splitting</option></select></label>
 <p class="small">Each question belongs to one batch. Study at your own pace and retake the same questions as often as you like.</p>
 <div class="row">${button('makePlan',prefs.plan?'Replace batches':'Create batches','primary grow')}${prefs.plan?button('cancelPlan','Cancel'):''}</div></section>`;
 return html
}
function previewPlan(){
 const size=$('scope').value==='filtered'?filtered()[1].length:bankKeys().length;
 const input=$('parts'),n=Number(input.value);
 input.max=size;
 const base=Math.floor(size/n),extra=size%n;
 const summary=(count,len)=>count+' '+(count===1?'batch':'batches')+' of '+len;
 $('batch-preview').textContent=!Number.isInteger(n)||n<1||n>size?'Choose 1 to '+size+' batches.':
 size+' questions · '+(extra?summary(extra,base+1)+' and '+summary(n-extra,base):summary(n,base));
}
function makePlan(){
 if(!$('parts').reportValidity())return;
 const subset=$('scope').value==='filtered';
 const keys=subset?filtered()[1]:bankKeys();
 const random=$('ordering').value==='shuffle';
 const groups=splitBatches(random?shuffled(keys):keys,+$('parts').value);
 if(prefs.plan&&!confirm('Replace the batches and their saved scores for this subject? Regular quizzes and study notes will stay intact.'))return;
 prefs.plan={kind:selectedKind(),groups,total:keys.length,random,subset,active:0};
 save();go(id+'/batches')
}
function batchHead(){
 return `<div class="row apart"><select aria-label="Subject" class="picker" id="picker">${options(subjects.map((x,i)=>[i,x[0]]),id)}</select><div class="row">${button('study','Study','',id)}${button('quiz','Quiz','',id)}${button('batches','Batches','on',id)}</div></div>`
}
function batchesPage(edit=false){
 const p=prefs.plan;
 if(!p||edit){
  app.innerHTML=batchHead()+batchBuilder();previewPlan();topPage();return
 }
 const complete=p.groups.filter(g=>g.attempts).length;
 const rows=p.groups.map((g,i)=>{
  const busy=g.run&&!g.run.done,qty=g.ids.length;
  const info=busy?'Paused · '+(g.run.pos+Number(g.run.pick!==null))+'/'+g.run.keys.length:
   g.attempts?'Last '+g.score+' · Best '+g.best+'/'+qty:g.started?'Card '+(g.card+1)+' of '+qty:'Ready to study';
  const number=k=>item(data.notes[data.qs[k][0]]);
  const start=number(g.ids[0]),last=number(g.ids[qty-1]);
  return `<article class="panel stack batch-box ${p.active===i?'current':''}" id="group-${i}">
  <div class="row apart"><h2>Batch ${i+1}</h2><span class="tag">${qty} question${qty===1?'':'s'}</span></div>
  <div class="small">${p.random?'Mixed order':start+(start===last?'':' – '+last)}${g.attempts?' · '+g.attempts+' full attempt'+(g.attempts===1?'':'s'):''}</div>
  <div class="bar"><i style="width:${busy?100*(g.run.pos+Number(g.run.pick!==null))/g.run.keys.length:g.attempts?100:0}%"></i></div>
  <p class="small">${info}</p>
  <div class="row">${button('openStudy','Study','grow',i)}${button('openRecall','Recall','grow',i)}${button('takeBatch',busy?'Resume':g.attempts?'Retake':'Quiz','primary grow',i)}</div>
  ${!busy&&g.miss.length?button('redoBatch','Retry missed ('+g.miss.length+')','wide',i):''}
  </article>`
 }).join('');
 app.innerHTML=batchHead()+`<section class="hero panel spaced stack">
 <div class="over">${esc(subjects[id][0])} · ${p.kind||"Earlier worksheet"} · ${p.total} questions${p.subset?' · Filtered':''}</div>
 ${!p.kind?'<p>These saved batches use the earlier questions. Choose Change batches for the revised quiz and Situational mode.</p>':''}
 <h1>${planProgress(p)}</h1>
 <div class="bar"><i style="width:${complete*100/p.groups.length}%"></i></div>
 <div class="row">${button('jumpGroup','Go to batch '+(p.active+1),'lime',p.active)}
 ${button('editPlan','Change batches','primary')}</div>
 </section><div class="grid">${rows}</div>`;
 topPage()
}
function activeGroup(){return prefs.plan.groups[prefs.plan.active]}
function openGroup(i,view){
 prefs.plan.active=i;save();go(id+'/'+view+'/'+(i+1))
}
function deckPage(reveal=false){
 const p=prefs.plan,i=p.active,g=activeGroup(),recall=mode==='recall',busy=g.run&&!g.run.done;
 const [idx,tag,prompt,answer,,extra]=data.qs[g.ids[g.card]],t=data.notes[idx];
 if(!g.started){g.started=true;save()}
 app.innerHTML=`<div class="narrow stack">
 <div class="row apart">${button('batches','‹ Batches','',id)}<b>${esc(subjects[id][0])} · Batch ${i+1}</b></div>
 <div class="row">${button('openStudy','Study',recall?'grow':'grow on',i)}${button('openRecall','Recall',recall?'grow on':'grow',i)}${button('takeBatch',busy?'Resume quiz':g.attempts?'Retake quiz':'Start quiz','primary grow',i)}</div>
 <article class="panel stack">
 <div class="row apart"><span class="over">Card ${g.card+1} / ${g.ids.length}</span><span>${extra&&recall&&!reveal?extra[0]:line(t)}</span></div>
 <div class="bar"><i style="width:${100*(g.card+1)/g.ids.length}%"></i></div>
 ${recall&&!reveal?'':'<p class="small">'+esc(t.ctx)+'</p>'}${tag?'<span class="tag">'+esc(tag)+'</span>':''}
 <h2 class="prompt">${recall?esc(prompt||t.p[0]):prompt?esc(prompt):rich(t.p)}</h2>
 ${recall&&!reveal?button('revealCard','Show answer','wide lime'):`<div class="answer"><b>${extra?'Answer':'Worksheet answer'}</b>${!prompt&&t.a.length===1?rich(t.a[0][1]):esc(answer)}${extra?'<p>'+esc(extra[1])+'</p>':''}</div>
 ${prompt||t.extra.length||t.a.length>1?'<details><summary>Full study notes</summary>'+noteContent(t)+'</details>':''}
 ${recall?button('hideCard','Hide answer','wide'):''}`}
 </article>
 <div class="row apart">${button('prevCard','‹ Previous','','',!g.card)}${button('firstCard','Restart cards','','',!g.card)}
 ${g.card+1<g.ids.length?button('nextCard','Next ›','primary'):button('takeBatch',busy?'Resume quiz':'Quiz now','primary',i)}</div>
 </div>`
}
function takeBatch(i,missed=false){
 const g=prefs.plan.groups[i];
 if(g.run&&!g.run.done){openGroup(i,'practice');return}
 const keys=missed?g.miss:g.ids;if(!keys.length)return;
 g.run={keys:shuffled(keys),pos:0,right:0,errors:[],done:false,missed};
 prefs.plan.active=i;
 setChoices(g.run);openGroup(i,'practice')
}
function finishBatch(r){
 const g=activeGroup();
 if(!r.missed){
  g.attempts++;g.best=Math.max(g.best||0,r.right);
  g.score=scoreText(r);
 }
 g.miss=r.errors.slice()
}
function batchActions(){
 const p=prefs.plan,i=p.active,g=activeGroup();
 return `<div class="row">${g.miss.length?button('redoBatch','Retry missed ('+g.miss.length+')','lime',i):''}
 ${button('takeBatch','Retake whole batch','primary',i)}
 ${button('openStudy','Study again','primary',i)}${button('openRecall','Recall','primary',i)}
 ${i+1<p.groups.length?button('openStudy','Study batch '+(i+2)+' →','lime',i+1):button('batches','All batches','lime',id)}</div>`
}
function batchClick(act,x){
 switch(act){
  case 'batches':go(x+'/batches');break;
  case 'parts':$('parts').value=x;previewPlan();break;
  case 'makePlan':makePlan();break;
  case 'editPlan':batchesPage(true);break;
  case 'cancelPlan':batchesPage();break;
  case 'jumpGroup':$('group-'+x).scrollIntoView({block:'center'});break;
  case 'openStudy':openGroup(x,'deck');break;
  case 'openRecall':openGroup(x,'recall');break;
  case 'takeBatch':case 'redoBatch':takeBatch(x,act==='redoBatch');break;
  case 'revealCard':case 'hideCard':deckPage(act==='revealCard');break;
  case 'nextCard':case 'prevCard':case 'firstCard':{
   const g=activeGroup();
   g.card=act==='firstCard'?0:Math.max(0,Math.min(g.ids.length-1,g.card+(act==='nextCard'?1:-1)));
   save();deckPage();topPage();break
  }
 }
}

