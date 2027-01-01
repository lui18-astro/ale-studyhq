// One short, non-interactive celebration per newly graded correct answer.
(() => {
  'use strict';
  let active;
  // Keep feedback centered in the part of the quiz visible after a pinch.
  const viewport = window.visualViewport;
  function alignFeedback() {
    if (!active || !viewport) return;
    const {offsetLeft,offsetTop,scale,width,height} = viewport;
    const style = active.layer.style;
    style.transformOrigin = '0 0';
    style.width = width*scale+'px';
    style.height = height*scale+'px';
    style.transform = 'translate('+offsetLeft+'px,'+offsetTop+'px) scale('+(1/scale)+')';
  }
  function dismiss() {
    if (!active) return;
    if (active.frame != null) cancelAnimationFrame(active.frame);
    clearTimeout(active.timer);
    viewport?.removeEventListener('resize',alignFeedback);
    viewport?.removeEventListener('scroll',alignFeedback);
    active.layer.remove();
    active = null;
  }
  for (const event of ['click', 'pagehide', 'hashchange', 'popstate', 'orientationchange']) {
    window.addEventListener(event, dismiss, true);
  }

  function fireworks(layer, badge) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:min(100%,640px);pointer-events:none';
    layer.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(w*scale);
    canvas.height = Math.round(h*scale);
    ctx.scale(scale,scale);
    const x = w/2, y = badge.offsetTop + badge.offsetHeight/2;
    const side = Math.min(w*.32, 305), radius = Math.min(w*.26, 160);
    const colors = ['#ffaf00','#ff6351','#008d7a','#9b64e8','#13bccc','#ffcb29'];
    const sparks = [];
    function burst(cx,cy,delay,offset) {
      for (let i=0; i<28; i++) {
        const angle = 2*Math.PI*(i+Math.random()*.35)/28;
        const speed = radius*(.58+Math.random()*.64);
        sparks.push({
          cx,cy,delay,dx:speed*Math.cos(angle),dy:speed*Math.sin(angle),
          color:colors[(offset+i%3)%colors.length],
          life:760+Math.random()*320, spin:Math.random()*10,
          size:2.2+Math.random()*2.1, confetti:i%3===0
        });
      }
    }
    burst(x,y,0,0);
    burst(x-side,y+48,110,2);
    burst(x+side,y+32,225,4);
    const start = performance.now();
    function draw(time) {
      if (active?.layer!==layer) return;
      ctx.clearRect(0,0,w,h);
      const elapsed = time-start;
      for (const p of sparks) {
        const t = (elapsed-p.delay)/p.life;
        if (t<0 || t>=1) continue;
        // A fast initial pop slows into falling sparks and tumbling paper.
        const r = 1-(1-t)**3;
        const px = p.cx+p.dx*r, py = p.cy+p.dy*r+155*t*t;
        ctx.globalAlpha = Math.min(1,(1-t)*2.2);
        if (p.confetti) {
          ctx.save();
          ctx.translate(px,py);
          ctx.rotate(p.spin+7*t);
          ctx.fillStyle = p.color;
          const sw = p.size*(.25+Math.abs(Math.cos(p.spin+10*t)));
          ctx.fillRect(-sw/2,-5,sw,10);
          ctx.restore();
        } else {
          const tail = .18*(1-t)**3;
          ctx.beginPath();
          ctx.lineWidth = p.size*(1-.45*t);
          ctx.lineCap = 'round';
          ctx.strokeStyle = p.color;
          ctx.moveTo(px-p.dx*tail,py-p.dy*tail-8*t);
          ctx.lineTo(px,py);
          ctx.stroke();
        }
      }
      if (elapsed<1320) active.frame=requestAnimationFrame(draw);
    }
    active.frame=requestAnimationFrame(draw);
  }

  window.aleCelebrate = () => {
    dismiss();
    const layer=document.createElement('div');
    layer.style.cssText='position:fixed;inset:0;z-index:2147483646;pointer-events:none;overflow:hidden;user-select:none';
    const badge=document.createElement('div');
    badge.setAttribute('role','status');
    badge.style.cssText='position:absolute;top:clamp(62px,15vh,145px);left:0;right:0;margin:auto;width:max-content;display:flex;align-items:center;gap:10px;padding:10px 21px 10px 11px;border-radius:40px;background:#103f36;color:#fff;border:2px solid #c7ef71;box-shadow:0 5px 20px #12302d40;font:800 clamp(19px,3vw,24px)/1.2 system-ui,sans-serif;pointer-events:none';
    const check=document.createElement('span');
    check.setAttribute('aria-hidden','true');
    check.style.cssText='display:grid;place-items:center;width:32px;height:32px;border-radius:50%;color:#12382e;background:#c7ef71;font:bold 22px/1 system-ui';
    check.textContent='✓';
    layer.append(badge);
    document.body.append(layer);
    badge.append(check,'Correct!');
    active={layer,timer:setTimeout(dismiss,1500)};
    alignFeedback();
    viewport?.addEventListener('resize',alignFeedback,{passive:true});
    viewport?.addEventListener('scroll',alignFeedback,{passive:true});
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    badge.animate?.([
      {opacity:0,transform:'scale(.78)'},
      {opacity:1,transform:'scale(1.07)',offset:.12},
      {opacity:1,transform:'scale(1)',offset:.22},
      {opacity:1,transform:'scale(1)',offset:.78},
      {opacity:0,transform:'translateY(-10px)',offset:1}
    ],{duration:1450,easing:'ease-out',fill:'forwards'});
    fireworks(layer,badge);
  };
})();
