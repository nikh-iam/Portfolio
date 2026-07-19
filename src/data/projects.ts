import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'medical-imaging-infrastructure-blueprint',
    index: '02.01',
    title: 'Medical Imaging Infrastructure Blueprint',
    editorialTitle: 'Medical Imaging Infrastructure Blueprint',
    shortTitle: 'Imaging Blueprint',
    period: '2026',
    category: 'Domain Architecture Study',
    role: 'Systems architecture study',
    organization: 'Portfolio research',
    status: 'Architecture blueprint',
    platform: 'Healthcare imaging workflow',
    summary:
      'A domain-specific architecture study for DICOM ingestion, viewer integration, audit-aware access, and cloud-ready imaging workflows.',
    introduction:
      'A healthcare imaging architecture study focused on reliable movement of large diagnostic studies through specialized systems.',
    context: [
      'The system operates around diagnostic imaging workflows where files are large, metadata is sensitive, and downstream viewers depend on predictable study availability.',
      'The case study uses generalized labels and sanitized architecture boundaries rather than private infrastructure names.',
    ],
    problem:
      'Large imaging studies need reliable movement through specialized systems without losing privacy, traceability, or viewer performance.',
    problems: [
      'DICOM studies require specialized ingestion, archive, and viewer boundaries rather than ordinary file upload behavior.',
      'Invalid, duplicate, or incomplete studies can affect downstream review if validation and quarantine paths are unclear.',
      'Healthcare imaging workflows need privacy-aware access, auditability, and careful metadata handling.',
    ],
    constraints: [
      'Healthcare data sensitivity and PHI minimization.',
      'Large imaging files and specialized DICOM metadata.',
      'PACS and viewer compatibility.',
      'Audit-aware routing without exposing production identifiers.',
    ],
    responsibilities: [
      'Mapped system topology and imaging workflow boundaries.',
      'Outlined compliance concerns and deployment responsibilities.',
      'Defined viewer, archive, metadata, and audit boundaries.',
    ],
    decisions: [
      {
        decision: 'Separate ingestion, archive, and viewer responsibilities.',
        reason:
          'The workflow needs clear ownership between receiving studies, storing them, and presenting them for review.',
        tradeoff: 'More service boundaries require clearer operational documentation.',
      },
      {
        decision: 'Represent production-sensitive resources with generic architecture labels.',
        reason:
          'The portfolio can explain the engineering model without disclosing private hostnames, identifiers, or storage names.',
      },
    ],
    architecture: [
      { id: 'client', label: 'Client workstation', group: 'Input', x: 10, y: 24 },
      { id: 'ingestion', label: 'DICOM gateway', group: 'Boundary', x: 32, y: 34 },
      { id: 'validation', label: 'Validation service', group: 'Processing', x: 50, y: 54 },
      { id: 'archive', label: 'Orthanc archive', group: 'Storage', x: 68, y: 36 },
      { id: 'viewer', label: 'Viewer / API', group: 'Access', x: 88, y: 62 },
    ],
    connections: [
      { from: 'client', to: 'ingestion', label: 'Study transfer', critical: true },
      { from: 'ingestion', to: 'validation', label: 'Metadata checks', critical: true },
      { from: 'validation', to: 'archive', label: 'Accepted studies' },
      { from: 'archive', to: 'viewer', label: 'Review access' },
    ],
    workflow: [
      {
        label: 'Client transfer',
        description:
          'A workstation or client process submits imaging studies into a controlled boundary.',
      },
      {
        label: 'Validation',
        description:
          'The system checks study structure, metadata expectations, and routing readiness.',
      },
      {
        label: 'Quarantine or acceptance',
        description:
          'Invalid or unsupported files are isolated before they reach viewer or archive paths.',
      },
      {
        label: 'Archive',
        description: 'Accepted studies move into a DICOM-aware archive layer.',
      },
      {
        label: 'Viewer access',
        description:
          'Review surfaces access studies through controlled PACS, API, or viewer boundaries.',
      },
    ],
    security: [
      'Privacy-aware access control',
      'Auditability',
      'PHI minimization',
      'Controlled image-study routing',
    ],
    securityGroups: [
      {
        title: 'Data',
        items: [
          'PHI minimization',
          'Controlled metadata exposure',
          'Sanitized public architecture labels',
        ],
      },
      {
        title: 'Audit',
        items: ['Audit-ready routing boundaries', 'Traceable study movement expectations'],
      },
      {
        title: 'Failure containment',
        items: ['Quarantine path for invalid files', 'Duplicate and unsupported-study awareness'],
      },
    ],
    reliability: [
      'Invalid converted files should be isolated before downstream archive or viewer access.',
      'Duplicate or incomplete studies should be detected before they create review ambiguity.',
      'Unavailable PACS or viewer paths should remain visible as operational state rather than silent failure.',
    ],
    observability: [
      'Study movement should produce status events.',
      'Validation and quarantine decisions should remain reviewable.',
    ],
    technologies: ['DICOM', 'Orthanc', 'OHIF', 'AWS', 'Security'],
    technologyGroups: [
      { title: 'Medical imaging', items: ['DICOM', 'Orthanc', 'OHIF'] },
      { title: 'Infrastructure', items: ['AWS', 'Cloud deployment boundaries'] },
      { title: 'Security', items: ['Auditability', 'PHI minimization', 'Controlled routing'] },
    ],
    outcomes: [
      'Demonstrates healthcare workflow architecture.',
      'Shows infrastructure thinking beyond interface implementation.',
      'Frames imaging review as a system of controlled boundaries rather than a single viewer screen.',
    ],
    lessons: [
      'Healthcare imaging architecture depends as much on validation and traceability as on the viewer experience.',
      'Public diagrams should explain system behavior without revealing private infrastructure details.',
    ],
    nextSteps: [
      'Expand the blueprint into a sanitized implementation plan.',
      'Define deeper operational runbooks for validation and quarantine states.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1583912267550-d44c6c8f7fb1',
      alt: 'Medical imaging workstation with diagnostic scans on monitors in a clinical room',
      width: 1600,
      height: 1000,
      caption: 'Reference visual only; case-study diagrams use sanitized architecture labels.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'clinical',
    featured: true,
  },
  {
    slug: 'automation-workflow-console',
    index: '02.02',
    title: 'Automation Workflow Console',
    editorialTitle: 'Automation Workflow Console',
    shortTitle: 'Workflow Console',
    period: '2026',
    category: 'Developer Tooling Blueprint',
    role: 'Workflow and interface architecture',
    organization: 'Portfolio research',
    status: 'System concept',
    platform: 'Internal automation console',
    summary:
      'A system concept for coordinating recurring jobs, operational checks, deployment notes, and human-readable workflow status.',
    introduction:
      'An internal tooling concept for making automation state visible and reviewable across engineering workflows.',
    context: [
      'The system supports engineering workflows where scripts, deployment notes, and status checks can become fragmented across tools.',
      'It treats automation as an observable product workflow instead of a hidden collection of scripts.',
    ],
    problem:
      'Engineering teams often lose time moving between scripts, logs, dashboards, and deployment context.',
    problems: [
      'Recurring jobs can be difficult to review when state only exists inside logs or terminal output.',
      'Operational checks need a shared vocabulary for pending, running, failed, and completed work.',
      'Visibility and command execution should not be treated as the same permission surface.',
    ],
    constraints: [
      'Keep command surfaces separate from read-only visibility surfaces.',
      'Represent status without encouraging unsafe manual triggering.',
      'Make workflows understandable to people reviewing operational history later.',
    ],
    responsibilities: [
      'Defined the workflow model.',
      'Mapped dashboard information architecture.',
      'Outlined event states and automation control surfaces.',
    ],
    decisions: [
      {
        decision: 'Model jobs as timeline events.',
        reason:
          'Timeline state makes automation reviewable without requiring users to inspect raw logs first.',
      },
      {
        decision: 'Separate visibility from execution.',
        reason:
          'Operational users may need to understand workflow state without receiving permission to run commands.',
        tradeoff: 'Requires an explicit authorization model for future execution features.',
      },
    ],
    architecture: [
      { id: 'registry', label: 'Job registry', group: 'Definition', x: 12, y: 28 },
      { id: 'runner', label: 'Execution timeline', group: 'Runtime', x: 36, y: 48 },
      { id: 'status', label: 'Status API', group: 'Interface', x: 58, y: 34 },
      { id: 'notify', label: 'Notification layer', group: 'Output', x: 76, y: 56 },
      { id: 'review', label: 'Review dashboard', group: 'Review', x: 88, y: 28 },
    ],
    connections: [
      { from: 'registry', to: 'runner', label: 'Scheduled work' },
      { from: 'runner', to: 'status', label: 'State events', critical: true },
      { from: 'status', to: 'notify', label: 'Alerts' },
      { from: 'status', to: 'review', label: 'Review state' },
    ],
    workflow: [
      {
        label: 'Register job',
        description: 'A recurring or manual workflow receives a known identity.',
      },
      {
        label: 'Run or observe',
        description: 'The workflow enters a trackable pending, running, or completed state.',
      },
      {
        label: 'Collect status',
        description: 'A status layer records the current state and visible history.',
      },
      { label: 'Notify', description: 'Important state changes can be surfaced to reviewers.' },
      {
        label: 'Review',
        description:
          'Engineers inspect workflow state without switching immediately into raw logs.',
      },
    ],
    security: [
      'Separated command surfaces from visibility surfaces.',
      'Kept action history traceable.',
    ],
    securityGroups: [
      {
        title: 'Authorization',
        items: ['Read and command surfaces separated', 'Future execution controls isolated'],
      },
      {
        title: 'Audit',
        items: [
          'Action history retained as workflow state',
          'Status transitions visible for review',
        ],
      },
    ],
    reliability: [
      'Failed jobs should retain a reviewable state rather than disappearing into logs.',
      'Notification failures should not erase the underlying workflow status.',
      'Unknown job states should be represented explicitly.',
    ],
    observability: [
      'Workflow states should be visible as structured events.',
      'Operational checks should have human-readable status labels.',
    ],
    technologies: ['Automation', 'Dashboards', 'APIs', 'Developer Tools'],
    technologyGroups: [
      { title: 'Workflow', items: ['Job registry', 'Execution timeline', 'Status model'] },
      { title: 'Interface', items: ['Operational dashboard', 'Review surfaces'] },
      { title: 'Integration', items: ['APIs', 'Notification layer'] },
    ],
    outcomes: [
      'Signals developer experience and automation systems thinking.',
      'Frames scripts and jobs as observable product workflows.',
    ],
    lessons: [
      'Internal tools become safer when visibility is separated from execution.',
      'A clear state model can make automation easier to discuss and maintain.',
    ],
    nextSteps: [
      'Define permission states for command execution.',
      'Prototype event storage for workflow history.',
    ],
    cover: {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      alt: 'Analytics dashboard screens with charts and operational metrics',
      width: 1600,
      height: 1000,
      caption:
        'Generated system covers are used in the public case study instead of generic dashboard imagery.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'system',
    featured: true,
  },
  {
    slug: 'secure-threat-detection-workflow',
    index: '02.03',
    title: 'Secure Threat Detection Workflow',
    editorialTitle: 'Secure Threat Detection Workflow',
    shortTitle: 'Threat Detection',
    period: '2024',
    category: 'Realtime Security System',
    role: 'Detection workflow and backend logic',
    organization: 'Academic / portfolio project',
    status: 'Completed project',
    platform: 'Browser extension and web review workflow',
    summary:
      'A realtime detection workflow that pairs browser-side signals with backend classification, alert delivery, and operational review paths.',
    introduction:
      'A realtime security workflow designed to detect risky phishing patterns before unsafe user action.',
    context: [
      'The system operates at the point where a browser-side interaction can become a security risk.',
      'It connects client-side signals, backend classification, alert delivery, and review surfaces.',
    ],
    problem:
      'Users needed fast phishing detection before unsafe actions happened, without making the experience feel heavy or slow.',
    problems: [
      'Risk signals need to be classified quickly enough to support user-facing warnings.',
      'Detection events need enough structure to be reviewed after the initial alert.',
      'User data exposure should be minimized while still supporting useful classification.',
    ],
    constraints: [
      'Browser-extension context and user-facing latency expectations.',
      'Minimal exposed user data.',
      'A need for clear alert and review paths.',
    ],
    responsibilities: [
      'Designed detection flow and backend logic.',
      'Integrated extension behavior with alerts.',
      'Built review paths for user-facing detection events.',
    ],
    decisions: [
      {
        decision: 'Pair browser-side signal capture with backend classification.',
        reason:
          'The browser context can observe the risky interaction while backend logic can centralize classification and review behavior.',
        tradeoff: 'The workflow depends on network availability for complete classification.',
      },
      {
        decision: 'Treat alerts as auditable events.',
        reason:
          'A warning is more useful when the system can preserve enough context for later review.',
      },
    ],
    architecture: [
      { id: 'extension', label: 'Browser extension', group: 'Client', x: 10, y: 32 },
      { id: 'signals', label: 'Signal capture', group: 'Client', x: 30, y: 46 },
      { id: 'classifier', label: 'Classification service', group: 'Backend', x: 54, y: 36 },
      { id: 'alerts', label: 'Alert pipeline', group: 'Output', x: 72, y: 58 },
      { id: 'review', label: 'Review dashboard', group: 'Review', x: 90, y: 38 },
    ],
    connections: [
      { from: 'extension', to: 'signals', label: 'Browser context' },
      { from: 'signals', to: 'classifier', label: 'Risk signal', critical: true },
      { from: 'classifier', to: 'alerts', label: 'Detection event', critical: true },
      { from: 'classifier', to: 'review', label: 'Review record' },
    ],
    workflow: [
      {
        label: 'Capture signal',
        description: 'Browser-side behavior is converted into a classification request.',
      },
      {
        label: 'Classify risk',
        description: 'Backend logic evaluates the request against the detection workflow.',
      },
      {
        label: 'Return alert',
        description: 'A user-facing alert is delivered when a risky pattern is detected.',
      },
      { label: 'Record event', description: 'Detection events remain available for review paths.' },
    ],
    security: [
      'Minimized exposed user data.',
      'Kept detection pathways explicit.',
      'Treated alerts as auditable events.',
    ],
    securityGroups: [
      {
        title: 'Data',
        items: ['Minimized exposed user data', 'Detection payload scoped to risk evaluation'],
      },
      {
        title: 'Audit',
        items: ['Alerts treated as reviewable events', 'Detection path kept explicit'],
      },
    ],
    reliability: [
      'Disconnected backend classification should be handled as a visible unavailable state.',
      'Alert delivery should not be the only record of detection behavior.',
      'Unsupported or unclear signals should avoid false certainty in the interface.',
    ],
    observability: [
      'Detection events should be inspectable.',
      'Alert paths should preserve enough context for review.',
    ],
    technologies: ['Python', 'ML', 'Browser Extension', 'Web App'],
    technologyGroups: [
      { title: 'Backend', items: ['Python', 'Classification service'] },
      { title: 'Client', items: ['Browser extension', 'Web app'] },
      { title: 'Applied AI', items: ['ML-backed detection workflow'] },
    ],
    outcomes: [
      'Demonstrates realtime security thinking.',
      'Shows practical AI integration around backend workflows.',
    ],
    lessons: [
      'Security workflows need a review path, not only a warning state.',
      'Applied AI is more useful when it is connected to clear product behavior.',
    ],
    nextSteps: [
      'Define richer unavailable and uncertain states.',
      'Improve review workflow detail for detection events.',
    ],
    cover: {
      src: 'https://img.rocket.new/generatedImages/rocket_gen_img_131031e15-1773058686870.png',
      alt: 'Abstract cybersecurity visualization with dark light waves',
      width: 1600,
      height: 1000,
      caption: 'Public case study uses sanitized detection-flow diagrams.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'signal',
    featured: true,
  },
  {
    slug: 'computer-vision-detection-pipeline',
    index: '02.04',
    title: 'Computer Vision Detection Pipeline',
    editorialTitle: 'Computer Vision Detection Pipeline',
    shortTitle: 'Vision Pipeline',
    period: '2023',
    category: 'AI / Computer Vision System',
    role: 'Model workflow and application surface',
    organization: 'Academic / portfolio project',
    status: 'Completed project',
    platform: 'Image classification workflow',
    summary:
      'An image-based detection system focused on ingesting visual evidence, classifying risk, and returning actionable results.',
    introduction:
      'A computer vision workflow that turns field images into classification results through a structured inference path.',
    context: [
      'The system supports visual classification where a field image becomes evidence for a decision.',
      'The architecture focuses on moving from upload to inference to reviewable output.',
    ],
    problem:
      'Field teams need reliable visual classification without manually comparing images against large reference sets.',
    problems: [
      'Image uploads need a predictable path into inference rather than an ad hoc model call.',
      'Classification results need to be returned in a form that can support review.',
    ],
    constraints: [
      'Uploaded images must remain within scoped processing boundaries.',
      'Model output should be understandable as application state.',
      'Prediction feedback should be separated from raw model internals.',
    ],
    responsibilities: [
      'Handled model workflow.',
      'Prepared data and inference paths.',
      'Built the application surface around detection results.',
    ],
    decisions: [
      {
        decision: 'Treat inference as a workflow stage.',
        reason:
          'The application needs upload, processing, output, and feedback boundaries rather than a single model function.',
      },
    ],
    architecture: [
      { id: 'upload', label: 'Image upload', group: 'Input', x: 12, y: 38 },
      { id: 'prepare', label: 'Preprocessing', group: 'Processing', x: 34, y: 54 },
      { id: 'model', label: 'Model inference', group: 'Inference', x: 58, y: 34 },
      { id: 'result', label: 'Classification output', group: 'Output', x: 78, y: 58 },
      { id: 'feedback', label: 'Feedback loop', group: 'Review', x: 90, y: 34 },
    ],
    connections: [
      { from: 'upload', to: 'prepare', label: 'Image evidence' },
      { from: 'prepare', to: 'model', label: 'Prepared input', critical: true },
      { from: 'model', to: 'result', label: 'Prediction' },
      { from: 'result', to: 'feedback', label: 'Review signal' },
    ],
    workflow: [
      {
        label: 'Upload image',
        description: 'Visual evidence enters a structured processing path.',
      },
      { label: 'Prepare input', description: 'The image is prepared for model inference.' },
      { label: 'Run inference', description: 'The model returns classification output.' },
      { label: 'Review result', description: 'The product surface presents an actionable result.' },
    ],
    security: ['Scoped data handling.', 'Traceable processing boundaries for uploaded evidence.'],
    securityGroups: [
      { title: 'Data', items: ['Scoped upload handling', 'Traceable processing boundary'] },
    ],
    reliability: [
      'Unsupported image inputs should fail predictably.',
      'Model errors should return a visible processing failure rather than an empty result.',
    ],
    observability: [
      'Inference status should be visible.',
      'Classification output should be reviewable.',
    ],
    technologies: ['Python', 'Computer Vision', 'ML', 'Agriculture'],
    technologyGroups: [
      { title: 'Applied AI', items: ['Computer vision', 'ML workflow'] },
      { title: 'Backend', items: ['Python', 'Inference path'] },
      { title: 'Domain', items: ['Agriculture-oriented classification'] },
    ],
    outcomes: [
      'Shows experience turning ML models into usable operational systems.',
      'Connects applied AI to reviewable product workflows.',
    ],
    lessons: ['Model work becomes more useful when it is framed as a full system workflow.'],
    nextSteps: ['Expand feedback handling and result review states.'],
    cover: {
      src: 'https://images.unsplash.com/photo-1652251082015-940ac0259574',
      alt: 'Green wheat field under blue sky',
      width: 1600,
      height: 1000,
      caption: 'Domain reference only; public case study uses abstract system diagrams.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'inference',
    featured: false,
  },
  {
    slug: 'resource-operations-dashboard',
    index: '02.05',
    title: 'Resource Operations Dashboard',
    editorialTitle: 'Resource Operations Dashboard',
    shortTitle: 'Operations Dashboard',
    period: '2023',
    category: 'Operational Product System',
    role: 'Dashboard UI and data workflow modeling',
    organization: 'Academic / portfolio project',
    status: 'Completed project',
    platform: 'Operational dashboard',
    summary:
      'A structured operations dashboard for tracking resources, records, and decision points across a distributed workflow.',
    introduction:
      'An operational dashboard for resource tracking, record management, and repeated decision support.',
    context: [
      'The system supports repeated operational work where users compare records, resources, and decision points.',
      'The focus is on dense but understandable state, not a marketing-style dashboard surface.',
    ],
    problem:
      'Operational users needed a clear way to manage records, compare resources, and reduce fragmented manual tracking.',
    problems: [
      'Fragmented tracking makes repeated operational decisions harder to audit and review.',
      'Records and resources need consistent data structures before reporting can be reliable.',
    ],
    constraints: [
      'Interfaces must support repeated scanning and comparison.',
      'Data modeling needs to match operational workflows.',
      'Reporting-ready structures should not make everyday usage heavier.',
    ],
    responsibilities: [
      'Built dashboard UI.',
      'Modeled data workflows.',
      'Defined interaction patterns for repeated operational use.',
    ],
    decisions: [
      {
        decision: 'Prioritize operational scanning over decorative presentation.',
        reason:
          'Repeated-use dashboards need clear state, comparison, and record access before visual flourish.',
      },
    ],
    architecture: [
      { id: 'dashboard', label: 'React dashboard', group: 'Interface', x: 12, y: 34 },
      { id: 'views', label: 'Role-oriented views', group: 'Interface', x: 34, y: 54 },
      { id: 'records', label: 'Resource records', group: 'Data', x: 56, y: 36 },
      { id: 'model', label: 'Backend data model', group: 'Backend', x: 76, y: 58 },
      { id: 'reports', label: 'Reporting structures', group: 'Output', x: 90, y: 32 },
    ],
    connections: [
      { from: 'dashboard', to: 'views', label: 'User workflow' },
      { from: 'views', to: 'records', label: 'Record access' },
      { from: 'records', to: 'model', label: 'Persistence' },
      { from: 'model', to: 'reports', label: 'Reporting' },
    ],
    workflow: [
      {
        label: 'Review records',
        description: 'Users scan operational state across resource records.',
      },
      {
        label: 'Compare resources',
        description: 'Structured views support repeated comparison and decision points.',
      },
      {
        label: 'Update workflow state',
        description: 'Data changes remain aligned with the backend model.',
      },
      {
        label: 'Prepare reporting',
        description: 'Record structures support downstream reporting needs.',
      },
    ],
    security: [
      'Separated data concerns.',
      'Supported predictable access patterns for operational users.',
    ],
    securityGroups: [
      { title: 'Authorization', items: ['Predictable access patterns', 'Separated data concerns'] },
    ],
    reliability: [
      'Operational views should avoid ambiguous record state.',
      'Reporting structures should remain connected to the same source data.',
    ],
    observability: [
      'Resource state should be easy to inspect.',
      'Decision points should be visible in the interface.',
    ],
    technologies: ['React', 'Node.js', 'Database', 'Dashboard'],
    technologyGroups: [
      { title: 'Interface', items: ['React', 'Dashboard UI'] },
      { title: 'Backend', items: ['Node.js', 'Data model'] },
      { title: 'Data', items: ['Database', 'Reporting-ready records'] },
    ],
    outcomes: [
      'Highlights dashboard thinking and data modeling.',
      'Shows interfaces designed for repeated operational work.',
    ],
    lessons: [
      'Operational tools need density and predictability more than decorative interface patterns.',
    ],
    nextSteps: ['Clarify role-based view behavior and reporting exports.'],
    cover: {
      src: 'https://images.unsplash.com/photo-1651949468474-283980f5e8b2',
      alt: 'Overhead view of vibrant green farm rows',
      width: 1600,
      height: 1000,
      caption: 'Domain reference only; public case study uses generated system covers.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'archive',
    featured: false,
  },
  {
    slug: 'healthcare-operations-platform',
    index: '02.06',
    title: 'Healthcare Operations Platform',
    editorialTitle: 'Healthcare Operations Platform',
    shortTitle: 'Healthcare Platform',
    period: '2022',
    category: 'Clinical Workflow System',
    role: 'Backend structure and workflow modules',
    organization: 'Academic / portfolio project',
    status: 'Completed project',
    platform: 'Clinical operations workflow',
    summary:
      'A healthcare workflow platform for patient records, scheduling, staff coordination, and structured clinical operations.',
    introduction:
      'A healthcare workflow system for organizing patient records, appointments, staff actions, and administrative review.',
    context: [
      'The system supports clinical office workflows where records, schedules, and staff actions need structure.',
      'The case study uses generalized healthcare workflow language and avoids patient or organization-specific data.',
    ],
    problem:
      'Healthcare offices need dependable workflows where patient data, appointments, and staff actions stay organized.',
    problems: [
      'Patient records and appointments can become disconnected when workflows are modeled loosely.',
      'Administrative coordination needs dependable backend structure and clear data ownership.',
    ],
    constraints: [
      'Healthcare data sensitivity.',
      'Structured record handling.',
      'Predictable scheduling and administrative workflows.',
    ],
    responsibilities: [
      'Designed backend structure.',
      'Built database layer and workflow modules.',
      'Modeled system behavior around clinical operations.',
    ],
    decisions: [
      {
        decision: 'Model clinical workflow as connected modules.',
        reason:
          'Records, appointments, and administrative actions need shared structure to avoid fragmented state.',
      },
    ],
    architecture: [
      { id: 'admin', label: 'Admin views', group: 'Interface', x: 10, y: 36 },
      { id: 'backend', label: 'Java backend', group: 'Backend', x: 34, y: 52 },
      { id: 'records', label: 'Patient record modules', group: 'Clinical data', x: 56, y: 34 },
      { id: 'appointments', label: 'Appointment flows', group: 'Workflow', x: 74, y: 58 },
      { id: 'database', label: 'SQL persistence', group: 'Data', x: 90, y: 36 },
    ],
    connections: [
      { from: 'admin', to: 'backend', label: 'Workflow actions' },
      { from: 'backend', to: 'records', label: 'Record modules', critical: true },
      { from: 'backend', to: 'appointments', label: 'Schedule flow' },
      { from: 'records', to: 'database', label: 'Persistence' },
      { from: 'appointments', to: 'database', label: 'Persistence' },
    ],
    workflow: [
      {
        label: 'Register record',
        description: 'Clinical records enter a structured persistence path.',
      },
      {
        label: 'Coordinate appointment',
        description: 'Scheduling flows remain connected to record context.',
      },
      {
        label: 'Update staff action',
        description: 'Administrative actions are modeled as workflow state.',
      },
      {
        label: 'Review operation',
        description: 'Users inspect current records, appointments, and coordination state.',
      },
    ],
    security: [
      'Privacy-aware record handling.',
      'Structured access expectations.',
      'Healthcare data sensitivity considered in workflow design.',
    ],
    securityGroups: [
      {
        title: 'Data',
        items: ['Privacy-aware record handling', 'Healthcare data sensitivity considered'],
      },
      {
        title: 'Authorization',
        items: ['Structured access expectations', 'Role-oriented workflow assumptions'],
      },
    ],
    reliability: [
      'Record and appointment state should not drift apart.',
      'Database workflows should preserve predictable administrative review.',
    ],
    observability: ['Clinical workflow state should be understandable to administrative users.'],
    technologies: ['Java', 'SQL', 'Healthcare', 'Management'],
    technologyGroups: [
      { title: 'Backend', items: ['Java', 'Workflow modules'] },
      { title: 'Data', items: ['SQL', 'Patient record structures'] },
      { title: 'Domain', items: ['Healthcare operations', 'Appointment flows'] },
    ],
    outcomes: [
      'Shows backend and data principles in a regulated operational domain.',
      'Connects clinical workflow needs to structured software behavior.',
    ],
    lessons: [
      'Clinical software depends on predictable data boundaries and understandable workflow state.',
      'Even simple healthcare systems need privacy-aware defaults.',
    ],
    nextSteps: [
      'Strengthen role modeling and audit views.',
      'Document failure states around records and scheduling.',
    ],
    cover: {
      src: 'https://img.rocket.new/generatedImages/rocket_gen_img_1c55f3d24-1767737859940.png',
      alt: 'Clean modern hospital corridor',
      width: 1600,
      height: 1000,
      caption: 'Public case study avoids screenshots that might imply real patient data.',
    },
    gallery: [],
    repository: 'https://github.com/nikh-iam',
    motionTheme: 'clinical',
    featured: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectIndex(project: Project) {
  return projects.findIndex((item) => item.slug === project.slug);
}

export function getAdjacentProjects(project: Project) {
  const index = getProjectIndex(project);
  const previous = index > 0 ? projects[index - 1] : undefined;
  const next = index >= 0 && index < projects.length - 1 ? projects[index + 1] : undefined;

  return { previous, next };
}

export const featuredProjects = projects.filter((project) => project.featured);
