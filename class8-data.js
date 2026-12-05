// ============================================================================
// CLASS 8 COMPLETE DATABASE (100% BOARD MASTERY + JEE/NEET FOUNDATION)
// ============================================================================

window.CLASS8_MATHS = {
  notes: [
    {
      classLevel: 8, board: 'ALL', chapter: 'Rational Numbers', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Properties of Rational Numbers ($\mathbb{Q}$):</strong></p>
          <p>• <strong>Closure & Commutativity:</strong> Closed and commutative under Addition ($a+b = b+a$) and Multiplication ($a \times b = b \times a$). NOT commutative under subtraction or division.<br>
          • <strong>Distributive Property:</strong> $a(b + c) = ab + ac$ and $a(b - c) = ab - ac$.<br>
          • <strong>Identities & Inverses:</strong> Additive identity = $0$; Multiplicative identity = $1$. Additive inverse of $\frac{p}{q}$ is $-\frac{p}{q}$; Multiplicative inverse (reciprocal) of $\frac{p}{q}$ is $\frac{q}{p}$ ($p \neq 0$).</p>
          <p><strong>2. Density Property:</strong> Between any two distinct rational numbers $a$ and $b$, there exist <strong>infinitely many</strong> rational numbers (e.g., mean $\frac{a+b}{2}$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Zero Reciprocal Trap:</strong> $0$ has <strong>NO reciprocal</strong> because $\frac{1}{0}$ is undefined. Only $1$ and $-1$ are equal to their own reciprocals.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Linear Equations in One Variable', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Standard Form & Transposition Rules:</strong></p>
          <p>• General form: $ax + b = 0$ ($a \neq 0$), which has a <strong>unique solution</strong> $x = -\frac{b}{a}$.<br>
          • <strong>Transposition:</strong> Moving a term across '$=$' changes its sign ($+ \leftrightarrow -$, $\times \leftrightarrow \div$).<br>
          • <strong>Cross-Multiplication:</strong> If $\frac{ax+b}{cx+d} = \frac{p}{q}$, then $q(ax+b) = p(cx+d)$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Age & Digit Word Problem Formula:</strong> A two-digit number with tens digit $x$ and units digit $y$ is written as <strong>$10x + y$</strong> (reversed = $10y + x$).</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Algebraic Expressions', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Standard Algebraic Identities (Must-Memorize for JEE Foundation):</strong></p>
          <p>• $(a + b)^2 = a^2 + 2ab + b^2$<br>
          • $(a - b)^2 = a^2 - 2ab + b^2$<br>
          • $a^2 - b^2 = (a + b)(a - b)$<br>
          • $(x + a)(x + b) = x^2 + (a + b)x + ab$</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Sign Trap:</strong> $(a - b)^2$ is NEVER $a^2 - b^2$. Always include the middle term $-2ab$.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Exponents and Powers', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Laws of Exponents (For non-zero base $a, b$):</strong></p>
          <p>• $a^m \times a^n = a^{m+n}$ &nbsp;|&nbsp; $\frac{a^m}{a^n} = a^{m-n}$ &nbsp;|&nbsp; $(a^m)^n = a^{mn}$<br>
          • $a^m \times b^m = (ab)^m$ &nbsp;|&nbsp; $\left(\frac{a}{b}\right)^m = \frac{a^m}{b^m}$<br>
          • <strong>Negative & Zero Exponents:</strong> $a^{-m} = \frac{1}{a^m}$ &nbsp;|&nbsp; $a^0 = 1$ ($a \neq 0$).</p>
          <p><strong>2. Scientific Notation:</strong> Written as $k \times 10^n$ where $1 \le k < 10$ and $n \in \mathbb{Z}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Base Comparison Rule:</strong> If $a^x = a^y$ (for $a > 0, a \neq 1$), then $x = y$. Also $(-1)^{\text{even}} = +1$ and $(-1)^{\text{odd}} = -1$.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Mensuration', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. 2D & 3D Geometry Formulas:</strong></p>
          <p>• <strong>Trapezium Area:</strong> $\frac{1}{2} \times (\text{sum of parallel sides}) \times h = \frac{1}{2}(a + b)h$<br>
          • <strong>Rhombus Area:</strong> $\frac{1}{2} \times d_1 \times d_2$<br>
          • <strong>Cube:</strong> $\text{LSA} = 4a^2$, $\text{TSA} = 6a^2$, $\text{Volume} = a^3$<br>
          • <strong>Cuboid:</strong> $\text{LSA} = 2h(l + b)$, $\text{TSA} = 2(lb + bh + hl)$, $\text{Volume} = lbh$<br>
          • <strong>Cylinder:</strong> $\text{CSA} = 2\pi rh$, $\text{TSA} = 2\pi r(r + h)$, $\text{Volume} = \pi r^2 h$</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Unit Conversion Trap:</strong> $1\text{ m}^3 = 1000\text{ Litres}$, $1\text{ Litre} = 1000\text{ cm}^3$, and $1\text{ m}^2 = 10,000\text{ cm}^2$.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Rational Numbers', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which rational number does NOT have a reciprocal?', options: ['1', '-1', '0', '1/2'], answer: '0', explanation: 'Division by zero (1/0) is undefined, so 0 has no multiplicative inverse.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Exponents and Powers', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the value of (3^0 + 4^-1) × 2^2.', options: [], answer: '5', explanation: '(1 + 1/4) × 4 = (5/4) × 4 = 5.' },
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Mensuration', type: 'NUM', imageUrl: '', videoUrl: '', question: 'The diagonals of a rhombus are 10 cm and 12 cm. Find its area in cm².', options: [], answer: '60', explanation: 'Area = (1/2) × d1 × d2 = (1/2) × 10 × 12 = 60 cm².' }
  ]
};

window.CLASS8_PHYSICS = {
  notes: [
    {
      classLevel: 8, board: 'ALL', chapter: 'Force and Pressure', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Force & Types of Forces:</strong></p>
          <p>• <strong>Force ($F$):</strong> A push or pull resulting from interaction between two objects. SI Unit: <strong>Newton ($\text{N}$)</strong>; CGS Unit: <strong>dyne</strong> ($1\text{ N} = 10^5\text{ dyne}$).<br>
          • <strong>Contact Forces:</strong> Muscular force, Frictional force.<br>
          • <strong>Non-Contact Forces:</strong> Gravitational force, Electrostatic force, Magnetic force.</p>
          <p><strong>2. Pressure ($P$):</strong></p>
          <p>• $P = \frac{\text{Thrust (Perpendicular Force)}}{\text{Area}} = \frac{F}{A}$. SI Unit: <strong>Pascal ($\text{Pa}$ or $\text{N/m}^2$)</strong>.<br>
          • <strong>Liquid Pressure:</strong> $P = h\rho g$ (increases with depth $h$, acts equally in all directions at the same depth).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Area vs Pressure Trap:</strong> Smaller contact area gives <strong>higher pressure</strong> for the same force (sharp knives, wide school bag straps, broad camel feet).</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Friction', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Friction & Its Order of Magnitude:</strong></p>
          <p>• Friction always opposes relative motion between two surfaces in contact.<br>
          • <strong>Order of Friction:</strong> $\text{Static Friction} > \text{Sliding Friction} > \text{Rolling Friction}$.<br>
          • <strong>Fluid Friction (Drag):</strong> Depends on speed of object, shape of object (streamlined shapes reduce drag), and nature/viscosity of fluid.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Self-Adjusting Trap:</strong> Static friction is self-adjusting up to its maximum value (limiting friction). Ball bearings convert sliding friction into rolling friction.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Sound', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Wave Parameters & Human Hearing:</strong></p>
          <p>• Sound is produced by vibrating bodies and requires a <strong>material medium</strong> (cannot travel in vacuum).<br>
          • <strong>Frequency ($f$):</strong> Oscillations per second ($\text{Hz}$). $f = \frac{1}{T}$ ($T$ = Time period). Determines <strong>Pitch</strong>.<br>
          • <strong>Amplitude ($A$):</strong> Maximum displacement. Determines <strong>Loudness</strong> ($\text{Loudness} \propto A^2$, measured in decibels $\text{dB}$).<br>
          • <strong>Audible Range:</strong> $20\text{ Hz}$ to $20,000\text{ Hz}$ ($20\text{ kHz}$). Below $20\text{ Hz}$ = Infrasonic; Above $20\text{ kHz}$ = Ultrasonic.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Speed of Sound Order:</strong> $\text{Solids} > \text{Liquids} > \text{Gases}$ ($\approx 343\text{ m/s}$ in air at $20^\circ\text{C}$). Doubling amplitude makes sound <strong>4 times</strong> louder!</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Light', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Laws of Reflection & Multiple Images:</strong></p>
          <p>• <strong>First Law:</strong> Angle of incidence ($\angle i$) = Angle of reflection ($\angle r$).<br>
          • <strong>Second Law:</strong> Incident ray, reflected ray, and normal at the point of incidence all lie in the same plane.<br>
          • <strong>Multiple Images Formula:</strong> Number of images $n = \frac{360^\circ}{\theta} - 1$ (used in Kaleidoscope & Periscope).<br>
          • <strong>Human Eye:</strong> Image forms on <strong>Retina</strong>. <strong>Rods</strong> sense dim light; <strong>Cones</strong> sense bright light & colours. Blind spot has no photoreceptors.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Normal Incidence Trap:</strong> When a light ray falls perpendicular to a mirror, $\angle i = 0^\circ$ and $\angle r = 0^\circ$ (NOT $90^\circ$—angles are always measured from the Normal!).</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Force and Pressure', type: 'MCQ', imageUrl: '', videoUrl: '', question: '1 Newton is equal to how many dynes?', options: ['10^3 dyne', '10^5 dyne', '10^7 dyne', '10^2 dyne'], answer: '10^5 dyne', explanation: '1 N = 1 kg·m/s² = 1000 g × 100 cm/s² = 10^5 dyne.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Sound', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A pendulum oscillates 40 times in 4 seconds. Find its frequency in Hz.', options: [], answer: '10', explanation: 'Frequency = Number of oscillations / Time = 40 / 4 = 10 Hz.' },
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Light', type: 'NUM', imageUrl: '', videoUrl: '', question: 'How many images are formed when two plane mirrors are placed at an angle of 60°?', options: [], answer: '5', explanation: 'n = (360° / 60°) - 1 = 6 - 1 = 5 images.' }
  ]
};

window.CLASS8_CHEMISTRY = {
  notes: [
    {
      classLevel: 8, board: 'ALL', chapter: 'Chemical Effects of Electric Current', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Conductors, Electrolytes & Electroplating:</strong></p>
          <p>• Distilled water is a poor conductor; adding salts, acids, or bases forms free ions that conduct electricity.<br>
          • <strong>Chemical Effects:</strong> Gas bubbles at electrodes, metal deposits on electrodes, or colour change of solution.<br>
          • <strong>Electroplating:</strong> Depositing a layer of desired metal on another material using electricity (e.g., Chromium plating on car parts, Tin plating on iron cans).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Electrode Polarity Rule:</strong> The object to be electroplated is connected to the <strong>Cathode (negative terminal)</strong>, while the pure metal plate is connected to the <strong>Anode (positive terminal)</strong>.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Chemistry', chapter: 'Chemical Effects of Electric Current', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'During copper electroplating, the object to be coated is connected to which terminal of the battery?', options: ['Positive terminal (Anode)', 'Negative terminal (Cathode)', 'Either terminal', 'Earth wire'], answer: 'Negative terminal (Cathode)', explanation: 'Positive Cu²⁺ ions move toward the negatively charged cathode and deposit on the object.' }
  ]
};

window.CLASS8_BIOLOGY = {
  notes: [
    {
      classLevel: 8, board: 'ALL', chapter: 'Cell Structure & Functions', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Cell Organelles & Plant vs Animal Cell:</strong></p>
          <p>• <strong>Cell Wall:</strong> Present ONLY in plants, fungi, and bacteria (made of cellulose in plants); gives rigidity.<br>
          • <strong>Nucleus:</strong> Control center; contains chromosomes (genes) and nucleolus.<br>
          • <strong>Prokaryotes vs Eukaryotes:</strong> Prokaryotes (Bacteria, Blue-green algae) lack a nuclear membrane; Eukaryotes (Plants, Animals, Fungi) have a well-defined nucleus.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Size & Shape Trap:</strong> Cell size is related to its <strong>function</strong>, NOT the size of the organism (an elephant's nerve cell is similar in structure to a rat's, just longer).</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Microorganisms', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Useful & Harmful Microbes (NEET Foundation):</strong></p>
          <p>• <strong>Curd Formation:</strong> <em>Lactobacillus</em> bacteria convert milk into curd.<br>
          • <strong>Fermentation & Antibiotics:</strong> <em>Yeast</em> produces alcohol & $\text{CO}_2$; <em>Penicillium</em> (fungus) produces Penicillin (discovered by Alexander Fleming).<br>
          • <strong>Nitrogen Fixation:</strong> <em>Rhizobium</em> in root nodules of legumes converts atmospheric $\text{N}_2$ into usable nitrates.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Vector vs Pathogen Trap:</strong> Female <em>Anopheles</em> mosquito is the carrier (vector) of Malaria, while the actual pathogen is the protozoan <strong><em>Plasmodium</em></strong>. Female <em>Aedes</em> carries Dengue virus.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Reproduction in Animals', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Sexual & Asexual Reproduction:</strong></p>
          <p>• <strong>Fertilization:</strong> Fusion of male gamete (sperm) and female gamete (ovum) to form a single-celled <strong>Zygote</strong>.<br>
          • <strong>Internal vs External Fertilization:</strong> Internal in humans, cows, hens; External in frogs, fish, starfish.<br>
          • <strong>Asexual Reproduction:</strong> Budding in <em>Hydra</em> & Yeast; Binary fission in <em>Amoeba</em>.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Ploidy Sequence:</strong> Gametes (haploid $n$) $\rightarrow$ Zygote (diploid $2n$) $\rightarrow$ Embryo $\rightarrow$ Foetus.</li>
        </ul>
      `
    },
    {
      classLevel: 8, board: 'ALL', chapter: 'Crop Production', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Kharif vs Rabi Crops:</strong></p>
          <p>• <strong>Kharif Crops (Rainy season, June–Sept):</strong> Paddy, Maize, Soyabean, Groundnut, Cotton.<br>
          • <strong>Rabi Crops (Winter season, Oct–March):</strong> Wheat, Gram, Pea, Mustard, Linseed.<br>
          • <strong>Modern Irrigation:</strong> Sprinkler system (sandy/uneven land) & Drip system (fruit plants/water-scarce areas).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Fertilizer vs Manure:</strong> Fertilizers (Urea, NPK) are inorganic salts rich in specific nutrients but provide NO humus; Manure is organic and enriches soil humus.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Microorganisms', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which microorganism is responsible for causing Malaria?', options: ['Female Anopheles mosquito', 'Plasmodium', 'Lactobacillus', 'Aedes mosquito'], answer: 'Plasmodium', explanation: 'Plasmodium is the protozoan parasite; Female Anopheles is only the vector.' },
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Biology', chapter: 'Crop Production', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which of the following is a Rabi crop?', options: ['Paddy', 'Maize', 'Wheat', 'Cotton'], answer: 'Wheat', explanation: 'Wheat is grown in the winter (Rabi) season from October to March.' }
  ]
};
