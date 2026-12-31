// Temporary highlighter. Strokes belong to this screen only.
(() => {
  'use strict';
  const app = document.getElementById('app');
  const header = document.querySelector('body > header');
  const nav = document.getElementById('nav');
  if (!app || !header || !window.PointerEvent) return;

  const style = document.createElement('style');
  style.textContent = `
    .ink-start,.ink-tools button{font:650 14px/1.2 system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #ffffff55;border-radius:10px;background:#132830;color:white;padding:0 12px;min-height:42px;cursor:pointer;touch-action:manipulation;white-space:nowrap}
    .ink-start{color:#ffea34;margin-right:6px;flex:none}
    .ink-start svg{width:23px;height:23px;display:block}
    .hn-bar .ink-start{margin:0;padding:0 9px}
    .hn-bar .ink-start b{display:none}
    .ink-glass,.ink-tools{position:fixed;inset:0;z-index:2147483645;pointer-events:none}
    .ink-glass{width:100%;height:100%;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
    .ink-glass.is-drawing{pointer-events:auto;cursor:crosshair}
    .ink-tools{bottom:auto;display:flex;align-items:center;justify-content:center;gap:8px;pointer-events:auto;background:#132830;z-index:2147483646;touch-action:none;user-select:none}
    .ink-tools strong{display:flex;align-items:center;gap:6px;font:650 14px system-ui,sans-serif;color:#ffea34;margin-right:6px}
    .ink-tools button:disabled{opacity:.46;cursor:default}
    .ink-tools button[aria-pressed=true]{background:#ffea34;color:#132830}
    .ink-tools button:last-child{background:#c7ef71;color:#132830}
    .ink-tools[hidden],.ink-glass[hidden]{display:none!important}
    @media(max-width:680px){
      .ink-start{padding:0 8px;min-height:40px;margin-right:3px}
      .ink-start b,.ink-tools strong{display:none}
      .ink-tools{gap:5px}
      .ink-tools button{padding:0 9px;font-size:13px}
      body>header>.brand small{display:none}
      header>.wrap.row{flex-wrap:nowrap;gap:4px}
      header>.wrap.row button{padding:0 8px;font-size:13px}
    }
    @media(max-width:430px){
      body>header>.brand .logo{display:none}
      body>header>.brand strong,header>.wrap.row a{font-size:15px}
      .hn-bar{gap:5px}
    }
    @media(max-width:355px){
      body>header{padding-left:5px;padding-right:5px;gap:2px}
      body>header>.brand strong{font-size:13px}
      body>header>.icon{width:36px}
      body>header>a[href="codes/"]{margin-right:2px!important;padding:10px 5px!important}
      .ink-tools button{padding:0 6px}
    }
  `;
  document.head.append(style);
  const icon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M8 11 17 2l5 5-9 9-5-5ZM9 12l-5 5h6l2-2"/><path d="M2 21h19" stroke-width="3"/></svg>';
  const start = document.createElement('button');
  start.type = 'button';
  start.className = 'ink-start';
  start.title = 'Highlight in yellow until you change pages or refresh';
  start.setAttribute('aria-label', 'Highlight in yellow');
  start.innerHTML = icon + '<b>Highlight</b>';
  const tools = document.createElement('div');
  tools.className = 'ink-tools';
  tools.setAttribute('role', 'group');
  tools.setAttribute('aria-label', 'Temporary yellow highlighter');
  tools.innerHTML = '<strong>' + icon + 'Temporary ink</strong>' +
    '<button type="button" aria-pressed="false" title="Reject all touch input on the drawing surface. Turns on automatically with a detected pen.">Pen only</button>' +
    '<button type="button">Undo</button><button type="button">Clear</button><button type="button">Done</button>';
  const [pen, undo, clear, done] = tools.querySelectorAll('button');
  const canvas = document.createElement('canvas');
  canvas.className = 'ink-glass';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let dialog = null, bar = header, drawing = false, penOnly = false;
  let strokes = [], current = null, frame = 0, question = '';
  const page = () => document.querySelector('.hn-reader[open]');
  const home = header.querySelector('.wrap') || header;
  const stable = 'p.question,.choice-row,.jpt-text,.rq-choice,.pp-case,.prompt,.rq-original';
  function questionKey() {
    const title = app.querySelector('p.question,.jpt-text,.pp-case,.prompt,.rq-original');
    if (!title || dialog) return '';
    const count = app.querySelector('.quizhead .count,.rq-top b,.panel.stack .row b');
    return (count?.textContent || '') + '|' + (app.querySelector('#rq-num,#pp-num')?.value || '') + '|' + title.textContent;
  }
  function mount() {
    dialog = page();
    bar = dialog ? dialog.querySelector('.hn-bar') : header;
    if (dialog) bar.append(start);
    else home.insertBefore(start, home.lastElementChild);
    (dialog || document.body).append(canvas, tools);
  }
  function layout() {
    const r = bar.getBoundingClientRect();
    const top = Math.max(0, r.top);
    Object.assign(tools.style, {top:top+'px', left:r.left+'px', width:r.width+'px', height:Math.max(46,r.height)+'px'});
    return [r.left, top + r.height, r.right, dialog ? dialog.getBoundingClientRect().bottom : nav ? nav.getBoundingClientRect().top : innerHeight];
  }
  function clip(bounds) {
    const [left, top, right, bottom] = bounds;
    ctx.beginPath();
    ctx.rect(left, top, Math.max(0,right-left), Math.max(0,bottom-top));
    ctx.clip();
  }
  function paint() {
    frame = 0;
    if (canvas.hidden) return;
    const d = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth*d), h = Math.round(canvas.clientHeight*d);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    ctx.setTransform(d,0,0,d,0,0);
    ctx.clearRect(0,0,w/d,h/d);
    ctx.save();
    clip(layout());
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = 16;
    ctx.strokeStyle = '#ffea00';
    ctx.globalAlpha = 0.46;
    for (const s of strokes) {
      if (!s.anchor.isConnected || !s.anchor.getClientRects().length) continue;
      const r = s.anchor.getBoundingClientRect();
      ctx.save();
      for (const container of s.clips) {
        const box = container.getBoundingClientRect();
        clip([box.left,box.top,box.right,box.bottom]);
      }
      ctx.translate(r.left,r.top);
      ctx.stroke(s.path);
      ctx.restore();
    }
    ctx.restore();
  }
  function schedule() {
    if (!frame && !canvas.hidden) frame = requestAnimationFrame(paint);
  }
  function update() {
    undo.disabled = clear.disabled = !strokes.length;
    pen.setAttribute('aria-pressed', String(penOnly));
    tools.hidden = !drawing;
    canvas.classList.toggle('is-drawing', drawing);
    canvas.hidden = !drawing && !strokes.length;
    if (canvas.hidden) canvas.width = canvas.height = 0;
    else { layout(); schedule(); }
  }
  function reset() {
    current = null;
    strokes = [];
    question = '';
    drawing = penOnly = false;
    update();
  }
  function bind(s, anchor) {
    s.anchor = anchor;
    s.clips = [];
    for (let p=anchor.parentElement; p && p!==document.body; p=p.parentElement) {
      if (/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflow)) s.clips.push(p);
    }
  }
  function cancel() {
    if (current) strokes.pop();
    current = null;
    update();
  }
  function detectPen(e) {
    if (!drawing || e.pointerType !== 'pen' || penOnly) return;
    // The palm may land first, including on devices that report it as primary.
    if (current?.kind === 'touch') cancel();
    strokes = strokes.filter(s => s.kind !== 'touch' || performance.now()-s.time > 400);
    penOnly = true;
    update();
  }
  function broad(e) {
    return e.pointerType === 'touch' && Math.max(e.width,e.height) >= 32;
  }
  function extend(e) {
    if (!current || current.id !== e.pointerId) return;
    if (broad(e)) return cancel();
    const r = current.anchor.getBoundingClientRect();
    const points = e.getCoalescedEvents?.();
    for (const pt of points?.length ? points : [e]) current.path.lineTo(pt.clientX-r.left, pt.clientY-r.top);
    current.time = performance.now();
    schedule();
  }
  canvas.addEventListener('pointerdown', e => {
    if (!drawing) return;
    e.preventDefault();
    detectPen(e);
    if (current || e.button !== 0 || (penOnly && e.pointerType !== 'pen') || broad(e)) return;
    if (e.pointerType === 'touch' && !e.isPrimary) return;
    const x = e.clientX, y = e.clientY;
    const [l,t,r,b] = layout();
    if (x<l || y<t || x>r || y>b) return;
    const target = document.elementsFromPoint(x,y).find(el => el !== canvas && app.contains(el));
    if (!target) return;
    const fixed = target.closest(stable);
    const anchor = fixed || target.closest('p,li,td,th,h1,h2,h3,h4,.hoa-line,article,button,.card,.panel') || target;
    const rect = anchor.getBoundingClientRect();
    const path = new Path2D();
    path.moveTo(x-rect.left,y-rect.top);
    path.lineTo(x-rect.left+0.01,y-rect.top);
    canvas.setPointerCapture(e.pointerId);
    current = {id:e.pointerId, kind:e.pointerType, path, time:performance.now(),
      index:fixed ? Array.from(app.querySelectorAll(stable)).indexOf(fixed) : -1};
    bind(current, anchor);
    strokes.push(current);
    update();
  });
  canvas.addEventListener('pointermove', e => { detectPen(e); extend(e); });
  canvas.addEventListener('pointerover', detectPen);
  canvas.addEventListener('pointerup', e => {
    if (current?.id !== e.pointerId) return;
    extend(e);
    current = null;
  });
  for (const type of ['pointercancel','lostpointercapture']) canvas.addEventListener(type, e => {
    if (current?.id === e.pointerId) cancel();
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  start.onclick = e => {
    drawing = true;
    question = questionKey();
    penOnly = penOnly || e.pointerType === 'pen';
    update();
    done.focus({preventScroll:true});
  };
  pen.onclick = () => { penOnly = !penOnly; update(); };
  undo.onclick = () => { current = null; strokes.pop(); update(); };
  clear.onclick = () => { current = null; strokes = []; update(); };
  done.onclick = () => {
    current = null;
    drawing = false;
    update();
    start.focus({preventScroll:true});
  };
  tools.addEventListener('click', e => {
    if (current || broad(e)) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  window.addEventListener('keydown', e => {
    if (drawing && e.key === 'Escape') { e.preventDefault(); done.click(); }
  }, true);
  // Navigation can replace just the question or the contents of a notes panel.
  new MutationObserver(changes => {
    if (dialog !== page()) { reset(); mount(); return; }
    if (!drawing && !strokes.length && !penOnly) return;
    const replaced = changes.some(m => m.removedNodes.length &&
      (m.target === app || m.target.matches?.('.rq,.hn-content,#content,#timelineList')));
    if (replaced || strokes.some(s => !s.anchor.isConnected)) {
      if (!question || questionKey() !== question) return reset();
      // An answer or elimination re-renders the same question.
      const anchors = app.querySelectorAll(stable);
      strokes = strokes.filter(s => {
        if (s.anchor.isConnected) return true;
        if (!anchors[s.index]) return false;
        bind(s,anchors[s.index]);
        return true;
      });
      if (!strokes.includes(current)) current = null;
      update();
    }
    schedule();
  }).observe(app,{subtree:true,childList:true,attributes:true,attributeFilter:['open']});
  for (const type of ['pagehide','popstate','hashchange']) window.addEventListener(type,reset);
  window.addEventListener('resize',schedule);
  window.addEventListener('scroll',schedule,true);
  document.addEventListener('load',schedule,true);
  reset();
  mount();
})();
