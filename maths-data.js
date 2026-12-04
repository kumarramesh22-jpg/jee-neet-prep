window.MATHS_DATA = {
  notes: [
    // CLASS 8 MATHEMATICS (4 Chapters)
    { classLevel: 8, board: 'ALL', chapter: 'Rational Numbers', videoUrl: '',
      layer1: '1. Closure & Commutativity: Rational numbers are closed under $+, -, \\times$.<br>2. Additive Identity: $a + 0 = a$; Multiplicative Identity: $a \\times 1 = a$.<br>3. Distributivity: $a(b + c) = ab + ac$.',
      layer2: '• Division by zero is undefined; $0$ has no multiplicative inverse (reciprocal).' },
    { classLevel: 8, board: 'ALL', chapter: 'Linear Equations in One Variable', videoUrl: '',
      layer1: '1. Standard Form: $ax + b = 0 \\implies x = -\\frac{b}{a}$ ($a \\neq 0$).<br>2. Cross-Multiplication: $\\frac{ax+b}{cx+d} = \\frac{p}{q} \\implies q(ax+b) = p(cx+d)$.',
      layer2: '• Always flip the sign ($+$ to $-$, $\\times$ to $\\div$) when transposing a term across the $=$ sign.' },
    { classLevel: 8, board: 'ALL', chapter: 'Algebraic Expressions', videoUrl: '',
      layer1: '1. $(a + b)^2 = a^2 + 2ab + b^2$<br>2. $(a - b)^2 = a^2 - 2ab + b^2$<br>3. $a^2 - b^2 = (a + b)(a - b)$<br>4. $(x + a)(x + b) = x^2 + (a + b)x + ab$',
      layer2: '• Common Mistake: $(a + b)^2 \\neq a^2 + b^2$ — never forget the middle $2ab$ term!' },
    { classLevel: 8, board: 'ALL', chapter: 'Mensuration', videoUrl: '',
      layer1: '1. Cube: $\\text{LSA} = 4a^2$, $\\text{TSA} = 6a^2$, $\\text{Vol} = a^3$.<br>2. Cuboid: $\\text{TSA} = 2(lb + bh + hl)$, $\\text{Vol} = lbh$.<br>3. Cylinder: $\\text{CSA} = 2\\pi rh$, $\\text{TSA} = 2\\pi r(r + h)$, $\\text{Vol} = \\pi r^2 h$.',
      layer2: '• Always convert all dimensions ($\\text{cm}$, $\\text{m}$, $\\text{mm}$) to the same unit before multiplying!' },

    // CLASS 9 MATHEMATICS (4 Chapters)
    { classLevel: 9, board: 'ALL', chapter: 'Number Systems', videoUrl: '',
      layer1: '1. Rationalizing Factor of $\\frac{1}{\\sqrt{a} + \\sqrt{b}}$ is $\\sqrt{a} - \\sqrt{b}$.<br>2. Laws of Exponents: $a^m \\cdot a^n = a^{m+n}$, $\\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$.',
      layer2: '• Non-terminating recurring decimals are rational, whereas non-terminating non-recurring decimals (like $\\pi, \\sqrt{2}$) are irrational.' },
    { classLevel: 9, board: 'ALL', chapter: 'Polynomials', videoUrl: '',
      layer1: '1. Remainder Theorem: Remainder of $p(x) \\div (x - a)$ is $p(a)$.<br>2. Factor Theorem: $(x - a)$ is a factor of $p(x) \\iff p(a) = 0$.<br>3. $x^3 + y^3 + z^3 - 3xyz = (x+y+z)(x^2+y^2+z^2-xy-yz-zx)$.',
      layer2: '• If $x + y + z = 0$, then $x^3 + y^3 + z^3 = 3xyz$ (frequently tested in Board & Olympiad exams).' },
    { classLevel: 9, board: 'ALL', chapter: 'Coordinate Geometry', videoUrl: '',
      layer1: '1. Quadrant Signs: $\\text{I}(+,+)$, $\\text{II}(-,+)$, $\\text{III}(-,-)$, $\\text{IV}(+,-)$.<br>2. Abscissa $= x$-coordinate; Ordinate $= y$-coordinate.',
      layer2: '• Equation of x-axis is $y = 0$; equation of y-axis is $x = 0$.' },
    { classLevel: 9, board: 'ALL', chapter: 'Triangles & Circles', videoUrl: '',
      layer1: '1. Congruence Criteria: $\\text{SAS, ASA, AAS, SSS, RHS}$.<br>2. Angle subtended by an arc at the center is double the angle subtended at any point on the remaining part of the circle.<br>3. Opposite angles of a cyclic quadrilateral sum to $180^\\circ$.',
      layer2: '• Angle in a semicircle is always $90^\\circ$.' },

    // CLASS 10 MATHEMATICS (5 Chapters)
    { classLevel: 10, board: 'ALL', chapter: 'Real Numbers', videoUrl: '',
      layer1: '1. Fundamental Theorem of Arithmetic: Every composite number can be uniquely expressed as a product of primes.<br>2. $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = a \\times b$.',
      layer2: '• $\\text{HCF} \\times \\text{LCM} = \\text{Product}$ holds ONLY for two positive integers, NOT for three numbers!' },
    { classLevel: 10, board: 'ALL', chapter: 'Quadratic Equations', videoUrl: '',
      layer1: '1. Quadratic Formula: $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$<br>2. Discriminant $D = b^2 - 4ac$: $D > 0$ (distinct real roots), $D = 0$ (equal real roots), $D < 0$ (no real roots).',
      layer2: '• Sum of roots $\\alpha + \\beta = -\\frac{b}{a}$; Product of roots $\\alpha\\beta = \\frac{c}{a}$.' },
    { classLevel: 10, board: 'ALL', chapter: 'Arithmetic Progressions', videoUrl: '',
      layer1: '1. $n^{\\text{th}}$ Term: $a_n = a + (n - 1)d$.<br>2. Sum of $n$ Terms: $S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$.<br>3. $a_n = S_n - S_{n-1}$.',
      layer2: '• Three numbers in AP are best chosen as $(a - d), a, (a + d)$ so $d$ cancels out when summing.' },
    { classLevel: 10, board: 'ALL', chapter: 'Trigonometry', videoUrl: '',
      layer1: '1. $\\sin^2\\theta + \\cos^2\\theta = 1$<br>2. $1 + \\tan^2\\theta = \\sec^2\\theta$<br>3. $1 + \\cot^2\\theta = \\csc^2\\theta$',
      layer2: '• Key Identity Shortcut: If $\\sec\\theta + \\tan\\theta = p$, then $\\sec\\theta - \\tan\\theta = \\frac{1}{p}$.' },
    { classLevel: 10, board: 'ALL', chapter: 'Coordinate Geometry', videoUrl: '',
      layer1: '1. Distance Formula: $d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.<br>2. Section Formula: $\\left(\\frac{m_1x_2 + m_2x_1}{m_1 + m_2}, \\frac{m_1y_2 + m_2y_1}{m_1 + m_2}\\right)$.<br>3. Midpoint: $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$.',
      layer2: '• Three points $A, B, C$ are collinear if $AB + BC = AC$ or area of $\\triangle ABC = 0$.' },
    // ====================================================
    // CLASS 11 IIT-JEE MATHEMATICS — DEEP MASTERY MODULE
    // ====================================================
    { classLevel: 11, board: 'ALL', chapter: 'Sets & Functions', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Cardinality & Set Algebra:</strong> For finite sets $A, B, C$:<br>
          $$n(A \\cup B \\cup C) = n(A) + n(B) + n(C) - n(A \\cap B) - n(B \\cap C) - n(C \\cap A) + n(A \\cap B \\cap C)$$</p>
          <p><strong>2. Domain & Range Rules (JEE Core):</strong><br>
          • $\\sqrt{f(x)} \\implies f(x) \\ge 0$ &nbsp;|&nbsp; $\\frac{1}{\\sqrt{f(x)}} \\implies f(x) > 0$<br>
          • $\\log_{g(x)} f(x) \\implies f(x) > 0,\\ g(x) > 0,\\ g(x) \\neq 1$<br>
          • $\\sin^{-1} f(x)$ or $\\cos^{-1} f(x) \\implies -1 \\le f(x) \\le 1$</p>
          <p><strong>3. Special Functions:</strong><br>
          • Greatest Integer Function $[x]$: $x - 1 < [x] \\le x$; $[x] + [-x] = 0$ if $x \\in \\mathbb{Z}$, else $-1$.<br>
          • Fractional Part $\\{x\\} = x - [x] \\in [0, 1)$, periodic with period $1$.</p>
          <div class="p-3 rounded-lg bg-slate-900 border border-indigo-500/30">
            <strong>JEE Worked Example:</strong> Find the domain of $f(x) = \\frac{1}{\\sqrt{[x]^2 - [x] - 6}}$.<br>
            <em>Solution:</em> Require $[x]^2 - [x] - 6 > 0 \\implies ([x] - 3)([x] + 2) > 0 \\implies [x] > 3$ or $[x] < -2$.<br>
            Since $[x]$ is an integer: $[x] \\ge 4 \\implies x \\ge 4$, and $[x] \\le -3 \\implies x < -2$. Hence $x \\in (-\\infty, -2) \\cup [4, \\infty)$.
          </div>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Step-Function Inequality Trap:</strong> $[x] \\le n \\iff x < n + 1$, whereas $[x] < n \\iff x < n$ (for integer $n$).</li>
          <li><strong>Number of Functions:</strong> From set $A$ ($m$ elements) to $B$ ($n$ elements): Total $= n^m$; One-one $= {}^nP_m$ ($n \\ge m$).</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Trigonometry', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Compound & Multiple Angle Identities:</strong><br>
          • $\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$ &nbsp;|&nbsp; $\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$<br>
          • $\\tan(A + B + C) = \\frac{\\sum \\tan A - \\tan A\\tan B\\tan C}{1 - \\sum \\tan A\\tan B}$<br>
          • $\\sin 3A = 3\\sin A - 4\\sin^3 A$ &nbsp;|&nbsp; $\\cos 3A = 4\\cos^3 A - 3\\cos A$</p>
          <p><strong>2. Product Series Shortcuts (JEE Favorite):</strong><br>
          • $\\cos\\theta \\cos 2\\theta \\cos 2^2\\theta \\cdots \\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n \\sin\\theta}$<br>
          • $\\sin\\theta \\sin(60^\\circ - \\theta)\\sin(60^\\circ + \\theta) = \\frac{1}{4}\\sin 3\\theta$<br>
          • $\\cos\\theta \\cos(60^\\circ - \\theta)\\cos(60^\\circ + \\theta) = \\frac{1}{4}\\cos 3\\theta$</p>
          <p><strong>3. General Solutions of Trigonometric Equations:</strong><br>
          • $\\sin\\theta = \\sin\\alpha \\implies \\theta = n\\pi + (-1)^n\\alpha$<br>
          • $\\cos\\theta = \\cos\\alpha \\implies \\theta = 2n\\pi \\pm \\alpha$<br>
          • $\\tan\\theta = \\tan\\alpha \\implies \\theta = n\\pi + \\alpha$ ($n \\in \\mathbb{Z}$)</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Extreme Value Shortcut:</strong> For $f(\\theta) = a\\sin\\theta + b\\cos\\theta + c$, always $c - \\sqrt{a^2+b^2} \\le f(\\theta) \\le c + \\sqrt{a^2+b^2}$.</li>
          <li><strong>AM-GM Trig Trap:</strong> Minimum value of $a^2\\tan^2\\theta + b^2\\cot^2\\theta$ is $2ab$ (occurs when $\\tan^2\\theta = b/a$).</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Complex Numbers', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Modulus, Conjugate & Euler Form:</strong><br>
          • $z = x + iy = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$, where $r = |z| = \\sqrt{x^2 + y^2}$ and $\\theta = \\arg(z) \\in (-\\pi, \\pi]$.<br>
          • $z\\bar{z} = |z|^2$; $|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2(|z_1|^2 + |z_2|^2)$ (Parallelogram Law).</p>
          <p><strong>2. Cube Roots of Unity ($1, \\omega, \\omega^2$):</strong><br>
          • $\\omega = \\frac{-1 + i\\sqrt{3}}{2} = e^{i2\\pi/3}$, $\\omega^2 = \\frac{-1 - i\\sqrt{3}}{2} = e^{i4\\pi/3}$.<br>
          • $1 + \\omega + \\omega^2 = 0$ and $\\omega^3 = 1$; $1 + \\omega^n + \\omega^{2n} = 3$ if $3 \\mid n$, else $0$.</p>
          <p><strong>3. Rotation Theorem (Coni’s Method):</strong><br>
          • Rotating vector $\\overrightarrow{z_1 z_2}$ anticlockwise by angle $\\alpha$ to $\\overrightarrow{z_1 z_3}$: $$\\frac{z_3 - z_1}{|z_3 - z_1|} = \\frac{z_2 - z_1}{|z_2 - z_1|} e^{i\\alpha}$$</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Triangle Inequality:</strong> $||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|$ (used heavily to find max/min $|z|$ on circles).</li>
          <li><strong>Locus Quick-Recognize:</strong> $|z - z_0| = r$ is a circle; $|z - z_1| = |z - z_2|$ is the perpendicular bisector of $z_1 z_2$.</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Quadratic Equations', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Symmetric Functions & Transformation of Roots:</strong><br>
          • For $ax^2 + bx + c = 0$ with roots $\\alpha, \\beta$: $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$.<br>
          • Equation with roots $1/\\alpha, 1/\\beta$: replace $x \\to 1/x \\implies cx^2 + bx + a = 0$.<br>
          • Equation with roots $\\alpha + k, \\beta + k$: replace $x \\to x - k$.</p>
          <p><strong>2. Location of Roots (JEE Advanced Core):</strong><br>
          • Both roots $> k$: $D \\ge 0$, $a \\cdot f(k) > 0$, and $-\\frac{b}{2a} > k$.<br>
          • Number $k$ lies strictly between roots ($\\alpha < k < \\beta$): single condition $a \\cdot f(k) < 0$!</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Sign Definiteness:</strong> $ax^2 + bx + c > 0\\ \\forall x \\in \\mathbb{R} \\iff a > 0$ and $D < 0$.</li>
          <li><strong>Newton’s Sum Formula:</strong> If $S_n = \\alpha^n + \\beta^n$, then $aS_n + bS_{n-1} + cS_{n-2} = 0$ (solves high-power root sums in 10 seconds!).</li>
        </ul>
      `
    },

      { classLevel: 11, board: 'ALL', chapter: 'Permutations & Combinations', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Fundamental Principles & Selection:</strong><br>
          • Arrangements: $^nP_r = \\frac{n!}{(n - r)!}$ &nbsp;|&nbsp; Selections: $^nC_r = \\frac{n!}{r!(n - r)!}$, $^nC_r + ^nC_{r-1} = ^{n+1}C_r$.<br>
          • Arrangements of $n$ objects with $p$ alike, $q$ alike, $r$ alike $= \\frac{n!}{p!\\,q!\\,r!}$.</p>
          <p><strong>2. Beggar’s / Stars & Bars Method (JEE Core):</strong><br>
          • Number of non-negative integral solutions ($x_i \\ge 0$) to $x_1 + x_2 + \\dots + x_r = n$ is $^{n + r - 1}C_{r - 1}$.<br>
          • Number of positive integral solutions ($x_i \\ge 1$) is $^{n - 1}C_{r - 1}$.</p>
          <p><strong>3. Derangements ($D_n$):</strong> Number of ways to put $n$ letters into $n$ addressed envelopes so NO letter goes into its right envelope:<br>
          $$D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right)$$ ($D_2 = 1,\\ D_3 = 2,\\ D_4 = 9,\\ D_5 = 44$).</p>
          <div class="p-3 rounded-lg bg-slate-900 border border-indigo-500/30">
            <strong>JEE Worked Example:</strong> Find the number of positive integral solutions to $x + y + z = 12$.<br>
            <em>Solution:</em> Using $^{n-1}C_{r-1}$ with $n = 12, r = 3$: $^{12-1}C_{3-1} = {}^{11}C_2 = \\frac{11 \\times 10}{2} = 55$.
          </div>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Gap Method vs String Method:</strong> When items must NEVER be together, arrange the other items first and place restricted items in the gaps. When items must ALWAYS be together, tie them into a single unit.</li>
          <li><strong>Circular Permutations:</strong> $n$ distinct people around a table $= (n - 1)!$; beads in a necklace $= \\frac{(n - 1)!}{2}$ (clockwise/anticlockwise identical).</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Conic Sections', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Circle ($x^2 + y^2 + 2gx + 2fy + c = 0$):</strong><br>
          • Center $(-g, -f)$, Radius $r = \\sqrt{g^2 + f^2 - c}$.<br>
          • Tangent at $(x_1, y_1)$: $T = 0 \\implies xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$.</p>
          <p><strong>2. Parabola ($y^2 = 4ax$):</strong><br>
          • Focus $(a, 0)$, Vertex $(0, 0)$, Directrix $x + a = 0$, Latus Rectum $= 4a$.<br>
          • Parametric point $(at^2, 2at)$; Tangent with slope $m$: $y = mx + \\frac{a}{m}$.<br>
          • Focal Chord property: If ends are $t_1, t_2$, then $t_1 t_2 = -1$.</p>
          <p><strong>3. Ellipse ($\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1,\\ a > b$) & Hyperbola ($\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$):</strong><br>
          • Ellipse: $b^2 = a^2(1 - e^2)$, Foci $(\\pm ae, 0)$, Directrices $x = \\pm\\frac{a}{e}$, $\\text{LR} = \\frac{2b^2}{a}$.<br>
          • Hyperbola: $b^2 = a^2(e^2 - 1)$, Foci $(\\pm ae, 0)$, Asymptotes $y = \\pm\\frac{b}{a}x$, Rectangular Hyperbola ($a = b$) has $e = \\sqrt{2}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Director Circle Locus:</strong> Locus of intersection of perpendicular tangents: Circle $x^2 + y^2 = 2r^2$; Parabola $x + a = 0$ (its directrix!); Ellipse $x^2 + y^2 = a^2 + b^2$.</li>
          <li><strong>Chord with Given Midpoint $(x_1, y_1)$:</strong> Universal formula $T = S_1$ works for EVERY conic!</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Limits & Derivatives', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Standard Trigonometric & Exponential Limits:</strong><br>
          • $\\lim_{x\\to 0}\\frac{\\sin x}{x} = \\lim_{x\\to 0}\\frac{\\tan x}{x} = \\lim_{x\\to 0}\\frac{\\sin^{-1}x}{x} = 1$<br>
          • $\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$ &nbsp;|&nbsp; $\\lim_{x\\to 0}\\frac{a^x - 1}{x} = \\ln a$ &nbsp;|&nbsp; $\\lim_{x\\to 0}\\frac{\\ln(1 + x)}{x} = 1$</p>
          <p><strong>2. The $1^\\infty$ Indeterminate Form (JEE Master Shortcut):</strong><br>
          If $\\lim_{x\\to a} f(x) = 1$ and $\\lim_{x\\to a} g(x) = \\infty$, then:
          $$\\lim_{x\\to a} [f(x)]^{g(x)} = e^{\\lim_{x\\to a} [f(x) - 1]\\cdot g(x)}$$</p>
          <p><strong>3. Maclaurin Series Expansions (Fastest for Hard JEE Limits):</strong><br>
          • $\\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$ &nbsp;|&nbsp; $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$<br>
          • $e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots$ &nbsp;|&nbsp; $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>L’Hôpital’s Rule Warning:</strong> Verify the form is strictly $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ BEFORE differentiating numerator and denominator separately!</li>
          <li><strong>Sandwich (Squeeze) Theorem:</strong> Essential when evaluating limits containing $[x]$ or bounded oscillating terms like $x^2 \\sin(1/x) \\to 0$ as $x \\to 0$.</li>
        </ul>
      `
    },


    // CLASS 12 MATHEMATICS (8 Chapters)
    { classLevel: 12, board: 'ALL', chapter: 'Relations & Functions', videoUrl: '',
      layer1: '1. Total relations from set $A$ ($m$) to $B$ ($n$) $= 2^{mn}$.<br>2. Reflexive relations on $n$ elements $= 2^{n^2 - n}$; Symmetric relations $= 2^{\\frac{n(n+1)}{2}}$.<br>3. Bijective function $=$ One-One (Injective) $+$ Onto (Surjective).',
      layer2: '• An inverse function $f^{-1}$ exists if and only if $f$ is bijective.' },
    { classLevel: 12, board: 'ALL', chapter: 'Inverse Trigonometry', videoUrl: '',
      layer1: '1. Principal Value Branches: $\\sin^{-1}x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, $\\cos^{-1}x \\in [0, \\pi]$, $\\tan^{-1}x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$.<br>2. $\\sin^{-1}x + \\cos^{-1}x = \\frac{\\pi}{2}$; $\\tan^{-1}x + \\cot^{-1}x = \\frac{\\pi}{2}$.',
      layer2: '• Never blindly write $\\sin^{-1}(\\sin x) = x$ unless $x \\in [-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$!' },
    { classLevel: 12, board: 'ALL', chapter: 'Matrices & Determinants', videoUrl: '',
      layer1: '1. $|kA| = k^n|A|$ for square matrix of order $n$.<br>2. $|\\text{adj } A| = |A|^{n-1}$; $A(\\text{adj } A) = |A|I$; $A^{-1} = \\frac{1}{|A|}\\text{adj } A$.',
      layer2: '• Reversal Law: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1}A^{-1}$.' },
    { classLevel: 12, board: 'ALL', chapter: 'Continuity & Differentiability', videoUrl: '',
      layer1: '1. Continuity at $x=c$: $\\lim_{x\\to c^-} f(x) = \\lim_{x\\to c^+} f(x) = f(c)$.<br>2. $\\frac{d}{dx}(\\sin^{-1}x) = \\frac{1}{\\sqrt{1-x^2}}$; $\\frac{d}{dx}(\\tan^{-1}x) = \\frac{1}{1+x^2}$.',
      layer2: '• Every differentiable function is continuous, but a continuous function need NOT be differentiable (e.g., $f(x) = |x|$ at $x = 0$).' },
    { classLevel: 12, board: 'ALL', chapter: 'Integrals', videoUrl: '',
      layer1: '1. King’s Property: $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$.<br>2. $\\int e^x[f(x) + f\\prime(x)]\\,dx = e^x f(x) + C$.<br>3. $\\int_{-a}^a f(x)\\,dx = 0$ if $f(-x) = -f(x)$ (odd function).',
      layer2: '• Always check for odd/even symmetry first when limits are symmetric ($-a$ to $+a$)!' },
    { classLevel: 12, board: 'ALL', chapter: 'Differential Equations', videoUrl: '',
      layer1: '1. Linear DE: $\\frac{dy}{dx} + Py = Q \\implies \\text{IF} = e^{\\int P\\,dx}$, Solution: $y(\\text{IF}) = \\int Q(\\text{IF})\\,dx + C$.',
      layer2: '• Order is the highest derivative; Degree is defined ONLY when the DE is a polynomial in derivatives.' },
    { classLevel: 12, board: 'ALL', chapter: 'Vectors & 3D Geometry', videoUrl: '',
      layer1: '1. $\\vec{a}\\cdot\\vec{b} = |a||b|\\cos\\theta$; $\\vec{a}\\times\\vec{b} = |a||b|\\sin\\theta\\,\\hat{n}$.<br>2. Shortest distance between skew lines: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$.',
      layer2: '• Direction cosines $l, m, n$ always satisfy $l^2 + m^2 + n^2 = 1$.' },
    { classLevel: 12, board: 'ALL', chapter: 'Probability', videoUrl: '',
      layer1: '1. Conditional Probability: $P(A|B) = \\frac{P(A\\cap B)}{P(B)}$.<br>2. Bayes’ Theorem: $P(E_i|A) = \\frac{P(E_i)P(A|E_i)}{\\sum P(E_j)P(A|E_j)}$.<br>3. Binomial Distribution: Mean $= np$, Variance $= npq$.',
      layer2: '• Independent events satisfy $P(A\\cap B) = P(A)P(B)$, whereas Mutually Exclusive events satisfy $P(A\\cap B) = 0$.' }
  ],

  questions: [
    // CLASS 8 PYQs
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Rational Numbers', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'What is the multiplicative inverse of $-\\frac{5}{8} \\times \\frac{16}{15}$?', optionA: '-3/2', optionB: '3/2', optionC: '-2/3', optionD: '2/3', answer: 'A', explanation: 'Product $= -\\frac{2}{3}$, so its multiplicative inverse is $-\\frac{3}{2}$.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Linear Equations in One Variable', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Solve for $x$: $3(x - 2) + 4 = 2x + 5$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '7', explanation: '$3x - 6 + 4 = 2x + 5 \\implies x = 7$.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Algebraic Expressions', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If $x + \\frac{1}{x} = 5$, find the value of $x^2 + \\frac{1}{x^2}$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '23', explanation: '$\\left(x + \\frac{1}{x}\\right)^2 = x^2 + 2 + \\frac{1}{x^2} = 25 \\implies x^2 + \\frac{1}{x^2} = 23$.' },
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Mensuration', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Find the lateral surface area of a cube of side $5\\text{ cm}$.', optionA: '100 cm²', optionB: '125 cm²', optionC: '150 cm²', optionD: '75 cm²', answer: 'A', explanation: 'LSA of cube $= 4a^2 = 4(5^2) = 100\\text{ cm}^2$.' },

    // CLASS 9 PYQs
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Number Systems', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Simplify: $(\\sqrt{5} + \\sqrt{2})^2$', optionA: '7 + 2√10', optionB: '7 + √10', optionC: '3 + 2√10', optionD: '7 - 2√10', answer: 'A', explanation: '$(\\sqrt{5})^2 + (\\sqrt{2})^2 + 2\\sqrt{10} = 7 + 2\\sqrt{10}$.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Polynomials', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the remainder when $p(x) = x^3 - 3x^2 + 4x + 5$ is divided by $(x - 2)$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '9', explanation: 'By Remainder Theorem, $p(2) = 8 - 12 + 8 + 5 = 9$.' },
    { classLevel: 9, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Coordinate Geometry', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'In which quadrant does the point $(-4, 5)$ lie?', optionA: 'I Quadrant', optionB: 'II Quadrant', optionC: 'III Quadrant', optionD: 'IV Quadrant', answer: 'B', explanation: 'Negative $x$ and positive $y$ lies in Quadrant II.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Triangles & Circles', type: 'NUM', imageUrl: '', videoUrl: '', question: 'In a cyclic quadrilateral $ABCD$, if $\\angle A = 75^\\circ$, find $\\angle C$ in degrees.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '105', explanation: 'Opposite angles of a cyclic quadrilateral sum to $180^\\circ$, so $\\angle C = 180^\\circ - 75^\\circ = 105^\\circ$.' },

    // CLASS 10 PYQs
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Real Numbers', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If $\\text{HCF}(306, 657) = 9$, find $\\text{LCM}(306, 657)$.', optionA: '22338', optionB: '22388', optionC: '21338', optionD: '23338', answer: 'A', explanation: '$\\text{LCM} = \\frac{306 \\times 657}{9} = 22338$.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Quadratic Equations', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If $2x^2 + kx + 3 = 0$ has two equal real roots, find the positive value of $k$.', optionA: '2√6', optionB: '√6', optionC: '3√2', optionD: '6', answer: 'A', explanation: '$D = k^2 - 4(2)(3) = 0 \\implies k = \\sqrt{24} = 2\\sqrt{6}$.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Arithmetic Progressions', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the 10th term of the AP: $2, 7, 12, \\dots$', optionA: '', optionB: '', optionC: '', optionD: '', answer: '47', explanation: '$a_{10} = 2 + 9(5) = 47$.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Trigonometry', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Evaluate: $9\\sec^2 A - 9\\tan^2 A$', optionA: '1', optionB: '9', optionC: '8', optionD: '0', answer: 'B', explanation: '$9(\\sec^2 A - \\tan^2 A) = 9(1) = 9$.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Coordinate Geometry', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the distance between points $(2, 3)$ and $(5, 7)$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '5', explanation: '$d = \\sqrt{(5-2)^2 + (7-3)^2} = \\sqrt{9 + 16} = 5$.' },

    // CLASS 11 PYQs
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Sets & Functions', type: 'NUM', imageUrl: '', videoUrl: '', question: 'In a group of $70$ people, $37$ like coffee, $52$ like tea, and each person likes at least one of the two drinks. How many people like both coffee and tea?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '19', explanation: '$n(C \\cap T) = 37 + 52 - 70 = 19$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Trigonometry', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the maximum value of $3\\sin x + 4\\cos x + 5$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '10', explanation: 'Max of $3\\sin x + 4\\cos x$ is $\\sqrt{3^2 + 4^2} = 5 \\implies 5 + 5 = 10$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Complex Numbers', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Find the value of $i^{2025} + i^{2026} + i^{2027} + i^{2028}$.', optionA: '0', optionB: '1', optionC: '-1', optionD: 'i', answer: 'A', explanation: 'Sum of any four consecutive powers of $i$ is always $0$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Quadratic Equations', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If $\\alpha, \\beta$ are the roots of $x^2 - 5x + 6 = 0$, find $\\alpha^2 + \\beta^2$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '13', explanation: '$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = 25 - 12 = 13$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Permutations & Combinations', type: 'NUM', imageUrl: '', videoUrl: '', question: 'How many 3-digit even numbers can be formed from digits $1, 2, 3, 4, 5$ without repetition?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '24', explanation: 'Units place has 2 choices ($2,4$), remaining two places $4 \\times 3 = 12 \\implies 24$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Conic Sections', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Find the eccentricity of the hyperbola $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$.', optionA: '5/4', optionB: '3/4', optionC: '4/5', optionD: '5/3', answer: 'A', explanation: '$e = \\sqrt{1 + b^2/a^2} = \\sqrt{1 + 9/16} = 5/4$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Limits & Derivatives', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Evaluate: $\\lim_{x \\to 0} \\frac{\\sin 5x}{x}$', optionA: '', optionB: '', optionC: '', optionD: '', answer: '5', explanation: '$\\lim_{x \\to 0} 5 \\cdot \\frac{\\sin 5x}{5x} = 5$.' },

    // CLASS 12 PYQs
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Relations & Functions', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If set $A$ contains $3$ elements, how many reflexive relations can be defined on $A$?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '64', explanation: 'Number of reflexive relations $= 2^{n^2 - n} = 2^{9 - 3} = 2^6 = 64$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Inverse Trigonometry', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Find the principal value of $\\cos^{-1}\\left(-\\frac{1}{2}\\right)$.', optionA: '2π/3', optionB: 'π/3', optionC: '-π/3', optionD: '5π/6', answer: 'A', explanation: '$\\cos^{-1}(-1/2) = \\pi - \\cos^{-1}(1/2) = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Matrices & Determinants', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If $A$ is a square matrix of order $3$ and $|A| = 4$, find $|2A|$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '32', explanation: '$|kA| = k^n |A| = 2^3 \\times 4 = 32$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Continuity & Differentiability', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Find $\\frac{dy}{dx}$ if $y = \\sin(x^2 + 5)$.', optionA: '2x cos(x² + 5)', optionB: 'cos(x² + 5)', optionC: '-2x cos(x² + 5)', optionD: '2x sin(x² + 5)', answer: 'A', explanation: 'By Chain Rule, $\\frac{dy}{dx} = \\cos(x^2 + 5) \\cdot 2x$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Integrals', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Evaluate: $\\frac{4}{\\pi} \\int_0^{\\pi/2} \\frac{\\sin^3 x}{\\sin^3 x + \\cos^3 x}\\,dx$', optionA: '', optionB: '', optionC: '', optionD: '', answer: '1', explanation: 'Using King’s Property, the integral equals $\\pi/4$, so multiplying by $4/\\pi$ gives $1$.' },
        { classLevel: 12, board: 'ALL', year: '2024', subject: 'Mathematics', chapter: 'Differential Equations', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the sum of the order and degree of the differential equation: $\\left(\\frac{d^2y}{dx^2}\\right)^3 + \\left(\\frac{dy}{dx}\\right)^4 + y = 0$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '5', explanation: 'Order $= 2$, Degree $= 3 \\implies 2 + 3 = 5$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Vectors & 3D Geometry', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If $\\vec{a} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$, find the unit vector in the direction of $\\vec{a}$.', optionA: '(2i - j + 2k)/3', optionB: '(2i - j + 2k)/9', optionC: '(2i + j + 2k)/3', optionD: '2i - j + 2k', answer: 'A', explanation: '$|\\vec{a}| = \\sqrt{4 + 1 + 4} = 3 \\implies \\hat{a} = \\frac{2\\hat{i} - \\hat{j} + 2\\hat{k}}{3}$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Mathematics', chapter: 'Probability', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If $P(A) = 0.4$, $P(B) = 0.5$, and $A, B$ are independent events, find $P(A \\cap B)$.', optionA: '0.20', optionB: '0.90', optionC: '0.10', optionD: '0.45', answer: 'A', explanation: 'For independent events, $P(A \\cap B) = P(A) \\cdot P(B) = 0.4 \\times 0.5 = 0.20$.' }
  ]
};
