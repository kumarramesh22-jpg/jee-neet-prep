window.PHYSICS_DATA = {
  notes: [
    // CLASS 8 PHYSICS (4 Chapters)
    { classLevel: 8, board: 'ALL', chapter: 'Force and Pressure', videoUrl: '',
      layer1: '1. Pressure: $$P = \\frac{F}{A}$$ (SI Unit: Pascal, $1\\text{ Pa} = 1\\text{ N/m}^2$).<br>2. Liquid Pressure: $P = h\\rho g$ (increases with depth $h$ and fluid density $\\rho$).',
      layer2: '• Smaller contact area produces higher pressure for the same applied force (e.g., sharp knife vs blunt knife).' },
    { classLevel: 8, board: 'ALL', chapter: 'Friction', videoUrl: '',
      layer1: '1. Order of Friction: $\\text{Static Friction} > \\text{Sliding Friction} > \\text{Rolling Friction}$.<br>2. Fluid Friction (Drag) depends on speed, shape (streamlining), and fluid viscosity.',
      layer2: '• Friction always opposes <em>relative motion</em> between two surfaces in contact.' },
    { classLevel: 8, board: 'ALL', chapter: 'Sound', videoUrl: '',
      layer1: '1. Frequency $f = \\frac{1}{T}$ (SI Unit: $\\text{Hz}$); Wave speed $v = f\\lambda$.<br>2. Human Audible Range: $20\\text{ Hz}$ to $20,000\\text{ Hz}$.',
      layer2: '• Loudness $\\propto (\\text{Amplitude})^2$ (measured in $\\text{dB}$); Pitch depends strictly on Frequency.' },
    { classLevel: 8, board: 'ALL', chapter: 'Light', videoUrl: '',
      layer1: '1. Laws of Reflection: $\\angle i = \\angle r$; incident ray, reflected ray, and normal lie in the same plane.<br>2. Number of images in two plane mirrors at angle $\\theta$: $n = \\frac{360^\\circ}{\\theta} - 1$.',
      layer2: '• Plane mirror always forms a virtual, erect, laterally inverted image of the exact same size.' },

    // CLASS 9 PHYSICS (4 Chapters)
    { classLevel: 9, board: 'ALL', chapter: 'Motion', videoUrl: '',
      layer1: '1. Equations of Uniformly Accelerated Motion:<br>$$v = u + at$$<br>$$s = ut + \\frac{1}{2}at^2$$<br>$$v^2 - u^2 = 2as$$',
      layer2: '• Slope of $v\\text{-}t$ graph = acceleration; Area under $v\\text{-}t$ graph = displacement.' },
    { classLevel: 9, board: 'ALL', chapter: 'Force and Laws of Motion', videoUrl: '',
      layer1: '1. Momentum: $p = mv$ (SI Unit: $\\text{kg}\\cdot\\text{m/s}$).<br>2. Newton’s Second Law: $F = ma = \\frac{\\Delta p}{\\Delta t}$.<br>3. Conservation of Momentum: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.',
      layer2: '• Action and reaction forces (Newton’s 3rd Law) always act on TWO different bodies, so they never cancel each other.' },
    { classLevel: 9, board: 'ALL', chapter: 'Gravitation', videoUrl: '',
      layer1: '1. Universal Law: $$F = \\frac{Gm_1m_2}{r^2}$$ ($G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$).<br>2. Acceleration due to gravity: $g = \\frac{GM}{R^2} \\approx 9.8\\text{ m/s}^2$.<br>3. Archimedes’ Principle: Buoyant Force $F_B = \\rho_{\\text{fluid}} V_{\\text{submerged}} g$.',
      layer2: '• Mass is invariant everywhere, whereas Weight ($W = mg$) becomes $1/6^{\\text{th}}$ on the Moon.' },
    { classLevel: 9, board: 'ALL', chapter: 'Work and Energy', videoUrl: '',
      layer1: '1. Work: $W = Fs\\cos\\theta$.<br>2. Kinetic Energy: $K = \\frac{1}{2}mv^2 = \\frac{p^2}{2m}$; Potential Energy: $U = mgh$.<br>3. Power: $P = \\frac{W}{t} = Fv$ ($1\\text{ kWh} = 3.6 \\times 10^6\\text{ J}$).',
      layer2: '• Work done by centripetal force in uniform circular motion is ALWAYS zero ($\\theta = 90^\\circ$).' },

    // CLASS 10 PHYSICS (4 Chapters)
    { classLevel: 10, board: 'ALL', chapter: 'Light: Reflection & Refraction', videoUrl: '',
      layer1: '1. Mirror Formula: $$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$$, $m = -\\frac{v}{u}$.<br>2. Lens Formula: $$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$, $m = \\frac{v}{u}$, Power $P = \\frac{1}{f(\\text{m})}\\text{ D}$.<br>3. Snell’s Law: $n_1\\sin i = n_2\\sin r$; Refractive index $n = \\frac{c}{v}$.',
      layer2: '• Sign Convention: $u$ is always negative; $f$ is negative for concave mirror/lens and positive for convex mirror/lens.' },
    { classLevel: 10, board: 'ALL', chapter: 'Human Eye & Colourful World', videoUrl: '',
      layer1: '1. Near point of normal eye $= 25\\text{ cm}$; Far point $= \\infty$.<br>2. Myopia (nearsightedness) $\\rightarrow$ Concave lens; Hypermetropia (farsightedness) $\\rightarrow$ Convex lens.',
      layer2: '• Blue color of sky and reddening of sun at sunrise/sunset are due to Rayleigh scattering ($I \\propto 1/\\lambda^4$).' },
    { classLevel: 10, board: 'ALL', chapter: 'Electricity', videoUrl: '',
      layer1: '1. $I = \\frac{Q}{t}$, $V = \\frac{W}{Q}$, Ohm’s Law: $V = IR$, $R = \\rho\\frac{l}{A}$.<br>2. Series: $R_s = \\sum R_i$ | Parallel: $\\frac{1}{R_p} = \\sum \\frac{1}{R_i}$.<br>3. Power: $P = VI = I^2R = \\frac{V^2}{R}$; Heat $H = I^2Rt$.',
      layer2: '• Stretching a wire to $n$ times its length increases its resistance to $n^2 R$.' },
    { classLevel: 10, board: 'ALL', chapter: 'Magnetic Effects of Current', videoUrl: '',
      layer1: '1. Right-Hand Thumb Rule gives magnetic field direction around a straight current-carrying conductor.<br>2. Force on current-carrying conductor in magnetic field: $F = BIl\\sin\\theta$ (Fleming’s Left-Hand Rule).',
      layer2: '• Inside a long current-carrying solenoid, the magnetic field is uniform and parallel to its axis ($B = \\mu_0 n I$).' },

    // CLASS 11 PHYSICS (7 Chapters)
       // ========================================================
    // CLASS 11 IIT-JEE & NEET PHYSICS — DEEP MASTERY MODULE
    // ========================================================
    { classLevel: 11, board: 'ALL', chapter: 'Units & Kinematics', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Dimensional Analysis & Error Propagation (JEE/NEET Guaranteed Question):</strong><br>
          • If $Z = \\frac{A^p B^q}{C^r}$, maximum fractional error: $$\\frac{\\Delta Z}{Z} = p\\frac{\\Delta A}{A} + q\\frac{\\Delta B}{B} + r\\frac{\\Delta C}{C}$$<br>
          • Vernier Callipers: $\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD}$; &nbsp;Screw Gauge: $\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total Circular Scale Divisions}}$.</p>
          <p><strong>2. Projectile Motion on Horizontal & Inclined Planes:</strong><br>
          • Time of flight $T = \\frac{2u\\sin\\theta}{g}$, Max Height $H = \\frac{u^2\\sin^2\\theta}{2g}$, Horizontal Range $R = \\frac{u^2\\sin 2\\theta}{g}$.<br>
          • Equation of Trajectory: $$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$$<br>
          • Range up an inclined plane of angle $\\beta$: $R = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\theta - \\beta) - \\sin\\beta]$.</p>
          <p><strong>3. River-Boat & Rain-Man Relative Velocity:</strong><br>
          • Shortest time to cross river of width $d$: $t_{\\min} = \\frac{d}{v_{br}}$ (swim perpendicular to bank).<br>
          • Shortest path (zero drift): $\\sin\\theta = \\frac{v_r}{v_{br}}$ upstream (possible only if $v_{br} > v_r$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Range-Height Ratio Shortcut:</strong> $\\frac{R}{H} = 4\\cot\\theta$ (at $\\theta = 45^\\circ$, $R = 4H$).</li>
          <li><strong>Free-Fall Distance Ratio:</strong> A body dropped from rest covers distances in successive equal time intervals in the ratio $1 : 3 : 5 : 7 \\dots$ (Galileo’s Law of Odd Numbers).</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Kinematics', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Calculus Form of 1D Motion (Variable Acceleration):</strong><br>
          • $v = \\frac{dx}{dt}$, &nbsp;$a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}$.<br>
          • Displacement $\\Delta x = \\int_{t_1}^{t_2} v\\,dt$; &nbsp;Distance $= \\int_{t_1}^{t_2} |v|\\,dt$ (split integral where $v = 0$!).</p>
          <p><strong>2. Uniform Circular Motion Kinematics:</strong><br>
          • Linear speed $v = \\omega r$; Centripetal acceleration $a_c = \\frac{v^2}{r} = \\omega^2 r$ (directed radially inward).<br>
          • Tangential acceleration $a_t = \\frac{dv}{dt} = \\alpha r$; Net acceleration $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Average Speed Shortcuts:</strong> Equal distances at $v_1, v_2 \\implies v_{\\text{avg}} = \\frac{2v_1v_2}{v_1+v_2}$ (Harmonic Mean); Equal times at $v_1, v_2 \\implies v_{\\text{avg}} = \\frac{v_1+v_2}{2}$ (Arithmetic Mean).</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Laws of Motion', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Connected Bodies, Pulleys & Constrained Motion:</strong><br>
          • Atwood Machine ($m_1 > m_2$): $a = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)g$, &nbsp;Tension $T = \\left(\\frac{2m_1m_2}{m_1 + m_2}\\right)g$.<br>
          • Virtual Work Constraint Method: $\\sum \\vec{T}\\cdot\\vec{a} = 0$ and $\\sum \\vec{T}\\cdot\\vec{v} = 0$ for ideal massless strings.</p>
          <p><strong>2. Friction & Angle of Repose:</strong><br>
          • Limiting static friction $f_{s,\\max} = \\mu_s N$; Kinetic friction $f_k = \\mu_k N$ ($\\mu_k < \\mu_s$).<br>
          • Angle of Friction $\\lambda$: $\\tan\\lambda = \\mu_s$; Angle of Repose $\\alpha = \\lambda = \\tan^{-1}(\\mu_s)$.</p>
          <p><strong>3. Banking of Roads with Friction:</strong><br>
          $$v_{\\max} = \\sqrt{Rg\\left(\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}\\right)}$$ (without friction, ideal banking speed $v = \\sqrt{Rg\\tan\\theta}$).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Spring Cut vs String Cut Trap:</strong> Tension in an inextensible string changes <em>instantaneously</em> when cut, whereas spring force $kx$ CANNOT change instantaneously!</li>
          <li><strong>Pseudo Force Rule:</strong> In a non-inertial frame accelerating at $\\vec{a}_0$, apply pseudo force $\\vec{F}_p = -m\\vec{a}_0$ opposite to frame acceleration.</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Work, Power & Energy', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Work-Energy Theorem & Conservative Forces:</strong><br>
          • $W_{\\text{conservative}} + W_{\\text{non-conservative}} + W_{\\text{external}} = \\Delta K$.<br>
          • For conservative forces: $F = -\\frac{dU}{dx}$; Stable equilibrium at $\\frac{dU}{dx} = 0$ and $\\frac{d^2U}{dx^2} > 0$.</p>
          <p><strong>2. Vertical Circular Motion (Critical Speeds for Mass on String of Length $L$):</strong><br>
          • Minimum speed at bottom to complete full circle: $v_{\\text{bottom}} = \\sqrt{5gL}$ (speed at top $= \\sqrt{gL}$, tension at top $= 0$).<br>
          • Speed to just reach horizontal level: $v_{\\text{bottom}} = \\sqrt{2gL}$.</p>
          <p><strong>3. Collisions in 1D & 2D:</strong><br>
          • Coefficient of restitution $e = \\frac{v_2 - v_1}{u_1 - u_2}$ ($e = 1$ elastic, $0 < e < 1$ inelastic, $e = 0$ perfectly inelastic).</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Bouncing Ball Shortcut:</strong> Dropped from height $h_0$ on floor with restitution $e$: height after $n$ bounces $h_n = e^{2n}h_0$; total distance covered $= h_0\\left(\\frac{1 + e^2}{1 - e^2}\\right)$.</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Rotational Motion', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Standard Moments of Inertia ($I = Mk^2$):</strong><br>
          • Ring / Hollow Cylinder: $MR^2$ ($k^2/R^2 = 1$) &nbsp;|&nbsp; Disc / Solid Cylinder: $\\frac{1}{2}MR^2$ ($k^2/R^2 = \\frac{1}{2}$)<br>
          • Hollow Sphere: $\\frac{2}{3}MR^2$ ($k^2/R^2 = \\frac{2}{3}$) &nbsp;|&nbsp; Solid Sphere: $\\frac{2}{5}MR^2$ ($k^2/R^2 = \\frac{2}{5}$)<br>
          • Uniform Rod of length $L$: $\\frac{1}{12}ML^2$ (about center), $\\frac{1}{3}ML^2$ (about one end).</p>
          <p><strong>2. Rolling Motion on an Inclined Plane (Angle $\\theta$):</strong><br>
          • Linear acceleration: $$a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$$<br>
          • Minimum friction coefficient for pure rolling: $$\\mu_{\\min} = \\frac{\\tan\\theta}{1 + R^2/k^2}$$<br>
          • Ratio of Rotational KE to Total KE: $\\frac{K_{\\text{rot}}}{K_{\\text{total}}} = \\frac{k^2/R^2}{1 + k^2/R^2}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Race Down an Incline Order:</strong> Solid Sphere ($k^2/R^2=0.4$) reaches first, followed by Disc ($0.5$), Hollow Sphere ($0.67$), and Ring ($1.0$)—independent of mass and radius!</li>
          <li><strong>Conservation of Angular Momentum:</strong> When net external torque $\\tau_{\\text{ext}} = 0$, $I_1\\omega_1 = I_2\\omega_2$.</li>
        </ul>
      `
    },
    { classLevel: 11, board: 'ALL', chapter: 'Gravitation', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Variation of Acceleration Due to Gravity ($g$):</strong><br>
          • At altitude $h$: $g_h = g\\left(1 + \\frac{h}{R}\\right)^{-2} \\approx g\\left(1 - \\frac{2h}{R}\\right)$ (for $h \\ll R$).<br>
          • At depth $d$: $g_d = g\\left(1 - \\frac{d}{R}\\right)$ (at center $d = R \\implies g = 0$).<br>
          • Due to Earth’s rotation at latitude $\\lambda$: $g\\prime = g - \\omega^2 R\\cos^2\\lambda$.</p>
          <p><strong>2. Gravitational Potential, Escape & Orbital Velocity:</strong><br>
          • Potential inside solid sphere ($r < R$): $V = -\\frac{GM}{2R^3}(3R^2 - r^2)$ (at center $V_c = \\frac{3}{2}V_{\\text{surface}}$).<br>
          • Escape velocity $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}$; Orbital velocity $v_o = \\sqrt{\\frac{GM}{r}}$; Total satellite energy $E = -\\frac{GMm}{2r} = -K = \\frac{U}{2}$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Binding Energy:</strong> Energy required to free an orbiting satellite from Earth’s gravity is $+\\frac{GMm}{2r}$ (magnitude of total mechanical energy).</li>
        </ul>
      `
    },
       { classLevel: 11, board: 'ALL', chapter: 'Thermodynamics', videoUrl: '',
      layer1: `
        <div class="space-y-3">
          <p><strong>1. Kinetic Theory & Degrees of Freedom ($f$):</strong><br>
          • Monoatomic ($\\text{He, Ne}$): $f = 3$, $C_V = \\frac{3}{2}R$, $C_P = \\frac{5}{2}R$, $\\gamma = \\frac{5}{3} = 1.67$.<br>
          • Diatomic ($\\text{O}_2, \\text{N}_2$): $f = 5$, $C_V = \\frac{5}{2}R$, $C_P = \\frac{7}{2}R$, $\\gamma = \\frac{7}{5} = 1.40$.<br>
          • $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} > v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}} > v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$.</p>
          <p><strong>2. Thermodynamic Processes & Work Done:</strong><br>
          • Isobaric ($P=\\text{const}$): $W = P\\Delta V = nR\\Delta T$.<br>
          • Isothermal ($T=\\text{const}$): $W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right)$, $\\Delta U = 0$.<br>
          • Adiabatic ($PV^\\gamma = \\text{const}$): $W = \\frac{P_1V_1 - P_2V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$, $\\Delta Q = 0$.</p>
        </div>
      `,
      layer2: `
        <ul class="list-disc pl-5 space-y-1.5">
          <li><strong>Slope Comparison on $P\\text{-}V$ Diagram:</strong> Adiabatic curve is always steeper than isothermal curve by a factor of $\\gamma$: $\\left(\\frac{dP}{dV}\\right)_{\\text{adiabatic}} = \\gamma \\left(\\frac{dP}{dV}\\right)_{\\text{isothermal}}$.</li>
        </ul>
      `
    },


    // CLASS 12 PHYSICS (8 Chapters)
    { classLevel: 12, board: 'ALL', chapter: 'Electrostatics', videoUrl: '',
      layer1: '1. Coulomb’s Law: $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1q_2|}{r^2}$; Gauss’s Law: $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$.<br>2. Capacitance: $C = \\frac{\\varepsilon_0 A}{d}$, Energy $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C}$.',
      layer2: '• Inside a conductor in electrostatic equilibrium, $E = 0$ and potential $V$ is constant everywhere.' },
    { classLevel: 12, board: 'ALL', chapter: 'Current Electricity', videoUrl: '',
      layer1: '1. $I = neAv_d$; Resistance $R = \\rho\\frac{l}{A}$; Wheatstone Balance: $\\frac{P}{Q} = \\frac{R}{S}$.<br>2. Kirchhoff’s Laws: $\\sum I = 0$ (Junction) and $\\sum \\Delta V = 0$ (Loop).',
      layer2: '• Terminal voltage $V = \\mathcal{E} - Ir$ during discharging and $V = \\mathcal{E} + Ir$ during charging.' },
    { classLevel: 12, board: 'ALL', chapter: 'Magnetism & EMI', videoUrl: '',
      layer1: '1. Biot-Savart Law: $d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\hat{r})}{r^2}$; Circular loop center $B = \\frac{\\mu_0 I}{2R}$.<br>2. Lorentz Force: $\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$; Faraday’s Law: $\\mathcal{E} = -\\frac{d\\Phi_B}{dt}$.',
      layer2: '• Magnetic force $q(\\vec{v}\\times\\vec{B})$ is always perpendicular to velocity $\\vec{v}$, so it does ZERO work and never changes speed.' },
    { classLevel: 12, board: 'ALL', chapter: 'Alternating Current', videoUrl: '',
      layer1: '1. $X_L = \\omega L = 2\\pi f L$, $X_C = \\frac{1}{\\omega C}$, Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$.<br>2. Average Power: $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$, Power Factor $\\cos\\phi = \\frac{R}{Z}$.',
      layer2: '• At LCR Resonance ($X_L = X_C$), impedance is minimum ($Z = R$), current is maximum, and resonant frequency $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$.' },
    { classLevel: 12, board: 'ALL', chapter: 'Ray & Wave Optics', videoUrl: '',
      layer1: '1. Lens Maker’s Formula: $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.<br>2. YDSE Fringe Width: $\\beta = \\frac{\\lambda D}{d}$; Malus’s Law: $I = I_0\\cos^2\\theta$.',
      layer2: '• Immersing a lens in a medium with $\\mu_{\\text{medium}} > \\mu_{\\text{lens}}$ reverses its nature (convex becomes diverging).' },
    { classLevel: 12, board: 'ALL', chapter: 'Optics', videoUrl: '',
      layer1: '1. Total Internal Reflection (TIR): Occurs when light travels from denser to rarer medium with $i > i_c$, where $\\sin i_c = \\frac{1}{\\mu}$.<br>2. Prism Minimum Deviation: $\\mu = \\frac{\\sin[(A + \\delta_m)/2]}{\\sin(A/2)}$.',
      layer2: '• Optical fibers and diamond brilliance work on Total Internal Reflection.' },
    { classLevel: 12, board: 'ALL', chapter: 'Modern Physics', videoUrl: '',
      layer1: '1. Einstein’s Photoelectric Equation: $K_{\\max} = h\\nu - \\phi_0 = eV_0$.<br>2. de Broglie Wavelength: $\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}$; Bohr Radius $r_n \\propto \\frac{n^2}{Z}$, Energy $E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}$.',
      layer2: '• Stopping potential $V_0$ depends on frequency $\\nu$ of incident light, NOT on light intensity.' },
    { classLevel: 12, board: 'ALL', chapter: 'Dual Nature & Atoms', videoUrl: '',
      layer1: '1. Work function $\\phi_0 = h\\nu_0 = \\frac{hc}{\\lambda_0}$ ($hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$).<br>2. Rydberg Formula: $\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$.',
      layer2: '• Lyman series lies in UV region; Balmer series lies in Visible region.' },
    { classLevel: 12, board: 'ALL', chapter: 'Semiconductors', videoUrl: '',
      layer1: '1. Intrinsic carrier concentration: $n_e n_h = n_i^2$.<br>2. Logic Gates: NAND ($Y = \\overline{A\\cdot B}$) and NOR ($Y = \\overline{A + B}$) are Universal Gates.',
      layer2: '• A Zener diode is always operated in reverse breakdown mode as a voltage regulator.' }
  ],

  questions: [
    // CLASS 8 PYQs
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Force and Pressure', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A force of $200\\text{ N}$ acts uniformly on an area of $0.5\\text{ m}^2$. Calculate the pressure exerted in Pascals.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '400', explanation: '$P = \\frac{F}{A} = \\frac{200}{0.5} = 400\\text{ Pa}$.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Friction', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Arrange static, sliding, and rolling friction in decreasing order of magnitude:', optionA: 'Static > Sliding > Rolling', optionB: 'Rolling > Sliding > Static', optionC: 'Sliding > Static > Rolling', optionD: 'Static > Rolling > Sliding', answer: 'A', explanation: 'Interlocking is strongest when surfaces are at rest (static) and weakest during rolling.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Sound', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A pendulum oscillates $40$ times in $4$ seconds. What is its frequency?', optionA: '10 Hz', optionB: '0.1 Hz', optionC: '40 Hz', optionD: '160 Hz', answer: 'A', explanation: '$f = \\frac{40}{4} = 10\\text{ Hz}$.' },
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Light', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Two plane mirrors are placed at an angle of $60^\\circ$ to each other. How many images of an object placed between them are formed?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '5', explanation: '$n = \\frac{360^\\circ}{60^\\circ} - 1 = 6 - 1 = 5$.' },

    // CLASS 9 PYQs
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A car accelerates uniformly from rest to $20\\text{ m/s}$ in $5\\text{ s}$. Find its acceleration in $\\text{m/s}^2$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '4', explanation: '$a = \\frac{20 - 0}{5} = 4\\text{ m/s}^2$.' },
    { classLevel: 9, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Force and Laws of Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the force (in Newtons) required to impart an acceleration of $3\\text{ m/s}^2$ to a mass of $12\\text{ kg}$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '36', explanation: '$F = ma = 12 \\times 3 = 36\\text{ N}$.' },
    { classLevel: 9, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Gravitation', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If the mass of an object on Earth is $60\\text{ kg}$, what is its mass on the Moon?', optionA: '60 kg', optionB: '10 kg', optionC: '6 kg', optionD: '0 kg', answer: 'A', explanation: 'Mass remains constant at $60\\text{ kg}$ everywhere.' },
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Work and Energy', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Calculate the kinetic energy (in Joules) of a $4\\text{ kg}$ object moving with a velocity of $5\\text{ m/s}$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '50', explanation: '$K = \\frac{1}{2}mv^2 = \\frac{1}{2}(4)(5^2) = 50\\text{ J}$.' },

    // CLASS 10 PYQs
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Light: Reflection & Refraction', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'An object is placed at $20\\text{ cm}$ in front of a convex lens of focal length $+10\\text{ cm}$. Where is the image formed?', optionA: '+20 cm (Real & Inverted)', optionB: '-20 cm (Virtual & Erect)', optionC: '+10 cm (At Focus)', optionD: 'At Infinity', answer: 'A', explanation: '$\\frac{1}{v} - \\frac{1}{-20} = \\frac{1}{10} \\implies v = +20\\text{ cm}$.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Human Eye & Colourful World', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which lens is used to correct Myopia (nearsightedness)?', optionA: 'Concave lens', optionB: 'Convex lens', optionC: 'Cylindrical lens', optionD: 'Bifocal lens', answer: 'A', explanation: 'A diverging (concave) lens brings the distant image back onto the retina.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Electricity', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Two resistors of $6\\,\\Omega$ and $3\\,\\Omega$ are connected in parallel. Find their equivalent resistance in Ohms.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '2', explanation: '$R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = 2\\,\\Omega$.' },
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Magnetic Effects of Current', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'The magnetic field inside a long straight solenoid carrying current:', optionA: 'Is the same at all points', optionB: 'Is zero', optionC: 'Decreases towards its ends sharply', optionD: 'Increases towards its ends', answer: 'A', explanation: 'Field lines inside a long solenoid are parallel and equidistant, representing a uniform field.' },

    // CLASS 11 PYQs
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Units & Kinematics', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A projectile is thrown with speed $u$ at $45^\\circ$ to the horizontal. What is the ratio of its horizontal range $R$ to maximum height $H$?', optionA: '4 : 1', optionB: '2 : 1', optionC: '1 : 4', optionD: '1 : 2', answer: 'A', explanation: '$R = u^2/g$ and $H = u^2/(4g) \\implies R:H = 4:1$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Kinematics', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A ball is thrown vertically upwards with velocity $30\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). Find the maximum height reached in meters.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '45', explanation: '$H = \\frac{u^2}{2g} = \\frac{900}{20} = 45\\text{ m}$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Laws of Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A $5\\text{ kg}$ block rests on a horizontal floor with $\\mu_s = 0.4$. If a horizontal force of $12\\text{ N}$ is applied ($g = 10\\text{ m/s}^2$), what is the friction force in Newtons?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '12', explanation: '$f_{s,\\max} = 0.4 \\times 50 = 20\\text{ N} > 12\\text{ N}$, so static friction $= 12\\text{ N}$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Work, Power & Energy', type: 'NUM', imageUrl: '', videoUrl: '', question: 'If the linear momentum of a body increases by $50\\%$, by what percentage does its kinetic energy increase?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '125', explanation: '$K \\propto p^2 \\implies K\\prime = (1.5)^2 K = 2.25 K$, a $125\\%$ increase.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Rotational Motion', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A solid sphere and a hollow cylinder of the same mass and radius roll down an inclined plane without slipping. Which reaches the bottom first?', optionA: 'Solid Sphere', optionB: 'Hollow Cylinder', optionC: 'Both reach together', optionD: 'Depends on angle', answer: 'A', explanation: '$a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$; solid sphere has smaller $k^2/R^2 = 2/5$.' },
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Gravitation', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If the radius of Earth shrinks by $2\\%$ with mass remaining constant, the acceleration due to gravity $g$ on the surface will:', optionA: 'Increase by 4%', optionB: 'Decrease by 4%', optionC: 'Increase by 2%', optionD: 'Decrease by 2%', answer: 'A', explanation: '$g = \\frac{GM}{R^2} \\implies \\frac{\\Delta g}{g} = -2\\frac{\\Delta R}{R} = +4\\%$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Thermodynamics', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A Carnot engine operates between $500\\text{ K}$ and $300\\text{ K}$. Find its percentage efficiency.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '40', explanation: '$\\eta = \\left(1 - \\frac{300}{500}\\right) \\times 100\\% = 40\\%$.' },

    // CLASS 12 PYQs
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Electrostatics', type: 'MSQ', imageUrl: '', videoUrl: '', question: 'For a uniformly charged conducting spherical shell of radius $R$ and charge $Q$, which statements are correct?', optionA: 'Electric field inside ($r < R$) is zero', optionB: 'Potential inside ($r < R$) is constant and equals $kQ/R$', optionC: 'Electric field just outside is $\\sigma / \\varepsilon_0$', optionD: 'Potential at the center is zero', answer: 'A,B,C', explanation: 'Inside a conducting shell $E = 0$, $V = kQ/R$ everywhere inside, and outside $E = \\sigma/\\varepsilon_0$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Current Electricity', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A cell of EMF $12\\text{ V}$ and internal resistance $1\\,\\Omega$ is connected to an external resistor of $5\\,\\Omega$. Find the terminal voltage in Volts.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '10', explanation: '$I = \\frac{12}{6} = 2\\text{ A} \\implies V = 12 - 2(1) = 10\\text{ V}$.' },
        { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Magnetism & EMI', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A proton enters a uniform magnetic field perpendicular to its velocity. Which physical quantity of the proton changes?', optionA: 'Momentum', optionB: 'Speed', optionC: 'Kinetic Energy', optionD: 'Mass', answer: 'A', explanation: 'Magnetic force changes direction continuously (changing momentum vector) while keeping speed and KE constant.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Alternating Current', type: 'NUM', imageUrl: '', videoUrl: '', question: 'In a series LCR circuit at resonance, $R = 20\\,\\Omega$, $X_L = 50\\,\\Omega$, and $X_C = 50\\,\\Omega$. Find the total impedance in Ohms.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '20', explanation: '$Z = \\sqrt{R^2 + (X_L - X_C)^2} = \\sqrt{20^2 + 0} = 20\\,\\Omega$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Ray & Wave Optics', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'In YDSE, if slit separation $d$ is halved and screen distance $D$ is doubled, the fringe width $\\beta$ becomes:', optionA: '4 times', optionB: '2 times', optionC: 'Half', optionD: 'Unchanged', answer: 'A', explanation: '$\\beta = \\frac{\\lambda D}{d} \\implies \\beta\\prime = 4\\beta$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Optics', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Find the critical angle (in degrees) for a medium of refractive index $\\mu = \\sqrt{2}$ placed in air.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '45', explanation: '$\\sin i_c = \\frac{1}{\\mu} = \\frac{1}{\\sqrt{2}} \\implies i_c = 45^\\circ$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Modern Physics', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Calculate the energy (in $\\text{eV}$) of a photon of wavelength $620\\text{ nm}$ (take $hc = 1240\\text{ eV}\\cdot\\text{nm}$).', optionA: '', optionB: '', optionC: '', optionD: '', answer: '2', explanation: '$E = \\frac{hc}{\\lambda} = \\frac{1240}{620} = 2\\text{ eV}$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Dual Nature & Atoms', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'Which spectral series of the hydrogen atom lies in the visible region?', optionA: 'Balmer series', optionB: 'Lyman series', optionC: 'Paschen series', optionD: 'Brackett series', answer: 'A', explanation: 'Transitions ending at $n_1 = 2$ (Balmer series) emit visible photons.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Semiconductors', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A Zener diode is primarily used as a:', optionA: 'Voltage regulator', optionB: 'Rectifier', optionC: 'Amplifier', optionD: 'Oscillator', answer: 'A', explanation: 'In reverse breakdown, voltage across a Zener diode remains nearly constant despite current variations.' }
  ]
};
