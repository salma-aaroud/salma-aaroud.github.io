// All content for the site. Wording follows Salma's own copy (main branch); every figure is hers.

export const PROFILE = {
  name: 'Salma Aaroud',
  role: 'Aeronautical Engineer',
  email: 'salma.aaroud@mail.polimi.it',
  linkedin: 'https://www.linkedin.com/in/salma-aaroud/',
  linkedinLabel: 'linkedin.com/in/salma-aaroud',
  location: 'Milan, Italy',
};

export type Metric = { id: 'val' | 'drag' | 'defects' | 'cofa' | 'disk' | 'mesh'; value: number; decimals?: number; prefix?: string; suffix: string; label: string; note: string };

export const METRICS: Metric[] = [
  { id: 'val', value: 0.11, decimals: 2, suffix: 'mm', label: 'Validation error', note: 'Shock position vs published supersonic-jet cases' },
  { id: 'drag', value: 4.7, decimals: 1, suffix: '%', label: 'Drag vs wind tunnel', note: 'URANS rear-wing set-up vs PoliMi test data' },
  { id: 'defects', value: 381, suffix: '', label: 'In-service defects', note: 'Reliability study: Pareto, MTBF, MTTR' },
  { id: 'cofa', value: 5, suffix: 'aircraft', label: 'CofA renewals', note: 'Royal Air Maroc · Sarah Airways' },
  { id: 'disk', value: 75, prefix: '+', suffix: '%', label: 'Mach disk growth', note: 'Axisymmetric MM jet, as non-ideality increases' },
  { id: 'mesh', value: 10, suffix: 'levels', label: 'Mesh adaptation', note: 'uhMesh grids refined with Darwin on an HPC cluster' },
];

export const THESIS = {
  title: 'Numerical Investigation of Planar and Axisymmetric Underexpanded Jets in Ideal and Non-Ideal Compressible Flows',
  short: 'Supersonic jets of a non-ideal fluid',
  kicker: 'MSc thesis · Politecnico di Milano · 2026',
  steps: [
    {
      k: '01',
      h: 'The question',
      p: 'When a fluid leaves a nozzle at higher pressure than its surroundings, it forms a chain of shock cells. What happens to that structure when the fluid is siloxane MM, a dense organic fluid used in ORC turbines, where ideal behaviour no longer holds? And how does it change from an axisymmetric to a planar nozzle?',
      npr: 3.2, gas: 'n2' as const,
    },
    {
      k: '02',
      h: 'The method',
      p: 'Planar and axisymmetric jets of nitrogen and MM, solved in SU2 with Euler and RANS (k–ω SST) and the Peng–Robinson equation of state. Meshes built with uhMesh and refined through ten levels of Darwin adaptation, run as batch jobs on an SGE/MPI cluster and post-processed in Python.',
      npr: 5.2, gas: 'n2' as const,
    },
    {
      k: '03',
      h: 'The check',
      p: 'Nothing counted until it was verified: grid convergence and domain independence studies first, then a match within 0.11 mm of published jet cases.',
      npr: 5.6, gas: 'n2' as const,
    },
    {
      k: '04',
      h: 'The finding',
      p: 'The planar first shock cell is 2.5 times longer than the axisymmetric one at a pressure ratio of 4, and 4.1 times longer at 12. In the axisymmetric MM jet, stronger non-ideality grows the Mach disk radius by 75%.',
      npr: 5.6, gas: 'mm' as const,
    },
  ],
  numbers: [
    ['0.11 mm', 'match to published jet cases'],
    ['2.5× → 4.1×', 'planar vs axisymmetric first shock cell length, N₂, as the pressure ratio rises from 4 to 12'],
    ['+75%', 'axisymmetric Mach disk radius of MM, as non-ideality increases'],
    ['10', 'levels of Darwin mesh adaptation'],
  ] as [string, string][],
};

export type Project = {
  id: string;
  /** card title */
  title: string;
  /** case-study dialog title, when different from the card */
  caseTitle?: string;
  kicker: string;
  cat: ('cfd' | 'exp' | 'ctrl' | 'ops' | 'cust')[];
  summary: string;
  /** extra line on the card */
  note?: string;
  /** fact strip at the top of the case study */
  facts: [string, string][];
  /** case-study sections: heading, text */
  sections: [string, string][];
  stat: [string, string];
  tools: string[];
  /** live, interactive card media instead of a picture */
  live?: 'drs' | 'panel';
  img?: string;
  imgAlt?: string;
  imgFit?: 'cover' | 'contain';
  cmap?: 'turbo' | 'coolwarm';
  gallery?: { src: string; alt: string; cap: string }[];
  skills: string[];
};

export const PROJECTS: Project[] = [
  {
    id: 'drs',
    live: 'drs',
    cmap: 'coolwarm',
    title: '2D DRS rear wing, from closed to open and back',
    caseTitle: '2D DRS rear wing',
    kicker: 'Motorsport aerodynamics · Unsteady RANS',
    cat: ['cfd'],
    summary: '24 mainplane and flap combinations with the DRS open, solved with Euler and unsteady RANS and checked against wind-tunnel drag.',
    note: 'This is the Mach-field video from our final presentation, recoloured for this site: the DRS closes, opens and closes again on a sliding mesh. Drag the slider to scrub through it.',
    facts: [['Team', '5 students'], ['Tools', 'SU2, Gmsh'], ['Cases', '24 configurations'], ['Result', 'drag within 4.7%']],
    sections: [
      ['Problem', 'How do mainplane and flap choices change the flow when the DRS opens?'],
      ['What I did', '24 mainplane and flap combinations with the DRS open, solved with Euler and unsteady RANS, with grid and time-step convergence checks. For the opening itself, a two-zone mesh in SU2: the flap zone rotates about its hinge while the mainplane zone stays fixed, so the flow is solved while the gap opens.'],
      ['Result', 'The RANS set-up matched the PoliMi wind-tunnel drag within 4.7%, which made the comparison between configurations meaningful.'],
      ['What I learned', 'Unsteady effects matter once the flap opens; a steady solution can hide them.'],
    ],
    stat: ['4.7%', 'drag error vs wind tunnel'],
    tools: ['SU2', 'Gmsh', 'URANS', 'Sliding mesh'],
    img: '/img/drs_mach.webp',
    imgAlt: 'Mach field around a rear wing with DRS open',
    gallery: [
      { src: '/img/drs_mach.webp', alt: 'Mach field around a rear wing with DRS open', cap: 'Mach number, DRS open' },
      { src: '/img/drs/d52.webp', alt: 'Mach field while the DRS flap moves on the sliding mesh', cap: 'Sliding mesh: the flap zone rotates about its hinge' },
    ],
    skills: ['cfd', 'su2', 'gmsh', 'aero', 'valid'],
  },
  {
    id: 'solar',
    cmap: 'turbo',
    title: 'Solar car aerodynamics, CFD to wind tunnel',
    kicker: 'External aerodynamics · Validation',
    cat: ['cfd', 'exp'],
    summary: 'Four World Solar Challenge designs compared with RANS CFD on 7–8.5 M-cell meshes, then tested on a 3D-printed model in the PoliMi wind tunnel.',
    facts: [['Team', '4 students'], ['Tools', 'OpenFOAM, SOLIDWORKS'], ['Mesh', '7–8.5 M cells'], ['Result', 'Cd 0.144 vs 0.163']],
    sections: [
      ['Problem', 'Four World Solar Challenge body designs had to be compared for drag, and the simulations had to be trusted before choosing one.'],
      ['What I did', 'I ran the grid convergence study on the RANS (k–ω SST) meshes of 7–8.5 million cells built with snappyHexMesh, and I prepared and hand-finished the 16 cm 3D-printed model for the PoliMi wind tunnel.'],
      ['Result', 'CFD gave Cd 0.144 against 0.163 measured on the force balance. Close to the ground the drag rose 2.4 times, and the wake vortex study explained where the drag came from.'],
      ['What I learned', 'A converged mesh is not the same as a validated result: the wind tunnel is what tells you how far to trust the numbers.'],
    ],
    stat: ['Cd 0.144 / 0.163', 'CFD vs wind tunnel'],
    tools: ['OpenFOAM', 'SOLIDWORKS', 'ParaView'],
    img: '/img/car_cp.webp',
    imgAlt: 'Pressure coefficient on a solar car body',
    gallery: [
      { src: '/img/car_cp.webp', alt: 'Pressure coefficient on a solar car', cap: 'Surface pressure coefficient, RANS' },
      { src: '/img/car_vortex.webp', alt: 'Vortex structures behind a solar car', cap: 'Wake vortex structures' },
      { src: '/img/car_tunnel.webp', alt: '3D-printed model on the wind-tunnel force balance', cap: 'The 16 cm model on the PoliMi force balance' },
    ],
    skills: ['cfd', 'openfoam', 'aero', 'cad', 'python', 'valid'],
  },
  {
    id: 'hs',
    live: 'panel',
    title: 'Airfoils near the ground, with my own panel code',
    kicker: 'Aerodynamics · Panel method',
    cat: ['cfd'],
    summary: 'A Hess–Smith panel method I wrote in MATLAB, with ground effect and tandem airfoils. The same method runs here: change the airfoil, the angle or the ground.',
    facts: [['Team', 'individual'], ['Tools', 'MATLAB'], ['Method', 'Hess–Smith'], ['Extras', 'ground, tandem']],
    sections: [
      ['Problem', 'Estimate pressure and lift on airfoils, alone, in tandem and close to the ground, quickly enough to compare many cases.'],
      ['What I did', 'A Hess–Smith panel code in MATLAB: constant-strength source panels plus a uniform vortex, closed with the Kutta condition. Ground effect is modelled with a mirror-image airfoil; tandem cases solve both airfoils together.'],
      ['On this page', 'The card runs the same method, rewritten in JavaScript: 100 panels, solved in a few milliseconds each time you move a slider.'],
    ],
    stat: ['Cl', 'computed live, in your browser'],
    tools: ['MATLAB', 'Potential flow', 'Ground effect'],
    skills: ['matlab', 'aero'],
  },
  {
    id: 'air',
    title: 'Airworthiness & reliability',
    kicker: 'Continuing airworthiness · Internships',
    cat: ['ops'],
    summary: 'Certificate of airworthiness renewals for five aircraft, FAA and EASA AD/SB studies, and a reliability analysis of 381 in-service defects.',
    facts: [['Where', 'Sarah Airways, Royal Air Maroc'], ['When', 'Dec 2022, Jan–Jul 2023'], ['Fleet', '5 aircraft'], ['Defects', '381 analysed']],
    sections: [
      ['Context', 'Airworthiness internships at Royal Air Maroc (rotation through propulsion, structures, landing gear and cost/procurement engineering of a Boeing fleet) and Sarah Airways, an operator of business jets in Casablanca.'],
      ['What I did', "Certificate of airworthiness renewal files for five aircraft; FAA and EASA Airworthiness Directive and Service Bulletin applicability studies; Kardex and document-expiry tracking; maintenance work packages from the manufacturers' manuals; spare-parts quotes and purchase orders."],
      ['Reliability study', 'With a fellow intern, 381 pilot-reported defects on three business jets classified by ATA chapter: Pareto analysis (landing gear and navigation about half of all defects), MTBF/MTTR, availability and downtime cost.'],
      ['What I learned', 'Regulation is a design constraint like any other: an aircraft is only useful if its paperwork says it can fly.'],
    ],
    stat: ['381', 'defects analysed'],
    tools: ['FAA / EASA ADs', 'Service bulletins', 'Excel'],
    skills: ['air'],
  },
  {
    id: 'drone',
    title: 'Robust drone control',
    kicker: 'Flight dynamics · Control',
    cat: ['ctrl'],
    summary: 'Lateral control of a multirotor by dynamic inversion and H∞ mixed sensitivity, with robustness checked over 1,000 Monte Carlo runs.',
    facts: [['Team', '3 students'], ['Tools', 'MATLAB, Simulink'], ['Method', 'NDI + H∞'], ['Checks', '1,000 Monte Carlo runs']],
    sections: [
      ['Problem', 'Control the lateral motion of a multirotor whose parameters are uncertain.'],
      ['What I did', 'Dynamic inversion for the inner loop and H∞ mixed-sensitivity design for robustness, in MATLAB and Simulink.'],
      ['Result', 'Robustness checked over 1,000 Monte Carlo runs with randomised parameters.'],
      ['What I learned', 'A controller is only as good as the uncertainty you test it against.'],
    ],
    stat: ['1,000', 'Monte Carlo runs'],
    tools: ['MATLAB', 'Simulink', 'Monte Carlo'],
    skills: ['matlab', 'stats'],
  },
  {
    id: 'b767',
    title: 'Preliminary structural design of a B767-300ER',
    kicker: 'Aircraft design · Aeroelasticity',
    cat: ['ops'],
    summary: 'An individual project in NeoCASS: the airframe sized against the CS-25 manoeuvres, then trim, modal and flutter analyses at three mass configurations, and the discrete-gust response of CS 25.341.',
    facts: [['Team', 'individual'], ['Tools', 'NeoCASS, MATLAB'], ['Rules', 'EASA CS-25'], ['Masses', 'MTOW, MZFW, OEW']],
    sections: [
      ['Problem', 'Size the primary structure of a wide-body twinjet from its public data and check that it is free from flutter.'],
      ['What I did', 'Built the aircraft model in AcBuilder (geometry, weight and balance, fuel system), sized the structure in GUESS against the 35 CS-25 sizing manoeuvres, then ran trim, modal and flutter analyses in SMARTCAD for the MTOW, MZFW and OEW configurations.'],
      ['Gusts', 'Discrete-gust response following CS 25.341, over a range of gust gradients and altitudes, looking at wing-root bending and torsion.'],
      ['Result', 'No flutter found in the dive condition for any of the three mass configurations.'],
    ],
    stat: ['35', 'CS-25 manoeuvres'],
    tools: ['NeoCASS', 'MATLAB', 'CS-25'],
    img: '/img/b767_stick.webp',
    imgAlt: 'NeoCASS stick model of a B767-300ER with structural nodes',
    imgFit: 'contain',
    skills: ['neocass', 'matlab'],
  },
  {
    id: 'cust',
    title: 'Customer support for international clients',
    kicker: 'Customer experience · 2021–2022',
    cat: ['cust'],
    summary: 'Remote customer support in English and French for companies in the Netherlands, Singapore, the USA and France, before moving to aircraft.',
    facts: [['When', '2021–2022'], ['Where', 'remote'], ['Clients', 'NL, SG, USA, FR'], ['Languages', 'English, French']],
    sections: [
      ['Context', 'Before the MSc, I worked remotely for international customer-experience companies, on accounts for clients based in four countries.'],
      ['Companies', '5CA (Netherlands), for a Singapore-based brand; 1840 & Company (USA); Intelcia, for a French client company.'],
      ['What I did', 'I was the first contact for customers and partners of these companies, in English and French: I helped them with their requests, solved problems or escalated them to the right team.'],
      ['Why it matters', 'Engineering work ends with a person who needs an answer. I am used to explaining technical things clearly to people who are not engineers.'],
    ],
    stat: ['4', 'countries of clients'],
    tools: ['Customer support', 'English', 'French'],
    skills: ['cust'],
  },
];

export const JOURNEY = [
  {
    code: 'NKG', when: '2017 – 2021', place: 'Nanjing, China',
    title: 'Engineering in a new language',
    text: 'BSc in Aeronautical Engineering at NUAA, taught in Chinese and English, with a full machine-design project and CNC workshop training.',
    wins: ['GPA 4.0 / 5', 'Aeroengines 96/100', 'Numerical analysis 96/100'],
  },
  {
    code: 'CMN', when: '2021 – 2023', place: 'Casablanca, Morocco',
    title: 'Customers, then real aircraft',
    text: 'Remote customer support for companies in the Netherlands, Singapore, the USA and France, then airworthiness internships at Royal Air Maroc and Sarah Airways: certificate of airworthiness renewals, FAA and EASA AD/SB applicability studies and a reliability analysis of in-service defects.',
    wins: ['5 aircraft CofA renewals', '381 defects analysed', 'FAA & EASA ADs / SBs', '4 countries of clients'],
  },
  {
    code: 'MIL', when: '2023 – 2026', place: 'Milan, Italy',
    title: 'Learning to see the flow',
    text: 'MSc in Aeronautical Engineering at Politecnico di Milano: CFD, compressible and multiphase flows, and a thesis on supersonic jets of non-ideal fluids.',
    wins: ['Multiphase flows 30/30', 'Thesis: non-ideal supersonic jets', 'Robust flight control'],
  },
  {
    code: 'NEXT', when: 'Now', place: 'Milan, Italy',
    title: 'My first full-time role',
    text: 'CFD and aerodynamics, propulsion and compressible flow, airworthiness and continuing-airworthiness engineering, or a technical customer-facing role.',
    wins: ['Open to work'],
  },
];

/** `hl` = which project skill a chip lights up, when it differs from its id. */
export const SKILLS: { id: string; name: string; where: string; now?: boolean; hl?: string }[] = [
  { id: 'su2', name: 'SU2', where: 'Thesis jets and the DRS rear wing', now: true },
  { id: 'cfd', name: 'CFD (RANS / URANS / Euler)', where: 'Thesis, DRS wing, solar cars', now: true },
  { id: 'uhmesh', name: 'uhMesh', where: 'Thesis: initial meshes of the jets', now: true, hl: 'cfd' },
  { id: 'darwin', name: 'Darwin', where: 'Thesis: ten levels of mesh adaptation', now: true, hl: 'cfd' },
  { id: 'gmsh', name: 'Gmsh', where: 'DRS rear-wing meshes', now: true },
  { id: 'python', name: 'Python', where: 'Thesis automation and post-processing', now: true },
  { id: 'hpc', name: 'Linux / HPC · Bash · MPI', where: 'Thesis batch runs on an SGE/MPI cluster', now: true },
  { id: 'paraview', name: 'ParaView', where: 'Solar car and thesis post-processing', now: true },
  { id: 'openfoam', name: 'OpenFOAM', where: 'Solar car aerodynamics' },
  { id: 'valid', name: 'Validation', where: '0.11 mm on jets, 4.7% on DRS drag, CFD vs wind tunnel on the solar car' },
  { id: 'aero', name: 'Aerodynamics', where: 'Solar cars, DRS wing, panel method' },
  { id: 'matlab', name: 'MATLAB / Simulink', where: 'Drone control, panel-method solver' },
  { id: 'stats', name: 'Monte Carlo', where: '1,000-run robustness check of the drone controller' },
  { id: 'cad', name: 'SOLIDWORKS · CATIA · AutoCAD', where: 'Solar car models, BSc machine-design project' },
  { id: 'air', name: 'Airworthiness (FAA / EASA)', where: 'Sarah Airways and Royal Air Maroc internships' },
  { id: 'comp', name: 'Compressible / non-ideal flow', where: 'Thesis: Peng–Robinson siloxane MM' },
  { id: 'cust', name: 'Customer support', where: 'Remote work for clients in the Netherlands, Singapore, the USA and France' },
  { id: 'neocass', name: 'NeoCASS', where: 'B767-300ER preliminary structural design' },
];

export const BRIEF: [string, string][] = [
  ['Who', 'Aeronautical engineer, MSc at Politecnico di Milano (December 2026), BSc at NUAA, China.'],
  ['CFD', 'Compressible and non-ideal flows with SU2 and OpenFOAM on HPC, validated against published cases (0.11 mm) and the wind tunnel (4.7%).'],
  ['Aircraft', 'Airworthiness internships: CofA renewals for five aircraft, FAA/EASA AD and SB studies, 381 in-service defects analysed.'],
  ['People', 'Remote customer support in 2021–2022, for companies in four countries.'],
  ['Languages', 'English, French and Arabic fluent, Italian B2.'],
  ['Looking for', 'A full-time role in CFD and aerodynamics, airworthiness, or a technical customer-facing role, based in Milan.'],
];

// Fit checker: regex → [skill, evidence]
export const HAVE: [RegExp, string, string][] = [
  [/\bcfd\b|computational fluid/i, 'CFD', 'Thesis, DRS wing, solar cars'],
  [/\bsu2\b/i, 'SU2', 'Thesis and DRS wing'],
  [/openfoam/i, 'OpenFOAM', 'Solar car study'],
  [/\brans\b|turbulen|k-?ω|k-?omega|\bsst\b/i, 'RANS / turbulence models', 'k–ω SST in thesis, DRS and solar car'],
  [/urans|unsteady|transient/i, 'Unsteady simulation', 'URANS in thesis and DRS'],
  [/\bmesh|meshing|\bgrid/i, 'Meshing', 'uhMesh, Gmsh, snappyHexMesh, Darwin adaptation'],
  [/python/i, 'Python', 'Thesis automation and post-processing'],
  [/matlab|simulink/i, 'MATLAB / Simulink', 'Drone control, panel solver'],
  [/linux|\bhpc\b|cluster|bash/i, 'Linux / HPC', 'Thesis batch jobs (SGE, MPI)'],
  [/paraview|post-?process/i, 'Post-processing', 'ParaView and Python'],
  [/aerodynam/i, 'Aerodynamics', 'Solar cars, DRS wing'],
  [/compressib|supersonic|transonic/i, 'Compressible flow', 'Thesis on supersonic jets'],
  [/thermodynam|thermo-?fluid|heat transfer|real gas/i, 'Thermo-fluid dynamics', 'Non-ideal fluid (Peng–Robinson) thesis work'],
  [/multiphase|two-phase|free surface/i, 'Multiphase flows', 'Course grade 30/30'],
  [/wind tunnel|validat|experiment/i, 'Validation and testing', 'Wind tunnel and published data'],
  [/airworthiness/i, 'Airworthiness', 'Sarah Airways, Royal Air Maroc'],
  [/airworthiness directive|service bulletin/i, 'ADs and SBs', 'FAA and EASA AD/SB applicability, compliance records'],
  [/maintenance/i, 'Maintenance engineering', 'Work packages, records, reliability'],
  [/reliab|mtbf|mttr/i, 'Reliability', '381-defect study: Pareto, MTBF, MTTR'],
  [/technical document|manuals?\b|publications|technical report/i, 'Technical documentation', 'Manuals, AD/SB studies, reports'],
  [/customer|client/i, 'Customer support', 'Remote, 2021–2022: Netherlands, Singapore, USA, France'],
  [/\bsales\b|commercial/i, 'Customer contact', 'Remote customer support for clients in four countries (2021–2022); SpeedySails start-up pitch'],
  [/solidworks|\bcad\b|catia|autocad|drawing/i, 'CAD and drawings', 'SOLIDWORKS, AutoCAD, CATIA (basic)'],
  [/excel|office|powerpoint/i, 'Microsoft Office', 'Reports, reliability analysis'],
  [/monte carlo|statistic|uncertaint/i, 'Monte Carlo / statistics', 'Drone robustness study'],
  [/optimi[sz]|operations research/i, 'Optimisation', 'Operations Research 29/30'],
  [/english/i, 'English', 'Fluent'],
  [/french/i, 'French', 'Fluent'],
  [/italian/i, 'Italian', 'B2'],
  [/arabic/i, 'Arabic', 'Fluent'],
  [/spanish/i, 'Spanish', 'Intermediate'],
];

export const GAPS: [RegExp, string][] = [
  [/ansys|fluent\b(?!\s+(english|italian|french))/i, 'ANSYS Fluent'],
  [/star-?ccm/i, 'STAR-CCM+'],
  [/abaqus/i, 'Abaqus'],
  [/nastran|patran/i, 'Nastran'],
  [/c\+\+/i, 'C++'],
  [/\bjava\b/i, 'Java'],
  [/\bsap\b/i, 'SAP'],
  [/\bplc\b|tia portal|wincc/i, 'PLC programming'],
  [/ls-?dyna/i, 'LS-DYNA'],
  [/simcenter|amesim/i, 'Simcenter / Amesim'],
  [/machine learning|neural/i, 'Machine learning'],
  [/part[- ]?145|part[- ]?m\b|part[- ]?66|\bcamo\b/i, 'EASA Part-M / 145 / CAMO'],
];

export const FIT_EXAMPLE =
  'CFD Engineer – Aerospace. Requirements: MSc in Aerospace Engineering; experience with CFD (RANS, URANS), meshing and post-processing; knowledge of compressible flows and thermodynamics; Python scripting on Linux/HPC clusters; ANSYS or STAR-CCM+ is a plus; validation against wind-tunnel tests; English required, Italian appreciated.';

export const MAIL_SUBJECT = 'Opportunity at [company]';

export const DRAFTS: Record<string, [string, string]> = {
  job: ['An engineering role', "Hello Salma,\nI'm [name] from [company]. We have an opening for a [role] in [city] and your profile caught our attention. Could you send us your CV?\nBest regards,"],
  cust: ['A technical customer role', "Hello Salma,\nI'm [name] from [company]. We are looking for a technical customer-facing engineer ([role]) and your mix of engineering and customer experience caught our attention. Could we schedule a call?\nBest regards,"],
  talk: ['A first call about my team', "Hello Salma,\nI'm [name], [role] at [company]. I'd be happy to have a short call about our team and how you could fit in. When would suit you?\nBest regards,"],
  cv: ['Please send me your CV', "Hello Salma,\nCould you send me your CV for the [role] position at [company]?\nThank you,"],
  thesis: ['Your thesis or data', "Hello Salma,\nI'm [name] from [company]. I'd like to read your thesis on underexpanded non-ideal jets. Could you send it, or walk me through it?\nBest regards,"],
};
