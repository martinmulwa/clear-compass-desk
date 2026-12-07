export type ServiceCategory =
  | 'All'
  | 'Proposals'
  | 'Data & Analysis'
  | 'Thesis & Lectures'
  | 'Web SME';

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  kes: number | null;
  customLabel?: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  featured?: boolean;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  detail: string;
  institution: string;
}

export interface OutcomeItem {
  id: string;
  programme: string;
  outcome: string;
  status: 'Approved' | 'Concept approved' | 'Live';
  category: 'Approved' | 'Concept approved' | 'Live';
  discipline: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  milestone: string;
}

export interface PublicationItem {
  id: string;
  index: string;
  title: string;
  citation: string;
  apaCitation: string;
  year: string;
  kind: string;
  venue: string;
  externalLabel: string;
  externalUrl: string;
  doi?: string;
  isInProgress?: boolean;
}

export interface LandmarkPoint {
  id: string;
  name: string;
  subtitle: string;
  lat: number;
  lng: number;
}

export const USD_RATE = 129;

export const PRACTICE_INFO = {
  brand: 'Clear Compass Desk',
  founder: 'Lucas Ruwah',
  credentialsLine:
    'BSN, MPH Candidate · Published Author · Research Consultant · OSF Researcher · TVET Certified Trainer and Assessor',
  location: 'Parklands, Nairobi',
  whatsappDisplay: '+254 724 414 166',
  whatsappRaw: '+254724414166',
  airtelDisplay: '+254 733 462 550',
  airtelRaw: '+254733462550',
  mpesaDisplay: '+254 724 414 166',
  mpesaLabel: 'M-Pesa / Pochi la Biashara',
  emailPrimary: 'hello.clearcompassdesk@gmail.com',
  emailAlt: 'ruwlucas@gmail.com',
  hours: '8am–9pm EAT daily',
  replyTime: '~10 min',
  projectsCompleted: '50+',
  coordinatesText: '-1.2614° S, 36.8172° E',
  coordinatesLat: -1.2614,
  coordinatesLng: 36.8172,
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=-1.2614,36.8172',
  googleMapsPlaceUrl:
    'https://www.google.com/maps/search/?api=1&query=Parklands%2C+Nairobi',
};

export const COVERAGE_AREAS = [
  'Nairobi',
  'Parklands',
  'Kilimani',
  'Dagoretti',
  'Thika',
  'Juja',
  'Kajiado',
  'Rongai',
];

export const LEDGER_METRICS = [
  {
    label: 'Projects Delivered',
    value: '50+',
    note: 'Proposals, theses & SME sites',
  },
  {
    label: 'WhatsApp Response',
    value: '~10 min',
    note: '8am–9pm EAT daily',
  },
  {
    label: 'Peer-Reviewed Works',
    value: '2 Articles',
    note: 'Plus 2026 Symposium review',
  },
  {
    label: 'Open Science Practice',
    value: 'OSF Protocol',
    note: 'Ethics cleared & registered',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Discovery Brief',
    detail: 'Share your topic, university guidelines, or business goals during a free 15-minute consultation.',
  },
  {
    step: '02',
    title: 'Scope & Honest Quote',
    detail: 'Receive a transparent KES or USD quote aligned to complexity and agreed milestone dates.',
  },
  {
    step: '03',
    title: 'Methodical Execution',
    detail: 'Collaborative drafting, Kobo instrument design, or SPSS/R modelling grounded in published rigour.',
  },
  {
    step: '04',
    title: 'Panel-Ready Delivery',
    detail: 'Supervisor-ready outputs checked against institutional rubrics, with revisions through approval.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'full-proposal',
    code: '01',
    name: 'Full Research Proposal Writing',
    category: 'Proposals',
    kes: 22000,
    summary: 'End-to-end proposal: topic refinement, literature synthesis, and methodology ready for panel approval.',
    deliverables: [
      'Chapters 1–3 structured to your university or ethics board template',
      'Sample size calculation, sampling strategy, and ethical considerations',
      'Aligned data collection tools and reference list (APA / Harvard / Vancouver)',
    ],
    turnaround: '7–14 days',
    featured: true,
  },
  {
    id: 'data-analysis',
    code: '02',
    name: 'Data Analysis (SPSS / R)',
    category: 'Data & Analysis',
    kes: 15000,
    summary: 'Descriptives, inferential tests, regression modelling, and clear academic interpretation of results.',
    deliverables: [
      'Data cleaning, coding verification, and assumption diagnostics',
      'Descriptive tables, chi-square, t-tests, ANOVA, or multivariable regression',
      'Publication-grade tables and plain-language Chapter 4 interpretation',
    ],
    turnaround: '3–6 days',
    featured: true,
  },
  {
    id: 'single-chapter',
    code: '03',
    name: 'Single Proposal Chapter',
    category: 'Proposals',
    kes: 6000,
    summary: 'One chapter done right: introduction and problem statement, literature review, or methodology.',
    deliverables: [
      'Targeted gap framing or thematic literature synthesis from peer-reviewed sources',
      'Supervisor comment integration and citation formatting',
    ],
    turnaround: '3–5 days',
  },
  {
    id: 'concept-development',
    code: '04',
    name: 'Research Concept Development',
    category: 'Proposals',
    kes: 2000,
    summary: 'Sharpen your idea into a fundable or department-ready concept: problem, objectives, and scope.',
    deliverables: [
      '2–4 page structured concept note with measurable objectives',
      'Justification of study design and initial key literature anchors',
    ],
    turnaround: '24–48 hours',
  },
  {
    id: 'kobo-tool',
    code: '05',
    name: 'Kobo Tool Development',
    category: 'Data & Analysis',
    kes: 3000,
    summary: 'Mobile-ready digital questionnaires built, validated, and tested in KoboToolbox.',
    deliverables: [
      'Skip logic, validation constraints, and multilingual labels if required',
      'XLSForm export and pilot-test deployment checklist',
    ],
    turnaround: '2–3 days',
  },
  {
    id: 'data-collection',
    code: '06',
    name: 'Data Collection',
    category: 'Data & Analysis',
    kes: 7000,
    summary: 'Field-ready enumeration with ethical, reliable fieldwork coordination across Kenya.',
    deliverables: [
      'Enumerator briefing, consent protocol adherence, and daily quality audits',
      'Progress tracking across Nairobi, Thika, Juja, Kajiado, and surrounding regions',
    ],
    turnaround: 'Quoted by sample size',
  },
  {
    id: 'data-entry',
    code: '07',
    name: 'Data Entry',
    category: 'Data & Analysis',
    kes: 5000,
    summary: 'Clean, structured entry from paper questionnaires into Excel, SPSS, or your preferred format.',
    deliverables: [
      'Variable codebook setup and range checks to eliminate entry drift',
      'Exported .sav / .xlsx / .csv datasets ready for statistical testing',
    ],
    turnaround: '2–4 days',
  },
  {
    id: 'thesis-tiers',
    code: '08',
    name: 'Thesis / Dissertation Tiers',
    category: 'Thesis & Lectures',
    kes: null,
    customLabel: 'Custom packages',
    summary: 'Master’s and PhD advisory across single chapters, ethics revisions, or full-project guidance.',
    deliverables: [
      'End-to-end milestone planning from concept paper to external examiner defence',
      'Line-by-line methodology defence prep and viva rehearsal notes',
    ],
    turnaround: 'Milestone-based',
  },
  {
    id: 'online-lecture',
    code: '09',
    name: 'Online Lecture: Research in Nursing and Community Health',
    category: 'Thesis & Lectures',
    kes: null,
    customLabel: 'Flexible charges',
    summary: 'Live online lectures and small-group tutorials on research methods in nursing and community health.',
    deliverables: [
      'Custom slide deck and worked clinical or public health examples',
      'Interactive Q&A via Zoom or Google Meet for cohorts or individuals',
    ],
    turnaround: 'Scheduled per session',
  },
  {
    id: 'sme-websites',
    code: '10',
    name: 'Website Development for SMEs',
    category: 'Web SME',
    kes: null,
    customLabel: 'Quoted per project',
    summary: 'Fully functional business websites, designed and shipped for small and medium enterprises.',
    deliverables: [
      'Responsive mobile-first design with direct WhatsApp lead capture',
      'Custom domain setup, clean SEO structure, and launch handover',
    ],
    turnaround: '7–14 days',
  },
];

export const INTERNATIONAL_RATES = [
  { label: 'Full research proposal', price: '$50 USD' },
  { label: 'Thesis & dissertation help', price: '$20 USD / chapter' },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'mph-bsn',
    title: 'MPH Candidate / BSN',
    detail: 'Master of Public Health candidate with a Bachelor of Science in Nursing foundation in clinical and community health methods.',
    institution: 'Pwani University · Baraton University',
  },
  {
    id: 'published',
    title: '2 Published Research Articles',
    detail: 'Co-authored, peer-reviewed studies examining institutional safety and public health mitigation in Kenyan medical training colleges.',
    institution: 'IJSRP · Journal of Education and Practice',
  },
  {
    id: 'symposium',
    title: 'Symposium Speaker (2026)',
    detail: 'Presented a scoping review on leveraging AI in nursing education at The Nairobi Hospital Nursing Symposium.',
    institution: 'The Nairobi Hospital, 2026',
  },
  {
    id: 'osf-tvet',
    title: 'OSF Researcher & TVET Certified',
    detail: 'Maintains an OSF-registered MPH protocol with ethics approval, paired with TVET certification as a Trainer and Assessor.',
    institution: 'Open Science Framework · TVET Kenya',
  },
];

export const OUTCOMES: OutcomeItem[] = [
  {
    id: 'out-1',
    programme: 'Masters in Nursing Education',
    outcome: 'Two full research proposals approved by faculty panels for primary data collection.',
    status: 'Approved',
    category: 'Approved',
    discipline: 'Nursing & Clinical Education',
  },
  {
    id: 'out-2',
    programme: 'Master of Public Health (MPH)',
    outcome: 'Full epidemiological proposal defended and cleared for field data collection.',
    status: 'Approved',
    category: 'Approved',
    discipline: 'Public Health',
  },
  {
    id: 'out-3',
    programme: 'Masters in Bioethics',
    outcome: 'One postgraduate bioethics proposal approved for institutional data collection.',
    status: 'Approved',
    category: 'Approved',
    discipline: 'Bioethics & Governance',
  },
  {
    id: 'out-4',
    programme: 'PhD, MPH Maternal and Child Health',
    outcome: 'Doctoral-level concept paper structured and approved at departmental review.',
    status: 'Concept approved',
    category: 'Concept approved',
    discipline: 'Maternal & Child Health',
  },
  {
    id: 'out-5',
    programme: 'Client SME Website',
    outcome: 'One fully functional commercial website designed, built, and shipped into production.',
    status: 'Live',
    category: 'Live',
    discipline: 'SME Web Development',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      'Lucas reworked my proposal end-to-end. It sailed through the panel on the first sitting, and only needed minor edits.',
    name: 'Jane W.',
    role: 'MSc Nursing Education',
    milestone: 'Approved on first sitting',
  },
  {
    id: 't-2',
    quote:
      'The Kobo tool and SPSS analysis were spotless. My supervisor specifically praised the methodology chapter.',
    name: 'Brian O.',
    role: 'MPH Candidate',
    milestone: 'Cleared for data collection',
  },
  {
    id: 't-3',
    quote:
      'Honest pricing, fast replies on WhatsApp, and zero shortcuts. He guided me, he didn’t just paste.',
    name: 'Achieng’ M.',
    role: 'Bioethics Masters',
    milestone: 'Proposal approved',
  },
  {
    id: 't-4',
    quote:
      'He sharpened my problem statement until the gap was undeniable. The concept paper got the green light.',
    name: 'Daniel K.',
    role: 'PhD Candidate, MCH',
    milestone: 'PhD concept approved',
  },
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'pub-1',
    index: '[1]',
    title:
      'Leveraging AI in Nursing Education: Mapping the Landscape, Tools, and Future Directions to Persuade Stakeholder Buy-In',
    citation:
      'Ruwah, L. K. (2026). Scoping review, presented at The Nairobi Hospital Nursing Symposium, 2026.',
    apaCitation:
      'Ruwah, L. K. (2026). Leveraging AI in Nursing Education: Mapping the Landscape, Tools, and Future Directions to Persuade Stakeholder Buy-In. Scoping review presented at The Nairobi Hospital Nursing Symposium, Nairobi, Kenya.',
    year: '2026',
    kind: 'Scoping review',
    venue: 'Nairobi Hospital Symposium 2026',
    externalLabel: 'Open Science Framework',
    externalUrl: 'https://osf.io/',
  },
  {
    id: 'pub-2',
    index: '[2]',
    title:
      'College conversion into Quarantine Centre: Parents’ perception on COVID-19 mitigation measures at Kenya Medical Training College, Mombasa',
    citation:
      'Ruwah, L. K. et al. International Journal of Science and Research Publications. Co-authored, peer-reviewed (2020–2021).',
    apaCitation:
      'Ruwah, L. K., et al. (2021). College conversion into Quarantine Centre: Parents’ perception on COVID-19 mitigation measures at Kenya Medical Training College, Mombasa. International Journal of Science and Research Publications.',
    year: '2020–2021',
    kind: 'Peer-reviewed article',
    venue: 'Academia.edu',
    externalLabel: 'View on Academia.edu',
    externalUrl: 'https://www.academia.edu/',
  },
  {
    id: 'pub-3',
    index: '[3]',
    title:
      'College conversion into Quarantine Centre: Students’ perception on safety at Kenya Medical Training College, Mombasa',
    citation:
      'Ruwah, L. K. et al. Journal of Education and Practice. Co-authored, peer-reviewed (2020–2021).',
    apaCitation:
      'Ruwah, L. K., et al. (2021). College conversion into Quarantine Centre: Students’ perception on safety at Kenya Medical Training College, Mombasa. Journal of Education and Practice.',
    year: '2020–2021',
    kind: 'Peer-reviewed article',
    venue: 'Scite.ai',
    externalLabel: 'Check on Scite.ai',
    externalUrl: 'https://scite.ai/',
  },
  {
    id: 'pub-4',
    index: '[4]',
    title: 'MPH Thesis: protocol defended, ethics approval obtained',
    citation:
      'Ready for primary data collection. OSF-registered protocol with an assigned DOI.',
    apaCitation:
      'Ruwah, L. K. (2026). Master of Public Health Thesis Protocol (Ethics Approved, Ready for Primary Data Collection). Open Science Framework (OSF) Registry. https://doi.org/10.17605/OSF.IO',
    year: 'In progress',
    kind: 'OSF-registered protocol',
    venue: 'OSF Project Registry',
    externalLabel: 'Resolve via doi.org',
    externalUrl: 'https://doi.org/',
    doi: '10.17605/OSF.IO',
    isInProgress: true,
  },
];

export const LANDMARKS: LandmarkPoint[] = [
  {
    id: 'parklands-hub',
    name: 'Parklands Consultation Zone',
    subtitle: 'Primary in-person meeting area (3rd Parklands Ave, Nairobi)',
    lat: -1.2614,
    lng: 36.8172,
  },
  {
    id: 'aga-khan',
    name: 'Aga Khan University Hospital',
    subtitle: 'Nursing & clinical research reference hub · 750 m east',
    lat: -1.2611,
    lng: 36.824,
  },
  {
    id: 'chiromo-uon',
    name: 'Chiromo Campus (UoN)',
    subtitle: 'Health & biological sciences corridor · 1.8 km south-west',
    lat: -1.2738,
    lng: 36.8065,
  },
  {
    id: 'sarit-westlands',
    name: 'Westlands / Sarit Centre',
    subtitle: 'Convenient transit & coffee consultation hub · 1.7 km west',
    lat: -1.2608,
    lng: 36.802,
  },
];
