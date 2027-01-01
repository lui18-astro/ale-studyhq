// Annotations are local to the visible screen. No toolbar or persistent storage.
(() => {
  'use strict';
  const app = document.getElementById('app');
  if (!app || !window.PointerEvent) return;
  const header = document.querySelector('body > header');
  const nav = document.getElementById('nav');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.setAttribute('aria-hidden','true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147483645';
  const style = document.createElement('style');
  style.textContent = [
    '::highlight(ale-study-ink){background-color:rgba(255,230,0,.50);color:inherit}',
    '#app{-webkit-touch-callout:none}',
    '#app :is(input,textarea,[contenteditable=true]){-webkit-touch-callout:default}',
    'html.ale-pen-near #app,html.ale-pen-near #app *{touch-action:none!important}'
  ].join('\n');
  document.head.append(style);
  const nativeHighlights = window.CSS?.highlights && window.Highlight ? new Highlight() : null;
  if (nativeHighlights) CSS.highlights.set('ale-study-ink',nativeHighlights);

  const HOLD = 430, PALM_DELAY = 450, PEN_TAP_SLOP = 7;
  const stable = 'p.question,.choice-row,.jpt-text,.rq-choice,.pp-case,.prompt,.rq-original';
  const reader = () => app.querySelector('.hn-reader[open]');
  let dialog = reader(), question = '', marks = [], gesture = null, frame = 0;
  let penUntil = 0, penTimer = 0;
  const ignored = new Set();
  const palms = new Set();
  const viewport = window.visualViewport;
  const magnification = () => viewport?.scale || 1;
  let inkScale = magnification(), zoomTimer;
  const blockedClicks = [];
  let tap = null, multiTouch = false;
  const now = () => performance.now();
  const penActive = () => gesture?.kind === 'pen' || now() < penUntil;
  const listen = (name,fn,passive=true) => window.addEventListener(name,fn,{capture:true,passive});
  function questionKey() {
    const title = app.querySelector('p.question,.jpt-text,.pp-case,.prompt,.rq-original');
    if (!title || dialog) return '';
    const count = app.querySelector('.quizhead .count,.rq-top b,.panel.stack .row b');
    return (count?.textContent || '')+'|'+(app.querySelector('#rq-num,#pp-num')?.value || '')+'|'+title.textContent;
  }
  // Resolve the displayed choices when writing finishes. A match uses the
  // actual answer button, including its original scoring and explanation code.
  const choices='.choice-row button[data-action="answer"],.optrow button[data-act="answer"],.rq-line > button[data-pick]';
  const available=b=>!b.disabled && !b.hasAttribute('aria-expanded');
  function quizButtons() {
    if (dialog || !window.aleInkMatch || document.hidden || document.querySelector('dialog[open],.toa-lightbox')) return null;
    const buttons=Array.from(app.querySelectorAll(choices));
    return buttons.length>=2 && buttons.some(available) ? buttons : null;
  }
  let batch=[], owner=null, gradeTimer=0, lastStroke=0;
  function forgetWriting() {
    clearTimeout(gradeTimer);
    batch=[]; owner=null;
  }
  function gradeWriting() {
    const buttons=quizButtons();
    if (gesture || !buttons || buttons[0]!==owner) return;
    if (tap && now()-tap.start<350) {
      gradeTimer=setTimeout(gradeWriting,360);
      return;
    }
    const labels=buttons.map(b=>(b.querySelector('.option-label') || b.querySelector(':scope > span'))?.textContent.trim() || '');
    const candidate=buttons[window.aleInkMatch(batch.map(entry=>entry.points),labels)];
    if (candidate && candidate.isConnected && available(candidate)) {
      forgetWriting();
      candidate.click();
    }
  }
  function dotNearStem(g) {
    return batch.slice(-5).some(({points})=>{
      const a=points[0], b=points[points.length-1];
      const h=Math.abs(a[1]-b[1]), top=a[1]<b[1]?a:b;
      return h>=9 && Math.abs(a[0]-b[0])<h*.42 && Math.abs(top[0]-g.x)<Math.max(6,h*.32)
        && g.y<top[1] && top[1]-g.y<h*.95;
    });
  }
  function queueWriting(g) {
    if (g.owner!==quizButtons()?.[0]) return forgetWriting();
    if (owner!==g.owner || now()-lastStroke>3500) forgetWriting();
    lastStroke=now();
    owner=g.owner;
    batch.push({points:g.points,mark:g.mark});
    clearTimeout(gradeTimer);
    gradeTimer=setTimeout(gradeWriting,1250);
  }
  function bounds() {
    const top = (dialog?.querySelector('.hn-bar') || header)?.getBoundingClientRect().bottom || 0;
    const box = dialog?.getBoundingClientRect();
    const readerBottom=dialog ? 0 : app.querySelector('.bt-bar')?.getBoundingClientRect().bottom || 0;
    return [box?.left || 0,Math.max(top,readerBottom),box?.right ?? innerWidth,box?.bottom ?? nav?.getBoundingClientRect().top ?? innerHeight];
  }
  function clip([left,top,right,bottom]) {
    ctx.beginPath();
    ctx.rect(left,top,Math.max(0,right-left),Math.max(0,bottom-top));
    ctx.clip();
  }
  function paint() {
    frame = 0;
    if (canvas.hidden) return;
    // Keep coordinates in layout pixels. The browser moves and zooms the
    // overlay with the document. Only the backing bitmap needs extra detail.
    const area = Math.max(1,canvas.clientWidth*canvas.clientHeight);
    const d = Math.min(3,(window.devicePixelRatio || 1)*inkScale,
      Math.max(1,Math.sqrt(5000000/area)));
    const w = Math.round(canvas.clientWidth*d), h = Math.round(canvas.clientHeight*d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width=w; canvas.height=h; }
    ctx.setTransform(d,0,0,d,0,0);
    ctx.clearRect(0,0,w/d,h/d);
    ctx.save();
    const visible = bounds();
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffda00';
    ctx.fillStyle = 'rgba(255,230,0,.46)';
    for (const mark of marks) {
      if (!mark.anchor.isConnected || !mark.anchor.getClientRects().length) continue;
      if (mark.range && nativeHighlights) continue;
      // Only an intentional stroke on a toolbar can paint there, and only
      // while the page is at the scroll position where it was written.
      if (mark.bar && (mark.scrollY !== window.scrollY || mark.scrollX !== window.scrollX)) continue;
      ctx.save();
      if (mark.bar) {
        const b = mark.bar.getBoundingClientRect();
        clip([b.left,b.top,b.right,b.bottom]);
      } else {
        clip(visible);
      }
      for (const p of mark.clips) {
        const b = p.getBoundingClientRect();
        clip([b.left,b.top,b.right,b.bottom]);
      }
      if (mark.path) {
        const r = mark.anchor.getBoundingClientRect();
        const scale=contentScale(mark.anchor)/mark.scale;
        if (scale!==1 && mark.pin && !mark.pin.word.collapsed) {
          const {word,x,y}=mark.pin, rect=word.getBoundingClientRect();
          ctx.translate(rect.left-x*scale,rect.top-y*scale);
        } else ctx.translate(r.left,r.top);
        if (scale!==1) ctx.scale(scale,scale);
        ctx.stroke(mark.path);
      } else {
        // Fallback for browsers without CSS custom highlights.
        for (const b of mark.range.getClientRects()) ctx.fillRect(b.left,b.top,b.width,b.height);
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function schedule() {
    if (!frame && !canvas.hidden) frame=requestAnimationFrame(paint);
  }
  function sync() {
    nativeHighlights?.clear();
    if (nativeHighlights) for (const m of marks) if (m.range) nativeHighlights.add(m.range);
    canvas.hidden=!marks.some(m=>m.path || !nativeHighlights);
    if (canvas.hidden) canvas.width=canvas.height=0;
    else schedule();
  }
  function bind(mark,anchor) {
    mark.anchor=anchor;
    mark.clips=[];
    if (mark.range && nativeHighlights) return;
    for (let p=anchor.parentElement;p && p!==document.body;p=p.parentElement) {
      if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflow)) mark.clips.push(p);
    }
  }
  function add(data,element) {
    const fixed=element.closest(stable);
    const anchor=fixed || element.closest('p,li,td,th,h1,h2,h3,h4,.hoa-line,article,button,.card,.panel') || element;
    const mark={...data,index:fixed ? Array.from(app.querySelectorAll(stable)).indexOf(fixed) : -1};
    if (mark.path) {
      mark.scale=contentScale(anchor);
      // Use the nearest word as an extra reference if a line rewraps.
      const word=wordAt(gesture.x,gesture.y,true);
      if (word && anchor.contains(word.startContainer)) {
        const w=word.getBoundingClientRect(), r=anchor.getBoundingClientRect();
        mark.pin={word,x:w.left-r.left,y:w.top-r.top};
      }
    }
    if (gesture.owner && mark.path) {
      const bar = [header,nav].find(el => el?.contains(element));
      if (bar) Object.assign(mark,{bar,scrollX:window.scrollX,scrollY:window.scrollY});
    }
    bind(mark,anchor);
    gesture.mark=mark;
    marks.push(mark);
    sync();
  }

  // Use the glyph nearest the contact, including a small margin above/below the text.
  function wordAt(x,y,initial,scope=dialog || app) {
    const probes=initial ? [[0,0],[0,-9],[0,9],[8,0],[-8,0]] : [[0,0]];
    for (const [dx,dy] of probes) {
      const pos=document.caretPositionFromPoint?.(x+dx,y+dy);
      const caret=pos ? null : document.caretRangeFromPoint?.(x+dx,y+dy);
      const node=pos?.offsetNode || caret?.startContainer;
      const offset=pos?.offset ?? caret?.startOffset;
      if (node?.nodeType!==3 || !scope.contains(node) || node.parentElement.closest('textarea,input,[contenteditable=true]')) continue;
      const text=node.data;
      const r=document.createRange();
      let best=-1, distance=initial ? 15 : Infinity;
      for (const i of [offset,offset-1,offset+1]) {
        if (i<0 || i>=text.length || /\s/.test(text[i])) continue;
        r.setStart(node,i); r.setEnd(node,i+1);
        const b=r.getBoundingClientRect();
        if (!b.height) continue;
        const delta=Math.hypot(Math.max(b.left-x,x-b.right,0),Math.max(b.top-y,y-b.bottom,0));
        if (delta<distance) { distance=delta; best=i; }
      }
      if (best<0) continue;
      const letter=/[\p{L}\p{M}\p{N}’'-]/u;
      let start=best, end=best+1;
      if (letter.test(text[best])) {
        while(start && letter.test(text[start-1])) start--;
        while(end<text.length && letter.test(text[end])) end++;
      }
      r.setStart(node,start); r.setEnd(node,end);
      return r;
    }
    return null;
  }
  // The dictionary uses the same glyph hit test, including text outside the study pane.
  window.aleWordAt=(x,y)=>wordAt(x,y,true,document.body);
  function hold() {
    const g=gesture;
    if (!g || g.mark || !g.target.isConnected) return;
    const word=wordAt(g.x,g.y,true);
    if (!word) return;
    forgetWriting();
    g.first=word;
    add({range:word.cloneRange()},word.startContainer.parentElement);
    capture(g);
  }
  function extend(x,y) {
    const end=wordAt(x,y,false);
    if (!end) return;
    const {first,mark}=gesture;
    const [a,b]=first.compareBoundaryPoints(Range.START_TO_START,end)<=0 ? [first,end] : [end,first];
    mark.range.setStart(a.startContainer,a.startOffset);
    mark.range.setEnd(b.endContainer,b.endOffset);
    schedule();
  }
  // Buffer even the first few pixels of a stroke. Keep normal taps native
  // while retaining tight curves and short joins for handwriting recognition.
  function collectInk(g,e) {
    if(!g.points)return;
    const samples=e.getCoalescedEvents?.();
    for(const p of samples?.length ? samples : [e]){
      const prev=g.points[g.points.length-1];
      if(Math.hypot(p.clientX-prev[0],p.clientY-prev[1])>=.85)g.points.push([p.clientX,p.clientY]);
    }
  }
  function writingNearby(g) {
    if(!g.owner || g.owner!==owner || !batch.length || now()-lastStroke>1700)return false;
    return batch.slice(-3).some(({points})=>points.some(([x,y])=>Math.hypot(g.x-x,g.y-y)<40));
  }
  function draw(e) {
    const g=gesture;
    if (!g.mark) {
      add({path:new Path2D()},g.target);
      const b=g.mark.anchor.getBoundingClientRect();
      g.mark.path.moveTo(g.x-b.left,g.y-b.top);
      if(g.points) {
        for(const [x,y] of g.points)g.mark.path.lineTo(x-b.left,y-b.top);
        capture(g);
        schedule();
        return;
      }
      capture(g);
    }
    const b=g.mark.anchor.getBoundingClientRect();
    const points=e.getCoalescedEvents?.();
    for (const p of points?.length ? points : [e]) {
      g.mark.path.lineTo(p.clientX-b.left,p.clientY-b.top);
    }
    schedule();
  }
  function capture(g) {
    if (g.target.setPointerCapture) {
      try { g.target.setPointerCapture(g.id); } catch { /* Contact already ended. */ }
    }
  }
  // Save offsets only in memory to reattach highlights after the same quiz item re-renders.
  function remember(mark) {
    if (!mark.range || mark.index<0) return;
    const {anchor,range}=mark;
    if (!anchor.contains(range.startContainer) || !anchor.contains(range.endContainer)) return;
    const prefix=document.createRange();
    prefix.selectNodeContents(anchor);
    prefix.setEnd(range.startContainer,range.startOffset);
    mark.start=prefix.toString().length;
    mark.text=range.toString();
  }
  function restore(mark,anchor) {
    if (!anchor) return false;
    if (mark.range) {
      if (!mark.text || !anchor.textContent.startsWith(mark.text,mark.start)) return false;
      const walker=document.createTreeWalker(anchor,NodeFilter.SHOW_TEXT);
      let n=0,started=false;
      const end=mark.start+mark.text.length;
      for(let p=walker.nextNode();p;p=walker.nextNode()) {
        const next=n+p.length;
        if (!started && next>mark.start) { mark.range.setStart(p,mark.start-n); started=true; }
        if (next>=end) { mark.range.setEnd(p,end-n); break; }
        n=next;
      }
    }
    bind(mark,anchor);
    return true;
  }

  function finish(cancel=false) {
    const g=gesture;
    if (!g) return;
    clearTimeout(g.timer);
    gesture=null;
    if (!g.mark) return;
    if (cancel) { marks.pop(); sync(); }
    else {
      remember(g.mark);
      if (g.points && g.mark.path) queueWriting(g);
    }
  }
  function notePen() {
    if (gesture?.kind==='touch') {
      ignored.add(gesture.id);
      finish(true);
    }
    penUntil=now()+PALM_DELAY;
    if (penTimer) return;
    document.documentElement.classList.add('ale-pen-near');
    const expire=()=>{
      penTimer=0;
      if (penActive()) penTimer=setTimeout(expire,Math.max(60,penUntil-now()));
      else document.documentElement.classList.remove('ale-pen-near');
    };
    penTimer=setTimeout(expire,PALM_DELAY);
  }
  function suppress(e) {
    if (e.cancelable) e.preventDefault();
    e.stopImmediatePropagation();
  }
  function block(e) {
    blockedClicks.push({kind:e.pointerType,id:e.pointerId,x:e.clientX,y:e.clientY,until:now()+650});
  }

  // Two overlapping fingertips, anywhere on the page. Wait for both releases
  // so a pinch, two-finger scroll, or palm contact cannot spend an undo.
  function tapStart(e) {
    if (e.isPrimary) tap=gesture ? null : {start:now(),points:[]};
    if (!tap) return;
    if (tap.points.length>=2 || now()-tap.start>160 ||
        (penActive() && Math.max(e.width,e.height)>36)) {
      tap=null;
      return;
    }
    tap.points.push({id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0,up:false});
  }
  function tapCheck(e) {
    if (!tap) return;
    const point=tap.points.find(p=>p.id===e.pointerId);
    if (!point || now()-tap.start>340) { tap=null; return; }
    point.dx=e.clientX-point.x;
    point.dy=e.clientY-point.y;
    const [a,b]=tap.points;
    // Two fingers moving in opposite directions can each stay inside tap slop.
    if (Math.hypot(point.dx,point.dy)*magnification()>10 ||
        (b && Math.hypot(a.dx-b.dx,a.dy-b.dy)*magnification()>6)) {
      tap=null;
      return;
    }
    return point;
  }
  function tapEnd(e) {
    const point=tapCheck(e);
    if (!point || tap.points.length!==2) { tap=null; return false; }
    point.up=true;
    if (tap.points.every(p=>p.up)) {
      tap=null;
      if (marks.length) {
        const removed=marks.pop();
        clearTimeout(gradeTimer);
        if (batch[batch.length-1]?.mark===removed) batch.pop();
        sync();
      }
    }
    return true;
  }
  function down(e) {
    if (e.isPrimary) blockedClicks.length=0;
    if (e.target.closest('#ale-meaning')?.id==='ale-meaning') return;
    if (e.pointerType==='touch') {
      multiTouch=!e.isPrimary;
      tapStart(e);
    }
    if (e.pointerType==='pen') { tap=null; notePen(); }
    if (e.pointerType==='touch') {
      if (e.isPrimary) contacts.clear();
      contacts.set(e.pointerId,e);
      if (contacts.size>2) endPinch();
      else if (contacts.size===2) startPinch([...contacts.values()]);
    }
    if (e.pointerType==='touch' && penActive()) {
      if (gesture?.kind==='pen' || Math.max(e.width,e.height)>36) palms.add(e.pointerId);
      ignored.add(e.pointerId);
      suppress(e);
      return;
    }
    if (e.pointerType==='touch' && !e.isPrimary) {
      if (gesture?.kind==='touch') finish(true);
      return;
    }
    if (gesture || e.button!==0) return;
    const writing=e.pointerType==='pen' && quizButtons();
    if (writing || e.pointerType==='touch') clearTimeout(gradeTimer);
    else forgetWriting();
    const margin=!dialog && e.pointerType==='pen' && e.target===document.body;
    if (!writing && !margin && !(dialog || app).contains(e.target)) return;
    if (e.target.closest('input,textarea,select,option,[contenteditable=true],.hn-bar')) return;
    const [l,t,r,b]=bounds();
    if (!writing && (e.clientX<l || e.clientX>r || e.clientY<t || e.clientY>b)) return;
    if (!marks.length) question=questionKey();
    gesture={id:e.pointerId,kind:e.pointerType,target:e.target,x:e.clientX,y:e.clientY,timer:setTimeout(hold,HOLD)};
    if (writing) {
      gesture.owner=writing[0];
      gesture.points=[[e.clientX,e.clientY]];
    }
  }
  function move(e) {
    if (e.pointerType==='touch') {
      tapCheck(e);
      if (contacts.has(e.pointerId)) contacts.set(e.pointerId,e);
      if (contacts.size===2 && pinch && !pinch.movedByTouch) zoomMove([...contacts.values()]);
    }
    if (e.pointerType==='pen') notePen();
    if (ignored.has(e.pointerId)) return suppress(e);
    const g=gesture;
    if (!g || g.id!==e.pointerId) return;
    collectInk(g,e);
    if (!g.mark) {
      const distance=Math.hypot(e.clientX-g.x,e.clientY-g.y);
      // Slight nib motion during a tap must not capture the pointer or cancel a control.
      if (distance<(g.kind==='pen'?(writingNearby(g)?3.5:PEN_TAP_SLOP):9)) return;
      clearTimeout(g.timer);
      // Quick finger swipes and ordinary mouse drags stay native.
      if (g.kind!=='pen') { finish(); return; }
    }
    suppress(e);
    if (g.first) extend(e.clientX,e.clientY);
    else draw(e);
  }
  function up(e) {
    if (e.pointerType==='pen') notePen();
    palms.delete(e.pointerId);
    if (contacts.delete(e.pointerId) && pinch) endPinch();
    const undoTap=e.pointerType==='touch' && tapEnd(e);
    if (ignored.delete(e.pointerId) || undoTap || (multiTouch && e.pointerType==='touch')) { block(e); suppress(e); return; }
    if (gesture?.id!==e.pointerId) return;
    collectInk(gesture,e);
    if(!gesture.mark && gesture.points && Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>=(writingNearby(gesture)?3.5:PEN_TAP_SLOP))draw(e);
    // A short pen contact is a native tap. Never synthesize a second click.
    if (!gesture.mark) {
      // A dot over a printed i or j can be a very short contact.
      if (gesture.owner && batch.length && gesture.owner===owner && now()-lastStroke<1800 &&
          dotNearStem(gesture)) {
        queueWriting(gesture);
        block(e);
        suppress(e);
      }
      finish();
      return;
    }
    if (gesture.first) {
      if (Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>3) extend(e.clientX,e.clientY);
    } else draw(e);
    block(e);
    suppress(e);
    finish();
  }
  listen('pointerover',e=>{ if(e.pointerType==='pen') notePen(); });
  listen('pointerdown',down,false);
  listen('pointermove',move,false);
  listen('pointerup',up,false);
  listen('pointercancel',e=>{
    tap=null;
    palms.delete(e.pointerId);
    ignored.delete(e.pointerId);
    if (contacts.delete(e.pointerId) && !pinch?.touch) endPinch();
    if (gesture?.id===e.pointerId) finish(true);
  });
  // Scale the reading area independently of the browser zoom and navigation.
  let readingScale=1, pinch=null, zoomFrame=0;
  function contentScale(element) {
    return app.contains(element) && (!dialog || element.closest('.hn-content')) ? readingScale : 1;
  }
  function span(touches) {
    const a=touches[0], b=touches[1];
    return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
  }
  // Track both touch and pointer input. On some Android devices the
  // browser stops sending cancelable moves once the first pinch begins.
  const zoomControls=header?.querySelector('.reading-zoom');
  const contacts=new Map();
  function showScale(value) {
    readingScale=Math.max(.5,Math.min(2,Math.round(value*100)/100));
    app.style.setProperty('--reading-scale',String(readingScale));
    app.style.zoom=String(readingScale);
    if (zoomControls) {
      zoomControls.querySelector('[data-step="0"]').textContent=Math.round(readingScale*100)+'%';
      zoomControls.querySelector('[data-step="-1"]').disabled=readingScale<=.5;
      zoomControls.querySelector('[data-step="1"]').disabled=readingScale>=2;
    }
  }
  function startPinch(points) {
    if (points.length!==2 || gesture?.kind==='pen' || palms.size) return;
    const a=points[0], b=points[1], distance=span(points);
    if (!(distance>0)) return;
    if (gesture?.kind==='touch') finish(true);
    const x=(a.clientX+b.clientX)/2, y=(a.clientY+b.clientY)/2;
    pinch={distance,x,y,initial:readingScale,next:readingScale};
  }
  function readingFocus(x,y) {
    const hit=document.elementFromPoint?.(x,y);
    if (!hit || !app.contains(hit)) return null;
    const pane=hit.closest('.hn-scroll,.fire-content,.fire-topic-tabs,.rq-copy,.jpt-viewport');
    const anchor=wordAt(x,y,true) || hit;
    const rect=anchor.getBoundingClientRect();
    return {anchor,pane,y,offset:(y-rect.top)/readingScale};
  }
  function applyZoom() {
    zoomFrame=0;
    if (!pinch || readingScale===pinch.next) return;
    showScale(pinch.next);
    const focus=pinch.focus;
    if (focus) {
      const {anchor,pane,y,offset}=focus;
      const delta=anchor.getBoundingClientRect().top+offset*readingScale-y;
      if (Math.abs(delta)>0.5) {
        if (pane) pane.scrollTop+=delta/contentScale(pane);
        else window.scrollBy(0,delta);
      }
    }
    if (!canvas.hidden && !frame) paint();
  }
  function zoomMove(points) {
    if (!pinch || points.length!==2 || gesture?.kind==='pen' || palms.size) return;
    const distance=span(points);
    if (!Number.isFinite(distance)) return;
    if (!pinch.active) {
      if (Math.abs(distance-pinch.distance)<5) return;
      pinch.active=true;
      tap=null;
      forgetWriting();
      pinch.focus=readingFocus(pinch.x,pinch.y);
    }
    const scale=pinch.initial*distance/pinch.distance;
    pinch.next=Math.abs(scale-1)<.015 ? 1 : Math.max(.5,Math.min(2,Math.round(scale*100)/100));
    if (!zoomFrame) zoomFrame=requestAnimationFrame(applyZoom);
  }
  function endPinch() {
    if (zoomFrame) {
      cancelAnimationFrame(zoomFrame);
      applyZoom();
    }
    pinch=null;
  }
  if (zoomControls) {
    document.documentElement.classList.add('ale-zoom');
    zoomControls.addEventListener('click',e=>{
      const button=e.target.closest('button[data-step]');
      if (!button) return;
      endPinch();
      forgetWriting();
      const step=Number(button.dataset.step);
      const focus=readingFocus(innerWidth/2,Math.min(innerHeight/2,bounds()[1]+65));
      pinch={next:step ? readingScale+step*.1 : 1,focus};
      applyZoom();
      pinch=null;
    });
    const initial=Number(new URLSearchParams(window.location.search).get('zoom'));
    showScale(initial>=50 && initial<=200 ? initial/100 : 1);
  }
  // Reserve two contacts at touchstart, before the browser claims the
  // gesture. A single fingertip still scrolls, a stationary pair still undoes.
  listen('touchstart',e=>{
    if (e.touches.length===2 && gesture?.kind!=='pen' && !palms.size) {
      startPinch(e.touches);
      if (pinch) { pinch.touch=true; if (e.cancelable) e.preventDefault(); }
      return;
    }
    if (e.touches.length>2) endPinch();
    if (palms.size || (gesture?.kind==='pen' && e.touches.length>1)) suppress(e);
  },false);
  listen('touchmove',e=>{
    if (e.touches?.length===2 && !pinch && !palms.size && gesture?.kind!=='pen') return;
    if (pinch && e.touches?.length===2 && gesture?.kind!=='pen' && !palms.size) {
      if (e.cancelable) e.preventDefault();
      pinch.movedByTouch=true;
      zoomMove(e.touches);
      return;
    }
    if (penActive() || ignored.size || (gesture?.kind==='touch' && gesture.mark)) suppress(e);
  },false);
  listen('touchend',endPinch);
  listen('touchcancel',endPinch);
  for (const name of ['selectstart','contextmenu','dragstart']) listen(name,e=>{
    if (ignored.size || (gesture && (gesture.kind!=='mouse' || gesture.mark))) suppress(e);
  },false);
  listen('click',e=>{
    if (!e.detail) return;
    const blocked=blockedClicks.some(p=>now()<p.until && (e.pointerType!=='pen' || p.kind==='pen') &&
      (e.pointerId===p.id || Math.hypot(e.clientX-p.x,e.clientY-p.y)<25));
    if (blocked || (e.pointerType==='touch' && penActive())) suppress(e);
  },false);

  function reset() {
    endPinch();
    contacts.clear();
    forgetWriting();
    finish(true);
    marks=[];
    question='';
    ignored.clear();
    palms.clear();
    tap=null;
    blockedClicks.length=0;
    penUntil=0;
    clearTimeout(penTimer);
    penTimer=0;
    document.documentElement.classList.remove('ale-pen-near');
    sync();
  }
  function mount() {
    dialog=reader();
    (dialog || document.body).append(canvas);
  }
  new MutationObserver(changes=>{
    if (owner && !owner.isConnected) forgetWriting();
    if (dialog!==reader()) { reset(); mount(); return; }
    if (!gesture && !marks.length) return;
    const replaced=changes.some(m=>m.removedNodes.length &&
      (m.target===app || m.target.matches?.('.rq,.hn-content,#content,#timelineList')));
    if (replaced || (gesture && !gesture.target.isConnected) || marks.some(m=>!m.anchor.isConnected)) {
      if (!question || questionKey()!==question) return reset();
      finish(true);
      const anchors=app.querySelectorAll(stable);
      marks=marks.filter(m=>m.anchor.isConnected || restore(m,anchors[m.index]));
      sync();
    }
    schedule();
  }).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
  for (const name of ['pagehide','popstate','hashchange']) listen(name,reset);
  listen('blur',e=>{ if (e.target===window) { forgetWriting(); tap=null; finish(true); endPinch(); contacts.clear(); ignored.clear(); palms.clear(); } });
  for (const name of ['scroll','resize']) listen(name,()=>{ forgetWriting(); tap=null; schedule(); });
  // Avoid resizing a large canvas on each frame of a compositor pinch.
  viewport?.addEventListener('scroll',()=>{ tap=null; },{passive:true});
  viewport?.addEventListener('resize',()=>{
    tap=null;
    clearTimeout(zoomTimer);
    if (inkScale===magnification()) return;
    forgetWriting();
    zoomTimer=setTimeout(()=>{ inkScale=magnification(); schedule(); },140);
  },{passive:true});
  listen('load',schedule);
  reset();
  mount();
})();
