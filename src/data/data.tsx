export const profile = {
  name: 'Nikhil A Mathew',
  role: 'Systems Software Engineer',
  location: 'Trivandrum, India',
  avatar: '/assets/images/nikhil.png',
  portrait: '/assets/images/nikhil.png',
  bio: 'I design scalable backend platforms, realtime workflows, cloud-native systems, automation pipelines, and immersive interfaces across complex product domains.',
  shortBio:
    'Building reliable digital systems across backend infrastructure, realtime workflows, intelligent platforms, and immersive product interfaces.',
  quote:
    'Every visible product depends on an invisible system. I build the grid that keeps it running.',
  isOpenToWork: true,
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Systems', href: '/works' },
  { label: 'Skills', href: '/skills' },
  { label: 'Contact', href: '/contact' },
];

export const workHistory = [
  {
    company: 'Triassic Solution Pvt Ltd',
    role: 'Software Engineer',
    location: 'Trivandrum, India',
    period: '2025 - ',
    is_present: true,
    description:
      'Building backend services, AI-assisted workflows, operational dashboards, and secure data paths across product systems where maintainability, deployment reliability, and clear interfaces matter.',
  },
  {
    company: 'Triassic Solution Pvt Ltd',
    role: 'Engineer Trainee',
    location: 'Trivandrum, India',
    period: '2024 - 2025',
    is_present: false,
    description:
      'Developed production foundations across React, Angular, Java, and SQL while strengthening backend logic, OOP design, database workflows, and structured debugging habits.',
  },
];

export const techStack = [
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    label: 'Python',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    label: 'React',
  },
  {
    name: 'Java',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    label: 'Java',
  },
  {
    name: 'HTML5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    label: 'HTML5',
  },
  {
    name: 'CSS3',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    label: 'CSS3',
  },
  {
    name: 'Database',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    label: 'SQL',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    label: 'JS',
  },
  {
    name: 'Figma',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
    label: 'Figma',
  },
];

export const capabilityMap = [
  {
    group: 'Backend',
    summary: 'APIs, service contracts, workflow orchestration',
    items: ['Python', 'Java', 'Node.js', 'REST'],
  },
  {
    group: 'Realtime',
    summary: 'Event flows, alerts, responsive system behavior',
    items: ['Sockets', 'Queues', 'Alerts', 'Streams'],
  },
  {
    group: 'Cloud',
    summary: 'Deployable systems, serverless edges, reliable environments',
    items: ['AWS', 'Docker', 'Linux', 'CI/CD'],
  },
  {
    group: 'AI / Vision',
    summary: 'Model-backed workflows and intelligent product layers',
    items: ['ML', 'CV', 'Inference', 'Pipelines'],
  },
  {
    group: 'Data',
    summary: 'Schema design, reporting paths, persistence boundaries',
    items: ['SQL', 'MySQL', 'ETL', 'Validation'],
  },
  {
    group: 'Frontend',
    summary: 'Operational interfaces for complex backend workflows',
    items: ['React', 'Angular', 'Tailwind', 'UX Systems'],
  },
  {
    group: 'Security',
    summary: 'Access boundaries, privacy-aware flows, auditability',
    items: ['Auth', 'Audit Logs', 'RBAC', 'Compliance'],
  },
  {
    group: 'Domain Systems',
    summary: 'Security, tooling, healthcare, imaging, agriculture',
    items: ['DICOM', 'Dashboards', 'Automation', 'Ops'],
  },
];

export const musicTracks = [
  {
    title: 'Portfolio Flow',
    src: '/assets/audio/interstellar.mp3',
  },
];

export const categories = [
  'All',
  'Frontend',
  'Backend',
  'AI / ML',
  'Database',
  'Design',
  'Backend / AI',
];

export const skills = [
  {
    name: 'Python',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_14a65c919-1772648849772.png',
    label: 'Python',
    category: 'Backend / AI',
    level: 5,
    yearsExp: '3+ yrs',
    description:
      'Primary language for ML pipelines, data processing, and backend APIs. Used extensively in AI-powered projects.',
    projects: [
      { name: 'FindPhish', role: 'Core ML engine & phishing detection logic' },
      { name: 'Pest Detection', role: 'Computer vision model training & inference' },
    ],
    color: '#3776ab',
  },
  {
    name: 'React',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_1d38ab468-1772897325560.png',
    label: 'React',
    category: 'Frontend',
    level: 4,
    yearsExp: '2+ yrs',
    description:
      'Building interactive UIs with hooks, context, and modern patterns. Component-driven development with a focus on performance.',
    projects: [
      { name: 'Agro Culture', role: 'Full dashboard UI & data visualization' },
      { name: 'FindPhish Web App', role: 'Real-time alert interface' },
    ],
    color: '#61dafb',
  },
  {
    name: 'Java',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_14fbac6c8-1763291904206.png',
    label: 'Java',
    category: 'Backend',
    level: 4,
    yearsExp: '3+ yrs',
    description:
      'Enterprise-grade backend development with OOP principles, JDBC, and Servlet-based architectures.',
    projects: [{ name: 'Health Office Management', role: 'Full backend system & database layer' }],
    color: '#f89820',
  },
  {
    name: 'Machine Learning',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_1ecb6a02c-1768758604945.png',
    label: 'ML / AI',
    category: 'AI / ML',
    level: 4,
    yearsExp: '2+ yrs',
    description:
      'Supervised learning, classification models, and computer vision. Trained and deployed models for real-world detection tasks.',
    projects: [
      { name: 'FindPhish', role: 'Phishing URL classification model' },
      { name: 'Pest Detection', role: 'Image classification with CNN' },
    ],
    color: '#ff6f00',
  },
  {
    name: 'JavaScript',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_1422e5fa2-1776737551953.png',
    label: 'JavaScript',
    category: 'Frontend',
    level: 4,
    yearsExp: '3+ yrs',
    description:
      'Modern ES6+ JavaScript for browser extensions, web apps, and interactive UIs. Async patterns and DOM manipulation.',
    projects: [
      { name: 'FindPhish Extension', role: 'Browser extension logic & Chrome API integration' },
    ],
    color: '#f7df1e',
  },
  {
    name: 'SQL',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_1b1bf806a-1766426286190.png',
    label: 'SQL / MySQL',
    category: 'Database',
    level: 4,
    yearsExp: '3+ yrs',
    description:
      'Relational database design, complex queries, stored procedures, and data normalization for production systems.',
    projects: [
      { name: 'Health Office Management', role: 'Full schema design & query optimization' },
      { name: 'Agro Culture', role: 'Crop & resource data modeling' },
    ],
    color: '#00758f',
  },
  {
    name: 'HTML5',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_14739e8d9-1764696883016.png',
    label: 'HTML5',
    category: 'Frontend',
    level: 5,
    yearsExp: '4+ yrs',
    description:
      'Semantic HTML, accessibility best practices, and structured markup for SEO-friendly web pages.',
    projects: [{ name: 'All Web Projects', role: 'Semantic structure & accessibility' }],
    color: '#e34f26',
  },
  {
    name: 'CSS3',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_14bce6be6-1764639842838.png',
    label: 'CSS3 / Tailwind',
    category: 'Frontend',
    level: 5,
    yearsExp: '4+ yrs',
    description:
      'Advanced CSS animations, grid/flexbox layouts, custom properties, and Tailwind CSS utility-first styling.',
    projects: [{ name: 'This Portfolio', role: 'Grid theme, animations & responsive design' }],
    color: '#1572b6',
  },
  {
    name: 'Figma',
    icon: 'https://img.rocket.new/generatedImages/rocket_gen_img_147d012cb-1772983665744.png',
    label: 'Figma',
    category: 'Design',
    level: 3,
    yearsExp: '2+ yrs',
    description:
      'UI/UX wireframing, prototyping, and design systems. Bridging the gap between design and development.',
    projects: [{ name: 'Agro Culture', role: 'UI wireframes & component library' }],
    color: '#f24e1e',
  },
];

export const projects = [
  {
    id: 1,
    title: 'Medical Imaging Infrastructure Blueprint',
    eyebrow: 'Domain Architecture Study',
    description:
      'A domain-specific architecture study for DICOM ingestion, viewer integration, audit-aware access, and cloud-ready imaging workflows.',
    problem:
      'Large imaging studies need reliable movement through specialized systems without losing privacy, traceability, or viewer performance.',
    architecture:
      'DICOM gateway, Orthanc archive, OHIF viewer, secure API layer, metadata service, audit logs, and cloud deployment boundaries.',
    responsibilities:
      'Mapped system topology, imaging workflow boundaries, compliance concerns, and deployment responsibilities.',
    workflows: ['DICOM ingest', 'Study indexing', 'Viewer launch', 'Audit logging'],
    security:
      'Centers privacy-aware access control, auditability, PHI minimization, and controlled image-study routing.',
    impact:
      'Keeps healthcare as a strong proof domain while demonstrating broader architecture and infrastructure thinking.',
    image: 'https://images.unsplash.com/photo-1583912267550-d44c6c8f7fb1',
    imageAlt: 'Medical imaging workstation with diagnostic scans on monitors in a clinical room',
    link: 'https://github.com/nikh-iam',
    tags: ['DICOM', 'Orthanc', 'OHIF', 'AWS', 'Security'],
    year: '2026',
    status: 'Blueprint',
  },
  {
    id: 2,
    title: 'Automation Workflow Console',
    eyebrow: 'Developer Tooling Blueprint',
    description:
      'A system concept for coordinating recurring jobs, operational checks, deployment notes, and human-readable workflow status in one interface.',
    problem:
      'Engineering teams often lose time moving between scripts, logs, dashboards, and deployment context.',
    architecture:
      'Job registry, execution timeline, status API, notification layer, and compact dashboard for operational review.',
    responsibilities:
      'Defined the workflow model, dashboard information architecture, event states, and automation control surface.',
    workflows: ['Job scheduling', 'Status tracking', 'Error review', 'Release notes'],
    security:
      'Separates command surfaces from visibility surfaces and keeps action history traceable.',
    impact:
      'Signals interest in developer experience, internal tools, and automation systems beyond a single product domain.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
    imageAlt: 'Analytics dashboard screens with charts and operational metrics',
    link: 'https://github.com/nikh-iam',
    tags: ['Automation', 'Dashboards', 'APIs', 'Developer Tools'],
    year: '2026',
    status: 'Concept',
  },
  {
    id: 3,
    title: 'Secure Threat Detection Workflow',
    eyebrow: 'Realtime Security System',
    description:
      'A realtime detection workflow that pairs browser-side signals with backend classification, alert delivery, and operational review paths.',
    problem:
      'Users needed fast phishing detection before unsafe actions happened, without making the experience feel heavy or slow.',
    architecture:
      'Browser extension signal capture, ML-backed classification service, notification pipeline, and web dashboard for review.',
    responsibilities:
      'Designed detection flow, backend logic, extension integration, alert handling, and user-facing review interface.',
    workflows: ['URL signal capture', 'ML classification', 'Chrome alert', 'Email notification'],
    security:
      'Minimizes exposed user data, keeps detection pathways explicit, and treats alerts as auditable events.',
    impact:
      'Demonstrates realtime security thinking, event-driven UX, and practical AI integration around backend workflows.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_131031e15-1773058686870.png',
    imageAlt:
      'Dark screen with glowing purple and teal abstract light waves, representing cybersecurity visualization',
    link: 'https://github.com/nikh-iam',
    tags: ['Python', 'ML', 'Browser Extension', 'Web App'],
    year: '2024',
    status: 'Open Source',
  },
  {
    id: 4,
    title: 'Computer Vision Detection Pipeline',
    eyebrow: 'AI / Computer Vision System',
    description:
      'An image-based detection system focused on ingesting visual evidence, classifying risk, and returning actionable results.',
    problem:
      'Field teams need reliable visual classification without manually comparing images against large reference sets.',
    architecture:
      'Image upload pipeline, model inference layer, classification output, and feedback loop for improving predictions.',
    responsibilities:
      'Handled model workflow, data preparation, inference path, and the application surface around detection results.',
    workflows: ['Image intake', 'Pre-processing', 'Model inference', 'Result review'],
    security:
      'Uses scoped data handling and clear processing boundaries so uploaded evidence is traceable and controlled.',
    impact:
      'Shows experience turning ML models into usable operational systems rather than isolated experiments.',
    image: 'https://images.unsplash.com/photo-1652251082015-940ac0259574',
    imageAlt: 'Green wheat field under blue sky, bright daylight, wide open agricultural landscape',
    link: 'https://github.com/nikh-iam',
    tags: ['Python', 'Computer Vision', 'ML', 'Agriculture'],
    year: '2023',
    status: 'Research',
  },
  {
    id: 5,
    title: 'Resource Operations Dashboard',
    eyebrow: 'Operational Product System',
    description:
      'A structured operations dashboard for tracking resources, records, and decision points across a distributed workflow.',
    problem:
      'Operational users needed a clear way to manage records, compare resources, and reduce fragmented manual tracking.',
    architecture:
      'React dashboard, backend data model, resource records, role-oriented views, and reporting-ready data structures.',
    responsibilities:
      'Built dashboard UI, data workflows, resource tracking patterns, and the interaction model for repeated use.',
    workflows: ['Record management', 'Resource tracking', 'Dashboard review', 'Decision support'],
    security:
      'Separates data concerns and supports predictable access patterns for operational users.',
    impact:
      'Highlights dashboard thinking, data modeling, and interfaces designed for repeated operational work.',
    image: 'https://images.unsplash.com/photo-1651949468474-283980f5e8b2',
    imageAlt:
      'Overhead view of vibrant green farm rows in bright daylight, lush and organized crop lines',
    link: 'https://github.com/nikh-iam',
    tags: ['React', 'Node.js', 'Database', 'Dashboard'],
    year: '2023',
    status: 'Full Stack',
  },
  {
    id: 6,
    title: 'Healthcare Operations Platform',
    eyebrow: 'Clinical Workflow System',
    description:
      'A healthcare workflow platform for patient records, scheduling, staff coordination, and structured clinical operations.',
    problem:
      'Healthcare offices need dependable workflows where patient data, appointments, and staff actions stay organized.',
    architecture:
      'Java backend, SQL persistence, patient record modules, appointment flows, and administrative coordination views.',
    responsibilities:
      'Designed backend structure, database layer, workflow modules, and system behavior around clinical operations.',
    workflows: [
      'Patient records',
      'Appointment scheduling',
      'Staff coordination',
      'Administrative review',
    ],
    security:
      'Built with privacy-aware record handling, structured access expectations, and healthcare data sensitivity in mind.',
    impact:
      'Shows how the same backend, data, and interface principles adapt to a regulated operational domain.',
    image: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c55f3d24-1767737859940.png',
    imageAlt:
      'Clean modern hospital corridor with white walls and bright overhead lighting, airy clinical environment',
    link: 'https://github.com/nikh-iam',
    tags: ['Java', 'SQL', 'Healthcare', 'Management'],
    year: '2022',
    status: 'Enterprise',
  },
];

export const isOpenToWork = profile.isOpenToWork;
