// IDs distinguish repeated numbers in the handbook. Keep physical page order.
const key='ale.refresher.buildingTech.'
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const letter=i=>String.fromCharCode(65+i)
function read(id){try{return localStorage.getItem(key+id)}catch{return null}}
function write(id,v){
  try{
    if(v==='')localStorage.removeItem(key+id)
    else localStorage.setItem(key+id,v)
    return true
  }catch{return false}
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
  if(!data)data=fetch(new URL('items.json?v=1',import.meta.url)).then(r=>{
    if(!r.ok)throw Error(r.status)
    return r.json()
  }).catch(e=>{data=null;throw e})
  const {topics,items}=await data
  if(!host.isConnected)return
  const pages=new Map(),byNumber=new Map()
  items.forEach((r,i)=>{
    if(!pages.has(r.p))pages.set(r.p,i)
    if(!byNumber.has(r.n))byNumber.set(r.n,[])
    byNumber.get(r.n).push(i)
  })
  const label=p=>'p. '+p+' · '+topics[p-231]
  const session=new Map()

  host.classList.add('rq','bt-items')
  host.innerHTML=`<div class="bt-title"><h2>Building Tech</h2><span>Unscored practice · <a href="building-tech/Building-Tech.pdf" download>PDF</a></span></div>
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
  function display(i,move=true){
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
    const value=session.get(field)??read(field)??''
    const uncertain=r.t.includes('[')
    const study=[443,444,446,447,448].includes(r.n)
    const figure=r.fig?illustration(r.fig):''
    slot.innerHTML=`<article class="rq-box">
      <div class="rq-top">
        <div class="rq-row"><b>${number(r)} · JPT p. ${r.p}</b><span>${i+1} of ${items.length}</span></div>
        <h2 class="jpt-text" tabindex="-1">${esc(r.t)}</h2>
        ${uncertain?'<small>Brackets mark words that are faint in the original.</small>':''}
      </div>
      <div class="rq-inside">
        ${figure}
        ${r.o.length?r.o.map((v,j)=>`<div class="rq-choice"><div class="rq-line">
          <button type="button" data-pick="${j}" aria-pressed="${value===String(j)}"><b>${letter(j)}</b><span>${esc(v)}</span></button>
        </div></div>`).join(''):study?'':`<label class="bt-written">Your answer<textarea rows="3" placeholder="Write your answer here"></textarea></label>`}
        ${r.blankD?'<p class="rq-stats">Choice D is blank in the handbook.</p>':''}
        ${r.note?`<details class="bt-note" ${r.n===495?'open':''}><summary>Handbook note</summary><p>${esc(r.note)}</p></details>`:''}
        <div class="bt-save rq-stats" role="status"></div>
        <div class="rq-controls"><button data-jump="${i-1}" ${i?'':'disabled'}>‹ Previous</button>
          <button class="rq-primary" data-jump="${i+1}" ${i===items.length-1?'disabled':''}>Next ›</button></div>
        <details class="bt-source"><summary>Check original ${sources.size===1?'page':'pages'} ${[...sources].sort().join(', ')}</summary></details>
        <a class="bt-scans" href="#refresher-bt-${r.id}-scan">Browse all scans</a>
      </div>
    </article>`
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
    function update(v,save){
      if(save)session.set(field,v)
      const persisted=save?write(field,v):read(field)===v
      status.textContent=study?'':v===''?(r.o.length?'Select a choice. Tap it again to clear.':'') :
        (r.o.length?'Choice '+letter(Number(v)):'Answer')+(persisted?' saved on this device.':' kept for this session.')
    }
    update(value,false)
    const area=el('textarea')
    if(area){
      area.value=value
      area.oninput=()=>update(area.value,true)
    }
    const buttons=slot.querySelectorAll('button[data-pick]')
    for(const b of buttons)b.onclick=()=>{
      const v=b.getAttribute('aria-pressed')==='true'?'':b.dataset.pick
      for(const c of buttons)c.setAttribute('aria-pressed',String(c.dataset.pick===v))
      update(v,true)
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
