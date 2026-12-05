// ============================================================================
// DETAILED NOTES & SOLVED EXAMPLES — CLASS 11 & 12 CHEMISTRY & BIOLOGY
// ============================================================================

window.CHEM_BIO_DETAILED_DB = [
  // ==================== CHEMISTRY (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Atomic Structure', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Quantum Address of an Electron):</strong></p>
        <p>Every electron in an atom has 4 quantum numbers—like a postal address: <strong>$n$</strong> (Shell/Floor), <strong>$l$</strong> (Subshell/Room: $s=0, p=1, d=2, f=3$), <strong>$m_l$</strong> (Orbital/Bed: $-l$ to $+l$), and <strong>$m_s$</strong> (Spin: $+\frac{1}{2}$ or $-\frac{1}{2}$).</p>
        <p><strong>2. Core Bohr & Quantum Formulas:</strong></p>
        <p>• <strong>Bohr Orbit Energy & Radius:</strong> $E_n = -13.6\,\frac{Z^2}{n^2}\text{ eV/atom}$, &nbsp; $r_n = 0.529\,\frac{n^2}{Z}\text{ \AA}$.<br>
        • <strong>Rydberg Spectral Formula:</strong> $\bar{\nu} = \frac{1}{\lambda} = R_H Z^2\left(\frac{1}{n_1^2} - \frac{1}{n_2^2}\right)$ ($R_H = 1.097 \times 10^7\text{ m}^{-1}$).<br>
        • <strong>Heisenberg Uncertainty Principle:</strong> $\Delta x \cdot \Delta p \ge \frac{h}{4\pi}$ &nbsp;|&nbsp; <strong>de Broglie:</strong> $\lambda = \frac{h}{mv}$.<br>
        • <strong>Nodes Formula:</strong> Radial nodes $= n - l - 1$; Angular nodes $= l$; Total nodes $= n - 1$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the number of radial nodes and angular nodes in a $4d$ orbital.</em><br>
        <strong>Step 1:</strong> For $4d$, principal quantum number $n = 4$ and azimuthal quantum number $l = 2$ ($d$-subshell).<br>
        <strong>Step 2:</strong> Radial nodes $= n - l - 1 = 4 - 2 - 1 = 1$; Angular nodes $= l = 2$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Half-Filled & Full-Filled Stability Exception:</strong> Chromium ($Z=24$) is $[Ar]\,3d^5 4s^1$ (NOT $3d^4 4s^2$) and Copper ($Z=29$) is $[Ar]\,3d^{10} 4s^1$ (NOT $3d^9 4s^2$) due to extra exchange energy and symmetry.</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Chemical Bonding', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (VSEPR Shape & Hybridization):</strong></p>
        <p>Electron pairs around a central atom repel each other and arrange themselves as far apart as possible. Lone pairs repel stronger than bond pairs ($\text{LP–LP} > \text{LP–BP} > \text{BP–BP}$), compressing bond angles.</p>
        <p><strong>2. Steric Number ($SN$) & Hybridization Table:</strong></p>
        <p>• $SN = \frac{1}{2}[V + M - C + A]$ ($V$ = valence $e^-$, $M$ = monovalent atoms, $C$ = cation charge, $A$ = anion charge).<br>
        • $SN = 2 \to sp$ (Linear, $180^\circ$) | $SN = 3 \to sp^2$ (Trigonal planar, $120^\circ$) | $SN = 4 \to sp^3$ (Tetrahedral, $109.5^\circ$).<br>
        • $SN = 5 \to sp^3d$ (Trigonal bipyramidal) | $SN = 6 \to sp^3d^2$ (Octahedral, $90^\circ$).<br>
        • <strong>Bond Order (MOT):</strong> $\text{BO} = \frac{N_b - N_a}{2}$. Higher Bond Order $\implies$ Higher Bond Energy & Shorter Bond Length.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Find the hybridization and geometry of $\text{SF}_4$.</em><br>
        <strong>Step 1:</strong> $SN = \frac{1}{2}[6 + 4 - 0 + 0] = 5 \implies sp^3d$ hybridization.<br>
        <strong>Step 2:</strong> With $4$ bond pairs and $1$ lone pair, shape is <strong>See-Saw</strong>.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>$\text{O}_2$ Paramagnetism Trap:</strong> By Molecular Orbital Theory, $\text{O}_2$ ($16\,e^-$) has $2$ unpaired electrons in $\pi^*2p$ orbitals, making it <strong>paramagnetic</strong> ($\text{BO} = 2$), whereas $\text{N}_2$ ($14\,e^-$) is diamagnetic ($\text{BO} = 3$).</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Thermodynamics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Spontaneity & Gibbs Free Energy):</strong></p>
        <p>A chemical reaction happens on its own (spontaneous) ONLY when <strong>$\Delta G = \Delta H - T\Delta S < 0$</strong>. At equilibrium, $\Delta G = 0$.</p>
        <p><strong>2. First Law, Enthalpy & Gibbs Equations:</strong></p>
        <p>• <strong>IUPAC First Law:</strong> $\Delta U = q + w$ ($w = -P_{\text{ext}}\Delta V$; isothermal reversible $w = -2.303\,nRT\log\frac{V_2}{V_1}$).<br>
        • <strong>Enthalpy–Internal Energy Link:</strong> $\Delta H = \Delta U + \Delta n_g RT$ ($\Delta n_g = \text{moles of gaseous products} - \text{gaseous reactants}$).<br>
        • <strong>Standard Gibbs & Equilibrium Constant:</strong> $\Delta G^\circ = -2.303\,RT\log K_{\text{eq}}$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: For $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, find $\Delta n_g$.</em><br>
        <strong>Step 1:</strong> Gaseous product moles $= 2$; Gaseous reactant moles $= 1 + 3 = 4$.<br>
        <strong>Step 2:</strong> $\Delta n_g = 2 - 4 = -2$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Chemistry vs Physics Work Sign Trap:</strong> In Chemistry (IUPAC), work done <strong>BY</strong> the system is <strong>negative</strong> ($w = -P\Delta V$), whereas in Physics it is positive!</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Solutions', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Colligative Properties):</strong></p>
        <p>Colligative properties depend ONLY on the <strong>number of solute particles</strong> dissolved, NOT their chemical identity. Adding a non-volatile solute lowers vapour pressure, raises boiling point, and lowers freezing point.</p>
        <p><strong>2. Raoult's Law & 4 Colligative Formulas (with van 't Hoff Factor $i$):</strong></p>
        <p>• <strong>Relative Lowering of VP:</strong> $\frac{P^\circ - P_s}{P^\circ} = i \cdot \chi_{\text{solute}}$.<br>
        • <strong>Elevation in Boiling Point:</strong> $\Delta T_b = i \cdot K_b \cdot m$ &nbsp;|&nbsp; <strong>Depression in Freezing Point:</strong> $\Delta T_f = i \cdot K_f \cdot m$.<br>
        • <strong>Osmotic Pressure:</strong> $\Pi = i \cdot C R T$ ($C$ = Molarity, $R = 0.0821\text{ L}\cdot\text{atm/mol}\cdot\text{K}$).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: What is the van 't Hoff factor ($i$) for completely dissociated $\text{Al}_2(\text{SO}_4)_3$ in water?</em><br>
        <strong>Step 1:</strong> $\text{Al}_2(\text{SO}_4)_3 \to 2\text{Al}^{3+} + 3\text{SO}_4^{2-}$.<br>
        <strong>Step 2:</strong> Total ions formed $= 2 + 3 = 5 \implies i = 5$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Highest Boiling Point / Lowest Freezing Point Shortcut:</strong> Compare $i \times m$ for each solution—the solution with the <strong>largest $i \times m$</strong> has the highest boiling point and lowest freezing point!</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Chemical Kinetics', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Reaction Speed & Half-Life):</strong></p>
        <p>Thermodynamics tells IF a reaction will occur; <strong>Chemical Kinetics</strong> tells HOW FAST it occurs and what path (mechanism) it takes.</p>
        <p><strong>2. Zero & First Order Rate Laws + Arrhenius Equation:</strong></p>
        <p>• <strong>Zero Order:</strong> $[R] = [R]_0 - kt$, &nbsp; Half-life $t_{1/2} = \frac{[R]_0}{2k}$ (proportional to initial concentration).<br>
        • <strong>First Order:</strong> $k = \frac{2.303}{t}\log\frac{[R]_0}{[R]}$, &nbsp; Half-life $t_{1/2} = \frac{0.693}{k}$ (<strong>independent</strong> of initial concentration!).<br>
        • <strong>Units of Rate Constant $k$:</strong> $(\text{mol L}^{-1})^{1-n}\text{s}^{-1}$ ($n$ = order).<br>
        • <strong>Arrhenius Equation:</strong> $k = A e^{-E_a / RT} \implies \log\frac{k_2}{k_1} = \frac{E_a}{2.303 R}\left(\frac{T_2 - T_1}{T_1 T_2}\right)$.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: A first-order reaction is $75\%$ complete in $40\text{ minutes}$. Find its half-life $t_{1/2}$.</em><br>
        <strong>Step 1:</strong> $75\%$ complete means $25\%$ ($\frac{1}{4} = \left(\frac{1}{2}\right)^2$) remains, which takes <strong>$2$ half-lives</strong>.<br>
        <strong>Step 2:</strong> $2 \times t_{1/2} = 40\text{ min} \implies t_{1/2} = 20\text{ minutes}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>First-Order Completion Shortcuts:</strong> $t_{75\%} = 2\,t_{50\%}$, &nbsp; $t_{87.5\%} = 3\,t_{50\%}$, &nbsp; $t_{99.9\%} \approx 10\,t_{50\%}$ (memorize this for instant JEE/NEET answers!).</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'GOC & Hydrocarbons', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Electron Shifts & Aromaticity):</strong></p>
        <p>Organic reactions happen because electron-rich centers (<strong>Nucleophiles</strong>, $\text{Nu}^-$) attack electron-poor centers (<strong>Electrophiles</strong>, $\text{E}^+$). Resonance and Hyperconjugation stabilize intermediates.</p>
        <p><strong>2. Stability Orders & Named Reactions (NEET/JEE Core):</strong></p>
        <p>• <strong>Carbocation & Free Radical Stability:</strong> $3^\circ > 2^\circ > 1^\circ > \text{CH}_3^+$ (stabilized by $+I$ and hyperconjugation).<br>
        • <strong>Carbanion Stability:</strong> $\text{CH}_3^- > 1^\circ > 2^\circ > 3^\circ$ (destabilized by $+I$).<br>
        • <strong>Hückel's Aromaticity Rule:</strong> Cyclic, planar, completely conjugated, with <strong>$(4n + 2)\pi$ electrons</strong> (e.g., Benzene $= 6\pi\,e^-$).<br>
        • <strong>Markovnikov's Rule:</strong> In addition of $\text{HBr}$ to unsymmetrical alkene, $\text{H}^+$ adds to the carbon with more hydrogens (via more stable carbocation). With peroxide (Kharasch effect, $\text{HBr}$ only), Anti-Markovnikov product forms.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Predict the major product when Propene ($\text{CH}_3\text{-CH=CH}_2$) reacts with $\text{HBr}$ in the absence of peroxide.</em><br>
        <strong>Step 1:</strong> $\text{H}^+$ adds to $\text{CH}_2$ to form the more stable $2^\circ$ carbocation $\text{CH}_3\text{-CH}^+\text{-CH}_3$.<br>
        <strong>Step 2:</strong> $\text{Br}^-$ attacks C-2 to yield <strong>2-Bromopropane</strong> (major product).</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Peroxide Effect Trap:</strong> Anti-Markovnikov addition in the presence of organic peroxide works <strong>ONLY with $\text{HBr}$</strong>—never with $\text{HCl}$ or $\text{HI}$!</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Aldehydes & Ketones', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Carbonyl Reactivity & Tests):</strong></p>
        <p>The $\text{C=O}$ group is polar ($\text{C}^{\delta+}=\text{O}^{\delta-}$), so nucleophiles attack the carbonyl carbon. <strong>Aldehydes are more reactive than Ketones</strong> due to less steric hindrance and weaker $+I$ effect.</p>
        <p><strong>2. Board & Competitive Named Reactions:</strong></p>
        <p>• <strong>Aldol Condensation:</strong> Aldehydes/ketones WITH at least one <strong>$\alpha$-Hydrogen</strong> + dilute $\text{NaOH} \to \beta$-hydroxy aldehyde/ketone $\xrightarrow{\Delta} \alpha,\beta$-unsaturated carbonyl.<br>
        • <strong>Cannizzaro Reaction:</strong> Aldehydes WITHOUT $\alpha$-Hydrogen ($\text{HCHO}$, $\text{C}_6\text{H}_5\text{CHO}$) + conc. $\text{NaOH} \to$ Alcohol + Carboxylic acid salt (disproportionation).<br>
        • <strong>Distinguishing Tests:</strong> <strong>Tollens' Test</strong> (silver mirror) and <strong>Fehling's Test</strong> (red-brown $\text{Cu}_2\text{O}$ ppt) are given by Aldehydes, NOT Ketones. <strong>Iodoform Test</strong> ($\text{I}_2 + \text{NaOH}$, yellow $\text{CHI}_3$ ppt) is given by $\text{CH}_3\text{CO}-$ and $\text{CH}_3\text{CH(OH)}-$ groups.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: How will you chemically distinguish between Propanal ($\text{CH}_3\text{CH}_2\text{CHO}$) and Propanone ($\text{CH}_3\text{COCH}_3$)?</em><br>
        <strong>Answer:</strong> Warm both with <strong>Tollens' reagent</strong>: Propanal forms a bright <strong>silver mirror</strong> on the test tube wall, while Propanone gives no reaction.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Fehling's Benzaldehyde Exception:</strong> Aromatic aldehydes like <strong>Benzaldehyde ($\text{C}_6\text{H}_5\text{CHO}$)</strong> give a positive <strong>Tollens' test</strong> but do <strong>NOT</strong> reduce Fehling's solution!</li>
      </ul>
    `
  },

  // ==================== BIOLOGY (CLASS 11 & 12) ====================
  {
    classLevel: 11, board: 'ALL', chapter: 'Plant Physiology', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Photosynthesis & Respiration Energy):</strong></p>
        <p>Plants capture sunlight in chloroplasts to build glucose (<strong>Photosynthesis</strong>), and all living cells break down glucose in mitochondria to release usable <strong>ATP</strong> (<strong>Cellular Respiration</strong>).</p>
        <p><strong>2. High-Yield NEET Cycles & ATP Balance:</strong></p>
        <p>• <strong>Light Reaction (Thylakoid):</strong> Splits water (photolysis, needs $\text{Mn}^{2+}$ & $\text{Cl}^-$), evolves $\text{O}_2$, produces $\text{ATP}$ & $\text{NADPH}$.<br>
        • <strong>Calvin Cycle / $C_3$ (Stroma):</strong> First stable product = <strong>3-PGA</strong> ($3\text{C}$); Primary $\text{CO}_2$ acceptor = <strong>RuBP</strong> ($5\text{C}$); Enzyme = RuBisCO. Needs $18\text{ ATP} + 12\text{ NADPH}$ per glucose.<br>
        • <strong>Hatch–Slack / $C_4$ (Kranz Anatomy, Maize/Sorghum):</strong> First product = <strong>OAA</strong> ($4\text{C}$); Primary acceptor = <strong>PEP</strong> ($3\text{C}$); zero photorespiration.<br>
        • <strong>Aerobic Respiration Net Yield:</strong> Glycolysis (Cytoplasm, $2\text{ ATP} + 2\text{ NADH}$) + Link Reaction + Krebs Cycle (Mitochondrial matrix) + ETS (Inner membrane) = <strong>$38\text{ ATP}$</strong> per glucose.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Why are $C_4$ plants more efficient than $C_3$ plants in hot tropical climates?</em><br>
        <strong>Answer:</strong> $C_4$ plants possess <strong>Kranz anatomy</strong> that concentrates $\text{CO}_2$ around RuBisCO in bundle sheath cells, completely preventing wasteful <strong>photorespiration</strong>.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Oxygen Source Trap:</strong> The $\text{O}_2$ released during photosynthesis comes from the <strong>photolysis of Water ($\text{H}_2\text{O}$)</strong>, NOT from $\text{CO}_2$ (proved using $^{18}\text{O}$ isotope).</li>
      </ul>
    `
  },
  {
    classLevel: 11, board: 'ALL', chapter: 'Human Physiology', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Cardiac Cycle, Breathing & Nerve Impulse):</strong></p>
        <p>Body systems coordinate via fast electrical signals (<strong>Neurons</strong>) and targeted chemical messengers (<strong>Hormones</strong>) while maintaining constant internal balance (homeostasis).</p>
        <p><strong>2. Must-Memorize NEET Numbers & Mechanisms:</strong></p>
        <p>• <strong>Respiratory Volumes:</strong> Tidal Volume ($\text{TV}$) $= 500\text{ mL}$; Vital Capacity ($\text{VC}$) $= \text{ERV} + \text{TV} + \text{IRV} \approx 4000\text{–}4600\text{ mL}$. $\text{O}_2$ transported mostly as Oxyhaemoglobin ($97\%$); $\text{CO}_2$ mostly as Bicarbonate $\text{HCO}_3^-$ ($70\%$).<br>
        • <strong>Cardiac Cycle ($0.8\text{ s}$ at $72\text{ bpm}$):</strong> Atrial systole ($0.1\text{ s}$), Ventricular systole ($0.3\text{ s}$), Joint diastole ($0.4\text{ s}$). Stroke volume $= 70\text{ mL} \implies$ Cardiac output $= 70 \times 72 \approx 5040\text{ mL/min}$.<br>
        • <strong>Heart Sounds:</strong> <strong>"Lub"</strong> = closure of Tricuspid & Bicuspid valves; <strong>"Dub"</strong> = closure of Semilunar valves.<br>
        • <strong>Resting Neuron Potential:</strong> $-70\text{ mV}$ (inside negative, maintained by $\text{Na}^+/\text{K}^+$ pump exporting $3\text{ Na}^+$ for $2\text{ K}^+$ imported).</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: Calculate the cardiac output of an athlete with heart rate $60\text{ beats/min}$ and stroke volume $90\text{ mL}$.</em><br>
        <strong>Step 1:</strong> $\text{Cardiac Output} = \text{Stroke Volume} \times \text{Heart Rate} = 90\text{ mL} \times 60/\text{min} = 5400\text{ mL/min} = 5.4\text{ L/min}$.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Pacemaker Trap:</strong> <strong>SA Node</strong> (Sino-atrial node in right upper corner of right atrium) generates $70\text{–}75$ action potentials/min and is the natural pacemaker of the heart.</li>
      </ul>
    `
  },
  {
    classLevel: 12, board: 'ALL', chapter: 'Biotechnology', videoUrl: '',
    layer1: `
      <div class="space-y-3">
        <p><strong>1. Simple Intuition (Cut, Paste & Copy DNA):</strong></p>
        <p>Genetic engineering works like a word processor: <strong>Restriction Endonucleases</strong> act as "molecular scissors" cutting DNA at palindromic sequences, <strong>DNA Ligase</strong> acts as "molecular glue", and <strong>PCR</strong> acts as a "photocopier" making billions of DNA copies.</p>
        <p><strong>2. Core Tools & Steps (NEET Direct Questions):</strong></p>
        <p>• <strong>First Restriction Enzyme:</strong> <em>Hind II</em>. <em>EcoRI</em> cuts between G and A in palindrome $5'\text{-GAATTC-}3'$ producing sticky ends.<br>
        • <strong>Gel Electrophoresis:</strong> Separates DNA fragments by size on Agarose gel; negatively charged DNA moves toward <strong>Anode ($+$)</strong> (smaller fragments move faster); stained with Ethidium Bromide + UV light.<br>
        • <strong>PCR 3 Steps:</strong> (1) <strong>Denaturation</strong> ($94^\circ\text{C}$), (2) <strong>Annealing</strong> of primers ($50\text{–}60^\circ\text{C}$), (3) <strong>Extension</strong> ($72^\circ\text{C}$) using thermostable <strong><em>Taq</em> polymerase</strong> (from <em>Thermus aquaticus</em>).<br>
        • <strong>Bt Cotton:</strong> <em>Bacillus thuringiensis</em> produces inactive protoxin (Cry1Ac, Cry2Ab) activated by alkaline pH of insect midgut.</p>
        <p><strong>3. Step-by-Step Solved Example:</strong><br>
        <em>Q: How many DNA molecules are produced after $5$ cycles of PCR starting from $1$ double-stranded DNA template?</em><br>
        <strong>Answer:</strong> After $n$ PCR cycles, copies $= 2^n = 2^5 = 32$ DNA molecules.</p>
      </div>
    `,
    layer2: `
      <ul class="list-disc pl-5 space-y-1.5">
        <li><strong>Vector Selection Trap:</strong> In plasmid <strong>pBR322</strong>, <em>ori</em> controls copy number, and antibiotic resistance genes ($amp^R$, $tet^R$) act as selectable markers (insertional inactivation of $\beta$-galactosidase turns colonies white instead of blue).</li>
      </ul>
    `
  }
];
