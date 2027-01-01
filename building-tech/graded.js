// IDs distinguish repeated numbers in the handbook. Keep physical page order.
const key='ale.refresher.buildingTech.'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const letter=i=>String.fromCharCode(65+i)
const cache=new Map()
let volatile=false
function read(id){
  if(cache.has(id))return cache.get(id)
  try{return localStorage.getItem(key+id)}catch{return null}
}
function write(id,v){
  try{
    if(v==='')localStorage.removeItem(key+id)
    else localStorage.setItem(key+id,v)
    cache.delete(id)
  }catch{cache.set(id,v);volatile=true}
}
function align(node){
  const y=node.getBoundingClientRect().top-(document.querySelector('body>header')?.getBoundingClientRect().bottom||0)-12
  window.scrollBy({top:y,behavior:'instant'})
}
function review(r) {
  const response=read('answer.'+r.id)||''
  const pick=r.o.length && /^\d$/.test(response) && +response<r.o.length ? +response : -1
  const graded=r.a>=0
  const cuts=graded?(read('cuts.'+r.id)||'').split('').map(Number).filter(n=>n<r.o.length):[]
  const lost=cuts.includes(r.a)
  const done=pick>=0 || lost || (!r.o.length && read('seen.'+r.id)==='1')
  return {response,pick,graded,cuts,lost,done,correct:graded && !lost && pick===r.a}
}
function totals(states){
  let right=0,count=0,done=0,miss=[],gap=[]
  states.forEach((s,i)=>{
    if(!s.done){gap.push(i);return}
    done++
    if(s.graded){count++;if(s.correct)right++;else miss.push(i)}
  })
  return {right,count,done,miss,gap}
}

const number=r=>r.id==='251b'?'Follow-up to 251':'Item '+r.n
const scan=p=>'building-tech/'+p+'.webp'
function illustration([page,top,end]){
  return `<div class="bt-figure" style="aspect-ratio:1536/${end-top}">
    <img src="${scan(page)}" style="top:${-100*top/(end-top)}%" alt="Handbook illustration on page ${page}">
  </div>`
}
let data
export async function mount(host,id){
  if(!data)data=fetch(new URL('graded.json?v=1',import.meta.url)).then(r=>{
    if(!r.ok)throw Error(r.status)
    return r.json()
  }).catch(e=>{data=null;throw e})
  const {topics,items,sections,books,links,definitions}=await data
  if(!host.isConnected)return
  const pages=new Map(),byNumber=new Map()
  items.forEach((r,i)=>{
    if(!pages.has(r.p))pages.set(r.p,i)
    if(!byNumber.has(r.n))byNumber.set(r.n,[])
    byNumber.get(r.n).push(i)
  })
  const label=p=>'p. '+p+' · '+topics[p-231]
  const states=items.map(review)

  host.classList.add('rq','bt-items')
  host.innerHTML=`<div class="bt-title"><h2>Building Tech</h2><span>Study key · <a href="building-tech/Building-Tech.pdf" download>PDF</a></span></div>
    <details class="bt-info"><summary>About scoring · ${items.filter(r=>r.a>=0).length} graded · ${items.filter(r=>r.a<0).length} study only</summary><p>Independent study key, not an official JPT answer key. Your last attempt on each graded question counts. Trying it again clears that result. Written prompts, study plates and ambiguous questions have study notes only. Handwritten ticks on the scans are personal answers.</p></details>
    <div class="rq-tools">
      <select aria-label="Page and topic">${Array.from(pages,([p,i])=>'<option value="'+i+'">'+esc(label(p))+'</option>').join('')}</select>
      <form><label for="bt-number">Item</label><input type="number" id="bt-number" min="1" max="620" inputmode="numeric" required><button class="rq-primary">Go</button></form>
    </div>
    <details class="bt-find"><summary>Search questions and choices</summary>
      <input type="search" placeholder="Search Building Tech" aria-label="Search Building Tech"><div class="bt-results"></div>
    </details>
    <div class="bt-repeats"></div>
    <div class="bt-current"></div>`
  const el=s=>host.querySelector(s)
  const page=el('select'),input=el('#bt-number'),slot=el('.bt-current'),find=el('.bt-find')
  const search=el('[type=search]'),results=el('.bt-results')
  function display(i,move=true,open=-1){
    const r=items[i]
    if(!r)return

    write('last',r.id)
    if(move)history.replaceState(history.state,'','#refresher-bt-'+r.id)
    page.value=pages.get(r.p)
    input.value=r.n
    find.open=false
    const others=byNumber.get(r.n)
    el('.bt-repeats').innerHTML=others.length===1?'':others.map((x,j)=>
      `<button data-jump="${x}" aria-pressed="${x===i}">${r.n===251?(j?'Unnumbered follow-up':'Item 251'):'Occurrence '+(j+1)} · p. ${items[x].p}</button>`).join('')
    const sources=new Set([r.p])
    if(r.continues)sources.add(r.p+1)
    if(r.fig)sources.add(r.fig[0])
    const field='answer.'+r.id
    const {response,pick,graded,cuts,lost,done,correct}=states[i]
    const score=totals(states)
    const {right,count,miss,gap}=score
    const remaining=Math.min(2,r.o.length-1)
    const figure=r.fig?illustration(r.fig):''
    const study=[443,444,446,447,448].includes(r.n)
    const chosen=lost?r.a:pick
    const answer=graded?letter(r.a)+' · '+esc(r.o[r.a]):''
    const section=sections[r.section]
    const title=number(r)+' · JPT p. '+r.p
    const goNotes=j=>`<button class="bt-to-notes" data-notes="${j}">Go to Study Notes${j<0?'':' · '+letter(j)} ↗</button>`
    const caption=j=>[done&&j===r.a?'✓ Correct':'',j===pick?'Yours':'',cuts.includes(j)?'Eliminated':''].filter(Boolean).join(' · ')
    function describe(j){
      const detail=definitions[r.why[j]]
      if(detail)return esc(detail)
      if(j===r.a)return esc(r.h)
      if(graded)return `The deciding clue points to <strong>${answer}</strong>. ${esc(r.h)}`
      return esc(r.h)
    }
    const feedback=!done?(graded?
      `Choose an answer or eliminate up to ${remaining}. <small>Eliminating the correct answer counts as a mistake.</small>`:
      `<b>Study only · unscored</b> · ${r.o.length?'Pick a choice to compare it with the study guide.':study?'Review the drawing.':'Write your answer and compare it with the guide.'}`):
      `<div class="bt-result ${graded?correct?'bt-correct':'bt-incorrect':''}"><b>${graded?correct?'✓ Correct!':lost?'✕ You eliminated the correct answer.':'✕ Incorrect · You chose '+letter(pick):'Study only · unscored'+(pick>=0?' · You chose '+letter(pick):'')}</b>
        ${graded?'<div class="bt-key">Correct answer · '+answer+'</div>':''}
        <p>${esc(r.h)}</p>${goNotes(chosen)}</div>
        ${r.o.length?'<small>Tap a choice to see its explanation.</small>':''}`
    const options=r.o.map((v,j)=>{
      const cut=cuts.includes(j),visible=done||cut,tag=caption(j)
      const style=done&&j===r.a?'yes':done&&j===pick?(graded?'no':'maybe'):cut?'out':''
      const expanded=j===open&&visible
      return `<div class="rq-choice ${style}"><div class="rq-line">
        <button data-pick="${j}" ${visible?'aria-expanded="'+expanded+'"':''}><b>${letter(j)}</b><span>${esc(v)}</span>${tag?'<small>'+tag+'</small>':''}${visible?'<i>'+(expanded?'−':'+')+'</i>':''}</button>
        ${!visible&&graded&&cuts.length<remaining?'<button class="rq-cut" data-cut="'+j+'" aria-label="Eliminate '+letter(j)+'"><i>×</i>Eliminate</button>':''}
      </div>${expanded?'<div class="rq-copy"><p>'+(done?describe(j):'Ruled out. Finish the item to compare all choices.')+'</p>'+(done?goNotes(j):'')+'</div>':''}</div>`
    }).join('')
    const check=!done&&!r.o.length?'<button class="rq-primary" data-review>Compare with Study Notes</button>':''
    slot.innerHTML=`<article class="rq-box">
      <div class="rq-top">
        <div class="rq-row"><b>${title}</b><span>${i+1} of ${items.length}</span></div>
        <h2 class="jpt-text" tabindex="-1">${esc(r.t)}</h2>
        ${r.t.includes('[')?'<small>Brackets mark words that are faint in the original.</small>':''}
      </div>
      <div class="rq-inside">
        <div class="rq-row rq-stats"><span><b>${score.done} / ${items.length}</b> completed</span><span>Score <b>${right} / ${count}</b>${count?' · '+Math.round(100*right/count)+'%':''}</span></div>
        <div class="rq-progress"><i style="width:${score.done*100/items.length}%"></i></div>
        ${figure}
        ${r.note?`<details class="bt-note" ${r.n===495?'open':''}><summary>Handbook note</summary><p>${esc(r.note)}</p></details>`:''}
        <div class="rq-feedback" tabindex="-1" role="status">${feedback}</div>
        ${options || (study?'':`<label class="bt-written">Your answer<textarea rows="3" placeholder="Write your answer here">${esc(response)}</textarea></label>`)}
        ${check}
        ${r.blankD?'<p class="rq-stats">Choice D is blank in the handbook.</p>':''}
        <div class="bt-save rq-stats" role="status"></div>
        <div class="rq-controls"><button data-jump="${i-1}" ${i?'':'disabled'}>‹ Previous</button>
          <button data-gap ${gap.length?'':'disabled'}>Next blank</button>
          <button class="rq-primary" data-jump="${i+1}" ${i===items.length-1?'disabled':''}>Next ›</button></div>
        <div class="rq-controls">${miss.length?'<button data-miss>Review mistakes ('+miss.length+')</button>':''}${done||cuts.length?'<button data-retry>'+(r.o.length?'Try again':'Hide guide')+'</button>':''}</div>
        <details class="bt-source"><summary>Check original ${sources.size===1?'page':'pages'} ${[...sources].sort().join(', ')}</summary></details>
        <a class="bt-scans" href="#refresher-bt-${r.id}-scan">Browse all scans</a>
      </div>
    </article>`
    function showNotes(j){
      const y=window.scrollY
      const [topic,lesson,refs]=section
      const related=items.filter(x=>x!==r&&x.section===r.section).sort((x,z)=>Math.abs(x.n-r.n)-Math.abs(z.n-r.n)).slice(0,3)
      const link=links[r.id]
      const back='<button class="rq-primary" data-back>‹ Back to question '+r.n+'</button>'
      const panel=document.createElement('section')
      panel.className='rq-box bt-study'
      panel.innerHTML=`<div class="rq-top"><div class="rq-row"><b>${title}</b><span>Study Notes</span></div><h2 tabindex="-1">${esc(topic)}</h2></div>
        <div class="rq-inside">${back}
        ${j>=0?'<div class="bt-focus"><strong>'+letter(j)+' · '+esc(r.o[j])+'</strong> '+caption(j)+(r.why[j]>=0?'<p>'+describe(j)+'</p>':'')+'</div>':''}
        <h3>${graded?'Correct answer · '+answer:'Study guide'}</h3><p>${esc(r.h)}</p>
        ${figure}
        <h3>What to remember</h3><p>${esc(lesson)}</p>
        ${r.o.length?'<h3>Compare choices</h3>'+r.o.map((v,k)=>'<details '+(k===j?'open':'')+'><summary>'+letter(k)+' · '+esc(v)+' '+caption(k)+'</summary><p>'+describe(k)+'</p></details>').join(''):response?'<h3>Your answer</h3><p>'+esc(response)+'</p>':''}
        <h3>Further reading</h3><ul>${refs.map(code=>'<li>'+esc(books[code[0]])+' · PDF p. '+esc(code.slice(1))+'</li>').join('')}
        ${link?'<li><a href="'+esc(link[1])+'" target="_blank" rel="noopener">'+esc(link[0])+' ↗</a></li>':''}</ul>
        ${related.length?'<h3>Related recall</h3>'+related.map(x=>'<details><summary>'+number(x)+' · '+esc(x.t.slice(0,80))+(x.t.length>80?'…':'')+'</summary>'+(x.t.length>80?'<p>'+esc(x.t)+'</p>':'')+'<p>'+esc(x.h)+'</p></details>').join(''):''}
        ${back}</div>`
      const article=slot.firstElementChild
      article.hidden=true
      slot.append(panel)
      const returnToQuestion=()=>{
        panel.remove()
        article.hidden=false
        el('.rq-feedback').focus({preventScroll:true})
        window.scrollTo({top:y,behavior:'instant'})
      }
      panel.querySelectorAll('[data-back]').forEach(b=>b.onclick=returnToQuestion)
      panel.onkeydown=e=>{if(e.key==='Escape')returnToQuestion()}
      panel.querySelector('h2').focus({preventScroll:true})
      align(panel)
    }

    const source=el('.bt-source')
    source.ontoggle=()=>{
      if(!source.open||source.querySelector('img'))return
      for(const p of [...sources].sort()){
        const img=new Image(1536,2048)
        img.alt='Original JPT page '+p
        img.src=scan(p)
        source.append(img)
      }
    }
    const status=el('.bt-save')
    function report(){
      status.textContent=volatile?'Changes kept for this session only.':done||cuts.length||response?'Saved on this device.':''
    }
    report()
    const area=el('textarea')
    if(area)area.oninput=()=>{write(field,area.value);states[i]=review(r);report()}
    const next=list=>list.find(x=>x>i)??list[0]
    slot.onclick=e=>{
      const btn=e.target.closest('button')
      if(!btn||btn.disabled||!slot.contains(btn))return
      const {pick:raw,cut,notes,retry,review:see,miss:wrong,gap:blank}=btn.dataset
      if(notes!=null)return showNotes(+notes)
      if(blank!=null)return display(next(gap))
      if(wrong!=null)return display(next(miss))
      if(raw!=null && (done||cuts.includes(+raw)))return display(i,false,open===+raw?-1:+raw)
      let celebrate=false
      if(raw!=null){
        write(field,raw)
        celebrate=graded&&+raw===r.a
      }else if(cut!=null && graded && !done && cuts.length<remaining){
        write('cuts.'+r.id,cuts.join('')+cut)
      }else if(retry!=null){
        if(r.o.length)write(field,'')
        write('seen.'+r.id,'')
        write('cuts.'+r.id,'')
      }else if(see!=null)write('seen.'+r.id,'1')
      else return
      states[i]=review(r)
      display(i,false)
      if(states[i].done||retry!=null){
        const box=el('.rq-feedback')
        box.focus({preventScroll:true})
        align(box)
      }
      if(celebrate)window.aleCelebrate?.()
    }

    if(move){
      const top=host.getBoundingClientRect().top
      const offset=document.querySelector('body>header').getBoundingClientRect().bottom+10
      if(top<offset)window.scrollBy(0,top-offset)
      el('.jpt-text').focus({preventScroll:true})
    }
  }
  host.onclick=e=>{
    const b=e.target.closest('button[data-jump]')
    if(b&&!b.disabled)display(+b.dataset.jump)
  }
  page.onchange=()=>display(+page.value)
  el('form').onsubmit=e=>{e.preventDefault();input.blur();display(byNumber.get(input.valueAsNumber)?.[0])}
  const haystack=items.map(r=>[r.n,r.t,...r.o,r.note].join(' ').toLowerCase())
  search.oninput=()=>{
    const q=search.value.trim().toLowerCase()
    results.replaceChildren()
    if(!q)return
    const frag=document.createDocumentFragment()
    haystack.forEach((text,i)=>{
      if(!text.includes(q))return
      const b=document.createElement('button'),r=items[i]
      b.dataset.jump=i
      const k=text.indexOf(q),start=Math.max(0,k-34)
      const full=[r.n,r.t,...r.o,r.note].join(' ')
      b.textContent=number(r)+' · p. '+r.p+' — '+(start?'…':'')+full.slice(start||String(r.n).length+1,k+q.length+75)+(k+q.length+75<text.length?'…':'')
      frag.append(b)
    })
    if(!frag.childNodes.length)results.textContent='No matching items.'
    else results.append(frag)
    results.scrollTop=0
  }
  const target=id||read('last')
  display(Math.max(0,items.findIndex(r=>r.id===target)),false)
}
