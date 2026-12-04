window.BIOLOGY_DATA = {
  notes: [
    // CLASS 8 BIOLOGY
    {
      classLevel: 8,
      board: 'ALL',
      chapter: 'Cell Structure & Functions',
      videoUrl: '',
      layer1: '1. Cell is the basic structural and functional unit of life (discovered by Robert Hooke in $1665$).<br>2. Plant cells have a rigid cell wall (cellulose) and plastids (chloroplasts), which are absent in animal cells.',
      layer2: '• Prokaryotic cells (bacteria, blue-green algae) lack a well-defined nuclear membrane, whereas eukaryotic cells possess a membrane-bound nucleus.'
    },
    {
      classLevel: 8,
      board: 'ALL',
      chapter: 'Microorganisms',
      videoUrl: '',
      layer1: '1. Major groups: Bacteria, Fungi, Protozoa, and Algae (Viruses reproduce only inside host cells).<br>2. <em>Rhizobium</em> fixes atmospheric nitrogen in root nodules of leguminous plants.',
      layer2: '• Antibiotics (like Penicillin) act against bacterial infections—they do NOT cure viral diseases like the common cold or flu.'
    },

    // CLASS 9 BIOLOGY
    {
      classLevel: 9,
      board: 'ALL',
      chapter: 'The Fundamental Unit of Life',
      videoUrl: '',
      layer1: '1. Mitochondria: Powerhouse of the cell (generates $\\text{ATP}$); possesses its own DNA and ribosomes.<br>2. Lysosomes: Suicidal bags containing digestive enzymes.',
      layer2: '• In a hypotonic solution, a plant cell swells (turgid) without bursting due to its cell wall, whereas an animal cell may lyse.'
    },
    {
      classLevel: 9,
      board: 'ALL',
      chapter: 'Tissues',
      videoUrl: '',
      layer1: '1. Plant Meristematic Tissues: Apical (length), Lateral/Cambium (girth), Intercalary (internodes).<br>2. Xylem transports water/minerals unidirectionally; Phloem transports food bidirectionally.',
      layer2: '• Among xylem elements, only Xylem Parenchyma is living; among phloem elements, only Phloem Fibres are dead.'
    },

    // CLASS 10 BIOLOGY
    {
      classLevel: 10,
      board: 'ALL',
      chapter: 'Life Processes',
      videoUrl: '',
      layer1: '1. Photosynthesis: $$6\\text{CO}_2 + 12\\text{H}_2\\text{O} \\xrightarrow{\\text{Chlorophyll, Sunlight}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 + 6\\text{H}_2\\text{O}$$<br>2. Nephron is the structural and functional filtration unit of the kidney.',
      layer2: '• Oxygen released during photosynthesis comes from photolysis of water ($\\text{H}_2\\text{O}$), NOT from $\\text{CO}_2$.'
    },
    {
      classLevel: 10,
      board: 'ALL',
      chapter: 'Heredity',
      videoUrl: '',
      layer1: '1. Mendel’s Monohybrid Cross ($F_2$): Phenotypic ratio $= 3:1$, Genotypic ratio $= 1:2:1$.<br>2. Mendel’s Dihybrid Cross ($F_2$): Phenotypic ratio $= 9:3:3:1$.',
      layer2: '• Human sex determination: Father determines the biological sex of the child ($50\\%$ sperm carry $X$, $50\\%$ carry $Y$).'
    },

    // CLASS 11 BIOLOGY
    {
      classLevel: 11,
      board: 'ALL',
      chapter: 'Cell: The Unit of Life',
      videoUrl: '',
      layer1: '1. Fluid Mosaic Model (Singer & Nicolson, $1972$): Quasi-fluid nature of lipids enables lateral movement of proteins.<br>2. Prokaryotic ribosomes are $70\\text{S}$ ($50\\text{S} + 30\\text{S}$); Eukaryotic cytoplasmic ribosomes are $80\\text{S}$ ($60\\text{S} + 40\\text{S}$).',
      layer2: '• NCERT Trap: Membrane-bound organelles are completely absent in prokaryotes, but non-membrane-bound $70\\text{S}$ ribosomes are present.'
    },
    {
      classLevel: 11,
      board: 'ALL',
      chapter: 'Human Physiology',
      videoUrl: '',
      layer1: '1. Cardiac Output $=$ Stroke Volume $\\times$ Heart Rate ($70\\text{ mL} \\times 72\\text{ bpm} \\approx 5040\\text{ mL/min}$).<br>2. Normal GFR (Glomerular Filtration Rate) in a healthy individual is $125\\text{ mL/min}$ ($180\\text{ L/day}$).',
      layer2: '• NCERT Line: SAN (Sino-Atrial Node) is located in the right upper corner of the right atrium and sets the pace ($70\\text{--}75\\text{ min}^{-1}$).'
    },

    // CLASS 12 BIOLOGY
    {
      classLevel: 12,
      board: 'ALL',
      chapter: 'Genetics & Evolution',
      videoUrl: '',
      layer1: '1. Central Dogma: $\\text{DNA} \\xrightarrow{\\text{Transcription}} \\text{mRNA} \\xrightarrow{\\text{Translation}} \\text{Protein}$.<br>2. Hardy-Weinberg Equilibrium: $p^2 + 2pq + q^2 = 1$ and $p + q = 1$.',
      layer2: '• Start Codon: $\\text{AUG}$ (codes for Methionine); Stop/Nonsense Codons: $\\text{UAA}$, $\\text{UAG}$, $\\text{UGA}$.'
    },
    {
      classLevel: 12,
      board: 'ALL',
      chapter: 'Ecology & Environment',
      videoUrl: '',
      layer1: '1. Lindeman’s $10\\%$ Law: Only $10\\%$ of energy is transferred from one trophic level to the next.<br>2. Exponential Growth: $\\frac{dN}{dt} = rN$; Logistic Growth: $\\frac{dN}{dt} = rN\\left(\\frac{K - N}{K}\\right)$.',
      layer2: '• Pyramid of Energy is ALWAYS upright, whereas Pyramid of Biomass in sea/aquatic ecosystems is inverted.'
    }
  ],
  questions: [
    // CLASS 8
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Cell Structure & Functions', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which organelle is present in plant cells for photosynthesis but absent in animal cells?', optionA: 'Chloroplast', optionB: 'Mitochondria', optionC: 'Ribosome', optionD: 'Nucleus', answer: 'A', explanation: 'Chloroplasts contain chlorophyll pigment required for photosynthesis and are found only in plant cells.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Microorganisms', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which bacterium converts milk into curd?', optionA: 'Lactobacillus', optionB: 'Rhizobium', optionC: 'Vibrio cholerae', optionD: 'Salmonella', answer: 'A', explanation: 'Lactobacillus multiplies in milk and converts lactose into lactic acid, forming curd.' },

    // CLASS 9
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'The Fundamental Unit of Life', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which cell organelle is known as the "suicidal bag" of the cell?', optionA: 'Lysosome', optionB: 'Golgi apparatus', optionC: 'Endoplasmic reticulum', optionD: 'Vacuole', answer: 'A', explanation: 'Lysosomes contain powerful hydrolytic enzymes capable of digesting damaged cellular components.' },
    { classLevel: 9, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Tissues', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which plant tissue provides flexibility to tendrils and stems without breaking?', optionA: 'Collenchyma', optionB: 'Sclerenchyma', optionC: 'Xylem tracheids', optionD: 'Cork', answer: 'A', explanation: 'Collenchyma provides mechanical support and elasticity/flexibility to growing stems and leaves.' },

    // CLASS 10
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Life Processes', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Breakdown of pyruvate to give carbon dioxide, water, and energy takes place in:', optionA: 'Mitochondria', optionB: 'Cytoplasm', optionC: 'Chloroplast', optionD: 'Nucleus', answer: 'A', explanation: 'Aerobic breakdown of pyruvate (Krebs cycle) occurs inside the mitochondria.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Heredity', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'In Mendel’s monohybrid cross between pure tall ($TT$) and pure dwarf ($tt$) pea plants, the phenotypic ratio in $F_2$ generation is:', optionA: '3 : 1', optionB: '1 : 2 : 1', optionC: '9 : 3 : 3 : 1', optionD: '1 : 1', answer: 'A', explanation: 'In $F_2$, $3$ plants are tall ($1\\,TT + 2\\,Tt$) and $1$ is dwarf ($tt$), giving a $3:1$ phenotypic ratio.' },

    // CLASS 11
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Cell: The Unit of Life', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which of the following cell organelles is NOT bound by a membrane?', optionA: 'Ribosome', optionB: 'Lysosome', optionC: 'Peroxisome', optionD: 'Mitochondrion', answer: 'A', explanation: 'Ribosomes are non-membrane-bound ribonucleoprotein particles found in both prokaryotes and eukaryotes.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Human Physiology', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If a person’s stroke volume is $70\\text{ mL}$ and heart rate is $75\\text{ beats/min}$, calculate the cardiac output in $\\text{mL/min}$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '5250', explanation: '$\\text{Cardiac Output} = 70\\text{ mL} \\times 75\\text{ min}^{-1} = 5250\\text{ mL/min}$.' },

    // CLASS 12
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Genetics & Evolution', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which of the following acts as an initiator codon during translation?', optionA: 'AUG', optionB: 'UAA', optionC: 'UAG', optionD: 'UGA', answer: 'A', explanation: '$\\text{AUG}$ codes for Methionine and initiates translation; $\\text{UAA, UAG, UGA}$ are stop codons.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Ecology & Environment', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If $10,000\\text{ J}$ of solar energy is trapped by producers, how much energy (in Joules) will be available to secondary consumers according to Lindeman’s $10\\%$ law?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '100', explanation: 'Producers ($10,000\\text{ J}$) $\\rightarrow$ Primary consumers ($1,000\\text{ J}$) $\\rightarrow$ Secondary consumers ($100\\text{ J}$).' }
  ]
};
