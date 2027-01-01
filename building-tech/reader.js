// Pages 231–310 in binding order. Each entry keeps its printed number and
// vertical position (out of 2048). Numbers recur on pp. 235–236 and 263–264.
const pages=[["Paint, primers & thinners",[[1,244],[2,359],[3,478],[4,614],[5,718],[6,857],[7,997],[8,1137],[9,1351],[10,1532],[11,1681]]],["Wood finishes & paint sheen",[[12,201],[13,344],[14,526],[15,745],[16,892],[17,1147],[18,1294],[19,1626]]],["Paint brands & applications",[[20,253],[21,504],[22,613],[23,722],[24,869],[25,1015],[26,1125],[27,1347],[28,1458],[29,1569],[30,1716]]],["Exterior paint & finishes",[[31,285],[32,392],[33,501],[34,683],[35,830],[36,977],[37,1088],[38,1198],[39,1309],[40,1421],[41,1534],[42,1721]]],["Protective paint & defects",[[43,235],[44,409],[45,552],[46,733],[47,880],[48,1066],[49,1253],[42,1442],[43,1669]]],["Sand, gravel & aggregates",[[44,202],[45,309],[46,417],[47,527],[48,635],[49,745],[50,855],[51,1112],[52,1369],[53,1591],[54,1738],[55,1775]]],["Rebar & concrete mixes",[[56,194],[57,302],[58,410],[59,447],[60,484],[61,630],[62,740],[63,887],[64,997],[65,1107],[66,1474],[67,1586],[68,1696]]],["Concrete placement & curing",[[69,202],[70,528],[71,565],[72,602],[73,638],[74,750],[75,861],[76,973],[77,1085],[78,1234],[79,1348],[80,1461]]],["Formwork, cement & joints",[[81,230],[82,265],[83,444],[84,554],[85,663],[86,847],[87,1143],[88,1254],[89,1365],[90,1476],[91,1623],[92,1734]]],["Concrete joints & sealants",[[93,182],[94,367],[95,556],[96,746],[97,936],[98,1127],[99,1317],[100,1505]]],["Roof flashing",[[101,951],[102,1064],[103,1177],[104,1327],[105,1439],[106,1551],[107,1663]]],["Waterproofing systems",[[108,238],[109,449],[110,699],[111,913],[112,1129],[113,1307],[114,1450],[115,1558]]],["Waterproofing materials",[[116,246],[117,384],[118,560],[119,667],[120,810],[121,916],[122,1273],[123,1415],[124,1522],[125,1629]]],["Roof decks & damp-proofing",[[126,296],[127,471],[128,685],[129,828],[130,1043],[131,1186],[132,1402]]],["Waterproofing & purlins",[[133,237],[134,585],[135,1012],[136,1155],[137,1263],[138,1406],[139,1657]]],["Trusses & structural systems",[[140,220],[141,326],[142,505],[143,1264],[144,1409],[145,1591],[146,1737]]],["Steel framing & roofing",[[147,316],[148,608],[149,757],[150,1017],[151,1280],[152,1469],[153,1581],[154,1845]]],["Long-span roofing",[[155,487],[156,781],[157,1003],[158,1189],[159,1302],[160,1527],[161,1791],[162,1828],[163,1867],[164,1904]]],["Roofing materials",[[165,214],[166,323],[167,691],[168,1103],[169,1291],[170,1442],[171,1554],[172,1667]]],["Roof framing & selection",[[173,528],[174,635],[175,815],[176,1068],[177,1177],[178,1359],[179,1468],[180,1616],[181,1725]]],["Metal & green roofs",[[182,240],[183,378],[184,518],[185,698],[186,840],[187,1021],[188,1162],[189,1313],[190,1535],[191,1722]]],["Roof weights & forms",[[192,248],[193,1185]]],["Framing & finishes",[[194,1027],[195,1139],[196,1252],[197,1367],[198,1481],[199,1596],[200,1740]]],["Glass thickness & applications",[[201,220],[202,325],[203,723],[204,833],[205,982],[206,1093],[207,1204],[208,1316],[209,1427],[210,1617],[211,1804]]],["Architectural glazing",[[212,380],[213,662],[214,914],[215,1023],[216,1385],[217,1644]]],["Acoustic & display glass",[[218,445],[219,990],[220,1245],[221,1355],[222,1503],[223,1614],[224,1724]]],["Glazing & safety glass",[[225,226],[226,329],[227,433],[228,538],[229,714],[230,857],[231,1216],[232,1507]]],["Glass façades & fittings",[[233,255],[234,672],[235,814],[236,1066],[237,1354],[238,1610]]],["Curtain walls & flooring",[[239,225],[240,399],[241,575],[242,863],[243,1008],[244,1117],[245,1227],[246,1337],[247,1485],[248,1634],[249,1738]]],["Floor finishes",[[250,228],[251,366],[252,685],[253,866],[254,1012],[255,1231],[256,1415],[257,1603],[258,1747]]],["Flooring & steel beams",[[259,276],[260,414],[261,515],[262,652],[263,756],[264,861],[265,967],[266,1250],[267,1394],[268,1647]]],["Steel fasteners & construction",[[269,231],[270,410],[271,626],[272,883],[273,1030],[274,1212],[275,1324],[276,1470],[277,1582],[278,1691],[279,1801]]],["Steel sections & fabrication",[[269,260],[270,369],[271,480],[272,590],[273,702],[274,926],[275,1038],[276,1406],[277,1663]]],["Steel fabrication & doors",[[278,289],[279,686],[280,728],[281,764],[282,876],[283,987],[284,1245],[285,1466],[286,1577],[287,1685]]],["Door types & exits",[[288,189],[289,368],[290,512],[291,622],[292,733],[293,845],[294,1032],[295,1219],[296,1443],[297,1594]]],["Door hardware",[[298,852],[299,964],[300,1068],[301,1186],[302,1298],[303,1410],[304,1522],[305,1634],[306,1746]]],["Locks & closers",[[307,923],[308,1033],[309,1146],[310,1258],[311,1369],[312,1480],[313,1658]]],["Cabinet hardware & hinges",[[314,204],[315,347],[316,567],[317,790],[318,940],[319,1311],[320,1496],[321,1610]]],["Door fittings & boards",[[322,201],[323,306],[324,415],[325,1181],[326,1295],[327,1409],[328,1522],[329,1635],[330,1824]]],["Railings & stainless steel",[[331,249],[332,355],[333,463],[334,569],[335,679],[336,862],[337,972],[338,1119],[339,1450]]],["Thermal insulation",[[340,223],[341,508],[342,686],[343,794],[344,976],[345,1120],[346,1229],[347,1341],[348,1485],[349,1672],[350,1816]]],["Insulation & acoustics",[[351,243],[352,429],[353,577],[354,840],[355,954],[356,1099],[357,1250],[358,1402],[359,1549],[360,1698]]],["Acoustics & fireproofing",[[361,293],[362,507],[363,615],[364,760],[365,870],[366,1126],[367,1271],[368,1377],[369,1530],[370,1685],[371,1826]]],["Insulation & wood species",[[372,233],[373,413],[374,595],[375,706],[376,855],[377,1116],[378,1227],[379,1417],[380,1604]]],["Lumber & joinery",[[381,284],[382,388],[383,495],[384,601],[385,891],[386,1000],[387,1330],[388,1550],[389,1807]]],["Wood joints",[[390,324],[391,507],[392,730],[393,1030],[394,1329],[395,1592],[396,1777]]],["Cabinet construction",[[397,374],[398,556],[399,852],[400,1148],[401,1296],[402,1518],[403,1702]]],["Fasteners, stairs & millwork",[[404,213],[405,358],[406,544],[407,579],[408,617],[409,654],[410,917],[411,1068],[412,1293],[413,1472],[414,1586],[415,1698],[416,1809]]],["Trim, partitions & windows",[[417,282],[418,499],[419,842],[420,995],[421,1179],[422,1297],[423,1410],[424,1527],[425,1674],[426,1785],[427,1896]]],["Windows & daylight",[[428,291],[429,407],[430,546],[431,687],[432,830],[433,1080],[434,1401],[435,1583],[436,1794]]],["Window types",[[437,337],[438,532],[439,690],[440,1001],[441,1120],[442,1350]]],["Awning & casement windows",[[443,243],[444,1406],[445,1445]]],["Sliding windows",[[446,1000]]],["Jalousie windows",[[447,238]]],["Double-hung windows & hardware",[[448,226],[449,1774]]],["Window hardware & locks",[[450,229],[451,333],[452,435],[453,546],[454,1387],[455,1538],[456,1651],[457,1803]]],["Wall corners & ceilings",[[458,283],[459,388],[460,532],[461,640],[462,749],[463,861],[464,896],[465,1016],[466,1280],[467,1621],[468,1774]]],["Gypsum boards & panels",[[469,163],[470,271],[471,530],[472,760],[473,914],[474,1834]]],["Cladding materials",[[475,212],[476,353],[477,497],[478,715]]],["Soffits & beams",[[479,1133],[480,1244],[481,1354],[482,1466],[483,1577]]],["Site surveys & layout",[[484,198],[485,371],[486,477],[487,620],[488,1272],[489,1461],[490,1655]]],["Excavation & blockwork",[[491,148],[492,443],[493,669],[494,902],[495,1215],[496,1576],[497,1698],[498,1822]]],["CHB walls & bonding",[[499,224],[500,367],[501,476],[502,770],[503,881],[504,995],[505,1145],[506,1413],[507,1639]]],["Masonry bonds & blocks",[[508,216],[509,470],[510,691],[511,992],[512,1218],[513,1479],[514,1792]]],["Masonry, mortar & cement",[[515,350],[516,602],[517,749],[518,1007],[519,1116],[520,1228],[521,1414],[522,1561],[523,1670]]],["CHB walls & connections",[[524,243],[525,415],[526,939],[527,1046],[528,1190],[529,1337]]],["Anchors & connections",[[530,849],[531,995],[532,1105],[533,1214],[534,1326]]],["Composite slabs",[[535,721],[536,862],[537,1040],[538,1183],[539,1329],[540,1512]]],["Structural connectors",[[541,1003],[542,1113],[543,1225],[544,1336],[545,1450]]],["Fixtures & fittings",[[546,217],[547,325],[548,433],[549,542],[550,1278],[551,1391],[552,1503],[553,1617],[554,1654],[555,1803]]],["Door hardware & flooring",[[556,233],[557,341],[558,444],[559,551],[560,840],[561,1058]]],["Power tools",[[562,1067],[563,1312],[564,1596]]],["Woodworking & saws",[[565,288],[566,499],[567,605],[568,712],[569,820],[570,927],[571,1033],[572,1140],[573,1250],[574,1358],[575,1500],[576,1645]]],["Saws & wall cladding",[[577,202],[578,339],[579,1220],[580,1325],[581,1445],[582,1561],[583,1671]]],["EIFS & exterior siding",[[584,248],[585,891],[586,1108],[587,1291],[588,1476],[589,1662],[590,1848]]],["Panels & floor finishes",[[591,333],[592,814],[593,1265],[594,1416],[595,1534]]],["Tiles & natural stone",[[596,148],[597,295],[598,555],[599,668],[600,819],[601,1122],[602,1469],[603,1705]]],["Stone & paving",[[604,193],[605,455],[606,682],[607,796],[608,910],[609,1061]]],["Stone & concrete finishes",[[610,167],[611,319],[612,470],[613,617],[614,764],[615,911],[616,1058],[617,1220],[618,1424],[619,1674]]],["Terrazzo & pebble washout",[[620,407]]]]
const locationKey='ale.refresher.buildingTech.page'
let words
function wordIndex(){
  if(!words) words=fetch(new URL('words.json',import.meta.url)).then(r=>{
    if(!r.ok)throw Error(r.status)
    return r.json()
  }).catch(()=>{words=null;return []})
  return words
}

// A transparent layer lets StudyHQ's dictionary and highlighter use the
// recognized words without substituting OCR text for the original print.
const measure=document.createElement('canvas').getContext('2d')
function addWords(paper,entries){
  if(!entries||!measure||!paper.isConnected||paper.querySelector('.bt-words'))return
  measure.font='100px Arial,sans-serif'
  const layer=document.createElement('div')
  layer.className='bt-words'
  layer.setAttribute('aria-hidden','true')
  for(const [x,y,w,h,t] of entries){
    const s=document.createElement('span')
    s.textContent=t
    const width=measure.measureText(t).width
    s.style.cssText='left:'+x/15.36+'%;top:'+(y-h*.15)/20.48+'%;font-size:'+h*1.3/15.36+'cqw;transform:scaleX('+w*100/(width*h*1.3)+')'
    layer.append(s)
  }
  paper.append(layer)
}
function range(items,i){
  if(i===4)return '43–49, 42–43'
  const start=items[0][0],end=items.at(-1)[0]
  return start===end?String(start):start+'–'+end
}

export function mount(host,item){
  if(!host.isConnected)return
  const header=document.querySelector('body>header')
  host.innerHTML=`<div class="bt-title"><h2>Building Tech</h2><span>JPT pp. 231–310 · <a href="building-tech/Building-Tech.pdf" download>Download PDF</a></span></div>
    <div class="bt-bar">
      <div class="bt-controls">
        <button class="bt-step" type="button" aria-label="Previous page">‹</button>
        <select aria-label="Page and topic"></select>
        <button class="bt-step" type="button" aria-label="Next page">›</button>
        <form><label for="bt-number">Item</label><input id="bt-number" type="number" inputmode="numeric" min="1" max="620" required placeholder="1–620"><button type="submit">Go</button></form>
      </div>
      <div class="bt-matches" role="status"></div>
    </div>
    <div class="bt-book"></div>
    <button type="button" class="bt-foot">Back to first page ↑</button>`
  const bar=host.querySelector('.bt-bar'),select=bar.querySelector('select'),input=bar.querySelector('input')
  const [prev,next]=bar.querySelectorAll('.bt-step'),matches=bar.querySelector('.bt-matches')
  const book=host.querySelector('.bt-book'),index=new Map()
  const sheets=pages.map(([name,items],i)=>{
    const page=i+231,numbers=range(items,i)
    select.add(new Option(page+' · '+name+' ('+numbers+')',i))
    for(const [num,y] of items){
      if(!index.has(num))index.set(num,[])
      index.get(num).push({i,y})
    }
    const sheet=document.createElement('section')
    sheet.className='bt-sheet'
    sheet.innerHTML=`<div class="bt-caption"><b>p. ${page} · ${name}</b><span>${items.length===1?'Item':'Items'} ${numbers}</span></div>
      <div class="bt-window"><article class="bt-paper" aria-label="Page ${page}"><img width="1536" height="2048" decoding="async" alt="Building Tech p. ${page}, ${name}, items ${numbers}"></article></div>`
    book.append(sheet)
    return sheet
  })
  const papers=sheets.map(s=>s.querySelector('.bt-paper'))
  const marker=document.createElement('div')
  marker.className='bt-marker'
  function load(i){
    const paper=papers[i],img=paper.querySelector('img')
    if(img.hasAttribute('src'))return
    img.onerror=()=>{
      const error=document.createElement('div')
      error.className='bt-error'
      error.innerHTML='Page '+(231+i)+' could not load. <button class="secondary">Retry</button>'
      error.querySelector('button').onclick=()=>{error.remove();img.removeAttribute('src');load(i)}
      paper.append(error)
    }
    img.onload=()=>wordIndex().then(data=>addWords(paper,data[i]))
    img.src=new URL((231+i)+'.webp',import.meta.url)
  }
  let current=-1,frame=0
  function setPage(i){
    if(i===current)return
    current=i
    select.value=i
    prev.disabled=i===0
    next.disabled=i===pages.length-1
    try{localStorage.setItem(locationKey,String(i))}catch{}
  }
  function offset(){
    const top=header.getBoundingClientRect().height
    bar.style.setProperty('--bt-offset',top+'px')
    return top+bar.getBoundingClientRect().height
  }
  function jump(i,y){
    if(!sheets[i])return
    setPage(i)
    load(i)
    marker.remove()
    const paper=papers[i]
    paper.parentElement.scrollLeft=0
    if(y){
      marker.style.top=y/20.48+'%'
      paper.append(marker)
    }
    const margin=offset()
    const target=y?marker.getBoundingClientRect().top-26:sheets[i].getBoundingClientRect().top
    window.scrollBy(0,target-margin)
  }
  function page(i){
    input.value=''
    matches.replaceChildren()
    jump(i)
  }
  function find(n){
    const hits=index.get(n)
    if(!hits)return
    input.value=n
    matches.replaceChildren()
    const choose=k=>{
      Array.from(matches.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(j===k)))
      jump(hits[k].i,hits[k].y)
    }
    if(hits.length>1){
      matches.append('Item '+n+' appears twice')
      hits.forEach(({i},j)=>{
        const btn=document.createElement('button')
        btn.textContent='p. '+(231+i)+(hits[0].i===hits[1].i?(j?' · lower':' · upper'):'')
        btn.onclick=()=>choose(j)
        matches.append(btn)
      })
    }
    choose(0)
  }
  bar.querySelector('form').onsubmit=e=>{e.preventDefault();input.blur();find(input.valueAsNumber)}
  select.onchange=()=>page(+select.value)
  prev.onclick=()=>page(current-1)
  next.onclick=()=>page(current+1)
  host.querySelector('.bt-foot').onclick=()=>{page(0);window.scrollTo(0,0)}

  // Only load scans near the viewport. Keep each page's space reserved so
  // jumping to a distant item works even before the images finish loading.
  const nearby=new IntersectionObserver(entries=>{
    for(const row of entries)if(row.isIntersecting){
      nearby.unobserve(row.target)
      load(sheets.indexOf(row.target))
    }
  },{rootMargin:'650px 0px'})
  sheets.forEach(s=>nearby.observe(s))
  const sizing=new ResizeObserver(offset)
  sizing.observe(header)
  function follow(){
    frame=0
    const line=bar.getBoundingClientRect().bottom+12
    let lo=0,hi=sheets.length
    while(lo+1<hi){
      const mid=(lo+hi)>>1
      if(sheets[mid].getBoundingClientRect().top<=line)lo=mid
      else hi=mid
    }
    setPage(lo)
  }
  const scroll=()=>{if(!frame)frame=requestAnimationFrame(follow)}
  window.addEventListener('scroll',scroll,{passive:true})
  const cleanup=new MutationObserver(()=>{
    if(host.isConnected)return
    cleanup.disconnect()
    nearby.disconnect()
    sizing.disconnect()
    window.removeEventListener('scroll',scroll)
    cancelAnimationFrame(frame)
  })
  cleanup.observe(document.getElementById('app'),{childList:true})
  let saved=0
  try{saved=Number(localStorage.getItem(locationKey))}catch{}
  offset()
  if(index.has(item))find(item)
  else if(saved && sheets[saved])page(saved)
  else{setPage(0);load(0)}
}
