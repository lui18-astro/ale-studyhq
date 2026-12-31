// HOA, introductory material through Egyptian ornaments.
// One pool per related set of choices. Entries without a prompt are distractors only.
// A source row may supply multiple independent prompts, each with its own history key.
const hoaEarlyQuiz = (() => {
 const groups = [
  [
   {"row":2,"label":"History of architecture","why":"Traces the origins, growth and decline of building traditions across time and place.","type":"style","format":"direct","prompt":"Which field traces how people’s efforts to build beautifully developed and changed across successive civilizations?"},
   {"row":3,"label":"Historic style","why":"A characteristic manner of design prevails in a particular place and period.","type":"style","format":"direct","prompt":"What term describes the shared manner of design that distinguishes the monuments of a particular region and age?"},
   {"row":4,"label":"Architectural influence","why":"A condition such as climate or belief helps shape design."},
   {"row":5,"label":"Constructive principle","why":"This describes how a structure carries loads and spans space."}
  ],
  [
   {"row":4,"label":"Geographical","why":"Location and landforms shape routes and settlement patterns.","type":"style","format":"situational","prompt":"Two settlements share the same building stone and climate. One develops along a navigable river and the other around a mountain pass. Which influence best explains their different layouts?"},
   {"row":4,"label":"Geological","why":"Local rock, clay and mineral deposits affect the choice of materials.","type":"materials","format":"situational","prompt":"Mudbrick dominates a plain where usable stone is scarce, while dressed masonry prevails beside a quarry. Which influence accounts for this difference?"},
   {"row":4,"label":"Climatic","why":"Rain, heat and prevailing winds affect roofs and openings.","type":"style","format":"direct","prompt":"Which influence links roof pitch to rainfall and the size of openings to heat exposure?"},
   {"row":4,"label":"Religious","why":"Beliefs determine sacred spaces and ritual requirements.","type":"style","format":"situational","prompt":"A burial complex provides a chapel for offerings to sustain the deceased in the afterlife. Which influence explains this provision?"},
   {"row":4,"label":"Social","why":"Household structure, rank and customs organize private and communal space.","type":"style","format":"direct","prompt":"Which influence is reflected in the division of a dwelling according to family roles and rank?"},
   {"row":4,"label":"Historical","why":"Conquest and succession can transmit building traditions.","type":"style","format":"situational","prompt":"A conquered city retains its climate, population and resources, but the new rulers introduce the palace forms of their homeland. Which influence best explains the change?"}
  ],
  [
   {"row":5,"label":"Post and lintel","why":"Trabeation carries a horizontal member on upright supports.","type":"design","format":"direct","prompt":"Which constructive principle is also known as trabeation?"},
   {"row":5,"label":"Arch and vault","why":"Curved masonry spans transfer compression toward the supports.","type":"design","format":"situational","prompt":"A longitudinal section shows a continuous curved masonry roof. Its side walls must resist outward thrust. Which constructive principle governs the span?"},
   {"row":19,"label":"Corbelling","why":"Successive courses project inward to close a space.","type":"design","format":"situational","prompt":"A dry-stone shelter appears domed from outside. In section, each horizontal course projects slightly beyond the one below until a slab closes the opening. How was it roofed?"},
   {"row":5,"label":"Trussed construction","why":"Triangulated members act together to span an opening.","type":"design","format":"direct","prompt":"Which principle uses a triangulated framework whose members carry mainly tension or compression?"},
   {"row":5,"label":"Cantilever construction","why":"A projecting member is fixed or anchored at one end.","type":"design","format":"situational","prompt":"A canopy extends beyond a wall without an outer post. Its inner end is anchored to resist rotation. Which structural action makes this possible?"}
  ],
  [
   {"row":8,"label":"Homo habilis","why":"An early African member of the genus Homo associated with early stone tools.","type":"person","format":"direct","prompt":"Which early African hominin is commonly called “handy man” because of its association with toolmaking?"},
   {"row":8,"label":"Homo erectus","why":"Its name means upright man.","type":"person","format":"direct","prompt":"Which early member of the human lineage bears a name meaning “upright man”?"},
   {"row":8,"label":"Homo sapiens","why":"Modern humans belong to this species.","type":"person","format":"direct","prompt":"Cro-Magnon is a historical name for early modern humans in Europe. To which species did they belong?"},
   {"row":8,"label":"Australopithecus","why":"This earlier hominin genus includes the fossil known as Lucy."}
  ],
  [
   {"row":10,"label":"Paleolithic","why":"The Old Stone Age is associated with mobile hunters and gatherers and cave art.","type":"date","format":"direct","prompt":"Which period of the Stone Age is associated with the hunting communities that produced the paintings at Lascaux?"},
   {"row":16,"label":"Mesolithic","why":"The Middle Stone Age falls between the Old and New Stone Ages.","type":"date","format":"direct","prompt":"Which cultural stage intervenes between the Paleolithic and Neolithic in the threefold division of the Stone Age?"},
   {"row":11,"label":"Neolithic","why":"Agriculture and domestication supported more permanent villages.","type":"date","format":"situational","prompt":"An excavation reveals permanent houses, domesticated animals and stored grain in a Stone Age settlement. Which stage best fits this transition?"},
   {"row":16,"label":"Bronze Age","why":"The palatial culture of Minoan Crete belongs to this age.","type":"date","format":"direct","prompt":"In the three-age system, to which metal age does the Minoan civilization of Crete belong?"},
   {"row":16,"label":"Iron Age","why":"It follows the Bronze Age in the three-age system.","type":"date","format":"direct","prompt":"Which age follows the Bronze Age and takes its name from the increased use of ferrous tools?"}
  ],
  [
   {"row":9,"label":"Stone, wood and bone","why":"These could be chipped, shaped or sharpened into early implements.","type":"materials","format":"direct","prompt":"Which group consists entirely of materials commonly shaped into small hand tools before the development of metallurgy?"},
   {"row":20,"label":"Animal hides, poles and bones","why":"Light frames and flexible coverings suited movable shelters.","type":"materials","format":"situational","prompt":"A hunting group needs a shelter it can dismantle and carry. Which combination provides a light frame and a flexible weatherproof covering?"},
   {"row":12,"label":"Clay, copper and tin","why":"Clay can be fired into pots. Copper and tin can be alloyed to make bronze.","type":"materials","format":"direct","prompt":"Which set supplies the raw materials for both pottery and the manufacture of tin bronze?"},
   {"row":19,"label":"Upright slabs and lintel stones","why":"Large stone members form a megalithic frame.","type":"materials","format":"direct","prompt":"Which assembly demonstrates prehistoric trabeation on a monumental scale?"}
  ],
  [
   {"row":12,"label":"Craft specialization","why":"Food surpluses allowed some people to devote time to pottery, metalwork and art.","type":"function","format":"situational","prompt":"A farming village produces enough grain to support households that make vessels and tools full time. What economic change is reflected in these workshops?"},
   {"row":32,"label":"Permanent settlement","why":"Farming encouraged longer occupation and investment in durable houses.","type":"function","format":"direct","prompt":"What change in settlement pattern was encouraged by regular cultivation around early villages?"},
   {"row":10,"label":"Seasonal mobility","why":"Hunters and gatherers could move to follow changing food sources."},
   {"row":14,"label":"Burial ritual","why":"Deliberate treatment of the dead indicates funerary practice.","type":"function","format":"direct","prompt":"What practice is indicated by carefully arranged human remains accompanied by offerings in a purpose-built grave?"}
  ],
  [
   {"row":17,"label":"Dwelling","why":"Tents, huts and trulli serve domestic needs.","type":"function","format":"direct","prompt":"Under which functional class of early architecture do the tent, hut and trullo fall?"},
   {"row":17,"label":"Burial ground","why":"Repeated interments define a place set aside for the dead.","type":"function","format":"situational","prompt":"A site contains generations of human remains in chambers under artificial mounds. Which use is most directly supported by the evidence?"},
   {"row":17,"label":"Religious monument","why":"Ritual structures could organize communal worship.","type":"function","format":"direct","prompt":"Which functional class best describes an early monument built for communal worship without domestic occupation or interment?"},
   {"row":17,"label":"Workshop","why":"A primary concentration of tools, debris and unfinished objects suggests production."}
  ],
  [
   {"row":23,"label":"Natural cave","why":"An existing rock cavity could be occupied with little alteration.","type":"style","format":"direct","prompt":"Which early shelter required neither excavation of a chamber nor erection of enclosing walls?"},
   {"row":23,"label":"Artificial cave","why":"People excavated the living space in a rock face.","type":"style","format":"situational","prompt":"Tool marks cover the walls of a chamber cut into a soft hillside. The original rock remains as its roof. Which stage of cave dwelling is represented?"},
   {"row":23,"label":"Above-ground cave form","why":"Built walls and a roof reproduce the enclosure of a cave.","type":"style","format":"direct","prompt":"Which stage in the reviewer’s sequence reproduces cave-like enclosure by building up from ground level?"},
   {"row":18,"label":"Temporary shelter","why":"A light, removable enclosure suits a short stay."},
   {"row":18,"label":"Megalithic construction","why":"Monuments are formed from massive stones.","type":"style","format":"direct","prompt":"Which term describes a building tradition distinguished by the size of the stones used in its monuments?"}
  ],
  [
   {"row":21,"label":"Adaptation to local conditions","why":"Lifestyle, available resources and climate help determine shelter forms.","type":"design","format":"situational","prompt":"A mobile group uses skins over poles while nearby settled builders use loose stone from their fields. Which principle best accounts for both choices?"},
   {"row":21,"label":"Imitation of landforms","why":"A massive mound can evoke the silhouette of a mountain.","type":"design","format":"direct","prompt":"What design tendency is illustrated by a man-made burial mound that recalls the outline of a mountain?"},
   {"row":22,"label":"Cardinal orientation","why":"The principal directions are north, south, east and west.","type":"design","format":"direct","prompt":"What term describes the alignment of a monument with the four principal compass directions?"},
   {"row":26,"label":"Solar alignment","why":"The Stonehenge axis relates midsummer sunrise to midwinter sunset.","type":"design","format":"situational","prompt":"Viewed from the center of Stonehenge, the sun rises near the Heel Stone on the longest day of the year. What principle explains the direction of this axis?"}
  ],
  [
   {"row":24,"label":"Menhir","why":"A single upright monolith may stand alone or form part of a row.","type":"structure","format":"direct","prompt":"What is the name of an individual standing stone that may mark a burial site or occur in long parallel rows?"},
   {"row":24,"label":"Dolmen","why":"A capstone resting on upright stones forms a chamber, often called a portal tomb.","type":"structure","format":"situational","prompt":"A burial mound has eroded away, exposing a small chamber of upright slabs roofed with one large flat stone. What type of tomb has been exposed?"},
   {"row":24,"label":"Cromlech","why":"In the terminology used here, standing stones form a circular enclosure.","type":"structure","format":"direct","prompt":"Which term does the HOA reviewer use for a circular enclosure of standing megaliths?"},
   {"row":24,"label":"Cove","why":"Three upright stones form two sides and a back, leaving one face open.","type":"structure","format":"situational","prompt":"A plan records three standing slabs arranged like a U. All three are vertical and the entrance side is open. Which megalithic arrangement is shown?"},
   {"row":24,"label":"Trilithon","why":"Two uprights support one lintel, as in the inner horseshoe at Stonehenge.","type":"structure","format":"direct","prompt":"Which three-stone assembly consists of two vertical members and one horizontal member?"},
   {"row":27,"label":"Tumulus or barrow","why":"An artificial mound of earth or stones covers a burial.","type":"structure","format":"direct","prompt":"What is the general term for the artificial mound that covers one or more graves?"},
   {"row":27,"label":"Passage grave","why":"A distinct, narrow approach leads into a wider burial chamber under a mound.","type":"structure","format":"situational","prompt":"A section through a communal mound reveals a low corridor opening into a larger slab-lined chamber. Which tomb type is indicated by this change in section?"}
  ],
  [
   {"row":24,"label":"Capstone","why":"This large flat slab roofs the chamber of a dolmen.","type":"design","format":"direct","prompt":"What is the horizontal slab that closes the top of a dolmen called?"},
   {"row":24,"label":"Orthostat","why":"An upright slab supports the covering stone or lines a chamber.","type":"design","format":"situational","prompt":"A conservator must reset a displaced vertical slab along the side of a megalithic burial chamber. Which element is being reset?"},
   {"row":24,"label":"Lintel","why":"This horizontal member spans an opening between supports."},
   {"row":25,"label":"Stone socket","why":"A pit receives the foot of an upright stone.","type":"design","format":"direct","prompt":"In a proposed reconstruction of megalith erection, what feature cut into the ground would receive the lower end of the stone as it was raised?"}
  ],
  [
   {"row":24,"label":"Stonehenge","why":"On Salisbury Plain, a lintelled ring surrounds a horseshoe of trilithons.","type":"structure","format":"situational","prompt":"A survey in Wiltshire records concentric stone settings with a lintelled outer ring and an inner horseshoe. Which monument is being drawn?"},
   {"row":24,"label":"Avebury","why":"A large henge encloses a great stone circle and smaller circles in Wiltshire.","type":"structure","format":"direct","prompt":"Which Wiltshire site has a great stone circle enclosing two smaller circles and parts of a present-day village?"},
   {"row":24,"label":"Callanish","why":"A central circle and radiating stone rows form a cross-like plan on Lewis."},
   {"row":24,"label":"Carnac","why":"Long alignments of menhirs characterize this site in Brittany."}
  ],
  [
   {"row":25,"label":"Preseli Hills, Wales","why":"Many smaller Stonehenge bluestones came from southwest Wales.","type":"location","format":"situational","prompt":"A geologist matches several of the smaller bluestones at Stonehenge to outcrops far from Salisbury Plain. Which region supplied them?"},
   {"row":25,"label":"West Woods, Wiltshire","why":"Most of the great sarsens have been traced to this area near Marlborough.","type":"location","format":"direct","prompt":"Where has geochemical analysis traced most of the large sarsen stones at Stonehenge?"},
   {"row":24,"label":"Salisbury Plain, England","why":"Stonehenge stands on this chalk plain.","type":"location","format":"direct","prompt":"On which plain in southern England is Stonehenge located?"},
   {"row":24,"label":"Isle of Lewis, Scotland","why":"This island is the setting of the Callanish Stones."}
  ],
  [
   {"row":29,"label":"Tipi or teepee","why":"A portable conical frame of poles supports a hide covering.","type":"structure","format":"situational","prompt":"A Plains community moves camp repeatedly. Long poles lean together at the top and a hide covering wraps the cone. Which dwelling is shown?"},
   {"row":29,"label":"Wigwam","why":"A rounded woodland shelter uses a curved frame clad in bark or mats.","type":"structure","format":"direct","prompt":"Which North American woodland dwelling commonly has an oval or domed frame covered with bark?"},
   {"row":29,"label":"Hogan","why":"Diné or Navajo builders traditionally used logs and earth.","type":"structure","format":"direct","prompt":"Which traditional Navajo dwelling uses a timber framework covered with earth in the dry Southwest?"},
   {"row":29,"label":"Trullo","why":"In Alberobello, a conical dry-stone roof rises over a masonry room.","type":"structure","format":"situational","prompt":"A measured drawing from southern Italy shows a square room beneath a conical roof of overlapping stone courses laid without mortar. What is the singular name of the building?"},
   {"row":29,"label":"Yurt or ger","why":"A circular portable dwelling carries wool felt over a timber frame.","type":"structure","format":"direct","prompt":"Which Mongolian dwelling combines a circular wooden lattice with a removable felt covering?"},
   {"row":30,"label":"Clochán","why":"This Irish dry-stone shelter has a corbelled beehive profile.","type":"structure","format":"situational","prompt":"A small shelter in County Kerry has no mortar or timber rafters. Its stone walls continue inward until they close like a beehive. What is it called?"},
   {"row":30,"label":"Igloo","why":"Blocks of compacted snow rise in a spiral to enclose a dome.","type":"structure","format":"direct","prompt":"Which Inuit winter shelter may be constructed by laying cut snow blocks in a rising spiral?"},
   {"row":30,"label":"Nigerian mud hut","why":"The example in the reviewer pairs earthen walls with palm-leaf roofing.","type":"structure","format":"direct","prompt":"Which dwelling in the reviewer’s examples combines mud walls with a palm-leaf roof in West Africa?"},
   {"row":30,"label":"Iraqi mudhif","why":"Bundled reeds form arches covered with woven reed mats in the southern marshes.","type":"structure","format":"situational","prompt":"A survey of a marsh settlement records a communal guesthouse with arched bundles of reeds and split-reed matting. Which building is it?"},
   {"row":30,"label":"Sumatran house","why":"The timber dwelling described here accommodates several families above a livestock pen.","type":"structure","format":"situational","prompt":"A section shows a raised timber house for several families. The space below the palm roof and occupied floor includes a fenced livestock pen at ground level. Which Indonesian example fits?"}
  ],
  [
   {"row":33,"label":"Jericho","why":"Tell es-Sultan preserves successive settlements near an oasis in the Jordan Valley.","type":"structure","format":"direct","prompt":"Which early settlement is also known as Tell es-Sultan?"},
   {"row":34,"label":"Khirokitia","why":"This Cypriot hill settlement has circular stone houses with plastered floors.","type":"structure","format":"situational","prompt":"Excavators on Cyprus find round limestone dwellings of varying diameters clustered on a hillside. Several floors retain plaster. Which village is this?"},
   {"row":36,"label":"Çatalhöyük","why":"Closely packed mudbrick houses in Anatolia had roof access and burials beneath floors.","type":"structure","format":"situational","prompt":"A reconstruction near Konya shows adjoining rectangular houses without streets between them. Roofs provide circulation and some floors cover family burials. Which settlement is represented?"},
   {"row":35,"label":"Lascaux","why":"The French cave preserves Paleolithic paintings and engravings.","type":"structure","format":"direct","prompt":"Which cave in France is renowned for Paleolithic paintings of animals and engraved figures?"},
   {"row":37,"label":"Terra Amata","why":"This site in Nice preserves evidence interpreted as early constructed shelters.","type":"structure","format":"direct","prompt":"Which archaeological site at Nice, France, is associated with traces interpreted as hut foundations?"}
  ],
  [
   {"row":40,"label":"Fertile Crescent","why":"The arc of productive land includes Mesopotamia and the Levant.","type":"location","format":"direct","prompt":"What geographical region extends in an arc from the eastern Mediterranean toward the Tigris and Euphrates?"},
   {"row":40,"label":"Mesopotamia","why":"The Greek roots mesos and potamos refer to land between rivers.","type":"location","format":"direct","prompt":"Which regional name is derived from Greek words meaning “middle” and “river”?"},
   {"row":45,"label":"Chaldea","why":"This name is associated with southern Babylonia.","type":"location","format":"direct","prompt":"Which historical name is associated with the southern Babylonian region of lower Mesopotamia?"},
   {"row":52,"label":"Anatolia","why":"This plateau contains Çatalhöyük near Konya.","type":"location","format":"direct","prompt":"On which plateau did the closely packed mudbrick settlement of Çatalhöyük develop?"}
  ],
  [
   {"row":40,"label":"Ubaid","why":"This prehistoric cultural period preceded the urban growth of Uruk.","type":"date","format":"direct","prompt":"Which prehistoric period in southern Mesopotamia preceded the Uruk period?"},
   {"row":45,"label":"Sumerian","why":"Early city-states built monumental brick temples and developed early cuneiform.","type":"style","format":"direct","prompt":"Which southern Mesopotamian civilization is associated with the earliest writing at Uruk and temple building at Ur?"},
   {"row":58,"label":"Akkadian","why":"Sargon of Akkad brought multiple Sumerian cities under centralized rule.","type":"style","format":"situational","prompt":"A historical map shows independent southern city-states brought under one ruler based at Agade. Which empire did Sargon establish?"},
   {"row":60,"label":"Assyrian","why":"Fortified palaces, interior courts and military reliefs express royal power.","type":"style","format":"situational","prompt":"A royal residence near the Tigris dominates a walled capital. Reliefs record military campaigns and colossal winged guardians protect the gates. Which imperial tradition does this suggest?"},
   {"row":67,"label":"Neo-Babylonian","why":"Nebuchadnezzar II monumentalized Babylon before the Persian conquest.","type":"style","format":"direct","prompt":"Which empire made Babylon its monumental capital under Nebuchadnezzar II?"},
   {"row":79,"label":"Achaemenid Persian","why":"Darius and Xerxes developed the ceremonial terrace of Persepolis.","type":"style","format":"direct","prompt":"Which empire received delegations from its provinces in the great columned halls of Persepolis?"}
  ],
  [
   {"row":41,"label":"Alluvial clay","why":"River sediments provided raw material for making bricks.","type":"materials","format":"situational","prompt":"A Mesopotamian builder lacks building stone but has abundant sediment deposited by annual floods. Which raw material can be molded into regular masonry units?"},
   {"row":49,"label":"Chopped straw","why":"Vegetable fibers helped limit cracking as mudbricks dried.","type":"materials","format":"direct","prompt":"What fibrous ingredient was commonly mixed with wet earth before molding bricks?"},
   {"row":49,"label":"Sun-dried mudbrick","why":"Unfired blocks made up the bulk of many large platforms.","type":"materials","format":"situational","prompt":"A trench through a temple platform reveals a weathered fired facing and a thick core of unfired earthen blocks. Which material accounts for most of its volume?"},
   {"row":49,"label":"Kiln-fired brick","why":"Burning the bricks made an outer skin more resistant to weather.","type":"materials","format":"direct","prompt":"Which masonry unit protected the softer mudbrick core of the Ziggurat of Ur from exposure?"},
   {"row":50,"label":"Polychrome glazed brick","why":"Colored glazes produced durable blue, yellow, green and white surfaces.","type":"materials","format":"situational","prompt":"Fragments from a city gate carry molded animal reliefs and a brilliant glassy blue finish. Which facing material should appear in its reconstruction?"},
   {"row":41,"label":"Limestone","why":"Dressed stone was available for Persian palace platforms and columns.","type":"materials","format":"direct","prompt":"Which stone was extensively dressed for the terraces and columns at Persepolis?"},
   {"row":49,"label":"Timber","why":"Long wooden beams could span between stone columns.","type":"materials","format":"direct","prompt":"Which imported material was particularly valuable for spanning the columned halls of Persian palaces?"},
   {"row":49,"label":"Reeds and rushes","why":"Wetland plants provided bundles and matting.","type":"materials","format":"direct","prompt":"Which local materials could be bundled for a marsh dwelling and split to form woven coverings?"}
  ],
  [
   {"row":48,"label":"Columnar and trabeated","why":"Persian halls carried flat timber roofs on rows of tall columns.","type":"design","format":"situational","prompt":"A ruined audience hall preserves widely spaced stone columns and capitals shaped to cradle beams. What roof system should a reconstruction show?"},
   {"row":48,"label":"Arcuated construction","why":"Arches and vaults permit spans made from small masonry units.","type":"design","format":"direct","prompt":"Which system allowed Assyrian and Babylonian builders to cover openings with curved rings of brick?"},
   {"row":48,"label":"Buttressing","why":"Projecting masonry thickens and braces long wall faces.","type":"design","format":"situational","prompt":"A mudbrick wall is stiffened at intervals by solid vertical projections bonded into the wall. What structural treatment is shown?"},
   {"row":47,"label":"Monumentality","why":"Great scale, mass and formal approaches convey grandeur.","type":"design","format":"direct","prompt":"Which design quality unites the huge temple platforms of Sumer and the elevated palace terraces of Persia despite their different construction?"},
   {"row":42,"label":"Elevation on a platform","why":"Raising the occupied level reduces exposure to inundation.","type":"design","format":"situational","prompt":"A shrine stands on an alluvial plain subject to periodic flooding. Which feature separates its occupied floor from floodwater while making it prominent across the plain?"}
  ],
  [
   {"row":43,"label":"Polytheism","why":"Multiple deities were worshipped, often with a patron for each city.","type":"style","format":"direct","prompt":"What religious system allowed Ur to honor Nanna and Babylon to honor Marduk within a larger pantheon?"},
   {"row":43,"label":"Dualism","why":"The opposition between good and evil is important in ancient Persian religious thought.","type":"style","format":"direct","prompt":"Which concept is reflected in the ancient Persian opposition of good and evil?"},
   {"row":43,"label":"Tutelary worship","why":"A patron deity protects an individual community.","type":"style","format":"situational","prompt":"A city maintains a principal sanctuary for the deity believed to guard its inhabitants. Which aspect of worship explains this special relationship?"},
   {"row":43,"label":"Monotheism","why":"Belief in one god differs from a pantheon of city gods."}
  ],
  [
   {"row":44,"label":"Military authority","why":"Assyrian campaign reliefs and fortified residences assert royal command.","type":"function","format":"situational","prompt":"An audience approaches through fortified gates and reads continuous reliefs of royal victories. What political message does this sequence communicate?"},
   {"row":51,"label":"Mining","why":"The uplands provided mineral resources.","type":"function","format":"direct","prompt":"Which economic activity is associated with the uphill region in the reviewer’s division of the Near Eastern economy?"},
   {"row":51,"label":"Agriculture","why":"The downhill alluvial plains supported irrigated crops.","type":"function","format":"situational","prompt":"A trade route descends from mineral-rich hills into irrigated lowland fields. Which activity is the economic counterpart to mining in this model?"},
   {"row":40,"label":"Deforestation","why":"Removing tree cover can accelerate erosion and land degradation.","type":"function","format":"direct","prompt":"Which land-use change removes woodland cover and can contribute to erosion and desertification?"}
  ],
  [
   {"row":52,"label":"Megaron","why":"The hall is approached through its short end, often through a porch.","type":"structure","format":"direct","prompt":"Which rectangular hall is entered at the end of its long axis through a porch?"},
   {"row":52,"label":"Portico","why":"Columns support a roof over an entrance space.","type":"design","format":"situational","prompt":"A reconstruction of a megaron requires a sheltered transition before the main doorway. The roof projects over a row of columns open to the approach. Which element is this?"},
   {"row":52,"label":"Tell","why":"Repeated occupation over decayed mudbrick buildings creates a settlement mound.","type":"structure","format":"situational","prompt":"A section through a hill reveals successive floors separated by collapsed house walls. What archaeological landform has accumulated here?"},
   {"row":53,"label":"Ziggurat","why":"A stepped sacred tower elevates the city god’s shrine.","type":"structure","format":"direct","prompt":"What Mesopotamian structure is called a holy mountain and carries a sanctuary above a series of receding platforms?"}
  ],
  [
   {"row":53,"label":"Archaic single platform","why":"One raised rectangular mass supports the upper temple at Warka.","type":"design","format":"direct","prompt":"Which early ziggurat form is exemplified by the raised platform of the White Temple?"},
   {"row":53,"label":"Multistage rectangular tower","why":"Successive rectangular platforms recede as they rise.","type":"design","format":"situational","prompt":"A plan shows three nested rectangles of unequal length and width. Stairs ascend from terrace to terrace toward a shrine. Which classification best fits the remains?"},
   {"row":53,"label":"Seven-stage square tower","why":"A square base and seven superimposed levels distinguish this classification.","type":"design","format":"direct","prompt":"Which ziggurat class combines equal base dimensions with seven successive stages?"},
   {"row":53,"label":"Smooth-sided pyramid","why":"Continuous inclined faces meet at an apex."}
  ],
  [
   {"row":56,"label":"Great Ziggurat of Ur","why":"Ur-Nammu’s complex at Tell el-Muqayyar was dedicated to Nanna.","type":"structure","format":"situational","prompt":"At Tell el-Muqayyar, three great stairways converge at the first terrace of a mudbrick monument. Which structure formed the focus of the moon god’s precinct?"},
   {"row":76,"label":"White Temple at Warka","why":"A whitewashed temple crowns the Anu platform at Uruk.","type":"structure","format":"direct","prompt":"Which Sumerian shrine is known for its pale surface on a high platform at ancient Uruk?"},
   {"row":72,"label":"Etemenanki","why":"Babylon’s tower of Marduk is associated with the Tower of Babel tradition.","type":"structure","format":"direct","prompt":"Which sanctuary tower in Babylon is frequently proposed as a historical model for the biblical Tower of Babel?"},
   {"row":75,"label":"Birs Nimrud","why":"The ruined ziggurat at Borsippa belonged to the sanctuary of Nabu.","type":"structure","format":"situational","prompt":"An excavation southwest of Babylon identifies the sanctuary of the god of scribes. Which ruined tower at Borsippa belongs to this precinct?"},
   {"row":77,"label":"Chogha Zanbil","why":"The Elamite complex of Untash-Napirisha survives in Iran.","type":"structure","format":"direct","prompt":"Which Iranian ziggurat, also spelled Tchoga Zanbil, was built by an Elamite king around 1250 BCE?"}
  ],
  [
   {"row":56,"label":"Nanna","why":"The moon god, also called Sin, was the patron of Ur.","type":"dedication","format":"direct","prompt":"To which deity did Ur-Nammu dedicate the great stepped sanctuary at Ur?"},
   {"row":76,"label":"Anu","why":"The sky god is associated with the White Temple precinct.","type":"dedication","format":"direct","prompt":"Whose precinct at Warka contained the elevated White Temple?"},
   {"row":69,"label":"Marduk","why":"Babylon’s principal god was honored in the New Year festival.","type":"dedication","format":"direct","prompt":"Which city god was honored by the tower of Etemenanki and Babylon’s New Year celebrations?"},
   {"row":75,"label":"Nabu","why":"The deity of writing and wisdom was worshipped at Borsippa.","type":"dedication","format":"direct","prompt":"Which god of scribes was the principal deity of Borsippa?"},
   {"row":77,"label":"Inshushinak","why":"This patron deity of Susa was honored at Chogha Zanbil.","type":"dedication","format":"direct","prompt":"Which patron god of Susa shared the dedication of the great Elamite ziggurat at Chogha Zanbil?"},
   {"row":74,"label":"Ishtar","why":"The goddess of love and war gave her name to Babylon’s ceremonial gateway.","type":"dedication","format":"direct","prompt":"Which goddess was honored by the blue-glazed ceremonial gate on Babylon’s Processional Way?"},
   {"row":57,"label":"Ea","why":"The Mesopotamian god of wisdom defeats Apsu in the creation narrative.","type":"person","format":"direct","prompt":"In the myth associated with the painted terraces in the reviewer, who overcomes Apsu?"},
   {"row":57,"label":"Apsu","why":"This figure personifies primordial fresh water."}
  ],
  [
   {"row":57,"label":"White","why":"The reviewer assigns white to Apsu on the western terrace.","type":"facts","format":"direct","prompt":"In the painted-terrace color scheme in the notes, which color represents Apsu?"},
   {"row":57,"label":"Black","why":"The middle terrace is associated with Ea.","type":"facts","format":"direct","prompt":"Which color identifies Ea in the reviewer’s painted-terrace scheme?"},
   {"row":57,"label":"Red","why":"Red denotes sun-heated air in this scheme.","type":"facts","format":"direct","prompt":"Which terrace color is associated with sunburnt air in the HOA notes?"},
   {"row":57,"label":"Blue","why":"Blue represents the heavens on the topmost terrace.","type":"facts","format":"direct","prompt":"In the symbolic scheme in the notes, which color crowns the terraces to represent the heavens?"}
  ],
  [
   {"row":51,"label":"Corners toward the cardinal points","why":"The diagonals of the square run north–south and east–west.","type":"design","format":"situational","prompt":"A survey of a square ziggurat shows its diagonals running north–south and east–west. How is the base oriented?"},
   {"row":51,"label":"Faces toward the cardinal points","why":"The faces, rather than the corners, mark the principal directions at Giza."},
   {"row":51,"label":"Entrance toward midsummer sunrise","why":"The sunrise at the summer solstice is offset from due east."},
   {"row":51,"label":"Axis determined by the riverbank","why":"A relationship with the river would require a survey of its course."}
  ],
  [
   {"row":56,"label":"Elevated sanctuary","why":"A temple on the summit symbolically housed the city’s patron god.","type":"function","format":"situational","prompt":"A reconstruction at Ur shows a royal coffin on the highest stage. What should occupy this position to express the tower’s religious purpose?"},
   {"row":68,"label":"Palace compound","why":"Royal residence and administration centered on this precinct.","type":"function","format":"direct","prompt":"Which of the two principal compounds in the Babylonian riverfront scheme accommodated the royal household?"},
   {"row":68,"label":"Ziggurat compound","why":"A temple tower was the focus of this sacred district.","type":"function","format":"direct","prompt":"Which riverfront precinct in the Babylonian scheme organized activity around a sacred tower?"},
   {"row":73,"label":"Irrigated terraces","why":"The garden tradition describes water being lifted to planted levels.","type":"function","format":"situational","prompt":"A model of the legendary summer palace shows chain pumps lifting water above the river. What feature would this system supply?"}
  ],
  [
   {"row":56,"label":"Ur-Nammu","why":"This founder of the Third Dynasty of Ur began the great ziggurat.","type":"patron","format":"direct","prompt":"Which Sumerian king initiated the monumental temple tower at Ur around 2100 BCE?"},
   {"row":58,"label":"Sargon of Akkad","why":"He unified Sumerian city-states under Akkadian kingship.","type":"person","format":"direct","prompt":"Which ruler established the Akkadian empire centuries before the construction of Dur-Sharrukin?"},
   {"row":61,"label":"Sargon II","why":"This Assyrian king built Dur-Sharrukin at Khorsabad.","type":"patron","format":"direct","prompt":"Which Neo-Assyrian ruler commissioned the walled capital known as Dur-Sharrukin?"},
   {"row":71,"label":"Hammurabi","why":"The Babylonian law collection is conventionally divided into 282 provisions.","type":"person","format":"direct","prompt":"Which Babylonian king is associated with the collection of 282 laws carved on a dark stone stele?"},
   {"row":74,"label":"Nebuchadnezzar II","why":"His building program embellished the Ishtar Gate and Processional Way.","type":"patron","format":"direct","prompt":"Which Neo-Babylonian king rebuilt the ceremonial approach to Babylon and is traditionally credited with the Hanging Gardens?"},
   {"row":77,"label":"Untash-Napirisha","why":"This Elamite ruler founded the sacred city of Dur-Untash.","type":"patron","format":"direct","prompt":"Who commissioned the great ziggurat at Chogha Zanbil in Elam?"}
  ],
  [
   {"row":61,"label":"Palace of Sargon at Khorsabad","why":"Dur-Sharrukin combined royal courts, temples and service areas inside fortified walls.","type":"structure","format":"situational","prompt":"An Assyrian capital has a nearly square enclosure and a raised citadel. Human-headed winged bulls flank passages into a vast complex of courts, residences and temples. Which palace is shown?"},
   {"row":73,"label":"Hanging Gardens of Babylon","why":"Tradition links the terraced wonder with Amytis of Media. Its location remains uncertain.","type":"structure","format":"direct","prompt":"Which Babylonian landmark, counted among the ancient wonders, is traditionally said to have recalled the green hills of Media for Queen Amytis?"},
   {"row":74,"label":"Ishtar Gate","why":"Reliefs of bulls and dragons rise against brilliant glazed brickwork.","type":"structure","format":"situational","prompt":"Festival traffic enters Babylon between towers faced with blue bricks. Alternating rows of bulls and dragons stand in relief. Which landmark marks the entry?"},
   {"row":74,"label":"Processional Way","why":"This ceremonial road passed through the Ishtar Gate.","type":"structure","format":"direct","prompt":"Which ceremonial route carried festival processions past lion reliefs and through Babylon’s great glazed gate?"}
  ],
  [
   {"row":62,"label":"Seraglio","why":"The palace proper included royal apartments and reception courts.","type":"function","format":"direct","prompt":"Which division of the Assyrian palace contained the king’s apartments and reception courts in the reviewer’s classification?"},
   {"row":62,"label":"Harem","why":"Private domestic apartments accommodated the royal family.","type":"function","format":"situational","prompt":"A reconstructed palace separates family apartments from the courts where the king received visitors. Which division should be screened from formal circulation?"},
   {"row":62,"label":"Khan","why":"The notes use this name for service chambers and relate it to a travelers’ inn.","type":"function","format":"direct","prompt":"Which term in the three-part palace classification denotes the service quarters and also names an inn for travelers?"},
   {"row":62,"label":"Treasury","why":"This is dedicated to the custody of wealth and tribute."}
  ],
  [
   {"row":64,"label":"Terracotta pipes","why":"Hollow fired-clay conduits could conduct air through thick walls.","type":"design","format":"situational","prompt":"A palace wall contains a series of hollow fired-clay tubes communicating with an interior room. Which feature does the reviewer’s account of Assyrian ventilation describe?"},
   {"row":64,"label":"Battlemented cresting","why":"Alternating raised and recessed portions give the wall a crenellated silhouette.","type":"design","format":"direct","prompt":"What feature gives the parapet of an Assyrian fortification its characteristic alternating silhouette?"},
   {"row":65,"label":"Low relief","why":"Figures project slightly from the background of a carved panel.","type":"design","format":"direct","prompt":"Which sculptural treatment allowed a continuous narrative of royal exploits to run across stone wall panels?"},
   {"row":64,"label":"Glazed brickwork","why":"Glazed bricks provide a colored and weather-resistant facing."}
  ],
  [
   {"row":65,"label":"Lamassu","why":"A human-headed winged guardian often has five legs to read as stationary from the front and walking from the side.","type":"design","format":"situational","prompt":"At a palace portal a winged bull stands firmly on two forelegs when approached head-on. Passing alongside, the visitor sees four legs in motion. Which protective figure uses this five-legged device?"},
   {"row":65,"label":"Androsphinx","why":"A royal human head crowns a lion body at Giza."},
   {"row":65,"label":"Criosphinx","why":"The head of a ram identifies the guardian associated with Amun."},
   {"row":65,"label":"Hieracosphinx","why":"The falcon head associates this lion-bodied figure with Horus."}
  ],
  [
   {"row":55,"label":"Cuneiform","why":"Wedge-shaped impressions were made with a stylus in clay.","type":"style","format":"direct","prompt":"Which writing system takes its name from the wedge-shaped impressions found on Mesopotamian tablets?"},
   {"row":71,"label":"Stele","why":"An upright slab carries a carved record such as Hammurabi’s laws.","type":"style","format":"situational","prompt":"A museum is cataloguing the upright stone monument bearing a relief above columns of Babylonian laws. What is the form of the monument?"},
   {"row":55,"label":"Hieroglyphs","why":"Egyptian signs can represent sounds as well as objects and ideas."},
   {"row":55,"label":"Cylinder seal","why":"Rolling a carved cylinder over clay creates a repeated impression."}
  ],
  [
   {"row":79,"label":"Persepolis","why":"The Achaemenid ceremonial platform lies near Shiraz in Iran.","type":"location","format":"direct","prompt":"Where did Darius I establish the vast ceremonial terrace later enlarged by Xerxes I?"},
   {"row":81,"label":"Naqsh-e Rostam","why":"Four Achaemenid royal tombs have cross-shaped façades high in the cliff.","type":"location","format":"situational","prompt":"Near Persepolis a surveyor records four enormous crosses cut high into a cliff. The central register of each resembles a columned palace façade. Which necropolis is this?"},
   {"row":61,"label":"Khorsabad","why":"Dur-Sharrukin is the Assyrian capital at this Iraqi site."},
   {"row":60,"label":"Ashur","why":"The city on the Tigris gave Assyria its name.","type":"location","format":"direct","prompt":"Which city on the Tigris gave its name to the Assyrian realm and served as an early capital?"}
  ],
  [
   {"row":80,"label":"Apadana","why":"The great audience hall had 72 columns in its hall and porticoes.","type":"structure","format":"situational","prompt":"Delegations ascend relief-lined stairs to present tribute to the Persian king. The reconstruction includes 72 tall columns distributed across the central hall and three porticoes. Which building is shown?"},
   {"row":80,"label":"Throne Hall","why":"The Hall of a Hundred Columns has a ten-by-ten array of supports.","type":"structure","format":"direct","prompt":"What is the other name of the Hall of a Hundred Columns at Persepolis?"},
   {"row":80,"label":"Palace of Darius","why":"The Tachara was a richly decorated private royal residence.","type":"structure","format":"direct","prompt":"Which smaller residence on the terrace, also known as the Tachara, belonged to the founder of Persepolis?"},
   {"row":80,"label":"Palace of Xerxes","why":"The Hadish was the residence of Darius’s successor.","type":"structure","format":"direct","prompt":"Which royal residence at Persepolis is known as the Hadish?"},
   {"row":80,"label":"Council Hall","why":"This intermediary building is associated with the king and his advisers.","type":"structure","format":"situational","prompt":"A palace guide must distinguish the meeting place for advisers and dignitaries from the large audience halls and private apartments. Which building fits this purpose?"},
   {"row":80,"label":"Harem of Xerxes","why":"This residential complex is associated with the royal women and household.","type":"structure","format":"direct","prompt":"Which part of Persepolis is traditionally identified as the living quarters of the royal women?"},
   {"row":80,"label":"Treasury","why":"Tablets from this complex document rations and payments.","type":"structure","format":"situational","prompt":"Excavators recover administrative records of payments in a large secure complex once used to store imperial wealth. Which building at Persepolis are they examining?"},
   {"row":80,"label":"Gate of All Nations","why":"Xerxes built this monumental entrance guarded by colossal bulls.","type":"structure","format":"direct","prompt":"What other name is given to the Gate of Xerxes through which delegations entered the terrace?"},
   {"row":80,"label":"Tomb of Artaxerxes","why":"Royal rock-cut tombs overlook the terrace from the mountain behind it.","type":"structure","format":"direct","prompt":"Which monument on the mountain directly behind the Persepolis terrace belongs to the royal funerary program?"}
  ],
  [
   {"row":79,"label":"Darius I","why":"He began the palace platform near Shiraz and the Apadana.","type":"patron","format":"direct","prompt":"Which Achaemenid ruler initiated the construction of Persepolis?"},
   {"row":79,"label":"Xerxes I","why":"He continued his father’s works and built the Gate of All Nations.","type":"patron","format":"direct","prompt":"Who enlarged the Persian royal terrace and commissioned its monumental entrance guarded by bulls?"},
   {"row":81,"label":"Artaxerxes I","why":"His tomb is traditionally identified among the four at Naqsh-e Rostam."},
   {"row":81,"label":"Darius II","why":"The fourth royal tomb at Naqsh-e Rostam is generally assigned to him."}
  ],
  [
   {"row":84,"label":"Nile","why":"Egyptian farming and river transport depended on the Nile.","type":"location","format":"direct","prompt":"Which river supported the civilization associated with Giza, Karnak and hieroglyphic writing?"},
   {"row":84,"label":"Indus","why":"Harappan cities flourished in modern Pakistan and northwestern India.","type":"location","format":"situational","prompt":"A regional map groups cities with grid plans, seals and covered brick drains across Pakistan and northwest India. Which river system gives this civilization its name?"},
   {"row":84,"label":"Huang He","why":"The Yellow River basin is associated with early Chinese bronze cultures.","type":"location","format":"direct","prompt":"Which river valley is associated with the Shang dynasty, oracle bones and early Chinese bronze production?"},
   {"row":84,"label":"Tigris and Euphrates","why":"These twin rivers define Mesopotamia.","type":"location","format":"direct","prompt":"Which pair of rivers supported the urban cultures of Sumer, Akkad, Babylon and Assyria?"}
  ],
  [
   {"row":83,"label":"Granary","why":"Multiple storage rooms or silos protected harvested grain.","type":"structure","format":"direct","prompt":"What is the traditional functional identification of the multiroom storage buildings associated with cereal cultivation at Harappan sites?"},
   {"row":85,"label":"Reservoir","why":"Dholavira collected runoff and retained water for dry periods.","type":"structure","format":"situational","prompt":"A dry settlement intercepts seasonal flows and channels the water into large lined basins for later use. Which hydraulic element performs the storage function?"},
   {"row":85,"label":"Culvert","why":"A covered conduit carries water beneath a crossing.","type":"design","format":"situational","prompt":"At a street intersection a watercourse must continue under the roadway without interrupting traffic. What is the crossing structure called?"},
   {"row":85,"label":"Soak pit","why":"A permeable pit allows wastewater to seep into the ground.","type":"design","format":"direct","prompt":"Which drainage feature disposes of water by infiltration into the surrounding soil?"},
   {"row":85,"label":"Settling tank","why":"Slower flow allows suspended solids to collect before discharge.","type":"design","format":"situational","prompt":"Household wastewater first enters a chamber where heavy particles drop out before the liquid reaches the street drain. Which device is shown?"},
   {"row":85,"label":"Covered drain","why":"Removable slabs protect the channel while allowing maintenance.","type":"design","format":"direct","prompt":"Which Harappan street feature conveyed wastewater in a channel beneath removable paving slabs?"},
   {"row":85,"label":"Raised brick platform","why":"An elevated base protects occupied spaces from floodwater.","type":"design","format":"situational","prompt":"A flood-prone neighborhood is rebuilt on a continuous mass of masonry above earlier street level. Which flood protection measure is evident?"}
  ],
  [
   {"row":86,"label":"Citadel","why":"This is the elevated precinct in the conventional two-part Indus city model.","type":"design","format":"direct","prompt":"What is the elevated urban precinct contrasted with the Lower Town in a typical Harappan plan?"},
   {"row":86,"label":"Lower Town","why":"The larger residential district lay below the raised precinct.","type":"design","format":"direct","prompt":"Which part of the conventional Indus city accommodated much of the residential street network below the citadel?"},
   {"row":86,"label":"Orthogonal grid","why":"North–south and east–west streets intersect approximately at right angles.","type":"design","format":"situational","prompt":"A field plan shows parallel streets crossed by another set at right angles, dividing houses into regular blocks. Which planning principle is evident?"},
   {"row":86,"label":"Defensive enclosure","why":"Massive walls surround and define the settlement perimeter.","type":"design","format":"direct","prompt":"What urban element is represented by a continuous mudbrick perimeter interrupted by controlled gateways?"}
  ],
  [
   {"row":87,"label":"Mohenjo-daro","why":"The Great Bath occupies the raised precinct of this southern Indus city.","type":"location","format":"situational","prompt":"A stepped pool lined with baked brick and sealed with bitumen occupies a raised precinct in Sindh. Which settlement contains this Great Bath?"},
   {"row":88,"label":"Harappa","why":"Excavations here gave the Harappan civilization its name.","type":"location","format":"direct","prompt":"Which early excavation site supplied the alternative name for the Indus Valley civilization?"},
   {"row":85,"label":"Dholavira","why":"Reservoirs and channels captured scarce seasonal water.","type":"location","format":"direct","prompt":"Which Harappan settlement in Gujarat is particularly known for its extensive rainwater storage system?"},
   {"row":89,"label":"Rakhigarhi","why":"This large Harappan settlement lies in Haryana, India.","type":"location","format":"direct","prompt":"Which major Harappan settlement is located in Haryana, India?"},
   {"row":89,"label":"Ganweriwala","why":"This large site lies in the Cholistan Desert of Pakistan.","type":"location","format":"direct","prompt":"Which major Harappan settlement lies in Cholistan along the former Hakra river system?"}
  ],
  [
   {"row":87,"label":"Bitumen","why":"A water-resistant layer helped seal the Great Bath.","type":"materials","format":"situational","prompt":"A section through the Great Bath shows a dark, continuous layer behind the brick lining. Which material prevented seepage?"},
   {"row":87,"label":"Baked brick","why":"Durable fired units formed the pool lining.","type":"materials","format":"direct","prompt":"Which masonry units formed the carefully laid lining of the Great Bath?"},
   {"row":87,"label":"Gypsum mortar","why":"A mineral binder joined the brickwork."},
   {"row":87,"label":"Timber","why":"Wood served as a spanning or framing material."}
  ],
  [
   {"row":91,"label":"Hernán Cortés","why":"His forces and Indigenous allies took Tenochtitlan in 1521.","type":"person","format":"direct","prompt":"Which Spanish commander led the campaign that ended Aztec rule in Tenochtitlan?"},
   {"row":91,"label":"Francisco Pizarro","why":"His expedition captured Atahualpa and entered Cusco in 1533.","type":"person","format":"direct","prompt":"Who led the Spanish conquest of the Inca heartland?"},
   {"row":102,"label":"Pachacuti","why":"This Inca ruler expanded the empire and is associated with Machu Picchu.","type":"person","format":"direct","prompt":"To which 15th-century ruler is the royal estate of Machu Picchu usually attributed?"},
   {"row":98,"label":"Jasaw Chan K’awiil I","why":"His tomb lies in Temple I at Tikal.","type":"person","format":"direct","prompt":"Whose burial was enclosed by the Temple of the Great Jaguar at Tikal?"}
  ],
  [
   {"row":93,"label":"Olmec","why":"La Venta and colossal basalt heads characterize this Gulf Coast culture.","type":"style","format":"situational","prompt":"A ceremonial center in southern Mexico contains an early earthen pyramid and monumental basalt heads wearing helmets. Which culture produced them?"},
   {"row":94,"label":"Maya","why":"Tikal, Palenque, Copán and Chichén Itzá belong to this cultural tradition.","type":"style","format":"direct","prompt":"Which civilization developed a glyphic writing system, calendrical astronomy and a mathematical sign for zero in cities including Palenque and Copán?"},
   {"row":99,"label":"Aztec","why":"The Mexica established Tenochtitlan on Lake Texcoco.","type":"style","format":"direct","prompt":"Which empire ruled from an island capital in the Basin of Mexico until 1521?"},
   {"row":102,"label":"Inca","why":"Their Andean territory extended through modern Peru, Ecuador, Bolivia and Chile.","type":"style","format":"situational","prompt":"An imperial road network connects high-altitude settlements across the Andes. Agricultural terraces and tightly fitted masonry accommodate steep slopes. Which civilization built this network?"},
   {"row":99,"label":"Toltec","why":"The culture centered on Tula preceded the rise of the Aztec capital.","type":"style","format":"direct","prompt":"Which earlier civilization centered on Tula influenced the later Aztecs?"}
  ],
  [
   {"row":93,"label":"La Venta","why":"The Olmec ceremonial center includes a major earthen pyramid.","type":"structure","format":"direct","prompt":"Which early Gulf Coast ceremonial center in Tabasco contains the Great Pyramid associated with the Olmecs?"},
   {"row":95,"label":"El Castillo","why":"The Temple of Kukulcán stands at Chichén Itzá.","type":"structure","format":"situational","prompt":"Near the equinox, triangles of light and shadow appear to join a carved serpent head at the base of a stair in Yucatán. Which pyramid creates this effect?"},
   {"row":97,"label":"Pyramid of the Sun","why":"This roughly 65 m stepped mass at Teotihuacán stands above a cave or tunnel.","type":"structure","format":"direct","prompt":"Which great pyramid at Teotihuacán rises about 65 meters above a subterranean passage?"},
   {"row":98,"label":"Temple of the Great Jaguar","why":"Tikal Temple I is a Classic Maya funerary pyramid in Guatemala.","type":"structure","format":"situational","prompt":"A steep stair climbs nine terraces to a high shrine. A royal burial lies below, and the building faces the Great Plaza at Tikal. Which monument is it?"},
   {"row":101,"label":"Templo Mayor","why":"Twin summit shrines honored Huitzilopochtli and Tlaloc.","type":"structure","format":"situational","prompt":"An excavation in Mexico City reveals successive temple shells built over one another and two parallel stairs leading to separate sanctuaries. What was the main temple of this precinct?"},
   {"row":96,"label":"Pyramid of the Moon","why":"It terminates the northern end of Teotihuacán’s principal avenue.","type":"structure","format":"direct","prompt":"Which pyramid closes the northern vista of the Avenue of the Dead?"},
   {"row":96,"label":"Temple of the Feathered Serpent at Teotihuacán","why":"Its sculpted façades form part of the Ciudadela.","type":"structure","format":"direct","prompt":"Which sanctuary within the Ciudadela has projecting sculptured serpent heads on its stepped façades?"}
  ],
  [
   {"row":96,"label":"Teotihuacán","why":"The City of the Gods contains the pyramids of the Sun and Moon.","type":"location","format":"direct","prompt":"Which pre-Columbian city organized its great pyramids around the Avenue of the Dead?"},
   {"row":100,"label":"Tenochtitlan","why":"Canals and causeways connected this lake capital to the mainland.","type":"location","format":"situational","prompt":"A reconstruction beneath present-day Mexico City shows causeways crossing Lake Texcoco to an island with a central double temple. Which capital is represented?"},
   {"row":103,"label":"Machu Picchu","why":"This Inca estate combines terraces, sacred buildings and precise stonework.","type":"location","format":"direct","prompt":"Which 15th-century estate stands on an Andean ridge above the Urubamba Valley in Peru?"},
   {"row":95,"label":"Chichén Itzá","why":"El Castillo dominates this site on the Yucatán Peninsula.","type":"location","format":"direct","prompt":"Which Maya city contains the pyramid dedicated to Kukulcán and the Great Ball Court?"},
   {"row":98,"label":"Tikal","why":"This Guatemalan city is home to Temple I and Temple II.","type":"location","format":"direct","prompt":"Which Classic Maya city in Guatemala has the Temple of the Great Jaguar on its Great Plaza?"},
   {"row":94,"label":"Palenque","why":"The Temple of the Inscriptions is located here in Chiapas."},
   {"row":94,"label":"Copán","why":"This Maya city in Honduras is known for the Hieroglyphic Stairway."}
  ],
  [
   {"row":100,"label":"Chinampas","why":"Raised cultivated plots were separated by water channels.","type":"design","format":"situational","prompt":"A lake community builds up narrow planting beds with sediment and organic matter, leaving canals for access. Which agricultural system is illustrated?"},
   {"row":100,"label":"Causeways","why":"Raised routes linked the island capital to the mainland.","type":"design","format":"direct","prompt":"What enabled pedestrians to cross long stretches of Lake Texcoco between the island capital and the shore?"},
   {"row":100,"label":"Canals","why":"Waterways provided canoe access between urban districts.","type":"design","format":"direct","prompt":"Which part of the Aztec transport network carried goods by canoe within the city?"},
   {"row":103,"label":"Terraces","why":"Stepped retaining walls form level areas on steep slopes.","type":"design","format":"situational","prompt":"A section through an Andean estate shows a sequence of retaining walls supporting cultivated strips at different elevations. Which feature stabilizes and extends usable ground?"}
  ],
  [
   {"row":95,"label":"Kukulcán","why":"The feathered serpent is honored at El Castillo.","type":"dedication","format":"direct","prompt":"To which Maya deity was El Castillo at Chichén Itzá dedicated?"},
   {"row":101,"label":"Tlaloc","why":"The rain deity shared the summit of the Templo Mayor.","type":"dedication","format":"direct","prompt":"Which rain god shared the Aztec main temple with the god of war?"},
   {"row":101,"label":"Huitzilopochtli","why":"The Mexica patron associated with war and the sun shared the double shrine.","type":"dedication","format":"direct","prompt":"Which patron deity of the Mexica occupied the other summit shrine beside Tlaloc?"},
   {"row":102,"label":"Inti","why":"The solar deity occupied a central place in Inca state worship.","type":"dedication","format":"direct","prompt":"Which solar deity was central to Inca state religion?"}
  ],
  [
   {"row":91,"label":"Epidemic disease","why":"Smallpox, measles and influenza spread during the contact period.","type":"facts","format":"situational","prompt":"A population study finds severe mortality even in communities that had yet to encounter invading armies. Which factor helps explain this pattern after European contact?"},
   {"row":91,"label":"Military conquest","why":"Spanish-led forces and their allies overthrew the imperial governments."},
   {"row":91,"label":"Crop specialization","why":"Concentrating on particular crops changes production and exchange."},
   {"row":91,"label":"Urban relocation","why":"Transferring settlements changes their distribution across a region."}
  ],
  [
   {"row":106,"label":"Nile floodplain","why":"Annual inundation renewed farmland along Egypt’s chief transport corridor.","type":"facts","format":"situational","prompt":"A map shows a narrow band of fertile farmland and settlements connected by boat through a desert region. Which feature explains both agricultural wealth and communication?"},
   {"row":106,"label":"Western Desert","why":"The desert borders the cultivated valley to the west."},
   {"row":106,"label":"Eastern Desert","why":"Routes through this region connected the Nile to the Red Sea."},
   {"row":106,"label":"Sinai Peninsula","why":"This land bridge links northeast Africa to Asia."}
  ],
  [
   {"row":107,"label":"Limited wall openings","why":"Small or infrequent openings reduce the entry of hot air, dust and direct sun.","type":"design","format":"situational","prompt":"A temple interior remains dim despite a long exposed façade facing windblown sand. Which design decision best accounts for the dimness and reduced dust entry?"},
   {"row":117,"label":"Flat roof","why":"Low rainfall made nearly level roofs practical.","type":"design","format":"direct","prompt":"Which design feature made use of low rainfall to provide an additional outdoor activity area on top of an Egyptian house?"},
   {"row":119,"label":"Battered wall","why":"A wall narrows toward the top as its outside face inclines inward.","type":"design","format":"situational","prompt":"A temple elevation appears vertical at first glance, but the section shows a broad foot and an inclined exterior face. What term describes this profile?"},
   {"row":116,"label":"Massiveness","why":"Broad unbroken planes and heavy masonry convey solidity and permanence.","type":"design","format":"direct","prompt":"Which quality of Egyptian monumental design is emphasized by enormous solid walls, simple outlines and deep reveals?"},
   {"row":117,"label":"Post-and-lintel construction","why":"Stone columns carry horizontal architraves across short spans.","type":"design","format":"situational","prompt":"Numerous massive columns stand close together inside a roofed Egyptian hall. Flat stone beams bridge the gaps and carry slabs above. What method explains the close spacing?"}
  ],
  [
   {"row":108,"label":"Belief in an afterlife","why":"Body preservation, offerings and durable tombs supported continued existence.","type":"style","format":"situational","prompt":"A family provides a stone coffin, food, furniture and a permanent offering place beside a sealed burial. Which belief explains these provisions as a whole?"},
   {"row":109,"label":"Monarchy","why":"A pharaoh held sovereign authority, often passing it to a royal heir.","type":"style","format":"direct","prompt":"What political system united civil and sacred authority in a ruler who normally passed power within the royal family?"},
   {"row":108,"label":"Polytheism","why":"Worship of many gods was widespread in ancient Egypt.","type":"style","format":"direct","prompt":"What term describes the simultaneous worship of Osiris, Isis, Horus and many other deities?"},
   {"row":108,"label":"Divine kingship","why":"The ruler occupied a religious as well as political office.","type":"style","format":"direct","prompt":"Which idea explains why an Egyptian ruler could be depicted as a god while also exercising political authority?"}
  ],
  [
   {"row":108,"label":"Amun-Ra","why":"The Theban Amun was joined with the solar god Ra.","type":"person","format":"direct","prompt":"Which composite deity was the chief recipient of worship in the great central precinct at Karnak?"},
   {"row":108,"label":"Ra","why":"The sun god traveled across the sky in a solar bark.","type":"person","format":"direct","prompt":"Which solar god, also spelled Re, was combined with Amun in the principal cult at Karnak?"},
   {"row":108,"label":"Atum","why":"In the Heliopolitan creation account he emerged from the primordial waters.","type":"person","format":"direct","prompt":"Who emerged from the primeval waters at Heliopolis and fathered Shu and Tefnut?"},
   {"row":108,"label":"Osiris","why":"The ruler of the dead symbolizes resurrection and renewal.","type":"person","format":"direct","prompt":"Which god of the dead was identified with the deceased pharaoh and shown as a wrapped figure with crook and flail?"},
   {"row":108,"label":"Isis","why":"She is the wife of Osiris and mother of Horus.","type":"person","format":"direct","prompt":"Which goddess, mother of Horus, was the principal deity of Philae?"},
   {"row":108,"label":"Horus","why":"The falcon signifies the sky god and divine kingship.","type":"person","format":"situational","prompt":"A relief shows a falcon-headed son of Isis defending his claim to the throne against his uncle. Which god is represented?"},
   {"row":108,"label":"Seth","why":"Also called Set, he is the adversary of Horus.","type":"person","format":"direct","prompt":"Which brother of Osiris contends with Horus in the battle scenes at Edfu?"},
   {"row":108,"label":"Thoth","why":"The ibis-headed deity is associated with wisdom, writing and reckoning.","type":"person","format":"direct","prompt":"Which god of writing and wisdom is commonly shown with the head of an ibis?"},
   {"row":108,"label":"Anubis","why":"The jackal-headed god is closely associated with embalming.","type":"person","format":"situational","prompt":"An embalming scene shows a jackal-headed figure bending over a mummy. Which deity should be identified in the caption?"},
   {"row":108,"label":"Ptah","why":"The Memphite creator was the patron of craftsmen.","type":"person","format":"direct","prompt":"Which god of Memphis served as patron of craftsmen and builders?"},
   {"row":108,"label":"Serapis","why":"This Greco-Egyptian deity was associated with Osiris and the Apis bull.","type":"person","format":"direct","prompt":"To whom was the great Serapeum at Alexandria dedicated?"}
  ],
  [
   {"row":109,"label":"Pharaoh","why":"The king headed the state and its religious hierarchy.","type":"person","format":"direct","prompt":"Who stood at the peak of the Egyptian social hierarchy and embodied divine kingship?"},
   {"row":109,"label":"Vizier","why":"The king’s senior administrative official oversaw government.","type":"person","format":"direct","prompt":"Which office was held by the highest-ranking administrator serving directly under the pharaoh?"},
   {"row":109,"label":"Chancellor","why":"The reviewer assigns royal treasuries, granaries and census supervision to this office.","type":"person","format":"situational","prompt":"A court record assigns one official oversight of royal stores, treasury accounts and the census. Which office matches this portfolio in the reviewer?"},
   {"row":109,"label":"Chief steward","why":"The steward managed the king’s personal estate and household.","type":"person","format":"situational","prompt":"An estate account concerns the ruler’s private property and household provisions. Which official had direct responsibility for this domain?"},
   {"row":109,"label":"Scribe","why":"A literate specialist prepared records and accounts.","type":"person","format":"direct","prompt":"Which occupational group was trained to record grain deliveries, taxes and labor assignments in writing?"}
  ],
  [
   {"row":110,"label":"Old Kingdom","why":"The great pyramid complexes of Dynasties 3 and 4 belong to this period.","type":"date","format":"direct","prompt":"Which Egyptian period is called the Age of the Pyramids?"},
   {"row":112,"label":"Middle Kingdom","why":"Reunification under Mentuhotep II preceded major Twelfth Dynasty works.","type":"date","format":"situational","prompt":"A chronological display places the reunification under Mentuhotep II beside the royal works of Amenemhat I and Senusret I. Which period should head the display?"},
   {"row":113,"label":"New Kingdom","why":"The Empire Age includes the great Theban works of Dynasties 18 to 20.","type":"date","format":"direct","prompt":"Which period encompasses the reigns of Hatshepsut, Seti I and Ramses II?"},
   {"row":114,"label":"Ptolemaic period","why":"The dynasty of Ptolemy I ruled from Alexandria after Alexander’s conquest.","type":"date","format":"situational","prompt":"A building inscription names a Macedonian dynasty ruling from Alexandria, while the temple retains Egyptian pylons and reliefs. Which period is represented?"}
  ],
  [
   {"row":111,"label":"Memphis","why":"This northern royal capital lay near the Old Kingdom pyramid fields.","type":"location","format":"direct","prompt":"Which early Egyptian capital was closely associated with the necropolises of Saqqara and Giza?"},
   {"row":113,"label":"Thebes","why":"Modern Luxor occupies part of this New Kingdom religious and political center.","type":"location","format":"direct","prompt":"What ancient capital united the great cult centers of Karnak and Luxor on its east bank?"},
   {"row":114,"label":"Alexandria","why":"The Mediterranean capital was famous for its library and lighthouse.","type":"location","format":"direct","prompt":"Which royal capital contained the Pharos and the celebrated library of the Ptolemies?"},
   {"row":112,"label":"Heliopolis","why":"Senusret I’s surviving obelisk marks a center of solar worship.","type":"location","format":"direct","prompt":"Where does a standing Middle Kingdom obelisk of Senusret I mark an ancient solar cult center?"}
  ],
  [
   {"row":111,"label":"Djoser","why":"The Third Dynasty ruler commissioned the Saqqara Step Pyramid.","type":"patron","format":"direct","prompt":"For which pharaoh did Imhotep design the six-stage funerary monument at Saqqara?"},
   {"row":111,"label":"Sneferu","why":"The Fourth Dynasty king built the Bent and Red pyramids.","type":"patron","format":"direct","prompt":"Which ruler’s building program at Dahshur documents experimentation with two different smooth-sided pyramid profiles?"},
   {"row":111,"label":"Khufu","why":"Sneferu’s son, called Cheops in Greek, commissioned the Great Pyramid.","type":"patron","format":"direct","prompt":"Which son of Sneferu commissioned the largest of the three principal Giza pyramids?"},
   {"row":133,"label":"Khafre","why":"Also called Chephren, he built the second great pyramid at Giza.","type":"patron","format":"situational","prompt":"A survey finds that the apparently tallest of the three Giza pyramids stands on higher ground and retains casing near its apex. Whose pyramid is it?"},
   {"row":133,"label":"Menkaure","why":"Mykerinos is the Greek name of the ruler of the smallest principal Giza pyramid.","type":"patron","format":"direct","prompt":"Which Fourth Dynasty ruler was known to the Greeks as Mykerinos?"}
  ],
  [
   {"row":136,"label":"Mentuhotep II","why":"The Eleventh Dynasty reunifier integrated his tomb with a terraced mortuary temple.","type":"patron","format":"direct","prompt":"Which ruler established the Middle Kingdom precedent for a terraced royal funerary complex against the cliffs of Deir el-Bahari?"},
   {"row":112,"label":"Senusret I","why":"This Twelfth Dynasty king erected the standing obelisk at Heliopolis.","type":"patron","format":"direct","prompt":"Which ruler of Dynasty 12 erected the red granite obelisk still standing at Heliopolis?"},
   {"row":112,"label":"Amenemhat I","why":"He founded Dynasty 12 and was succeeded by Senusret I.","type":"patron","format":"direct","prompt":"Who founded the Twelfth Dynasty and preceded Senusret I?"},
   {"row":113,"label":"Thutmose I","why":"His Karnak works include the fourth and fifth pylons.","type":"patron","format":"direct","prompt":"Which early Eighteenth Dynasty king, also called Thotmes I, built the fourth and fifth pylons at Karnak?"},
   {"row":113,"label":"Hatshepsut","why":"The queen who ruled as pharaoh built Djeser-Djeseru and erected obelisks at Karnak.","type":"patron","format":"situational","prompt":"A relief cycle recounts a female ruler’s divine birth and expedition to Punt. Her funerary terraces rise against the cliffs west of Thebes. Who commissioned them?"},
   {"row":113,"label":"Thutmose IV","why":"The Dream Stele recounts a promise of kingship linked to clearing the Sphinx.","type":"patron","format":"direct","prompt":"Which king erected the Dream Stele between the paws of the Great Sphinx?"},
   {"row":113,"label":"Amenhotep III","why":"The Colossi of Memnon stood before his mortuary temple.","type":"patron","format":"direct","prompt":"The Colossi of Memnon once marked the entrance to the funerary temple of which ruler, also called Amenophis III?"},
   {"row":113,"label":"Seti I","why":"Major construction of the Great Hypostyle Hall took place under him and his son.","type":"patron","format":"direct","prompt":"Which Nineteenth Dynasty king preceded Ramses II in the major building campaign of Karnak’s Great Hypostyle Hall?"},
   {"row":113,"label":"Ramses II","why":"He continued work at Karnak and commissioned Abu Simbel and the Ramesseum.","type":"patron","format":"direct","prompt":"Which pharaoh continued his father’s hypostyle hall at Karnak and commissioned a great rock temple in Nubia?"}
  ],
  [
   {"row":114,"label":"Alexander the Great","why":"He took Egypt from Persian control in 332 BCE and founded Alexandria.","type":"person","format":"direct","prompt":"Who ended Persian rule in Egypt in 332 BCE and founded a new Mediterranean capital?"},
   {"row":114,"label":"Ptolemy I Soter","why":"He established the dynasty and initiated the Pharos project.","type":"patron","format":"direct","prompt":"Under which successor of Alexander did construction of the Lighthouse of Alexandria begin?"},
   {"row":114,"label":"Ptolemy II Philadelphus","why":"The lighthouse was completed and the library expanded under him.","type":"patron","format":"direct","prompt":"During whose reign was the Pharos completed and the royal library enlarged?"},
   {"row":114,"label":"Ptolemy III Euergetes","why":"He commissioned the great Serapeum and began the temple at Edfu.","type":"patron","format":"direct","prompt":"Which ruler is associated with the great Alexandrian Serapeum and the start of the surviving Temple of Horus at Edfu?"},
   {"row":166,"label":"Ptolemy V Epiphanes","why":"The Memphis decree of 196 BCE honors this ruler.","type":"person","format":"direct","prompt":"Which young Ptolemaic king is honored by the priestly decree recorded on the Rosetta Stone?"}
  ],
  [
   {"row":111,"label":"Imhotep","why":"Djoser’s official is credited with the Step Pyramid complex.","type":"architect","format":"direct","prompt":"Who is credited with translating earlier building forms into monumental cut stone at Djoser’s Saqqara complex?"},
   {"row":145,"label":"Senenmut","why":"This steward and royal official is closely associated with Hatshepsut’s temple.","type":"architect","format":"situational","prompt":"A set of drawings shows axial ramps, long colonnades and three terraces at Djeser-Djeseru. Which royal steward is traditionally associated with the design?"},
   {"row":151,"label":"Amenhotep son of Hapu","why":"He supervised major building projects for Amenhotep III.","type":"architect","format":"direct","prompt":"Which royal architect and overseer of works served Amenhotep III and is associated in the notes with Luxor Temple?"},
   {"row":155,"label":"Penre and Amenemone","why":"The worksheet associates these names with the mortuary temple of Ramses II.","type":"architect","format":"direct","prompt":"Which pair does the HOA reviewer associate with the construction of the Ramesseum?"}
  ],
  [
   {"row":118,"label":"Sun-dried mudbrick","why":"Ordinary houses and much palace fabric used unfired brick.","type":"materials","format":"situational","prompt":"An Egyptian settlement preserves durable stone temples but little of the adjoining houses. Which common wall material would have eroded most readily?"},
   {"row":118,"label":"Dressed limestone","why":"Cut limestone was used for permanent monumental masonry."},
   {"row":118,"label":"Granite","why":"This hard stone was used for monoliths, lintels and chambers."},
   {"row":118,"label":"Sandstone","why":"This sedimentary stone was widely used for temple walls in Upper Egypt."}
  ],
  [
   {"row":118,"label":"Limestone, sandstone and alabaster","why":"These are grouped as relatively soft stones in the reviewer.","type":"materials","format":"direct","prompt":"Which group contains only the relatively soft stones listed for Egyptian building and carving?"},
   {"row":118,"label":"Granite, basalt and quartzite","why":"These are the harder stones in the reviewer’s classification.","type":"materials","format":"direct","prompt":"Which group consists entirely of the harder stones used in ancient Egyptian work?"},
   {"row":118,"label":"Granite, limestone and basalt","why":"Limestone is in the softer group, alongside two harder stones here."},
   {"row":118,"label":"Sandstone, quartzite and alabaster","why":"Quartzite is grouped with hard stones, unlike the other two."}
  ],
  [
   {"row":118,"label":"Date palm and palm leaves","why":"Palm materials were available for lightweight roof construction.","type":"materials","format":"direct","prompt":"Which combination of trunk material and foliage supplied lightweight roofing in Egyptian houses?"},
   {"row":118,"label":"Acacia","why":"Acacia timber was used in Egyptian boatbuilding.","type":"materials","format":"direct","prompt":"Which wood is paired with boat construction in the reviewer’s list of Egyptian materials?"},
   {"row":118,"label":"Sycamore fig","why":"This workable wood was used for mummy cases.","type":"materials","format":"direct","prompt":"Which wood is associated with the manufacture of mummy cases in the reviewer?"},
   {"row":118,"label":"Cedar","why":"Egypt imported this durable timber from the Levant."}
  ],
  [
   {"row":120,"label":"Faces aligned with the cardinal points","why":"A Giza pyramid’s four sides face north, east, south and west.","type":"design","format":"situational","prompt":"A surveyor sets out the base of a Giza pyramid with its northern edge running east–west. How are the four principal faces aligned?"},
   {"row":120,"label":"Corners aligned with the cardinal points","why":"This places the diagonals on the principal compass axes, as at many ziggurats."},
   {"row":120,"label":"Long axis toward midsummer sunrise","why":"A solstitial axis records a seasonal solar event."},
   {"row":120,"label":"Entrance facing the rising sun","why":"An east-facing entrance alone does not prescribe the alignment of all four sides."}
  ],
  [
   {"row":122,"label":"Mastaba","why":"A rectangular flat-topped superstructure has battered sides above a burial shaft.","type":"structure","format":"direct","prompt":"Which Egyptian tomb for nobles has a low rectangular mass, sloping sides and a flat top?"},
   {"row":122,"label":"Pyramid","why":"A monumental superstructure dominates a royal funerary precinct.","type":"structure","format":"direct","prompt":"Which of the three principal Egyptian tomb types developed from the stacking of mastaba-like masses at Saqqara?"},
   {"row":135,"label":"Rock-hewn tomb","why":"Corridors and chambers are excavated within natural rock.","type":"structure","format":"situational","prompt":"At a cliff face the only visible exterior is a cut entrance. Decorated passages extend into the mountain with intact bedrock overhead. What type of tomb is this?"},
   {"row":122,"label":"Tumulus","why":"A mound of earth or rubble covers the burial."}
  ],
  [
   {"row":124,"label":"Offering chapel","why":"Relatives and priests brought food and incense here to sustain the ka.","type":"function","format":"situational","prompt":"A family returns regularly to a mastaba after the shaft has been blocked. Where can they leave food and incense without disturbing the burial?"},
   {"row":125,"label":"Serdab","why":"A concealed chamber protected the ka statue, sometimes behind narrow apertures.","type":"function","format":"direct","prompt":"What is the sealed chamber in a mastaba that housed the statue of the deceased?"},
   {"row":125,"label":"Shaft","why":"A vertical passage descends from the superstructure toward the burial.","type":"design","format":"situational","prompt":"A section shows a narrow vertical cut through the mastaba core into bedrock. It provided access during interment and was later blocked. Which part is indicated?"},
   {"row":125,"label":"Burial chamber","why":"This underground room contained the coffin and grave goods.","type":"function","format":"direct","prompt":"Which room at the bottom of a mastaba received furniture, jewelry and the sarcophagus?"},
   {"row":125,"label":"Masonry seal","why":"Stone or rubble blocked access down the shaft.","type":"design","format":"situational","prompt":"Excavators find deliberately packed rubble in the descending access route above a separate closing slab. Which protective feature have they encountered?"},
   {"row":125,"label":"Stone slab","why":"A solid closing stone provided another barrier at the chamber entrance.","type":"design","format":"direct","prompt":"What single flat element closed the entrance to the coffin chamber beyond the rubble blockage?"},
   {"row":125,"label":"Stone facing","why":"An outer skin of dressed stone defines the finished slope.","type":"design","format":"direct","prompt":"Which part of a stone-faced mastaba determines the finished outer plane of its battered sides?"},
   {"row":125,"label":"Core fill","why":"Rubble, brick and stone give bulk to the structure behind the facing.","type":"materials","format":"situational","prompt":"A breach in a mastaba exposes irregular stone and mudbrick packed behind dressed outer courses. Which part of the construction is visible?"},
   {"row":125,"label":"Sarcophagus","why":"A large coffin, commonly of stone, held or enclosed the remains.","type":"design","format":"direct","prompt":"Which term denotes the stone coffin itself inside the burial chamber?"},
   {"row":126,"label":"Stele","why":"An upright inscribed slab identifies or commemorates the deceased.","type":"design","format":"direct","prompt":"What upright slab in a funerary setting bears the name and titles of the deceased?"}
  ],
  [
   {"row":127,"label":"Mastaba of Ti","why":"This Fifth Dynasty Saqqara tomb records scenes of farming, fishing and estate life.","type":"structure","format":"direct","prompt":"Which Fifth Dynasty mastaba at Saqqara is especially known for reliefs of marsh life and agricultural work?"},
   {"row":127,"label":"Mastaba of Mereruka","why":"The vizier’s extensive tomb at Saqqara contains rooms for several family members.","type":"structure","format":"situational","prompt":"A plan beside Teti’s pyramid shows a sprawling complex of over thirty rooms divided among the vizier, his wife and their son. Which mastaba is this?"},
   {"row":127,"label":"Mastaba of Ptahshepses","why":"This vizier married a princess and built a major stone mastaba at Abusir.","type":"structure","format":"direct","prompt":"Which Fifth Dynasty vizier’s tomb at Abusir reflects his marriage into the royal family?"},
   {"row":127,"label":"Mastaba of Hesy-Re","why":"Carved wooden panels identify the early Third Dynasty official.","type":"structure","format":"situational","prompt":"A museum displays carved wooden panels removed from the Saqqara tomb of an official who served under Djoser. Which mastaba supplied them?"},
   {"row":127,"label":"Mastaba of Kagemni","why":"This vizier’s Saqqara tomb is famous for detailed animal and marsh reliefs.","type":"structure","format":"direct","prompt":"Which vizier of Teti is commemorated in a mastaba noted for detailed marsh and fishing scenes beside the much larger complex of Mereruka?"}
  ],
  [
   {"row":129,"label":"Step pyramid","why":"Receding stages create a broken profile.","type":"design","format":"direct","prompt":"Which pyramid type retains a series of distinct horizontal stages in its exterior profile?"},
   {"row":129,"label":"Bent pyramid","why":"Two major inclinations create a visible change of slope.","type":"design","format":"situational","prompt":"A measured elevation shows planar faces rising steeply from the base, then continuing at a gentler angle to the apex. Which pyramid type does this represent?"},
   {"row":129,"label":"True pyramid","why":"The intended casing forms a continuous slope from base to apex.","type":"design","format":"direct","prompt":"What is the conventional name for a smooth-sided pyramid with a uniform slope on each face?"},
   {"row":129,"label":"Mastaba","why":"This low, flat-topped form preceded the royal stepped pyramid."}
  ],
  [
   {"row":130,"label":"Grand Gallery","why":"The tall corbelled passage ascends toward Khufu’s main chamber.","type":"design","format":"direct","prompt":"Which part of Khufu’s pyramid has a high corbelled ceiling above an inclined passage leading toward the principal burial room?"},
   {"row":130,"label":"King’s Chamber","why":"The granite-lined room contains Khufu’s sarcophagus.","type":"function","format":"situational","prompt":"The end of an ascending route leads through an antechamber to a granite room with a stone coffin. Several weight-relieving spaces lie above it. Which room has been reached?"},
   {"row":130,"label":"Queen’s Chamber","why":"The conventional name refers to the middle chamber. Its use remains uncertain.","type":"function","format":"direct","prompt":"What traditional name is given to the chamber reached by a horizontal passage below the Grand Gallery, despite the absence of evidence for a queen’s burial there?"},
   {"row":130,"label":"Subterranean Chamber","why":"An unfinished room lies in bedrock below the base.","type":"function","format":"situational","prompt":"A survey team follows the descending passage below the level of the Giza plateau into an unfinished rock-cut room. Which interior space is this?"},
   {"row":130,"label":"Relieving blocks","why":"Granite beams and the structure above help redirect loads over the chamber.","type":"design","format":"situational","prompt":"A structural section shows successive heavy stone members and voids above the flat ceiling of Khufu’s main burial room. Which feature protects the room from the overlying mass?"},
   {"row":130,"label":"Air shafts","why":"The purpose of these narrow ducts, often called ventilation shafts, is debated.","type":"design","format":"direct","prompt":"What conventional term describes the narrow inclined channels extending from the two upper chambers toward the pyramid faces?"},
   {"row":130,"label":"Robbers’ tunnel","why":"An intrusive route cuts through the masonry independently of the original passage system.","type":"design","format":"situational","prompt":"A rough passage breaks across finished courses and bypasses the original sealed route. Which feature should be marked as a later intrusion?"},
   {"row":130,"label":"Original entrance","why":"The principal original opening is on the north face.","type":"design","format":"direct","prompt":"Which original feature of Khufu’s pyramid was concealed in its north face and connected to the descending passage?"},
   {"row":130,"label":"Tura limestone casing","why":"Fine white facing blocks gave the monument a smooth exterior.","type":"materials","format":"direct","prompt":"What material formed the bright, smooth outer skin once covering the stepped core of the Great Pyramid?"}
  ],
  [
   {"row":130,"label":"Valley temple","why":"The procession entered near the edge of the floodplain.","type":"structure","format":"situational","prompt":"A royal funeral arrives by boat at the edge of the cultivated land. Which building receives the procession before it ascends to the pyramid precinct?"},
   {"row":130,"label":"Causeway","why":"The sloping ceremonial link ran between the lower and upper temples.","type":"design","format":"direct","prompt":"What architectural element connected the valley temple to the mortuary temple at the pyramid’s base?"},
   {"row":130,"label":"Mortuary temple","why":"The royal offering cult continued at the upper temple, usually east of the pyramid.","type":"function","format":"situational","prompt":"After climbing the covered route, priests enter a building against the pyramid’s east side to maintain the king’s funerary cult. Which building is this?"},
   {"row":130,"label":"Satellite pyramids","why":"Subsidiary pyramids could serve cult purposes or form part of associated burials.","type":"structure","format":"direct","prompt":"What collective term does the reviewer use for small subsidiary pyramids adjoining the principal royal monument?"},
   {"row":130,"label":"Mastabas of nobles","why":"Low rectangular tombs of officials formed cemeteries near the royal tomb.","type":"structure","format":"situational","prompt":"Regular rows of flat-topped tombs lie beyond the royal enclosure at Giza. Inscriptions name courtiers and officials. Which part of the necropolis is represented?"},
   {"row":130,"label":"Enclosure wall","why":"This boundary marked the limits of the sacred precinct.","type":"design","format":"direct","prompt":"What element demarcated the sacred perimeter of the pyramid complex?"}
  ],
  [
   {"row":131,"label":"Step Pyramid of Djoser","why":"Six stages rise from the enlarged mastaba-like core at Saqqara.","type":"structure","format":"direct","prompt":"Which Third Dynasty monument at Saqqara is the landmark six-stage masonry complex associated with Imhotep?"},
   {"row":131,"label":"Buried Pyramid of Sekhemkhet","why":"This unfinished Saqqara monument is known as the Buried Pyramid.","type":"structure","format":"direct","prompt":"Which unfinished step pyramid at Saqqara belonged to Djoser’s successor and remained largely concealed under debris?"},
   {"row":131,"label":"Layer Pyramid of Khaba","why":"The unfinished monument at Zawyet el-Aryan is usually attributed to Khaba.","type":"structure","format":"direct","prompt":"Which unfinished Third Dynasty pyramid at Zawyet el-Aryan is named for its accretion layers?"},
   {"row":132,"label":"Meidum Pyramid","why":"An earlier stepped structure was converted toward a smooth profile. Much of the casing is lost.","type":"structure","format":"situational","prompt":"A tower-like core stands amid debris near the Faiyum. Construction phases record a stepped design later encased to form smooth sides. Which monument is often called the Collapsed Pyramid?"},
   {"row":132,"label":"Bent Pyramid of Sneferu","why":"The change in face angle is visible in the preserved casing at Dahshur.","type":"structure","format":"direct","prompt":"Which Fourth Dynasty pyramid at Dahshur is also called the Blunt Pyramid because of its change in inclination?"},
   {"row":133,"label":"Red Pyramid","why":"Sneferu’s northern pyramid at Dahshur achieved a continuous slope and exposes reddish stone.","type":"structure","format":"situational","prompt":"North of a double-sloped royal tomb, a second pyramid of the same ruler has a uniform incline and a reddish exposed core. Which monument represents the successful true pyramid?"},
   {"row":133,"label":"Great Pyramid of Khufu","why":"About 146.6 m originally, it is the surviving ancient wonder.","type":"structure","format":"direct","prompt":"Which Giza monument originally rose about 146.6 meters and survives as one of the Seven Wonders of the Ancient World?"},
   {"row":133,"label":"Pyramid of Khafre","why":"The second principal pyramid originally rose roughly 143.5 m and is associated with the Sphinx complex.","type":"structure","format":"direct","prompt":"Which Giza pyramid is associated with a valley temple beside the Great Sphinx?"},
   {"row":133,"label":"Pyramid of Menkaure","why":"The smallest of the principal three rose roughly 65 m.","type":"structure","format":"direct","prompt":"Which of the three main pyramids at Giza originally stood only about 65 meters high?"}
  ],
  [
   {"row":137,"label":"Beni Hasan","why":"The cliff tombs of provincial governors include those of Khnumhotep II and Amenemhat.","type":"location","format":"situational","prompt":"Rock-cut porticoes overlook the Nile in Middle Egypt. Inscriptions identify Middle Kingdom provincial governors rather than royal burials. Which cemetery is this?"},
   {"row":137,"label":"Valley of the Kings","why":"KV numbers identify tombs in this royal Theban valley.","type":"location","format":"direct","prompt":"Which necropolis contains the royal tombs designated KV7, KV17 and KV62?"},
   {"row":137,"label":"Valley of the Queens","why":"QV66 belongs to Nefertari in this royal family cemetery.","type":"location","format":"direct","prompt":"Which Theban necropolis contains the vividly decorated QV66?"},
   {"row":137,"label":"Tombs of the Nobles","why":"Officials such as Sennefer and Rekhmire were buried in the Theban private cemeteries.","type":"location","format":"direct","prompt":"Which group of Theban tombs includes those of a mayor and a vizier with painted scenes of private and official life?"},
   {"row":137,"label":"Deir el-Bahari","why":"Royal mortuary terraces rise against this cliff amphitheater.","type":"location","format":"direct","prompt":"Where was Mentuhotep II’s tomb incorporated into a terraced temple near the later complex of Hatshepsut?"}
  ],
  [
   {"row":137,"label":"KV62 — Tutankhamun","why":"Howard Carter’s 1922 discovery preserved an unusually rich assemblage of grave goods.","type":"structure","format":"situational","prompt":"A field diary describes sealed doorways, nested shrines and the largely intact furnishings of an Eighteenth Dynasty king uncovered in 1922. Which tomb is recorded?"},
   {"row":137,"label":"KV17 — Seti I","why":"This long, richly decorated tomb has an astronomical burial-chamber ceiling.","type":"structure","format":"direct","prompt":"Which tomb of the father of Ramses II is celebrated for its extensive painted reliefs and astronomical ceiling?"},
   {"row":137,"label":"KV7 — Ramses II","why":"The king associated with Abu Simbel was buried in this flood-damaged tomb.","type":"structure","format":"direct","prompt":"Which royal tomb belonged to the builder of the Ramesseum and the great rock temple at Abu Simbel?"},
   {"row":137,"label":"KV9 — Ramses V and VI","why":"Begun for Ramses V and enlarged for VI, it contains elaborate celestial texts.","type":"structure","format":"direct","prompt":"Which royal tomb was begun for Ramses V and enlarged for his successor and is famous for scenes from the Books of the Heavens?"},
   {"row":137,"label":"QV66 — Nefertari","why":"The tomb of Ramses II’s great royal wife preserves brilliantly colored scenes.","type":"structure","format":"situational","prompt":"A visitor sees a royal woman playing senet and making offerings beneath a deep blue ceiling of stars. Which tomb is sometimes called the Sistine Chapel of ancient Egypt?"},
   {"row":137,"label":"Tomb of Sennefer","why":"Painted grapevines explain the name Tomb of the Vines.","type":"structure","format":"direct","prompt":"Which Theban private tomb is identified by a ceiling that simulates an overhead grape arbor?"},
   {"row":137,"label":"Tomb of Rekhmire","why":"The vizier of Thutmose III recorded tribute, crafts and administration.","type":"structure","format":"situational","prompt":"A painted procession shows foreign delegations bringing goods to a vizier of Thutmose III. Nearby scenes show artisans at work. Whose private tomb preserves these records?"}
  ],
  [
   {"row":137,"label":"Howard Carter","why":"He led the discovery of Tutankhamun’s tomb in 1922.","type":"person","format":"direct","prompt":"Which archaeologist discovered the entrance to Tutankhamun’s tomb in 1922?"},
   {"row":166,"label":"Jean-François Champollion","why":"He announced a breakthrough in reading hieroglyphs in 1822.","type":"person","format":"direct","prompt":"Who announced the decisive 1822 breakthrough in deciphering Egyptian hieroglyphs?"},
   {"row":137,"label":"Leonard Woolley","why":"His excavations are closely associated with Ur."},
   {"row":137,"label":"Flinders Petrie","why":"He surveyed Giza and advanced archaeological dating methods."}
  ],
  [
   {"row":139,"label":"Cult temple","why":"The daily service of a deity and its cult image organized the temple.","type":"function","format":"direct","prompt":"Which temple type centered on maintaining the presence and worship of a deity in an inner shrine?"},
   {"row":140,"label":"Royal mortuary temple","why":"Rituals and offerings maintained the deceased king’s cult.","type":"function","format":"situational","prompt":"A west-bank temple has offering rooms and reliefs celebrating the reign of a dead pharaoh. His burial is hidden elsewhere in the cliffs. How should the temple be classified?"},
   {"row":152,"label":"Mammisi","why":"A birth house commemorated the birth of a divine child.","type":"function","format":"direct","prompt":"Which small building attached to a larger temple precinct celebrated the birth of a divine child such as Ihy?"},
   {"row":139,"label":"Valley temple","why":"This lower building received the funeral procession approaching a pyramid complex."}
  ],
  [
   {"row":141,"label":"Avenue of Sphinxes","why":"Sculptured guardians lined the ceremonial link between Karnak and Luxor.","type":"design","format":"situational","prompt":"During the Opet festival a procession moves between two Theban cult complexes along a roadway lined with guardian figures. Which route is this?"},
   {"row":159,"label":"Pylon","why":"A central portal lies between two massive tapering towers.","type":"design","format":"direct","prompt":"What is the monumental Egyptian temple gateway formed by two sloping towers flanking a central opening?"},
   {"row":141,"label":"Hypaethral court","why":"The open-air courtyard is commonly bordered by colonnades.","type":"function","format":"situational","prompt":"Passing through the gateway, a visitor stands in sunlight with roofed colonnades on the perimeter and the central area open to the sky. Which space has been entered?"},
   {"row":141,"label":"Hypostyle hall","why":"A dense array of columns supports the roof, often with a taller central aisle.","type":"design","format":"situational","prompt":"Beyond the open court, columns fill the interior and carry stone roofing slabs. The taller central rows admit light above the side aisles. Which space is shown?"},
   {"row":141,"label":"Bark shrine","why":"This chamber housed the sacred boat used to carry a deity in procession.","type":"function","format":"direct","prompt":"Where was the ceremonial boat of the god placed between festival processions?"},
   {"row":141,"label":"Sanctuary","why":"The Holy of Holies contained the cult image and had restricted access.","type":"function","format":"situational","prompt":"The temple axis ends in a small dark room reserved for authorized ritual officiants. Here the divine image receives its daily service. Which room is it?"},
   {"row":141,"label":"Storerooms","why":"Side chambers held oils, ritual supplies and treasures.","type":"function","format":"direct","prompt":"Which chambers flanking the sanctuary contained perfumes, offerings and ritual equipment?"}
  ],
  [
   {"row":142,"label":"Great Temple of Abu Simbel","why":"Four seated colossi guard the Nubian cliff temple of Ramses II.","type":"structure","format":"situational","prompt":"A survey in Nubia records four colossal seated figures cut into a cliff. On two occasions each year sunlight reaches deep into the sanctuary. Which temple is this?"},
   {"row":143,"label":"Great Temple of Amun at Karnak","why":"The complex includes a sacred lake, obelisks and the Great Hypostyle Hall.","type":"structure","format":"direct","prompt":"Which Theban sanctuary expanded under successive rulers and contains a hall of 134 giant columns?"},
   {"row":144,"label":"Mortuary Temple of Mentuhotep II","why":"The Eleventh Dynasty complex integrated a royal burial with terraces below the cliffs.","type":"structure","format":"situational","prompt":"At Deir el-Bahari an earlier structure combines a royal tomb with raised terraces and a processional approach. It furnished a precedent for the neighboring Eighteenth Dynasty temple. Which monument is it?"},
   {"row":145,"label":"Mortuary Temple of Hatshepsut","why":"Djeser-Djeseru is marked by axial ramps, three terraces and long colonnades.","type":"structure","format":"direct","prompt":"What is the modern name of Djeser-Djeseru, whose reliefs depict the expedition to Punt?"},
   {"row":146,"label":"Temple of Khnum at Elephantine","why":"The ram-headed creator’s island sanctuary was linked to the Nile inundation.","type":"structure","format":"situational","prompt":"A survey at Aswan records an island cult center associated with the source of the Nile flood. Water-level gauges survive near the ruins. Which sanctuary fits?"},
   {"row":147,"label":"Temple of Hathor at Dendera","why":"The complex is known for crypts, a zodiac and reliefs of Cleopatra VII and Caesarion.","type":"structure","format":"direct","prompt":"Which temple contains subterranean crypts and a roof chapel from which a celebrated circular zodiac was removed?"},
   {"row":148,"label":"Temple of Horus at Edfu","why":"This exceptionally preserved Ptolemaic sanctuary records the conflict with Seth.","type":"structure","format":"situational","prompt":"A temple dossier dates construction from 237 to 57 BCE. Reliefs portray a falcon-headed deity overcoming Seth. Which Upper Egyptian temple is described?"},
   {"row":149,"label":"Temple of Isis at Philae","why":"The island temple was reassembled on Agilkia to protect it from flooding.","type":"structure","format":"direct","prompt":"Which sanctuary of the wife of Osiris was relocated to Agilkia Island?"},
   {"row":150,"label":"Temple of Khonsu at Karnak","why":"The temple of the moon god was built largely under Ramses III and later rulers.","type":"structure","format":"direct","prompt":"Which smaller temple in the Karnak precinct was dedicated to the son of Amun and Mut and preserves the sequence of pylon, court, columned hall and sanctuary?"},
   {"row":151,"label":"Luxor Temple","why":"Amenhotep III and Ramses II shaped the southern destination of the Opet procession.","type":"structure","format":"situational","prompt":"A procession leaves Karnak and reaches a temple whose entrance bears seated colossi of Ramses II and one surviving obelisk of a former pair. Which building is its destination?"},
   {"row":154,"label":"Temple of Seti I at Abydos","why":"The Abydos King List records 76 royal names.","type":"structure","format":"direct","prompt":"Which temple, completed by Ramses II for his father, preserves a list of 76 royal predecessors?"},
   {"row":155,"label":"Ramesseum","why":"Ramses II’s west-bank mortuary temple preserves fragments of an enormous statue.","type":"structure","format":"situational","prompt":"A fallen royal colossus lies in the Theban memorial temple associated with Shelley’s Ozymandias. Which building commemorated the long reign of Ramses II?"}
  ],
  [
   {"row":142,"label":"Amun-Ra, Ra-Horakhty, Ptah and Ramses II","why":"The deified king joined three gods in the great sanctuary at Abu Simbel.","type":"dedication","format":"direct","prompt":"Which group of four figures occupies the innermost sanctuary of the Great Temple at Abu Simbel?"},
   {"row":151,"label":"Amun, Mut and Khonsu","why":"These deities formed the Theban triad honored during Opet.","type":"dedication","format":"direct","prompt":"Which divine family traveled in sacred barks during the Theban Opet festival?"},
   {"row":145,"label":"Amun-Ra, Hathor and Anubis","why":"Hatshepsut’s complex includes a sanctuary of Amun and chapels for Hathor and Anubis.","type":"dedication","format":"direct","prompt":"Which group corresponds to the principal god and two prominent chapel deities at Djeser-Djeseru?"},
   {"row":154,"label":"Osiris, Isis and Horus","why":"This divine family was particularly important at Abydos.","type":"dedication","format":"direct","prompt":"Which family of deities at Abydos consists of the ruler of the dead, his wife and their falcon-associated son?"}
  ],
  [
   {"row":157,"label":"Obelisk","why":"A square monolithic shaft tapers to a small pyramidion and often stands in a pair.","type":"structure","format":"direct","prompt":"Which Egyptian solar monument was typically a single tapering stone, square in plan, inscribed on four faces and crowned by a pyramidal tip?"},
   {"row":159,"label":"Pylon","why":"Two sloping masonry masses frame the principal temple entrance."},
   {"row":160,"label":"Sphinx","why":"The general Egyptian form combines a lion’s body with a human or animal head.","type":"structure","format":"direct","prompt":"What is the generic name for the Egyptian guardian with a lion’s body and the head of a man, ram or falcon?"},
   {"row":166,"label":"Rosetta Stone","why":"This granodiorite stele preserves a decree in three scripts.","type":"structure","format":"situational","prompt":"A fragment from Rashid records one decree in two languages and three scripts. Which object made comparison of these texts crucial to decipherment?"}
  ],
  [
   {"row":158,"label":"Obelisk of Hatshepsut at Karnak","why":"A surviving granite shaft in the Amun precinct rises about 29.5 meters.","type":"structure","format":"direct","prompt":"Which monument still standing at Karnak was commissioned by a female pharaoh and stands approximately 29.5 meters high?"},
   {"row":158,"label":"Lateran Obelisk","why":"Begun under Thutmose III and erected under Thutmose IV, it now stands in Rome.","type":"structure","format":"situational","prompt":"A catalog traces a 32-meter shaft from the Amun precinct at Karnak to the square at San Giovanni in Laterano. Which obelisk is this?"},
   {"row":158,"label":"Luxor Obelisk in Paris","why":"Its companion still stands before the first pylon at Luxor.","type":"structure","format":"direct","prompt":"Which Egyptian monument erected by Ramses II is now at the Place de la Concorde?"},
   {"row":158,"label":"Unfinished Obelisk at Aswan","why":"Cracks led to abandonment of the massive shaft in its granite quarry.","type":"structure","format":"situational","prompt":"A quarry preserves a shaft nearly 42 meters long still attached to bedrock. Fractures explain why it was never transported. Which monument is this?"},
   {"row":158,"label":"Cleopatra’s Needles","why":"The London and New York shafts were erected by Thutmose III at Heliopolis.","type":"structure","format":"direct","prompt":"Which misleading modern name is shared by the ancient obelisks on the Thames Embankment and in Central Park?"},
   {"row":158,"label":"Obelisk of Senusret I","why":"This Middle Kingdom monument remains at the ancient solar center.","type":"structure","format":"direct","prompt":"Which of these obelisks predates the Eighteenth Dynasty and still stands at Heliopolis?"}
  ],
  [
   {"row":161,"label":"Androsphinx","why":"A human head crowns the lion body, as at Giza.","type":"style","format":"direct","prompt":"Which specific sphinx type is illustrated by the Great Sphinx at Giza?"},
   {"row":161,"label":"Criosphinx","why":"The ram’s head associates this guardian with Amun.","type":"style","format":"situational","prompt":"A sculptor’s fragment from a processional avenue has curling ram horns and a lion’s forepaws protecting a small royal figure. Which guardian is represented?"},
   {"row":161,"label":"Hieracosphinx","why":"A falcon’s head evokes Horus and divine kingship.","type":"style","format":"direct","prompt":"Which type of lion-bodied sphinx has the head of a hawk or falcon?"},
   {"row":65,"label":"Lamassu","why":"The Mesopotamian winged bull or lion usually bears a human head."}
  ],
  [
   {"row":162,"label":"Reception suite","why":"The north-facing reception rooms included a high central hall.","type":"function","format":"situational","prompt":"A house plan separates visitors from household work and family sleeping rooms. Which northern suite contains the high hall used to receive guests?"},
   {"row":162,"label":"Service quarters","why":"Food preparation, stores and household work occupied this zone.","type":"function","format":"direct","prompt":"Which division of the Egyptian house accommodated kitchens, stores and household work?"},
   {"row":162,"label":"Private quarters","why":"Family rooms were screened from visitors.","type":"function","format":"direct","prompt":"In the three-part domestic plan, which zone protected the family’s living and sleeping spaces from formal visitors?"},
   {"row":162,"label":"Entrance vestibule","why":"This transitional space controls entry from the street."}
  ],
  [
   {"row":162,"label":"Clerestory","why":"High windows admit daylight over adjoining lower roofs.","type":"design","format":"direct","prompt":"What is the high band of openings above the adjacent roofs that lights the tall central hall of an Egyptian house?"},
   {"row":162,"label":"Courtyard","why":"An open space admits light directly from the sky."},
   {"row":162,"label":"Portico","why":"A roof supported by columns shelters the entrance."},
   {"row":162,"label":"Parapet","why":"A low wall protects the exposed edge of a roof."}
  ],
  [
   {"row":163,"label":"Fortress of Buhen","why":"This fortified center controlled communication and trade near the Second Cataract.","type":"structure","format":"situational","prompt":"A defensive town in Nubia guards river traffic near the Second Cataract. Its walls and garrison support communication with other strongholds along the Nile. Which site fits?"},
   {"row":163,"label":"Ramesseum","why":"This west-bank complex served a royal mortuary cult."},
   {"row":163,"label":"Great Temple of Abu Simbel","why":"This Nubian cliff sanctuary is distinguished by seated royal colossi."},
   {"row":163,"label":"Temple of Khnum","why":"This island sanctuary at Elephantine is associated with the Nile flood."}
  ],
  [
   {"row":164,"label":"Bud capital","why":"A closed floral form contracts near the top.","type":"design","format":"situational","prompt":"An Egyptian column ends in a tightly wrapped floral mass whose petals have yet to spread. Which term identifies the stage of flowering shown by this capital?"},
   {"row":164,"label":"Bell capital","why":"The open flower flares outward beneath the abacus.","type":"design","format":"direct","prompt":"Which capital describes the flaring, open-flower profile of a campaniform Egyptian column?"},
   {"row":164,"label":"Palm capital","why":"Fronds curve outward from a bound crown.","type":"design","format":"direct","prompt":"Which capital represents a crown of date-palm fronds tied together below the abacus?"},
   {"row":164,"label":"Volute capital","why":"A spiral scroll is the characteristic feature.","type":"design","format":"direct","prompt":"Which capital is distinguished by a pair of scroll-like spirals?"},
   {"row":164,"label":"Hathor-headed capital","why":"The goddess is recognizable by a frontal female face with bovine ears.","type":"design","format":"situational","prompt":"A column at Dendera carries female faces with cow’s ears on the sides of its upper block. Which capital should be specified in the survey?"},
   {"row":164,"label":"Papyriform capital","why":"The motif imitates the papyrus plant and can be open or closed.","type":"design","format":"direct","prompt":"Which name classifies a capital by its imitation of a Nile sedge used for writing material, regardless of whether the flower is open or closed?"}
  ],
  [
   {"row":164,"label":"Polygonal column","why":"Several flat facets form the shaft perimeter.","type":"design","format":"direct","prompt":"Which Egyptian support has a shaft cut into numerous straight facets in horizontal section?"},
   {"row":164,"label":"Square pillar","why":"Four equal sides and four right angles define its section.","type":"design","format":"direct","prompt":"What is the specific term for a plain Egyptian pier with four equal faces meeting at right angles?"},
   {"row":167,"label":"Osiride pillar","why":"A mummiform royal figure with crossed arms is attached to a structural pier.","type":"design","format":"situational","prompt":"Inside Abu Simbel, standing royal figures hold the crook and flail across their chests and appear bound to square piers. Which support type is represented?"},
   {"row":164,"label":"Bundled column","why":"A group of plant stems tied together supplies the shaft motif.","type":"design","format":"direct","prompt":"What shaft treatment imitates several individual stalks bound into a single support?"}
  ],
  [
   {"row":165,"label":"Gorge or hollow moulding","why":"The Egyptian cavetto has a sweeping concave profile.","type":"design","format":"situational","prompt":"At the top of a battered wall the cornice sweeps outward in a concave quarter circle. Which moulding is being drawn?"},
   {"row":165,"label":"Torus moulding","why":"A thick convex roll often frames the edges below an Egyptian cavetto.","type":"design","format":"direct","prompt":"What rounded, rope-like roll moulding commonly rises at the corners of an Egyptian façade and continues below the cavetto?"},
   {"row":165,"label":"Bead moulding","why":"A small rounded projection resembles a narrow string or bead.","type":"design","format":"direct","prompt":"Which moulding takes its name from a small rounded ornament resembling a string of tiny spheres?"},
   {"row":165,"label":"Fillet","why":"A narrow flat band separates adjacent profiles."}
  ],
  [
   {"row":166,"label":"Hieroglyphic","why":"The upper register uses Egyptian monumental signs.","type":"style","format":"direct","prompt":"Which script occupies the upper register of the Rosetta Stone?"},
   {"row":166,"label":"Demotic","why":"The middle register uses a cursive Egyptian script.","type":"style","format":"situational","prompt":"A facsimile has lost its caption for the middle band of writing between the monumental signs and the Greek text. Which script belongs there?"},
   {"row":166,"label":"Ancient Greek","why":"The lower inscription provided a readable comparison for scholars.","type":"style","format":"direct","prompt":"In which script was the lowest surviving version of the Rosetta decree written?"},
   {"row":166,"label":"Hieratic","why":"This cursive Egyptian script was widely used on papyrus and is absent from the three registers."}
  ],
  [
   {"row":168,"label":"Fertility","why":"The reviewer links lotus and papyrus with growth and fertility.","type":"facts","format":"direct","prompt":"What meaning does the reviewer associate with the paired lotus and papyrus ornaments?"},
   {"row":168,"label":"Protection","why":"A winged sun disk or vulture can guard a threshold symbolically.","type":"facts","format":"situational","prompt":"An Egyptian doorway carries a solar disk with wings spread across the opening. Which idea does the reviewer associate with this placement?"},
   {"row":168,"label":"Eternity","why":"Spiral and feather ornaments are paired with eternity in this review scheme.","type":"facts","format":"direct","prompt":"In the worksheet’s ornament key, what do the spiral and feather represent?"},
   {"row":168,"label":"Resurrection","why":"The scarab evokes renewal and rebirth.","type":"facts","format":"direct","prompt":"Which concept is associated with the sacred beetle in the reviewer’s Egyptian ornament key?"}
  ],
  [
   {"row":63,"label":"Worship of many deities","why":"The Assyrian pantheon included celestial gods alongside the state god Ashur.","type":"style","format":"situational","prompt":"A royal inscription invokes Ashur alongside a moon god, a sun god and a goddess of war. What religious practice does the list demonstrate?"},
   {"row":63,"label":"Exclusive worship of one god","why":"This would exclude the worship of other deities."},
   {"row":63,"label":"Exclusive worship of ancestors","why":"This centers ritual on deceased forebears alone."},
   {"row":63,"label":"Worship of the king alone","why":"This would make the ruler the sole recipient of worship."}
  ],
  [
   {"row":70,"label":"Bulls and lions","why":"Both animals recur in the imagery of Babylon’s ceremonial approach.","type":"design","format":"direct","prompt":"Which animal pair appears in the reviewer’s summary of Babylonian idols and decoration?"},
   {"row":74,"label":"Bulls and dragons","why":"The gate’s glazed reliefs alternate bulls and composite dragons.","type":"design","format":"situational","prompt":"A restorer is reconstructing the alternating animal bands on the Ishtar Gate itself, beyond the lion-lined approach. Which pair belongs on the gate?"},
   {"row":70,"label":"Rams and falcons","why":"These heads distinguish two Egyptian sphinx types."},
   {"row":70,"label":"Vultures and scarabs","why":"These symbols recur in Egyptian protective and funerary art."}
  ],
  [
   {"row":92,"label":"Aztec, Maya and Inca","why":"These are the three major traditions grouped together in the reviewer’s historical Latin America overview.","type":"style","format":"direct","prompt":"Which three traditions correspond respectively to the rulers of Tenochtitlan, the builders of Tikal and the builders of Machu Picchu?"},
   {"row":92,"label":"Maya, Olmec and Inca","why":"Tikal is Maya. Olmec centers include La Venta."},
   {"row":92,"label":"Aztec, Inca and Maya","why":"The Andean Inca site is Machu Picchu and the Maya site is Tikal."},
   {"row":92,"label":"Toltec, Maya and Aztec","why":"The Toltecs are associated with Tula. The Aztec capital was Tenochtitlan."}
  ],
  [
   {"row":153,"label":"Terraced temple and rock-cut tomb","why":"Mentuhotep II’s complex combined monumental terraces with a burial cut into rock.","type":"design","format":"situational","prompt":"A reconstruction of the Eleventh Dynasty complex at Deir el-Bahari must show how the ruler’s burial and memorial architecture were joined. Which combination is appropriate?"},
   {"row":153,"label":"Pyramid and valley temple","why":"This pairing is typical of the earlier royal cemetery complexes at Giza."},
   {"row":153,"label":"Mastaba and serdab","why":"The statue room belonged to the flat-topped tomb tradition."},
   {"row":153,"label":"Ziggurat and summit shrine","why":"This combination characterizes a Mesopotamian religious tower."}
  ],
  [
   {"row":14,"label":"Commemoration of the dead","why":"Repeated offerings and continued visits support a memorial use.","type":"function","format":"situational","prompt":"An early settlement abandons its houses, yet later generations return to deposit offerings at the same burial mound. Which purpose best explains the mound’s continued use?"},
   {"row":14,"label":"Seasonal food storage","why":"A store would show provision for keeping and retrieving supplies."},
   {"row":14,"label":"Defense of the settlement","why":"A defensive earthwork protects a perimeter or an approach."},
   {"row":14,"label":"Shelter for hunters","why":"Occupation would normally leave traces of domestic activities."}
  ],
  [
   {"row":122,"label":"A rock-cut tomb in the cliff","why":"The rock itself supplies the chamber walls and ceiling, with little visible superstructure.","type":"structure","format":"situational","prompt":"A royal burial must be concealed within a narrow desert valley. Its corridors and halls are to be decorated without erecting a conspicuous above-ground mass. Which solution best fits the program?"},
   {"row":122,"label":"A smooth pyramid on a platform","why":"Its conspicuous masonry mass would dominate the valley."},
   {"row":122,"label":"A mastaba over a shaft","why":"Its rectangular superstructure would still mark the burial site."},
   {"row":122,"label":"A stepped pyramid above a shaft","why":"Its superimposed stages create a prominent silhouette."}
  ],
  [
   {"row":25,"label":"Sledges, ropes and prepared pits","why":"A sledge can move a large stone horizontally. A prepared socket receives its foot as it is tilted up.","type":"design","format":"situational","prompt":"In a trial reconstruction a team must haul a monolith across firm ground and then raise it into a stable upright position. Which equipment and preparation address both stages?"},
   {"row":25,"label":"Rafts, moorings and towlines","why":"These address a water crossing but leave land transport and erection unresolved."},
   {"row":25,"label":"Wedges, hammers and chisels","why":"These shape a stone before transport."},
   {"row":25,"label":"Pegs, cords and sighting poles","why":"These establish position and alignment before construction."}
  ],
  [
   {"row":56,"label":"Three stairways meeting at one landing","why":"Two lateral flights and one axial stair converge at the first terrace.","type":"design","format":"situational","prompt":"Survey drawings at Ur show a projecting central stair flanked by two inclined masonry masses with surviving treads. Which circulation pattern concentrates ceremonial traffic at the first terrace?"},
   {"row":56,"label":"Two independent stairs to the summit","why":"Independent routes would bypass the common landing."},
   {"row":56,"label":"A continuous helical ramp","why":"This scheme wraps around the tower and lacks the frontal convergence."},
   {"row":56,"label":"A single stair through the core","why":"An internal passage does not explain the exterior treads."}
  ],
  [
   {"row":65,"label":"Five","why":"Two front legs read head-on. One is shared with the four seen in profile.","type":"facts","format":"situational","prompt":"A museum wants its Assyrian gate guardian to appear stationary from the front yet stride on four legs when seen from the side. With one foreleg shared between views, how many legs must be carved?"},
   {"row":65,"label":"Four","why":"A natural complement lacks the extra limb used for the combined views."},
   {"row":65,"label":"Six","why":"This would count both sets independently without sharing a leg."},
   {"row":65,"label":"Three","why":"A side elevation alone already requires four visible limbs."}
  ],
  [
   {"row":87,"label":"Great Bath","why":"The pool at Mohenjo-daro measured approximately 12 by 7 m, with stairs at both ends and a sealed lining.","type":"structure","format":"situational","prompt":"A brick tank about 12 m long and 7 m wide has descending stairs at opposite ends, a waterproof lining and provision for controlled drainage. Which public installation at Mohenjo-daro is depicted?"},
   {"row":87,"label":"Granary","why":"A grain store needs dry storage bays rather than a sunken waterproof tank."},
   {"row":87,"label":"Street drain","why":"A street drain is a linear conduit for wastewater."},
   {"row":87,"label":"Settling basin","why":"A sediment chamber traps solids and does not require broad stair access at both ends."}
  ],
  [
   {"row":146,"label":"Nilometer","why":"A graduated installation recorded the river level and helped assess annual inundation.","type":"design","format":"situational","prompt":"A flight of steps on Elephantine descends beside a graduated scale connected to the river. Which device allowed officials to compare annual flood levels?"},
   {"row":146,"label":"Shaduf","why":"A counterweighted lever lifts water for irrigation."},
   {"row":146,"label":"Chain pump","why":"A moving chain lifts water in a continuous stream."},
   {"row":146,"label":"Cistern","why":"A storage chamber retains a supply of water."}
  ],
  [
   {"row":151,"label":"Opet Festival","why":"The sacred barks traveled from Karnak to Luxor in a celebration of renewal.","type":"function","format":"situational","prompt":"Priests leave Karnak with the sacred barks of Amun, Mut and Khonsu and proceed south to Luxor Temple on the same bank. Which festival is being reconstructed?"},
   {"row":145,"label":"Beautiful Festival of the Valley","why":"Amun crossed to the west bank to visit the Theban mortuary temples.","type":"function","format":"direct","prompt":"Which Theban festival involved Amun crossing the Nile to visit west-bank memorial temples, including Deir el-Bahari?"},
   {"row":151,"label":"Sed Festival","why":"This jubilee celebrated renewal of a king’s powers after a long reign."},
   {"row":151,"label":"Akitu Festival","why":"This Near Eastern New Year festival is associated with Babylon and Marduk."}
  ],
  [
   {"row":137,"label":"Nomarch","why":"A provincial governor administered a nome or district.","type":"person","format":"direct","prompt":"Which title was borne by the provincial governors buried in the cliff tombs at Beni Hasan?"},
   {"row":137,"label":"Khnumhotep II","why":"The Beni Hasan tomb of this official depicts a group of Western Asiatic visitors.","type":"person","format":"situational","prompt":"In a Middle Kingdom tomb at Beni Hasan, a colorful procession of visitors from western Asia brings goods to a provincial official. Whose tomb is famous for this scene?"},
   {"row":137,"label":"Amenemhat, called Ameni","why":"This governor occupied Beni Hasan tomb 2.","type":"person","format":"direct","prompt":"Which Beni Hasan governor, also known as Ameni, was buried in tomb 2?"},
   {"row":137,"label":"Sennefer","why":"He was a mayor of Thebes in the New Kingdom."}
  ],
  [
   {"row":143,"label":"134 columns","why":"Twelve great central supports and 122 shorter ones make up the Great Hypostyle Hall.","type":"facts","format":"situational","prompt":"A restoration team at Karnak inventories 12 taller papyriform columns along the central aisle and 122 shorter supports on either side combined. How many columns belong to the complete Great Hypostyle Hall?"},
   {"row":143,"label":"100 columns","why":"This is the square array in the Throne Hall at Persepolis."},
   {"row":143,"label":"72 columns","why":"The Apadana at Persepolis had 72 columns including its porticoes."},
   {"row":143,"label":"122 columns","why":"This count omits the 12 taller columns."}
  ],
  [
   {"row":145,"label":"Three colonnaded terraces linked by axial ramps","why":"Long horizontal porticoes echo the rock strata and ramps maintain a continuous ceremonial axis.","type":"design","format":"situational","prompt":"At Deir el-Bahari a designer must preserve a continuous view toward the cliff while negotiating changes of level. Which composition recreates the approach to Hatshepsut’s sanctuary?"},
   {"row":145,"label":"Concentric courts around a central tower","why":"A central tower would replace the open, linear ascent."},
   {"row":145,"label":"A single causeway to a smooth pyramid","why":"This describes an approach to an Old Kingdom pyramid precinct."},
   {"row":145,"label":"An avenue ending in four seated colossi","why":"Four seated colossi distinguish the great façade at Abu Simbel."}
  ],
  [
   {"row":140,"label":"Temple of Khonsu","why":"The temple served a lunar deity in the Karnak precinct.","type":"structure","format":"direct","prompt":"Which of these Theban temples was built primarily for the service of a lunar deity?"},
   {"row":140,"label":"Ramesseum","why":"The Ramesseum maintained the royal mortuary cult of Ramses II."},
   {"row":140,"label":"Temple of Hatshepsut","why":"This memorial temple served the queen’s mortuary cult at Deir el-Bahari."},
   {"row":140,"label":"Temple of Mentuhotep II","why":"This memorial complex integrated royal burial and worship at Deir el-Bahari."}
  ],
  [
   {"row":65,"label":"Shedu","why":"The reviewer uses Shedu as the masculine designation.","type":"style","format":"direct","prompt":"Which term is paired with Apsasu as the masculine protective spirit in the reviewer’s discussion of Assyrian doorways?"},
   {"row":65,"label":"Apsasu","why":"The reviewer uses Apsasu as the feminine designation.","type":"style","format":"direct","prompt":"In the worksheet’s terminology, what is the feminine counterpart of Shedu?"},
   {"row":65,"label":"Anu","why":"Anu is a sky god associated with Uruk."},
   {"row":65,"label":"Nabu","why":"Nabu is associated with writing and wisdom at Borsippa."}
  ],
  [
   {"row":36,"label":"Access through the roof","why":"Ladders linked the roofscape to the interior where houses shared walls.","type":"design","format":"situational","prompt":"A neighborhood at Çatalhöyük has no room for lanes between adjoining houses. Which means of entry would allow families to reach interior rooms without passing through a neighbor’s house?"},
   {"row":36,"label":"A front door onto a street","why":"This requires a ground-level street beside the house."},
   {"row":36,"label":"A passage through adjoining rooms","why":"This would make adjacent households part of the circulation path."},
   {"row":36,"label":"A detached entrance portico","why":"A projecting porch requires open ground at the entrance."}
  ],
  [
   {"row":36,"label":"Burial beneath house floors","why":"The dead could remain within the setting of family life at Çatalhöyük.","type":"function","format":"situational","prompt":"A trench beneath successive domestic platforms at Çatalhöyük reveals human remains below renewed plaster floors. Which practice explains the deposits?"},
   {"row":36,"label":"Cremation in a detached enclosure","why":"A separate cremation ground would lie outside the house."},
   {"row":36,"label":"Interment inside a passage grave","why":"A narrow corridor would lead into a distinct burial chamber."},
   {"row":36,"label":"Burial in a cliff necropolis","why":"This requires chambers excavated into a rock face away from the house."}
  ],
  [
   {"row":24,"label":"Horseshoe of trilithons","why":"Five great lintelled pairs form the inner horseshoe at Stonehenge.","type":"design","format":"situational","prompt":"A plan of Stonehenge loses the layer immediately around its central space. Which arrangement of the largest lintelled pairs should be restored inside the outer circle?"},
   {"row":24,"label":"Parallel avenues of menhirs","why":"Long parallel alignments characterize Carnac."},
   {"row":24,"label":"A single three-sided cove","why":"Three upright slabs leave a single side open."},
   {"row":24,"label":"A roofed passage grave","why":"A passage grave has an enclosed chamber reached by a corridor."}
  ],
  [
   {"row":27,"label":"Preservation of clan memory","why":"Communal tombs could tie successive generations to a shared place.","type":"function","format":"direct","prompt":"What social purpose could a lasting barrow serve when several generations of a lineage were buried beneath the same mound?"},
   {"row":27,"label":"Distribution of surplus grain","why":"Granaries supported storage and redistribution of agricultural produce."},
   {"row":27,"label":"Regulation of seasonal grazing","why":"This would require evidence of herding and land management."},
   {"row":27,"label":"Supervision of exchange","why":"A trading center would organize the movement of goods."}
  ],
  [
   {"row":61,"label":"Dur-Sharrukin","why":"The ancient city name means fortress of Sargon. Its site is modern Khorsabad.","type":"facts","format":"situational","prompt":"A catalog identifies the modern excavation site as Khorsabad but omits the ancient name of Sargon II’s capital. Which name should be restored?"},
   {"row":61,"label":"Nineveh","why":"This was the capital associated with Sennacherib’s Southwest Palace."},
   {"row":61,"label":"Kalhu","why":"Kalhu is the ancient name of Nimrud."},
   {"row":61,"label":"Ashur","why":"This earlier city gave its name to the Assyrian kingdom."}
  ],
  [
   {"row":72,"label":"Marduk — Babylon","why":"Etemenanki belonged to the sacred precinct of Babylon’s patron god.","type":"dedication","format":"situational","prompt":"A proposed exhibition card describes Etemenanki as a possible historical source for the Tower of Babel. Which dedication and location complete the card?"},
   {"row":72,"label":"Nanna — Ur","why":"This pairing belongs to Ur-Nammu’s temple tower."},
   {"row":72,"label":"Anu — Uruk","why":"The White Temple stood in Anu’s precinct at Warka."},
   {"row":72,"label":"Nabu — Borsippa","why":"Birs Nimrud is the ruined tower of Nabu."}
  ],
  [
   {"row":73,"label":"Amytis of Media","why":"Tradition says she missed the hills of her homeland.","type":"person","format":"direct","prompt":"For whom was Nebuchadnezzar II traditionally said to have built a terraced garden to recall a mountainous homeland?"},
   {"row":73,"label":"Nefertari","why":"She was the great royal wife of Ramses II."},
   {"row":73,"label":"Hatshepsut","why":"She ruled Egypt in Dynasty 18."},
   {"row":73,"label":"Cleopatra VII","why":"She ruled in the late Ptolemaic period."}
  ],
  [
   {"row":79,"label":"Royal receptions and tribute","why":"The grand stairs and audience halls staged formal encounters between the king and delegations.","type":"function","format":"situational","prompt":"At Persepolis, reliefs accompany delegations bearing gifts up paired stairs toward great audience halls. Which activity best explains the organization of the terrace?"},
   {"row":79,"label":"Burial of provincial governors","why":"Provincial burials are a feature of Beni Hasan."},
   {"row":79,"label":"Distribution of irrigation water","why":"This would center on controlled channels and basins."},
   {"row":79,"label":"Defense of a river crossing","why":"A crossing fort would emphasize river surveillance and rapid military access."}
  ],
  [
   {"row":81,"label":"Darius I, Xerxes I, Artaxerxes I and Darius II","why":"These four rulers are traditionally associated with the cliff tombs at Naqsh-e Rostam.","type":"person","format":"direct","prompt":"Which group is traditionally associated with the four Achaemenid cliff tombs at Naqsh-e Rostam?"},
   {"row":81,"label":"Cyrus II, Xerxes I, Artaxerxes I and Darius II","why":"Cyrus’s freestanding tomb is at Pasargadae."},
   {"row":81,"label":"Darius I, Xerxes I, Artaxerxes II and Artaxerxes III","why":"The last two rulers are associated with rock tombs overlooking Persepolis."},
   {"row":81,"label":"Cyrus II, Darius I, Artaxerxes II and Darius III","why":"This group conflates Pasargadae, Naqsh-e Rostam and later tombs."}
  ],
  [
   {"row":81,"label":"A columned palace front","why":"The central band of the cliff façade imitates a royal building front.","type":"design","format":"situational","prompt":"A close view of a cross-shaped tomb at Naqsh-e Rostam shows an entrance flanked by carved supports and beam ends. What building form was reproduced in the rock?"},
   {"row":81,"label":"A recessed ziggurat platform","why":"The receding stages of a ziggurat give it a stepped silhouette."},
   {"row":81,"label":"A crenellated city parapet","why":"A defensive parapet is marked by alternating high and low sections."},
   {"row":81,"label":"A vaulted service corridor","why":"A vaulted route would emphasize a curved soffit and passage depth."}
  ],
  [
   {"row":83,"label":"Planned urban infrastructure","why":"Consistent blocks, drains, stores and reservoirs imply coordinated construction beyond the household.","type":"facts","format":"situational","prompt":"A Harappan survey records standardized bricks, neighborhood drains, large grain stores and catchment basins serving several districts. What conclusion is best supported by this combination?"},
   {"row":83,"label":"Exclusively seasonal occupation","why":"Durable infrastructure serving several districts favors long occupation."},
   {"row":83,"label":"Dependence on royal tomb building","why":"This would require evidence of royal burial monuments."},
   {"row":83,"label":"Uncoordinated household expansion","why":"Shared gradients and repeated street dimensions imply coordination."}
  ],
  [
   {"row":93,"label":"Basalt","why":"The great Olmec portrait heads were carved from volcanic boulders.","type":"materials","format":"direct","prompt":"What material did Olmec sculptors use for the colossal helmeted heads?"},
   {"row":93,"label":"Limestone","why":"This sedimentary stone was common in Maya construction in Yucatán."},
   {"row":93,"label":"Adobe","why":"This is unfired earthen masonry."},
   {"row":93,"label":"Alabaster","why":"A fine translucent stone was used for vessels and carved objects."}
  ],
  [
   {"row":94,"label":"A sign for zero","why":"A placeholder for an empty position supports positional notation in Maya calendrical calculations.","type":"facts","format":"situational","prompt":"A Maya date inscription must distinguish a period containing no units from one where the place has been omitted. Which mathematical contribution allows the scribe to do so?"},
   {"row":94,"label":"A royal emblem glyph","why":"An emblem identifies a dynastic or political affiliation."},
   {"row":94,"label":"A lunar observation","why":"Observing the moon establishes phases, not empty number positions."},
   {"row":94,"label":"A solstice marker","why":"A sightline to the sun marks a seasonal extreme."}
  ],
  [
   {"row":94,"label":"Copán","why":"The Honduran city preserves a grand stair with a long dynastic inscription.","type":"structure","format":"situational","prompt":"Field notes from Honduras describe a stair whose risers carry a long sequence of glyphs recounting dynastic history. Which Maya city is under study?"},
   {"row":94,"label":"Palenque","why":"The Temple of the Inscriptions houses the tomb of Pakal in Chiapas.","type":"structure","format":"direct","prompt":"Which Maya city in Chiapas is associated with the Temple of the Inscriptions and the tomb of Pakal?"},
   {"row":94,"label":"Tikal","why":"This Guatemalan city contains the Temple of the Great Jaguar."},
   {"row":94,"label":"Chichén Itzá","why":"El Castillo and the Great Ball Court are Yucatán landmarks."}
  ],
  [
   {"row":103,"label":"Closely fitted dry-stone masonry","why":"Carefully dressed blocks fit tightly together without thick mortar joints.","type":"design","format":"situational","prompt":"A survey of a high-status building at Machu Picchu finds irregular stone blocks fitted so closely that no continuous mortar joint can be detected. Which technique is evident?"},
   {"row":103,"label":"Glazed brick facing","why":"A thin fired surface supplies the colored finish of Babylonian monuments."},
   {"row":103,"label":"Rubble core with stucco facing","why":"This uses a continuous render to conceal an irregular core."},
   {"row":103,"label":"Mudbrick bonded in clay mortar","why":"This assembly uses molded earth units and visible bedding material."}
  ],
  [
   {"row":119,"label":"Hieroglyphic inscriptions","why":"Pictures can function as written signs recording royal names and ritual texts.","type":"style","format":"direct","prompt":"Which wall treatment records Egyptian royal names in cartouches and can be read as a system of writing?"},
   {"row":119,"label":"Low-relief scenes","why":"These represent figures modeled slightly above the background."},
   {"row":119,"label":"Polychrome glazing","why":"A fired surface supplies color to glazed units."},
   {"row":119,"label":"Plant capitals","why":"These are sculpted heads of columns derived from vegetation."}
  ],
  [
   {"row":124,"label":"Ka","why":"The deceased’s vital essence was sustained by offerings and represented through a statue.","type":"style","format":"direct","prompt":"Which aspect of the deceased was believed to receive sustenance from offerings brought to a mastaba chapel?"},
   {"row":124,"label":"Serdab","why":"This is the chamber that sheltered the statue."},
   {"row":124,"label":"Stele","why":"This is an upright commemorative slab."},
   {"row":124,"label":"Sarcophagus","why":"This is a coffin containing or protecting the body."}
  ],
  [
   {"row":124,"label":"Chapel and serdab","why":"The offering area and sealed statue chamber occupied the upper structure.","type":"function","format":"situational","prompt":"A section of a mastaba must show two spaces within the structure above ground, one accessible to relatives and the other sealed. Which pair should be drawn?"},
   {"row":124,"label":"Shaft and burial chamber","why":"The shaft descended to a room below ground."},
   {"row":124,"label":"Burial chamber and sarcophagus","why":"Both belong below the superstructure."},
   {"row":124,"label":"Offering chapel and coffin chamber","why":"These functions were separated vertically."}
  ],
  [
   {"row":135,"label":"A concealed entrance with excavated corridors","why":"Access to the hidden chambers could be restricted without advertising the burial location.","type":"design","format":"situational","prompt":"An architect is concerned that a tall external monument advertises the chamber’s location. Which feature of a rock-hewn tomb directly addresses that concern?"},
   {"row":135,"label":"A broad causeway to the portal","why":"An exposed processional route draws attention to the entrance."},
   {"row":135,"label":"A freestanding pyramidion","why":"An elevated marker emphasizes visibility."},
   {"row":135,"label":"A taller battered superstructure","why":"A high masonry mass makes a burial conspicuous."}
  ],
  [
   {"row":139,"label":"Pharaoh and authorized priests","why":"Access narrowed toward the divine image at the heart of the temple.","type":"person","format":"direct","prompt":"Who could conduct the innermost cult service before the divine image in a traditional Egyptian temple?"},
   {"row":139,"label":"Visiting merchants and porters","why":"Delivery of supplies did not grant entry to the sanctuary."},
   {"row":139,"label":"All residents of the temple town","why":"Festival participation did not imply access to the divine image inside."},
   {"row":139,"label":"Any scribe and his assistants","why":"Literacy alone did not confer ritual authority."}
  ],
  [
   {"row":141,"label":"Pylon → open court → hypostyle hall → sanctuary","why":"The axis progresses from a monumental threshold through open and roofed spaces to a restricted shrine.","type":"design","format":"situational","prompt":"A plan has lost its room labels. Starting at the monumental gateway of a typical Egyptian cult temple and moving inward, which sequence should the architect restore?"},
   {"row":141,"label":"Pylon → hypostyle hall → open court → sanctuary","why":"This reverses the characteristic positions of the court and columned hall."},
   {"row":141,"label":"Open court → sanctuary → pylon → hypostyle hall","why":"This puts the sanctuary before the monumental entrance."},
   {"row":141,"label":"Pylon → sanctuary → open court → hypostyle hall","why":"The most restricted shrine belongs deeper inside the complex."}
  ],
  [
   {"row":142,"label":"Solar penetration to the inner shrine","why":"Low sunlight travels down the temple axis on two occasions each year.","type":"facts","format":"situational","prompt":"A model of the Great Temple at Abu Simbel reproduces its façade but rotates its long axis. Which original phenomenon is most sensitive to that change?"},
   {"row":142,"label":"The frontal symmetry of the colossi","why":"Rotation of the entire building preserves the arrangement of its figures."},
   {"row":142,"label":"The depth of the carved halls","why":"Depth is a dimension of the plan and remains unchanged by rotation."},
   {"row":142,"label":"The spacing of the interior piers","why":"Spacing is unchanged when the whole plan rotates."}
  ],
  [
   {"row":146,"label":"Khnum","why":"The ram-headed creator is closely associated with Elephantine and the Nile flood.","type":"dedication","format":"direct","prompt":"Which creator god worshipped at Elephantine was shown fashioning humans on a potter’s wheel?"},
   {"row":147,"label":"Hathor","why":"Music, joy and love are associated with the goddess of Dendera.","type":"dedication","format":"direct","prompt":"Which goddess of joy and music was honored in the temple whose outer wall depicts Cleopatra VII and Caesarion?"},
   {"row":150,"label":"Khonsu","why":"The lunar son of Amun and Mut had a temple at Karnak.","type":"dedication","format":"direct","prompt":"Which lunar god completes the Theban triad with Amun and Mut?"},
   {"row":152,"label":"Ihy","why":"This divine child of Hathor was associated with music at Dendera.","type":"dedication","format":"direct","prompt":"Which child of Hathor associated with music is named alongside Horus in the reviewer’s discussion of birth houses?"}
  ],
  [
   {"row":147,"label":"Dendera zodiac","why":"The circular celestial relief occupied a chapel in the roof complex.","type":"facts","format":"situational","prompt":"A circular relief maps constellations and zodiac signs inside a roof chapel of the Temple of Hathor. Which work is being documented?"},
   {"row":147,"label":"Abydos King List","why":"This records royal names rather than constellations."},
   {"row":147,"label":"Dream Stele","why":"This commemorates Thutmose IV’s encounter with the Sphinx."},
   {"row":147,"label":"Rosetta decree","why":"This priestly decree survives in three scripts."}
  ],
  [
   {"row":149,"label":"Agilkia Island","why":"The monuments of Philae were reassembled on nearby Agilkia.","type":"location","format":"situational","prompt":"A relocation plan calls for the dismantled monuments of Philae to be reassembled above the rising reservoir. Which island received them?"},
   {"row":149,"label":"Elephantine Island","why":"This island is associated with the temple of Khnum."},
   {"row":149,"label":"Philae Island","why":"This was the original setting before relocation."},
   {"row":149,"label":"Sehel Island","why":"This island near Aswan is known for the Famine Stele."}
  ],
  [
   {"row":150,"label":"Ramses III","why":"The major construction of Khonsu’s temple at Karnak began in Dynasty 20.","type":"patron","format":"direct","prompt":"Which Twentieth Dynasty ruler began the surviving temple of the moon god at Karnak?"},
   {"row":150,"label":"Ramses II","why":"He built the Abu Simbel temples during Dynasty 19."},
   {"row":150,"label":"Seti I","why":"He preceded Ramses II and built his memorial temple at Abydos."},
   {"row":150,"label":"Amenhotep III","why":"His major construction at Luxor belongs to Dynasty 18."}
  ],
  [
   {"row":157,"label":"Pyramidion","why":"A miniature pyramid caps the tapering shaft.","type":"design","format":"direct","prompt":"What is the small pyramidal termination at the top of an obelisk called?"},
   {"row":157,"label":"Shaft","why":"This is the tall tapering body between base and tip."},
   {"row":157,"label":"Pedestal","why":"This block supports the monolith at its foot."},
   {"row":157,"label":"Cavetto","why":"This is the concave cornice profile of an Egyptian wall."}
  ],
  [
   {"row":158,"label":"London and New York","why":"The two Heliopolitan obelisks known as Cleopatra’s Needles stand on the Thames and in Central Park.","type":"location","format":"situational","prompt":"A curator traces two monuments erected under Thutmose III at Heliopolis and later moved to Alexandria. In which cities are the two Cleopatra’s Needles now displayed?"},
   {"row":158,"label":"Rome and Paris","why":"The Lateran and Place de la Concorde obelisks came from Karnak and Luxor respectively."},
   {"row":158,"label":"Paris and London","why":"The Paris shaft belonged to the pair at Luxor."},
   {"row":158,"label":"New York and Rome","why":"The Lateran shaft came from Karnak."}
  ],
  [
   {"row":167,"label":"Crook and flail","why":"Crossed royal regalia identify the mummiform Osiride pose.","type":"facts","format":"situational","prompt":"A fragment from a royal memorial temple preserves crossed forearms on a wrapped figure attached to a pier. Which paired objects should a reconstruction place in its hands?"},
   {"row":167,"label":"Lotus and papyrus","why":"These paired plants appear as ornamental emblems of growth."},
   {"row":167,"label":"Solar disk and wings","why":"This protective emblem frequently spans a doorway."},
   {"row":167,"label":"Stylus and tablet","why":"These are writing implements associated with record keeping."}
  ],
  [
   {"row":110,"label":"Old Kingdom → Middle Kingdom → New Kingdom → Ptolemaic period","why":"Royal pyramid building preceded reunification, the Theban empire and finally the Macedonian dynasty.","type":"date","format":"situational","prompt":"A gallery opens with the Giza pyramids, continues with Mentuhotep II’s terraces and Abu Simbel, and closes with the temple at Edfu. Which sequence matches the monuments?"},
   {"row":110,"label":"Middle Kingdom → Old Kingdom → New Kingdom → Ptolemaic period","why":"Giza predates the reign of Mentuhotep II."},
   {"row":110,"label":"Old Kingdom → New Kingdom → Middle Kingdom → Ptolemaic period","why":"Mentuhotep II ruled before Ramses II."},
   {"row":110,"label":"Old Kingdom → Middle Kingdom → Ptolemaic period → New Kingdom","why":"The great royal works in Nubia predate the Ptolemies."}
  ],
  [
   {"row":131,"label":"Third Dynasty","why":"Djoser and the Step Pyramid belong to Dynasty 3.","type":"date","format":"direct","prompt":"In which dynasty did royal tomb construction reach the six-stage stone form at Saqqara under Djoser?"},
   {"row":133,"label":"Fourth Dynasty","why":"Sneferu and the builders of the main Giza pyramids belonged to Dynasty 4.","type":"date","format":"direct","prompt":"Which dynasty includes both the major experiments at Dahshur and the construction of the three principal pyramids at Giza?"},
   {"row":127,"label":"Fifth Dynasty","why":"The mastabas of Ti and Ptahshepses belong to Dynasty 5.","type":"date","format":"direct","prompt":"To which dynasty do the mastabas of Ti at Saqqara and Ptahshepses at Abusir belong?"},
   {"row":127,"label":"Sixth Dynasty","why":"The viziers Mereruka and Kagemni served Teti in Dynasty 6.","type":"date","format":"direct","prompt":"Which dynasty saw the construction of the great private tombs beside Teti’s pyramid?"}
  ],
  [
   {"row":91,"label":"1521 CE","why":"The fall of Tenochtitlan ended the Aztec imperial capital’s independence.","type":"date","format":"direct","prompt":"In what year did Tenochtitlan fall to the coalition led by Cortés?"},
   {"row":102,"label":"1533 CE","why":"Pizarro’s forces entered Cusco in this year.","type":"date","format":"direct","prompt":"In which year did Pizarro’s forces enter the Inca capital of Cusco?"},
   {"row":100,"label":"1325 CE","why":"The traditional founding date of Tenochtitlan precedes the Spanish conquest.","type":"date","format":"direct","prompt":"Which year traditionally marks the founding of Tenochtitlan on Lake Texcoco?"},
   {"row":91,"label":"1492 CE","why":"This marks Columbus’s first Atlantic crossing to the Americas."}
  ],
  [
   {"row":166,"label":"1822","why":"Champollion presented his decipherment in the nineteenth century.","type":"date","format":"direct","prompt":"In what year did Champollion announce his breakthrough in reading Egyptian hieroglyphs?"},
   {"row":137,"label":"1922","why":"Carter located the entrance to KV62 in the twentieth century.","type":"date","format":"direct","prompt":"In what year was Tutankhamun’s tomb discovered in the Valley of the Kings?"},
   {"row":166,"label":"1799","why":"The Rosetta Stone was discovered during the French expedition in Egypt."},
   {"row":137,"label":"1912","why":"The bust of Nefertiti was discovered at Amarna in this year."}
  ]
 ];
 function build(topics, legacy) {
   const rows = new Map(topics.filter(t=>t.sourceRow>=2 && t.sourceRow<=168).map(t=>[t.sourceRow,t]));
   const replaced = new Set([...rows.values()].map(t=>t.id));
   const result = [];
   for(const group of groups) {
     for(const entry of group) {
       const {row,label,why,prompt,type,format} = entry;
       const t = rows.get(row);
       if(!prompt || !t) continue;
       const key = label.normalize('NFD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
       const id = 'hoa-early-'+row+'-'+key;
       result.push({id,topic:t.id,family:t.id,era:t.era,type,format,prompt,hoaEarly:true,
         correct:{label,why}, others:group.filter(e=>e!==entry).map(e=>({label:e.label,why:e.why,row:e.row}))});
     }
   }
   return result.concat(legacy.filter(q=>!replaced.has(q.topic)));
 }
 function options(q,difficulty,shuffle) {
   const list=shuffle(q.others);
   // Prefer alternatives from the same detailed row on hard, and different rows on easy.
   if(difficulty!=='medium'){
     const match=o=>Number(q.topic==='hoa-source-row-'+o.row);
     list.sort((a,b)=>(match(b)-match(a))*(difficulty==='hard'?1:-1));
   }
   return shuffle([q.correct,...list.slice(0,3)].map(({label,why},i)=>({label,why,correct:i===0})));
 }
 return {build,options};
})();
