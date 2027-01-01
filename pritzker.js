// Source: https://www.pritzkerprize.com/laureates and linked profiles.
const archive = [
  {
    "year": 2026,
    "day": "May 11",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Smiljan Radić Clarke",
        "url": "smiljan-radic-clarke",
        "project": "Teatro Regional del Biobío",
        "place": "Concepción, Chile",
        "cue": "A translucent skin wraps the theater and glows like a lantern after dark."
      }
    ],
    "source": "https://www.archdaily.com/1189999/the-pritzker-architecture-prize-releases-ceremony-video-honoring-2026-laureate-smiljan-radic?video=true"
  },
  {
    "year": 2025,
    "day": "May 5",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Liu Jiakun",
        "url": "liu-jiakun",
        "project": "Luyeyuan Stone Sculpture Art Museum",
        "place": "Chengdu, China",
        "cue": "A sequence of paths and courtyards connects Buddhist sculpture with the surrounding landscape."
      }
    ],
    "source": "https://www.jiakun.com/news/info?id=27"
  },
  {
    "year": 2024,
    "day": "May 18",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Riken Yamamoto",
        "url": "riken-yamamoto",
        "project": "Hotakubo Housing",
        "place": "Kumamoto, Japan",
        "cue": "The homes share a central courtyard that residents reach through their own living spaces."
      }
    ],
    "source": "https://www.riken-yamamoto.co.jp/index.html?id=20240306&lng=_Eng&page=ry_news_text"
  },
  {
    "year": 2023,
    "day": "May 24",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "David Chipperfield",
        "url": "sir-david-alan-chipperfield-ch",
        "project": "Neues Museum restoration",
        "place": "Berlin, Germany",
        "cue": "New work sits beside surviving fragments of the war-damaged museum. Julian Harrap collaborated on the restoration."
      }
    ],
    "source": "https://davidchipperfield.com/video-and-audio/2023-pritzker-architecture-prize-ceremony"
  },
  {
    "year": 2022,
    "day": "May 27",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Diébédo Francis Kéré",
        "url": "diebedo-francis-kere",
        "project": "Gando Primary School",
        "place": "Gando, Burkina Faso",
        "cue": "A raised metal roof shades an earth-block school and allows hot air to escape."
      }
    ],
    "source": "https://world-architects.com/en/architecture-news/film/honoring-francis-kere"
  },
  {
    "year": 2021,
    "day": "March 16",
    "kind": "Announcement",
    "profiles": [
      {
        "name": "Anne Lacaton and Jean-Philippe Vassal",
        "url": "anne-lacaton-and-jean-philippe-vassal",
        "project": "Latapie House",
        "place": "Floirac, France",
        "cue": "A greenhouse-like extension creates extra living space that changes with the seasons."
      }
    ]
  },
  {
    "year": 2020,
    "day": "March 3",
    "kind": "Announcement",
    "profiles": [
      {
        "name": "Yvonne Farrell and Shelley McNamara",
        "url": "2020",
        "project": "Università Luigi Bocconi",
        "place": "Milan, Italy",
        "cue": "Grafton Architects suspended office spaces above a sunken public hall, bringing daylight deep inside."
      }
    ]
  },
  {
    "year": 2019,
    "day": "May 24",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Arata Isozaki",
        "url": "arata-isozaki",
        "project": "Ōita Prefectural Library",
        "place": "Ōita, Japan",
        "cue": "Exposed concrete and projecting beams give the former library a strong structural rhythm."
      }
    ],
    "source": "https://worldarchitecture.org/architecture-news/eccff/watch-arata-isozaki-s-acceptance-speech-for-pritzker-prize-2019.html"
  },
  {
    "year": 2018,
    "day": "May 16",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Balkrishna Doshi",
        "url": "balkrishna-doshi",
        "project": "Sangath",
        "place": "Ahmedabad, India",
        "cue": "Partly sunken studios and white mosaic vaults temper the heat."
      }
    ]
  },
  {
    "year": 2017,
    "day": "May 20",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Rafael Aranda, Carme Pigem and Ramon Vilalta",
        "url": "rafael-aranda-carme-pigem-ramon-vilalta",
        "project": "Soulages Museum",
        "place": "Rodez, France",
        "cue": "The three founders of RCR Arquitectes used weathering steel volumes to house the artist’s work."
      }
    ]
  },
  {
    "year": 2016,
    "day": "April 4",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Alejandro Aravena",
        "url": "ale-jan-dro-ara-ve-na",
        "project": "Quinta Monroy Housing",
        "place": "Iquique, Chile",
        "cue": "ELEMENTAL built the essential part of each home and left room for residents to expand it."
      }
    ]
  },
  {
    "year": 2015,
    "day": "May 15",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Frei Otto",
        "url": "frei-otto",
        "project": "Multihalle roof",
        "place": "Mannheim, Germany",
        "cue": "A timber gridshell curves over the hall. The design grew from experiments with hanging models."
      }
    ],
    "source": "https://www.pritzkerprize.com/2015/media-release"
  },
  {
    "year": 2014,
    "day": "June 13",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Shigeru Ban",
        "url": "2014",
        "project": "Paper Church",
        "place": "Kobe, Japan",
        "cue": "Paper tubes form an oval enclosure built after the earthquake."
      }
    ]
  },
  {
    "year": 2013,
    "day": "May 29",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Toyo Ito",
        "url": "2013",
        "project": "Sendai Mediatheque",
        "place": "Sendai, Japan",
        "cue": "Lattice tubes pass through flat floor plates, carrying structure and services."
      }
    ]
  },
  {
    "year": 2012,
    "day": "May 25",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Wang Shu",
        "url": "2012",
        "project": "Ningbo History Museum",
        "place": "Ningbo, China",
        "cue": "The walls incorporate salvaged brick and tile. Amateur Architecture Studio was founded with Lu Wenyu."
      }
    ]
  },
  {
    "year": 2011,
    "day": "June 2",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Eduardo Souto de Moura",
        "url": "2011",
        "project": "Braga Municipal Stadium",
        "place": "Braga, Portugal",
        "cue": "A quarry face stands behind one goal, and two opposing stands frame the pitch."
      }
    ]
  },
  {
    "year": 2010,
    "day": "May 17",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Kazuyo Sejima and Ryue Nishizawa",
        "url": "2010",
        "project": "21st Century Museum of Contemporary Art",
        "place": "Kanazawa, Japan",
        "cue": "SANAA set a collection of individual gallery rooms inside a low circular glass perimeter."
      }
    ]
  },
  {
    "year": 2009,
    "day": "May 29",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Peter Zumthor",
        "url": "2009",
        "project": "Thermal Baths at Vals",
        "place": "Vals, Switzerland",
        "cue": "Layered local stone, pools and narrow openings shape the bathing experience."
      }
    ]
  },
  {
    "year": 2008,
    "day": "June 2",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Jean Nouvel",
        "url": "2008",
        "project": "Institut du Monde Arabe",
        "place": "Paris, France",
        "cue": "The south façade uses mechanical diaphragms inspired by mashrabiya screens."
      }
    ]
  },
  {
    "year": 2007,
    "day": "June 4",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Richard Rogers",
        "url": "2007",
        "project": "Lloyd’s Building",
        "place": "London, United Kingdom",
        "cue": "Lifts, stairs and service towers sit outside the main interior volume."
      }
    ]
  },
  {
    "year": 2006,
    "day": "May 30",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Paulo Mendes da Rocha",
        "url": "2006",
        "project": "Brazilian Museum of Sculpture",
        "place": "São Paulo, Brazil",
        "cue": "A long concrete beam spans an open plaza above largely underground galleries."
      }
    ]
  },
  {
    "year": 2005,
    "day": "May 31",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Thom Mayne",
        "url": "2005",
        "project": "Diamond Ranch High School",
        "place": "Pomona, California, USA",
        "cue": "Morphosis arranged angular classrooms along a central outdoor street on a hillside."
      }
    ]
  },
  {
    "year": 2004,
    "day": "May 31",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Zaha Hadid",
        "url": "2004",
        "project": "Vitra Fire Station",
        "place": "Weil am Rhein, Germany",
        "cue": "Sharp concrete planes suggest motion. Its designer was the first woman to receive the prize."
      }
    ]
  },
  {
    "year": 2003,
    "day": "May 20",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Jørn Utzon",
        "url": "2003",
        "project": "Sydney Opera House",
        "place": "Sydney, Australia",
        "cue": "Its roof shells were developed from segments of a common sphere."
      }
    ]
  },
  {
    "year": 2002,
    "day": "May 29",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Glenn Murcutt",
        "url": "2002",
        "project": "Marika-Alderton House",
        "place": "Northern Territory, Australia",
        "cue": "Raised floors and adjustable wall panels respond to a tropical coastal climate."
      }
    ]
  },
  {
    "year": 2001,
    "day": "May 7",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Jacques Herzog and Pierre de Meuron",
        "url": "2001",
        "project": "Tate Modern conversion",
        "place": "London, United Kingdom",
        "cue": "The architects adapted Bankside Power Station and kept its immense Turbine Hall."
      }
    ]
  },
  {
    "year": 2000,
    "day": "May 29",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Rem Koolhaas",
        "url": "2000",
        "project": "Maison à Bordeaux",
        "place": "Bordeaux, France",
        "cue": "A moving platform serves as a room and connects three different living levels."
      }
    ]
  },
  {
    "year": 1999,
    "day": "June 7",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Norman Foster",
        "url": "1999",
        "project": "Reichstag renovation",
        "place": "Berlin, Germany",
        "cue": "The glass dome gives visitors a route above the parliamentary chamber."
      }
    ]
  },
  {
    "year": 1998,
    "day": "June 17",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Renzo Piano",
        "url": "1998",
        "project": "The Menil Collection",
        "place": "Houston, Texas, USA",
        "cue": "Repeated curved roof elements filter daylight for the galleries."
      }
    ]
  },
  {
    "year": 1997,
    "day": "May 31",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Sverre Fehn",
        "url": "1997",
        "project": "Norwegian Glacier Museum",
        "place": "Fjærland, Norway",
        "cue": "An angular concrete museum with a rooftop lookout faces the surrounding mountains."
      }
    ]
  },
  {
    "year": 1996,
    "day": "June 12",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Rafael Moneo",
        "url": "1996",
        "project": "Logroño Town Hall",
        "place": "Logroño, Spain",
        "cue": "Two wings frame a civic square used for public gatherings."
      }
    ]
  },
  {
    "year": 1995,
    "day": "May 22",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Tadao Ando",
        "url": "1995",
        "project": "Church of the Light",
        "place": "Ibaraki, Japan",
        "cue": "A cross-shaped opening brings daylight into an exposed concrete chapel."
      }
    ]
  },
  {
    "year": 1994,
    "day": "June 14",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Christian de Portzamparc",
        "url": "1994",
        "project": "Cité de la Musique",
        "place": "Paris, France",
        "cue": "The music complex at La Villette groups performance and teaching spaces around internal streets."
      }
    ]
  },
  {
    "year": 1993,
    "day": "June 10",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Fumihiko Maki",
        "url": "1993",
        "project": "Spiral",
        "place": "Tokyo, Japan",
        "cue": "A spiral ramp links exhibition spaces within a mixed-use arts center."
      }
    ]
  },
  {
    "year": 1992,
    "day": "May 14",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Álvaro Siza",
        "url": "1992",
        "project": "Boa Nova Tea House",
        "place": "Matosinhos, Portugal",
        "cue": "A low roof and a carefully staged approach follow the rocky Atlantic shoreline."
      }
    ]
  },
  {
    "year": 1991,
    "day": "May 16",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Robert Venturi",
        "url": "1991",
        "project": "Vanna Venturi House",
        "place": "Philadelphia, Pennsylvania, USA",
        "cue": "The split pediment and oversized chimney challenge the symmetry of a familiar house front."
      }
    ]
  },
  {
    "year": 1990,
    "day": "June 16",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Aldo Rossi",
        "url": "1990",
        "project": "San Cataldo Cemetery",
        "place": "Modena, Italy",
        "cue": "A roofless red cube punctured by square openings marks the cemetery extension designed with Gianni Braghieri."
      }
    ]
  },
  {
    "year": 1989,
    "day": "May 18",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Frank Gehry",
        "url": "1989",
        "project": "Guggenheim Museum Bilbao",
        "place": "Bilbao, Spain",
        "cue": "Curving titanium surfaces line the river. The museum opened after its architect won the prize."
      }
    ]
  },
  {
    "year": 1988,
    "day": "May 23",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Gordon Bunshaft",
        "url": "1988-bunshaft",
        "project": "Lever House",
        "place": "New York, USA",
        "cue": "A thin glass office slab rises above a low podium. Bunshaft led the SOM design."
      },
      {
        "name": "Oscar Niemeyer",
        "url": "1988-niemeyer",
        "project": "National Congress of Brazil",
        "place": "Brasília, Brazil",
        "cue": "Twin towers rise between a dome and an upturned bowl."
      }
    ]
  },
  {
    "year": 1987,
    "day": "May 2",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Kenzo Tange",
        "url": "1987",
        "project": "Hiroshima Peace Memorial Museum",
        "place": "Hiroshima, Japan",
        "cue": "The main building stands on pilotis and frames a view through the memorial park."
      }
    ]
  },
  {
    "year": 1986,
    "day": "May 7",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Gottfried Böhm",
        "url": "1986",
        "project": "Neviges Pilgrimage Church",
        "place": "Velbert, Germany",
        "cue": "Folded concrete forms give the church a mountain-like silhouette."
      }
    ]
  },
  {
    "year": 1985,
    "day": "May 10",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Hans Hollein",
        "url": "1985",
        "project": "Retti Candle Shop",
        "place": "Vienna, Austria",
        "cue": "A sculptural metal storefront gives a tiny retail interior a strong street presence."
      }
    ]
  },
  {
    "year": 1984,
    "day": "May 15",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Richard Meier",
        "url": "1984",
        "project": "The Atheneum",
        "place": "New Harmony, Indiana, USA",
        "cue": "Ramps guide visitors through overlapping planes of white cladding and glass."
      }
    ]
  },
  {
    "year": 1983,
    "day": "May",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "I.M. Pei",
        "url": "1983",
        "project": "National Gallery of Art, East Building",
        "place": "Washington, D.C., USA",
        "cue": "Diagonal geometry divides a trapezoidal site into triangular parts."
      }
    ]
  },
  {
    "year": 1982,
    "day": "May 19",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Kevin Roche",
        "url": "1982",
        "project": "Ford Foundation Headquarters",
        "place": "New York, USA",
        "cue": "Office floors overlook a tall enclosed garden. Roche worked with John Dinkeloo."
      }
    ]
  },
  {
    "year": 1981,
    "day": "May 19",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "James Stirling",
        "url": "1981",
        "project": "History Faculty Library",
        "place": "Cambridge, United Kingdom",
        "cue": "A fan-shaped reading room sits beneath a sloping glazed roof."
      }
    ],
    "source": "https://www.washingtonpost.com/archive/lifestyle/1981/04/25/salute-to-stirling/2d02cc7a-1bc2-49e9-bd89-776fc219ef6e/"
  },
  {
    "year": 1980,
    "day": "June 3",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Luis Barragán",
        "url": "1980",
        "project": "Barragán House and Studio",
        "place": "Mexico City, Mexico",
        "cue": "A quiet street façade conceals rooms shaped by saturated color, light and garden views."
      }
    ],
    "source": "https://barragan-foundation.net/luis-barragan/chronology"
  },
  {
    "year": 1979,
    "day": "May",
    "kind": "Ceremony",
    "profiles": [
      {
        "name": "Philip Johnson",
        "url": "1979",
        "project": "Glass House",
        "place": "New Canaan, Connecticut, USA",
        "cue": "The first laureate used a steel frame, transparent perimeter and brick cylinder in his own house."
      }
    ]
  }
]

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const base='https://www.pritzkerprize.com/laureates'
const modes=['Mixed','Awardees','Award years','Buildings','Exact dates']
const ranges=['1979–2026','1979–1989','1990–1999','2000–2009','2010–2019','2020–2026']
const matches=(a,i)=>!i||a.year>=+ranges[i].slice(0,4)&&a.year<=+ranges[i].slice(-4)
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('ø','o').replace(/[^\da-z]+/g,' ').trim()
const names=a=>a.profiles.map(p=>p.name).join(' and ')
const date=a=>`${a.day}${/\d/.test(a.day)?',':''} ${a.year}`
const L=j=>'ABCD'[j]
const external=(url,label)=>`<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
function shuffle(arr){
  let out=arr.slice()
  for(let k=out.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[out[k],out[j]]=[out[j],out[k]]}
  return out
}
const year=y=>archive.find(a=>a.year===y)
function pool(mode,range){
  const bank=[]
  for(const a of archive.filter(a=>matches(a,range))){
    const add=(type,p=0)=>{if(!mode||type===mode)bank.push({type,y:a.year,p})}
    add(1)
    a.profiles.forEach((_,i)=>{add(2,i);add(3,i)})
    if(/\d/.test(a.day))add(4)
  }
  return bank
}
function question(q){
  const a=year(q.y),p=a.profiles[q.p]
  switch(q.type){
    case 1:return `Who received the Pritzker Architecture Prize in ${a.year}?`
    case 2:return `In which year did ${p.name} receive the Pritzker Architecture Prize?`
    case 3:return `Which Pritzker ${p.name.includes(' and ')?'laureates are':'laureate is'} associated with ${p.project} in ${p.place}?`
    case 4:return a.kind==='Announcement'?`When were ${names(a)} announced as Pritzker laureates?`:`On what date was the Pritzker Prize ceremony honoring ${names(a)} held?`
  }
}
function label(q,y){
  const a=year(y)
  if(q.type===1)return names(a)
  if(q.type===2)return String(y)
  if(q.type===3)return a.profiles[y===q.y?q.p:0].name
  return date(a)
}
function round(bank,size){
  const used=new Set(),queue=[],rest=[]
  for(const q of shuffle(bank)){
    if(used.has(q.y))rest.push(q)
    else {queue.push(q);used.add(q.y)}
  }
  return queue.concat(rest).slice(0,size||bank.length).map(q=>{
    const possible=archive.filter(a=>a.year!==q.y&&(q.type!==4||/\d/.test(a.day)))
    const nearby=shuffle(possible).sort((a,b)=>Math.abs(a.year-q.y)-Math.abs(b.year-q.y)).slice(0,9)
    const choices=shuffle(nearby).slice(0,3).map(a=>a.year)
    return {...q,opts:shuffle([q.y,...choices]),cuts:[],pick:null}
  })
}
const key='ale.pritzker.1'
let active
function restore(){
  if(active)return active
  try{
    const s=JSON.parse(localStorage.getItem(key))
    if(s?.items?.length&&s.items[s.index]&&s.items.every(q=>year(q.y)&&q.opts.length===4&&q.opts.every(year)))return s
  }catch{}
  return null
}
const grade=q=>q.pick!==null&&q.opts[q.pick]===q.y
const options=(labels,value)=>labels.map((s,i)=>`<option value="${i}"${i===value?' selected':''}>${s}</option>`).join('')
const compact=a=>`<b>${a.year} · ${esc(names(a))}</b><br>${a.kind} · ${date(a)}<br>${a.profiles.map(p=>esc(p.project)+' · '+esc(p.place)).join('<br>')}`
function row(a,full=false){
  const two=a.profiles.length===2
  return `<article class="pz-row"><div class="pz-year">${a.year}</div>
    <div class="pz-detail">${a.profiles.map(p=>`<div class="pz-architect"><h3>${esc(p.name)}</h3><div>${esc(p.project)} <span>· ${esc(p.place)}</span></div></div>`).join('')}
    <div class="pz-day">${a.kind} · ${date(a)}${two?' · Separate awards':''}</div>
    <details${full?' open':''}><summary>Study notes &amp; sources</summary>
    ${two?'<p>Bunshaft and Niemeyer received separate awards in the same year. They were not a design team.</p>':''}
    ${a.profiles.map(p=>`<p><strong>${esc(p.project)}</strong> · ${esc(p.cue)}</p>${external(base+'/'+p.url,p.name+' · Prize profile')}`).join('')}
    ${a.source?external(a.source,'Ceremony date source'):''}
    </details></div></article>`
}
let range=0,search='',oldest=false
function list(host){
  const el=s=>host.querySelector(s)
  host.innerHTML=`<div class="pz-intro"><b>55 laureates · 48 award years</b>${external(base,'Official archive')}</div>
    <div class="pz-filter"><input aria-label="Search awardees, years and buildings" type="search" placeholder="Architect, year, building or city" value="${esc(search)}">
    <select aria-label="Award years">${options(ranges,range)}</select>
    <button data-sort></button></div>
    <p class="pz-hint">Each year shows the prize recipient and a notable work. Dates refer to the ceremony, except for the 2020 and 2021 announcements.</p>
    <div class="pz-count" role="status"></div><div class="pz-list"></div>`
  const show=()=>{
    const tokens=fold(search).split(' ')
    const result=archive.filter(a=>{
      const text=fold([date(a),...a.profiles.flatMap(p=>[p.name,p.project,p.place,p.cue]),a.year===2023?'Sir David Alan Chipperfield CH':''].join(' '))
      return matches(a,range)&&tokens.every(t=>text.includes(t))
    })
    el('[data-sort]').textContent=oldest?'Oldest first ↑':'Newest first ↓'
    el('.pz-count').textContent=`${result.length} award ${result.length===1?'year':'years'}`
    el('.pz-list').innerHTML=result.length?(oldest?result.reverse():result).map(a=>row(a)).join(''):'<p>No matches. Try another name or year.</p><button data-clear>Clear filters</button>'
    if(el('[data-clear]'))el('[data-clear]').onclick=()=>{search='';range=0;el('input').value='';el('select').value='0';show()}
  }
  el('input').oninput=e=>{search=e.target.value;show()}
  el('select').onchange=e=>{range=+e.target.value;show()}
  el('[data-sort]').onclick=()=>{oldest=!oldest;show()}
  show()
}


export function mount(host,quiz){
  const el=s=>host.querySelector(s)
  let session=restore(),expanded=-1,stored=true
  const top=()=>{
    const gap=host.getBoundingClientRect().top-(document.querySelector('body>header')?.getBoundingClientRect().bottom||0)-10
    if(gap<0)window.scrollBy({top:gap,behavior:'instant'})
  }
  host.innerHTML=`<div class="pz-heading"><h2>Pritzker Architecture Prize</h2><div class="pz-switch">
    <a href="#refresher-pritzker" ${quiz?'':'aria-current="page"'}>Awardees</a>
    <a href="#refresher-pritzker-quiz" ${quiz?'aria-current="page"':''}>Quiz</a>
    </div></div><div class="pz-content"></div>`
  const content=el('.pz-content')
  if(!quiz)return list(content)
  function save(){
    active=session
    try{localStorage.setItem(key,JSON.stringify(session));stored=true}catch{stored=false}
  }
  function setup(){
    content.innerHTML=`<div class="rq-box"><div class="rq-top"><div class="rq-row"><b>1979–2026</b><span>${pool(0,0).length} questions</span></div><h2>Match the architect, work and date</h2></div>
    <div class="rq-inside">
      ${session?`<div class="pz-resume"><span>${modes[session.mode]} · ${session.items.filter(q=>q.pick!==null).length} of ${session.items.length} answered</span><button data-resume>${session.finished?'See results':'Resume quiz'}</button></div>`:''}
      <div class="pz-fields">
        <label>Practice<select id="pz-mode">${options(modes,session?.mode??0)}</select></label>
        <label>Award years<select id="pz-range">${options(ranges,range)}</select></label>
        <label>Questions<select id="pz-size"></select></label>
      </div>
      <p class="pz-hint" id="pz-hint"></p>
      <button class="rq-primary" data-start>${session?'Start new quiz':'Start quiz'}</button>
      <p class="pz-hint">${session?'A new quiz replaces your saved Pritzker round. ':''}Your score and answers are saved on this device.</p>
    </div></div>`
    const mode=el('#pz-mode'),period=el('#pz-range'),size=el('#pz-size')
    function count(){
      const n=pool(+mode.value,+period.value).length,was=size.value
      size.innerHTML=[5,10,20,50,100].filter(x=>x<n).map(x=>`<option value="${x}">${x}</option>`).join('')+`<option value="0">All ${n}</option>`
      size.value=was!==''&&+was<n?was:n>10?'10':'0'
      el('#pz-hint').textContent=[
        'Practice all four question types in shuffled order.',
        'Identify the laureates from the award year.',
        'Recall the award year from the architect’s name.',
        'Match a notable building and location with its architect.',
        'Recall the full ceremony date. For 2020 and 2021 use the announcement date. The two month-only entries are omitted.'
      ][+mode.value]
    }
    count()
    mode.onchange=period.onchange=count
    el('[data-start]').onclick=()=>{
      range=+period.value
      session={items:round(pool(+mode.value,range),+size.value),mode:+mode.value,range,index:0,finished:false}
      save();render()
    }
    if(session)el('[data-resume]').onclick=()=>session.finished?results():render()
    top()
  }
  function results(){
    const {items}=session,wrong=items.filter(q=>!grade(q)),right=items.length-wrong.length
    session.finished=true
    save()
    content.innerHTML=`<div class="rq-box"><div class="rq-top"><b>Quiz complete</b><h2>${right} / ${items.length} correct · ${Math.round(100*right/items.length)}%</h2></div>
      <div class="rq-inside"><div class="rq-controls">${wrong.length?`<button class="rq-primary" data-wrong>Retry mistakes (${wrong.length})</button>`:''}<button data-new>New quiz</button></div>
      <h3>Review answers</h3>${items.map((q,i)=>`<details class="pz-review"><summary>${grade(q)?'✓':'✕'} ${i+1}. ${esc(question(q))}</summary>
        <p>Your answer · ${q.pick<0?'Eliminated the correct choice':esc(label(q,q.opts[q.pick]))}</p><p>${compact(year(q.y))}</p><button data-review="${i}">Review question</button></details>`).join('')}</div></div>`
    if(wrong.length)el('[data-wrong]').onclick=()=>{session={...session,items:round(wrong,0),index:0,finished:false};save();render()}
    el('[data-new]').onclick=setup
    content.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{session.index=+b.dataset.review;render()})
    top()
  }
  function render(move=true){
    const {items,index}=session,q=items[index],done=q.pick!==null,correct=grade(q),answered=items.filter(x=>x.pick!==null).length,right=items.filter(grade).length
    const target=year(q.y),answer=q.opts.indexOf(q.y)
    const go=j=>`<button class="pz-note" data-note="${j}">Go to Study Notes · ${L(j)} ↗</button>`
    const choices=q.opts.map((y,j)=>{
      const cut=q.cuts.includes(j),canExpand=cut||done,open=canExpand&&expanded===j
      const tag=done&&j===answer?(cut?'Correct · eliminated':correct?'✓ Yours':'✓ Correct'):cut?'Eliminated':done&&q.pick===j?'✕ Yours':''
      return `<div class="rq-choice ${done&&j===answer?'yes':done&&q.pick===j?'no':cut?'out':''}"><div class="rq-line">
        <button data-pick="${j}" ${canExpand?`aria-expanded="${open}"`:''}><b>${L(j)}</b><span>${esc(label(q,y))}</span>${tag?`<small>${tag}</small>`:''}${canExpand?`<i>${open?'−':'+'}</i>`:''}</button>
        ${!canExpand&&q.cuts.length<2?`<button class="rq-cut" data-cut="${j}" aria-label="Eliminate ${L(j)}"><i>×</i>Eliminate</button>`:''}</div>
        ${open?`<div class="rq-copy">${done?`<p>${compact(year(y))}</p>${go(j)}`:'Eliminated. Answer to compare all choices.'}</div>`:''}</div>`
    }).join('')
    const last=index===items.length-1
    content.innerHTML=`<div class="rq-box"><div class="rq-top"><div class="rq-row"><b>Question ${index+1} of ${items.length}</b><span>${modes[q.type]}</span></div>
      <h2 class="jpt-text">${esc(question(q))}</h2></div><div class="rq-inside">
      <div class="rq-row rq-stats"><span>${answered} answered</span><b>Score ${right} / ${answered}${answered?' · '+Math.round(100*right/answered)+'%':''}</b></div>
      <div class="rq-progress"><i style="width:${100*answered/items.length}%"></i></div>
      <div class="rq-feedback" role="status">${done?`<div class="pz-answer ${correct?'':'pz-miss'}"><b>${correct?'✓ Correct!':q.pick===-1?'✕ Correct answer eliminated':'✕ Incorrect'}</b>
      <p>Answer ${L(answer)} · ${esc(label(q,q.y))}</p>${compact(target)}${go(answer)}</div><small>Tap any choice to compare its year and work.</small>`:
        `Choose an answer or eliminate up to two. <small>Eliminating the correct answer counts as a mistake.</small>`}</div>
      ${choices}
      <div class="rq-controls"><button data-prev ${index?'':'disabled'}>‹ Previous</button><button class="rq-primary" data-next ${done?'':'disabled'}>${last?'See results':'Next ›'}</button></div>
      <div class="pz-bottom"><button data-menu>Quiz setup</button><small>${stored?'Progress saved':'Session only'}</small></div>
      </div></div>`
    const nav=delta=>{session.index+=delta;expanded=-1;save();render()}
    el('[data-menu]').onclick=setup
    el('[data-prev]').onclick=()=>nav(-1)
    el('[data-next]').onclick=()=>last?results():nav(1)
    content.querySelectorAll('[data-pick],[data-cut]').forEach(b=>b.onclick=()=>{
      const cutting=b.dataset.cut!=null,j=+(b.dataset.pick??b.dataset.cut)
      if(done||q.cuts.includes(j)){expanded=expanded===j?-1:j;render(false);return}
      if(cutting){q.cuts.push(j);if(j===answer)q.pick=-1}
      else q.pick=j
      expanded=-1
      save()
      render(q.pick!==null)
      if(grade(q))window.aleCelebrate?.()
    })
    content.querySelectorAll('[data-note]').forEach(b=>b.onclick=()=>{
      const y=q.opts[+b.dataset.note],scroll=window.scrollY
      content.innerHTML=`<div class="rq-box"><div class="rq-top"><div class="rq-row"><b>Study Notes · ${L(+b.dataset.note)}</b><span>${y===q.y?'Correct answer':'Compare choices'}</span></div>
        <h2>${esc(names(year(y)))}</h2></div><div class="rq-inside">
        <button class="rq-primary" data-back>‹ Back to question ${index+1}</button>
        ${row(year(y),true)}${y!==q.y?'<h3>Correct answer</h3>'+row(target,true):''}
        <button data-back>‹ Back to question ${index+1}</button></div></div>`
      content.querySelectorAll('[data-back]').forEach(btn=>btn.onclick=()=>{render(false);window.scrollTo({top:scroll,behavior:'instant'})})
      top()
    })
    if(move)top()
  }
  if(!session)setup()
  else if(session.finished)results()
  else render()
}

