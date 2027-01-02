// Greek and Roman HOA. Each group is a pool of related alternatives.
// [worksheet row, choice, teaching note, optional stem]. ! marks a situation.
const hoaClassicalQuiz = (() => {
 const pools = [
  ["facts", [
    [175, "Mountain barriers", "Ridges separated the plains and encouraged independent settlements.", "!A map shows neighboring Greek communities governing themselves despite short distances between them. What made overland contact difficult?"],
    [175, "Maritime trade", "Islands and sheltered coasts favored travel by sea.", "!A merchant must reach scattered Aegean islands with heavy cargo. Which activity linked their markets?"],
    [176, "Clear, intense light", "Sun and shadow made fine contours legible from a distance.", "Which climatic condition helped Greek builders emphasize precise mouldings?"],
    [176, "Mild outdoor conditions", "An agreeable climate supported gatherings in unroofed spaces.", "!Courts, public ceremonies and performances often took place outdoors. What made this practical in Greece?"],
    [178, "Athletic and religious festivals", "Games and public celebrations combined worship with competition.", "What social custom brought large crowds to the athletic grounds at Olympia?"]
  ]],
  ["style", [
    [180, "Minoan", "Court-centered palaces at Knossos on Crete reflect a seafaring Bronze Age culture.", "!An excavator uncovers a large Cretan palace with painted rooms around a court and little defensive walling. Which tradition fits?"],
    [181, "Mycenaean", "Late Helladic rulers built fortified mainland centers around a megaron.", "!A mainland citadel has massive walls, a throne hall and nearby beehive tombs. Which culture built it?"],
    [182, "Hellenic", "The Classical phase emphasized temples, mathematical proportion and optical refinement.", "Which period includes the fifth-century BCE rebuilding of the Athenian Acropolis under Pericles?"],
    [183, "Hellenistic", "After Alexander’s death in 323 BCE, Greek culture spread across successor kingdoms until Rome absorbed Ptolemaic Egypt.", "Which period saw the monumental civic terraces of Pergamon flourish under Alexander’s successors?"]
  ]],
  ["dedication", [
    [177, "Aphrodite", "Goddess of love and beauty, often represented with a dove.", "Which Greek goddess corresponds to the Roman Venus?"],
    [177, "Apollo", "Music, poetry and prophecy belong to Apollo. His oracle was at Delphi.", "!A sacred complex contains a temple where the Pythia delivered oracles. Whose sanctuary was it?"],
    [177, "Ares", "The warrior god corresponds to Mars in Rome.", "Which Greek god of war was identified with Mars?"],
    [177, "Artemis", "The virgin huntress, sister of Apollo, had a great sanctuary at Ephesus.", "Whose Ionic temple at Ephesus was counted among the ancient Seven Wonders?"],
    [177, "Athena", "Goddess of wisdom and patron of Athens, often shown with an owl.", "!A sculptor places an owl, helmet and shield beside the patron deity of the Athenian citadel. Who is represented?"],
    [177, "Demeter", "The grain goddess and her daughter Persephone were central to the Eleusinian Mysteries.", "Which Greek goddess presided over grain and agriculture?"],
    [177, "Dionysus", "God of wine and the dramatic festivals of Athens.", "In whose honor did Athenians hold competitions in tragedy and comedy?"],
    [177, "Hephaestus", "Patron of smiths and metalworkers, associated with fire and the forge.", "!Metalworkers dedicate a shrine to the divine smith. Which god would a hammer and anvil identify?"],
    [177, "Hera", "Queen of the gods and protector of marriage.", "Which goddess was honored as the wife of Zeus?"],
    [177, "Heracles", "The hero born to Zeus and Alcmene is known for twelve labors.", "Which Greek hero is represented by a lion skin and club?"],
    [177, "Hermes", "The messenger of the gods protected travelers and traders.", "Which Greek messenger god is identified by winged sandals and a herald’s staff?"],
    [177, "Hestia", "Goddess of the hearth in both household and city.", "!Officials keep a civic flame burning in the prytaneion. Which goddess does it honor?"],
    [177, "Nike", "The personification of victory often appears with wings and a wreath.", "What Greek personification of victory gave her name to the small Ionic temple beside the Propylaea?"],
    [177, "Pan", "A rustic deity associated with shepherds, flocks and reed pipes.", "Which god guarded shepherds and their flocks?"],
    [177, "Poseidon", "Lord of the sea, symbolized by the trident.", "!A coastal sanctuary at Cape Sounion overlooks the Aegean. Which god of the sea was worshipped there?"],
    [177, "Zeus", "The sky god ruled Olympus and held the thunderbolt.", "To whom was the great temple in the Altis at Olympia dedicated?"],
    [197, "Asclepius", "Healing sanctuaries honored this god, represented by a serpent and staff.", "Which god was worshipped at the healing center of Epidaurus?"]
  ]],
  ["person", [
    [178, "Pericles", "Athenian statesman who sponsored the fifth-century Acropolis program.", "Who directed Athenian policy during the building of the Parthenon?"],
    [182, "Alexander the Great", "The Macedonian king conquered Persia and Egypt. His death marks a change of period.", "Whose death in 323 BCE marks the end of Classical Greek history?"],
    [192, "Minos", "Legendary Cretan ruler whose palace is associated with the Labyrinth.", "Which ruler in Greek mythology commissioned Daedalus to build the Labyrinth?"],
    [192, "Agamemnon", "The legendary ruler of Mycenae led the expedition against Troy.", "Which legendary ruler of Mycenae led the Greek forces at Troy?"],
    [182, "Aristotle", "The philosopher associated with the Lyceum tutored Alexander.", "Which Greek philosopher taught the young Alexander?"]
  ]],
  ["design", [
    [179, "Hippodamian grid", "Streets cross at right angles to form regular blocks, as at Priene.", "!A hillside town keeps its streets perpendicular even where cross streets become stairs. Which planning system is evident?"],
    [182, "Polis", "A politically independent city-state included its urban center and territory.", "What was the Greek political unit comprising an independent urban center and its surrounding territory?"],
    [196, "Temenos", "A boundary sets sacred land apart from ordinary uses. It can include several shrines.", "!A boundary stone marks the land reserved for a god, including the altar and several buildings. What is the entire enclosure called?"],
    [197, "Acropolis", "The high fortified part of a city became a sacred precinct at Athens.", "What term literally means high city and describes the hill crowned by the Parthenon?"],
    [213, "Agora", "The open marketplace and civic meeting ground of a Greek city.", "!A merchant sets up between public offices and stoas in the central open square. Where is he?"],
    [198, "Forum", "The corresponding Roman civic center accommodated commerce and public business.", "Which Roman urban space was the civic equivalent of the Greek agora?"]
  ]],
  ["materials", [
    [187, "Marble", "Fine grain permits crisp carving in capitals and mouldings.", "Which stone from Mount Pentelikon gave the Parthenon its finely carved white surfaces?"],
    [187, "Limestone", "Local sedimentary building stone could receive a stucco finish.", "Which common Greek building stone becomes marble through metamorphism?"],
    [186, "Timber", "Early posts, beams and rafters supplied models later copied in stone.", "What material furnished the structural forms imitated in Greek “carpentry in marble”?"],
    [187, "Terracotta", "Fired clay was suitable for tiles and painted roof ornaments.", "!Roof fragments have a reddish ceramic body and painted faces. Which material was used?"],
    [186, "Lead", "Molten lead filled the space around metal fastenings.", "!An iron clamp connects two marble blocks. Which soft metal was poured around it to secure the joint?"]
  ]],
  ["design", [
    [186, "Trabeation", "Posts support straight horizontal beams in a post-and-lintel system.", "Which system transfers the weight of an architrave directly to the columns beneath it?"],
    [186, "Roof truss", "A triangular frame spans a room without a continuous row of interior posts.", "!A hall needs a broad clear floor below a pitched timber roof. Which frame carries the rafters across the span?"],
    [193, "Corbelling", "Overlapping horizontal courses close a circular chamber to make a false dome.", "!Each ring of masonry projects beyond the one below until the opening closes. How was the Treasury of Atreus roofed?"],
    [254, "Arcuation", "A curved compression structure transmits thrust to its supports.", "Which structural principle do successive semicircular spans of a Roman aqueduct illustrate?"]
  ]],
  ["materials", [
    [186, "Cyclopean masonry", "Huge, often irregular boulders make up the walls of Tiryns.", "!A citadel wall consists of stones so large that legend credited giants with laying them. What is this masonry?"],
    [186, "Polygonal masonry", "Closely fitted stones present many-sided faces.", "Which masonry is classified by irregular, many-sided joints on the exposed wall face?"],
    [186, "Rectangular masonry", "Dressed blocks show square corners and straight beds.", "!A survey records squared faces, horizontal beds and vertical joints throughout a wall. Which finish fits?"],
    [186, "Inclined blockwork", "Blocks are set on a slope instead of level beds.", "Which Greek wall treatment is distinguished by obliquely laid courses?"]
  ]],
  ["design", [
    [185, "Optical refinement", "Small adjustments to apparently straight forms improve their distant appearance.", "!A survey finds a deliberate rise toward the middle of the Parthenon platform. What explains this departure from a straight line?"],
    [185, "Carpentry in marble", "A stone order reproduces features associated with earlier wooden construction.", "Which expression describes the survival of timber construction details in Greek stone temples?"],
    [188, "Moulding", "A continuous shaped profile catches light along a projecting or recessed edge.", "What linear architectural detail produces a delicate change of shadow along a cornice?"],
    [182, "Lacunaria", "Recessed ceiling panels are also called coffers.", "!Looking up from a temple porch, a visitor sees a grid of sunken ceiling panels. What is their classical name?"],
    [179, "Fresco", "Pigment applied to fresh plaster becomes part of the wall finish.", "Which painting technique produced colored scenes on wet plaster in Aegean palaces?"]
  ]],
  ["design", [
    [186, "Clerestory", "Openings high in the wall admit light above adjacent roofs.", "!A raised central roof leaves a strip of wall for windows above the side aisles. Name this lighting feature."],
    [186, "Marble skylight", "Thin translucent slabs filter light down through the roof.", "!A windowless cella receives diffuse light through translucent stone overhead. Which detail admits it?"],
    [200, "Hypaethral opening", "A roofless central space exposes the interior directly to the sky.", "Which lighting arrangement leaves a large part of the temple interior open to the sky?"],
    [267, "Oculus", "A circular aperture crowns the Pantheon dome.", "What admits a moving shaft of sunlight through the center of the Pantheon dome?"]
  ]],
  ["location", [
    [189, "East", "Greek temples commonly faced the rising sun, with exceptions.", "What was the usual direction of the entrance front of a Greek temple?"],
    [189, "West", "The rear of an east-facing temple lies toward sunset."],
    [189, "North", "Looking east, north is on the left."],
    [189, "South", "Looking east, south is on the right."]
  ]],
  ["structure", [
    [191, "Lion Gate", "At Mycenae two heraldic animals flank a column over the gate lintel, about 1250 BCE.", "!At a fortress entrance a triangular relief fills the space above a massive lintel. Two lions face a central column. Identify the entrance."],
    [192, "Palace of Tiryns", "Homer’s mighty-walled stronghold has narrow approaches, galleries and a central megaron.", "Which mainland palace is famous for its massive casemate galleries and Homeric reputation for mighty walls?"],
    [192, "Palace of Mycenae", "Agamemnon’s legendary seat occupied the citadel above the Lion Gate.", "Which palace overlooked the Lion Gate and the royal burial circles?"],
    [192, "Palace of Knossos", "Minos, Daedalus and the Minotaur belong to the legend attached to this Cretan palace.", "Which palace is traditionally associated with the Labyrinth?"],
    [193, "Treasury of Atreus", "Mycenaean royal tomb with a roughly 15 m chamber and a 36 m approach. The owner's identity remains unknown.", "!A long open passage ends at a monumental doorway with half-columns. Inside is a circular corbelled burial chamber at Mycenae. Name the monument."],
    [224, "Mausoleum at Halicarnassus", "The Carian tomb of Mausolus had an Ionic colonnade and stepped pyramidal crown.", "Which funerary monument of Caria gave its name to a class of monumental tombs?"]
  ]],
  ["design", [
    [191, "Relieving triangle", "The space over the lintel diverts masonry loads toward the jambs.", "!Two courses converge above a gateway to spare its long stone beam the weight of the wall. What feature occupies the space between them?"],
    [193, "Dromos", "A long open approach leads into the burial chamber.", "Which part of the Treasury of Atreus is approximately 36 m long and 6 m wide?"],
    [193, "Tholos tomb", "The beehive form is made from inward-stepping rings of ashlar.", "Which Aegean tomb type has a circular royal chamber roofed by a false dome?"],
    [193, "Rock-cut chamber tomb", "A chamber is hollowed out of the hillside at the end of an approach.", "!A rectangular burial room retains the native rock as its ceiling and walls. What type of tomb is it?"],
    [194, "Megaron", "A porch and vestibule lead to a long throne hall with a central hearth.", "Which rectangular hall served as the center of royal authority in a Mycenaean palace?"]
  ]],
  ["design", [
    [194, "Prothyron", "Entrance feature before the porch.", "Which feature stands immediately before the open porch of a Greek dwelling?"],
    [194, "Prodomos", "The open porch precedes the vestibule and hall.", "Which part of a megaron forms its open entrance porch?"],
    [194, "Prostas", "An anteroom leads into the principal room.", "Which space gives its name to a Greek house type with an anteroom before the main room?"],
    [194, "Domos", "The main room could contain the hearth and throne.", "!Past the vestibule, a visitor reaches the principal room of a megaron. Which room has the central fire?"],
    [194, "Thalamos", "A private chamber often served as a bedroom.", "Which Greek domestic chamber served as private sleeping quarters?"],
    [194, "Thyroreion", "The entry passage leads into the house.", "What was the Greek name for the passage just inside the house door?"],
    [194, "Andron", "A room for male dining and drinking parties.", "!Couches line the walls around a mosaic floor and the door is offset to fit them. Where would a symposium take place?"],
    [194, "Pastas", "A covered veranda faces the courtyard.", "Which house type takes its name from the long roofed walk serving several rooms along one side of a court?"],
    [183, "Peristyle", "Columns enclose the court on all four sides.", "!An affluent Hellenistic house has a garden court with a continuous colonnade on every side. What is this arrangement?"],
    [234, "Apotheca", "Storage room for supplies such as wine.", "Which room held reserve jars of wine in a Greek dwelling?"]
  ]],
  ["structure", [
    [197, "Parthenon", "Main temple of Athena Parthenos with an eight-by-seventeen Doric exterior.", "Which Acropolis temple once housed Phidias’s gold and ivory Athena Parthenos?"],
    [197, "Old Temple of Athena", "An earlier shrine of Athena Polias was destroyed during the Persian sack.", "Which early Acropolis temple of the city goddess was destroyed in 480 BCE before the Periclean program?"],
    [197, "Erechtheion", "An irregular Ionic complex accommodated several cults and changes in level.", "!A temple spans different ground levels and has six sculpted women carrying its south porch. Which temple is it?"],
    [197, "Athena Promachos", "A colossal bronze by Phidias represented Athena defending the city.", "Which freestanding bronze guardian stood between the gateway and temples of the Athenian Acropolis?"],
    [210, "Propylaea", "The monumental entrance organized passage into a sanctuary.", "What architectural name is given to the gateway designed by Mnesicles at the Athenian Acropolis?"],
    [204, "Temple of Athena Nike", "Kallikrates designed this small Ionic temple of Wingless Victory on a bastion.", "!On the bastion beside the Acropolis gateway stands a temple with four Ionic columns at either end. Name it."],
    [197, "Chalkotheke", "Storehouse for bronze equipment and dedications.", "Where were bronze votive gifts kept on the Athenian Acropolis?"],
    [197, "Arrephorion", "Residence of the young girls who served Athena in ritual duties.", "Which building accommodated the Arrephoroi on the Acropolis?"],
    [197, "Altar of Athena", "Sacrifices took place outdoors before the goddess.", "Which outdoor installation received the sacrificial offerings at the end of the Panathenaic procession?"]
  ]],
  ["structure", [
    [197, "Eleusinion", "Athenian sanctuary of Demeter and Kore associated with rites at Eleusis.", "Which Athenian sanctuary was linked with the Eleusinian Mysteries?"],
    [197, "Sanctuary of Artemis Brauronia", "Artemis was associated with rites for young girls at Brauron.", "Which Acropolis precinct linked the goddess of the hunt with rites of girlhood?"],
    [197, "Pandroseion", "Shrine of Pandrosus, associated with Athena’s sacred olive tree.", "Which sanctuary beside the Erechtheion was associated with Athena’s sacred olive tree?"],
    [197, "Sanctuary of Zeus Polieus", "Zeus Polieus protected the polis.", "In which Acropolis precinct was the sky god honored as protector of the city?"],
    [197, "Sanctuary of Pandion", "A shrine honored a legendary king of Athens.", "Which precinct honored the Athenian king who gave his name to the tribe Pandionis?"],
    [197, "Aglaureion", "Aglaurus, daughter of Cecrops, was associated with the oath of young Athenians.", "Which shrine on the Acropolis slope was associated with the ephebic oath?"],
    [197, "Sanctuary of Asclepius", "Patients sought divine healing on the south slope.", "!A pilgrim seeks a cure near the theater on the south slope of the Acropolis. Which precinct should he enter?"],
    [197, "Temenos of Dionysus", "The god of drama had a sacred precinct next to the theater.", "Which sacred enclosure beside the Athenian theater was devoted to the god of wine?"]
  ]],
  ["location", [
    [198, "Miletus", "The Ionian town associated with Hippodamus used an orthogonal street plan.", "Which Ionian city was the home of Hippodamus, the planner associated with the layout of Piraeus?"],
    [198, "Ephesus", "The lower commercial agora and upper state agora had distinct roles.", "!A merchant visits the lower agora for trade and walks uphill to the state agora for public business. In which city?"],
    [198, "Priene", "A strict grid climbs the hillside around an agora near the council house and Athena Polias sanctuary.", "!A survey maps the Sanctuary of Athena Polias and a terraced street grid below Mount Mycale. Identify the planned town."],
    [210, "Eleusis", "The monumental approach led toward the Telesterion, hall of initiation.", "At which site did initiates pass through the propylaea toward the Telesterion?"],
    [210, "Epidaurus", "A monumental gateway gave access to the great healing sanctuary.", "Where did pilgrims approach the sanctuary of Asclepius near the famous Argolid theater?"],
    [223, "Delos", "The Sanctuary of the Bulls stood close to the Sacred Harbor of Apollo’s island.", "Which Cycladic island contains the monument named for sculptured bulls near its Sacred Harbor?"]
  ]],
  ["design", [
    [199, "Crepidoma", "The entire stepped platform carries the temple.", "What name includes all the steps of the Greek temple platform?"],
    [199, "Stereobate", "The lower supporting courses lie below the top step.", "!A drawing brackets the lower steps only, excluding the course carrying the columns. What is marked?"],
    [199, "Stylobate", "Columns stand directly on this uppermost step.", "From which surface would one measure the shaft height of a baseless Greek Doric column?"],
    [199, "Peristasis", "The surrounding range of columns defines the temple perimeter.", "What is the surrounding external colonnade of a Greek temple called?"],
    [199, "Pteroma", "The passage runs between the cella wall and outer columns.", "!Worshippers walk under cover along the outside wall of the cella, inside the surrounding columns. What space are they using?"],
    [199, "Pronaos", "The front porch stands before the naos.", "Which porch is entered just before the principal chamber of a Greek temple?"],
    [199, "Naos", "The cella houses the cult statue.", "!The architect reserves an enclosed central chamber for the deity’s image. Label this room on a Greek temple plan."],
    [199, "Opisthodomos", "Rear chamber or porch, sometimes used for treasure. Epinaos also denotes a rear vestibule.", "What Greek term names the rear compartment often used to keep temple valuables?"]
  ]],
  ["design", [
    [200, "In antis", "Two columns stand between projecting antae at the entrance.", "!The cella side walls extend to frame two porch columns. The rear wall is plain. How is the temple classified?"],
    [200, "Amphi-in-antis", "At both ends the columns stand between projecting wall ends.", "!A measured plan repeats two columns between antae at the front and back. Name this arrangement."],
    [200, "Prostyle", "A single free row fronts the entrance only.", "Which arrangement has a freestanding portico at the front with neither rear nor side colonnades?"],
    [200, "Amphiprostyle", "Free columns form porches at both ends, leaving the flanks clear.", "Which temple layout gives Athena Nike a portico at each end but no side colonnades?"],
    [200, "Peripteral", "One continuous ring of freestanding columns surrounds the cella.", "Which ordinary single-row arrangement surrounds the Parthenon on all four sides?"],
    [200, "Pseudoperipteral", "Engaged columns on the cella imitate a free colonnade.", "!Half-columns project from the side and rear walls of a temple like Portunus. What is the classification?"],
    [200, "Dipteral", "Two complete ranks of columns surround the shrine, as at Ephesus.", "!A visitor crosses two concentric rows of free columns before reaching the cella wall. What is this layout?"],
    [200, "Pseudodipteral", "The inner rank is omitted, leaving a double-width passage, as at Magnesia.", "!Only the outer rank of a planned double colonnade is built. A very wide passage remains around the naos. What is the resulting type?"],
    [200, "Hypaethral", "An interior court or central part is open to the sky.", "Which term classifies a temple by the absence of a roof over its central court?"],
    [200, "Tholos", "A circular building, often encircled by columns, as at Delphi.", "What generic term denotes a round building such as the circular monuments at Delphi and Epidaurus?"]
  ]],
  ["design", [
    [200, "Pycnostyle", "A clear interval of 1½ lower column diameters is the closest of the five.", "Which intercolumniation leaves one and a half diameters clear between shafts?"],
    [200, "Systyle", "The gap measures two lower diameters.", "!Columns 600 mm thick have a clear space of 1.2 m between them. Name the spacing."],
    [200, "Eustyle", "The usual interval is 2¼ diameters, with a wider central opening.", "Which Vitruvian spacing allows 2¼ diameters between ordinary columns and a wider center bay?"],
    [200, "Diastyle", "Adjacent shafts have a clear space of three diameters.", "!A façade has 1 m diameter columns with a clear gap of 3 m. Which spacing applies?"],
    [200, "Araeostyle", "The widest spacing exceeds three diameters, commonly shown as four.", "What is the most widely spaced class, often requiring timber architraves at four diameters?"]
  ]],
  ["design", [
    [200, "Henostyle", "The entrance front has 1 column. Count the front rank only.", "A small porch has one central column. How is the front classified?"],
    [200, "Distyle", "The entrance front has 2 columns. Count the front rank only.", "What term specifies two columns across a temple front?"],
    [200, "Tristyle", "The entrance front has 3 columns. Count the front rank only.", "!A sketch shows two equal bays divided by a central support, with a column at either end. What is the three-column frontage called?"],
    [200, "Tetrastyle", "The entrance front has 4 columns. Count the front rank only.", "The portico of Athena Nike has one column at each corner and two between them. How is this front classified?"],
    [200, "Pentastyle", "The entrance front has 5 columns. Count the front rank only.", "What is the name for a five-column front?"],
    [200, "Hexastyle", "The entrance front has 6 columns. Count the front rank only.", "!At Bassae six Doric columns stand across the entrance. What term belongs on the measured elevation?"],
    [200, "Heptastyle", "The entrance front has 7 columns. Count the front rank only.", "Which term describes the unusual seven-column front of the Temple of Olympian Zeus at Agrigentum?"],
    [200, "Octastyle", "The entrance front has 8 columns. Count the front rank only.", "The Parthenon has seventeen columns along each flank and eight across its entrance. What is its frontal classification?"],
    [200, "Enneastyle", "The entrance front has 9 columns. Count the front rank only.", "Which term denotes the rare nine-column façade?"],
    [200, "Decastyle", "The entrance front has 10 columns. Count the front rank only.", "!A survey at Didyma records ten columns in the front rank of the Temple of Apollo. Name its classification."],
    [200, "Dodecastyle", "The entrance front has 12 columns. Count the front rank only.", "What term identifies a temple with twelve columns across its façade?"]
  ]],
  ["structure", [
    [201, "Parthenon at Athens", "The octastyle peripteral temple combines a Doric exterior with a continuous Ionic frieze.", "!An elevation shows eight columns, a single surrounding rank and triglyphs. Inside, a continuous frieze depicts a procession. Identify the temple."],
    [202, "Temple of Olympian Zeus at Agrigentum", "The unfinished Sicilian temple combined a seven-column front with engaged supports and giant male figures.", "!At Akragas, colossal stone men lie among the ruins of an unfinished Doric temple. Which monument is being surveyed?"],
    [203, "Temple of Apollo Epicurius", "At Bassae a six-column Doric exterior encloses Ionic columns and an early Corinthian capital.", "Which Greek temple at Bassae combined all three Greek orders?"],
    [204, "Temple of Nike Apteros", "Wingless Victory has four Ionic columns across each end and no lateral colonnade.", "Which temple on the Acropolis bastion honors Victory in her wingless aspect?"],
    [205, "Erechtheion at Athens", "The Porch of the Maidens and the uneven Ionic plan distinguish this multiple shrine.", "Which Ionic sanctuary accommodated the cults of Athena Polias and Poseidon on an irregular site?"],
    [206, "Artemision at Ephesus", "The Ionic double colonnade had a traditional count of 127 columns. A fire in 356 BCE prompted rebuilding.", "Which of the Seven Wonders was a dipteral Ionic sanctuary rebuilt after a fire in 356 BCE?"],
    [207, "Monument of Lysicrates", "A circular choragic monument of 334 BCE carried a prize tripod above exterior Corinthian columns.", "!A patron wins a dramatic contest and erects a round Corinthian monument to display the prize tripod. Which Athenian example survives?"],
    [208, "Olympieion at Athens", "The long building history includes Antiochus IV, Cossutius and final completion by Hadrian.", "Which great Corinthian temple of Zeus in Athens was completed under a Roman emperor?"],
    [209, "Tower of the Winds", "The octagonal Horologion combined sundials, a wind vane and a water clock.", "!Eight marble faces bear wind figures and sundials. A water clock once operated inside. Identify the Athenian structure."]
  ]],
  ["architect", [
    [198, "Hippodamus of Miletus", "Fifth-century Ionian planner associated with orthogonal towns and the layout of Piraeus.", "Which planner gave his name to the Greek grid system?"],
    [201, "Ictinus", "Iktinos worked with Callicrates on the Parthenon and is traditionally linked to Bassae.", "Which Parthenon architect is also credited with Apollo’s temple at Bassae?"],
    [204, "Callicrates", "Kallikrates worked on the Parthenon and designed the small temple of Athena Nike.", "Which colleague of Ictinus designed the tetrastyle shrine on the Acropolis bastion?"],
    [210, "Mnesicles", "Mnesikles designed the Propylaea under Pericles. Attribution of the Erechtheion is uncertain.", "Who designed the monumental entrance to the Athenian Acropolis?"],
    [201, "Phidias", "The sculptor supervised the sculptural program and made the great Athena Parthenos.", "Who created the gold and ivory cult statue of Athena for the Parthenon?"],
    [208, "Cossutius", "The Roman architect worked for Antiochus IV on the Athenian Olympieion.", "Who directed the Hellenistic redesign of the Olympieion for Antiochus Epiphanes?"],
    [209, "Andronicus of Cyrrhus", "The astronomer is associated with the octagonal Horologion.", "Who designed the Athenian Tower of the Winds?"],
    [211, "Polycleitus the Younger", "Ancient tradition credits him with the theater at Epidaurus.", "Who is traditionally credited with designing the theater at Epidaurus?"],
    [224, "Satyros and Pythius", "The pair designed the Carian mausoleum. Scopas and other sculptors decorated it."]
  ]],
  ["patron", [
    [224, "Artemisia II", "The widow of Mausolus is associated with completing the monument to him.", "Which queen is associated with the great tomb of Mausolus at Halicarnassus?"],
    [214, "Eumenes II", "A Pergamene king built the covered walk on the Acropolis slope.", "Which Pergamene monarch sponsored the stoa west of the Theater of Dionysus?"],
    [214, "Attalos II", "This Pergamene king donated the two-story stoa in the Athenian Agora.", "Whose gift to Athens now houses the Museum of the Ancient Agora?"],
    [218, "Herodes Atticus", "The second-century benefactor commemorated Regilla and rebuilt the Panathenaic Stadium in marble.", "Who honored his wife Regilla with a roofed concert hall on the southwest Acropolis slope?"],
    [208, "Antiochus IV", "This Seleucid king commissioned Cossutius to resume work on the Olympieion.", "Which Hellenistic king employed a Roman architect to resume the Athenian temple of Zeus?"],
    [202, "Theron", "Ruler of Akragas associated with the great temple project following the victory at Himera.", "Which ruler of Akragas is associated with the Olympieion begun around 480 BCE?"]
  ]],
  ["architect", [
    [201, "Ictinus and Callicrates", "The architects worked under the Periclean building program. Phidias directed sculpture.", "Which pair designed the Parthenon on the Athenian Acropolis?"],
    [224, "Satyros and Pythius", "The pair designed the Mausoleum at Halicarnassus.", "Who designed the monumental Carian tomb topped by a stepped pyramid and chariot?"],
    [224, "Scopas and Bryaxis", "They worked on sculpture for the Mausoleum alongside Leochares and Timotheus.", "Which pair worked alongside Leochares and Timotheus on the sculptures of the Mausoleum?"],
    [192, "Minos and Daedalus", "In myth Minos commissioned the Labyrinth and Daedalus built it."]
  ]],
  ["date", [
    [201, "447–432 BCE", "The Parthenon’s construction and sculptural work occupied this period.", "Which dates correspond to construction of the Periclean Parthenon and its sculpture?"],
    [205, "421–406 BCE", "The Erechtheion was built during the Peloponnesian War.", "When was the Acropolis temple with the Porch of the Maidens built?"],
    [207, "334 BCE", "The choragic monument records Lysicrates’ victory.", "In what year did Lysicrates win the contest commemorated by his monument?"],
    [206, "356 BCE", "Fire destroyed the earlier Artemision at Ephesus.", "When did fire destroy the earlier temple of Artemis at Ephesus?"],
    [191, "1250 BCE", "Approximate date of the Lion Gate at Mycenae.", "Approximately when was the Lion Gate of Mycenae erected?"],
    [183, "323 BCE", "Alexander’s death marks the conventional opening of the Hellenistic era.", "What year marks the transition to the Hellenistic period?"]
  ]],
  ["structure", [
    [211, "Theater of Dionysus", "The south slope at Athens hosted contests in tragedy and comedy before large audiences.", "Which Athenian venue was the birthplace of the dramatic competitions in tragedy and comedy?"],
    [211, "Theater of Epidaurus", "This Argolid theater is famous for acoustics, radial seating and harmonious proportions.", "!At a sanctuary of healing, a guide speaks from the center of a circular orchestra to spectators high on a wooded slope. Name the theater."],
    [218, "Odeion of Pericles", "A timber roof traditionally compared to Xerxes’ tent covered Panathenaic music contests.", "Which early rectangular Athenian music hall was said to imitate a Persian royal tent?"],
    [218, "Odeion of Herodes Atticus", "A Roman-era stone auditorium for about 5,000 once had a cedar roof. It still hosts performances.", "!An Athens Festival concert takes place in a Roman-era hall below the Acropolis built in memory of Regilla. Identify it."],
    [219, "Panathenaic Stadium", "The U-shaped Pentelic marble track was restored for the 1896 Olympics.", "Which Athenian venue built for foot races hosted the first modern Olympic Games?"],
    [220, "Hippodrome of Olympia", "Pausanias describes the lost course for Olympic chariot and horse races.", "Where were the ancient Olympic equestrian events held?"]
  ]],
  ["design", [
    [212, "Orchestra", "The chorus sang and danced in the circular space, also called the konistra.", "!A chorus enters through side passages and circles the central altar before the stage. Which space is it using?"],
    [212, "Skene", "The scene building supplied a backdrop and changing rooms.", "Which Greek theater building housed the actors’ dressing rooms behind the playing area?"],
    [212, "Parodos", "A lateral entrance lies between the seating and scene building.", "!The chorus enters from the side between the skene and seating. Name this passage."],
    [212, "Parascenium", "A projecting wing flanks the scene building and may contain props.", "What is one of the lateral wings projecting from the skene called?"],
    [212, "Proskenion", "A narrow acting area stood before the scene building, raised in later theaters.", "What Greek term denotes the raised acting platform immediately in front of the scene building?"],
    [212, "Diazoma", "A horizontal cross aisle divides seating into upper and lower tiers.", "!A spectator walks along a continuous curved aisle between seating levels. What is it called?"],
    [212, "Kerkis", "One wedge of seats lies between consecutive radial stairs.", "What is a single wedge-shaped seating block of a Greek theater?"],
    [212, "Koilon", "The entire bank of seats, corresponding to the Roman cavea, often follows a hillside.", "Which term denotes the entire seating bowl of a Greek theater?"]
  ]],
  ["design", [
    [212, "Diazoma", "A cross aisle runs between tiers of seating."],
    [212, "Kerkis", "A section of seats lies between radial stairs."],
    [212, "Proskenion", "Actors used the stage in front of the scene building."],
    [240, "Konistra", "A Greek name for the dusty orchestra floor.", "What alternate Greek word for the orchestra refers to its dusty surface?"]
  ]],
  ["structure", [
    [214, "Stoa of Eumenes", "Two stories provided shelter along the south slope between the theater and the later odeion.", "!A visitor walks under cover from the Theater of Dionysus toward the Odeion of Herodes Atticus. Which colonnade lies between them?"],
    [214, "Echo Stoa", "The colonnade between the Altis and stadium at Olympia was known for a sevenfold echo.", "Which stoa at Olympia was named for an acoustic effect?"],
    [214, "Stoa Poikile", "The Painted Stoa displayed battle scenes and hosted Zeno’s teaching.", "Which painted colonnade in Athens gave its name to Zeno’s philosophical school?"],
    [214, "Stoa of Attalos", "Doric below and Ionic above, the reconstructed stoa houses the Agora museum.", "!A two-story shopping colonnade rebuilt in the 1950s now displays finds from the Athenian Agora. Which building is it?"]
  ]],
  ["function", [
    [214, "Stoa", "A long roofed colonnade sheltered pedestrians and traders along a public square.", "Which Greek building provided a sheltered linear walk along the edge of the agora?"],
    [215, "Prytaneion", "Executive officials guarded the sacred hearth and received honored guests here.", "!A foreign envoy dines with the city’s chief officials beside the perpetual flame of Hestia. Which civic building hosts him?"],
    [216, "Bouleuterion", "Councilors met here. At Miletus semicircular seating fits inside a rectangular hall.", "!Members of the boule gather to prepare proposals before the citizens vote. Which hall is needed?"],
    [217, "Ekklesiasterion", "A meeting place for the full citizens’ assembly, as distinguished from the smaller council.", "Which Greek facility accommodated the popular assembly of citizens?"],
    [218, "Odeion", "A roofed hall for musical contests, recitations and concerts.", "Which building was intended especially for competitive music performances?"],
    [219, "Stadion", "An elongated footrace course with spectator seating.", "!Runners compete on foot between starting and finishing lines during a Greek festival. Which venue is designed for this event?"],
    [220, "Hippodrome", "The long racing course accommodated horses and chariots.", "Which Greek racing venue required turning space for teams of horses?"],
    [221, "Palaestra", "A wrestling court could be independent or part of a gymnasium.", "!A trainer takes wrestlers to a sanded court lined by changing and oiling rooms. What is this specialized school?"],
    [222, "Gymnasium", "The larger educational institution combined lectures and physical training for young men.", "Which Greek complex combined philosophical instruction with a running track and wrestling school?"],
    [223, "Shipshed", "A roofed slipway protected vessels hauled out of the water.", "!Warships are hauled up inclined ramps into parallel bays at a naval harbor. What are these buildings?"]
  ]],
  ["structure", [
    [216, "Bouleuterion of Miletus", "About 1,200 seats were arranged theatrically inside a rectangular council hall.", "Which Ionian council house contained semicircular seating for about 1,200 members?"],
    [217, "Thersilion at Megalopolis", "Many columns carried the roof of the vast Arcadian assembly hall.", "Which columned hall accommodated thousands of delegates of the Arcadian League?"],
    [217, "Assembly hall at Priene", "Compact stepped seating accommodated several hundred citizens in the planned hillside town.", "Which smaller meeting hall served the planned town below Mount Mycale?"],
    [222, "Gymnasium of Pergamon", "Terraces separated facilities for different age groups.", "!An exercise and education complex occupies three hillside terraces divided by age. Identify this Hellenistic example."],
    [222, "Gymnasium of Olympia", "The Olympic training grounds adjoined the wrestling school.", "Which training complex served athletes competing in the sanctuary of Zeus in Elis?"],
    [221, "Palaestra of Delphi", "Wrestling facilities were provided within the gymnasium near the Castalian spring.", "Which wrestling school was close to the Castalian spring?"]
  ]],
  ["function", [
    [222, "Apodyterion", "Athletes undressed and left clothes here.", "!An athlete arrives at the gymnasium and needs a place to leave his clothes. Which room should he use?"],
    [222, "Elaiothesion", "Oil was kept and applied here.", "!An athlete needs olive oil before wrestling. Which room should he enter?"],
    [222, "Konisterion", "Fine dust helped athletes grip oiled skin.", "Where did wrestlers apply dust after oiling?"],
    [222, "Loutron", "Washing and bathing took place here.", "!Following training, a Greek athlete goes to wash. Which room provides this function?"],
    [222, "Exedra", "A recessed seating area accommodated lectures and conversation.", "Which space in the gymnasium might a philosopher use for a seated discussion?"],
    [237, "Pinacotheca", "A gallery for paintings and panels.", "!A curator arranges painted panels for public viewing. What Greek gallery term fits?"],
    [238, "Glyptotheca", "A collection or gallery of sculpture.", "Which gallery is intended specifically for statues and carved works?"],
    [244, "Thesaurus", "A treasury received valuable offerings at a sanctuary.", "!A city stores its votive gifts in a small building at a Panhellenic sanctuary. Name the building type."]
  ]],
  ["design", [
    [225, "Courtyard house", "Inward-facing rooms gather around a private court, as at Priene.", "!A modest one-story dwelling in Priene presents a plain street wall and opens most rooms onto an internal court. What is the dwelling type?"],
    [235, "Cyclostyle", "A ring of columns makes a circular colonnade.", "Which term denotes columns disposed in a complete circle?"],
    [236, "Cyrtostyle", "A projecting portico takes a convex curve.", "!A porch bows out from a straight façade in a semicircular sweep. How is it described?"],
    [241, "Loggia", "An attached roofed gallery opens along a side through columns or arches.", "Which term describes an open-sided gallery integrated into a larger building?"],
    [239, "Hecatompedon", "The designation refers to a dimension of one hundred Greek feet.", "What classical name indicates a hall or temple measuring one hundred feet?"]
  ]],
  ["facts", [
    [242, "Quadriga", "Four horses pull the chariot abreast.", "!A sculptural group crowns the Mausoleum at Halicarnassus. Four horses draw a single chariot. Name the team."],
    [243, "Triga", "A team of three horses draws the vehicle.", "What is the term for a three-horse chariot?"],
    [288, "Biga", "Two horses pull a racing chariot."],
    [288, "Spina", "The central barrier divides the two straights of the circus."]
  ]],
  ["style", [
    [227, "Order", "A classical order governs column and entablature as a coordinated system.", "What is the complete classical system prescribing a column and its corresponding entablature?"],
    [228, "Entablature", "The horizontal assembly includes architrave, frieze and cornice.", "Which assembly rests on the capitals and contains three horizontal divisions?"],
    [228, "Column", "A vertical support includes a shaft and capital, often with a base.", "Which entire vertical member carries an entablature through a capital and shaft?"],
    [228, "Pedestal", "A raised support has its own base, die and cap.", "!A statue stands on a base, dado and cornice assembled as one support. What is this assembly?"],
    [228, "Accouplement", "A closely spaced pair of columns or pilasters forms one visual unit.", "Which classical arrangement places two columns unusually close together as a pair?"]
  ]],
  ["style", [
    [229, "Greek Doric", "A baseless fluted shaft supports a plain cushion capital below triglyphs and metopes.", "!The shaft rises directly from the stylobate. Grooved blocks alternate with sculptured panels above it. Which order?"],
    [230, "Ionic", "Slender columns on bases carry scroll capitals, usually with a banded architrave.", "Which Greek order developed in Asia Minor and is distinguished by paired volutes without a leafy bell?"],
    [231, "Corinthian", "A deep leafy capital supports an abacus with concave sides.", "!A fragment has a deep bell, small curling stems and concave abacus sides. Large Ionic corner scrolls are absent. Which order is it?"],
    [260, "Tuscan", "A simplified Italian relative of Doric, typically seven diameters high, with base, smooth shaft and plain frieze.", "!A plain Italian portico has unfluted columns on bases and a simple entablature without triglyphs. Identify the order."],
    [260, "Composite", "A Roman capital places large Ionic scrolls over Corinthian foliage.", "Which Roman order combines prominent Ionic volutes with tiers of acanthus?"]
  ]],
  ["design", [
    [228, "Pediment", "The full triangular gable rises above the entablature.", "What is the entire triangular termination of a classical temple front called?"],
    [228, "Tympanum", "The recessed field lies inside the gable frame.", "!Sculptors fill the triangular surface bounded by the three cornices. Which surface receives the figures?"],
    [228, "Raking cornice", "An inclined member follows each roof slope.", "Which member frames the two sloping sides of a pediment?"],
    [228, "Horizontal cornice", "The level lower member closes the triangular gable.", "What forms the straight lower edge of a pediment?"],
    [228, "Acroterion", "A freestanding ornament marks the summit or corners.", "!A palmette stands on a small pedestal at the apex of a temple gable. What is the ornament?"],
    [228, "Sima", "The raised roof-edge moulding can act as a gutter with spouts.", "Which crowning roof-edge member carries projecting water spouts?"],
    [228, "Antefix", "An upright plaque masks the end of a cover tile.", "!A row of painted plaques conceals the open ends of roof tiles at the eaves. Name one plaque."]
  ]],
  ["design", [
    [228, "Architrave", "The lowest horizontal division bears directly on capitals.", "Which part of the entablature directly spans the column capitals?"],
    [228, "Frieze", "The middle band lies between the architrave and cornice.", "Where do the triglyphs and metopes occur within the Doric entablature?"],
    [228, "Cornice", "The projecting upper division crowns the entablature.", "Which main division includes bed moulding, corona and cymatium?"],
    [228, "Cymatium", "The uppermost crowning moulding is often a cyma recta.", "What moulding forms the crown immediately above the corona?"],
    [228, "Corona", "A projecting slab casts a deep shadow over the frieze.", "!A cornice detail shows a broad shelf projecting between the bed moulding and crown. Which member projects?"],
    [228, "Bed moulding", "One or more profiles support the corona from underneath.", "What group of mouldings lies immediately below the corona?"],
    [230, "Fascia", "One flat band of the Ionic architrave, commonly one of three.", "What is one of the three horizontal bands of a typical Ionic architrave called?"],
    [229, "Zoophorus", "A sculptured frieze carries people or animals.", "What special name denotes a frieze carved with human or animal figures?"]
  ]],
  ["design", [
    [228, "Capital", "The head of a column transfers load from the architrave.", "Which complete column member includes the Doric echinus and abacus?"],
    [228, "Shaft", "The body of the column may be monolithic or assembled from drums.", "Where is the convex adjustment called entasis applied between the base and capital?"],
    [228, "Base", "The moulded foot supports the shaft and often rests on a plinth.", "Which principal column member is absent from standard Greek Doric but present in Ionic?"],
    [228, "Dado", "Also called the die, it forms the body of a pedestal.", "What is the vertical face between the cap and base of a pedestal?"],
    [228, "Plinth", "The usually square slab lies beneath the moulded base.", "!A detail calls for a square slab below the lower torus. Name the slab."],
    [229, "Drum", "A cylindrical stone forms one course of a shaft.", "What is one of the cylindrical blocks stacked to build a stone column?"],
    [229, "Soffit", "The exposed underside of a member, as beneath a beam.", "!Looking straight up, a surveyor records decoration on the underside of a projecting cornice. Which surface is visible?"]
  ]],
  ["design", [
    [229, "Triglyph", "Two complete grooves and two half grooves divide its face.", "Which Doric frieze block has two vertical channels and a half channel at each edge?"],
    [229, "Metope", "The panel between consecutive triglyphs can carry relief sculpture.", "!A sculptor receives a square panel between grooved Doric blocks. What panel is this?"],
    [229, "Taenia", "A continuous narrow band caps the Doric architrave.", "Which uninterrupted strip separates a Doric architrave from the frieze?"],
    [229, "Regula", "A short strip beneath the taenia carries drops under a triglyph.", "!A short bar aligns with each triglyph and has six drops under it. Name the bar."],
    [229, "Guttae", "Small drops hang from regulae and mutules.", "What are the small pendant ornaments under a Doric regula called?"],
    [229, "Mutule", "A flat projecting plate occurs beneath a Doric corona.", "Which flat member bearing rows of guttae projects from the underside of a Doric cornice?"],
    [230, "Dentil", "Repeated small rectangular teeth enrich a cornice.", "!A cornice has a dense row of evenly spaced toothlike blocks. What is each block called?"],
    [231, "Modillion", "A repeating scroll bracket often enriched with leaves supports the Corinthian corona.", "Which ornamental bracket occurs in series under a Corinthian cornice?"],
    [233, "Ancon", "Also called a console, this bracket supports a hood or cornice at an opening.", "!Two isolated scroll brackets flank a doorway and support its projecting hood. What is one bracket called?"]
  ]],
  ["design", [
    [229, "Abacus", "A flat top slab caps the capital.", "Which square slab immediately above the Doric cushion receives the architrave?"],
    [229, "Echinus", "A spreading rounded cushion lies below the abacus.", "What forms the curved transition under a Doric abacus?"],
    [229, "Necking", "The short zone between the shaft and spreading head may be marked by grooves.", "Which zone at the head of a shaft is often distinguished by stopping the flutes?"],
    [229, "Annulet", "A small ring encircles the column.", "What is one of the fine rings just below the Doric echinus?"],
    [229, "Flute", "A single rounded vertical channel is also called a stria. A series forms fluting.", "What is one hollow channel cut down a classical shaft?"],
    [229, "Arris", "Two adjacent Doric flutes meet in a sharp edge.", "!A damaged Doric shaft has lost the sharp ridges between channels. What is one such edge?"],
    [230, "Fillet", "A narrow flat strip separates Ionic flutes.", "What flat strip separates neighboring Ionic flutes?"],
    [229, "Entasis", "A slight convex adjustment counters the appearance of an inward sag.", "!Straight column sides look hollow at midheight. What optical refinement corrects this illusion?"],
    [230, "Apophyge", "A concave transition curves outward from the shaft toward its base.", "Which small curve joins the lower shaft to its wider base?"]
  ]],
  ["design", [
    [230, "Volute", "A spiral scroll terminates the Ionic cushion.", "Which scroll contains an eye at the end of an Ionic capital?"],
    [230, "Cathetus", "A vertical construction line passes through the spiral center.", "!A draftsman draws a vertical through the eye before setting out the Ionic spiral. Name the guideline."],
    [230, "Attic base", "Two tori enclose a hollow scotia framed by fillets.", "Which base profile places a scotia between an upper and a lower torus?"],
    [230, "Scotia", "The deeply concave hollow is also called a trochilus.", "Which recessed moulding casts a dark line between the two rolls of an Attic base?"],
    [230, "Torus", "A convex semicircular roll commonly rests above the plinth.", "!A base section shows a large projecting half-round immediately above the square slab. Which moulding?"],
    [230, "Ovolo", "A convex quarter-round often carries egg-and-dart carving.", "Which convex quarter-round moulding commonly receives egg-and-dart ornament?"],
    [230, "Egg and dart", "Alternating ovals and points are also called egg and tongue.", "Which ornament alternates rounded eggs and pointed arrowheads?"]
  ]],
  ["design", [
    [231, "Bell", "The underlying core of the foliated capital supports its leaf decoration.", "Which part gives a Corinthian capital its basic cup-like body beneath the foliage?"],
    [231, "Acanthus", "This Mediterranean plant supplies deeply cut ornamental leaves.", "Which leaf motif occurs on both Corinthian and Composite capitals?"],
    [231, "Cauliculus", "A stalk rises between leaves and gives rise to curls.", "!Tracing a Corinthian carving upward, a student finds the stem from which the scrolls spring. Name the stem."],
    [231, "Helix", "A small spiral curls inward above the foliage.", "What is a small inward curl springing from a cauliculus called?"],
    [231, "Fleuron", "A flower marks the center of the abacus face.", "!A carver sets a flower at the midpoint of each concave face of a Corinthian abacus. Name this ornament."],
    [231, "Balteus", "A band binds ornamental elements together.", "Which term denotes the band tying together the foliage in a capital detail?"]
  ]],
  ["design", [
    [205, "Caryatid", "A sculpted female figure acts as a support, as at the Erechtheion.", "What is the conventional name for each supporting maiden on the Erechtheion’s south porch?"],
    [205, "Canephora", "A basket bearer is distinguished by the load on her head.", "Which specific term means a female basket bearer in Greek sculpture?"],
    [202, "Telamon", "A male supporting figure is also called an atlas. Giant examples stood at Akragas.", "What is the male architectural counterpart of a caryatid?"],
    [228, "Acroterial figure", "A statue on a pediment corner or apex ornaments the roofline."]
  ]],
  ["facts", [
    [247, "Central Mediterranean position", "Italy’s peninsula connected Europe with North Africa and western Asia.", "Which geographic advantage helped Rome distribute its building practices around the Mediterranean?"],
    [248, "Regional variation in climate", "Temperate northern Italy contrasts with the warmer, sunnier south.", "Why would a builder in northern Italy face different heating needs from one in southern Italy?"],
    [253, "Economy of materials", "A practical concrete core could support costly surface finishes.", "!Only the exposed face uses expensive marble over rubble concrete. What practical Roman principle does this illustrate?"],
    [253, "Monumentality", "Enormous dimensions and richly ornamented public works projected imperial authority.", "!An emperor commissions a bath complex for thousands, with giant vaulted halls and lavish finishes. What design quality expresses his power through scale?"],
    [249, "Imperial cult", "Honor paid to rulers could include temples to deified emperors.", "What Roman religious practice explains a temple dedicated to the deified Vespasian and Titus?"]
  ]],
  ["person", [
    [249, "Romulus and Remus", "In legend the twins were raised by a she-wolf.", "Which brothers feature in the traditional foundation story of Rome?"],
    [250, "Consuls", "Two elected chief magistrates ordinarily served each year in the Republic.", "Who jointly held the highest regular executive office in Republican Rome?"],
    [250, "Provincial governors", "Governors administered territories outside the imperial center.", "Who represented Roman authority in the provinces as regional administrators?"],
    [267, "Vestal Virgins", "These priestesses maintained Rome’s sacred fire.", "Who guarded the perpetual flame in the round temple of Vesta?"]
  ]],
  ["person", [
    [250, "Vitruvius", "Marcus Vitruvius Pollio wrote De architectura in ten books, linking durability, utility and beauty.", "Who wrote the Ten Books on Architecture?"],
    [250, "Julius Caesar", "Republican dictator who initiated the Curia Julia and a new forum.", "Who began the Senate house completed by Augustus and dedicated a new forum in 46 BCE?"],
    [250, "Augustus", "Octavian received the title Augustus in 27 BCE, marking the beginning of the Principate.", "Which ruler became Rome’s first emperor in 27 BCE?"],
    [250, "Trajan", "The empire reached its greatest territorial extent near the end of his reign in 117 CE.", "Under whom did Rome reach its greatest territorial extent after campaigns in Dacia and the East?"],
    [250, "Hadrian", "Frontier consolidation included a wall across northern Britain.", "Who ordered a defensive wall across northern Britain beginning in 122 CE?"],
    [264, "Apollodorus of Damascus", "Trajan’s architect is associated with the forum and its basilica.", "Who designed the great imperial forum containing the Basilica Ulpia?"],
    [286, "Rabirius", "Domitian commissioned him to design the palace on the Palatine.", "Which architect is associated with Domitian’s Domus Flavia and Domus Augustana?"],
    [302, "Livia Drusilla", "The wife of Augustus is traditionally associated with a painted Palatine residence.", "Which wife of Augustus is traditionally associated with the painted residence on the Palatine?"]
  ]],
  ["facts", [
    [250, "Firmitas", "Sound construction and durable materials provide firmness.", "!A design review deals with foundation stability and structural durability. Which Vitruvian requirement is being checked?"],
    [250, "Utilitas", "Purpose, access and practical arrangement determine usefulness.", "!A basilica layout separates circulation from hearings so business and courts can operate together. Which Vitruvian quality is improved?"],
    [250, "Venustas", "Proportion and visual delight contribute to beauty.", "Which Vitruvian principle concerns beauty and visual harmony?"],
    [227, "Ordo", "The order governs classical supports and their superstructure."]
  ]],
  ["dedication", [
    [249, "Venus", "Roman goddess of love and beauty, identified with Aphrodite.", "!A Roman patron wants a temple dedicated to the goddess of love whom the Greeks called Aphrodite. Whom should the inscription honor?"],
    [249, "Mars", "The war god was honored as Mars Ultor in Augustus’s forum.", "Who is the Roman counterpart of Ares?"],
    [249, "Diana", "The huntress was identified with Artemis.", "Who was the Roman counterpart of the Greek huntress Artemis?"],
    [249, "Minerva", "The Roman goddess of wisdom and crafts corresponds to Athena.", "!A Roman sculptor translates an Athenian cult image of the goddess of wisdom into the Capitoline tradition. Whom does she represent?"],
    [249, "Ceres", "Goddess of grain and cultivation, corresponding to Demeter.", "Which Roman deity protected grain crops as Demeter did in Greece?"],
    [249, "Bacchus", "The Roman cult of wine was linked to Dionysus.", "Which Roman deity presided over the wine rites associated with Dionysus?"],
    [249, "Vulcan", "The smith god is associated with fire and metalworking.", "Who was the Roman counterpart of Hephaestus?"],
    [249, "Juno", "Queen of the gods and consort of Jupiter, corresponding to Hera.", "Which goddess joined Jupiter and Minerva in the Capitoline Triad?"],
    [249, "Hercules", "Heracles became Hercules in Roman tradition.", "Which name did Romans use for the Greek hero who performed twelve labors?"],
    [249, "Mercury", "Patron of messengers and merchants, identified with Hermes.", "!A guild of traders chooses the Roman equivalent of Hermes. Which deity is represented?"],
    [249, "Vesta", "The sacred hearth of Rome belonged to Vesta, counterpart of Hestia.", "Whose perpetual flame burned in a round shrine in the Roman Forum?"],
    [249, "Victoria", "The Roman personification of victory corresponds to Nike.", "What was the Roman name of the winged personification of victory?"],
    [249, "Neptune", "The sea god corresponds to Poseidon.", "Who carries the trident as the Roman counterpart of Poseidon?"],
    [249, "Jupiter", "Chief sky god, corresponding to Zeus.", "Who was the principal Roman sky god honored on the Capitoline Hill?"],
    [249, "Apollo", "The Greeks and Romans both worshipped Apollo under this name.", "Which god of music and prophecy retained his Greek name in Roman worship?"]
  ]],
  ["design", [
    [251, "Castrum", "A fortified Roman camp offered a model for planned settlements.", "Which Roman military enclosure influenced the layout of many later garrison towns?"],
    [251, "Cardo", "Conventionally the north–south main street of a planned Roman town.", "!A surveyor follows the principal north–south street to its crossing with the decumanus. Which street is he on?"],
    [251, "Decumanus", "The principal east–west route intersects the cardo.", "Which principal street runs east to west in the idealized Roman street grid?"],
    [264, "Forum", "The civic plaza gathered markets, temples, legal halls and public offices.", "!At the main street crossing, a plan shows an open plaza surrounded by a basilica, shrines and shops. What is this space?"],
    [254, "Prothyrum", "An entrance or passage provides access from the street.", "What term describes the entrance passage from the street into a Roman house?"],
    [256, "Forum-facing façade", "In a Roman civic precinct, the temple front often addresses the public square.", "!A Roman podium temple borders the main civic square. Which treatment would present its entrance to citizens gathered there?"]
  ]],
  ["materials", [
    [251, "Pozzolana", "Reactive volcanic ash combined with lime to make hydraulic mortar.", "Which volcanic ingredient allowed Roman lime mortar to harden in wet conditions?"],
    [255, "Tufa", "Porous consolidated volcanic ash supplied building blocks in central Italy.", "Which light volcanic stone was commonly cut into blocks for early Roman walls?"],
    [255, "Travertine", "This limestone deposited by mineral springs supplied the Colosseum exterior.", "Which pale stone from Tivoli was used extensively on the outer arcades of the Colosseum?"],
    [255, "Ashlar", "Stone is squared and closely dressed for regular masonry.", "!A specification requires precisely dressed rectangular stone blocks with close joints. What masonry is specified?"],
    [255, "Wattle and daub", "Mud coats a woven framework of sticks.", "Which early wall technique used interwoven branches plastered with clay?"],
    [255, "Stucco", "A plaster finish can be modeled into relief or painted.", "What mouldable plaster finish formed shallow decorative reliefs on Roman vaults?"],
    [255, "Concrete", "Lime, water, volcanic ash and aggregate made large continuous vaults feasible.", "Which Roman material permitted the spanning of the Pantheon rotunda as a single cast mass?"]
  ]],
  ["design", [
    [251, "True arch", "Wedge-shaped voussoirs radiate about a center and transfer compressive forces toward the springings.", "!A gateway has radial joints converging on a common center. Which Etruscan construction principle did Rome develop on a grand scale?"],
    [257, "Barrel vault", "A tunnel or wagon vault extends one arch along a straight axis.", "Which form covers a long corridor with the same semicircular cross section throughout?"],
    [257, "Groin vault", "Two intersecting barrel vaults channel loads toward four corners.", "!Two equal tunnel vaults cross at right angles over a square bay. Which vault opens all four sides?"],
    [257, "Hemispherical dome", "Rotating a semicircle around its vertical axis encloses a round plan.", "Which vault covers the circular chamber of the Pantheon?"],
    [254, "Post and lintel", "Straight beams on columns continued in Roman porticoes drawn from Greek practice.", "Which Greek system did Roman builders retain in front of the vaulted Pantheon rotunda?"]
  ]],
  ["design", [
    [258, "Opus quadratum", "Courses of large squared stones could be secured with dowels and cramps.", "Which Roman wall consists of regular rectangular stone blocks, sometimes joined by metal clamps?"],
    [258, "Opus incertum", "Small irregular facing stones form an uneven pattern in the mortar.", "!A broken concrete wall exposes a facing of randomly shaped small stones. Which opus is visible?"],
    [258, "Opus reticulatum", "Diagonal joints make a net of diamond-shaped stone faces.", "!A surveyor sees small square faces turned diagonally to form a net over the core. Which Roman facing is this?"],
    [258, "Opus testaceum", "Fired bricks, often triangular in plan, face the concrete core. Also called latericium in review terminology.", "!A section reveals triangular fired bricks with long straight edges exposed against the concrete. Identify the facing."],
    [258, "Opus mixtum", "Brick bands or borders interrupt panels of reticulate work.", "!Diamond-patterned stone panels are framed by brickwork at the corners. Which mixed technique is this?"],
    [258, "Opus caementicium", "Rubble aggregate and mortar constitute the Roman concrete mass.", "Which opus forms the structural concrete behind the facing?"],
    [258, "Opus signinum", "Crushed ceramic aggregate in lime produces a dense waterproof lining.", "!A cistern requires a water-resistant reddish finish made with crushed potsherds and lime. Which opus is suitable?"],
    [258, "Opus spicatum", "Angled units reverse direction in alternating rows.", "Which masonry pattern resembles a herringbone or ear of grain?"],
    [258, "Opus vittatum", "Horizontal courses of small rectangular stones can alternate with brick bands.", "!A late Roman wall shows long horizontal bands of small tufa blocks alternating with bricks, without diagonal panels. Which technique fits?"]
  ]],
  ["materials", [
    [259, "Opus Alexandrinum", "Geometric inlay uses contrasting colored stones.", "Which decorative technique is associated with geometric arrangements of colored stones in contrasting marble?"],
    [259, "Opus musivum", "Colored glass and enamel brighten curved walls and vaults.", "!A vault glitters with colored glass and enamel pieces set in mortar. Which mosaic term emphasizes this material and use?"],
    [259, "Opus tessellatum", "Small regular cubes called tesserae form an even mosaic field.", "Which technique builds a pavement from regular rows of small uniform cubes?"],
    [259, "Opus vermiculatum", "Tiny tesserae follow contours like a worm’s winding trail.", "!Fine rows of miniature tesserae trace the eyes and contours of a portrait. Name the technique."],
    [259, "Opus sectile", "Larger pieces are individually cut to the shapes of the design.", "!A marble floor is assembled from individually shaped inlays cut to the exact contours of animals. Which technique is this?"]
  ]],
  ["design", [
    [262, "Pit burial with urn", "Cremated remains are deposited in a cinerary vessel.", "!An Etruscan cemetery contains a small pit holding a vessel of burnt human remains. Which rite is indicated?"],
    [262, "Trench burial", "The intact body is laid in an elongated excavation.", "!A skeleton lies directly in a narrow earth cut without an urn or built chamber. Identify the burial."],
    [193, "Beehive tomb", "A circular corbelled chamber is approached through a dromos."],
    [193, "Rock-cut tomb", "The burial chamber is excavated into solid rock."]
  ]],
  ["structure", [
    [264, "Forum Romanum", "Rome’s old political, religious and commercial center developed long before the imperial fora.", "Which forum was the principal civic center of Republican Rome before Caesar’s expansion?"],
    [264, "Forum of Caesar", "The Forum Iulium, dedicated in 46 BCE, initiated the new monumental fora.", "Which forum was the first major extension of the old Roman civic center?"],
    [264, "Forum of Augustus", "Dedicated in 2 BCE, it centered on Mars Ultor after the defeat of Caesar’s assassins.", "Which forum contained the temple of Mars the Avenger?"],
    [264, "Forum of Vespasian", "The Temple of Peace precinct displayed spoils from Jerusalem after 70 CE.", "!A visitor in 75 CE sees sacred spoils from Jerusalem displayed in the new precinct of Peace. Which forum is this?"],
    [264, "Forum of Nerva", "The narrow Forum Transitorium linked adjoining monumental precincts.", "Which forum was dedicated in 97 CE and called the Transitorium because it served as a passage?"],
    [264, "Forum of Trajan", "The largest imperial forum included the Basilica Ulpia, two libraries and a victory column.", "!A reconstruction includes paired Greek and Latin libraries flanking a spiral relief column. Identify the forum."]
  ]],
  ["structure", [
    [266, "Maison Carrée", "The well-preserved podium temple at Nîmes honored Gaius and Lucius Caesar.", "Which rectangular temple in Gaul was dedicated to Augustus’s adopted heirs?"],
    [266, "Temple of Portunus", "The Ionic harbor temple in Rome was once called Fortuna Virilis. Engaged columns line the sides.", "!A Roman temple near the Tiber has a high podium, Ionic porch and half-columns around the cella. Which former Temple of Fortuna Virilis is this?"],
    [266, "Temple of Diana at Nîmes", "The vaulted building by the spring may have been a library. Its dedication is uncertain.", "Which traditionally named sanctuary building at Nîmes has an unusual vaulted interior and a debated function?"],
    [266, "Temple of Vespasian and Titus", "A Flavian dynastic temple stood below the Tabularium in the Roman Forum.", "Which temple at the foot of the Capitoline Hill honored two deified Flavian emperors?"],
    [266, "Temple of Jupiter at Split", "The small barrel-vaulted temple became a baptistery. The separate imperial mausoleum became the cathedral.", "!In Diocletian’s palace a richly coffered rectangular shrine became a baptistery. Identify the shrine."],
    [266, "Temple of Saturn", "The aerarium, or state treasury, occupied this Forum temple with eight surviving columns.", "Where was the Roman state treasury kept in the Forum?"],
    [266, "Temple of Venus and Rome", "Hadrian’s great double temple honored Venus Felix and Roma Aeterna near the Colosseum.", "Which sanctuary near the Colosseum placed two principal cellas back to back?"],
    [267, "Pantheon", "A Corinthian porch leads to a rotunda about 43 m across and equally high to the oculus. Agrippa’s inscription survives on the later building.", "!The inscribed patron is Agrippa, yet the present rotunda dates from the imperial rebuilding under Hadrian. Which former temple became Santa Maria ad Martyres?"],
    [267, "Temple of Vesta", "A circular sanctuary in the Roman Forum housed the city’s perpetual flame.", "Which round temple was tended by priestesses responsible for Rome’s sacred hearth?"],
    [267, "Temple of Venus at Baalbek", "A curving colonnade and concave entablature distinguish the small round sanctuary in Lebanon.", "Which circular shrine at ancient Heliopolis in Lebanon has a scalloped outer profile?"]
  ]],
  ["structure", [
    [269, "Basilica Ulpia", "Trajan’s vast civic hall opened onto his forum in 112 CE.", "Which hall of justice stood across the main axis of Trajan’s Forum in front of the libraries?"],
    [269, "Basilica Nova", "Begun by Maxentius and completed by Constantine, its groin-vaulted nave rose about 35 m.", "!Massive barrel-vaulted side bays survive beside the site of a colossal seated Constantine. Identify this late Roman basilica."],
    [269, "Basilica of Pompeii", "A late Republican commercial and judicial hall adjoined the forum of the buried city.", "Which early basilica near Vesuvius illustrates the transition from Greek stoa to Roman civic hall?"],
    [269, "Severan Basilica at Leptis Magna", "The monumental aisled hall stood in the Libyan birthplace of Septimius Severus.", "Which basilica occupied the Severan forum in the North African hometown of its imperial patron?"]
  ]],
  ["function", [
    [269, "Basilica", "A public hall housed business and law courts, often with aisles and an apse.", "!A magistrate hears cases in an apse while merchants transact business in the aisles beside the forum. Which building serves both uses?"],
    [292, "Curia", "The Roman Senate debated and voted in this hall.", "Which Roman civic building was reserved for meetings of the Senate?"],
    [271, "Thermae", "Monumental public baths combined bathing suites, exercise grounds and leisure facilities.", "!A city builds an entire public complex with heated halls, gardens, lecture rooms and pools for thousands. Name the building type."],
    [274, "Balneum", "A small bath suite might serve a single wealthy residence, as at Tivoli.", "!A wealthy patron wants a compact private suite with hot, warm and cold rooms inside his residence. What type of bath is appropriate?"],
    [290, "Gymnasium", "The Roman adaptation of the Greek training school combined sports, classes and baths, as at Ephesus.", "Which Greek educational institution did Hadrianic Ephesus combine with an extensive bath complex for young athletes?"],
    [276, "Theater", "Semicircular seating faces a stage building for dramatic productions.", "!A Roman audience faces actors against a tall stage wall. Seating forms a half circle. Identify the venue."],
    [278, "Amphitheater", "An oval arena is surrounded by spectators on all sides.", "!At Pompeii, tiered seating completely encloses an elliptical sanded combat floor. Which type of venue is this?"],
    [288, "Circus", "The Roman counterpart of the hippodrome accommodated racing chariots.", "Which Roman venue required a long central divider and turning posts for chariot racing?"]
  ]],
  ["design", [
    [271, "Vestibulum", "The entrance hall receives incoming bathers.", "Where does a visitor first enter the main building of a Roman bath?"],
    [271, "Apodyterium", "Changing rooms often have niches for clothes.", "!Before entering the heated rooms a bather leaves his tunic in a wall niche. Where is he?"],
    [271, "Tepidarium", "A moderately warm room eases the temperature transition.", "Which room buffers the change from cold to hot in a Roman bath?"],
    [271, "Caldarium", "The hot bathing room often adjoins the furnace.", "!The architect places a hot-water immersion basin in the hottest main bathing hall. Which room is this?"],
    [271, "Frigidarium", "A cold plunge followed heated bathing.", "Which principal bath chamber contains the cold plunge?"],
    [271, "Sudarium", "A humid sweating room contrasts with the dry laconicum.", "Which sweating room is associated with moist heat in the Roman bath sequence?"],
    [271, "Laconicum", "A strongly heated room provided dry sweating.", "!The specification calls for a dry sweat room rather than a plunge basin. Which space is required?"],
    [271, "Hypocaust", "Furnace gases circulate below a raised floor and through wall flues.", "!An excavation exposes rows of little brick piers supporting a floor above a furnace passage. What heating system was installed?"],
    [271, "Heliocaminus", "A sun room collected solar heat through large openings.", "!A bath designer uses wide glazed openings facing the winter sun to warm a room. What was this solar chamber called?"],
    [271, "Unctuarium", "Attendants applied oils and perfumes here.", "Where did a bather receive fragrant oils after washing?"],
    [271, "Destrictarium", "Athletes removed dirt and oil with scrapers after exercise.", "!A group uses strigils to scrape oil from the skin. Which room provided for this activity?"]
  ]],
  ["function", [
    [271, "Palaestra", "An open exercise court accommodated wrestling and training.", "Which court of the thermae served wrestlers?"],
    [271, "Sphaeristerium", "A specialized court was reserved for ball games.", "What was the ball court of a Roman bath complex called?"],
    [271, "Ambulatio", "A walk for gentle exercise and strolling.", "Which feature takes its name from the Latin act of walking for exercise?"],
    [271, "Natatio", "A large open swimming pool lay outside the main heated rooms.", "!A plan shows a large unroofed swimming basin beyond the frigidarium. Label the basin."],
    [271, "Xystus", "A landscaped walk or garden provided outdoor recreation.", "Which term is associated with the planted recreation grounds and shaded walks of Roman baths?"],
    [271, "Exedrae", "Recesses with seats invited discussion or lectures.", "Which semicircular seated recesses provided places to converse along a public walk?"],
    [271, "Tabernae", "Small units accommodated sellers of food and goods.", "Where in a bath precinct might a vendor rent a small commercial stall?"],
    [271, "Schola", "A sitting or gathering space allowed conversation.", "Which bath term also denotes a meeting place for a professional association?"]
  ]],
  ["structure", [
    [272, "Baths of Agrippa", "A major early public complex on the Campus Martius dates from the late first century BCE.", "Which bath complex of the Augustan period preceded the grand imperial thermae?"],
    [272, "Baths of Titus", "Dedicated in 81 CE on the Oppian Hill near the Colosseum.", "Which Flavian baths opened on the Oppian Hill shortly after the amphitheater nearby?"],
    [272, "Baths of Caracalla", "The richly decorated complex opened in 216 CE and is traditionally estimated at 1,600 bathers.", "!A reconstruction shows giant groin vaults, elaborate mosaics and room for about 1,600 bathers in a Severan complex. Which baths?"],
    [272, "Baths of Diocletian", "Rome’s largest imperial baths accommodated roughly 3,000. Michelangelo adapted part for a church.", "Which baths were partly converted into Santa Maria degli Angeli e dei Martiri?"],
    [274, "Baths at Hadrian’s Villa", "Private bathing suites formed part of the imperial retreat outside Rome.", "Where would a visitor find the Small and Great Baths in the imperial estate at Tivoli?"]
  ]],
  ["structure", [
    [276, "Theater of Marcellus", "Caesar initiated the project, completed by Augustus. Superimposed arcades surround a semicircular cavea.", "Which Roman theater begun under Caesar was dedicated to the nephew of Augustus?"],
    [276, "Theater of Orange", "The Roman theater at Arausio in Gaul retains a monumental stage wall.", "!A conservation team documents a remarkably intact Roman stage wall in southern France. Which theater is this?"],
    [278, "Colosseum", "The Flavian Amphitheater used concrete, travertine and stacked orders around an oval arena for tens of thousands.", "Which arena occupied the former artificial lake of Nero’s Golden House?"],
    [288, "Circus Maximus", "The course between the Palatine and Aventine measured roughly 600 by 150 m and held over 100,000 spectators.", "Which was Rome’s largest chariot-racing ground?"],
    [290, "Gymnasium of Hadrian at Ephesus", "A Roman bath and educational complex continued the Greek athletic tradition in Asia Minor.", "Which Ephesian training complex associated with the emperor of 117–138 CE combined bathing and instruction?"]
  ]],
  ["design", [
    [276, "Scaenae frons", "The elaborate architectural backdrop rises behind a Roman stage.", "!A historian reconstructs tiers of columns and niches behind the actors. Which theater element is being drawn?"],
    [276, "Orchestra of a Roman theater", "The semicircular area before the stage often seated dignitaries.", "Where were privileged seats placed between the Roman stage and the first rising tiers?"],
    [276, "Cavea", "The entire auditorium rises in tiers for spectators.", "What Latin term refers to the bank of spectator seating in theaters and circuses?"],
    [278, "Arena", "The sanded performance floor takes its name from sand.", "Where on the amphitheater plan did gladiators actually fight?"],
    [278, "Hypogeum", "Subterranean chambers, lifts and passages served the arena.", "!Animals are held out of sight before cages rise through trapdoors in the Colosseum floor. Which part contains the staging system?"],
    [278, "Vomitoria", "Access passages distributed crowds into and out of seating sections.", "Which passages allowed thousands of spectators to leave the stands rapidly?"],
    [288, "Spina", "A long median strip carried monuments, fountains and obelisks.", "!An Egyptian obelisk stands halfway down the divider between two racing straights. What is the divider?"],
    [288, "Carceres", "Starting stalls lined up the chariot teams before release.", "Which gates opened at the start of a circus race?"],
    [288, "Metae", "Turning markers stood at the ends of the central barrier.", "Which posts did charioteers round at the ends of the course?"]
  ]],
  ["patron", [
    [278, "Vespasian", "The first Flavian emperor began the Colosseum around 70 CE.", "Which Flavian emperor began the amphitheater on the former lake of the Domus Aurea?"],
    [278, "Titus", "He inaugurated the amphitheater in 80 CE.", "Who opened the Colosseum with games in 80 CE?"],
    [278, "Domitian", "He extended the amphitheater’s subterranean works and honored his brother with an arch.", "Which last Flavian emperor developed the hypogeum and commemorated Titus?"],
    [286, "Nero", "After the fire of 64 CE he commissioned the Domus Aurea.", "Who commissioned the Golden House after the Great Fire of Rome?"],
    [269, "Maxentius", "He began the Basilica Nova before his defeat in 312 CE.", "Who began the basilica later completed by Constantine?"],
    [280, "Constantine", "Victory at the Milvian Bridge was commemorated by an arch in 315 CE.", "Which emperor defeated Maxentius at the Milvian Bridge?"],
    [267, "Hadrian", "His reign saw the completion of the present Pantheon rotunda.", "Which emperor is associated with the completion of the present Pantheon?"],
    [267, "Marcus Agrippa", "Augustus’s associate commissioned the earlier Pantheon and is named on the portico.", "!A visitor learns that the inscription on Hadrian’s Pantheon credits the Augustan builder of its predecessor. Whose earlier commission does it commemorate?"]
  ]],
  ["structure", [
    [280, "Arch of Constantine", "Three passages and reused reliefs celebrate the Milvian Bridge victory. It was dedicated in 315 CE.", "!Panels from monuments of Trajan, Hadrian and Marcus Aurelius ornament a later arch beside the Colosseum. Identify it."],
    [280, "Arch of Septimius Severus", "The triple arch at the northwest end of the Forum celebrates Parthian campaigns in 203 CE.", "Which Roman Forum arch commemorates victories over the Parthians?"],
    [280, "Arch of Titus", "A single bay commemorates Jerusalem. Reliefs show soldiers carrying a menorah.", "Which Roman arch records the removal of sacred furnishings from the Temple of Jerusalem?"],
    [280, "Arch of Orange", "The arch at Arausio in Gaul is associated with the early imperial period and Tiberius.", "Which early imperial arch in southern Gaul stands in the same town as the famous surviving stage wall?"],
    [282, "Porte de Mars", "A broad three-bay monumental gate survives at Reims in France.", "Which triple Roman gateway more than 30 m wide stands at ancient Durocortorum?"],
    [282, "Porte Saint-André and Porte d’Arroux", "These multiple-arched city entrances belonged to the defenses of Augustodunum.", "Which two Roman gates were built into the defenses of ancient Augustodunum?"],
    [282, "Portico of Octavia", "Augustus honored his sister with this colonnaded precinct enclosing temples and a library.", "Which precinct in Rome was named for the sister of Augustus?"]
  ]],
  ["structure", [
    [284, "Trajan’s Column", "Dedicated in 113 CE, a spiral narrative more than 200 m long records the Dacian campaigns. His ashes rested in its base.", "!An inner spiral stair climbs a marble monument with a shaft about 30 m high. The continuous relief follows two wars in Dacia. Name it."],
    [284, "Column of Gaius Duilius", "A rostral monument celebrated the naval victory at Mylae in 260 BCE.", "Which specific monument was dedicated to the Roman commander who won at Mylae in 260 BCE?"],
    [282, "Portico of Octavia", "A colonnaded enclosure sheltered temples and a library."],
    [280, "Triumphal arch", "One or three vaulted openings carry inscriptions and reliefs celebrating a campaign.", "Which freestanding victory monument has an inscribed attic carried over one or three arched passages?"]
  ]],
  ["structure", [
    [284, "Triumphal column", "A victory shaft could record military campaigns won on land."],
    [280, "Triumphal arch", "A vaulted victory gate celebrates a military victory."],
    [282, "Monumental portico", "A colonnaded entrance gives access to a precinct."],
    [284, "Rostral column", "Captured ship prows called rostra commemorate naval success.", "What general class of monument includes the Columna Rostrata of Duilius and other shafts bearing captured ship prows?"],
    [282, "City gate", "A controlled entrance interrupts a defensive wall and can have separate lanes for foot traffic.", "!A fortification wall needs guarded carriage passages flanked by smaller openings for pedestrians. Which type of structure fills the gap?"]
  ]],
  ["structure", [
    [286, "Domus Flavia", "The palace’s public wing accommodated state audiences and official receptions.", "Which part of Domitian’s Palatine palace served official imperial audiences?"],
    [286, "Domus Augustana", "The private quarters of the Palatine complex accommodated the imperial household.", "Which part of Domitian’s palace was reserved for private residential use?"],
    [286, "Domus Aurea", "Nero’s palace featured lavish frescoes, an artificial lake and an octagonal hall.", "!An excavation below later buildings reveals Nero’s spectacular residence designed by Severus and Celer. Identify it."],
    [286, "Palace of Diocletian", "This fortified retirement complex at Split joined a villa to a military camp plan around 305 CE.", "Which imperial retirement residence became the historic core of Split in Croatia?"],
    [303, "Hadrian’s Villa", "The retreat at Tivoli combined baths, gardens, pools, libraries and references to Greece and Egypt.", "!An imperial residence at Tivoli includes the Canopus pool and Maritime Theater. Which estate is this?"]
  ]],
  ["structure", [
    [292, "Curia Julia", "Caesar began this Senate house and Augustus completed it in 29 BCE. Conversion to Sant’Adriano helped preserve it.", "Which rectangular hall in the Roman Forum held Senate meetings and later became a church?"],
    [294, "Cloaca Maxima", "An early drainage channel, later vaulted, emptied into the Tiber and drained low ground near the Forum.", "!Swampy land must be drained before Rome’s civic center can grow. Which great public work carried runoff away?"],
    [296, "Pont du Gard", "A three-tier aqueduct bridge approximately 49 m high carried water over the Gardon toward Nîmes.", "Which Roman aqueduct bridge crosses the Gardon on three superimposed tiers?"],
    [296, "Aqua Marcia", "Quintus Marcius Rex began this roughly 91 km supply in 144 BCE. Its water was renowned for being cold and clear.", "Which Republican aqueduct brought especially prized cold water to Rome from the Anio valley?"],
    [296, "Aqua Claudia", "Caligula began it in 38 CE and Claudius finished it in 52 CE. Its arches approach Porta Maggiore.", "Which aqueduct begun under Caligula was completed under Claudius and approaches Rome on high arcades?"],
    [298, "Bridge of Augustus and Tiberius", "Five Istrian stone arches cross at Rimini. Augustus began it and Tiberius completed it.", "Which Roman road bridge at Rimini has five surviving stone arches?"],
    [298, "Pons Sublicius", "Rome’s early timber crossing is associated with Ancus Marcius and the legend of Horatius.", "Which early wooden crossing of the Tiber did Horatius Cocles defend in legend?"],
    [298, "Milvian Bridge", "The Pons Mulvius carried the Via Flaminia across the Tiber. Constantine won here in 312 CE.", "At which crossing of the Tiber did Constantine defeat Maxentius?"]
  ]],
  ["function", [
    [296, "Aqueduct", "A gently sloping conduit conveys fresh water, using tunnels or bridges when needed.", "!A town needs a continuous gravity-fed supply from a distant spring across several valleys. What system is required?"],
    [296, "Specus", "The cement-lined channel carries water along the aqueduct.", "!Workers must waterproof the actual conduit above the arches. Which part of the aqueduct is lined?"],
    [298, "Pons", "The Latin word for a bridge, often a road crossing on piers.", "Which Latin term denotes a bridge such as the crossing at Rimini?"],
    [300, "Lacus", "A public basin supplied daily water for drinking or washing. Juturna’s basin is a Roman example.", "What Roman fountain type is primarily a collecting basin at a public water point?"],
    [300, "Salientes", "Jet fountains project water into the air for visual effect.", "!A garden design requires ornamental spouting jets. Which Roman fountain type supplies that effect?"]
  ]],
  ["structure", [
    [302, "Domus", "A prosperous urban household occupied a private townhouse, often with party walls.", "Which Roman city dwelling was designed for a single affluent family with its own reception hall?"],
    [303, "Villa", "A country estate joined the residential pars urbana to the working pars rustica.", "!A landowner wants residential rooms beside fields, workyards and farm structures outside the city. Name the Roman dwelling type."],
    [304, "Insula", "A multistory block accommodated rented flats, often above street-front workshops.", "Which Roman residential type combined shops at street level with rented apartments above?"],
    [286, "Palatium", "The imperial residences on the Palatine Hill gave rise to the word palace.", "From what Latin designation for the imperial residence did the word palace develop?"]
  ]],
  ["structure", [
    [302, "House of Livia", "A Palatine residence with fine late Republican wall painting is associated with Augustus’s wife.", "Which Palatine dwelling is noted for frescoes and a traditional association with the consort of Augustus?"],
    [302, "House of the Surgeon", "Medical instruments gave this early Pompeian atrium dwelling its modern name.", "Which old Republican house in Pompeii takes its name from medical tools found there?"],
    [303, "Villa of the Mysteries", "A Pompeian dining room preserves large red-ground frescoes often interpreted as Dionysian initiation rites.", "!A suburban estate beyond Pompeii’s walls contains a famous painted cycle of possible initiation rites. Which villa?"],
    [304, "Casa di Diana", "An Ostian insula of brick-faced concrete had commercial units beneath apartments.", "Which second-century housing block at Ostia illustrates the insula type?"],
    [305, "House of Trebius Valens", "This Pompeian atrium house has street inscriptions, a rain basin, nearby bedrooms and a garden peristyle.", "Which atrium house on Pompeii’s Via dell’Abbondanza is known for electoral notices and painted advertisements for games?"]
  ]],
  ["design", [
    [302, "Vestibulum of a domus", "An approach from the street precedes the inner entrance.", "What is the entrance space on the street side of a Roman townhouse called?"],
    [302, "Taberna", "A street-front shop could be let separately from the family quarters.", "!A merchant rents a unit opening directly onto the street beside a Roman front door. Which space is leased?"],
    [305, "Atrium", "The central reception hall organizes the surrounding rooms of an atrium house.", "Which principal reception space gives the earliest Roman courtyard house its name?"],
    [302, "Impluvium", "The shallow basin in the floor receives rainwater.", "!Rain falls through the roof into a rectangular pool set in the atrium pavement. What is the pool called?"],
    [302, "Compluvium", "The opening in the roof admits daylight and directs rain toward the basin.", "!A roof slopes inward on four sides to direct water to the atrium basin. What is the opening at the center of the roof?"],
    [302, "Cubiculum", "A small private sleeping room often opens off the atrium.", "Which room served as a bedroom in a Roman domus?"],
    [302, "Alae", "Open lateral recesses could display ancestral portraits.", "!Family images occupy two open recesses on opposite sides of the atrium. What are these spaces?"],
    [302, "Tablinum", "The master’s office often stood between the atrium and peristyle.", "!The owner receives clients and keeps records in an axial room beyond the atrium. Identify it."],
    [302, "Oecus", "A large reception or drawing room accommodated guests.", "Which Greek-derived term denotes a spacious Roman reception room sometimes fitted with interior columns?"],
    [302, "Triclinium", "Three couches traditionally surrounded a dining table.", "Which room was planned for reclining guests at a formal banquet?"],
    [302, "Culina", "The kitchen contained the hearth used for cooking.", "Where did a Roman household prepare meals?"],
    [302, "Peristylium", "A colonnade defines the garden court behind the principal reception rooms.", "Which rear court is defined by columns surrounding an internal garden?"],
    [302, "Hortus", "The planted garden itself could contain statuary or fountains.", "What Latin term refers to the garden itself within a Roman dwelling?"],
    [302, "Exedra of a domus", "A sitting room or alcove opened toward the garden court.", "Which recessed sitting space opened onto the peristyle for conversation?"],
    [302, "Lararium", "A small domestic shrine honored the household Lares.", "!A niche contains painted guardian spirits and offerings made by the family. Which feature survives?"],
    [302, "Posticum", "A secondary or back entrance separated service access from the main approach.", "!A client wants suppliers to reach the house without crossing the formal atrium. Which secondary entrance should they use?"],
    [302, "Latrina", "A sanitary room housed the toilet.", "Which term identifies a domestic toilet in a Roman house?"],
    [302, "Tegulae", "Flat flanged clay tiles covered the sloping roof.", "Which flat clay roofing units were covered at the joints by curved imbrices?"],
    [302, "Trabs", "A principal beam carried roof framing.", "Which Latin building term identifies a structural beam?"]
  ]],
  ["design", [
    [229, "Trachelion", "This narrower term denotes the neck region above the hypotrachelium.", "In classical detail terminology, which part of the neck lies between the hypotrachelium and the capital?"],
    [229, "Hypotrachelium", "A member below the neck separates the capital zone from the shaft.", "What classical detail is located immediately below the trachelion at the head of the shaft?"],
    [229, "Annulet", "A ring encircling a shaft or capital."],
    [230, "Fillet", "A narrow flat band can separate adjacent flutes."]
  ]],
  ["facts", [
    [222, "Kalokagathia", "This ideal united physical excellence with moral and intellectual cultivation.", "Which ideal explains the pairing of athletic and intellectual education in the Greek gymnasium?"],
    [182, "Democracy", "Citizens took part directly in the assembly at Athens.", "!A proposed law goes before the body of voting citizens in Classical Athens. Which system of government is represented?"],
    [182, "Oligarchy", "Control rests with a restricted group of rulers.", "Which political term describes government by a small group of powerful families?"],
    [182, "Tyranny", "In the ancient sense one ruler seized power outside the customary constitution.", "Which Greek political term describes rule acquired by a single individual outside the regular constitution?"]
  ]],
  ["design", [
    [194, "Hestia", "The sacred hearth centered the main hall. Hestia also names its goddess.", "Which name for the sacred fire at the center of a megaron is shared by the Greek hearth goddess?"],
    [194, "Peristylion", "A colonnaded court is enclosed by a continuous ring of columns.", "Which Greek domestic term describes an open court lined on all sides by columns?"],
    [194, "Andron", "Male guests dined here."],
    [194, "Thalamos", "A chamber used for sleeping."]
  ]],
  ["location", [
    [197, "Athens", "The south slope of its Acropolis links the great dramatic theater with the odeia.", "In which city does the Stoa of Eumenes link the theater of Dionysus and the later Roman odeion?"],
    [202, "Agrigentum", "Akragas, now Agrigento in Sicily, had an immense Temple of Zeus.", "Where were the colossal telamones of the unfinished Sicilian Olympieion used?"],
    [203, "Bassae", "This Arcadian sanctuary contains a temple of Apollo with an early Corinthian capital.", "Where was an early Corinthian column used inside a temple designed with Doric and Ionic elements?"],
    [206, "Ephesus", "The Artemision was an Ionic wonder of Asia Minor.", "Which Ionian city was home to the temple of Artemis celebrated among the Seven Wonders?"],
    [224, "Halicarnassus", "The Carian royal tomb once stood in modern Bodrum.", "Which ancient city gave the world the famous tomb of Mausolus?"]
  ]],
  ["facts", [
    [177, "Oracle at Delphi", "The Pythia delivered Apollo’s responses to consultants.", "!A city consults a priestess before founding a colony. Which religious institution provided Apollo’s guidance?"],
    [177, "Nature worship", "Natural forces took human form as deities in Greek myth.", "Which religious idea is illustrated by the personification of the sea and sky in Greek mythology?"],
    [249, "Polytheism", "A pantheon allows simultaneous worship of many deities.", "Which general religious term applies to the simultaneous worship of Jupiter, Juno and Minerva?"],
    [249, "Emperor worship", "The imperial cult honored deified rulers."]
  ]],
  ["design", [
    [251, "Greek and Etruscan", "Rome adopted Greek orders and drew on Italian arcuated construction.", "Which pair supplied Rome with its classical orders and early Italian traditions of arcuated masonry?"],
    [179, "Minoan and Mycenaean", "The two main Aegean palace cultures flourished in the Bronze Age.", "Which two Bronze Age cultures are represented by the palaces at Knossos and Tiryns, respectively?"],
    [182, "Hellenic and Hellenistic", "The Greek Classical tradition preceded the kingdoms of Alexander’s successors."],
    [180, "Minoan and Hellenistic", "Palatial Crete predates the Hellenistic kingdoms by many centuries."]
  ]],
  ["design", [
    [302, "Impluvium and compluvium", "The floor basin receives rain from the roof opening."],
    [251, "Cardo and decumanus", "The main town axes conventionally intersect at right angles.", "!A planner lays out the two principal crossing streets of a Roman settlement. What are their names?"],
    [303, "Pars urbana and pars rustica", "The first part accommodated the household. The second served agricultural work.", "!An estate plan separates the owner’s living quarters from agricultural work buildings. Which terms label these divisions in that order?"],
    [302, "Atrium and peristyle", "Reception hall and garden court organized a prosperous Roman townhouse.", "!A Pompeian house has a rain-catching reception hall and a rear colonnaded garden. Which two spaces organize the plan?"]
  ]],
  ["date", [
    [250, "27 BCE", "Octavian took the title Augustus at the start of the Principate.", "What date conventionally marks the beginning of the Roman Empire under Augustus?"],
    [286, "64 CE", "Nero’s palace followed the Great Fire.", "When did the Great Fire clear much of the area later occupied by the Domus Aurea?"],
    [303, "79 CE", "Vesuvius buried Pompeii and preserved the Villa of the Mysteries.", "In what year did Vesuvius bury the Pompeian houses in this study?"],
    [278, "80 CE", "Titus inaugurated the Flavian Amphitheater.", "Which year marks the opening games of the Colosseum?"],
    [284, "113 CE", "Trajan’s Column was dedicated after his forum opened.", "When was the great marble column recording the Dacian campaigns dedicated?"],
    [298, "312 CE", "Constantine won at the Milvian Bridge.", "Which year marks the defeat of Maxentius outside Rome?"],
    [280, "315 CE", "The triumphal arch followed the Milvian Bridge battle by three years.", "When was the Arch of Constantine dedicated?"]
  ]],
  ["person", [
    [286, "Severus and Celer", "They designed Nero’s Golden House. Famulus decorated it.", "Which pair of designers is associated with the Domus Aurea?"],
    [249, "Romulus and Remus", "Legend connects the twins with the foundation of Rome."],
    [266, "Gaius and Lucius Caesar", "Augustus’s adopted heirs were honored at Nîmes.", "Which adopted heirs of Augustus were honored at the Maison Carrée?"],
    [278, "Vespasian and Titus", "The father began the Colosseum and his son opened it.", "Which emperors respectively began and inaugurated Rome’s great Flavian Amphitheater?"]
  ]],
  ["facts", [
    [278, "Naumachia", "A staged naval battle was presented as public entertainment.", "What was a staged naval engagement presented as a Roman spectacle called?"],
    [280, "Spolia", "Older architectural elements or reliefs are reused in a later monument.", "!A builder incorporates carved panels removed from earlier imperial works into a new arch. What is this reused material called?"],
    [284, "Rostra", "The prows of captured warships adorned monuments celebrating victories at sea.", "What were the captured ship prows fastened to naval victory columns called?"],
    [284, "Spiral narrative frieze", "A continuous sculpted record winds upward around the shaft.", "How are successive events of Trajan’s Dacian campaigns organized on his victory column?"]
  ]],
 ];
 function build(topics, legacy) {
   const rows = new Map(topics.map(t => [t.sourceRow, t]));
   const questions = [], replaced = new Set();
   for (const [type, pool] of pools) {
     const choices = pool.map(([row,label,why]) => ({label,why,studyRow:row,topic:rows.get(row)?.id}));
     pool.forEach(([row,label,why,stem], i) => {
       const t = rows.get(row);
       if (!t || !stem) return;
       const key = label.normalize('NFD').toLowerCase().replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
       const situational = stem.startsWith('!');
       replaced.add(t.id);
       questions.push({
         id:'hoa-classical-'+row+'-'+key, hoaClassical:true, topic:t.id, family:t.id, era:t.era,
         type, format:situational?'situational':'direct', prompt:situational?stem.slice(1):stem,
         correct:choices[i], others:choices.filter((_,j)=>j!==i)
       });
     });
   }
   return questions.concat(legacy.filter(q=>!replaced.has(q.topic)));
 }
 function options(q, difficulty, shuffle) {
   const others = shuffle(q.others);
   // Keep alternatives within the authored group on all difficulty levels.
   if (difficulty !== 'medium') {
     const same = o=>Number(o.studyRow===q.correct.studyRow);
     others.sort((a,b)=>(same(b)-same(a))*(difficulty==='hard'?1:-1));
   }
   return shuffle([q.correct,...others.slice(0,3)].map(({label,why,studyRow},i)=>({label,why,studyRow,correct:i===0})));
 }
 return {build, options};
})();
