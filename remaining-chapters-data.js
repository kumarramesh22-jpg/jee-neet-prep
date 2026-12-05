// ============================================================================
// COMPLETE REMAINING CHAPTERS & UNIVERSAL ALIASES (CLASS 8, 9 & 10)
// ============================================================================

// 1. Universal Aliases for all CBSE, ICSE, State Board, JEE & NEET titles
Object.assign(window.CHAPTER_ALIASES || {}, {
  'Understanding Quadrilaterals': 'Construction of Quadrilaterals',
  'Exploring Geometrical Figures': 'Construction of Quadrilaterals',
  'Frequency Distribution Tables and Graphs': 'Data Handling',
  'Squares and Square Roots': 'Square Roots and Cube Roots',
  'Cubes and Cube Roots': 'Square Roots and Cube Roots',
  'Exponents': 'Exponents and Powers',
  'Playing with Numbers': 'Rational Numbers',
  'Comparing Quantities': 'Comparing Quantities using Proportion',
  'Area of Plane Figures': 'Mensuration',
  'Surface Areas and Volumes': 'Mensuration',
  'Direct and Inverse Proportions': 'Comparing Quantities using Proportion',
  'Factorisation': 'Algebraic Expressions',
  'Introduction to Graphs': 'Data Handling',
  'What is Science?': 'Cell Structure & Functions',
  'Cell - The Basic Unit of Life': 'Cell Structure & Functions',
  'The World of Microorganisms': 'Microorganisms',
  'Microorganisms: Friend and Foe': 'Microorganisms',
  'Conservation of Plants and Animals': 'Crop Production',
  'Crop Production and Management': 'Crop Production',
  'Reaching the Age of Adolescence': 'Reproduction in Animals',
  'Light Energy': 'Light',
  'Heat Transfer': 'Combustion and Flame',
  'Physical Quantities and Measurement': 'Force and Pressure',
  'Elements, Compounds and Mixtures': 'Is Matter Around Us Pure?',
  'Physical and Chemical Changes': 'Chemical Reactions & Equations',
  'Language of Chemistry': 'Atoms and Molecules',

  // Class 9 Universal Aliases
  'Rational and Irrational Numbers': 'Number Systems',
  'Compound Interest': 'Comparing Quantities using Proportion',
  'Expansions': 'Algebraic Expressions',
  'Simultaneous Linear Equations': 'Pair of Linear Equations in Two Variables',
  'Triangles': 'Triangles & Circles',
  'Quadrilaterals': 'Construction of Quadrilaterals',
  'Circles': 'Triangles & Circles',
  "Heron's Formula": 'Mensuration',
  'Statistics': 'Data Handling',
  'Probability': 'Data Handling',
  'Linear Equations in Two Variables': 'Pair of Linear Equations in Two Variables',
  "Introduction to Euclid's Geometry": 'Lines and Angles',
  'Measurements and Experimentation': 'Motion',
  'Motion in One Dimension': 'Motion',
  'Pressure in Fluids and Atmospheric Pressure': 'Force and Pressure',
  'The Language of Chemistry': 'Atoms and Molecules',
  'Chemical Changes and Reactions': 'Chemical Reactions & Equations',
  'Atomic Structure and Chemical Bonding': 'Structure of the Atom',
  'Cell: The Unit of Life': 'The Fundamental Unit of Life',
  'Tissues: Plant and Animal Tissues': 'Tissues',
  'Improvement in Food Resources': 'Crop Production',

  // Class 10 Universal Aliases
  'Sets': 'Sets & Functions',
  'Chemical Reactions and Equations': 'Chemical Reactions & Equations',
  'The Human Eye and the Colourful World': 'Human Eye & Colourful World',
  'Magnetic Effects of Electric Current': 'Magnetic Effects of Current',
  'Our Environment': 'Heredity',
  'Periodic Properties': 'Metals & Non-metals',
  'Analytical Chemistry': 'Acids, Bases and Salts',
  'Mole Concept and Stoichiometry': 'Atoms and Molecules',
  'Electrolysis': 'Chemical Effects of Electric Current',
  'Metallurgy': 'Metals & Non-metals',
  'Study of Compounds': 'Acids, Bases and Salts',
  'Organic Chemistry': 'Carbon and its Compounds',
  'Cell Cycle and Cell Division': 'The Fundamental Unit of Life',
  'Genetics': 'Heredity',
  'Absorption by Roots': 'Life Processes',
  'Transpiration': 'Life Processes',
  'Photosynthesis': 'Life Processes',
  'Chemical Coordination in Plants': 'Control and Coordination',
  'Goods and Services Tax (GST)': 'Comparing Quantities using Proportion',
  'Banking': 'Comparing Quantities using Proportion',
  'Shares and Dividends': 'Comparing Quantities using Proportion',
  'Linear Inequations': 'Linear Equations in One Variable',
  'Ratio and Proportion': 'Comparing Quantities using Proportion',
  'Similarity': 'Triangles & Circles',
  'Loci': 'Triangles & Circles'
});

// 2. Remaining Class 8 Notes & Questions
window.REMAINING_NOTES = [
  {
    classLevel: 8, board: 'ALL', chapter: 'Construction of Quadrilaterals', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Polygon Angle Sum & Quadrilateral Properties:</strong></p>
        <p>• <strong>Sum of Interior Angles</strong> of an $n$-sided polygon = $(n - 2) \times 180^\circ$ (for a quadrilateral, $n = 4 \Rightarrow 360^\circ$).<br>
        • <strong>Sum of Exterior Angles</strong> of ANY convex polygon = <strong>$360^\circ$</strong>.<br>
        • <strong>Unique Quadrilateral Construction:</strong> Requires <strong>5 independent measurements</strong> (e.g., 4 sides + 1 diagonal, 3 sides + 2 diagonals, 2 adjacent sides + 3 angles).<br>
        • <strong>Special Parallelograms:</strong> Rhombus diagonals bisect at $90^\circ$; Rectangle diagonals are equal; Square diagonals are equal AND bisect at $90^\circ$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Number of Diagonals Formula:</strong> An $n$-sided polygon has $\frac{n(n - 3)}{2}$ diagonals (Quadrilateral = $2$, Pentagon = $5$, Hexagon = $9$).</li>
      </ul>
    `
  },
  {
    classLevel: 8, board: 'ALL', chapter: 'Square Roots and Cube Roots', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Perfect Squares, Cubes & Pythagorean Triplets:</strong></p>
        <p>• A number ending in $2, 3, 7,$ or $8$ is <strong>NEVER</strong> a perfect square.<br>
        • Numbers between $n^2$ and $(n+1)^2$ = <strong>$2n$</strong> non-square numbers.<br>
        • Sum of first $n$ odd natural numbers = <strong>$n^2$</strong>.<br>
        • <strong>Pythagorean Triplet Form:</strong> $(2m, \; m^2 - 1, \; m^2 + 1)$ for $m > 1$.<br>
        • <strong>Hardy–Ramanujan Number:</strong> $1729 = 1^3 + 12^3 = 9^3 + 10^3$ (smallest number expressible as sum of two cubes in two ways).</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Negative Cube Root Rule:</strong> Square root of a negative number is not real, but cube root of a negative number IS real: $\sqrt[3]{-x} = -\sqrt[3]{x}$ (e.g., $\sqrt[3]{-64} = -4$).</li>
      </ul>
    `
  },
  {
    classLevel: 8, board: 'ALL', chapter: 'Comparing Quantities using Proportion', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Percentage, Profit/Loss, Discount & Compound Interest:</strong></p>
        <p>• $\text{Profit}\% = \frac{\text{Profit}}{\text{CP}} \times 100$ &nbsp;|&nbsp; $\text{Loss}\% = \frac{\text{Loss}}{\text{CP}} \times 100$ (always calculated on Cost Price).<br>
        • $\text{Discount} = \text{Marked Price (MP)} - \text{Selling Price (SP)}$; $\text{Discount}\% = \frac{\text{Discount}}{\text{MP}} \times 100$.<br>
        • <strong>Compound Interest (Annually):</strong> $A = P\left(1 + \frac{R}{100}\right)^n$, &nbsp; $\text{CI} = A - P$.<br>
        • <strong>Half-Yearly Compounding:</strong> Rate = $\frac{R}{2}\%$, Time = $2n$ half-years.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Successive Percentage Change Shortcut:</strong> Two successive changes of $x\%$ and $y\%$ equal a net change of <strong>$\left(x + y + \frac{xy}{100}\right)\%$</strong>.</li>
      </ul>
    `
  },
  {
    classLevel: 8, board: 'ALL', chapter: 'Data Handling', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Statistics & Basic Probability:</strong></p>
        <p>• <strong>Mean ($\bar{x}$):</strong> $\frac{\text{Sum of observations}}{\text{Number of observations}}$ | <strong>Range:</strong> $\text{Max} - \text{Min}$.<br>
        • <strong>Pie Chart Central Angle:</strong> $\frac{\text{Value of component}}{\text{Total value}} \times 360^\circ$.<br>
        • <strong>Probability:</strong> $P(E) = \frac{\text{Favourable outcomes}}{\text{Total outcomes}}$, where $0 \le P(E) \le 1$ and $P(E) + P(\text{not } E) = 1$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Playing Cards Quick Count:</strong> Total = $52$ ($26$ Red: Hearts, Diamonds; $26$ Black: Spades, Clubs). Face cards = $12$ ($4$ Kings, $4$ Queens, $4$ Jacks).</li>
      </ul>
    `
  },
  {
    classLevel: 10, board: 'ALL', chapter: 'Triangles & Circles', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Basic Proportionality Theorem (Thales) & Similarity:</strong></p>
        <p>• <strong>BPT (Thales Theorem):</strong> If $DE \parallel BC$ in $\triangle ABC$, then $\frac{AD}{DB} = \frac{AE}{EC}$ and $\frac{AD}{AB} = \frac{AE}{AC} = \frac{DE}{BC}$.<br>
        • <strong>Area Ratio of Similar Triangles:</strong> If $\triangle ABC \sim \triangle DEF$, then $\frac{\text{ar}(\triangle ABC)}{\text{ar}(\triangle DEF)} = \left(\frac{AB}{DE}\right)^2 = \left(\frac{BC}{EF}\right)^2 = \left(\frac{AC}{DF}\right)^2$.<br>
        • <strong>Circle Tangent Theorems:</strong> Tangent is perpendicular to radius at point of contact ($OP \perp PT$). Lengths of two tangents drawn from an external point $P$ to a circle are equal ($PA = PB$).</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Tangent Length Formula:</strong> From external point $P$ at distance $d$ from center of circle with radius $r$, tangent length $L = \sqrt{d^2 - r^2}$.</li>
      </ul>
    `
  },
  {
    classLevel: 10, board: 'ALL', chapter: 'Surface Areas and Volumes', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Cone, Sphere & Hemisphere Formulas:</strong></p>
        <p>• <strong>Right Circular Cone:</strong> Slant height $l = \sqrt{r^2 + h^2}$; $\text{CSA} = \pi rl$; $\text{TSA} = \pi r(l + r)$; $\text{Volume} = \frac{1}{3}\pi r^2 h$.<br>
        • <strong>Sphere:</strong> $\text{Surface Area} = 4\pi r^2$; $\text{Volume} = \frac{4}{3}\pi r^3$.<br>
        • <strong>Hemisphere:</strong> $\text{CSA} = 2\pi r^2$; $\text{TSA} = 3\pi r^2$; $\text{Volume} = \frac{2}{3}\pi r^3$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Recasting Conservation Rule:</strong> When a 3D solid is melted and recast into smaller solids, <strong>Total Volume remains constant</strong> ($V_{\text{big}} = n \times V_{\text{small}}$), while surface area increases.</li>
      </ul>
    `
  },
  {
    classLevel: 10, board: 'ALL', chapter: 'Coordinate Geometry', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Distance, Section & Midpoint Formulas:</strong></p>
        <p>• <strong>Distance Formula:</strong> $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Distance from origin = $\sqrt{x^2 + y^2}$.<br>
        • <strong>Section Formula ($m_1 : m_2$ internally):</strong> $\left(\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}, \; \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}\right)$.<br>
        • <strong>Midpoint Formula:</strong> $\left(\frac{x_1 + x_2}{2}, \; \frac{y_1 + y_2}{2}\right)$ | <strong>Centroid of Triangle:</strong> $\left(\frac{x_1+x_2+x_3}{3}, \; \frac{y_1+y_2+y_3}{3}\right)$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Axis Ratio Trick:</strong> $x$-axis divides a line segment in ratio $-y_1 : y_2$; $y$-axis divides it in ratio $-x_1 : x_2$.</li>
      </ul>
    `
  }
];

window.REMAINING_QUESTIONS = [
  { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Construction of Quadrilaterals', type: 'NUM', imageUrl: '', videoUrl: '', question: 'How many diagonals does a regular hexagon (6 sides) have?', options: [], answer: '9', explanation: 'Diagonals = n(n - 3)/2 = 6(6 - 3)/2 = 9.' },
  { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Square Roots and Cube Roots', type: 'NUM', imageUrl: '', videoUrl: '', question: 'How many non-square natural numbers lie between 12² and 13²?', options: [], answer: '24', explanation: 'Between n² and (n+1)², there are 2n non-square numbers: 2 × 12 = 24.' },
  { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Triangles & Circles', type: 'NUM', imageUrl: '', videoUrl: '', question: 'From a point P, 13 cm away from the center of a circle of radius 5 cm, a tangent is drawn. Find the length of the tangent in cm.', options: [], answer: '12', explanation: 'Tangent length = √(d² - r²) = √(13² - 5²) = √(169 - 25) = √144 = 12 cm.' },
  { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Surface Areas and Volumes', type: 'NUM', imageUrl: '', videoUrl: '', question: 'How many solid spheres of radius 1 cm can be made by melting a solid sphere of radius 3 cm?', options: [], answer: '27', explanation: 'n = R³ / r³ = 3³ / 1³ = 27 spheres.' }
];
