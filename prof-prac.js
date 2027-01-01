// JPT pp. 102–151. The question numbers are stable identifiers.
const topics=[
 [1,'Lot sizes & housing'],[21,'Professional fees'],[49,'Project fee calculations'],[65,'Compensation methods'],
 [82,'Practice & responsibilities'],[104,'Firms & partnerships'],[120,'Parking'],[128,'Accessibility'],
 [159,'Permits & construction'],[173,'Violations & easements'],[191,'Plans & documents'],[202,'Furniture & open space'],
 [207,'Fire protection'],[215,'Doors & exits'],[227,'Stairs & room standards'],[247,'Air space & elevators'],
 [260,'Public ways'],[265,'Planning & design'],[283,'RA 9266'],[294,'Contracts & bonds'],
 [300,'Fire safety & travel'],[314,'Housing & site controls'],[325,'Surveys, titles & permits'],[344,'Green Building Code'],
 [347,'Architect selection & SPP'],[366,'Contract documents'],[376,'Specifications'],[381,'Fees & registration'],
 [388,'Open spaces & setbacks'],[396,'Laws & codes'],[405,'Environmental review'],[413,'Housing & procurement'],
 [419,'Project costs'],[423,'Professional ethics']
]
const storage='ale.refresher.profprac.v1', url='#refresher-pp'
let book
export async function mount(host,esc){
 const rows=await (book??=fetch('prof-prac.json?v=1').then(async r=>{
   if(!r.ok)throw Error()
   const items=await r.json()
   if(items.length!==428||items.some((x,i)=>x.n!==i+1||!x.t||x.d.length!==x.o.length))throw Error()
   return items
 }).catch(error=>{book=null;throw error}))
 if(!host.isConnected)return
 let s={n:1,a:{},cuts:{},draft:{},bonus:null},saved=true
 try{const prior=JSON.parse(localStorage.getItem(storage));if(prior?.a&&prior.cuts&&prior.draft&&rows[prior.n-1])s=prior}catch{saved=false}
 const match=location.hash.match(/^#pp-study-(\d+)-([A-D])$/)
 if(match&&rows[+match[1]-1])s.n=+match[1]
 let open=-1
 const save=()=>{try{localStorage.setItem(storage,JSON.stringify(s));saved=true}catch{saved=false}}
 const topic=n=>topics.filter(([i])=>i<=n).at(-1)
 function draw(){
   const {n,a,cuts,draft}=s,x=rows[n-1],{k,o,h,p,case:scenario}=x,L=x.letters||'ABCD'
   const picked=a[n],done=picked!==undefined,removed=cuts[n]||[],graded=k>=0,review=match&&+match[1]===n
   const answered=rows.filter(r=>a[r.n]!==undefined),marked=answered.filter(r=>r.k>=0),miss=marked.filter(r=>a[r.n]!==r.k)
   const right=marked.length-miss.length,count=marked.length
   const status=!done?'':!graded?'Reviewed · unscored':(picked===k?'Correct':picked===-1?'Incorrect · correct choice eliminated':'Incorrect')+' · '+L[k]+' is correct'
   const note=j=>`<a class="note-jump" href="#pp-study-${n}-${'ABCD'[j]}">Go to Study Notes →</a>`
   const banner=`<div class="rq-top"><div class="rq-row"><b>Item ${n} / 428</b><span>JPT p. ${p}</span></div>${scenario?' <p class="pp-case">'+esc(scenario)+'</p>':''}<h2 class="jpt-text">${esc(x.t)}</h2>${graded?'':'<small>'+(!o.length?'Written practice':'Practice only')+' · unscored</small>'}</div>`
   const follow=n===122?`<div class="pp-follow"><b>Parking dimension for Articulated Truck</b>
    <p>Follow-up · unscored</p>${['3.00 m × 6.00 m','4.00 m × 5.00 m','3.60 m × 12.00 m','3.60 m × 18.00 m'].map((v,i)=>`<button data-truck="${i}" class="${s.bonus===i?'rq-primary':''}">${'EFGH'[i]} · ${v}</button>`).join('')}
    ${s.bonus!=null||review?'<p><b>H · 3.60 m × 18.00 m.</b> The articulated vehicle needs 6 m more length than the standard truck. E and F are too short for either truck. G fits the standard truck.</p>':''}</div>`:''
   if(review){
    const j=o.length?Math.min(o.length-1,'ABCD'.indexOf(match[2])):0
    const other=rows.filter(r=>r.n!==n&&((x.r.length&&r.r.some(t=>t[1]&&x.r.some(u=>u[0]===t[0]&&u[1]===t[1])))||r.o.length&&r.o.join('|')===o.join('|'))).sort((a,b)=>Math.abs(n-a.n)-Math.abs(n-b.n)).slice(0,3)
    const compare=o.map((v,i)=>`<details ${i===j?'open':''}><summary>${L[i]} · ${esc(v)}${i===k?' ✓':''}</summary><p>${esc(x.d[i])}</p></details>`).join('')
    host.innerHTML=`<div class="pp-reader"><a class="pp-back" href="${url}">‹ Back to question ${n}</a>
      <div class="rq-row"><h2>Study Notes</h2><span>${esc(topic(n)[1])}</span></div>
      <div class="rq-box">${banner}<div class="rq-inside">
      <b>${graded?'Answer · '+L[k]:'Study guide · unscored'}</b><p>${esc(h)}</p>
      ${o.length?'<h3>Compare choices</h3>'+compare:draft[n]?'<h3>Your response</h3><p>'+esc(draft[n])+'</p>':''}
      ${follow}
      ${x.r.length?'<h3>From the study tables</h3>'+x.r.map(([title,id,desc,answer],i)=>`<details ${i===0?'open':''}><summary>${esc(title)}${id?' · '+esc(id):''}${answer.length<74&&answer?' · '+esc(answer):''}</summary><p>${esc(desc)}</p>${answer.length>=74?'<p><b>'+esc(answer)+'</b></p>':''}</details>`).join(''):''}
      ${other.length?'<h3>Related recall</h3>'+other.map(r=>`<details><summary>Item ${r.n} · ${esc(r.t.slice(0,80))}${r.t.length>80?'…':''}</summary>${r.t.length>80?'<p>'+esc(r.t)+'</p>':''}<p>${esc(r.h)}</p></details>`).join(''):''}
      <a href="${url}" class="note-jump">‹ Back to question ${n}</a></div></div></div>`
    return
   }
   const controls=topics.map(([from,name],i)=>`<option value="${from}" ${topic(n)[0]===from?'selected':''}>${from}–${(topics[i+1]?.[0]||429)-1} · ${esc(name)}</option>`).join('')
   const options=o.map((v,i)=>{
    const cut=removed.includes(i),visible=done||cut,expanded=visible&&open===i
    const style=done&&i===k?'yes':done&&picked===i&&graded?'no':cut?'out':''
    const tag=cut?(done&&i===k?'Correct · eliminated':'Eliminated'):done&&picked===i?(graded?i===k?'✓ Yours':'✕ Yours':'Yours'):done&&i===k?'✓ Correct':''
    return `<div class="rq-choice ${style}"><div class="rq-line">
       <button data-pick="${i}" ${visible?'aria-expanded="'+expanded+'"':''}><b>${L[i]}</b><span>${esc(v)}</span>${tag?'<small>'+tag+'</small>':''}${visible?'<i>'+(expanded?'−':'+')+'</i>':''}</button>
       ${!visible&&removed.length<2?'<button class="rq-cut" data-cut="'+i+'" aria-label="Eliminate '+L[i]+'"><i>×</i>Eliminate</button>':''}</div>
       ${expanded?'<div class="rq-copy">'+(done||!/^([\d]|php)/i.test(v)?'<p>'+esc(x.d[i])+'</p>':'<p>Eliminated. Answer to compare the figures.</p>')+(done?note(i):'')+'</div>':''}</div>`
   }).join('')
   const feedback=done?`<strong>${status}</strong><div class="rq-compare">${esc(h)}</div>${note(picked>=0?picked:Math.max(k,0))}${o.length?'<small>Tap any choice for its explanation.</small>':''}`:o.length?
    `<b>${o.length-removed.length} choices left</b> · Choose an answer or eliminate up to two.${graded?'<small>Eliminating the correct answer counts as a mistake.</small>':''}`:'Write your response, then compare it with the study note.'
   host.innerHTML=`<div class="rq-tools"><select aria-label="Jump to topic">${controls}</select><form><label for="pp-num">Item</label><input type="number" inputmode="numeric" min="1" max="428" id="pp-num" required value="${n}"><button>Go</button></form></div>
     <div class="rq-box">${banner}<div class="rq-inside">
     <div class="rq-row rq-stats"><span><b>${answered.length} / 428</b> answered</span><span>Score <b>${right} / ${count}</b>${count?' · '+Math.round(100*right/count)+'%':''}</span></div>
     <div class="rq-progress"><i style="width:${answered.length*100/428}%"></i></div>
     <div class="rq-feedback" role="status">${feedback}</div>
     ${o.length?'<div class="rq-typed-options">'+options+'</div>':'<div class="rq-discuss"><label for="pp-answer">Your response</label><textarea id="pp-answer">'+esc(draft[n]||'')+'</textarea>'+(!done?'<button class="rq-primary" data-pp="discuss">Review response</button>':'')+'</div>'}
     ${done?follow:''}</div></div>
     <div class="rq-controls"><button data-pp="prev" ${n===1?'disabled':''}>‹ Previous</button><button data-pp="gap" ${answered.length===428?'disabled':''}>${answered.length===428?'All answered':'Next blank'}</button><button class="rq-primary" data-pp="next" ${n===428?'disabled':''}>Next ›</button></div>
     <div class="rq-controls">${miss.length?'<button data-pp="miss">Review mistakes ('+miss.length+')</button>':''}${done||removed.length?'<button data-pp="retry">Retry item</button>':''}</div>
     <div class="pp-foot">${saved?'Progress saved on this device.':'Storage unavailable. Keep this page open.'} <details><summary>About the answers</summary>Professional Practice &amp; Building Laws · JPT pp. 102–151. Questions transcribed from photos. Study answers are independently prepared, with no official answer key supplied. Ambiguous items and written exercises are unscored. For code questions, check the applicable edition.</details></div>`
   const jump=num=>{if(!rows[num-1])return;s.n=num;open=-1;save();draw();window.scrollTo(0,0)}
   host.querySelector('form').onsubmit=e=>{e.preventDefault();jump(host.querySelector('input').valueAsNumber)}
   host.querySelector('select').onchange=e=>jump(+e.target.value)
   const text=host.querySelector('textarea')
   if(text)text.oninput=e=>{s.draft[n]=e.target.value;save()}
   host.onclick=e=>{
    const b=e.target.closest('button')
    if(!b||b.disabled||b.closest('form'))return
    const {pp,cut,pick,truck}=b.dataset
    if(truck!=null)s.bonus=+truck
    else if(pp==='next'||pp==='prev')return jump(n+(pp==='next'?1:-1))
    else if(pp==='gap'||pp==='miss'){
      const seq=pp==='gap'?rows.filter(r=>a[r.n]===undefined):miss
      return jump((seq.find(r=>r.n>n)||seq[0]).n)
    }else if(pp==='retry'){delete a[n];delete cuts[n];if(n===122)s.bonus=null;open=-1}
    else if(pp==='discuss')a[n]=-2
    else if(cut!=null&&!done&&!removed.includes(+cut)&&removed.length<2){
     cuts[n]=[...removed,+cut];open=+cut
     if(+cut===k)a[n]=-1
    }else if(pick!=null){
     if(done||removed.includes(+pick))open=open===+pick?-1:+pick
     else{a[n]=+pick;open=+pick}
    }else return
    save();draw()
    if(pick!=null&&!done&&graded&&!removed.includes(+pick)&&+pick===k)window.aleCelebrate?.()
   }
 }
 save();draw()
}

