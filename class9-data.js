// ============================================================================
// CLASS 9 COMPLETE DATABASE (100% BOARD MASTERY + JEE/NEET FOUNDATION)
// ============================================================================

window.CLASS9_MATHS = {
  notes: [
    {
      classLevel: 9, board: 'ALL', chapter: 'Number Systems', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Real Numbers ($\mathbb{R}$) & Decimal Expansions:</strong></p>
          <p>• <strong>Rational Numbers ($\mathbb{Q}$):</strong> Terminating or non-terminating recurring decimals. A fraction $\frac{p}{q}$ (in lowest form) terminates iff $q = 2^m \cdot 5^n$.<br>
          • <strong>Irrational Numbers:</strong> Non-terminating, non-recurring decimals (e.g., $\sqrt{2}, \sqrt{3}, \pi, 0.101101110...$).<br>
          • <strong>Rationalisation Factor:</strong> For $\frac{1}{\sqrt{a} + \sqrt{b}}$, multiply numerator and denominator by $\sqrt{a} - \sqrt{b}$.</p>
          <p><strong>2. Laws of Radicals:</strong> $\sqrt{ab} = \sqrt{a}\sqrt{b}$, &nbsp; $\sqrt{\frac{a}{b}} = \frac{\sqrt{a}}{\sqrt{b}}$, &nbsp; $(\sqrt{a} + \sqrt{b})(\sqrt{a} - \sqrt{b}) = a - b$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>$\pi$ vs $\frac{22}{7}$ Trap:</strong> $\pi$ is <strong>irrational</strong>, whereas $\frac{22}{7}$ is <strong>rational</strong> (only an approximation of $\pi$).</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Polynomials', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Theorems & Cubic Identities (JEE Must-Know):</strong></p>
          <p>• <strong>Remainder Theorem:</strong> When $p(x)$ is divided by $(x - a)$, the remainder is $p(a)$.<br>
          • <strong>Factor Theorem:</strong> $(x - a)$ is a factor of $p(x)$ iff $p(a) = 0$.<br>
          • $(x + y + z)^2 = x^2 + y^2 + z^2 + 2xy + 2yz + 2zx$<br>
          • $(x + y)^3 = x^3 + y^3 + 3xy(x + y)$ &nbsp;|&nbsp; $(x - y)^3 = x^3 - y^3 - 3xy(x - y)$<br>
          • $x^3 + y^3 = (x + y)(x^2 - xy + y^2)$ &nbsp;|&nbsp; $x^3 - y^3 = (x - y)(x^2 + xy + y^2)$<br>
          • $x^3 + y^3 + z^3 - 3xyz = (x + y + z)(x^2 + y^2 + z^2 - xy - yz - zx)$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Conditional Identity Shortcut:</strong> If $x + y + z = 0$, then <strong>$x^3 + y^3 + z^3 = 3xyz$</strong> (used heavily in JEE Algebra).</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Coordinate Geometry', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Cartesian Plane & Quadrants:</strong></p>
          <p>• $x$-coordinate = <strong>Abscissa</strong> (perpendicular distance from $y$-axis); $y$-coordinate = <strong>Ordinate</strong> (perpendicular distance from $x$-axis).<br>
          • <strong>Signs in Quadrants:</strong> Q1 $(+,+)$, Q2 $(-,+)$, Q3 $(-,-)$, Q4 $(+,-)$.<br>
          • Any point on $x$-axis is $(x, 0)$; any point on $y$-axis is $(0, y)$; Origin is $(0, 0)$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Distance from Axis Trap:</strong> Distance of point $(x, y)$ from $x$-axis is $|y|$ (NOT $x$), and from $y$-axis is $|x|$.</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Lines and Angles', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Parallel Lines & Triangle Angle Theorems:</strong></p>
          <p>• <strong>Linear Pair:</strong> Adjacent angles on a straight line sum to $180^\circ$. Vertically opposite angles are equal.<br>
          • <strong>Parallel Lines Cut by Transversal:</strong> Corresponding angles are equal; Alternate interior angles are equal; Co-interior (consecutive interior) angles sum to $180^\circ$.<br>
          • <strong>Exterior Angle Theorem:</strong> Exterior angle of a triangle equals the sum of its two interior opposite angles ($\angle ACD = \angle A + \angle B$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Angle Bisector Formula:</strong> Internal bisectors of $\angle B$ and $\angle C$ in $\triangle ABC$ meet at angle $90^\circ + \frac{\angle A}{2}$; external bisectors meet at $90^\circ - \frac{\angle A}{2}$.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Polynomials', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If a + b + c = 0 and abc = 4, find the value of a³ + b³ + c³.', options: [], answer: '12', explanation: 'When a + b + c = 0, a³ + b³ + c³ = 3abc = 3 × 4 = 12.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Number Systems', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which of the following is an irrational number?', options: ['22/7', '3.14', 'π', '√(4/9)'], answer: 'π', explanation: 'π has a non-terminating, non-recurring decimal expansion.' }
  ]
};

window.CLASS9_PHYSICS = {
  notes: [
    {
      classLevel: 9, board: 'ALL', chapter: 'Motion', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Kinematics Equations (Uniform Acceleration $a$):</strong></p>
          <p>• $v = u + at$ &nbsp;|&nbsp; $s = ut + \frac{1}{2}at^2$ &nbsp;|&nbsp; $v^2 - u^2 = 2as$<br>
          • <strong>Uniform Circular Motion:</strong> Speed $v = \frac{2\pi r}{T}$ is constant, but <strong>velocity changes continuously</strong> due to change in direction (accelerated motion).</p>
          <p><strong>2. Graph Rules:</strong> Slope of Distance–Time graph = <strong>Speed</strong>; Slope of Velocity–Time graph = <strong>Acceleration</strong>; Area under Velocity–Time graph = <strong>Displacement</strong>.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Average Speed Shortcut:</strong> For equal distances covered at speeds $v_1$ and $v_2$, $v_{\text{avg}} = \frac{2v_1 v_2}{v_1 + v_2}$ (harmonic mean, NOT $\frac{v_1+v_2}{2}$).</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Force and Laws of Motion', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Newton's Three Laws & Conservation of Momentum:</strong></p>
          <p>• <strong>First Law (Inertia):</strong> Inertia depends strictly on <strong>Mass</strong> ($m$).<br>
          • <strong>Second Law:</strong> $F = \frac{\Delta p}{\Delta t} = ma$. Momentum $p = mv$ ($\text{kg}\cdot\text{m/s}$).<br>
          • <strong>Third Law:</strong> Action and reaction are equal and opposite, acting on <strong>two different bodies</strong>.<br>
          • <strong>Conservation of Momentum:</strong> $m_1 u_1 + m_2 u_2 = m_1 v_1 + m_2 v_2$ (recoil velocity of gun: $V = -\frac{mv}{M}$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Action–Reaction Trap:</strong> Action and reaction NEVER cancel each other out because they act on two separate objects.</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Gravitation', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Universal Law of Gravitation & Buoyancy:</strong></p>
          <p>• $F = \frac{G M m}{r^2}$ where $G = 6.67 \times 10^{-11}\text{ N}\cdot\text{m}^2/\text{kg}^2$ (universal constant).<br>
          • Acceleration due to gravity: $g = \frac{GM}{R^2} \approx 9.8\text{ m/s}^2$. On Moon, $g_{\text{moon}} = \frac{1}{6}g_{\text{earth}}$ (Mass remains constant, Weight $W = mg$ becomes $\frac{1}{6}$th).<br>
          • <strong>Archimedes' Principle:</strong> Buoyant force = Weight of fluid displaced ($F_B = \rho_{\text{fluid}} V_{\text{sub}} g$). Relative density = $\frac{\text{Density of substance}}{\text{Density of water}}$ (no unit).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>$g$ vs $G$ Trap:</strong> $g$ is maximum at the <strong>Poles</strong>, minimum at the <strong>Equator</strong>, and <strong>zero</strong> at the center of Earth; $G$ never changes anywhere in the universe.</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Work and Energy', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Work, Mechanical Energy & Commercial Unit:</strong></p>
          <p>• <strong>Work:</strong> $W = F s \cos\theta$ ($\text{Joule}$). Zero when $\theta = 90^\circ$ (e.g., coolie carrying load horizontally, centripetal force).<br>
          • <strong>Kinetic Energy:</strong> $KE = \frac{1}{2}mv^2 = \frac{p^2}{2m}$. &nbsp;|&nbsp; <strong>Potential Energy:</strong> $PE = mgh$.<br>
          • <strong>Power:</strong> $P = \frac{W}{t} = Fv$ ($\text{Watt}$). $1\text{ HP} = 746\text{ W}$.<br>
          • <strong>Commercial Unit:</strong> $1\text{ kWh} = 1\text{ unit} = 3.6 \times 10^6\text{ J}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Momentum–KE Trap:</strong> If momentum $p$ is doubled, Kinetic Energy becomes <strong>4 times</strong> ($KE \propto p^2$).</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A car travels from A to B at 40 km/h and returns from B to A at 60 km/h. Find its average speed in km/h.', options: [], answer: '48', explanation: 'v_avg = (2 × 40 × 60) / (40 + 60) = 4800 / 100 = 48 km/h.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Work and Energy', type: 'MCQ', imageUrl: '', videoUrl: '', question: '1 kilowatt-hour (1 kWh) is equal to:', options: ['3.6 × 10^5 J', '3.6 × 10^6 J', '36 × 10^6 J', '3.6 × 10^4 J'], answer: '3.6 × 10^6 J', explanation: '1 kWh = 1000 W × 3600 s = 3.6 × 10^6 Joules.' }
  ]
};

window.CLASS9_CHEMISTRY = {
  notes: [
    {
      classLevel: 9, board: 'ALL', chapter: 'Matter in Our Surroundings', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. States of Matter, Latent Heat & Evaporation:</strong></p>
          <p>• <strong>Kelvin–Celsius Conversion:</strong> $T(\text{K}) = t(^\circ\text{C}) + 273.15$.<br>
          • <strong>Latent Heat:</strong> Heat absorbed during phase change WITHOUT temperature rise (breaks intermolecular forces). Steam at $100^\circ\text{C}$ causes more severe burns than boiling water at $100^\circ\text{C}$ due to latent heat of vaporization.<br>
          • <strong>Evaporation:</strong> Surface phenomenon causing cooling; increases with higher surface area, higher temperature, higher wind speed, and <strong>lower humidity</strong>.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Sublimation Examples:</strong> Camphor, Naphthalene, Dry Ice (solid $\text{CO}_2$), Ammonium chloride ($\text{NH}_4\text{Cl}$), and Iodine convert directly between solid and gas.</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Atoms and Molecules', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Laws of Chemical Combination & Mole Concept Foundation:</strong></p>
          <p>• <strong>Law of Conservation of Mass (Lavoisier):</strong> Mass of reactants = Mass of products.<br>
          • <strong>Law of Constant Proportions (Proust):</strong> Elements in a pure compound combine in a fixed mass ratio (e.g., $\text{H}:\text{O}$ in $\text{H}_2\text{O}$ is always $1:8$).<br>
          • <strong>Avogadro Number ($N_A$):</strong> $6.022 \times 10^{23}$ particles/mol. Number of moles $n = \frac{\text{Given Mass}}{\text{Molar Mass}} = \frac{N}{N_A}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Atomicity Rule:</strong> Monoatomic ($\text{He, Ne}$), Diatomic ($\text{H}_2, \text{O}_2, \text{N}_2, \text{Cl}_2$), Tetra-atomic ($\text{P}_4$), Polyatomic ($\text{S}_8$).</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Structure of the Atom', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Subatomic Particles, Bohr Shells & Isotopes:</strong></p>
          <p>• <strong>Electron ($e^-$):</strong> J.J. Thomson | <strong>Proton ($p^+$):</strong> E. Goldstein | <strong>Neutron ($n^0$):</strong> James Chadwick.<br>
          • <strong>Bohr–Bury Scheme:</strong> Max electrons in shell $n$ = $2n^2$ ($K=2, L=8, M=18, N=32$). Outermost shell max = $8$ electrons (Octet rule).<br>
          • <strong>Isotopes vs Isobars:</strong> Isotopes have same atomic number $Z$, different mass number $A$ (e.g., $^1\text{H}, ^2\text{H}, ^3\text{H}$); Isobars have same $A$, different $Z$ (e.g., $^{40}_{18}\text{Ar}, ^{40}_{20}\text{Ca}$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Neutron Formula:</strong> Number of neutrons $n = A - Z$. Protium ($^1_1\text{H}$) is the only atom with <strong>zero neutrons</strong>.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Chemistry', chapter: 'Atoms and Molecules', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Calculate the number of moles present in 54 g of water (H2O). (H = 1, O = 16)', options: [], answer: '3', explanation: 'Molar mass of H2O = 2(1) + 16 = 18 g/mol. Moles = 54 / 18 = 3.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Chemistry', chapter: 'Structure of the Atom', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which isotope is used in the treatment of cancer?', options: ['Uranium-235', 'Cobalt-60', 'Iodine-131', 'Carbon-14'], answer: 'Cobalt-60', explanation: 'Cobalt-60 is used in cancer radiotherapy; Iodine-131 treats goitre.' }
  ]
};

window.CLASS9_BIOLOGY = {
  notes: [
    {
      classLevel: 9, board: 'ALL', chapter: 'The Fundamental Unit of Life', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Organelles & Osmosis Solutions (NEET Core):</strong></p>
          <p>• <strong>Hypotonic Solution:</strong> Cell swells (endosmosis). <strong>Isotonic:</strong> No net movement. <strong>Hypertonic:</strong> Cell shrinks (exosmosis / plasmolysis in plants).<br>
          • <strong>Mitochondria & Plastids:</strong> Semi-autonomous organelles with their own circular DNA & $70\text{S}$ ribosomes.<br>
          • <strong>Lysosomes:</strong> "Suicidal bags" containing hydrolytic digestive enzymes; <strong>Golgi Apparatus:</strong> Packaging & secretion.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Cell Division Trap:</strong> <strong>Mitosis</strong> produces 2 identical diploid ($2n$) cells for growth/repair; <strong>Meiosis</strong> produces 4 haploid ($n$) gametes for sexual reproduction.</li>
        </ul>
      `
    },
    {
      classLevel: 9, board: 'ALL', chapter: 'Tissues', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Plant & Animal Tissues Summary:</strong></p>
          <p>• <strong>Meristematic Tissue:</strong> Apical (length), Lateral/Cambium (girth/thickness), Intercalary (nodes/internodes).<br>
          • <strong>Permanent Plant Tissues:</strong> Parenchyma (storage, chlorenchyma/aerenchyma), Collenchyma (flexibility), Sclerenchyma (dead, lignified walls, coconut husk).<br>
          • <strong>Xylem vs Phloem:</strong> Xylem transports water/minerals unidirectionally (vessels, tracheids dead); Phloem transports food bidirectionally (sieve tubes, companion cells living).<br>
          • <strong>Animal Connective Tissues:</strong> Tendon (Muscle to Bone), Ligament (Bone to Bone), Cartilage (chondrocytes), Blood (fluid matrix plasma).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Cardiac Muscle Trap:</strong> Involuntary, cylindrical, branched, uninucleate, and striated—never fatigues.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Tissues', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which connective tissue joins a muscle to a bone?', options: ['Ligament', 'Tendon', 'Cartilage', 'Areolar tissue'], answer: 'Tendon', explanation: 'Tendons connect skeletal muscles to bones, while ligaments connect bone to bone.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'The Fundamental Unit of Life', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which two cell organelles possess their own DNA and ribosomes?', options: ['Golgi apparatus and Lysosomes', 'Mitochondria and Plastids', 'ER and Vacuoles', 'Ribosomes and Centrosome'], answer: 'Mitochondria and Plastids', explanation: 'Mitochondria and plastids are semi-autonomous organelles with circular DNA and 70S ribosomes.' }
  ]
};
