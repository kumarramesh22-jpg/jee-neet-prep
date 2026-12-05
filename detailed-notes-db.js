// ============================================================================
// DETAILED STEP-BY-STEP NOTES DATABASE (WITH SOLVED EXAMPLES & VIDEO SLOTS)
// ============================================================================

window.DETAILED_NOTES_DB = [
  // ==================== MATHEMATICS (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Sets & Functions', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (What is a Function?):</strong></p>
        <p>Think of a function $f(x)$ like a <strong>machine</strong>: you put in one valid input $x$ (<strong>Domain</strong>), and it gives out <strong>exactly one</strong> output $y = f(x)$ (<strong>Range</strong>). Two different inputs can give the same output, but one input can NEVER give two different outputs.</p>
        <p><strong>2. Cardinality & Number of Relations/Functions:</strong></p>
        <p>• $n(A \cup B) = n(A) + n(B) - n(A \cap B)$<br>
        • $n(A \cup B \cup C) = n(A) + n(B) + n(C) - n(A \cap B) - n(B \cap C) - n(C \cap A) + n(A \cap B \cap C)$<br>
        • If $n(A) = p$ and $n(B) = q$: Total Relations = $2^{pq}$; Total Functions from $A \to B$ = $q^p$.</p>
        <p><strong>3. Golden Domain Rules (Never Divide by Zero or Root a Negative):</strong></p>
        <p>• $\sqrt{f(x)} \implies f(x) \ge 0$ &nbsp;|&nbsp; $\frac{1}{\sqrt{f(x)}} \implies f(x) > 0$ &nbsp;|&nbsp; $\log_a f(x) \implies f(x) > 0, \; a > 0, \; a \neq 1$.</p>
        <p><strong>4. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the domain of $f(x) = \sqrt{9 - x^2}$.</em><br>
        <strong>Step 1:</strong> Inside square root must be $\ge 0 \implies 9 - x^2 \ge 0 \implies x^2 \le 9$.<br>
        <strong>Step 2:</strong> Take square root on both sides $\implies -3 \le x \le 3$.<br>
        <strong>Answer:</strong> Domain = $[-3, 3]$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>One-One (Injective) Shortcut:</strong> If a function is strictly increasing ($f'(x) > 0$) or strictly decreasing ($f'(x) < 0$) everywhere, it is ALWAYS One-One.</li>
        <li><strong>Greatest Integer Trap:</strong> $[x] + [-x] = 0$ if $x$ is an integer, and <strong>$-1$</strong> if $x$ is NOT an integer (e.g., $[2.3] + [-2.3] = 2 + (-3) = -1$).</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Complex Numbers', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Why $i = \sqrt{-1}$?):</strong></p>
        <p>No real number squared gives $-1$, so mathematicians defined $i = \sqrt{-1}$ ($i^2 = -1$). A complex number $z = x + iy$ is simply a point $(x, y)$ on the 2D Argand plane.</p>
        <p><strong>2. Core Formulas (Powers, Modulus, Conjugate & Argument):</strong></p>
        <p>• <strong>Powers of $i$:</strong> $i^1 = i, \; i^2 = -1, \; i^3 = -i, \; i^4 = 1$. Sum of any 4 consecutive powers: $i^n + i^{n+1} + i^{n+2} + i^{n+3} = 0$.<br>
        • <strong>Modulus (Distance from Origin):</strong> $|z| = \sqrt{x^2 + y^2}$ and $z \cdot \bar{z} = |z|^2 = x^2 + y^2$.<br>
        • <strong>Quadratic Roots ($ax^2 + bx + c = 0$):</strong> $\alpha + \beta = -\frac{b}{a}$, $\alpha\beta = \frac{c}{a}$, $|\alpha - \beta| = \frac{\sqrt{D}}{|a|}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the modulus and multiplicative inverse of $z = 3 - 4i$.</em><br>
        <strong>Step 1:</strong> Modulus $|z| = \sqrt{3^2 + (-4)^2} = \sqrt{9 + 16} = 5$.<br>
        <strong>Step 2:</strong> Conjugate $\bar{z} = 3 + 4i$.<br>
        <strong>Step 3:</strong> Inverse $z^{-1} = \frac{\bar{z}}{|z|^2} = \frac{3 + 4i}{25} = \frac{3}{25} + \frac{4}{25}i$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Cube Roots of Unity ($1, \omega, \omega^2$):</strong> $1 + \omega + \omega^2 = 0$ and $\omega^3 = 1$. Use this to crush high-power JEE expressions in 10 seconds!</li>
        <li><strong>Square Root Trap:</strong> $\sqrt{a}\sqrt{b} = \sqrt{ab}$ fails when BOTH $a < 0$ and $b < 0$ ($\sqrt{-4}\sqrt{-9} = (2i)(3i) = -6$, NOT $+6$).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Matrices & Determinants', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition:</strong></p>
        <p>A <strong>Matrix</strong> is a rectangular grid of numbers used to solve systems of linear equations and 3D transformations. A <strong>Determinant</strong> $|A|$ is a single number calculated from a square matrix that tells us whether the matrix can be inverted ($|A| \neq 0$).</p>
        <p><strong>2. Must-Know Properties (Order $n \times n$):</strong></p>
        <p>• $|kA| = k^n |A|$ (every row multiplies by $k$).<br>
        • $|AB| = |A||B|$ and $|A^{-1}| = \frac{1}{|A|}$.<br>
        • <strong>Adjoint & Inverse:</strong> $A(\text{adj } A) = |A|I \implies A^{-1} = \frac{\text{adj } A}{|A|}$ ($|A| \neq 0$).<br>
        • $|\text{adj } A| = |A|^{n-1}$ &nbsp;|&nbsp; $|\text{adj}(\text{adj } A)| = |A|^{(n-1)^2}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: If $A$ is a $3 \times 3$ matrix with $|A| = 4$, find $|2A|$ and $|\text{adj } A|$.</em><br>
        <strong>Step 1:</strong> Since order $n = 3$, $|2A| = 2^3 |A| = 8 \times 4 = 32$.<br>
        <strong>Step 2:</strong> $|\text{adj } A| = |A|^{3-1} = 4^2 = 16$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>$2 \times 2$ Inverse 5-Second Trick:</strong> For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, swap $a \leftrightarrow d$, change signs of $b, c$, and divide by $(ad - bc)$: $A^{-1} = \frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.</li>
        <li><strong>Skew-Symmetric Determinant:</strong> Determinant of an odd-order skew-symmetric matrix ($A^T = -A$) is ALWAYS <strong>$0$</strong>.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Integrals', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Area & Reverse Differentiation):</strong></p>
        <p><strong>Indefinite Integration</strong> ($\int f(x)\,dx$) reverses differentiation to find the original function $+ C$. <strong>Definite Integration</strong> ($\int_a^b f(x)\,dx$) adds up infinitely thin vertical strips to give the exact signed area under $y = f(x)$ from $x = a$ to $x = b$.</p>
        <p><strong>2. High-Frequency Formulas & King's Property:</strong></p>
        <p>• $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \neq -1$) &nbsp;|&nbsp; $\int \frac{1}{x}\,dx = \ln|x| + C$ &nbsp;|&nbsp; $\int e^x[f(x) + f'(x)]\,dx = e^x f(x) + C$.<br>
        • <strong>King's Property (Most Important Definite Integral Rule):</strong> $\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$.<br>
        • <strong>Even/Odd Rule:</strong> $\int_{-a}^a f(x)\,dx = 0$ if $f(-x) = -f(x)$ (odd); $= 2\int_0^a f(x)\,dx$ if $f(-x) = f(x)$ (even).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Evaluate $I = \int_0^{\pi/2} \frac{\sin x}{\sin x + \cos x}\,dx$.</em><br>
        <strong>Step 1:</strong> Apply King's Property ($x \to \frac{\pi}{2} - x$): $I = \int_0^{\pi/2} \frac{\cos x}{\cos x + \sin x}\,dx$.<br>
        <strong>Step 2:</strong> Add both equations: $2I = \int_0^{\pi/2} \frac{\sin x + \cos x}{\sin x + \cos x}\,dx = \int_0^{\pi/2} 1\,dx = \frac{\pi}{2}$.<br>
        <strong>Step 3:</strong> Divide by $2 \implies I = \frac{\pi}{4}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Queen / King 10-Second Pattern:</strong> Any integral of the form $\int_a^b \frac{f(x)}{f(x) + f(a+b-x)}\,dx$ ALWAYS equals <strong>$\frac{b - a}{2}$</strong>!</li>
      </ul>
    `
  },

  // ==================== PHYSICS (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Units & Kinematics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Motion in 1D & Projectile 2D):</strong></p>
        <p>In a projectile thrown at angle $\theta$ with speed $u$, horizontal motion has <strong>zero acceleration</strong> ($u_x = u\cos\theta$ stays constant), while vertical motion is pure free-fall under gravity $g$ ($u_y = u\sin\theta$, $a_y = -g$).</p>
        <p><strong>2. Projectile & Calculus Kinematics Formulas:</strong></p>
        <p>• <strong>Time of Flight:</strong> $T = \frac{2u\sin\theta}{g}$ &nbsp;|&nbsp; <strong>Max Height:</strong> $H = \frac{u^2\sin^2\theta}{2g}$ &nbsp;|&nbsp; <strong>Range:</strong> $R = \frac{u^2\sin 2\theta}{g}$.<br>
        • <strong>Calculus Relations:</strong> $v = \frac{dx}{dt}$, &nbsp; $a = \frac{dv}{dt} = v\frac{dv}{dx}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A ball is thrown at $20\text{ m/s}$ at $30^\circ$ above horizontal ($g = 10\text{ m/s}^2$). Find Time of Flight and Max Height.</em><br>
        <strong>Step 1:</strong> $T = \frac{2(20)\sin 30^\circ}{10} = \frac{40 \times 0.5}{10} = 2\text{ s}$.<br>
        <strong>Step 2:</strong> $H = \frac{20^2 \sin^2 30^\circ}{2(10)} = \frac{400 \times 0.25}{20} = 5\text{ m}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Complementary Angles Rule:</strong> Angles $\theta$ and $(90^\circ - \theta)$ give the <strong>exact same Horizontal Range $R$</strong> (e.g., $30^\circ$ and $60^\circ$). Max range occurs at $\theta = 45^\circ$ ($R_{\max} = \frac{u^2}{g}$).</li>
        <li><strong>Topmost Point Trap:</strong> At maximum height of a projectile, vertical velocity $v_y = 0$, but speed is NOT zero—it equals <strong>$u\cos\theta$</strong> and acceleration is still <strong>$g$ downwards</strong>.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Electrostatics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Charges at Rest):</strong></p>
        <p>Just like masses attract via gravity, charges exert electric forces on each other. <strong>Electric Field ($E$)</strong> is the force felt per $+1\text{ C}$ test charge, while <strong>Potential ($V$)</strong> is the work done per $+1\text{ C}$ charge to bring it from infinity.</p>
        <p><strong>2. Core Formulas (Coulomb, Gauss & Capacitors):</strong></p>
        <p>• <strong>Coulomb's Law:</strong> $F = \frac{k q_1 q_2}{r^2}$ ($k = \frac{1}{4\pi\varepsilon_0} = 9 \times 10^9\text{ N}\cdot\text{m}^2/\text{C}^2$).<br>
        • <strong>Point Charge Field & Potential:</strong> $E = \frac{kq}{r^2}$ (Vector), &nbsp; $V = \frac{kq}{r}$ (Scalar).<br>
        • <strong>Gauss's Law:</strong> $\Phi_E = \oint \vec{E}\cdot d\vec{A} = \frac{q_{\text{enclosed}}}{\varepsilon_0}$.<br>
        • <strong>Parallel Plate Capacitor:</strong> $C = \frac{K\varepsilon_0 A}{d}$ &nbsp;|&nbsp; Energy $U = \frac{1}{2}CV^2 = \frac{Q^2}{2C}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the electrostatic force between $+4\,\mu\text{C}$ and $-1\,\mu\text{C}$ placed $3\text{ m}$ apart in air.</em><br>
        <strong>Step 1:</strong> Convert to SI: $q_1 = 4 \times 10^{-6}\text{ C}$, $q_2 = 1 \times 10^{-6}\text{ C}$, $r = 3\text{ m}$.<br>
        <strong>Step 2:</strong> $F = \frac{(9 \times 10^9)(4 \times 10^{-6})(1 \times 10^{-6})}{3^2} = \frac{36 \times 10^{-3}}{9} = 4 \times 10^{-3}\text{ N}$ (Attractive).</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Hollow Conductor Rule:</strong> Inside ANY closed hollow conductor, Electric Field $E = 0$ and Electric Potential $V = \text{constant} = \frac{kQ}{R}$ (equal to surface potential).</li>
        <li><strong>Dielectric Insertion Trap:</strong> If battery stays <strong>connected</strong> ($V$ constant), $C \to KC$, $Q \to KQ$, Energy increases $K$ times. If battery is <strong>disconnected</strong> ($Q$ constant), $C \to KC$, $V \to \frac{V}{K}$, Energy decreases by $\frac{1}{K}$.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Current Electricity', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Flow of Electrons):</strong></p>
        <p>Battery voltage ($V$) acts like water pressure pushing electrons through a wire, while Resistance ($R$) is the friction slowing them down. <strong>Current ($I$)</strong> is how much charge flows past a point every second.</p>
        <p><strong>2. Drift Velocity, Kirchhoff's Laws & Wheatstone Bridge:</strong></p>
        <p>• <strong>Drift Velocity:</strong> $v_d = \frac{eE\tau}{m}$ &nbsp;|&nbsp; Current $I = n e A v_d$.<br>
        • <strong>Kirchhoff's Laws:</strong> KCL ($\sum I_{\text{in}} = \sum I_{\text{out}}$, conservation of charge); KVL ($\sum \Delta V = 0$ in a closed loop, conservation of energy).<br>
        • <strong>Cell Terminal Voltage:</strong> $V = \mathcal{E} - Ir$ (during discharging); $V = \mathcal{E} + Ir$ (during charging).<br>
        • <strong>Balanced Wheatstone Bridge:</strong> When $\frac{P}{Q} = \frac{R}{S}$, galvanometer current $I_g = 0$ (middle branch can be removed).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A battery of EMF $12\text{ V}$ and internal resistance $2\,\Omega$ is connected to a $4\,\Omega$ resistor. Find current and terminal voltage.</em><br>
        <strong>Step 1:</strong> Total resistance $R_{\text{total}} = 4 + 2 = 6\,\Omega \implies I = \frac{12}{6} = 2\text{ A}$.<br>
        <strong>Step 2:</strong> Terminal voltage $V = \mathcal{E} - Ir = 12 - (2)(2) = 8\text{ V}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Ammeter vs Voltmeter Trap:</strong> Ideal Ammeter has <strong>zero resistance</strong> (connected in series); Ideal Voltmeter has <strong>infinite resistance</strong> (connected in parallel).</li>
      </ul>
    `
  },

  // ==================== CHEMISTRY (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Mole Concept', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Chemistry's Counting Unit):</strong></p>
        <p>Just as $1\text{ dozen} = 12$ items, <strong>$1\text{ mole} = 6.022 \times 10^{23}$ particles</strong> ($N_A$). It lets us weigh atoms in grams using their atomic/molar mass.</p>
        <p><strong>2. Universal Mole Triangle & Concentration Formulas:</strong></p>
        <p>• $n = \frac{\text{Given Mass (g)}}{\text{Molar Mass}} = \frac{\text{Particles}}{6.022 \times 10^{23}} = \frac{\text{Volume at STP (L)}}{22.4\text{ L}}$ (at $1\text{ bar}$, $22.7\text{ L}$).<br>
        • <strong>Molarity ($M$):</strong> $\frac{\text{Moles of solute}}{\text{Volume of solution (L)}}$ (temperature-dependent).<br>
        • <strong>Molality ($m$):</strong> $\frac{\text{Moles of solute}}{\text{Mass of solvent (kg)}}$ (temperature-independent).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the molarity of a solution prepared by dissolving $4\text{ g}$ of $\text{NaOH}$ (Molar mass $= 40\text{ g/mol}$) in $250\text{ mL}$ of water.</em><br>
        <strong>Step 1:</strong> Moles of $\text{NaOH}$ = $\frac{4}{40} = 0.1\text{ mol}$.<br>
        <strong>Step 2:</strong> Volume in Litres = $\frac{250}{1000} = 0.25\text{ L}$.<br>
        <strong>Step 3:</strong> Molarity $M = \frac{0.1}{0.25} = 0.4\text{ M}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Limiting Reagent 5-Second Rule:</strong> Divide the given moles of each reactant by its stoichiometric coefficient in the balanced equation—the reactant with the <strong>smallest ratio</strong> is the Limiting Reagent!</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Electrochemistry', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Chemical Energy $\leftrightarrow$ Electrical Energy):</strong></p>
        <p>In a <strong>Galvanic Cell</strong>, a spontaneous redox reaction produces electricity ($E^\circ_{\text{cell}} > 0$). Remember <strong>LOAN</strong>: <strong>L</strong>eft, <strong>O</strong>xidation, <strong>A</strong>node, <strong>N</strong>egative.</p>
        <p><strong>2. Nernst Equation, Gibbs Energy & Faraday's Laws:</strong></p>
        <p>• $E^\circ_{\text{cell}} = E^\circ_{\text{cathode}} - E^\circ_{\text{anode}}$ &nbsp;|&nbsp; $\Delta G^\circ = -nFE^\circ_{\text{cell}}$ ($F = 96500\text{ C/mol}$).<br>
        • <strong>Nernst Equation ($298\text{ K}$):</strong> $E_{\text{cell}} = E^\circ_{\text{cell}} - \frac{0.0591}{n}\log Q$.<br>
        • <strong>Faraday's 1st Law:</strong> Mass deposited $w = Z I t = \frac{E \cdot I \cdot t}{96500}$ ($E = \frac{\text{Molar Mass}}{n\text{-factor}}$).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Calculate $\Delta G^\circ$ for a Daniell cell ($n = 2$) with $E^\circ_{\text{cell}} = 1.1\text{ V}$.</em><br>
        <strong>Step 1:</strong> $\Delta G^\circ = -nFE^\circ_{\text{cell}} = -2 \times 96500 \times 1.1 = -212,300\text{ J/mol} = -212.3\text{ kJ/mol}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Dilution Conductivity Trap:</strong> On dilution, <strong>Conductivity ($\kappa$) decreases</strong> (fewer ions per unit volume), whereas <strong>Molar Conductivity ($\Lambda_m$) increases</strong> (total volume increases).</li>
      </ul>
    `
  },

  // ==================== BIOLOGY (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Cell: The Unit of Life', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (How a Cell Works Like a Factory):</strong></p>
        <p>Every living organism is built of cells. The <strong>Nucleus</strong> is the CEO holding the DNA blueprint, <strong>Ribosomes</strong> are the protein machines, <strong>ER & Golgi</strong> package and ship goods, and <strong>Mitochondria</strong> are the power generators producing ATP.</p>
        <p><strong>2. High-Yield NCERT Facts (NEET Direct Questions):</strong></p>
        <p>• <strong>Fluid Mosaic Model (Singer & Nicolson, 1972):</strong> Quasi-fluid nature of lipid bilayer enables lateral movement of proteins.<br>
        • <strong>Endomembrane System:</strong> Includes ER, Golgi apparatus, Lysosomes, and Vacuoles (Mitochondria, Chloroplast & Peroxisomes are NOT part of it).<br>
        • <strong>Ribosomes:</strong> Eukaryotes have $80\text{S}$ ($60\text{S} + 40\text{S}$); Prokaryotes, Mitochondria & Chloroplasts have $70\text{S}$ ($50\text{S} + 30\text{S}$).<br>
        • <strong>Centromere Positions:</strong> Metacentric (middle, V-shaped), Sub-metacentric (L-shaped), Acrocentric (J-shaped), Telocentric (terminal, I-shaped).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Why are Mitochondria and Chloroplasts called semi-autonomous organelles?</em><br>
        <strong>Answer:</strong> Both possess their own circular double-stranded DNA, RNA, and $70\text{S}$ ribosomes, allowing them to synthesize some of their own proteins and divide by fission.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Cell Cycle Checkpoint Trap:</strong> DNA replication occurs ONLY in the <strong>S-phase</strong> (chromosome number $2n$ stays the same, DNA content doubles from $2C \to 4C$).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Genetics & Evolution', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Central Dogma of Molecular Biology):</strong></p>
        <p>Genetic information flows in one main direction: <strong>DNA $\xrightarrow{\text{Replication}}$ DNA $\xrightarrow{\text{Transcription}}$ mRNA $\xrightarrow{\text{Translation}}$ Protein</strong>.</p>
        <p><strong>2. Must-Memorize Molecular & Mendelian Rules:</strong></p>
        <p>• <strong>Chargaff's Rule (dsDNA):</strong> $[A] = [T]$ ($2\text{ H-bonds}$) and $[G] = [C]$ ($3\text{ H-bonds}$); $\frac{A+G}{T+C} = 1$.<br>
        • <strong>Start & Stop Codons:</strong> Start = <strong>AUG</strong> (Methionine); Stop = <strong>UAA, UAG, UGA</strong>.<br>
        • <strong>Lac Operon (Jacob & Monod):</strong> $z \to \beta\text{-galactosidase}$, $y \to \text{permease}$, $a \to \text{transacetylase}$ (Lactose acts as inducer).<br>
        • <strong>Hardy–Weinberg Equilibrium:</strong> $p + q = 1$ and $p^2 + 2pq + q^2 = 1$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: If a double-stranded DNA sample contains $20\%$ Adenine, find the percentage of Cytosine.</em><br>
        <strong>Step 1:</strong> By Chargaff's rule, $T = A = 20\% \implies A + T = 40\%$.<br>
        <strong>Step 2:</strong> Remaining $G + C = 100\% - 40\% = 60\%$. Since $G = C$, Cytosine $= \frac{60\%}{2} = 30\%$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Template vs Coding Strand Trap:</strong> RNA polymerase builds mRNA in $5' \to 3'$ direction using the $3' \to 5'$ <strong>Template strand</strong>; mRNA sequence matches the $5' \to 3'$ <strong>Coding strand</strong> (with U replacing T).</li>
      </ul>
    `
  }
];
