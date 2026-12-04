window.PHYSICS_DATA = {
  notes: [
    // CLASS 8 PHYSICS
    {
      classLevel: 8,
      board: 'ALL',
      chapter: 'Force and Pressure',
      videoUrl: '',
      layer1: '1. Pressure: $$P = \\frac{F}{A}$$ (SI Unit: Pascal, $1\\text{ Pa} = 1\\text{ N/m}^2$).<br>2. Liquid Pressure: $P = h\\rho g$ (increases with depth $h$).',
      layer2: '• Pressure depends on the area of contact: smaller area exerts greater pressure for the same force.<br>• Atmospheric pressure decreases as altitude increases.'
    },
    {
      classLevel: 8,
      board: 'ALL',
      chapter: 'Sound',
      videoUrl: '',
      layer1: '1. Frequency $f = \\frac{1}{T}$ (SI Unit: Hertz, $\\text{Hz}$).<br>2. Speed of Sound: $v = f\\lambda$ (approx. $343\\text{ m/s}$ in air at $20^\\circ\\text{C}$).',
      layer2: '• Loudness is proportional to $(\\text{Amplitude})^2$, whereas Pitch depends on Frequency.<br>• Audible range for humans: $20\\text{ Hz}$ to $20,000\\text{ Hz}$.'
    },

    // CLASS 9 PHYSICS
    {
      classLevel: 9,
      board: 'ALL',
      chapter: 'Motion',
      videoUrl: '',
      layer1: '1. Equations of Uniformly Accelerated Motion:<br>$$v = u + at$$<br>$$s = ut + \\frac{1}{2}at^2$$<br>$$v^2 - u^2 = 2as$$',
      layer2: '• Distance $\\ge |\\text{Displacement}|$. Equality holds only for straight-line motion without reversing direction.<br>• Slope of $v\\text{-}t$ graph gives acceleration; area under $v\\text{-}t$ graph gives displacement.'
    },
    {
      classLevel: 9,
      board: 'ALL',
      chapter: 'Gravitation',
      videoUrl: '',
      layer1: '1. Newton’s Law of Gravitation: $$F = \\frac{Gm_1m_2}{r^2}$$ ($G = 6.67 \\times 10^{-11}\\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$).<br>2. Acceleration due to gravity: $g = \\frac{GM}{R^2} \\approx 9.8\\text{ m/s}^2$.',
      layer2: '• Mass remains constant everywhere, whereas Weight ($W = mg$) becomes $1/6^{\\text{th}}$ on the Moon.'
    },

    // CLASS 10 PHYSICS
    {
      classLevel: 10,
      board: 'ALL',
      chapter: 'Light: Reflection & Refraction',
      videoUrl: '',
      layer1: '1. Mirror Formula: $$\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$$, Magnification $m = -\\frac{v}{u}$.<br>2. Lens Formula: $$\\frac{1}{f} = \\frac{1}{v} - \\frac{1}{u}$$, Power $P = \\frac{1}{f(\\text{in m})}$ (Dioptre, $\\text{D}$).<br>3. Snell’s Law: $n_1 \\sin i = n_2 \\sin r$.',
      layer2: '• Sign Convention Trap: Object distance $u$ is ALWAYS negative. Focal length $f$ is negative for concave mirror/lens and positive for convex mirror/lens.'
    },
    {
      classLevel: 10,
      board: 'ALL',
      chapter: 'Electricity',
      videoUrl: '',
      layer1: '1. Ohm’s Law: $V = IR$, Resistance $R = \\rho\\frac{l}{A}$.<br>2. Series: $R_s = R_1 + R_2 + \\dots$ | Parallel: $\\frac{1}{R_p} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots$<br>3. Joule’s Heating: $H = I^2Rt = VIt = \\frac{V^2}{R}t$.',
      layer2: '• When a wire is stretched to $n$ times its original length, its new resistance becomes $n^2R$ (since volume remains constant).'
    },

    // CLASS 11 PHYSICS
    {
      classLevel: 11,
      board: 'ALL',
      chapter: 'Units & Kinematics',
      videoUrl: '',
      layer1: '1. Projectile Motion ($u$ at angle $\\theta$):<br>Time of flight $T = \\frac{2u\\sin\\theta}{g}$, Max Height $H = \\frac{u^2\\sin^2\\theta}{2g}$, Range $R = \\frac{u^2\\sin 2\\theta}{g}$.',
      layer2: '• Range $R$ is identical for complementary angles $\\theta$ and $(90^\\circ - \\theta)$, and maximum at $\\theta = 45^\\circ$ ($R_{\\max} = u^2/g$).'
    },
    {
      classLevel: 11,
      board: 'ALL',
      chapter: 'Laws of Motion',
      videoUrl: '',
      layer1: '1. Newton’s Second Law: $\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}$.<br>2. Limiting Static Friction: $f_{s,\\max} = \\mu_s N$; Kinetic Friction: $f_k = \\mu_k N$.',
      layer2: '• Static friction is self-adjusting ($0 \\le f_s \\le \\mu_s N$)—never blindly set $f_s = \\mu_s N$ unless the body is on the verge of slipping!'
    },
    {
      classLevel: 11,
      board: 'ALL',
      chapter: 'Thermodynamics',
      videoUrl: '',
      layer1: '1. First Law: $\\Delta Q = \\Delta U + \\Delta W$, where $\\Delta U = nC_V\\Delta T$.<br>2. Mayer’s Relation: $C_P - C_V = R$; Adiabatic Process: $PV^\\gamma = \\text{constant}$.',
      layer2: '• In an isothermal process ($\\Delta T = 0$), $\\Delta U = 0$, so all heat supplied goes into work ($\\Delta Q = \\Delta W$).'
    },

    // CLASS 12 PHYSICS
    {
      classLevel: 12,
      board: 'ALL',
      chapter: 'Electrostatics',
      videoUrl: '',
      layer1: '1. Coulomb’s Law: $$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{|q_1q_2|}{r^2}$$ ($k = 9 \\times 10^9\\text{ N}\\cdot\\text{m}^2/\\text{C}^2$).<br>2. Gauss’s Law: $$\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}$$',
      layer2: '• Electric field inside a conductor in electrostatic equilibrium is always zero, and potential is constant throughout its volume.'
    },
    {
      classLevel: 12,
      board: 'ALL',
      chapter: 'Current Electricity',
      videoUrl: '',
      layer1: '1. Drift Velocity: $v_d = \\frac{eE}{m}\\tau$, Current $I = neAv_d$.<br>2. Wheatstone Bridge Balance Condition: $\\frac{P}{Q} = \\frac{R}{S}$.',
      layer2: '• Terminal voltage of a discharging cell is $V = \\mathcal{E} - Ir$, whereas during charging it is $V = \\mathcal{E} + Ir$.'
    },
    {
      classLevel: 12,
      board: 'ALL',
      chapter: 'Ray & Wave Optics',
      videoUrl: '',
      layer1: '1. Lens Maker’s Formula: $$\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$$<br>2. YDSE Fringe Width: $$\\beta = \\frac{\\lambda D}{d}$$',
      layer2: '• When a lens is immersed in a liquid of higher refractive index ($\\mu_{\\text{liquid}} > \\mu_{\\text{lens}}$), a converging lens behaves as a diverging lens!'
    }
  ],
  questions: [
    // CLASS 8
    { classLevel: 8, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Force and Pressure', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A force of $200\\text{ N}$ acts uniformly on an area of $0.5\\text{ m}^2$. Calculate the pressure exerted in Pascals.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '400', explanation: '$P = \\frac{F}{A} = \\frac{200}{0.5} = 400\\text{ Pa}$.' },
    { classLevel: 8, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Sound', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A pendulum oscillates $40$ times in $4$ seconds. What is its frequency?', optionA: '10 Hz', optionB: '0.1 Hz', optionC: '40 Hz', optionD: '160 Hz', answer: 'A', explanation: 'Frequency $f = \\frac{\\text{Number of oscillations}}{\\text{Time}} = \\frac{40}{4} = 10\\text{ Hz}$.' },

    // CLASS 9
    { classLevel: 9, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A car accelerates uniformly from rest to $20\\text{ m/s}$ in $5\\text{ s}$. Find its acceleration in $\\text{m/s}^2$.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '4', explanation: '$a = \\frac{v - u}{t} = \\frac{20 - 0}{5} = 4\\text{ m/s}^2$.' },
    { classLevel: 9, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Gravitation', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'If the mass of an object on Earth is $60\\text{ kg}$, what is its mass on the Moon?', optionA: '60 kg', optionB: '10 kg', optionC: '6 kg', optionD: '0 kg', answer: 'A', explanation: 'Mass is an intrinsic property of matter and remains $60\\text{ kg}$ everywhere (only weight becomes $1/6^{\\text{th}}$).' },

    // CLASS 10
    { classLevel: 10, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Light: Reflection & Refraction', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'An object is placed at $20\\text{ cm}$ in front of a convex lens of focal length $+10\\text{ cm}$. Where is the image formed?', optionA: '+20 cm (Real & Inverted)', optionB: '-20 cm (Virtual & Erect)', optionC: '+10 cm (At Focus)', optionD: 'At Infinity', answer: 'A', explanation: '$\\frac{1}{v} - \\frac{1}{-20} = \\frac{1}{10} \\implies \\frac{1}{v} = \\frac{1}{10} - \\frac{1}{20} = \\frac{1}{20} \\implies v = +20\\text{ cm}$.' },
    { classLevel: 10, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Electricity', type: 'NUM', imageUrl: '', videoUrl: '', question: 'Two resistors of $6\\,\\Omega$ and $3\\,\\Omega$ are connected in parallel. Find their equivalent resistance in Ohms.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '2', explanation: '$R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2} = \\frac{6 \\times 3}{6 + 3} = \\frac{18}{9} = 2\\,\\Omega$.' },

    // CLASS 11
    { classLevel: 11, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Units & Kinematics', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'A projectile is thrown with speed $u$ at $45^\\circ$ to the horizontal. What is the ratio of its horizontal range $R$ to maximum height $H$?', optionA: '4 : 1', optionB: '2 : 1', optionC: '1 : 4', optionD: '1 : 2', answer: 'A', explanation: '$R = \\frac{u^2 \\sin 90^\\circ}{g} = \\frac{u^2}{g}$, while $H = \\frac{u^2 \\sin^2 45^\\circ}{2g} = \\frac{u^2}{4g} \\implies \\frac{R}{H} = 4:1$.' },
    { classLevel: 11, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Laws of Motion', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A $5\\text{ kg}$ block rests on a horizontal floor with $\\mu_s = 0.4$. If a horizontal force of $12\\text{ N}$ is applied ($g = 10\\text{ m/s}^2$), what is the friction force in Newtons?', optionA: '', optionB: '', optionC: '', optionD: '', answer: '12', explanation: '$f_{s,\\max} = \\mu_s mg = 0.4 \\times 5 \\times 10 = 20\\text{ N}$. Since applied force ($12\\text{ N}$) $< f_{s,\\max}$, static friction equals $12\\text{ N}$.' },

    // CLASS 12
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Electrostatics', type: 'MSQ', imageUrl: '', videoUrl: '', question: 'For a uniformly charged conducting spherical shell of radius $R$ and charge $Q$, which statements are correct?', optionA: 'Electric field inside ($r < R$) is zero', optionB: 'Electric potential inside ($r < R$) is constant and equals $kQ/R$', optionC: 'Electric field just outside is $\\sigma / \\varepsilon_0$', optionD: 'Electric potential at the center is zero', answer: 'A,B,C', explanation: 'Inside a conducting shell $E = 0$, $V = kQ/R$ everywhere inside, and just outside $E = \\sigma/\\varepsilon_0$.' },
    { classLevel: 12, board: 'ALL', year: '2024', subject: 'Physics', chapter: 'Current Electricity', type: 'NUM', imageUrl: '', videoUrl: '', question: 'A cell of EMF $12\\text{ V}$ and internal resistance $1\\,\\Omega$ is connected to an external resistor of $5\\,\\Omega$. Find the terminal voltage in Volts.', optionA: '', optionB: '', optionC: '', optionD: '', answer: '10', explanation: 'Current $I = \\frac{12}{5 + 1} = 2\\text{ A}$. Terminal voltage $V = \\mathcal{E} - Ir = 12 - (2)(1) = 10\\text{ V}$.' },
    { classLevel: 12, board: 'ALL', year: '2025', subject: 'Physics', chapter: 'Ray & Wave Optics', type: 'MCQ', imageUrl: '', videoUrl: '', question: 'In Young’s Double Slit Experiment (YDSE), if the slit separation $d$ is halved and screen distance $D$ is doubled, the fringe width $\\beta$ becomes:', optionA: '4 times', optionB: '2 times', optionC: 'Half', optionD: 'Unchanged', answer: 'A', explanation: '$\\beta = \\frac{\\lambda D}{d} \\implies \\beta\\prime = \\frac{\\lambda (2D)}{d/2} = 4\\beta$.' }
  ]
};
