// ============================================================================
// CLASS 10 COMPLETE DATABASE (100% BOARD MASTERY + JEE/NEET FOUNDATION)
// ============================================================================

window.CLASS10_MATHS = {
  notes: [
    {
      classLevel: 10, board: 'ALL', chapter: 'Real Numbers', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Fundamental Theorem of Arithmetic & HCF–LCM Formula:</strong></p>
          <p>• Every composite number can be uniquely expressed as a product of primes.<br>
          • <strong>Two-Number Rule:</strong> $\text{HCF}(a, b) \times \text{LCM}(a, b) = a \times b$ (valid ONLY for 2 numbers, NOT 3!).<br>
          • <strong>Irrationality Proofs:</strong> If prime $p$ divides $a^2$, then $p$ divides $a$. Sums/differences/products of non-zero rational and irrational numbers are always irrational.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>3-Number HCF/LCM Trap:</strong> $\text{HCF}(a,b,c) \times \text{LCM}(a,b,c) \neq a \times b \times c$. Always use prime factorization powers: HCF = smallest power of common primes; LCM = greatest power of all primes.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Polynomials', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Relationship Between Zeroes & Coefficients:</strong></p>
          <p>• <strong>Quadratic $ax^2 + bx + c = 0$:</strong> Sum of zeroes $\alpha + \beta = -\frac{b}{a}$; Product $\alpha\beta = \frac{c}{a}$.<br>
          • <strong>Forming Quadratic:</strong> $k[x^2 - (\alpha + \beta)x + \alpha\beta]$.<br>
          • <strong>Cubic $ax^3 + bx^2 + cx + d = 0$:</strong> $\alpha + \beta + \gamma = -\frac{b}{a}$, &nbsp; $\alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}$, &nbsp; $\alpha\beta\gamma = -\frac{d}{a}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Symmetric Zero Identities:</strong> $\alpha^2 + \beta^2 = (\alpha+\beta)^2 - 2\alpha\beta$ &nbsp;|&nbsp; $\frac{1}{\alpha} + \frac{1}{\beta} = \frac{\alpha+\beta}{\alpha\beta}$.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Pair of Linear Equations in Two Variables', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Consistency Conditions for $a_1x + b_1y + c_1 = 0$ and $a_2x + b_2y + c_2 = 0$:</strong></p>
          <p>• <strong>Unique Solution (Intersecting lines, Consistent):</strong> $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$<br>
          • <strong>Infinitely Many Solutions (Coincident lines, Dependent/Consistent):</strong> $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$<br>
          • <strong>No Solution (Parallel lines, Inconsistent):</strong> $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Boat & Stream Shortcut:</strong> Downstream speed = $u + v$; Upstream speed = $u - v$ (where $u$ = boat speed in still water, $v$ = stream speed).</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Quadratic Equations', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Quadratic Formula & Discriminant ($D = b^2 - 4ac$):</strong></p>
          <p>• Roots: $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$.<br>
          • $D > 0 \Rightarrow$ Two distinct real roots.<br>
          • $D = 0 \Rightarrow$ Two equal real roots ($x = -\frac{b}{2a}$).<br>
          • $D < 0 \Rightarrow$ No real roots (imaginary/complex roots).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Real Roots Condition:</strong> Whenever a question asks for <strong>"real roots"</strong> (without specifying distinct or equal), always use <strong>$D \ge 0$</strong>!</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Arithmetic Progressions', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Core AP Formulas:</strong></p>
          <p>• <strong>$n^{\text{th}}$ Term:</strong> $a_n = a + (n - 1)d$ &nbsp;|&nbsp; From end: $l - (n - 1)d$.<br>
          • <strong>Sum of $n$ Terms:</strong> $S_n = \frac{n}{2}[2a + (n - 1)d] = \frac{n}{2}(a + l)$.<br>
          • <strong>$n^{\text{th}}$ Term from Sum:</strong> $a_n = S_n - S_{n-1}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>3-Term Selection Trick:</strong> Always choose three terms in AP as <strong>$a - d, \; a, \; a + d$</strong> so $d$ cancels immediately when summing!</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Trigonometry', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Trigonometric Ratios & Fundamental Identities:</strong></p>
          <p>• $\sin^2\theta + \cos^2\theta = 1$ &nbsp;|&nbsp; $1 + \tan^2\theta = \sec^2\theta$ &nbsp;|&nbsp; $1 + \cot^2\theta = \csc^2\theta$.<br>
          • <strong>Reciprocal Identities:</strong> $\sec\theta - \tan\theta = \frac{1}{\sec\theta + \tan\theta}$ &nbsp;|&nbsp; $\csc\theta - \cot\theta = \frac{1}{\csc\theta + \cot\theta}$.<br>
          • <strong>Standard Values:</strong> $\sin 30^\circ = \cos 60^\circ = \frac{1}{2}$; $\sin 45^\circ = \cos 45^\circ = \frac{1}{\sqrt{2}}$; $\sin 60^\circ = \cos 30^\circ = \frac{\sqrt{3}}{2}$; $\tan 45^\circ = 1$, $\tan 60^\circ = \sqrt{3}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Heights & Distances Shortcut:</strong> When elevation angle is $45^\circ$, Height = Distance ($h = d$).</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Quadratic Equations', type: 'NUM', imageUrl: '', videoUrl: '', question: 'For what value of k does the quadratic equation 2x² + kx + 3 = 0 have two equal real roots (k > 0)? Give k².', options: [], answer: '24', explanation: 'For equal roots, D = b² - 4ac = 0 => k² - 4(2)(3) = 0 => k² = 24.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Arithmetic Progressions', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the 10th term of the AP: 2, 7, 12, ...', options: [], answer: '47', explanation: 'a = 2, d = 5. a10 = a + 9d = 2 + 9(5) = 47.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Trigonometry', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Evaluate: 9 sec²A - 9 tan²A.', options: [], answer: '9', explanation: '9(sec²A - tan²A) = 9(1) = 9.' }
  ]
};

window.CLASS10_PHYSICS = {
  notes: [
    {
      classLevel: 10, board: 'ALL', chapter: 'Light: Reflection & Refraction', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Mirror & Lens Formulas (Cartesian Sign Convention):</strong></p>
          <p>• <strong>Mirror Formula:</strong> $\frac{1}{f} = \frac{1}{v} + \frac{1}{u}$ &nbsp;|&nbsp; Magnification $m = \frac{h'}{h} = -\frac{v}{u}$ ($f = \frac{R}{2}$).<br>
          • <strong>Lens Formula:</strong> $\frac{1}{f} = \frac{1}{v} - \frac{1}{u}$ &nbsp;|&nbsp; Magnification $m = \frac{h'}{h} = +\frac{v}{u}$.<br>
          • <strong>Snell's Law & Refractive Index:</strong> $n = \frac{\sin i}{\sin r} = \frac{c}{v}$ ($c = 3 \times 10^8\text{ m/s}$).<br>
          • <strong>Power of Lens:</strong> $P = \frac{1}{f(\text{in m})} = \frac{100}{f(\text{in cm})}$ Dioptre ($\text{D}$). $P_{\text{total}} = P_1 + P_2$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Sign Convention Rule:</strong> Object distance $u$ is ALWAYS negative. Focal length $f$ is <strong>negative</strong> for Concave mirror/lens and <strong>positive</strong> for Convex mirror/lens. Real image $\Rightarrow m < 0$; Virtual image $\Rightarrow m > 0$.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Human Eye & Colourful World', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Eye Defects & Atmospheric Optics:</strong></p>
          <p>• <strong>Myopia (Near-sightedness):</strong> Distant objects blurry; image forms in front of retina; corrected using <strong>Concave lens</strong> ($P < 0$).<br>
          • <strong>Hypermetropia (Far-sightedness):</strong> Near objects blurry (near point $> 25\text{ cm}$); image forms behind retina; corrected using <strong>Convex lens</strong> ($P > 0$).<br>
          • <strong>Dispersion:</strong> Violet bends MOST ($\lambda$ smallest); Red bends LEAST ($\lambda$ largest).<br>
          • <strong>Tyndall & Rayleigh Scattering:</strong> Scattering $\propto \frac{1}{\lambda^4}$ (blue sky, reddish sunrise/sunset).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Myopia Lens Power Shortcut:</strong> If a myopic eye has far point $x\text{ m}$, focal length needed is $f = -x\text{ m}$, so Power $P = -\frac{1}{x}\text{ D}$.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Electricity', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Ohm's Law, Resistance & Joule's Heating:</strong></p>
          <p>• <strong>Charge & Current:</strong> $Q = ne$ ($e = 1.6 \times 10^{-19}\text{ C}$); $I = \frac{Q}{t}$ ($\text{Ampere}$); Potential $V = \frac{W}{Q}$ ($\text{Volt}$).<br>
          • <strong>Ohm's Law & Resistivity:</strong> $V = IR$; $R = \rho\frac{l}{A}$ ($\rho$ depends ONLY on material & temperature).<br>
          • <strong>Series & Parallel:</strong> $R_s = R_1 + R_2 + \dots$ &nbsp;|&nbsp; $\frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \dots$<br>
          • <strong>Electric Power & Heat:</strong> $H = I^2 Rt = VIt = \frac{V^2}{R}t$ &nbsp;|&nbsp; $P = VI = I^2 R = \frac{V^2}{R}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Wire Stretching Shortcut:</strong> If a wire is stretched to $n$ times its original length (volume constant), new resistance becomes <strong>$R' = n^2 R$</strong>!</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Magnetic Effects of Current', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Magnetic Rules & Domestic Circuits:</strong></p>
          <p>• <strong>Right-Hand Thumb Rule:</strong> Thumb = Current; Curled fingers = Magnetic field lines around straight conductor.<br>
          • <strong>Solenoid:</strong> Field inside a current-carrying solenoid is <strong>uniform</strong> (parallel straight lines), acts like a bar magnet.<br>
          • <strong>Fleming's Left-Hand Rule (Motor/Force):</strong> Forefinger = Field ($B$), Middle finger = Current ($I$), Thumb = Force/Motion ($F$).<br>
          • <strong>Domestic AC Supply (India):</strong> Live wire (Red/Brown, $220\text{ V}$), Neutral wire (Black/Blue, $0\text{ V}$), Earth wire (Green). Frequency = $50\text{ Hz}$ (changes direction $100$ times/sec).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Fuse Wire Rule:</strong> Always connected in <strong>series with the Live wire</strong>; made of alloy with <strong>low melting point</strong> and high resistance.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Electricity', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A wire of resistance 5 Ω is stretched to double its original length. Find its new resistance in Ω.', options: [], answer: '20', explanation: 'When stretched to n = 2 times length, R_new = n²R = 2² × 5 = 20 Ω.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Light: Reflection & Refraction', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the power (in Dioptre) of a concave lens of focal length 50 cm (enter negative sign if applicable, e.g., -2).', options: [], answer: '-2', explanation: 'f = -50 cm = -0.5 m. P = 1/f = 1/(-0.5) = -2 D.' }
  ]
};

window.CLASS10_CHEMISTRY = {
  notes: [
    {
      classLevel: 10, board: 'ALL', chapter: 'Chemical Reactions & Equations', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Types of Reactions & Redox Rules:</strong></p>
          <p>• <strong>Thermal Decomposition Examples (Board Favorites):</strong><br>
          &nbsp;&nbsp;1. $2\text{FeSO}_4(s) \xrightarrow{\Delta} \text{Fe}_2\text{O}_3(s) + \text{SO}_2(g) + \text{SO}_3(g)$ (Green to reddish-brown; smell of burning sulphur).<br>
          &nbsp;&nbsp;2. $2\text{Pb(NO}_3)_2(s) \xrightarrow{\Delta} 2\text{PbO}(s) + 4\text{NO}_2(g) + \text{O}_2(g)$ (Brown fumes of $\text{NO}_2$).<br>
          • <strong>Photolytic Decomposition:</strong> $2\text{AgCl}(s) \xrightarrow{\text{Sunlight}} 2\text{Ag}(s) + \text{Cl}_2(g)$ (White to grey; used in black & white photography).<br>
          • <strong>Redox:</strong> Oxidation = Gain of $\text{O}$ / Loss of $\text{H}$ or $e^-$; Reduction = Loss of $\text{O}$ / Gain of $\text{H}$ or $e^-$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Oxidising vs Reducing Agent Trap:</strong> The substance that gets <strong>reduced</strong> is the <strong>Oxidising Agent</strong>, and the substance that gets <strong>oxidised</strong> is the <strong>Reducing Agent</strong>.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Acids, Bases and Salts', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. pH Scale & Important Industrial Salts:</strong></p>
          <p>• $\text{pH} = -\log[\text{H}^+]$. Acidic $< 7$, Neutral $= 7$, Basic $> 7$. Tooth decay starts when mouth $\text{pH} < 5.5$.<br>
          • <strong>Chlor-Alkali Process:</strong> $2\text{NaCl}(aq) + 2\text{H}_2\text{O}(l) \xrightarrow{\text{Electricity}} 2\text{NaOH}(aq) + \text{Cl}_2(g)[\text{Anode}] + \text{H}_2(g)[\text{Cathode}]$.<br>
          • <strong>Bleaching Powder:</strong> $\text{CaOCl}_2$ ($\text{Ca(OH)}_2 + \text{Cl}_2$).<br>
          • <strong>Baking Soda:</strong> $\text{NaHCO}_3$ | <strong>Washing Soda:</strong> $\text{Na}_2\text{CO}_3 \cdot 10\text{H}_2\text{O}$.<br>
          • <strong>Plaster of Paris (POP):</strong> $\text{CaSO}_4 \cdot \frac{1}{2}\text{H}_2\text{O}$ (obtained by heating Gypsum $\text{CaSO}_4 \cdot 2\text{H}_2\text{O}$ at $373\text{ K}$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Dilution Safety Rule:</strong> Always add <strong>Acid slowly to Water</strong> with constant stirring (exothermic process)—NEVER water to concentrated acid.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Metals & Non-metals', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Reactivity Series & Metallurgy:</strong></p>
          <p>• <strong>Reactivity Order:</strong> $\text{K} > \text{Na} > \text{Ca} > \text{Mg} > \text{Al} > \text{Zn} > \text{Fe} > \text{Pb} > [\text{H}] > \text{Cu} > \text{Hg} > \text{Ag} > \text{Au}$.<br>
          • <strong>Amphoteric Oxides:</strong> $\text{Al}_2\text{O}_3$ and $\text{ZnO}$ react with both acids and bases.<br>
          • <strong>Calcination vs Roasting:</strong> Calcination heats carbonate ores in <strong>limited/no air</strong> ($\text{ZnCO}_3 \rightarrow \text{ZnO} + \text{CO}_2$); Roasting heats sulphide ores in <strong>excess air</strong> ($2\text{ZnS} + 3\text{O}_2 \rightarrow 2\text{ZnO} + 2\text{SO}_2$).<br>
          • <strong>Thermite Reaction:</strong> $\text{Fe}_2\text{O}_3 + 2\text{Al} \rightarrow 2\text{Fe}(l) + \text{Al}_2\text{O}_3 + \text{Heat}$ (used to weld railway tracks).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Aqua Regia Ratio:</strong> Freshly prepared mixture of concentrated $\text{HCl}$ and concentrated $\text{HNO}_3$ in <strong>$3:1$ ratio</strong> (dissolves Gold & Platinum).</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Carbon and its Compounds', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Homologous Series & Key Organic Reactions:</strong></p>
          <p>• <strong>General Formulas:</strong> Alkanes $\text{C}_n\text{H}_{2n+2}$, Alkenes $\text{C}_n\text{H}_{2n}$, Alkynes $\text{C}_n\text{H}_{2n-2}$. Consecutive homologues differ by <strong>$-\text{CH}_2-$ ($14\text{ u}$)</strong>.<br>
          • <strong>Esterification:</strong> $\text{CH}_3\text{COOH} + \text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{Conc. H}_2\text{SO}_4} \text{CH}_3\text{COOC}_2\text{H}_5\text{ (sweet-smelling ester)} + \text{H}_2\text{O}$.<br>
          • <strong>Saponification:</strong> Ester + $\text{NaOH} \rightarrow$ Soap ($\text{CH}_3\text{COONa}$) + Alcohol.<br>
          • <strong>Dehydration of Ethanol:</strong> $\text{C}_2\text{H}_5\text{OH} \xrightarrow{\text{Hot Conc. H}_2\text{SO}_4, 443\text{ K}} \text{CH}_2=\text{CH}_2 + \text{H}_2\text{O}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Hard Water Soap Trap:</strong> Soaps form insoluble scum with $\text{Ca}^{2+}$ and $\text{Mg}^{2+}$ ions in hard water, whereas <strong>Detergents</strong> work effectively in both hard and soft water.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Chemistry', chapter: 'Acids, Bases and Salts', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'What is the chemical formula of Plaster of Paris?', options: ['CaSO4 · 2H2O', 'CaSO4 · 1/2 H2O', 'CaCO3', 'CaOCl2'], answer: 'CaSO4 · 1/2 H2O', explanation: 'Plaster of Paris is calcium sulphate hemihydrate (CaSO4 · 1/2 H2O).' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Chemistry', chapter: 'Carbon and its Compounds', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Consecutive members of a homologous series differ in molecular mass by:', options: ['12 u', '14 u', '16 u', '18 u'], answer: '14 u', explanation: 'Each successive member differs by a -CH2- group, whose mass is 12 + 2(1) = 14 u.' }
  ]
};

window.CLASS10_BIOLOGY = {
  notes: [
    {
      classLevel: 10, board: 'ALL', chapter: 'Life Processes', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Nutrition, Respiration, Circulation & Excretion (NEET Core):</strong></p>
          <p>• <strong>Photosynthesis:</strong> $6\text{CO}_2 + 12\text{H}_2\text{O} \xrightarrow{\text{Chlorophyll, Sunlight}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2 + 6\text{H}_2\text{O}$. Guard cells control stomatal opening.<br>
          • <strong>Human Digestion:</strong> Salivary amylase (starch $\rightarrow$ maltose); Stomach $\text{HCl}$ activates Pepsin (proteins); Bile emulsifies fats (no enzymes); Pancreatic Trypsin, Amylase, Lipase.<br>
          • <strong>Respiration Pathways:</strong> Glucose ($6\text{C}$) $\xrightarrow{\text{Cytoplasm}}$ Pyruvate ($3\text{C}$). Aerobic (Mitochondria) $\rightarrow \text{CO}_2 + \text{H}_2\text{O} + 38\text{ ATP}$; Anaerobic in Yeast $\rightarrow$ Ethanol + $\text{CO}_2$; Muscle cramps $\rightarrow$ Lactic acid.<br>
          • <strong>Double Circulation & Nephron:</strong> Left heart carries <strong>oxygenated</strong> blood (Aorta); Right heart carries <strong>deoxygenated</strong> blood (Pulmonary artery). Nephron is the structural and functional unit of kidney.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Blood Vessel Exception Trap:</strong> <strong>Pulmonary Artery</strong> is the ONLY artery carrying deoxygenated blood, and <strong>Pulmonary Vein</strong> is the ONLY vein carrying oxygenated blood!</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Control and Coordination', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Nervous System, Plant Hormones & Endocrine Glands:</strong></p>
          <p>• <strong>Neuron Signal Path:</strong> Dendrite $\rightarrow$ Cell Body $\rightarrow$ Axon $\rightarrow$ Nerve Ending $\rightarrow$ Synapse (chemical neurotransmitters).<br>
          • <strong>Brain Parts:</strong> <strong>Cerebrum</strong> (thinking, memory, voluntary actions), <strong>Cerebellum</strong> (posture & balance), <strong>Medulla</strong> (involuntary actions: BP, salivation, vomiting).<br>
          • <strong>Plant Hormones:</strong> Auxin (cell elongation/phototropism), Gibberellin (stem growth), Cytokinin (cell division), Abscisic acid (growth inhibitor/wilting).<br>
          • <strong>Endocrine Hormones:</strong> Thyroxine (Thyroid, needs Iodine), Insulin (Pancreas, lowers blood sugar), Adrenaline (Adrenal, fight-or-flight), Growth Hormone (Pituitary).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Reflex Arc Control:</strong> Reflex actions are controlled by the <strong>Spinal Cord</strong> (for instant response), though information also reaches the brain afterward.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'How do Organisms Reproduce', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Asexual Modes, Flowering Plants & Human Reproduction:</strong></p>
          <p>• <strong>Asexual Modes:</strong> Fission (<em>Amoeba</em>, <em>Leishmania</em>), Multiple fission (<em>Plasmodium</em>), Fragmentation (<em>Spirogyra</em>), Regeneration (<em>Planaria</em>), Budding (<em>Hydra</em>, Yeast), Spore formation (<em>Rhizopus</em>).<br>
          • <strong>Double Fertilization (Angiosperms):</strong> Syngamy ($1^{\text{st}}$ male gamete + egg $\rightarrow 2n$ Zygote) + Triple fusion ($2^{\text{nd}}$ male gamete + polar nuclei $\rightarrow 3n$ Endosperm).<br>
          • <strong>Human Fertilization Site:</strong> Occurs in the <strong>Oviduct (Fallopian tube)</strong>; implantation occurs in the uterus wall.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Post-Fertilization Fruit/Seed Rule:</strong> Ovule develops into <strong>Seed</strong>; Ovary ripens into <strong>Fruit</strong>.</li>
        </ul>
      `
    },
    {
      classLevel: 10, board: 'ALL', chapter: 'Heredity', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Mendel's Laws & Sex Determination:</strong></p>
          <p>• <strong>Monohybrid Cross ($Tt \times Tt$):</strong> Phenotypic ratio = <strong>$3:1$</strong> (Tall : Dwarf); Genotypic ratio = <strong>$1:2:1$</strong> ($TT : Tt : tt$).<br>
          • <strong>Dihybrid Cross ($RrYy \times RrYy$):</strong> Phenotypic ratio = <strong>$9:3:3:1$</strong>.<br>
          • <strong>Human Sex Determination:</strong> Females = $XX$ (produce only $X$ eggs); Males = $XY$ (produce $50\%\; X$ and $50\%\; Y$ sperm). Father's chromosome determines child's sex.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>10% Energy Law (Our Environment):</strong> Only <strong>$10\%$</strong> of energy is transferred to the next trophic level in a food chain; $90\%$ is lost as heat.</li>
        </ul>
      `
    }
  ],
  questions: [
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Life Processes', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which blood vessel carries oxygenated blood from the lungs to the left atrium of the heart?', options: ['Pulmonary artery', 'Pulmonary vein', 'Aorta', 'Vena cava'], answer: 'Pulmonary vein', explanation: 'Pulmonary vein is the only vein that carries oxygenated blood from lungs to the left atrium.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Biology', chapter: 'Heredity', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'In Mendel’s dihybrid cross, the F2 phenotypic ratio is:', options: ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '2 : 1'], answer: '9 : 3 : 3 : 1', explanation: 'Independent assortment of two traits yields an F2 phenotypic ratio of 9:3:3:1.' }
  ]
};
