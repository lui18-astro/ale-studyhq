// Short meanings for visible page text. No input values or sentences are sent.
(() => {
  'use strict';
  const url=new URL('word-meanings.json?v=1',document.currentScript.src);
  const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()
    .replace(/’/g,"'").replace(/[\u2010-\u2014]/g,'-').replace(/\s+/g,' ').trim();
  const has=(obj,key)=>Object.prototype.hasOwnProperty.call(obj,key);
  const forms=w=>[w,w.replace(/'s$/,''),w.replace(/ies$/,'y'),w.replace(/s$/,''),
    w.replace(/es$/,''),w.replace(/ied$/,'y'),w.replace(/(?:ing|ed)$/,'e'),
    w.replace(/(?:ing|ed|er|ly|est)$/,''),w.replace(/(.)\1(?:ing|ed)$/,'$1')];
  let book;
  function dictionary() {
    if (!book) book=fetch(url).then(r=>{
      if(!r.ok) throw Error();
      return r.json();
    }).catch(()=>{book=null;return null});
    return book;
  }
  // Only start downloading the glossary when someone interacts with text.
  function brief(text) {
    let s=text.trim().replace(/\s+/g,' ').replace(/^[-•]\s*/,'')
      .replace(/^(?:refers to |means |shall mean )/i,'').split(/(?<=[a-z]{3}[.!?])\s+(?=[A-Z])/)[0];
    const parts=s.split(' ');
    if (parts.length>18 || s.length>128) {
      const short=s.split(/[,;] | — | \(e\.g\.| such as | especially | including | which /)[0];
      if(short.split(' ').length>=5) s=short;
    }
    if(s.split(' ').length>19 || s.length>135) s=s.split(' ').slice(0,18).join(' ').slice(0,132).replace(/[,;: ]+$/,'')+'…';
    s=s.replace(/[,;:]+$/,'');
    return s[0]?.toUpperCase()+s.slice(1)+(/[.!?…]$/.test(s)?'':'.');
  }
  const skipPhrase=new Set('a an the it of for by with in on at or to is as and his her this that was are were'.split(' '));
  function local(hit,dict) {
    const w=normalize(hit.word);
    if(/^\d+(?:st|nd|rd|th)$/.test(w)) return [hit.word,'Position '+parseInt(w,10)+' in a sequence.'];
    if(/^\d+$/.test(w)){
      const prefix=normalize(hit.text.slice(Math.max(0,hit.start-7),hit.start)).match(/(ra|pd|bp)\s*$/);
      const law=prefix && prefix[1]+' '+w;
      if(law && dict && has(dict.ale,law))return [law.toUpperCase(),dict.ale[law]];
      const value=Number(w);
      const year=hit.text.slice(hit.start+w.length).trim().match(/^(bc|ad|bce|ce)\b/i);
      if(value>0 && year) return [hit.word,'Year in century '+Math.ceil(value/100)+' '+year[1].toUpperCase()+'.'];
      return [hit.word,'A numerical value of '+value.toLocaleString('en-US')+'.'];
    }
    if(!dict)return;
    const {ale,english}=dict;
    const keys=forms(w);
    // Expand a phrase only if the tapped word actually belongs to it.
    if (!skipPhrase.has(w)) {
      const matches=[...hit.text.matchAll(/[\p{L}\p{M}\p{N}’'-]+/gu)];
      const i=matches.findIndex(m=>m.index<=hit.start && hit.start<m.index+m[0].length);
      if(i>=0) for(let length=5;length>=2;length--){
        for(let start=Math.max(i-length+1,0);start<=i && start+length<=matches.length;start++){
          const a=matches[start],b=matches[start+length-1];
          const label=hit.text.slice(a.index,b.index+b[0].length);
          if(!/^[^\n,.!?;:]+$/.test(label))continue;
          const key=normalize(label);
          if(has(ale,key))return [label,ale[key]];
        }
      }
    }
    for(const bank of [ale,english])for(const key of keys)if(has(bank,key))return [hit.word,bank[key]];
    if (/^[a-z]$/.test(w))return [hit.word,'Letter '+(w.charCodeAt(0)-96)+' of the English alphabet.'];
    if(w.includes('-')){
      const last=w.split('-').pop();
      for(const key of forms(last))if(has(ale,key))return [last,ale[key]];
    }
  }
  const cache=new Map();
  async function getJSON(address,signal){
    const r=await fetch(address,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if(!r.ok)throw Error();
    return r.json();
  }
  async function online(word,signal) {
    const key=word.toLowerCase().replace(/’/g,"'").replace(/'s$/,'');
    if(cache.has(key))return cache.get(key);
    if(!/^[\p{L}\p{M}’'-]{2,48}$/u.test(key))return;
    const term=encodeURIComponent(key);
    const dictionaryEntry=async()=>{
      const data=await getJSON('https://api.dictionaryapi.dev/api/v2/entries/en/'+term,signal);
      const d=data.flatMap(entry=>entry.meanings||[]).flatMap(m=>m.definitions||[])
        .map(d=>d.definition).find(x=>x && !/^(alternative|plural of|simple past|obsolete|archaic)/i.test(x));
      if(!d)throw Error();
      return [word,d,'Wiktionary','https://en.wiktionary.org/wiki/'+term];
    };
    const nameEntry=async()=>{
      const data=await getJSON('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=description&titles='+encodeURIComponent(word),signal);
      const page=data.query?.pages?.[0];
      if(!page?.description || /disambiguation|Wikimedia/i.test(page.description))throw Error();
      return [word,page.description,'Wikipedia','https://en.wikipedia.org/wiki/'+encodeURIComponent(page.title)];
    };
    const tasks=/^\p{Lu}/u.test(word)?[nameEntry,dictionaryEntry]:[dictionaryEntry,nameEntry];
    for(const task of tasks){
      if(signal.aborted)return;
      try{const entry=await task();cache.set(key,entry);return entry}catch{}
    }
  }
  const style=document.createElement('style');
  style.textContent=`
    #ale-meaning{position:fixed;inset:auto;box-sizing:border-box;margin:0;padding:13px 36px 14px 16px;z-index:2147483647;
      background:#123832;color:#f4faf8;border:1px solid #ffffff36;border-radius:15px;
      width:min(306px,calc(100vw - 18px));box-shadow:0 7px 24px #071f2540;text-align:left;
      font:500 15px/1.38 system-ui,sans-serif;letter-spacing:normal;overflow:visible;
      overflow-wrap:anywhere;user-select:text;touch-action:manipulation;pointer-events:auto}
    #ale-meaning::after{content:"";width:12px;height:12px;position:absolute;background:#123832;
      transform:rotate(45deg);bottom:-6px;left:calc(var(--arrow) - 6px);border-radius:1px}
    #ale-meaning.below::after{top:-6px;bottom:auto}
    #ale-meaning strong{display:block;color:#c7ef71;font:750 16px/1.28 system-ui,sans-serif;margin:0 0 5px}
    #ale-meaning .meaning-copy{color:#f4faf8;display:block;font:inherit;overflow:auto;overscroll-behavior:contain;
      max-height:min(150px,32vh)}
    #ale-meaning a{display:block;color:#c7ef71;font-size:12px;text-decoration:underline;margin-top:5px}
    #ale-meaning button{display:grid;place-items:center;position:absolute;top:3px;right:3px;border:0;
      width:32px;min-height:32px;height:32px;color:#fff;background:transparent;cursor:pointer;
      border-radius:50%;margin:0;padding:0;font:400 22px/1 system-ui;touch-action:manipulation}
    #ale-meaning button:hover,#ale-meaning button:focus-visible{background:#ffffff24}
  `;
  document.head.append(style);
  let active=null, frame=0;
  function close(){
    if(!active)return;
    active.controller.abort();
    active.observer.disconnect();
    clearTimeout(active.timeout);
    active.el.remove();
    active=null;
  }
  function position(){
    frame=0;
    if(!active)return;
    const {hit,el}=active;
    if(!hit.node.isConnected || hit.range.collapsed)return close();
    const v=window.visualViewport, x0=v?.offsetLeft||0,y0=v?.offsetTop||0;
    const x1=x0+(v?.width||innerWidth), y1=y0+(v?.height||innerHeight);
    const top=Math.max(y0,hit.header?.getBoundingClientRect().bottom||0);
    const bottom=Math.min(y1,hit.nav?.getBoundingClientRect().top??y1);
    const r=hit.range.getClientRects()[hit.line]||hit.range.getBoundingClientRect();
    let t=top,b=bottom,l=x0,h=x1;
    for(const parent of hit.clips) {
      const rect=parent.getBoundingClientRect();
      t=Math.max(t,rect.top);b=Math.min(b,rect.bottom);
      l=Math.max(l,rect.left);h=Math.min(h,rect.right);
    }
    if(!r.height || r.bottom<=t || r.top>=b || r.right<=l || r.left>=h){el.style.visibility='hidden';return}
    el.style.visibility='visible';
    el.style.maxWidth=Math.max(100,x1-x0-18)+'px';
    const w=el.offsetWidth, height=el.offsetHeight, mid=(r.left+r.right)/2;
    const x=Math.max(x0+9,Math.min(mid-w/2,x1-w-9));
    const below=r.top-height-12<top && (bottom-r.bottom>r.top-top);
    const y=below?r.bottom+12:r.top-height-12;
    el.style.left=x+'px';
    el.style.top=Math.max(y0+5,Math.min(y,y1-height-5))+'px';
    el.style.setProperty('--arrow',Math.max(16,Math.min(mid-x,w-16))+'px');
    el.classList.toggle('below',below);
  }
  function schedule(){
    if(active&&!frame)frame=requestAnimationFrame(position);
  }
  async function open(hit){
    close();
    const el=document.createElement('div');
    el.id='ale-meaning';
    el.setAttribute('role','dialog');
    el.setAttribute('aria-label','Word meaning');
    const label=document.createElement('strong'),copy=document.createElement('span'),button=document.createElement('button');
    label.textContent=hit.word;
    copy.className='meaning-copy';
    copy.setAttribute('aria-live','polite');
    copy.textContent='Looking up…';
    button.type='button';
    button.textContent='×';
    button.setAttribute('aria-label','Close definition');
    button.onclick=e=>{e.stopPropagation();close()};
    el.append(label,copy,button);
    const modal=hit.node.parentElement.closest('dialog[open]');
    (modal||document.body).append(el);
    const observer=new MutationObserver(()=>{if(!hit.node.isConnected)close();else schedule()});
    observer.observe(document.body,{childList:true,subtree:true});
    const controller=new AbortController();
    const state=active={hit,el,observer,controller};
    position();
    const dict=await dictionary();
    if(active!==state)return;
    let answer=local(hit,dict);
    if(!answer){
      state.timeout=setTimeout(()=>controller.abort(),4300);
      answer=await online(hit.word,controller.signal);
      clearTimeout(state.timeout);
    }
    if(active!==state)return;
    if(answer){
      label.textContent=answer[0];
      copy.textContent=brief(answer[1]);
    } else copy.textContent=navigator.onLine?'No clear definition found.':'No offline definition available.';
    if(answer?.[3] || !answer){
      const link=document.createElement('a');
      link.textContent=answer?.[2]||'Search dictionary';
      link.href=answer?.[3]||'https://en.wiktionary.org/wiki/Special:Search?search='+encodeURIComponent(hit.word);
      link.rel='noopener noreferrer';
      link.target='_blank';
      el.append(link);
    }
    position();
  }
  for(const type of ['scroll','resize']){
    window.addEventListener(type,schedule,{capture:true,passive:true});
    window.visualViewport?.addEventListener(type,schedule,{passive:true});
  }
  for(const type of ['pagehide','hashchange','popstate'])window.addEventListener(type,close);
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){e.preventDefault();e.stopImmediatePropagation();close()}},true);
  // A word on an answer button needs a brief second-tap window. Tapping
  // the letter or blank area, keyboard selection and handwriting stay immediate.
  const delay=335;
  let contact=null, last=null, pending=null, block=null;
  const time=()=>performance.now();
  const action='button,a[href],summary,label,[role="button"],[data-action],[data-act]';
  const excluded='#ale-meaning,.reading-zoom,input,textarea,option,select,[contenteditable=true],[contenteditable=""]';
  function locate(x,y){
    const range=window.aleWordAt?.(x,y);
    if (!range) return;
    const node=range.startContainer,parent=node.parentElement;
    if(!parent||parent.closest(excluded))return;
    const word=range.toString().replace(/^[-'’]+|[-'’]+$/g,'');
    if(!word || word.length>80 || !/[\p{L}\p{N}]/u.test(word))return;
    const lines=Array.from(range.getClientRects());
    const line=lines.findIndex(r=>y>=r.top-5 && y<=r.bottom+5 && x>=r.left-4 && x<=r.right+4);
    if(line<0)return;
    const dialog=parent.closest('dialog[open]');
    const header=dialog?.querySelector('.hn-bar')||document.querySelector('body>header');
    const nav=dialog?null:document.getElementById('nav');
    const clips=[];
    for(let p=parent.parentElement;p&&p!==document.body;p=p.parentElement){
      if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflow))clips.push(p);
    }
    return {node,range,line,word,start:range.startOffset,text:node.data,clips,
      header:header?.contains(parent)?null:header,nav:nav?.contains(parent)?null:nav};
  }
  function clearPending(){
    if(pending)clearTimeout(pending.timer);
    pending=null;
    last=null;
  }
  function cancelGesture(){
    if(contact?.second)clearPending();
    contact=null;
  }
  function stop(e){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation()}
  const on=(event,fn)=>window.addEventListener(event,fn,{capture:true,passive:false});
  on('pointerdown',e=>{
    if(!e.isPrimary || e.button!==0 || e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||
        e.target.closest(excluded)||e.defaultPrevented){
      cancelGesture();clearPending();return;
    }
    block=null;
    const x=e.clientX,y=e.clientY;
    const second=last && time()-last.time<=delay && last.kind===e.pointerType &&
      Math.hypot(x-last.x,y-last.y)<28;
    if(second && pending)clearTimeout(pending.timer);
    else if(!second)clearPending();
    contact={x,y,id:e.pointerId,kind:e.pointerType,time:time(),second};
  });
  on('pointercancel',cancelGesture);
  on('pointermove',e=>{
    if(contact?.id===e.pointerId && Math.hypot(e.clientX-contact.x,e.clientY-contact.y)>9)cancelGesture();
  });
  on('pointerup',e=>{
    if(contact?.id!==e.pointerId)return;
    const p=contact;
    contact=null;
    if(e.defaultPrevented || time()-p.time>390 || Math.hypot(e.clientX-p.x,e.clientY-p.y)>9){
      if(p.second)clearPending();
      return;
    }
    const hit=locate(p.x,p.y);
    if(!hit){clearPending();return}
    if(p.second && last && last.hit.node===hit.node && last.hit.start===hit.start){
      clearPending();
      block={x:p.x,y:p.y,until:time()+520};
      stop(e);
      const sel=window.getSelection();
      if(sel?.anchorNode===hit.node)sel.removeAllRanges();
      open(hit);
    }else{
      clearPending();
      last={hit,x:p.x,y:p.y,kind:p.kind,time:time()};
    }
  });
  on('click',e=>{
    if(!e.detail || e.target.closest(excluded) || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(block && time()<block.until && Math.hypot(e.clientX-block.x,e.clientY-block.y)<24){stop(e);return}
    if(!last || time()-last.time>delay || Math.hypot(e.clientX-last.x,e.clientY-last.y)>20)return;
    const control=e.target.closest(action);
    if(!control || !control.contains(last.hit.node) || control.disabled)return;
    stop(e);
    const node=last.hit.node, target=e.target;
    pending={timer:setTimeout(()=>{
      pending=null;
      if(node.isConnected && control.contains(node)&&!control.disabled){
        (target.isConnected && typeof target.click==='function'?target:control).click();
      }
    },delay)};
  });
  on('dblclick',e=>{if(block && time()<block.until && !e.target.closest(excluded))stop(e)});
  for (const type of ['pagehide','hashchange','popstate','blur']){
    window.addEventListener(type,()=>{contact=null;clearPending()});
  }
})();
