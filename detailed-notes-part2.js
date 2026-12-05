// ============================================================================
// DETAILED NOTES PART 2 — REMAINING CLASS 11 & 12 MATHS & PHYSICS CHAPTERS
// ============================================================================

window.DETAILED_NOTES_PART2 = [
  // ==================== MATHEMATICS (REMAINING HIGH-WEIGHTAGE) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Permutations & Combinations', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Arrangement vs Selection):</strong></p>
        <p>• <strong>Permutation ($^nP_r$):</strong> Arrangement where <strong>order matters</strong> (e.g., passwords, seating, 3-digit numbers). Formula: $^nP_r = \frac{n!}{(n-r)!}$.<br>
        • <strong>Combination ($^nC_r$):</strong> Selection where <strong>order does NOT matter</strong> (e.g., choosing a cricket team of 11 players). Formula: $^nC_r = \frac{n!}{r!(n-r)!}$.</p>
        <p><strong>2. Must-Know Formulas & Binomial Theorem:</strong></p>
        <p>• $^nC_r = {}^nC_{n-r}$ &nbsp;|&nbsp; $^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$.<br>
        • <strong>Circular Permutations:</strong> $(n - 1)!$ ways (for necklaces/garlands where clockwise = anticlockwise: $\frac{(n-1)!}{2}$).<br>
        • <strong>Binomial General Term:</strong> In $(a + b)^n$, $(r+1)^{\text{th}}$ term is $T_{r+1} = {}^nC_r \, a^{n-r} b^r$. Sum of all binomial coefficients = $2^n$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: How many words (with or without meaning) can be formed using all letters of the word <strong>APPLE</strong>?</em><br>
        <strong>Step 1:</strong> Total letters $n = 5$ (A, P, P, L, E).<br>
        <strong>Step 2:</strong> Letter 'P' repeats $2$ times, so divide by $2!$: $\frac{5!}{2!} = \frac{120}{2} = 60$ words.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Beggar's Method (Identical Objects):</strong> Number of non-negative integer solutions to $x_1 + x_2 + \dots + x_r = n$ is <strong>${}^{n+r-1}C_{r-1}$</strong> (positive solutions: ${}^{n-1}C_{r-1}$).</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Conic Sections', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Slicing a Double Cone):</strong></p>
        <p>Depending on the angle of a plane slicing a cone, we get a <strong>Circle</strong> ($e = 0$), <strong>Ellipse</strong> ($0 < e < 1$), <strong>Parabola</strong> ($e = 1$), or <strong>Hyperbola</strong> ($e > 1$), where $e = \frac{\text{Distance from Focus}}{\text{Distance from Directrix}}$ is Eccentricity.</p>
        <p><strong>2. Standard Equations & Key Elements:</strong></p>
        <p>• <strong>Circle:</strong> $(x - h)^2 + (y - k)^2 = r^2$; General: $x^2 + y^2 + 2gx + 2fy + c = 0$, Center $(-g, -f)$, Radius $r = \sqrt{g^2 + f^2 - c}$.<br>
        • <strong>Parabola ($y^2 = 4ax$):</strong> Focus $(a, 0)$, Directrix $x = -a$, Latus Rectum = $4a$.<br>
        • <strong>Ellipse ($\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1, \; a > b$):</strong> $c^2 = a^2 - b^2$, Eccentricity $e = \frac{c}{a}$, Foci $(\pm ae, 0)$, Latus Rectum = $\frac{2b^2}{a}$.<br>
        • <strong>Hyperbola ($\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$):</strong> $c^2 = a^2 + b^2$, Eccentricity $e = \frac{c}{a}$, Latus Rectum = $\frac{2b^2}{a}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the center and radius of the circle $x^2 + y^2 - 6x + 4y - 12 = 0$.</em><br>
        <strong>Step 1:</strong> Compare with $x^2 + y^2 + 2gx + 2fy + c = 0 \implies 2g = -6 \Rightarrow g = -3$; $2f = 4 \Rightarrow f = 2$; $c = -12$.<br>
        <strong>Step 2:</strong> Center $= (-g, -f) = (3, -2)$.<br>
        <strong>Step 3:</strong> Radius $r = \sqrt{(-3)^2 + 2^2 - (-12)} = \sqrt{9 + 4 + 12} = \sqrt{25} = 5$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Focal Distance Shortcut:</strong> For any point $P(x_1, y_1)$ on parabola $y^2 = 4ax$, focal distance $SP = x_1 + a$. For an ellipse, sum of focal distances $SP + S'P = 2a$ (constant).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Continuity & Differentiability', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Smoothness & Instantaneous Rate of Change):</strong></p>
        <p>A function is <strong>Continuous</strong> at $x = a$ if you can draw its graph through $x = a$ without lifting your pen ($\text{LHL} = \text{RHL} = f(a)$). It is <strong>Differentiable</strong> if the curve is smooth with no sharp corners ($\text{LHD} = \text{RHD}$).</p>
        <p><strong>2. Must-Memorize Derivatives & Chain Rule:</strong></p>
        <p>• $\frac{d}{dx}(x^n) = nx^{n-1}$ &nbsp;|&nbsp; $\frac{d}{dx}(e^x) = e^x$ &nbsp;|&nbsp; $\frac{d}{dx}(\ln x) = \frac{1}{x}$ &nbsp;|&nbsp; $\frac{d}{dx}(a^x) = a^x \ln a$.<br>
        • $\frac{d}{dx}(\sin x) = \cos x$, $\frac{d}{dx}(\cos x) = -\sin x$, $\frac{d}{dx}(\tan x) = \sec^2 x$.<br>
        • $\frac{d}{dx}(\sin^{-1} x) = \frac{1}{\sqrt{1-x^2}}$, $\frac{d}{dx}(\tan^{-1} x) = \frac{1}{1+x^2}$.<br>
        • <strong>Maxima & Minima:</strong> Put $f'(x) = 0$ for critical points. If $f''(c) < 0 \Rightarrow$ Local Maximum; if $f''(c) > 0 \Rightarrow$ Local Minimum.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find $\frac{dy}{dx}$ if $y = \sin(x^2 + 3)$.</em><br>
        <strong>Step 1:</strong> Differentiate outer function ($\sin u \to \cos u$): $\cos(x^2 + 3)$.<br>
        <strong>Step 2:</strong> Multiply by derivative of inner function ($x^2 + 3 \to 2x$): $\frac{dy}{dx} = 2x \cos(x^2 + 3)$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>L'Hôpital's Rule (JEE 5-Second Limit Killer):</strong> For $\frac{0}{0}$ or $\frac{\infty}{\infty}$ indeterminate forms, differentiate numerator and denominator separately: $\lim_{x\to a}\frac{f(x)}{g(x)} = \lim_{x\to a}\frac{f'(x)}{g'(x)}$.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Vectors & 3D Geometry', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Dot vs Cross Product):</strong></p>
        <p>• <strong>Dot Product ($\vec{a}\cdot\vec{b}$):</strong> Gives a <strong>scalar</strong> measuring how much two vectors point in the same direction ($\vec{a}\cdot\vec{b} = |\vec{a}||\vec{b}|\cos\theta$). Zero when perpendicular.<br>
        • <strong>Cross Product ($\vec{a}\times\vec{b}$):</strong> Gives a <strong>vector perpendicular</strong> to both $\vec{a}$ and $\vec{b}$ ($|\vec{a}\times\vec{b}| = |\vec{a}||\vec{b}|\sin\theta$). Zero when parallel.</p>
        <p><strong>2. 3D Line & Plane Formulas:</strong></p>
        <p>• <strong>Direction Cosines ($l, m, n$):</strong> $l^2 + m^2 + n^2 = 1$.<br>
        • <strong>Projection of $\vec{a}$ on $\vec{b}$:</strong> $\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|}$.<br>
        • <strong>Shortest Distance Between Skew Lines:</strong> $d = \left|\frac{(\vec{a}_2 - \vec{a}_1)\cdot(\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|}\right|$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the area of a parallelogram whose adjacent sides are $\vec{a} = \hat{i} + 2\hat{j} + 3\hat{k}$ and $\vec{b} = 3\hat{i} - 2\hat{j} + \hat{k}$.</em><br>
        <strong>Step 1:</strong> Compute $\vec{a} \times \vec{b} = \hat{i}(2 - (-6)) - \hat{j}(1 - 9) + \hat{k}(-2 - 6) = 8\hat{i} + 8\hat{j} - 8\hat{k}$.<br>
        <strong>Step 2:</strong> Area $= |\vec{a} \times \vec{b}| = \sqrt{8^2 + 8^2 + (-8)^2} = \sqrt{192} = 8\sqrt{3}\text{ sq. units}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Triangle Area Trap:</strong> Area of a triangle with adjacent sides $\vec{a}, \vec{b}$ is <strong>$\frac{1}{2}|\vec{a}\times\vec{b}|$</strong> (don't forget the $\frac{1}{2}$!).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Probability', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Conditional Probability & Bayes' Theorem):</strong></p>
        <p><strong>Conditional Probability $P(A|B)$</strong> updates the chance of event $A$ after we already know event $B$ happened (shrinking the sample space to $B$).</p>
        <p><strong>2. Core Formulas (Conditional, Independent, Bayes & Binomial):</strong></p>
        <p>• $P(A|B) = \frac{P(A \cap B)}{P(B)}$ &nbsp;|&nbsp; Independent Events: $P(A \cap B) = P(A) \cdot P(B)$.<br>
        • <strong>Bayes' Theorem:</strong> $P(E_i|A) = \frac{P(E_i)P(A|E_i)}{\sum P(E_j)P(A|E_j)}$.<br>
        • <strong>Binomial Distribution ($n$ trials, success prob $p$, failure $q = 1-p$):</strong> $P(X = r) = {}^nC_r \, p^r q^{n-r}$, Mean $\mu = np$, Variance $\sigma^2 = npq$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A fair coin is tossed $6$ times. Find the mean and variance of the number of heads.</em><br>
        <strong>Step 1:</strong> Here $n = 6$, $p = \frac{1}{2}$, $q = 1 - \frac{1}{2} = \frac{1}{2}$.<br>
        <strong>Step 2:</strong> Mean $= np = 6 \times \frac{1}{2} = 3$; Variance $= npq = 6 \times \frac{1}{2} \times \frac{1}{2} = 1.5$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>"At Least One" Shortcut:</strong> $P(\text{at least one success}) = 1 - P(\text{zero successes}) = 1 - q^n$.</li>
      </ul>
    `
  },
  // ==================== PHYSICS (REMAINING HIGH-WEIGHTAGE) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Laws of Motion', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Forces, Tension & Friction):</strong></p>
        <p>Draw a <strong>Free Body Diagram (FBD)</strong> isolating one body and showing all forces acting ON it. Net force along the direction of motion equals $m \times a$.</p>
        <p><strong>2. Pulley, Banking & Friction Formulas:</strong></p>
        <p>• <strong>Atwood Machine (Two masses $m_1 > m_2$ over smooth pulley):</strong> $a = \left(\frac{m_1 - m_2}{m_1 + m_2}\right)g$, &nbsp; Tension $T = \frac{2m_1 m_2}{m_1 + m_2}g$.<br>
        • <strong>Limiting & Kinetic Friction:</strong> $f_s \le \mu_s N$, &nbsp; $f_k = \mu_k N$ ($\mu_s > \mu_k$). Angle of repose $\tan\theta = \mu_s$.<br>
        • <strong>Banking of Roads:</strong> Max safe speed without friction $v = \sqrt{rg\tan\theta}$; with friction $v_{\max} = \sqrt{rg\frac{\mu_s + \tan\theta}{1 - \mu_s\tan\theta}}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Masses $6\text{ kg}$ and $4\text{ kg}$ hang from a light string over a frictionless pulley ($g = 10\text{ m/s}^2$). Find acceleration and string tension.</em><br>
        <strong>Step 1:</strong> $a = \frac{6 - 4}{6 + 4} \times 10 = \frac{2}{10} \times 10 = 2\text{ m/s}^2$.<br>
        <strong>Step 2:</strong> $T = \frac{2(6)(4)}{6 + 4} \times 10 = \frac{48}{10} \times 10 = 48\text{ N}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Pseudo Force Rule:</strong> In a non-inertial frame (accelerating lift/car with acceleration $\vec{a}_0$), apply pseudo force $\vec{F}_{\text{pseudo}} = -m\vec{a}_0$ opposite to frame acceleration. In a lift accelerating upward, apparent weight $N = m(g + a)$.</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Rotational Motion', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Linear $\leftrightarrow$ Rotational Analogy):</strong></p>
        <p>Every linear quantity has an exact rotational twin: $x \to \theta$, $v \to \omega$, $a \to \alpha$, Mass $m \to \text{Moment of Inertia } I$, Force $F \to \text{Torque } \tau = rF\sin\theta$, Momentum $p \to \text{Angular Momentum } L = I\omega$.</p>
        <p><strong>2. Standard Moments of Inertia ($I$) & Rolling Kinetic Energy:</strong></p>
        <p>• <strong>Ring / Hollow Cylinder:</strong> $I = MR^2$ &nbsp;|&nbsp; <strong>Disc / Solid Cylinder:</strong> $I = \frac{1}{2}MR^2$.<br>
        • <strong>Hollow Sphere:</strong> $I = \frac{2}{3}MR^2$ &nbsp;|&nbsp; <strong>Solid Sphere:</strong> $I = \frac{2}{5}MR^2$.<br>
        • <strong>Parallel & Perpendicular Axes:</strong> $I = I_{\text{cm}} + Md^2$ &nbsp;|&nbsp; $I_z = I_x + I_y$ (planar bodies).<br>
        • <strong>Total Rolling KE:</strong> $K_{\text{total}} = \frac{1}{2}mv^2\left(1 + \frac{I}{mR^2}\right)$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A solid cylinder ($I = \frac{1}{2}MR^2$) of mass $4\text{ kg}$ rolls without slipping at $2\text{ m/s}$. Find its total kinetic energy.</em><br>
        <strong>Step 1:</strong> Here $\frac{I}{MR^2} = \frac{1}{2} = 0.5$.<br>
        <strong>Step 2:</strong> $K_{\text{total}} = \frac{1}{2}(4)(2^2)(1 + 0.5) = 8 \times 1.5 = 12\text{ J}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Inclined Plane Rolling Race Winner:</strong> Acceleration down an incline is $a = \frac{g\sin\theta}{1 + I/(mR^2)}$. Smaller $\frac{I}{mR^2}$ wins! Order of reaching bottom first: <strong>Solid Sphere ($0.4$) $\to$ Disc ($0.5$) $\to$ Hollow Sphere ($0.67$) $\to$ Ring ($1.0$)</strong>.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Magnetism & EMI', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Moving Charges Create & Feel Magnetic Fields):</strong></p>
        <p>A stationary charge only feels electric force, while a <strong>moving charge</strong> feels magnetic force $\vec{F} = q(\vec{v} \times \vec{B})$ perpendicular to its velocity—so magnetic force changes direction (circular path) but NEVER changes speed or kinetic energy!</p>
        <p><strong>2. Biot–Savart, Lorentz Force & Faraday's Law:</strong></p>
        <p>• <strong>Circular Loop Center Field:</strong> $B = \frac{\mu_0 N I}{2R}$ &nbsp;|&nbsp; <strong>Long Straight Wire:</strong> $B = \frac{\mu_0 I}{2\pi r}$.<br>
        • <strong>Charged Particle in Perpendicular $B$:</strong> Radius $r = \frac{mv}{qB}$, Time Period $T = \frac{2\pi m}{qB}$ (independent of speed!).<br>
        • <strong>Faraday's Law & Lenz's Law:</strong> Induced EMF $e = -\frac{d\Phi_B}{dt}$; Motional EMF $e = B l v$.<br>
        • <strong>Transformer Equation:</strong> $\frac{V_s}{V_p} = \frac{N_s}{N_p} = \frac{I_p}{I_s}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A $0.5\text{ m}$ metal rod moves perpendicular to a $0.4\text{ T}$ magnetic field at $6\text{ m/s}$. Find the induced motional EMF.</em><br>
        <strong>Step 1:</strong> Use $e = B l v = 0.4 \times 0.5 \times 6 = 1.2\text{ V}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Parallel Wires Force Rule:</strong> Parallel currents in the <strong>same direction ATTRACT</strong>; currents in <strong>opposite directions REPEL</strong> ($F/L = \frac{\mu_0 I_1 I_2}{2\pi d}$).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Ray & Wave Optics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Light as Rays & Interfering Waves):</strong></p>
        <p>When light enters a denser medium (higher refractive index $n$), its <strong>frequency stays constant</strong> while its speed ($v = c/n$) and wavelength ($\lambda' = \lambda/n$) decrease.</p>
        <p><strong>2. Lens Maker's Formula, TIR & YDSE Formulas:</strong></p>
        <p>• <strong>Lens Maker's Formula:</strong> $\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)$.<br>
        • <strong>Total Internal Reflection (TIR):</strong> Occurs when light travels from <strong>denser to rarer</strong> medium at $i > i_c$, where $\sin i_c = \frac{1}{n}$.<br>
        • <strong>Young's Double Slit (YDSE):</strong> Fringe width $\beta = \frac{\lambda D}{d}$. Constructive: $\Delta x = n\lambda$; Destructive: $\Delta x = (2n - 1)\frac{\lambda}{2}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: In YDSE, slit separation $d = 1\text{ mm}$, screen distance $D = 1\text{ m}$, and wavelength $\lambda = 600\text{ nm}$. Find fringe width $\beta$.</em><br>
        <strong>Step 1:</strong> Convert to SI: $d = 10^{-3}\text{ m}$, $D = 1\text{ m}$, $\lambda = 600 \times 10^{-9}\text{ m}$.<br>
        <strong>Step 2:</strong> $\beta = \frac{\lambda D}{d} = \frac{600 \times 10^{-9} \times 1}{10^{-3}} = 6 \times 10^{-4}\text{ m} = 0.6\text{ mm}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>YDSE Water Immersion Trap:</strong> When the entire YDSE apparatus is immersed in water (refractive index $n$), wavelength shrinks to $\lambda/n$, so fringe width becomes <strong>$\beta' = \frac{\beta}{n}$</strong>.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Modern Physics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Quantized Photons & Nuclear Energy):</strong></p>
        <p>Light arrives in discrete energy packets called <strong>Photons</strong>, each carrying energy $E = h\nu = \frac{hc}{\lambda} \approx \frac{12400}{\lambda(\text{\AA})}\text{ eV}$.</p>
        <p><strong>2. Photoelectric, Bohr Atom & Radioactivity Formulas:</strong></p>
        <p>• <strong>Einstein's Photoelectric Equation:</strong> $h\nu = \Phi_0 + K_{\max} = \Phi_0 + eV_0$ ($V_0$ = Stopping potential).<br>
        • <strong>de Broglie Wavelength:</strong> $\lambda = \frac{h}{p} = \frac{h}{\sqrt{2mK}}$ (for electron accelerated through $V$ volts: $\lambda \approx \frac{12.27}{\sqrt{V}}\text{ \AA}$).<br>
        • <strong>Bohr Hydrogen Atom ($n^{\text{th}}$ orbit):</strong> Radius $r_n = 0.529\,\frac{n^2}{Z}\text{ \AA}$, Energy $E_n = -13.6\,\frac{Z^2}{n^2}\text{ eV}$.<br>
        • <strong>Radioactive Decay:</strong> $N = N_0 \left(\frac{1}{2}\right)^{t/T_{1/2}}$, Half-life $T_{1/2} = \frac{0.693}{\lambda}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the energy of an electron in the $n = 2$ orbit of a Hydrogen atom ($Z = 1$).</em><br>
        <strong>Step 1:</strong> $E_2 = -13.6 \times \frac{1^2}{2^2} = -\frac{13.6}{4} = -3.4\text{ eV}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Photoelectric Intensity vs Frequency Trap:</strong> Increasing light <strong>intensity</strong> increases photoelectric <strong>current</strong> (more electrons) but does NOT change $K_{\max}$ or stopping potential $V_0$ (which depend ONLY on <strong>frequency</strong>).</li>
      </ul>
    `
  }
];
