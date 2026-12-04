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
    { classLevel: 11, board: 'ALL', chapter: 'Units & Kinematics', videoUrl: '',
      layer1: '1. Projectile Motion: $T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, $R = \\frac{u^2\\sin 2\\theta}{g}$.<br>2. Centripetal Acceleration: $a_c = \\frac{v^2}{r} = \\omega^2 r$.',
      layer2: '• Range $R$ is identical for complementary angles $\\theta$ and $(90^\\circ - \\theta)$, and maximum at $\\theta = 45^\\circ$.' },
    { classLevel: 11, board: 'ALL', chapter: 'Kinematics', videoUrl: '',
      layer1: '1. Relative Velocity: $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$.<br>2. Distance covered in $n^{\\text{th}}$ second: $s_n = u + \\frac{a}{2}(2n - 1)$.',
      layer2: '• At the highest point of oblique projectile motion, vertical velocity $v_y = 0$, while horizontal velocity remains $u\\cos\\theta$.' },
    { classLevel: 11, board: 'ALL', chapter: 'Laws of Motion', videoUrl: '',
      layer1: '1. $\\vec{F}_{\\text{net}} = m\\vec{a}$; Impulse $J = \\int F\\,dt = \\Delta p$.<br>2. Limiting Static Friction: $f_{s,\\max} = \\mu_s N$; Angle of repose $\\tan\\theta = \\mu_s$.',
      layer2: '• Static friction is self-adjusting ($0 \\le f_s \\le \\mu_s N$)—only equals $\\mu_s N$ at the verge of sliding.' },
    { classLevel: 11, board: 'ALL', chapter: 'Work, Power & Energy', videoUrl: '',
      layer1: '1. Work-Energy Theorem: $W_{\\text{all forces}} = \\Delta K = K_f - K_i$.<br>2. Spring Potential Energy: $U_s = \\frac{1}{2}kx^2$; Coefficient of Restitution: $e = \\frac{v_2 - v_1}{u_1 - u_2}$.',
      layer2: '• In an elastic collision ($e = 1$), both momentum and kinetic energy are conserved; for equal masses, velocities exchange.' },
    { classLevel: 11, board: 'ALL', chapter: 'Rotational Motion', videoUrl: '',
      layer1: '1. Moment of Inertia: $I = \\sum m_i r_i^2$; Parallel Axis: $I = I_{cm} + Md^2$; Perpendicular Axis: $I_z = I_x + I_y$.<br>2. Rolling KE: $K = \\frac{1}{2}mv_{cm}^2\\left(1 + \\frac{k^2}{R^2}\\right)$; Angular Momentum $L = I\\omega$.',
      layer2: '• Static friction does zero net work during pure rolling on a stationary surface.' },
    { classLevel: 11, board: 'ALL', chapter: 'Gravitation', videoUrl: '',
      layer1: '1. Orbital Velocity: $v_o = \\sqrt{\\frac{GM}{r}}$; Escape Velocity: $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_o$.<br>2. Kepler’s Third Law: $T^2 \\propto r^3$.',
      layer2: '• Escape velocity ($11.2\\text{ km/s}$ on Earth) is completely independent of the mass and projection angle of the body.' },
    { classLevel: 11, board: 'ALL', chapter: 'Thermodynamics', videoUrl: '',
      layer1: '1. First Law: $\\Delta Q = \\Delta U + \\Delta W$, $\\Delta U = nC_V\\Delta T$.<br>2. Carnot Efficiency: $\\eta = 1 - \\frac{T_2}{T_1}$ (temperatures in Kelvin).',
      layer2: '• Isothermal ($\\Delta T = 0 \\implies \\Delta U = 0$); Adiabatic ($\\Delta Q = 0 \\implies \\Delta U = -\\Delta W$).' },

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
Part 2 of `physics-data.js` (PYQs Across Classes 8–12 — Paste right below Part 1):
```javascript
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
