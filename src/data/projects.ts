import type { ClientWorkItem, ProjectCategory, ProjectItem } from '../types/portfolio';

export const projectCategories: ('All' | ProjectCategory)[] = [
  'All',
  'SaaS Products',
  'Business Management Systems',
  'POS & Retail Technology',
  'Security Technology',
  'AI-Powered Solutions',
  'Concepts & Research',
  'Client Projects',
];

export const projects: ProjectItem[] = [
  {
    slug: 'business-finance-os',
    name: 'Business Finance OS',
    shortTitle: 'Business Finance OS',
    categories: ['SaaS Products', 'Business Management Systems', 'AI-Powered Solutions'],
    ownership: 'SamTeck Product',
    status: 'Status Pending Verification',
    statusNote:
      'Individual module completion and production readiness are being verified prior to public launch claims.',
    shortDescription:
      'A business financial management and operations platform designed to support accounting, invoicing, inventory integration, multi-branch operations and AI-assisted business workflows.',
    overview:
      'Business Finance OS is envisioned as a unified financial and operational control layer for growing businesses that outgrow disconnected spreadsheets and manual record-keeping. It brings accounting workflows, invoicing, inventory tracking and branch oversight into a cohesive web-based platform.',
    problemStatement:
      'Many small and mid-sized businesses manage sales, stock, invoices and branch expenses across separate tools or paper ledgers. This fragmentation obscures cash flow visibility, increases reconciliation errors and slows down daily decision-making.',
    solutionSummary:
      'A modular software-as-a-service architecture combining core financial records with inventory awareness, branch-level visibility and structured AI-assisted workflows to help business owners interpret operational activity and act with clarity.',
    objectives: [
      'Unify accounting, invoicing and operational financial records in one structured system.',
      'Connect sales and stock movements to improve inventory and financial reconciliation.',
      'Support multi-branch oversight without sacrificing individual branch accountability.',
      'Integrate practical AI-assisted workflows that reduce repetitive administrative effort.',
    ],
    capabilities: [
      {
        title: 'Accounting & Ledger Workflows',
        description: 'Structured recording of income, expenses and core account categories.',
        verifiedState: 'Planned / Pending Verification',
      },
      {
        title: 'Invoicing & Payment Tracking',
        description: 'Creation and tracking of customer invoices and payment statuses.',
        verifiedState: 'Planned / Pending Verification',
      },
      {
        title: 'Inventory Integration',
        description: 'Connecting product stock movements with business financial reporting.',
        verifiedState: 'Planned / Pending Verification',
      },
      {
        title: 'Multi-Branch Management',
        description: 'Consolidated owner visibility across multiple business locations.',
        verifiedState: 'Planned / Pending Verification',
      },
      {
        title: 'AI-Assisted Business Workflows',
        description: 'Intelligent assistance supporting summaries, categorization and operational questions.',
        verifiedState: 'Design Direction / Pending Verification',
      },
      {
        title: 'Owner & Super-Admin Views',
        description: 'Clear separation between business-owner dashboards and platform-level administration.',
        verifiedState: 'Architecture Direction',
      },
    ],
    userExperienceNote:
      'Interface design focuses on legibility for non-accountant business owners, grouping daily operational actions separately from periodic financial reporting so high-frequency tasks remain fast and unambiguous.',
    architectureSummary:
      'Designed around a modular TypeScript web application backed by relational PostgreSQL storage, role-scoped access boundaries and server-side API handlers for financial consistency and safe AI service integration.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AI Integration'],
    role: 'Product Concept, System Architecture, UI/UX Direction & Full-Stack Engineering',
    futureDirection: [
      'Verify and publish module-by-module implementation status with approved live screenshots.',
      'Validate reporting accuracy and reconciliation workflows with real pilot businesses.',
      'Expand automated tax, audit trail and export capabilities based on operational needs.',
    ],
    featured: true,
    visuals: [
      {
        id: 'bfos-arch',
        title: 'Platform Architecture Blueprint',
        caption:
          'Conceptual system schematic illustrating the modular separation between accounting, inventory, branch oversight and AI-assisted services. Not a live dashboard screenshot.',
        kind: 'architecture',
        layers: [
          { label: 'Presentation Layer', detail: 'Owner Dashboard · Branch Views · Super-Admin Console' },
          { label: 'Domain Modules', detail: 'Accounting · Invoicing · Inventory Sync · Reporting' },
          { label: 'Intelligence Layer', detail: 'Server-Side AI Workflow Assistance' },
          { label: 'Relational Data Layer', detail: 'PostgreSQL · Scoped Business Records' },
        ],
      },
      {
        id: 'bfos-flow',
        title: 'Operational Workflow Map',
        caption:
          'Conceptual data flow connecting daily transactions to branch summaries and owner reporting.',
        kind: 'workflow',
        layers: [
          { label: '01. Capture', detail: 'Invoices, Expenses & Stock Movements' },
          { label: '02. Reconcile', detail: 'Linked Ledger & Inventory Records' },
          { label: '03. Consolidate', detail: 'Multi-Branch Financial Summaries' },
          { label: '04. Assist', detail: 'AI-Supported Operational Insights' },
        ],
      },
    ],
  },
  {
    slug: 'samley-guard-os',
    name: 'Samley Guard OS',
    shortTitle: 'Samley Guard OS',
    tagline: 'Monitor. Manage. Secure.',
    categories: ['SaaS Products', 'Security Technology', 'Business Management Systems'],
    ownership: 'SamTeck Product',
    status: 'Test Deployment',
    statusNote:
      'A test deployment URL has previously been discussed; accessibility and active module readiness should be verified before presenting it as production-ready.',
    shortDescription:
      'A security operating system designed to help security companies manage internal operations, guard workforce coordination and field security activities.',
    overview:
      'Samley Guard OS ("Monitor. Manage. Secure.") focuses on modernizing how private security companies organize their teams, monitor site assignments and coordinate daily operational workflows across leadership and field personnel.',
    problemStatement:
      'Security operations frequently depend on phone calls, paper logs and disconnected messaging groups to track shift handovers, site coverage and incident updates. Managers need a clearer operational view without adding friction for guards in the field.',
    solutionSummary:
      'A dual-experience operating system pairing an owner-focused operational dashboard (with map-oriented oversight) and a mobile-friendly interface tailored for guard personnel.',
    objectives: [
      'Provide security company leaders with clear operational visibility across assignments.',
      'Equip guards with a straightforward, mobile-friendly interface for field activities.',
      'Centralize workforce organization, site awareness and internal security operations.',
    ],
    capabilities: [
      {
        title: 'Security Company Operations',
        description: 'Structured workspace for managing internal operational records and sites.',
        verifiedState: 'Test Deployment / Pending Full Audit',
      },
      {
        title: 'Guard Workforce Management',
        description: 'Organizing guard profiles, assignments and operational coordination.',
        verifiedState: 'Test Deployment / Pending Full Audit',
      },
      {
        title: 'Owner Operational Dashboard',
        description: 'Management overview with map-focused visibility for leadership decisions.',
        verifiedState: 'Design Direction & Test Build',
      },
      {
        title: 'Mobile-Friendly Guard Interface',
        description: 'Simplified responsive experience built for practical smartphone usage on shift.',
        verifiedState: 'Design Direction & Test Build',
      },
    ],
    userExperienceNote:
      'Designed around distinct operational contexts: dense, scannable oversight views for managers at a desk, and high-contrast, touch-friendly layouts for field guards operating on mobile devices.',
    architectureSummary:
      'Built as a responsive web platform separating owner oversight workflows from mobile guard views, deployed via Vercel for iterative testing.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    role: 'Product Design, Architecture & Software Development',
    futureDirection: [
      'Complete verification of the test deployment and document each active module.',
      'Replace schematic previews with approved, real application screenshots.',
      'Validate field usability and connectivity resilience with security supervisors.',
    ],
    disclaimer:
      'Important: The referenced link is a test deployment environment and not a claim of full commercial production rollout.',
    liveUrl: {
      url: 'https://samley-guard-os.vercel.app',
      label: 'Open Test Deployment',
      isTestDeployment: true,
      requiresVerificationNote: 'Test deployment previously discussed — verify availability before public promotion.',
    },
    featured: true,
    visuals: [
      {
        id: 'sgos-arch',
        title: 'Dual-Surface Operations Schematic',
        caption:
          'Conceptual overview of how owner oversight and mobile guard workflows align in Samley Guard OS. Not a live screenshot.',
        kind: 'architecture',
        layers: [
          { label: 'Owner Dashboard', detail: 'Workforce Overview · Site Map Focus · Operations' },
          { label: 'Field Guard Interface', detail: 'Mobile-Friendly Layout · Shift Activities' },
          { label: 'Operations Core', detail: 'Personnel · Sites · Assignment Coordination' },
        ],
      },
      {
        id: 'sgos-flow',
        title: 'Coordination Loop',
        caption: 'Intended operational loop connecting headquarters oversight with field personnel.',
        kind: 'workflow',
        layers: [
          { label: '01. Assign', detail: 'Workforce & Site Allocation' },
          { label: '02. Monitor', detail: 'Owner Operational & Map View' },
          { label: '03. Secure', detail: 'Consistent Field Activity Records' },
        ],
      },
    ],
  },
  {
    slug: 'samtill-pos',
    name: 'SamTill POS',
    shortTitle: 'SamTill POS',
    categories: ['POS & Retail Technology', 'Business Management Systems'],
    ownership: 'SamTeck Product',
    status: 'Test Deployment',
    statusNote:
      'A web deployment URL has previously been discussed; hardware integration readiness and live accessibility should be confirmed before production claims.',
    shortDescription:
      'A point-of-sale and retail management solution designed to support shop operations, sales processing, receipt printing and inventory management.',
    overview:
      'SamTill POS is built to address everyday retail operations for shops that need reliable product management, smooth checkout processing and practical stock visibility without bloated enterprise complexity.',
    problemStatement:
      'Independent retailers and growing shops need checkout tools that remain fast at the counter while still keeping stock quantities and payment records organized across daily shifts.',
    solutionSummary:
      'A focused retail POS platform encompassing product catalogues, counter sales processing, cash and payment workflows, inventory tracking and planned desktop packaging with hardware integration considerations.',
    objectives: [
      'Speed up everyday counter sales and checkout workflows.',
      'Keep product records and stock levels aligned with daily sales activity.',
      'Support receipt printing and practical retail payment flows.',
      'Explore desktop packaging paths suited to dedicated shop terminals.',
    ],
    capabilities: [
      {
        title: 'Product Management',
        description: 'Catalog organization, pricing records and structured item lookup.',
        verifiedState: 'In Scope / Verify Live Status',
      },
      {
        title: 'Sales Processing',
        description: 'Counter checkout interface for recording customer transactions.',
        verifiedState: 'In Scope / Verify Live Status',
      },
      {
        title: 'Inventory Tracking',
        description: 'Monitoring product stock movement linked to retail operations.',
        verifiedState: 'In Scope / Verify Live Status',
      },
      {
        title: 'Cash & Payment Workflows',
        description: 'Recording cash and supported payment transactions at checkout.',
        verifiedState: 'In Scope / Verify Live Status',
      },
      {
        title: 'Receipt Printing & Hardware Integration',
        description: 'Compatibility planning for thermal printers and retail peripherals.',
        verifiedState: 'Pending Hardware Verification',
      },
      {
        title: 'Desktop Application Packaging',
        description: 'Packaging direction for dedicated counter computers.',
        verifiedState: 'Pending Verification',
      },
    ],
    userExperienceNote:
      'Prioritizes quick product selection, unmistakable transaction totals and reduced click depth during busy shop periods.',
    architectureSummary:
      'Modern React and TypeScript frontend architecture geared toward responsive counter screens, with Vercel web deployment and exploration of desktop terminal packaging.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Vercel'],
    role: 'Product Architecture, Interface Design & Full-Stack Development',
    futureDirection: [
      'Verify hardware peripheral integrations across tested thermal printers and scanners.',
      'Document verified live modules with authentic retail terminal screenshots.',
      'Strengthen offline-resilient workflows for intermittent shop connectivity.',
    ],
    disclaimer:
      'Hardware integrations and desktop packaging status must be independently verified before representing them as fully operational for all devices.',
    liveUrl: {
      url: 'https://main-pos-system.vercel.app',
      label: 'Open Deployment Link',
      isTestDeployment: true,
      requiresVerificationNote: 'Previously discussed deployment URL — verify current accessibility before public promotion.',
    },
    featured: true,
    visuals: [
      {
        id: 'stpos-arch',
        title: 'Retail Operations Architecture',
        caption:
          'Conceptual schematic mapping counter checkout, inventory records and hardware peripherals for SamTill POS. Not a live screenshot.',
        kind: 'architecture',
        layers: [
          { label: 'Counter Interface', detail: 'Product Lookup · Cart · Payment Workflows' },
          { label: 'Retail Core', detail: 'Sales Ledger · Inventory Tracking · Catalog' },
          { label: 'Peripheral Layer', detail: 'Receipt Printing & Desktop Packaging Path' },
        ],
      },
      {
        id: 'stpos-flow',
        title: 'Checkout & Stock Flow',
        caption: 'Intended retail transaction lifecycle from item selection to stock update.',
        kind: 'workflow',
        layers: [
          { label: '01. Select', detail: 'Catalog Lookup & Quantity Entry' },
          { label: '02. Settle', detail: 'Cash / Payment Workflow Recording' },
          { label: '03. Receipt', detail: 'Printer Output (Hardware-Verified)' },
          { label: '04. Update', detail: 'Inventory & Daily Sales Summary' },
        ],
      },
    ],
  },
  {
    slug: 'samleybook',
    name: 'SamleyBook',
    shortTitle: 'SamleyBook',
    categories: ['SaaS Products', 'Business Management Systems'],
    ownership: 'SamTeck Product',
    status: 'In Development',
    statusNote:
      'Product direction and public booking route structure are documented; full production domain and notification workflows are pending verification.',
    shortDescription:
      'An appointment booking and business management SaaS product built for appointment-based businesses such as salons, barbershops and spas.',
    overview:
      'SamleyBook aims to replace back-and-forth messaging and manual appointment notebooks with a clean self-service booking link and structured schedule workspace for service-oriented businesses.',
    problemStatement:
      'Salons, barbershops and spas regularly lose time and bookings when scheduling relies strictly on phone calls or scattered chat threads. Clients want simple availability checks, and business owners need predictable daily schedules.',
    solutionSummary:
      'A multi-tenant SaaS concept giving each registered business a dedicated public booking page paired with an internal schedule management dashboard and workflow notifications.',
    objectives: [
      'Provide clean, shareable public booking pages for service businesses.',
      'Streamline appointment creation, review and schedule management.',
      'Design a sustainable subscription-ready SaaS foundation.',
    ],
    capabilities: [
      {
        title: 'Public Business Booking Pages',
        description: 'Slug-based booking pages allowing clients to request or book appointments.',
        verifiedState: 'In Development',
      },
      {
        title: 'Appointment Management',
        description: 'Organized view for managing incoming bookings and daily service slots.',
        verifiedState: 'In Development',
      },
      {
        title: 'Business Dashboard',
        description: 'Central workspace for service listings, schedules and booking oversight.',
        verifiedState: 'In Development',
      },
      {
        title: 'Booking Workflows & Notifications',
        description: 'Structured confirmation and reminder workflow direction.',
        verifiedState: 'Product Direction / Pending Verification',
      },
    ],
    userExperienceNote:
      'Public booking routes are crafted to be mobile-first and frictionless so clients arriving from social media links can review services and submit a booking swiftly.',
    architectureSummary:
      'Multi-tenant web application design supporting business-specific public routes backed by structured relational records.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Supabase'],
    role: 'Product Concept, UX Design & Software Development',
    futureDirection: [
      'Confirm and verify the production domain before publishing full booking URLs.',
      'Verify notification delivery channels and calendar conflict handling.',
      'Publish genuine screenshots of both public booking and owner views.',
    ],
    bookingPathNote:
      'Previously discussed public booking route pattern: /b/samteck-bei4 (full production domain not yet verified, so no external link is published here).',
    featured: true,
    visuals: [
      {
        id: 'sbook-arch',
        title: 'Booking Platform Structure',
        caption:
          'Conceptual schematic showing the relationship between public business booking pages and the owner scheduling workspace. Not a live screenshot.',
        kind: 'architecture',
        layers: [
          { label: 'Public Layer', detail: 'Shareable Business Booking Routes (/b/:slug)' },
          { label: 'Workflow Engine', detail: 'Slot Selection · Booking Status · Notifications' },
          { label: 'Owner Workspace', detail: 'Services · Daily Schedule · Business Settings' },
        ],
      },
    ],
  },
  {
    slug: 'qusar-pos',
    name: 'Qusar POS / QusarShop',
    shortTitle: 'Qusar POS',
    categories: ['POS & Retail Technology', 'Client Projects'],
    ownership: 'Client Association',
    status: 'Client Project',
    statusNote:
      'Associated with Qusar Ventures. Published strictly as high-level technical overview pending owner permission for any identifiable client materials.',
    shortDescription:
      'A retail point-of-sale solution associated with Qusar Ventures covering retail sales, product and inventory management, receipts and payment workflows.',
    overview:
      'Qusar POS / QusarShop represents retail software engineering work focused on streamlining sales processing, inventory organization and payment handling for retail operations associated with Qusar Ventures.',
    problemStatement:
      'Retail environments require structured sales tracking, reliable stock updates and clear checkout handling across cash and mobile payment workflows.',
    solutionSummary:
      'A practical point-of-sale system tailored around retail catalog management, receipt printing, inventory tracking and payment workflows.',
    objectives: [
      'Support clear daily retail sales and checkout workflows.',
      'Maintain organized product and inventory visibility.',
      'Accommodate cash, mobile payment flows and hardware considerations.',
    ],
    capabilities: [
      {
        title: 'Retail Sales Workflows',
        description: 'Checkout processing tailored to everyday shop operations.',
        verifiedState: 'High-Level Summary',
      },
      {
        title: 'Product & Inventory Management',
        description: 'Tracking products and stock quantities across retail activity.',
        verifiedState: 'High-Level Summary',
      },
      {
        title: 'Receipt Printing & Payments',
        description: 'Support direction for cash, mobile payments and receipt hardware.',
        verifiedState: 'Pending Verification / Client Clearance',
      },
    ],
    userExperienceNote:
      'No confidential business data, pricing, transaction records or proprietary client screenshots are published here.',
    architectureSummary:
      'Engineered with modern web application patterns focused on retail speed, structured inventory records and peripheral compatibility.',
    techStack: ['React', 'TypeScript', 'PostgreSQL'],
    role: 'Software Development & Retail System Engineering',
    futureDirection: [
      'Obtain explicit permission before publishing any identifiable brand visuals or screenshots.',
    ],
    disclaimer:
      'Ownership Distinction: This project is associated with Qusar Ventures and does not imply that Qusar Ventures is owned by Samson Egbetorke or SamTeck Technology Limited. No confidential business data is disclosed.',
    featured: false,
    visuals: [
      {
        id: 'qusar-arch',
        title: 'High-Level Retail Flow',
        caption:
          'Abstract workflow diagram representing general retail POS architecture without disclosing any proprietary client data.',
        kind: 'workflow',
        layers: [
          { label: '01. Catalog', detail: 'Product & Stock Organization' },
          { label: '02. Checkout', detail: 'Cash & Mobile Payment Flows' },
          { label: '03. Output', detail: 'Receipt Printing & Sales Records' },
        ],
      },
    ],
  },
  {
    slug: 'korle-bu-wayfinding',
    name: 'Korle Bu Smart Wayfinding Concept',
    shortTitle: 'Korle Bu Wayfinding',
    categories: ['Concepts & Research'],
    ownership: 'Independent Concept',
    status: 'Concept',
    statusNote:
      'Independent proposed concept only. Not officially approved, endorsed, partnered with or deployed by Korle Bu Teaching Hospital.',
    shortDescription:
      'A non-clinical hospital navigation concept exploring entrance LED displays, QR-based mobile guidance and interactive mapping to help visitors locate buildings.',
    overview:
      'Large multi-building hospital campuses can be overwhelming for first-time visitors, patients and families. This independent concept explores how public, non-clinical spatial mapping and QR-initiated mobile routes could simplify campus orientation.',
    problemStatement:
      'Visitors navigating expansive hospital grounds frequently struggle to identify the correct building, block or entrance path, leading to delays and unnecessary stress for both visitors and reception staff.',
    solutionSummary:
      'A proposed two-part non-clinical experience pairing an entrance LED overview display with QR codes that hand off interactive building discovery and walking routes to a visitor’s own mobile browser.',
    objectives: [
      'Explore accessible, non-clinical wayfinding for large public campuses.',
      'Enable zero-install mobile navigation triggered via entrance QR codes.',
      'Evaluate open geospatial technologies for building and route visualization.',
    ],
    capabilities: [
      {
        title: 'Entrance LED Display Concept',
        description: 'Clear campus overview showing major buildings and visitor orientation points.',
        verifiedState: 'Concept Only',
      },
      {
        title: 'QR-Based Mobile Handoff',
        description: 'Opening a lightweight mobile web map without requiring app store downloads.',
        verifiedState: 'Concept Only',
      },
      {
        title: 'Interactive Map & Building Discovery',
        description: 'Searchable campus landmarks and non-clinical public locations.',
        verifiedState: 'Concept Only',
      },
      {
        title: 'Proposed Walking Routes',
        description: 'Evaluating GeoJSON and routing integrations for clear path guidance.',
        verifiedState: 'Research Direction',
      },
    ],
    userExperienceNote:
      'Explicitly limited to public, non-clinical campus geography. The concept does not involve or assume access to patient data, hospital records or clinical systems.',
    architectureSummary:
      'Proposed technology direction centers on React for the responsive web interface, MapLibre GL JS for vector rendering, OpenStreetMap public geographic data, GeoJSON overlays and routing integrations where available.',
    techStack: ['React', 'TypeScript', 'MapLibre GL JS', 'OpenStreetMap', 'GeoJSON'],
    role: 'Concept Originator, UX Direction & Technical Research',
    futureDirection: [
      'Prototype campus data modeling using open public geospatial layers.',
      'Conduct formal stakeholder discussions only if invited or authorized.',
    ],
    disclaimer:
      'Important Notice: This is an independent concept and research proposal. It does NOT represent official Korle Bu Teaching Hospital approval, endorsement, partnership, deployment or access to any hospital clinical systems or records.',
    featured: true,
    visuals: [
      {
        id: 'kb-arch',
        title: 'Non-Clinical Wayfinding Concept Diagram',
        caption:
          'Conceptual technical architecture showing entrance LED orientation, QR mobile handoff and open geospatial map layers. Not a deployed hospital system.',
        kind: 'architecture',
        layers: [
          { label: 'Entrance Orientation', detail: 'Proposed LED Campus Overview + QR Trigger' },
          { label: 'Mobile Web Map', detail: 'React + MapLibre GL JS (Zero App Install)' },
          { label: 'Public Spatial Data', detail: 'OpenStreetMap · GeoJSON · Non-Clinical Routes' },
        ],
      },
    ],
  },
];

export const clientWorkItems: ClientWorkItem[] = [
  {
    id: 'elis-mccorniel',
    clientName: 'Elis MCCorniel Consult Ltd.',
    projectType: 'Client Website Development',
    description:
      'Client website engagement previously discussed. Listed separately from personally owned SamTeck Technology Limited products.',
    websiteUrl: 'https://www.elismccornielconsultltd.com',
    verificationNote: 'Verify current live URL status before promoting publicly.',
    permissionNote:
      'Publish detailed scope and screenshots only after confirming client permission for public case-study material.',
  },
];
