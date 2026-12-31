// Match printed handwriting only against complete answer labels on this question.
// Each pair of digits is a point on a 10x10 grid. / lifts the pen. Stroke
// order, stroke direction and case are independent of the displayed answer.
(() => {
  'use strict';
  const forms = {
    a:'095099/2686 094089/1686 926020030619597790/9099 2200608299/941405182979',
    b:'0009/006092845406/046496785909 090060928454046496785909 0009/0563939679592907 0007195986946305 0009/03608396692907',
    c:'9160200306195998 926030120307397997 90000999',
    d:'0009/0040819396794909 090040819396794909 9099/9363020619498995 9088082604386896 90091858042163',
    e:'90000999/0474 9000/0009/0999/0484 049370200307196998 0393601003082998 0793602013184988',
    f:'900009/0474 0090/0009/0484 90200309/0474 80302329/0464',
    g:'926020030619598796959545 916020030619699799/9555 9360000315466682/7097681908 809206164675/90795818 9070100416477490/90795818',
    h:'0009/9099/0494 0900/0494/9099 0009/04639499 000904538499 0009/04638489 0009/0422719399',
    i:'4049 5051/5459 5050/5459 0049 2080/5059/2989 0090/4049/0999 5051/5359 3040/4349 0009 00071949 2029 0010/0309',
    j:'9096682907 0090/7076491907 9000/60663907 6061/63672908 6001/63671907',
    k:'0009/900499 0009/9005/3499 0009/9206/3599 0009/934609/4499',
    l:'000999 00082999 0009 2029 0049 00071949 00072989 095010050929',
    m:'0900459099 0900559099 0009/005590/9099 0900214349/43829499 09000321434542709399 090002304044609199',
    n:'09009990 0009/0099/9099 0900/0099/9099 090002509199 09000330709299 090030719499 090003609299 0009/0321609399',
    o:'50200306193969889693816050 705020030619598895926030 5020030619497996916050 0009999000',
    p:'09006092845404 0009/0070937505 0009/036081735404 090060927505 090003518294665406',
    q:'50200306193969889693816050/5599 7020030619598996938050/6599 9099/9060100416477490 9050100315567490/8099',
    r:'09006092845404/4499 0009/0070936504/4499 0900609284540499 090003318092 0009/035090 090020315080 0009/04216080 0009/04317092',
    s:'91602003147496792908 90602002138496792908 9160200213438497783808 900004949909',
    t:'0090/4049 0090/5059 4049/0494 40062979/0383 30371969/0373 20273989/0373',
    u:'00061959879690 000739698790 00099990 0006195987/9099 00071959869099',
    v:'004990 005990 0049/4990',
    w:'0029547990 0029446990 0029507990 002945/457990',
    x:'0099/9009 0990/9900',
    y:'004490/4449 0044/904449 0055/905509 004690/9009 000416567490/90783909',
    z:'00900999 00900999/2474',
    '0':'50200306193969889693816050 50200306193969889693816050/1881',
    '1':'4049 145059 145059/2989 0059 0009',
    '2':'02206092830999 0320609284190999 0120609183490999 01207092843918267999',
    '3':'0120609283447496782908 0090447396792907 0020609283447496783909',
    '4':'700696/7079 000595/7079 000595/9099',
    '5':'900004639597792908 90000434649497792908 90000474967909',
    '6':'802004061959899684542507 9020030619598996844425 803013061959899684443506',
    '7':'009029 009039/2484 009019',
    '8':'50200317967929071484927050 442302206092844417290797746454 442102206092844406192979978444',
    '9':'93802003052766929099 9060100416477490/90963919 9099/9060100415477690',
    '.':'55', '-':'0090', '/':'9009', '%':'9009/1021020110/7889978678', '+':'0494/4049'
  };
  // Additional round handwritten forms and simple block letters.
  Object.assign(forms,{
    a:forms.a+' 906020030619597796/9099 90702003061959879790/8099 9060200306195977908899 9000030619598790/9099',
    b:forms.b+' 000719598694631405 0900709283540474967909 0009/0360839679592907',
    d:forms.d+' 9099/9363230619598794 9088190303156353 9099/9563230619598794',
    e:forms.e+' 049470200307196999 049470200307196998 059370300207196998',
    g:forms.g+' 9060100315567490/9097692908 9060100315567490794908',
    o:forms.o+' 9020030619598996938070 502003061939698896938160',
    u:forms.u+' 0006195987/9099 000719598790/9099'
  });
  // Rounded corners, open bowls, overshooting stems and lifted crossbars.
  const variants={
    a:'1900509999/1585 095089/1474 995210021639698595/9099',
    b:'090060819354149596785909 090060827444145495774919 0009/0423719386572908',
    c:'725020030619497895 826030120408397987 71200408094987',
    d:'0009/1040829597793909 9099/9353200317498695 0009195988957120',
    e:'9011/11273979/2473 9001163988/1574 0593612103174978',
    f:'0922216090/0584 19026080/1484 901019/0474',
    g:'82502003174987959555 9360200317397975/90873909',
    h:'0019/145494/8099 0009/04328299',
    i:'0019 1009 0029 2009 1049 4149/4040',
    j:'8086491907 9097490806 8090/90674918',
    k:'0009/801599 0019/9015/3599',
    l:'00072998 00184998 0019 1009 0029 2009',
    m:'1900467099 190046668099 0800458299 090221444243719399',
    n:'170155788990 1900789990 0801287981 090223608199',
    o:'71200407194877849170 70602003173968879270 300308297995826030',
    p:'1901106081733515 09027083846504',
    q:'71200307194987938161/5699 9299/94812003175987',
    r:'190160725424749599 190160735423639599 190060835525659699 0902217091',
    s:'9160301205458496783918 81501002244485977928',
    t:'0090/3049 0180/5059 20263989/0484',
    u:'001729688780 001839688780 000619497890/8099',
    v:'015981 004981',w:'0029456990 0019386991',
    x:'0089/9019 0189/8009',y:'015681/5549 004681/8119',
    z:'01801999 10800998/1574'
  };
  for(const key in variants) forms[key]+=' '+variants[key];
  function box(stroke) {
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
    for(const [x,y] of stroke) {
      left=Math.min(left,x); right=Math.max(right,x);
      top=Math.min(top,y); bottom=Math.max(bottom,y);
    }
    return {left,right,top,bottom,w:right-left,h:bottom-top};
  }
  function describe(paths) {
    const {left,top,w,h}=box(paths.flat());
    const W=Math.max(w,h*.30,1), H=Math.max(h,w*.30,1);
    let length=0;
    const points=[];
    for(const stroke of paths){
      let px,py,rest=0;
      for(const [x,y] of stroke) {
        const u=(x-left-w/2)/W, v=(y-top-h/2)/H;
        if(px===undefined) points.push([u,v]);
        else {
          const len=Math.hypot(u-px,v-py);
          length+=len;
          for(let t=.11-rest;t<len;t+=.11) points.push([px+(u-px)*t/len,py+(v-py)*t/len]);
          rest=(rest+len)%.11;
        }
        px=u;py=v;
      }
      if(rest>.055) points.push([px,py]);
    }
    return {points,length,aspect:w/(w+h||1),w,h};
  }
  let templates;
  function build() {
    templates={};
    for(const [key,list] of Object.entries(forms)) {
      templates[key]=list.split(' ').map(code=>describe(code.split('/').map(line=>
        line.match(/../g).map(pair=>[+pair[0],+pair[1]]))));
    }
  }
  function nearest(a,b) {
    let total=0;
    for(const [x,y] of a) {
      let best=2;
      for(let j=0;j<b.length;j++) {
        const p=b[j], d=(x-p[0])**2+(y-p[1])**2;
        if(d<best) best=d;
      }
      total+=best;
    }
    return total/a.length;
  }
  function cost(glyph,key,height) {
    const {points,length,w,h}=glyph;
    if(key==='.') return Math.max(w,h)<height*.27 ? .04 : 1;
    if(key==='-') return w>=h*3 && w>height*.2 ? .04 : 1;
    if(h<height*.26 || w>2.3*h || length>8 || !templates[key]) return 1;
    let best=1;
    for(const form of templates[key]){
      const penalty=.19*Math.abs(glyph.aspect-form.aspect)+.065*Math.abs(Math.log((length+.3)/(form.length+.3)));
      if(penalty>=best) continue;
      const error=Math.sqrt((nearest(points,form.points)+nearest(form.points,points))/2);
      best=Math.min(best,error+penalty);
    }
    return best;
  }
  // Try small slant corrections on the actual ink before comparing shapes.
  function letterCost(entry,key,height) {
    if(key in entry.costs)return entry.costs[key];
    let value=cost(entry.glyph,key,height);
    if (value>.073 && /[a-z]/.test(key) && value<.32) {
      if(!entry.slants) entry.slants=[-.16,.16].map(slope=>
        describe(entry.paths.map(p=>p.map(([x,y])=>[x+slope*y,y]))));
      for(const slant of entry.slants)value=Math.min(value,cost(slant,key,height)+.012);
    }
    return entry.costs[key]=value;
  }
  function normalize(text) {
    return text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'')
      .replace(/(\d)\.(?=\d)/g,'$1_').replace(/(\d)\s*[-–—]\s*(?=\d)/g,'$1~')
      .replace(/[^a-z0-9_~+%/]/g,'').replace(/_/g,'.').replace(/~/g,'-');
  }
  // Read strokes in writing order by line, then left to right. A letter can
  // contain several strokes (crossbars and dots may come after its stem).
  function substantial(s,height) {
    if(!s || s.h<height*.44 || s.w<height*.23)return false;
    if(s.travel===undefined){
      let length=0;
      for(let i=1;i<s.path.length;i++)length+=Math.hypot(s.path[i][0]-s.path[i-1][0],s.path[i][1]-s.path[i-1][1]);
      s.travel=length;
    }
    return s.travel>s.h*1.62;
  }
  function layout(strokes) {
    let list=strokes.map(path=>({...box(path),path}));
    const heights=list.map(s=>s.h).sort((a,b)=>b-a);
    const height=heights[Math.floor(heights.length*.25)];
    if(!height || height<7) return;
    // Exclude long underlines. Keep letter strokes and short crossbars together.
    list=list.filter(s=>!(s.w>2.1*height && s.w>4*s.h));
    if(!list.length)return;
    // An isolated mark off the writing baseline (e.g. an arrow) is separate
    // from an answer. Do not strip prefixes or suffixes on the same line.
    if(list.length>=5) {
      const groups=[];
      for(const s of [...list].sort((a,b)=>a.left-b.left)){
        let group=groups[groups.length-1];
        if(!group || s.left-group.right>1.55*height) {
          group={left:s.left,right:s.right,items:[]};
          groups.push(group);
        }
        group.right=Math.max(group.right,s.right);
        group.items.push(s);
      }
      const center=group=>group.items.reduce((sum,s)=>sum+(s.top+s.bottom)/2,0)/group.items.length;
      const main=groups.reduce((a,b)=>a.items.length>=b.items.length?a:b);
      if(main.items.length>=4) {
        const drop=new Set(groups.filter(g=>g!==main && g.items.length<=3 && g.right-g.left<height*1.65 &&
          Math.abs(center(g)-center(main))>height*.63).flatMap(g=>g.items));
        list=list.filter(s=>!drop.has(s));
      }
    }
    const lines=[];
    for(const s of list) {
      const mid=(s.top+s.bottom)/2;
      let line=lines.find(l=>Math.abs(mid-l.y)<height*.82);
      if(!line) { line={y:mid,strokes:[]};lines.push(line); }
      line.strokes.push(s);
      if(s.h>height*.5)line.y=.8*line.y+.2*mid;
      s.line=line;
    }
    const sorted=lines.flatMap(l=>l.strokes.sort((a,b)=>a.left-b.left));
    return {sorted,height};
  }
  // A pen lift is optional between two letters. Look for a thin bridge
  // between two full-height lobes, then let the word matcher rejoin the
  // pieces if the bridge was inside a letter (for example, an M).
  function bridges({sorted,height}) {
    const pieces=[];
    for (const s of sorted) {
      const path=s.path;
      if(s.w<height*.78 || s.h<height*.5 || path.length<5) {pieces.push(s);continue;}
      const right=new Array(path.length);
      let x=Infinity, top=Infinity,bottom=-Infinity;
      for(let i=path.length-1;i>=0;i--){
        x=Math.min(x,path[i][0]);top=Math.min(top,path[i][1]);bottom=Math.max(bottom,path[i][1]);
        right[i]={x,h:bottom-top};
      }
      let edge=-Infinity,y0=Infinity,y1=-Infinity,cut=0,best=-Infinity;
      for(let i=1;i<path.length-1;i++){
        const [px,py]=path[i-1], [qx,qy]=path[i];
        edge=Math.max(edge,px); y0=Math.min(y0,py);y1=Math.max(y1,py);
        const mid=(px+qx)/2;
        if(qx<=px || mid<s.left+height*.23 || mid>s.right-height*.09 ||
           y1-y0<height*.52 || right[i].h<height*.52 || edge>right[i].x+height*.14)continue;
        const v=right[i].x-edge+.23*Math.abs(qy-py)-.6*Math.abs(mid-(s.left+s.right)/2);
        if(v>best){cut=i;best=v;}
      }
      if(!cut){pieces.push(s);continue;}
      for(const part of [path.slice(0,cut),path.slice(cut)])pieces.push({...box(part),path:part,line:s.line,origin:s});
    }
    if(pieces.length===sorted.length)return null;
    const order=new Map([...new Set(pieces.map(p=>p.line))].map((l,i)=>[l,i]));
    pieces.sort((a,b)=>order.get(a.line)-order.get(b.line) || a.left-b.left);
    return {sorted:pieces,height};
  }
  function match(strokes,labels) {
    if(!strokes.length || strokes.length>180) return -1;
    const page=layout(strokes);
    if(!page) return -1;
    const first=read(page,labels,false);
    if(first!==-1)return first ?? -1;
    const split=bridges(page);
    return split ? (read(split,labels,true) ?? -1) : -1;
  }
  function read(page,labels,split) {
    const {sorted,height}=page, size=sorted.length;
    if(!templates)build();
    // A single straight line or dot is an annotation, never a submission.
    if(size===1) {
      const path=sorted[0].path, [x,y]=path[0], [u,v]=path[path.length-1];
      const span=Math.hypot(u-x,v-y);
      if(span>0 && path.every(([a,b])=>Math.abs((u-x)*(b-y)-(v-y)*(a-x))<span*3))return -1;
    }
    const cache=new Map(), partials=[];
    // Compare complete candidate strings, allowing different pen lifts per letter.
    function score(word) {
      if(!word || /^[a-d]$/.test(word) || word.length>size+2 || word.length*5<size || (split && word.length<4)) return Infinity;
      let states=new Map([[0,0]]);
      for(let k=0;k<word.length;k++){
        const next=new Map(), remaining=word.length-k-1;
        for(const [i,sum] of states) {
          let right=sorted[i].right;
          for(let j=i;j<Math.min(size-Math.max(0,remaining-2),i+5);j++){
            const s=sorted[j];
            const reunite=j>i && s.origin && sorted[j-1].origin===s.origin;
            if(s.line!==sorted[i].line || (!reunite && s.left-right>height*.105))break;
            if(!reunite && j>i && s.left>right-height*.055 && substantial(s,height) &&
                sorted[i].h>height*.44 && right-sorted[i].left>height*.21)break;
            right=Math.max(s.right,right);
            if(right-sorted[i].left>height*1.85) break;
            const extra=!remaining && j===size-2 && sorted[j+1].left>right-height*.13 && substantial(sorted[j+1],height);
            if(!extra && size-j-1>remaining*5)continue;
            const id=i*8+j-i;
            if(!cache.has(id)){
              const paths=[];
              for(let p=i;p<=j;p++) {
                if(p>i && sorted[p].origin && sorted[p-1].origin===sorted[p].origin)paths[paths.length-1]=sorted[p].origin.path;
                else paths.push(sorted[p].path);
              }
              cache.set(id,{paths,glyph:describe(paths),costs:{}});
            }
            const entry=cache.get(id);
            const err=letterCost(entry,word[k],height);
            if(err>.205)continue;
            // Do not let a strong shared prefix hide a conflicting character,
            // especially the last digit of a date or a dimension.
            const digit=/[0-9]/.test(word[k]);
            const tolerance=digit ? .012 : .068;
            if(err>(digit?tolerance:.09) && /[a-z0-9]/.test(word[k])) {
              const set=digit?'0123456789':'abcdefghijklmnopqrstuvwxyz';
              const minimum=digit?'minDigit':'minAlpha';
              if(entry[minimum]===undefined) {
                let low=1;
                for(const c of set) low=Math.min(low,cost(entry.glyph,c,height));
                entry[minimum]=low;
              }
              if(entry[minimum]+tolerance<err)continue;
            }
            const overlap=sorted[j+1]?.line===s.line?Math.max(0,(right-sorted[j+1].left)/height):0;
            const total=sum+err**2+.06*Math.max(0,overlap-.12)**2;
            if(extra) {
              partials.push({value:Math.sqrt(total/(k+1))});
              continue;
            }
            if (j+1===size && remaining) {
              partials.push({word,key:word.slice(0,k+1),value:Math.sqrt(total/(k+1))});
              continue;
            }
            if(total<(next.get(j+1)??Infinity))next.set(j+1,total);
          }
        }
        if(!next.size)return Infinity;
        states=next;
      }
      return Math.sqrt((states.get(size)??Infinity)/word.length);
    }
    const ranked=labels.map((label,index)=>{
      const key=normalize(label);
      return {index,key,value:score(key)};
    }).sort((a,b)=>a.value-b.value);
    const best=ranked[0];
    // Do not invent pen lifts to rescue a prefix or an ambiguous reading.
    if(partials.some(p=>p.key!==best?.key && p.word!==best?.key && p.value<.087 && p.value<(best?.value??Infinity)+.001))return null;
    if(!best || !Number.isFinite(best.value))return -1;
    const strict=best.key.length<=2 || /^\d/.test(best.key);
    if(best.value>(strict ? .084 : .107))return -1;
    if(partials.some(p=>p.word!==best.key && p.key!==best.key && p.value<best.value+.024/Math.sqrt(best.key.length)))return null;
    if(ranked[1] && ranked[1].value-best.value<.024/Math.sqrt(best.key.length))return null;
    return best.index;
  }

  window.aleInkMatch=match;
})();
