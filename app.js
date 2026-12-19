"use strict";
(() => {
  // src/history.ts
  var earthAge = 4540;
  var eons = [
    { name: "Hadean", start: earthAge, color: "#ff995c" },
    { name: "Archean", start: 4031, color: "#e5b872" },
    { name: "Proterozoic", start: 2500, color: "#69c0ba" },
    { name: "Phanerozoic", start: 538.8, color: "#9f9ee9" }
  ];
  function eonAt(age) {
    return eons.reduce((current2, eon) => age <= eon.start ? eon : current2);
  }
  function position(age) {
    return 100 * (earthAge - age) / earthAge;
  }
  function dateLabel(age, short = false) {
    if (age === 0) return "Present day";
    const [amount, unit] = age >= 1e3 ? [age / 1e3, short ? "B" : " billion"] : age >= 1 ? [age, short ? "M" : " million"] : short ? [age * 1e3, "K"] : [(age * 1e6).toLocaleString("en-US"), ""];
    return amount + unit + " years ago";
  }
  var smithsonian = [
    "Smithsonian National Museum of Natural History",
    "https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins"
  ];
  var timeline = [
    {
      id: "birth",
      age: 4540,
      title: "Birth of Earth",
      label: "Earth forms",
      summary: "Dust and rock collide in the swirling disk around the young Sun. Over millions of years, gravity draws them together to form a molten world.",
      detail: "Each impact releases heat. As much of the young planet melts, dense iron sinks toward the center and lighter rock rises above it. This separation gives Earth a metal core and a rocky mantle.",
      evidence: "Earth keeps recycling its crust, so few rocks survive from its earliest days. To estimate its age, scientists compare lead isotopes in ancient meteorites with those in material from Earth.",
      source: ["US Geological Survey", "https://pubs.usgs.gov/gip/geotime/age.html"]
    },
    {
      id: "collision",
      age: null,
      title: "The Giant Impact",
      label: "Giant impact",
      topic: "Planetary science",
      summary: "What could knock enough rock into orbit to build a moon? A collision between the young Earth and another rocky world could do it.",
      detail: "In the giant impact hypothesis, a body often called Theia struck Earth. The collision heated rock so intensely that some of it melted and some became vapor.",
      diagram: {
        file: "collision.svg",
        description: "Theia grazes the young Earth. A stream of hot debris arcs into orbit, where gravity draws material together."
      },
      explanation: "Some debris fell back to Earth. Material with enough sideways motion kept circling the planet. Gravity drew orbiting fragments together, eventually forming the Moon.",
      question: "How could we test a collision that old?",
      answer: "Any model has to explain why lunar rocks resemble Earth\u2019s mantle so closely. Researchers compare simulated impacts with the chemistry of samples collected on the Moon.",
      source: ["NASA \xB7 Moon formation", "https://science.nasa.gov/moon/formation/"],
      furtherReading: ["NASA \xB7 Moon facts", "https://science.nasa.gov/moon/facts/"]
    },
    {
      id: "moon",
      age: 4500,
      title: "A Moon Is Born",
      label: "Moon forms",
      summary: "A giant collision likely throws molten rock into orbit around Earth. Gravity gathers the debris into the Moon.",
      detail: "In one leading explanation, a body roughly the size of Mars strikes the young Earth. The Moon assembles much closer to Earth than it is today, raising powerful tides as the planet cools.",
      evidence: "Lunar rocks brought back by the Apollo missions closely resemble Earth rocks in their oxygen isotopes. Scientists use this resemblance to test different versions of the collision.",
      source: ["NASA", "https://science.nasa.gov/moon/formation/"]
    },
    {
      id: "rain",
      age: null,
      title: "A Cooling Planet",
      label: "First rains",
      topic: "Water cycle",
      summary: "As the young Earth lost heat, water vapor condensed into droplets. Rain could finally collect on the surface and stay there.",
      detail: "Some of Earth\u2019s water was trapped in molten rock. As gases escaped, steam gathered in the atmosphere. Rain falling onto very hot rock could evaporate almost immediately.",
      diagram: {
        file: "rain.svg",
        description: "Water vapor rises from hot rock. Cooling forms droplets in clouds, and falling rain collects in low ground."
      },
      explanation: "As the surface cooled, more water could remain liquid. Gravity carried runoff into low places, linking small pools into much larger bodies of water.",
      question: "Did all ocean water come from volcanoes?",
      answer: "Water also arrived in the material that built Earth. Scientists still study how much came from different sources and when it reached the surface.",
      source: ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/why_oceans.html"],
      furtherReading: ["NASA Astrobiology", "https://science.nasa.gov/astrobiology/learning-resources/alp/earth-right-after-it-formed/"]
    },
    {
      id: "oceans",
      age: 4400,
      title: "Early Oceans",
      label: "Early oceans",
      summary: "As the surface cools, water vapor can fall as rain. Tiny crystals hint that liquid water may already be collecting on the young planet.",
      detail: "Water changes what happens to rock. It can alter minerals at the surface, and those minerals can later melt to form new rock deep underground. The chemistry of that water can survive the journey.",
      evidence: "Zircon crystals from the Jack Hills of Western Australia preserve oxygen isotope ratios that point to contact between ancient rock and liquid water. How much ocean existed then is still uncertain.",
      source: ["NASA Earth Observatory", "https://science.nasa.gov/earth/earth-observatory/ancient-crystals-suggest-earlier-ocean/"]
    },
    {
      id: "abiogenesis",
      age: null,
      title: "Abiogenesis",
      label: "Abiogenesis",
      topic: "Origins of life",
      summary: "How did chemistry give rise to life? Tiny pores in seafloor vents may have held molecules close enough to react.",
      detail: "Abiogenesis is the idea that life arose from nonliving matter. A tiny compartment called a protocell may have played a role.",
      diagram: {
        file: "protocell.svg",
        description: "A hypothetical protocell. A thin fatty membrane encloses a folded strand of RNA and other small molecules."
      },
      explanation: "A fatty membrane could hold RNA, which can store information and speed up reactions. If protocells passed on small differences, natural selection could favor those that reproduced more often.",
      question: "Where did life begin?",
      answer: "Scientists study both seafloor vents and shallow freshwater pools. The place, timing and sequence of events remain unknown.",
      source: ["Harvard Origins of Life", "https://origins.harvard.edu/pages/research-spotlight-jack-szostak"],
      furtherReading: ["NASA Astrobiology", "https://science.nasa.gov/astrobiology/learning-resources/alp/where-life-got-started/"]
    },
    {
      id: "reefs",
      age: 3500,
      title: "Microbial Reefs",
      label: "Early life",
      summary: "Microbes spread across sunlit shallows. Their sticky mats trap grains of sediment, building layered mounds called stromatolites.",
      detail: "A film of microbes catches grains washed over it by waves. Fresh growth spreads over the new surface. As this process repeats, thin layers build up into domes large enough to see from shore.",
      evidence: "Some ancient stromatolites preserve evidence of life even where individual cells have vanished. Living examples in places like Shark Bay, Australia, help scientists interpret those layers.",
      source: smithsonian
    },
    {
      id: "sunlight",
      age: null,
      title: "Photosynthesis",
      label: "Photosynthesis",
      topic: "Microbial life",
      summary: "Long before leaves appeared, tiny microbes used sunlight to make food. Their waste gas would change the chemistry of the planet.",
      detail: "Cyanobacteria capture energy from sunlight. They use that energy to split water and build sugars from carbon dioxide. Splitting water releases oxygen.",
      diagram: {
        file: "sunlight.svg",
        description: "Sunlight reaches a cyanobacterium. Water and carbon dioxide enter, while oxygen leaves and sugars form inside."
      },
      explanation: "Oxygen reacted with dissolved iron and other materials in the ocean. Much of the new gas disappeared into these reactions before it could reach the air.",
      question: "Why did oxygen eventually accumulate?",
      answer: "Some organic matter sank and escaped decay. That left oxygen behind. When oxygen production outpaced the reactions consuming it, more could build up in the atmosphere.",
      source: ["Smithsonian \xB7 Early life", "https://naturalhistory.si.edu/education/teaching-resources/life-science/early-life-earth-animal-origins"],
      furtherReading: ["Photosynthesis overview", "https://cwoer.ccbcmd.edu/science/microbiology/Biology%20Tutorials/photosyn/photo.html"]
    },
    {
      id: "oxygen",
      age: 2400,
      title: "Oxygen Rises",
      label: "Oxygen rises",
      summary: "Microbes use sunlight to make food and release oxygen. For the first time, large amounts of this gas begin to collect in the atmosphere.",
      detail: "For a long time, much of the oxygen from photosynthesis reacts with iron in the oceans and other materials. When oxygen starts to accumulate in the air, it changes which organisms can survive near the surface.",
      evidence: "Layers of iron minerals in ancient seabeds record reactions between iron and oxygen. Changes in sulfur isotopes in rocks help date the lasting atmospheric shift known as the Great Oxidation Event.",
      source: smithsonian
    },
    {
      id: "symbiosis",
      age: null,
      title: "Endosymbiosis",
      label: "Symbiosis",
      topic: "Cell evolution",
      summary: "Every breath you take helps tiny structures inside your cells release energy from food. Their ancestors were once free-living bacteria.",
      detail: "Endosymbiosis means one organism lives inside another. Early in the history of complex cells, a bacterium came to live within a host cell. The partnership became permanent.",
      diagram: {
        file: "symbiosis.svg",
        description: "A bacterium inside a host cell becomes a mitochondrion over many generations. The organelle retains some of its own DNA."
      },
      explanation: "Over generations, many bacterial genes moved into the host\u2019s genome. The descendants of the bacteria became mitochondria, the structures that make much of a cell\u2019s usable energy.",
      question: "What clues survive in our cells?",
      answer: "Mitochondria still carry DNA. Comparing its genes with those of living bacteria reveals the family connection. How the two partners first met remains an open question.",
      source: ["NCBI Bookshelf", "https://www.ncbi.nlm.nih.gov/sites/books/NBK26924/"],
      furtherReading: ["Arizona State University", "https://biodesign.asu.edu/cellular-evolution/wp-content/uploads/sites/23/2023/02/Ch23_Endosymbiosis_FINAL.pdf"]
    },
    {
      id: "cells",
      age: 1600,
      title: "Complex Cells",
      label: "Complex cells",
      summary: "Ancient seas teem with microscopic life. Among the inhabitants are early relatives of the cells that make up animals, plants and fungi.",
      detail: "These organisms belong to the eukaryotes, a group whose cells keep their DNA inside a nucleus. Even a single cell can divide its labor among specialized structures, much like the cells in your body do today.",
      evidence: "Rocks in northern Australia contain traces of ancient steroid molecules. Researchers interpret them as chemical evidence of early eukaryotes, though the exact identity of their makers remains uncertain.",
      source: ["Natural History Museum, London", "https://www.nhm.ac.uk/discover/news/2023/june/traces-ancient-life-found-in-billion-year-old-rocks-australia.html"]
    },
    {
      id: "manycells",
      age: null,
      title: "Multicellularity",
      label: "Many cells",
      topic: "Evolution",
      summary: "A cell divides. Its daughters stay attached. In some lineages, generations of cells grew together and began to share the work of living.",
      detail: "A simple filament can form when dividing cells remain connected. In a multicellular body, cells can specialize. Some anchor the organism while others grow or reproduce.",
      diagram: {
        file: "manycells.svg",
        description: "A single cell divides into attached cells. Continued growth forms a filament with an anchoring cell at its base."
      },
      explanation: "Fossils of the red alga Bangiomorpha from Arctic Canada preserve long rows of cells. Rocks around them place these tiny filaments at about 1.05 billion years old.",
      question: "Did all multicellular life start together?",
      answer: "Cells evolved ways of living together many times. Red algae, animals and land plants each have their own history of building a body from many cells.",
      source: ["Caltech \xB7 Fossil algae", "https://authors.library.caltech.edu/records/7brz9-8mw86"],
      furtherReading: ["ASU \xB7 Ask A Biologist", "https://askabiologist.asu.edu/Big/Leap"]
    },
    {
      id: "snowball",
      age: 717,
      title: "Snowball Earth",
      label: "Snowball Earth",
      summary: "Glaciers advance toward the equator. The planet enters a deep freeze that will last for more than 50 million years.",
      detail: "Ice reflects more sunlight than open ocean. As ice spreads, the planet absorbs less heat, allowing even more ice to form. Scientists are still investigating how much open water remained through this long freeze.",
      evidence: "Glaciers left behind distinctive deposits. Magnetic minerals in ancient rocks reveal that some of those deposits formed near the equator, far from the polar regions where ice thrives today.",
      source: ["Harvard University", "https://seas.harvard.edu/news/new-explanation-snowball-earth"]
    },
    {
      id: "thaw",
      age: null,
      title: "The Great Thaw",
      label: "Ice melt",
      topic: "Climate",
      summary: "How could a planet covered in reflective ice warm up again? Volcanoes kept releasing carbon dioxide even while glaciers spread.",
      detail: "Rainwater normally reacts with exposed rock, helping remove carbon dioxide from the atmosphere. With continents buried under ice, much of this process slowed.",
      diagram: {
        file: "thaw.svg",
        description: "Volcanoes release carbon dioxide above the ice. As ice retreats, exposed ocean absorbs more sunlight, accelerating the thaw."
      },
      explanation: "In one leading explanation, carbon dioxide accumulated over millions of years. The stronger greenhouse effect warmed the planet enough for ice to retreat.",
      question: "Why could melting speed up?",
      answer: "Bright ice reflects much of the sunlight that hits it. Dark seawater absorbs more. As ice melted, the exposed ocean warmed and helped melt still more ice.",
      source: ["Harvard \xB7 Snowball Earth", "https://seas.harvard.edu/news/new-explanation-snowball-earth"],
      furtherReading: ["NASA \xB7 Ice and sunlight", "https://www.giss.nasa.gov/research/features/201508_slushball/"]
    },
    {
      id: "ediacaran",
      age: 575,
      title: "Living Fronds",
      label: "Ediacaran life",
      summary: "Soft-bodied organisms rise from the seafloor. Some resemble fern leaves, with branching patterns that repeat at smaller and smaller scales.",
      detail: "These deep-sea organisms, called rangeomorphs, grow below the reach of sunlight. Their large surface area may have helped them absorb dissolved nutrients from the water. Their place in the tree of life remains a puzzle.",
      evidence: "At Mistaken Point in Newfoundland, layers of volcanic ash buried whole communities. Their impressions reveal where individual organisms grew in relation to their neighbors.",
      source: ["Parks Canada", "https://www.parks.canada.ca/culture/spm-whs/sites-canada/sec02r"]
    },
    {
      id: "shells",
      age: null,
      title: "Living Armor",
      label: "Hard parts",
      topic: "Biomineralization",
      summary: "Near the end of the Ediacaran, small animals began building hard structures from minerals dissolved in seawater.",
      detail: "One early builder, Cloudina, lived about 550 million years ago. Its tube grew in segments shaped like tiny funnels, each one nested inside the last.",
      diagram: {
        file: "shells.svg",
        description: "Nested sections form a ridged Cloudina tube. A small round hole in the wall is a possible trace of a predator."
      },
      explanation: "Making a shell or skeleton from minerals is called biomineralization. Hard parts could support a soft body, hold it above the seabed or help shield it from attack.",
      question: "Did predators break through?",
      answer: "Some fossil tubes have small round holes. Researchers have suggested that a predator bored through the wall, though the identity of the possible attacker is unknown.",
      source: ["Oxford \xB7 Early reef builders", "https://oumnh.web.ox.ac.uk/brasier-highlights-stromatolites"],
      furtherReading: ["Fossil borings study", "https://pubmed.ncbi.nlm.nih.gov/17832833/"]
    },
    {
      id: "cambrian",
      age: 520,
      title: "Cambrian Seas",
      label: "Cambrian seas",
      summary: "Trilobites scuttle across the seabed as predators swim overhead. Eyes, armor and new ways to move transform life in the ocean.",
      detail: "Over tens of millions of years, many major animal groups enter the fossil record. This burst of diversity is called the Cambrian explosion. Burrowing animals also begin to mix and reshape large areas of the seafloor.",
      evidence: "Trilobites shed their hard outer skeletons as they grew. Those abandoned shells fossilized readily, leaving a detailed record of how their bodies changed over time.",
      source: ["Cal Poly Humboldt Natural History Museum", "https://www.humboldt.edu/natmus/exhibits/life-through-time/visual-timeline/cambrian-period"]
    },
    {
      id: "fish",
      age: null,
      title: "Early Vertebrates",
      label: "Jawless fish",
      topic: "Animal evolution",
      summary: "A little fish with no jaws swam in Cambrian seas. The arches behind its head offer a clue to the origin of our own jaws.",
      detail: "About 505 million years ago, a fish called Metaspriggina swam by flexing rows of muscles along its body. It had prominent eyes and pairs of slender rods called gill arches.",
      diagram: {
        file: "fish.svg",
        description: "Side view of a jawless fish with an eye near the snout, a row of gill arches and repeated muscle segments along the tail."
      },
      explanation: "In the ancestors of jawed fish, the front pair of arches changed shape. The upper and lower pieces came to work together as a hinge that could close around food.",
      question: "How can we see such delicate features?",
      answer: "Fine mud buried fish in what is now the Canadian Rockies. The Burgess Shale preserves outlines of soft tissues that usually decay long before a fossil forms.",
      source: ["Royal Ontario Museum", "https://www.rom.on.ca/news-releases/burgess-shale-discovery-fishing-cambrian"],
      furtherReading: ["Smithsonian Ocean", "https://ocean.si.edu/through-time/ocean-through-time"]
    },
    {
      id: "land",
      age: 470,
      title: "Plants on Land",
      label: "Land plants",
      summary: "Small plants gain a foothold on damp ground. Long before trees or flowers appear, wind and water carry their tough little spores away.",
      detail: "Living on land brings a challenge. Exposed to air, plants can quickly dry out. The first land plants probably stayed close to wet surfaces, where even a thin film of water could help them reproduce.",
      evidence: "Spores preserved in ancient shale have walls made of fine concentric layers. This structure resembles that of spores made by living liverworts, offering a clue to the plants that left them behind.",
      source: ["University of Oxford", "https://herbaria.plants.ox.ac.uk/bol/plants400/Profiles/MN/Marchantia"]
    },
    {
      id: "xylem",
      age: null,
      title: "Vascular Plants",
      label: "Plant vessels",
      topic: "Plant evolution",
      summary: "How does water reach the top of a tree? The earliest versions of its plumbing ran through stems only a few centimeters tall.",
      detail: "About 425 million years ago, small plants such as Cooksonia had forked stems tipped with spore capsules. Some fossils preserve a narrow strand of conducting tissue inside.",
      diagram: {
        file: "xylem.svg",
        description: "A forked stem bears spore capsules at its tips. In a magnified section, xylem carries water up and phloem delivers sugars to growing tissues."
      },
      explanation: "One tissue, xylem, carries water and dissolved minerals upward. Another, phloem, delivers sugars from the parts making food to the parts growing or storing it.",
      question: "What kept taller stems upright?",
      answer: "The walls of water-conducting cells contain a stiff material called lignin. It reinforces the tubes and helps the stem support its own weight against gravity.",
      source: ["Penn State \xB7 Early plants", "https://oer.hax.psu.edu/dmw29/sites/biol110/plants-ii-vascular-non-flowering-plants/evolution-of-vascular-plants"],
      furtherReading: ["Virginia Tech \xB7 Plant parts", "https://www.vt.edu/content/pubs_ext_vt_edu/en/ANR/ANR-12/ANR-12.html"]
    },
    {
      id: "forests",
      age: 385,
      title: "Early Forests",
      label: "Early forests",
      summary: "Trees spread across river plains. Beneath the canopy, branching roots reach deep into the ground and change the way soil forms.",
      detail: "Some early trees grow with shallow, simple roots. Others, including Archaeopteris, spread woody roots far beyond the trunk. Their roots hold sediment in place and expose minerals to water and chemical reactions.",
      evidence: "In a quarry near Cairo, New York, researchers mapped the root systems of several kinds of trees in an ancient soil. The pattern preserves a forest even after its trunks and leaves have disappeared.",
      source: ["Binghamton University", "https://www.binghamton.edu/news/story/2209/modern-trees-emerged-earlier-than-previously-believed-new-research-reveals"]
    },
    {
      id: "coal",
      age: null,
      title: "Coal Formation",
      label: "Coal formation",
      topic: "Carbon cycle",
      summary: "Some Carboniferous forests lie beneath our feet today. Their fallen trunks and leaves became seams of coal.",
      detail: "In a waterlogged swamp, oxygen runs short below the surface. Microbes break down dead plants slowly, and layers of partly decayed material can pile up as peat.",
      diagram: {
        file: "coal.svg",
        description: "A swamp floor accumulates plant remains as peat. Sediment buries the peat and, with heat and pressure over time, it becomes coal."
      },
      explanation: "Rivers and rising seas buried some peat under sediment. As the layers sank deeper, pressure squeezed out water and heat gradually changed the plant material into coal.",
      question: "Where did the carbon come from?",
      answer: "The plants took carbon dioxide from the air as they grew. Burial kept some of that carbon underground for hundreds of millions of years. Burning coal returns it to the air.",
      source: ["Kentucky Geological Survey", "https://www.uky.edu/KGS/coal/coal-peat.php"],
      furtherReading: ["USGS \xB7 Types of coal", "https://www.usgs.gov/faqs/what-are-types-coal"]
    },
    {
      id: "permian",
      age: 252,
      title: "The Great Dying",
      label: "Great Dying",
      summary: "Vast eruptions in Siberia release gases that warm the climate. The oceans lose oxygen as Earth enters its largest known mass extinction.",
      detail: "Warm water holds less dissolved oxygen, while many animals need more oxygen as temperatures rise. The combination makes large regions of the ocean difficult to inhabit. Land ecosystems also suffer enormous losses.",
      evidence: "A sharp change in the fossils found on either side of the Permian\u2013Triassic boundary records the crisis. Trilobites, which had survived hundreds of millions of years, vanish from the record.",
      source: ["Smithsonian Ocean", "https://ocean.si.edu/through-time/ocean-through-time"]
    },
    {
      id: "recovery",
      age: null,
      title: "Life Rebounds",
      label: "Recovery",
      topic: "Ecology",
      summary: "After the Great Dying, a few survivors flourished. Rebuilding entire food webs took millions of years.",
      detail: "One survivor was Lystrosaurus, a tusked plant eater related to mammals. Its fossils turn up on continents as far apart today as Africa and Antarctica.",
      diagram: {
        file: "recovery.svg",
        description: "Two simplified food webs. A few species share a handful of feeding links after extinction. A more diverse community has many routes from plants to predators."
      },
      explanation: "A single species can become very common while many others remain absent. Paleontologists look at which animals ate plants, hunted prey or filled other roles to track recovery.",
      question: "Did all ecosystems recover together?",
      answer: "Recovery varied from place to place. In some regions, it took millions of years for land animals to form communities with a wide range of feeding roles again.",
      source: ["University of Washington", "https://www.washington.edu/news/2020/08/27/torpor-lystrosaurus-release/"],
      furtherReading: ["Natural History Museum of Utah", "https://nhmu.utah.edu/press/land-animals-and-ecosystems-walloped-wake-end-permian-mass-extinction"]
    },
    {
      id: "dinosaurs",
      age: 230,
      title: "Early Dinosaurs",
      label: "Dinosaurs appear",
      summary: "Small, agile dinosaurs share the landscapes of the supercontinent Pangaea with a wide variety of other reptiles.",
      detail: "Some of the earliest dinosaurs run on two legs and have long tails for balance. They are still a small part of their ecosystems. Millions of years will pass before dinosaurs dominate many habitats on land.",
      evidence: "In Argentina\u2019s Ischigualasto Formation, fossils of early dinosaurs lie alongside the remains of many other animals. Together they give a picture of a whole Triassic community.",
      source: ["Natural History Museum, London", "https://www.nhm.ac.uk/discover/where-did-dinosaurs-come-from.html"]
    },
    {
      id: "feathers",
      age: null,
      title: "Before Flight",
      label: "Feathers",
      topic: "Animal evolution",
      summary: "A coat of feathers could keep a dinosaur warm or catch a mate\u2019s eye. What else could feathers do before birds took to the air?",
      detail: "Simple, downy feathers trap a layer of air close to the skin. Other feathers have branches called barbs that spread from a central shaft to form a broad surface, or vane.",
      diagram: {
        file: "feathers.svg",
        description: "Loose filaments in a downy feather trap air. In a vaned feather, rows of barbs spread from a central shaft to form a flat surface."
      },
      explanation: "Dinosaurs could use a broad feather for display. Arranged in rows along a limb, similar feathers could also press against the air as the animal moved.",
      question: "Could every feathered dinosaur fly?",
      answer: "Even Anchiornis, a small Jurassic dinosaur with long feathers on all four limbs, may have only glided. Powered flight also requires suitable muscles, joints and wing proportions.",
      source: ["American Museum of Natural History", "https://www.amnh.org/dinosaurs/dinosaur-facts"],
      furtherReading: ["Natural History Museum \xB7 Anchiornis", "https://www.nhm.ac.uk/discover/dino-directory/anchiornis.html"]
    },
    {
      id: "birds",
      age: 149,
      title: "Feathered Wings",
      label: "Early birds",
      summary: "In the Late Jurassic, Archaeopteryx carries a striking mix of traits. It has feathered wings, teeth and a long bony tail.",
      detail: "Birds belong to the same branch of dinosaurs as many two-legged predators. Feathers evolved before modern flight, and they may have helped early feathered dinosaurs stay warm or signal to one another.",
      evidence: "Fine limestone in southern Germany preserves the outlines of feathers alongside the skeletons of Archaeopteryx. Its fossil wings offer a rare look at an early stage in the evolution of bird flight.",
      source: ["Natural History Museum, London", "https://www.nhm.ac.uk/discover/origin-of-life-on-earth.html"]
    },
    {
      id: "pollination",
      age: null,
      title: "Flower Partners",
      label: "Pollination",
      topic: "Plant reproduction",
      summary: "A beetle searching for food can leave a flower carrying a cargo of pollen. Its next stop may help another flower make seeds.",
      detail: "As an insect brushes past a flower\u2019s pollen-producing anthers, grains stick to its body. Some rub off on the receptive surface of another flower, called the stigma.",
      diagram: {
        file: "pollination.svg",
        description: "A beetle picks up yellow pollen from the anther of one flower and carries it to the stigma of a second flower."
      },
      explanation: "This transfer is pollination. A compatible pollen grain can grow a tiny tube into the flower. Sperm travel through the tube to reach an ovule. After fertilization, the ovule can develop into a seed.",
      question: "Can a fossil record a flower visit?",
      answer: "In a piece of amber about 99 million years old, researchers found a beetle with pollen still clinging to its legs. The grains came from a flowering plant.",
      source: ["Indiana University \xB7 Amber fossil", "https://news.iu.edu/live/news/26493-new-fossil-pushes-back-physical-evidence-of-insect"],
      furtherReading: ["US Forest Service \xB7 Pollination", "https://www.fs.usda.gov/wildflowers/pollinators/documents/simpletruthbrochure.pdf"]
    },
    {
      id: "impact",
      age: 66,
      title: "Asteroid Impact",
      label: "Asteroid impact",
      summary: "An asteroid strikes near today\u2019s Yucat\xE1n Peninsula. Debris darkens the sky, food chains collapse and all dinosaurs except birds die out.",
      detail: "The impact sends dust and sulfur-rich material high into the atmosphere. Less sunlight reaches plants and ocean plankton, disrupting the food supply of animals around the world. Surviving mammals later diversify into many of the roles left open.",
      evidence: "The buried Chicxulub crater marks the impact site in Mexico. Around the world, a thin layer of sediment rich in iridium, an element common in meteorites, marks the same moment in time.",
      source: ["Natural History Museum, London", "https://www.nhm.ac.uk/discover/dinosaur-extinction.html"]
    },
    {
      id: "mammals",
      age: null,
      title: "Mammals Diversify",
      label: "Mammals",
      topic: "Adaptive radiation",
      summary: "Mammals lived alongside dinosaurs for millions of years. After the asteroid impact, survivors spread into new habitats and found new foods.",
      detail: "When a lineage branches into species adapted to different ways of life, biologists call it adaptive radiation. Fossils at Corral Bluffs, Colorado, record an early chapter for mammals.",
      diagram: {
        file: "mammals.svg",
        description: "At Corral Bluffs, mammal diversity roughly doubled within 100,000 years of the impact. By 300,000 years, fossils show more specialized diets."
      },
      explanation: "Within about 100,000 years of the impact, the number of mammal species recorded here roughly doubled. By 300,000 years, some mammals had grown much larger and developed specialized diets.",
      question: "What did plants have to do with it?",
      answer: "Fossil leaves show which plants grew alongside these mammals. As forests recovered, new foods appeared. The arrival of relatives of beans coincided with another rise in mammal size.",
      source: ["University of Washington", "https://www.washington.edu/news/2019/10/24/fossil-mammals-denver-basin/"],
      furtherReading: ["The Open University", "https://www.open.edu/openlearn/nature-environment/introducing-mammals/content-section-2"]
    },
    {
      id: "humans",
      age: 0.3,
      title: "Our Species",
      label: "Homo sapiens",
      summary: "Early members of our species live in Africa. They share a changing world with other groups of humans.",
      detail: "The features that distinguish Homo sapiens appear gradually in populations across Africa. Over many generations, people develop tools and social networks that help them live in a remarkable range of environments.",
      evidence: "Fossils from sites such as Jebel Irhoud in Morocco preserve a mix of familiar facial features and an elongated skull. They help trace how different parts of our anatomy changed at different times.",
      source: ["Smithsonian Human Origins Program", "https://humanorigins.si.edu/evidence/human-fossils/species/homo-sapiens"]
    },
    {
      id: "fire",
      age: null,
      title: "Control of Fire",
      label: "Control of fire",
      topic: "Human origins",
      summary: "Long before Homo sapiens appeared, early humans tended fires. A hearth meant warmth, light after sunset and a place to cook together.",
      detail: "A wildfire burns out when its fuel runs low. By feeding a flame and protecting the embers, early humans could keep heat and light close at hand.",
      diagram: {
        file: "hearth.svg",
        description: "A hearth in cross-section, with glowing embers above a layer of ash and fragments of burnt bone in the soil."
      },
      explanation: "At Wonderwerk Cave in South Africa, researchers found burned bone and plant ash in sediments about a million years old. The remains show that a fire burned inside the cave.",
      question: "When did people learn to start fires?",
      answer: "Hearths date back at least 790,000 years. Even a well-tended hearth leaves few clues about whether someone struck a spark or carried an ember from a natural fire.",
      source: ["Smithsonian Human Origins", "https://humanorigins.si.edu/evidence/behavior/hearths-shelters"],
      furtherReading: ["Wonderwerk Cave study", "https://digitalcommons.usf.edu/kip_articles/3335/"]
    },
    {
      id: "writing",
      age: null,
      title: "Invention of Writing",
      label: "Writing",
      topic: "Language",
      summary: "How much grain changed hands? Around 3200 BCE, people in Mesopotamia pressed signs into clay to keep records that outlasted memory.",
      detail: "In the city of Uruk, a scribe could record a delivery of barley by marking the amount and the goods on a clay tablet. Another person could check the account long after the grain was gone.",
      diagram: {
        file: "writing.svg",
        description: "An illustrative clay record pairs quantity marks with a pictorial sign for grain."
      },
      explanation: "As scribes began using signs for sounds as well as objects, they could record spoken names. Over time, writing could carry a letter across a kingdom or a story across centuries.",
      question: "Did writing have a single birthplace?",
      answer: "People invented writing independently in several regions, including Mesopotamia, China and Mesoamerica. Each tradition developed its own ways to represent language.",
      source: ["The Metropolitan Museum of Art", "https://www.metmuseum.org/essays/the-origins-of-writing"],
      furtherReading: ["University of Texas at Austin", "https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/"]
    },
    {
      id: "present",
      age: 0,
      title: "Earth Today",
      label: "Earth today",
      summary: "Oceans cover about 71 percent of the planet. Life shapes the air, the soil and the climate of a world that is still changing.",
      detail: "If Earth\u2019s entire history fit into one day, our species would appear less than six seconds before midnight. In that brief span we have spread to every continent and begun to alter the atmosphere on a global scale.",
      evidence: "Satellite observations now let us watch Earth change as it happens. Scientists compare these measurements with records from rocks, ice and sediments to place the present in a much longer history.",
      source: ["NASA", "https://science.nasa.gov/earth/facts/"]
    },
    {
      id: "ai",
      age: null,
      title: "Rise of Artificial Intelligence",
      label: "Rise of AI",
      topic: "Computing",
      summary: "Machines learn patterns from examples. Today, AI systems recognize images, translate languages and generate text.",
      detail: "In 1956, researchers met at Dartmouth to explore whether machines could learn and reason. Their summer workshop helped establish artificial intelligence as a field.",
      diagram: {
        file: "network.svg",
        description: "A simplified neural network takes pixel values from a handwritten seven, combines them in connected layers and predicts the digit seven."
      },
      explanation: "Consider a handwritten 7. A neural network combines pixel values to predict the digit. During training, each wrong guess helps it adjust connections so it can recognize other people\u2019s sevens.",
      question: "What changed in recent decades?",
      answer: "Faster computers and larger collections of examples let researchers train networks with many layers. These networks learn patterns in speech, images and text.",
      source: ["Dartmouth", "https://ai.dartmouth.edu/founding-and-future-ai"],
      furtherReading: ["Nobel Prize in Physics", "https://www.nobelprize.org/uploads/2024/11/popular-physicsprize2024-3.pdf"]
    }
  ];
  var milestones = timeline.filter((item) => item.age !== null);

  // src/audio.ts
  function setupAudio(button2) {
    if (!window.AudioContext) {
      button2.hidden = true;
      return;
    }
    let context;
    let volume;
    let enabled = false;
    let fadeTimer;
    function createSound() {
      const ctx = new AudioContext();
      volume = ctx.createGain();
      volume.gain.value = 0;
      volume.connect(ctx.destination);
      const notes = [73.42, 110, 146.83, 220.22, 277.18, 329.63];
      notes.forEach((frequency, i) => {
        const tone = ctx.createOscillator();
        const gain = ctx.createGain();
        const wave = ctx.createOscillator();
        const depth = ctx.createGain();
        tone.frequency.value = frequency;
        wave.frequency.value = 0.025 + i * 0.013;
        gain.gain.value = 0.052 / (1 + i * 0.65);
        depth.gain.value = gain.gain.value * 0.8;
        wave.connect(depth).connect(gain.gain);
        tone.connect(gain).connect(volume);
        wave.start();
        tone.start();
      });
      return ctx;
    }
    function update() {
      if (!context) return;
      const playing = enabled && !document.hidden;
      window.clearTimeout(fadeTimer);
      if (playing) void context.resume();
      volume.gain.setTargetAtTime(playing ? 1 : 0, context.currentTime, playing ? 0.6 : 0.08);
      if (!playing) fadeTimer = window.setTimeout(() => context?.suspend(), 500);
      button2.setAttribute("aria-pressed", String(enabled));
      button2.title = enabled ? "Turn off ambient sound" : "Turn on ambient sound";
      button2.querySelector("use").setAttribute("href", enabled ? "#sound" : "#mute");
    }
    button2.addEventListener("click", () => {
      context ?? (context = createSound());
      enabled = !enabled;
      update();
    });
    document.addEventListener("visibilitychange", update);
  }

  // src/main.ts
  var byId = (id) => document.getElementById(id);
  var button = (id) => byId(id);
  var pad = (n) => String(n).padStart(2, "0");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  var last = timeline.length - 1;
  var rail = byId("rail");
  var hero = byId("hero");
  var backdrop = byId("backdrop");
  var overview = byId("overview");
  var playback = button("playback");
  var panel = byId("panel");
  var content = byId("content");
  var current = -1;
  var timer;
  var icon = (name) => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
  var thumbnail = (id) => `<img src="assets/thumbs/${id}.webp" alt="" draggable="false">`;
  var sourceLink = (label, url) => `<a class="source" href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon("external")}</a>`;
  byId("total").textContent = pad(timeline.length);
  var markerVisibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("clipped", entry.intersectionRatio < 0.95);
    }
  }, { root: rail, threshold: 0.95 });
  var stops = timeline.map((event, i) => {
    const stop = document.createElement("button");
    stop.className = "stop";
    if (event.age === null) {
      stop.classList.add("concept");
      stop.setAttribute("aria-label", `${event.title}, concept`);
      stop.innerHTML = `${thumbnail(event.id)}<span>${event.label}</span>`;
      markerVisibility.observe(stop);
    } else {
      stop.setAttribute("aria-label", `${event.title}, ${dateLabel(event.age)}`);
      stop.innerHTML = `${thumbnail(event.id)}${event.label}<small>${dateLabel(event.age, true)}</small>`;
    }
    stop.addEventListener("click", () => navigate(i));
    rail.append(stop);
    return stop;
  });
  var segments = eons.map((eon, i) => {
    const segment = document.createElement("button");
    const end = eons[i + 1]?.start ?? 0;
    segment.style.width = position(end) - position(eon.start) + "%";
    segment.style.setProperty("--color", eon.color);
    segment.className = "eon";
    segment.innerHTML = `<span>${eon.name}</span>`;
    segment.title = `Jump to the ${eon.name} Eon`;
    segment.setAttribute("aria-label", segment.title);
    segment.addEventListener("click", () => navigate(timeline.findIndex((event) => event.age !== null && eonAt(event.age) === eon)));
    overview.append(segment);
    return segment;
  });
  function revealStop(instant = false) {
    const stop = stops[current];
    const centered = stop.offsetLeft + stop.offsetWidth / 2 - rail.clientWidth / 2;
    const end = rail.scrollWidth - rail.clientWidth;
    const slot = stops[0].getBoundingClientRect().width;
    const left = end - centered <= slot + 1 ? end : Math.min(centered, end - 2 * slot);
    rail.scrollTo({ left, behavior: instant || reduced.matches ? "instant" : "smooth" });
  }
  function showScene(id) {
    const image = new Image();
    image.alt = "";
    image.onload = () => {
      if (timeline[current].id !== id) return;
      backdrop.dataset.id = id;
      const old = Array.from(backdrop.children);
      backdrop.append(image);
      const removeOld = () => old.forEach((node) => node.remove());
      if (old.length && !reduced.matches) {
        image.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }).onfinish = removeOld;
      } else removeOld();
      if (current < last) new Image().src = `assets/scenes/${timeline[current + 1].id}.webp`;
    };
    image.src = `assets/scenes/${id}.webp`;
  }
  function select(index, instant = false) {
    if (index < 0 || index > last) return;
    if (current === index) {
      revealStop();
      return;
    }
    current = index;
    const event = timeline[index];
    const eon = event.age === null ? null : eonAt(event.age);
    const story = byId("story");
    document.documentElement.style.setProperty("--accent", eon?.color ?? "var(--concept)");
    document.title = event.title + " \u2014 Deep Time";
    byId("age").textContent = event.age === null ? event.topic + " \xB7 Concept" : dateLabel(event.age);
    byId("explore-label").textContent = event.age === null ? "Explore concept" : "Explore event";
    byId("title").textContent = event.title;
    byId("summary").textContent = event.summary;
    byId("number").textContent = pad(current + 1);
    story.classList.toggle("long", event.title.length > 14);
    story.classList.toggle("multiline", event.title.length > 18);
    if (!instant && !reduced.matches) {
      story.animate(
        [{ opacity: 0.1, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
        { duration: 380, easing: "ease-out" }
      );
    }
    showScene(event.id);
    button("previous").disabled = current === 0;
    button("next").disabled = current === last;
    if (current === last || !timer) setPlaying(false);
    byId("cursor").hidden = event.age === null;
    if (event.age !== null) byId("cursor").style.left = position(event.age) + "%";
    segments.forEach((segment, i) => {
      if (eons[i] === eon) segment.setAttribute("aria-current", "true");
      else segment.removeAttribute("aria-current");
    });
    stops.forEach((stop, i) => {
      stop.tabIndex = i === current ? 0 : -1;
      if (i === current) stop.setAttribute("aria-current", "step");
      else stop.removeAttribute("aria-current");
    });
    if (rail.contains(document.activeElement)) stops[index].focus({ preventScroll: true });
    revealStop(instant);
    if (!instant) history.replaceState(null, "", "#" + event.id);
  }
  function navigate(index) {
    setPlaying(false);
    select(index);
  }
  function setPlaying(play) {
    window.clearInterval(timer);
    timer = void 0;
    if (play) {
      if (current === last) select(0);
      timer = window.setInterval(() => select(current + 1), 8500);
    }
    playback.title = play ? "Pause timeline" : current === last ? "Replay timeline" : "Play timeline";
    playback.setAttribute("aria-label", playback.title);
    playback.querySelector("use").setAttribute("href", play ? "#pause" : "#play");
  }
  button("previous").onclick = () => navigate(current - 1);
  button("next").onclick = () => navigate(current + 1);
  playback.onclick = () => setPlaying(!timer);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) setPlaying(false);
  });
  function openPanel(markup) {
    setPlaying(false);
    content.innerHTML = markup;
    panel.showModal();
    panel.scrollTop = 0;
  }
  function showDetails() {
    const event = timeline[current];
    const next = timeline[current + 1];
    const details = event.age === null ? `
    <p class="kicker">${event.topic} \xB7 Concept</p>
    <h2 id="panel-title">${event.title}</h2>
    <p>${event.detail}</p>
    <img class="diagram" src="assets/${event.diagram.file}" alt="${event.diagram.description}">
    <p>${event.explanation}</p>
    <h3>${event.question}</h3><p>${event.answer}</p>
    <div class="references">${sourceLink(...event.source)}${sourceLink(...event.furtherReading)}</div>
  ` : `
    <p class="kicker">${eonAt(event.age).name} Eon \xB7 ${dateLabel(event.age)}</p>
    <h2 id="panel-title">${event.title}</h2>
    <p>${event.summary}</p><p>${event.detail}</p>
    <h3>How we know</h3><p>${event.evidence}</p>
    ${sourceLink(...event.source)}
  `;
    openPanel(`${details}
    <button class="pill" id="continue">${next ? "Next \xB7 " + next.label : "Return to the beginning"} ${icon("arrow")}</button>
  `);
    button("continue").onclick = () => {
      panel.close();
      navigate(next ? current + 1 : 0);
    };
  }
  function showIndex() {
    let rows = "";
    let group = "";
    timeline.forEach((event, i) => {
      const eon = event.age === null ? null : eonAt(event.age);
      if (eon && group !== eon.name) {
        group = eon.name;
        rows += `<h3 class="group-title" style="--color:${eon.color}">${group} Eon</h3>`;
      }
      rows += `<button class="entry${event.age === null ? " concept-entry" : ""}" data-index="${i}" ${i === current ? 'aria-current="step"' : ""}>
      ${thumbnail(event.id)}${event.title}<small>${event.age === null ? "Concept" : dateLabel(event.age, true)}</small></button>`;
    });
    openPanel(`<h2 id="panel-title">Event index</h2>${rows}`);
    content.querySelectorAll(".entry").forEach((entry) => {
      entry.onclick = () => {
        panel.close();
        navigate(Number(entry.dataset.index));
      };
    });
  }
  function showAbout() {
    openPanel(`
    <h2 id="panel-title">About Deep Time</h2>
    <p>Explore ${milestones.length} milestones and ${timeline.length - milestones.length} concepts across Earth\u2019s history. Dates are approximate, and the AI-generated illustrations imagine how these scenes might have looked.</p>
    <h3>Reading the timeline</h3>
    <p>Large circles show dated events. Smaller circles explore related concepts. Their placement suggests a reading order. B means billion, M means million and K means thousand.</p>
    <p>The colored lines show the actual share of time each eon occupies since Earth formed. The white dot marks the age of a dated event and disappears for concepts. Select an eon to visit its first featured event.</p>
    ${sourceLink("Geologic time scale", "https://stratigraphy.org/chart/")}
    <h3>Navigation</h3>
    <p>Drag the event row to browse or swipe the scene to change events. Use the left and right arrow keys to step through time. Home and End jump to the first and last events. Press Escape to close a panel.</p>
  `);
  }
  button("explore").onclick = showDetails;
  button("index").onclick = showIndex;
  button("about").onclick = showAbout;
  panel.addEventListener("click", (event) => {
    if (event.target === panel) panel.close();
  });
  document.addEventListener("keydown", (event) => {
    if (panel.open || event.altKey || event.ctrlKey || event.metaKey) return;
    const destinations = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: last
    };
    if (Object.prototype.hasOwnProperty.call(destinations, event.key)) {
      event.preventDefault();
      navigate(destinations[event.key]);
    }
  });
  var drag;
  rail.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button === 0) {
      drag = { start: event.clientX, left: rail.scrollLeft };
    }
  });
  rail.addEventListener("pointermove", (event) => {
    if (!drag || !event.buttons) return;
    const distance = event.clientX - drag.start;
    if (!rail.classList.contains("dragging") && Math.abs(distance) > 5) {
      rail.setPointerCapture(event.pointerId);
      rail.classList.add("dragging");
      setPlaying(false);
    }
    if (rail.classList.contains("dragging")) rail.scrollLeft = drag.left - distance;
  });
  function endDrag() {
    drag = void 0;
    rail.classList.remove("dragging");
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  var touch;
  hero.addEventListener("touchstart", (event) => {
    touch = event.touches.length === 1 ? event.touches[0] : void 0;
  }, { passive: true });
  hero.addEventListener("touchend", (event) => {
    if (!touch) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - touch.clientX;
    if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(end.clientY - touch.clientY) * 1.5) {
      navigate(current + (dx < 0 ? 1 : -1));
    }
    touch = void 0;
  });
  var fullscreen = button("fullscreen");
  fullscreen.hidden = !document.fullscreenEnabled;
  fullscreen.onclick = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };
  document.onfullscreenchange = () => {
    const full = !!document.fullscreenElement;
    fullscreen.title = full ? "Exit full screen" : "Enter full screen";
    fullscreen.setAttribute("aria-label", fullscreen.title);
    fullscreen.querySelector("use").setAttribute("href", full ? "#collapse" : "#expand");
  };
  setupAudio(button("audio"));
  function fromLocation() {
    if (panel.open) panel.close();
    setPlaying(false);
    select(Math.max(0, timeline.findIndex((event) => "#" + event.id === location.hash)), true);
  }
  window.addEventListener("hashchange", fromLocation);
  window.addEventListener("resize", () => revealStop(true));
  fromLocation();
})();
