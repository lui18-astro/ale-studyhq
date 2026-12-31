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
  function normalize(text) {
    return text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'')
      .replace(/(\d)\.(?=\d)/g,'$1_').replace(/(\d)\s*[-–—]\s*(?=\d)/g,'$1~')
      .replace(/[^a-z0-9_~+%/]/g,'').replace(/_/g,'.').replace(/~/g,'-');
  }
  // Read strokes in writing order by line, then left to right. A letter can
  // contain several strokes (crossbars and dots may come after its stem).
  function layout(strokes) {
    const list=strokes.map(path=>({...box(path),path}));
    const heights=list.map(s=>s.h).sort((a,b)=>b-a);
    const height=heights[Math.floor(heights.length*.28)];
    if(!height || height<9 || heights[0]>height*3.1) return;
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
  function match(strokes,labels) {
    if(!strokes.length || strokes.length>180) return -1;
    const page=layout(strokes);
    if(!page) return -1;
    const {sorted,height}=page, size=sorted.length;
    if(!templates)build();
    // A single straight line or dot is an annotation, never a submission.
    if(size===1) {
      const path=strokes[0], [x,y]=path[0], [u,v]=path[path.length-1];
      const span=Math.hypot(u-x,v-y);
      if(span>0 && path.every(([a,b])=>Math.abs((u-x)*(b-y)-(v-y)*(a-x))<span*3))return -1;
    }
    const cache=new Map();
    // Compare complete candidate strings, allowing different pen lifts per letter.
    function score(word) {
      if(!word || /^[a-d]$/.test(word) || word.length>size || word.length*5<size) return Infinity;
      let states=new Map([[0,0]]);
      for(let k=0;k<word.length;k++){
        const next=new Map(), remaining=word.length-k-1;
        for(const [i,sum] of states) {
          let right=sorted[i].right;
          for(let j=i;j<Math.min(size-remaining,i+5);j++){
            const s=sorted[j];
            if(s.line!==sorted[i].line || s.left-right>height*.105) break;
            right=Math.max(s.right,right);
            if(right-sorted[i].left>height*1.85) break;
            if(size-j-1>remaining*5)continue;
            const id=i*8+j-i;
            if(!cache.has(id))cache.set(id,{glyph:describe(sorted.slice(i,j+1).map(v=>v.path)),costs:{}});
            const {glyph,costs}=cache.get(id);
            const err=costs[word[k]]??(costs[word[k]]=cost(glyph,word[k],height));
            if(err>.205)continue;
            // Do not let a strong shared prefix hide a conflicting character,
            // especially the last digit of a date or a dimension.
            const digit=/[0-9]/.test(word[k]);
            const tolerance=digit ? .012 : .064;
            if(err>tolerance && /[a-z0-9]/.test(word[k])) {
              const set=digit?'0123456789':'abcdefghijklmnopqrstuvwxyz';
              let conflict=false;
              for(const c of set) {
                const alternative=costs[c]??(costs[c]=cost(glyph,c,height));
                if(alternative+tolerance<err) { conflict=true; break; }
              }
              if (conflict)continue;
            }
            const overlap=sorted[j+1]?.line===s.line?Math.max(0,(right-sorted[j+1].left)/height):0;
            const total=sum+err**2+.09*overlap**2;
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
    if(!best || !Number.isFinite(best.value))return -1;
    const strict=best.key.length<=2 || /^\d/.test(best.key);
    if(best.value>(strict ? .084 : .107))return -1;
    if(ranked[1] && ranked[1].value-best.value<.024/Math.sqrt(best.key.length))return -1;
    return best.index;
  }

  window.aleInkMatch=match;
})();
