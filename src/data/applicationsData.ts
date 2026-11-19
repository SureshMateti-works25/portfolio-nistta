import type { Application } from '../types';

export const applicationsData: Application[] = [
  // 1. HOSPITAL MANAGEMENT
  {
    id: 'nistta-carematrix',
    title: 'Nistta CareMatrix EHR',
    tagline: 'Multi-Specialty Hospital ERP, Bed Occupancy & Clinical Flow Engine',
    domain: 'Hospital Management',
    category: 'Healthcare',
    industryId: 'hospital-management',
    serviceType: ['Web SaaS', 'Mobile App', 'AI Automation'],
    description: 'CareMatrix is an enterprise hospital operating system orchestrating patient IPD/OPD journeys, floor-wise visual bed matrix, intensive care telemetry feeds, emergency triage prioritization, and insurance TPA cashless authorization.',
    heroImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Real-time graphical ward & ICU bed allocation grid with oxygen status',
      'NABH/HL7 FHIR compliant clinical charting and doctor CPOE order entry',
      'Integrated pharmacy dispensing with allergy alerts and dosage checking',
      'Cashless TPA insurance pre-auth tracking with direct insurer claim gateway',
      'Doctor rounds iPad application with biometric sign-off for treatment sheets'
    ],
    techStack: ['React 19', 'Next.js', 'FastAPI (Python)', 'PostgreSQL', 'Redis', 'Docker', 'WebSockets', 'AWS HIPAA Cloud'],
    clientImpact: [
      { metric: '45%', label: 'Faster Patient Admission' },
      { metric: '99.4%', label: 'Billing Accuracy' },
      { metric: '14 mins', label: 'Average Emergency Triage Time' }
    ],
    architecture: {
      client: 'React 19 + Tailwind v4 + Vite with offline service workers for critical ward stations',
      backend: 'Python FastAPI microservices with event-driven Kafka message queue',
      database: 'PostgreSQL with TimescaleDB for continuous vitals telemetry storage',
      aiCloud: 'AWS ECS Fargate with HIPAA-compliant encryption at rest and in transit'
    },
    isFlagship: true
  },

  // 2. CLINIC MANAGEMENT
  {
    id: 'nistta-omniclinic',
    title: 'Nistta OmniClinic MedDesk',
    tagline: 'Agile OPD Queue, Digital Prescription & Patient Follow-up Suite',
    domain: 'Clinic Management',
    category: 'Healthcare',
    industryId: 'clinic-management',
    serviceType: ['Web SaaS', 'Mobile App'],
    description: 'Designed for single-doctor clinics and multi-specialty polyclinics, OmniClinic replaces paper chaos with a rapid token calling display, an intelligent 45-second digital prescription pad, and automatic WhatsApp health reminders.',
    heroImage: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Dynamic TV display token calling screen with multilingual voice announcements',
      'Pre-populated medicine library with brand-to-generic converter & contraindication check',
      'Patient WhatsApp messaging with instant PDF prescription & lab test instructions',
      'Integrated UPI QR code generator on prescription printouts for contactless billing',
      'Pediatric vaccination schedule generator with automated due-date alerts'
    ],
    techStack: ['Flutter', 'Node.js', 'TypeScript', 'PostgreSQL', 'Twilio WhatsApp API', 'Google Cloud'],
    clientImpact: [
      { metric: '60%', label: 'Cut in Patient Waiting Time' },
      { metric: '45 sec', label: 'Average Prescription Creation Time' },
      { metric: '+38%', label: 'Patient Return Rate' }
    ],
    architecture: {
      client: 'Cross-platform Flutter application for tablet/mobile and Next.js web portal',
      backend: 'Node.js Express + TypeScript with serverless edge functions',
      database: 'PostgreSQL with JSONB drug interaction database',
      aiCloud: 'Google Cloud Run with automatic zero-idle scaling'
    },
    isFlagship: false
  },

  // 3. CLINICAL APPLICATIONS & LABS
  {
    id: 'nistta-labpulse',
    title: 'Nistta LabPulse LIMS',
    tagline: 'High-Throughput Pathology LIMS with Analyzer Interfacing & PACS',
    domain: 'Clinical Applications',
    category: 'Healthcare',
    industryId: 'clinical-applications',
    serviceType: ['Web SaaS', 'AI Automation'],
    description: 'LabPulse is a high-precision Laboratory Information Management System (LIMS) connecting automated blood, urine, and molecular biochemistry analyzers with zero manual data entry, barcode tracking, and encrypted diagnostic report delivery.',
    heroImage: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Bidirectional RS232 / TCP-IP interfacing with Roche, Sysmex, and Abbott analyzers',
      'Barcoded sample vacutainer tracking through collection, centrifuge, and testing',
      'Pathologist multi-level digital signature sign-off with critical panic-value alerts',
      'Cloud DICOM Web PACS viewer supporting multi-slice CT/MRI rendering in browser',
      'Automated SMS with tamper-proof QR code for instant patient report verification'
    ],
    techStack: ['React', 'Python', 'Cornerstone.js (DICOM)', 'PostgreSQL', 'Docker', 'HL7 MLLP'],
    clientImpact: [
      { metric: '3x', label: 'Faster Report Delivery' },
      { metric: '99.99%', label: 'Barcode Sample Match' },
      { metric: '0', label: 'Manual Transcription Errors' }
    ],
    architecture: {
      client: 'React web application with WebGL medical imaging renderer',
      backend: 'Python microservice listening on MLLP/HL7 analyzer socket streams',
      database: 'PostgreSQL with AWS S3 encrypted DICOM image object storage',
      aiCloud: 'AWS GovCloud / Healthcare compliant dedicated VPC'
    },
    isFlagship: false
  },

  // 4. PATIENT ENGAGEMENT
  {
    id: 'nistta-vitallink',
    title: 'Nistta VitalLink Patient Portal',
    tagline: 'Telehealth, Wearable Health Sync & Interactive Patient Engagement',
    domain: 'Patient Engagement',
    category: 'Healthcare',
    industryId: 'patient-engagement',
    serviceType: ['Mobile App', 'Website', 'AI Automation'],
    description: 'VitalLink is an award-winning patient empowerment mobile application that enables individuals to consult specialists via HD WebRTC video, sync Apple Health / Google Fit vitals, schedule lab home collections, and receive AI-driven triage advice.',
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Encrypted end-to-end HD video doctor consultation with in-call file exchange',
      'Biometric integration syncing blood pressure, blood sugar, and SpO2 from wearables',
      'Smart pill dispenser alerts with gamified compliance streaks and rewards',
      'AI triage symptom assessment powered by fine-tuned clinical medical models',
      'Family health locker with permission-based record sharing between relatives'
    ],
    techStack: ['Flutter (iOS/Android)', 'WebRTC', 'Node.js', 'FastAPI', 'Redis', 'Firebase'],
    clientImpact: [
      { metric: '74%', label: 'Boost in Medicine Adherence' },
      { metric: '4.9 ★', label: 'App Store Rating across 180k users' },
      { metric: '-31%', label: 'Unplanned Hospital Readmissions' }
    ],
    architecture: {
      client: 'Flutter cross-platform application with native Apple HealthKit & Android Health Connect sync',
      backend: 'Node.js WebRTC signaling server + Python FastAPI for AI triage logic',
      database: 'MongoDB Atlas with encrypted medical document storage in Supabase',
      aiCloud: 'Self-hosted LLM fine-tuned on clinical guidelines with zero data leak guarantees'
    },
    isFlagship: true
  },

  // 5. REAL ESTATE & BUILDERS
  {
    id: 'nistta-propnex',
    title: 'Nistta PropNex 3D',
    tagline: 'Immersive Real Estate Portal, Virtual Walkthroughs & Inventory OS',
    domain: 'Real Estate',
    category: 'Real Estate',
    industryId: 'real-estate',
    serviceType: ['Website', 'Web SaaS', 'Mobile App'],
    description: 'PropNex 3D transforms real estate marketing into an interactive experience. Prospective buyers can explore 3D architectural floor plans, examine sunlight patterns, verify live apartment unit availability, and reserve units with online token payments.',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Interactive WebGL 3D building model with floor-by-floor unit clickability',
      'Sunlight simulation showing natural lighting at different hours of the day',
      'Live apartment unit lock system preventing simultaneous booking collisions',
      'Customizable EMI loan calculator with instant pre-approval integration',
      'Automated digital builder KYC verification and payment milestone schedule'
    ],
    techStack: ['Three.js', 'Next.js 15', 'React 19', 'Tailwind CSS', 'PostgreSQL', 'Stripe / Razorpay'],
    clientImpact: [
      { metric: '+52%', label: 'Inquiry-to-Site-Visit Conversion' },
      { metric: '4.2 min', label: 'Average Buyer Dwell Time' },
      { metric: '$140M+', label: 'Real Estate Booked Through System' }
    ],
    architecture: {
      client: 'Next.js 15 App Router with Three.js WebGL rendering for 3D walkthroughs',
      backend: 'TypeScript Node.js with distributed Redis locking for unit inventory reservation',
      database: 'PostgreSQL with PostGIS for spatial neighborhood and amenity search',
      aiCloud: 'Vercel Edge Deployment with Cloudflare CDN for 3D asset caching'
    },
    isFlagship: true
  },

  // 6. PROPERTY DEALERS & BROKERS
  {
    id: 'nistta-brokerdesk',
    title: 'Nistta BrokerDesk CRM',
    tagline: 'Smart Broker Matchmaking, Lead Pipeline & Instant PDF Brochures',
    domain: 'Property Dealers',
    category: 'Real Estate',
    industryId: 'property-dealers',
    serviceType: ['Mobile App', 'Web SaaS'],
    description: 'Built specifically for high-volume property dealers and commercial real estate brokers. Automatically pairs buyer budgets with verified seller properties, sends branded WhatsApp PDFs in 2 seconds, and calculates commission splits.',
    heroImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Intelligent matching engine pairing client preferences with seller inventory',
      '1-click branded brochure builder outputting photo watermarks and floor plan sheets',
      'Interactive deal pipeline board with stage-based commission tracking',
      'WhatsApp Business API integration for automated follow-ups and viewing schedules',
      'Map view of all active property listings in the broker territory'
    ],
    techStack: ['React Native', 'Node.js', 'PostgreSQL', 'Puppeteer (PDF Engine)', 'AWS S3'],
    clientImpact: [
      { metric: '2.4x', label: 'Faster Deal Close Rate' },
      { metric: '98%', label: 'Lead Follow-up Rate' },
      { metric: '2 sec', label: 'Branded Brochure Generation' }
    ],
    architecture: {
      client: 'React Native mobile application for on-the-go property agents',
      backend: 'Node.js Express with automated headless browser for PDF generation',
      database: 'PostgreSQL with full-text search indexing on location and amenities',
      aiCloud: 'AWS ECS with automated WhatsApp webhook listeners'
    },
    isFlagship: false
  },

  // 7. CONSTRUCTIONS & CIVIL CONTRACTING
  {
    id: 'nistta-civicbuild',
    title: 'Nistta CivicBuild SiteOS',
    tagline: 'Construction Daily Progress Reports, BOQ Tracking & Material Audits',
    domain: 'Constructions',
    category: 'Real Estate',
    industryId: 'constructions',
    serviceType: ['Mobile App', 'Web SaaS'],
    description: 'CivicBuild connects construction head offices with on-site supervisors. Features offline-capable Daily Progress Reports (DPR), GPS-stamped photo logs, steel and cement consumption audits, and contractor milestone measurement books.',
    heroImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'GPS-verified Daily Progress Report (DPR) with offline photo uploads',
      'Real-time Bill of Quantities (BOQ) variance tracking against material purchases',
      'Sub-contractor digital Measurement Book (MB) with hierarchical approvals',
      'Equipment and heavy machinery rental logbook with fuel tracking',
      'Health, Safety & Environment (HSE) incident logging with corrective action alerts'
    ],
    techStack: ['Flutter', 'Python FastAPI', 'PostgreSQL', 'MinIO Object Storage', 'Docker'],
    clientImpact: [
      { metric: '-24%', label: 'Reduction in Material Wastage' },
      { metric: '100%', label: 'GPS-Verified Site Progress' },
      { metric: '5x', label: 'Faster Contractor Payment Clearances' }
    ],
    architecture: {
      client: 'Flutter mobile application with offline SQLite database and image compression',
      backend: 'Python FastAPI with automated async task worker queue (Celery)',
      database: 'PostgreSQL with strict audit logs and cryptographic signature verification',
      aiCloud: 'Self-hosted Docker swarm on dedicated Linux infrastructure'
    },
    isFlagship: false
  },

  // 8. HOUSING SOCIETY MANAGEMENT
  {
    id: 'nistta-mysociety',
    title: 'Nistta MySociety GatePass',
    tagline: 'Gated Community Gate Security, Maintenance Invoicing & Resident Perks',
    domain: 'Housing Society Management',
    category: 'Real Estate',
    industryId: 'housing-society-management',
    serviceType: ['Mobile App', 'Web SaaS'],
    description: 'MySociety is a modern community management ecosystem deployed across 250+ apartment complexes. Delivers instantaneous visitor passcodes, guard intercom VoIP calling, automated society maintenance dues billing, and clubhouse facility reservations.',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'One-tap resident approval for delivery agents, guests, and daily household staff',
      'Automatic license plate recognition (ALPR) camera integration for resident cars',
      'Automated maintenance billing with integrated UPI payment & zero delay receipts',
      'Clubhouse, badminton court, and banquet hall slot booking with deposit logic',
      'Digital society noticeboard with poll voting and emergency SOS broadcast'
    ],
    techStack: ['React Native', 'WebSockets', 'Go (Golang)', 'PostgreSQL', 'Redis Pub/Sub', 'AWS'],
    clientImpact: [
      { metric: '99.2%', label: 'On-Time Dues Collection' },
      { metric: '8 sec', label: 'Average Visitor Verification' },
      { metric: '250+', label: 'Residential Societies Powered' }
    ],
    architecture: {
      client: 'React Native resident app + Android kiosk app for security gates',
      backend: 'High-concurrency Golang microservices with Redis Pub/Sub for sub-100ms notifications',
      database: 'PostgreSQL with multi-tenant schema partitioning per residential society',
      aiCloud: 'AWS ECS with Twilio Voice WebRTC for guard-to-resident intercom fallback'
    },
    isFlagship: true
  },

  // 9. SALOON & HAIR STUDIOS
  {
    id: 'nistta-glowcraft',
    title: 'Nistta GlowCraft Salon OS',
    tagline: 'Smart Stylist Chair Calendar, Chemical Inventory & Client Hair History',
    domain: 'Saloon',
    category: 'Lifestyle',
    industryId: 'saloon',
    serviceType: ['Mobile App', 'Web SaaS'],
    description: 'GlowCraft elevates high-end salons and barbershops with multi-chair visual appointment calendars, customer hair color formula records, stylist incentive commission calculators, and automated 30-day WhatsApp rebooking.',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Interactive drag-and-drop chair booking timeline showing stylist availability',
      'Client digital hair profile: formula ratios, allergy warnings, and before/after photos',
      'Automated stylist tiered commission calculation based on daily services completed',
      'Inventory depletion tracking for expensive keratin, balayage, and color bottles',
      'WhatsApp automated rebooking engine targeting clients exactly 28 days post-visit'
    ],
    techStack: ['React 19', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    clientImpact: [
      { metric: '96%', label: 'Weekend Chair Utilization' },
      { metric: '+42%', label: 'Client Retention Improvement' },
      { metric: '-18%', label: 'Color Product Wastage' }
    ],
    architecture: {
      client: 'React 19 touch-optimized iPad POS interface and client mobile web booking',
      backend: 'Node.js serverless functions with scheduled cron jobs for rebooking triggers',
      database: 'PostgreSQL with Supabase real-time subscriptions for instant calendar updates',
      aiCloud: 'Vercel Edge Network with Cloudinary for client hair transformation photo storage'
    },
    isFlagship: false
  },

  // 10. NAIL STUDIOS & AESTHETIC LOUNGES
  {
    id: 'nistta-nailvogue',
    title: 'Nistta NailVogue Studio',
    tagline: 'Interactive Nail Art Visualizer, Artist Portfolios & Tiered Booking',
    domain: 'Nail Studio',
    category: 'Lifestyle',
    industryId: 'nail-studio',
    serviceType: ['Mobile App', 'Website'],
    description: 'NailVogue is a visual-first booking and studio management app for bespoke nail art, gel extensions, and aesthetic bars. Features interactive shade visualizers, artist portfolio galleries, and mandatory booking deposits.',
    heroImage: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Interactive visual nail art menu with clear tier pricing based on complexity',
      'Mandatory appointment deposit engine eliminating expensive no-show slots',
      'Nail artist digital lookbook allowing clients to choose their favorite technician',
      'Gel extension duration countdown with safe soak-off reminders',
      'Loyalty VIP tiers with free nail gem perks and referral incentives'
    ],
    techStack: ['React 19', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Stripe', 'AWS S3'],
    clientImpact: [
      { metric: '-85%', label: 'Cut in Client No-Shows' },
      { metric: '+34%', label: 'Average Ticket Value' },
      { metric: '94%', label: 'Technician Schedule Fill Rate' }
    ],
    architecture: {
      client: 'React mobile-responsive web app with dynamic canvas nail color preview',
      backend: 'Node.js microservices with Stripe webhook listeners for instant deposits',
      database: 'MongoDB with high-resolution image metadata and artist review ratings',
      aiCloud: 'AWS CloudFront for fast image delivery across worldwide nail design trends'
    },
    isFlagship: false
  },

  // 11. GYM & FITNESS CENTERS
  {
    id: 'nistta-pulsefit',
    title: 'Nistta PulseFit Club OS',
    tagline: 'Biometric Turnstile Access, Auto-Debit Memberships & Trainer Workouts',
    domain: 'Gym',
    category: 'Lifestyle',
    industryId: 'gym',
    serviceType: ['Mobile App', 'Web SaaS', 'AI Automation'],
    description: 'PulseFit connects gym operations with IoT hardware. Features facial recognition turnstiles that grant access only to active memberships, automated recurring UPI/card auto-debits, and personal trainer workout apps.',
    heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'IoT turnstile controller with millisecond facial recognition check-in',
      'Auto-debit recurring membership engine with automated failed payment retries',
      'Member mobile app for Zumba, spinning, and CrossFit slot reservations',
      'Trainer workout and diet planner with animated exercise video library',
      'Gym floor peak hour crowd meter so members can choose quiet workout times'
    ],
    techStack: ['Flutter', 'Python', 'MQTT (IoT)', 'PostgreSQL', 'Redis', 'Docker'],
    clientImpact: [
      { metric: '88%', label: 'Auto-Debit Renewal Rate' },
      { metric: '100%', label: 'Elimination of Unpaid Gate Walk-ins' },
      { metric: '98%', label: 'Class Attendance Capacity' }
    ],
    architecture: {
      client: 'Flutter member app + Android kiosk interface for turnstile gate controllers',
      backend: 'Python FastAPI communicating with local edge gateway via MQTT protocol',
      database: 'PostgreSQL with Redis cache for sub-second biometric token verification',
      aiCloud: 'AWS IoT Core for managing distributed physical gym location controllers'
    },
    isFlagship: false
  },

  // 12. CAFE & BISTROS
  {
    id: 'nistta-aromaflow',
    title: 'Nistta AromaFlow Cafe POS',
    tagline: 'Table QR Ordering, Barista Kitchen Display System & Split Billing',
    domain: 'Cafe',
    category: 'Food & Beverage',
    industryId: 'cafe',
    serviceType: ['Web SaaS', 'Mobile App', 'Website'],
    description: 'AromaFlow is crafted for bustling specialty cafes and artisan coffee roasters. Guests scan a table QR code to customize their roasts and split bills, while baristas receive color-coded tickets on a Kitchen Display System (KDS).',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Contactless table QR ordering with deep milk/syrup modifier customization',
      'Barista Kitchen Display System (KDS) with sound chimes and prep timer badges',
      'Instant group split billing with individual Apple Pay / Google Pay / UPI checkout',
      'Digital stamp card loyalty that tracks every 10th coffee free automatically',
      'Live roasted bean inventory subtraction per espresso shot pulled'
    ],
    techStack: ['React 19', 'WebSockets', 'Go (Golang)', 'PostgreSQL', 'Tailwind CSS', 'Square / Stripe'],
    clientImpact: [
      { metric: '+35%', label: 'Faster Table Turnover' },
      { metric: '0.1%', label: 'Order Modifier Error Rate' },
      { metric: '64%', label: 'Direct Orders (Zero Aggregator Fee)' }
    ],
    architecture: {
      client: 'Ultra-lightweight React PWA for guests + Android tablet KDS app for baristas',
      backend: 'High-throughput Go server maintaining persistent WebSockets for live kitchen tickets',
      database: 'PostgreSQL with TimescaleDB for analyzing coffee sales trends by hour',
      aiCloud: 'Cloudflare Workers and Edge KV for zero-latency menu loading'
    },
    isFlagship: true
  },

  // 13. GROCERY & QUICK COMMERCE
  {
    id: 'nistta-freshcart',
    title: 'Nistta FreshCart Supermart',
    tagline: 'Hyperlocal Grocery Storefront, Dark Store Picking & Delivery App',
    domain: 'Grocery',
    category: 'Retail',
    industryId: 'grocery',
    serviceType: ['Mobile App', 'Web SaaS', 'AI Automation'],
    description: 'FreshCart powers independent supermarkets and quick commerce dark stores. Synchronizes physical shelf barcodes with mobile customer apps, optimizes warehouse picking paths, and tracks delivery couriers in real time.',
    heroImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Real-time physical POS and online stock synchronization with zero overselling',
      'Warehouse picker mobile app with optimal aisle route traversal sorting',
      'Delivery agent mobile app with turn-by-turn navigation and OTP handoff',
      'Perishable fruit and dairy shelf-life countdown with dynamic flash discount sales',
      'Customer re-order cart populated with previously purchased weekly essentials'
    ],
    techStack: ['Flutter', 'Node.js', 'PostgreSQL', 'Redis', 'Google Maps API', 'Firebase'],
    clientImpact: [
      { metric: '3.5 min', label: 'Average Warehouse Picking Time' },
      { metric: '99.8%', label: 'Inventory Match Accuracy' },
      { metric: '-30%', label: 'Fresh Produce Spoilage Loss' }
    ],
    architecture: {
      client: 'Flutter cross-platform apps for customer shopping, warehouse picking, and delivery couriers',
      backend: 'Node.js microservices with distributed Redis queue for order dispatching',
      database: 'PostgreSQL with spatial PostGIS querying for delivery geo-fencing',
      aiCloud: 'Google Cloud Platform with auto-scaling Kubernetes cluster'
    },
    isFlagship: false
  },

  // 14. GAS DISTRIBUTION & UTILITIES
  {
    id: 'nistta-vayugas',
    title: 'Nistta VayuGas Distribution OS',
    tagline: 'LPG Cylinder Barcoding, Delivery Route Clustering & Safety Audits',
    domain: 'Gas Distribution',
    category: 'Logistics',
    industryId: 'gas-distribution',
    serviceType: ['Mobile App', 'Web SaaS', 'AI Automation'],
    description: 'VayuGas is an industrial software platform engineered for LPG, medical oxygen, and industrial gas agencies. Every cylinder is barcoded to monitor tare weight, test dates, and returns, with AI route clustering cutting delivery vehicle fuel costs.',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Barcoded cylinder life-cycle tracking preventing asset loss and theft',
      'AI algorithm clustering deliveries into optimal geographic vehicle routes',
      'Delivery driver mobile app recording cylinder serial numbers upon handover',
      'Statutory pressure testing schedule alerts compliant with petroleum safety rules',
      'Customer refill booking app with real-time delivery truck arrival ETA'
    ],
    techStack: ['Flutter', 'Python FastAPI', 'PostgreSQL', 'OR-Tools (Routing)', 'Docker'],
    clientImpact: [
      { metric: '0%', label: 'Cylinder Asset Loss' },
      { metric: '-26%', label: 'Vehicle Delivery Fuel Costs' },
      { metric: '100%', label: 'Statutory Safety Compliance' }
    ],
    architecture: {
      client: 'Rugged Flutter Android app with offline barcode scanning camera library',
      backend: 'Python FastAPI integrating Google OR-Tools for traveling salesperson routing optimization',
      database: 'PostgreSQL with partitioning on millions of historic cylinder serial scans',
      aiCloud: 'Dockerized microservices hosted on high-reliability cloud servers'
    },
    isFlagship: true
  },

  // 15. TRANSPORT AGENCY & CARGO FREIGHT
  {
    id: 'nistta-fleettransit',
    title: 'Nistta FleetTransit 360',
    tagline: 'Consignment Bilty (LR), Fleet Telematics & Trip Profitability TMS',
    domain: 'Transport Agency',
    category: 'Logistics',
    industryId: 'transport-agency',
    serviceType: ['Web SaaS', 'Mobile App'],
    description: 'FleetTransit is a complete freight and transport agency management system. From generating GST-compliant digital Lorry Receipts (LR/Bilty) to monitoring driver diesel cards and collecting digital proof-of-delivery (POD), it secures agency margins.',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Sub-10 second digital Lorry Receipt (LR / Bilty) generator with GST e-Way bill sync',
      'Driver mobile app uploading signed stamped Proof of Delivery (POD) photos',
      'GPS vehicle tracking with automated geofence entry and exit timestamping',
      'Trip advance, diesel card balance, and toll expense automated reconciliation',
      'Shipper self-service consignment tracking portal with live status updates'
    ],
    techStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Fastag API', 'AWS'],
    clientImpact: [
      { metric: 'Same-Day', label: 'Client Freight Invoicing' },
      { metric: '-19%', label: 'Diesel Card Leakage' },
      { metric: '-33%', label: 'Empty Return Transit Miles' }
    ],
    architecture: {
      client: 'React web dashboard for transport dispatchers + React Native driver mobile app',
      backend: 'Node.js TypeScript API connecting with national FASTag and Vahan portal APIs',
      database: 'PostgreSQL with TimescaleDB for storing vehicle GPS telematics points',
      aiCloud: 'AWS Lambda for on-demand PDF Bilty rendering and S3 document archival'
    },
    isFlagship: false
  },

  // 16. SCHOOL MANAGEMENT
  {
    id: 'nistta-edusphere',
    title: 'Nistta EduSphere Campus OS',
    tagline: 'K-12 Campus Administration, Digital Fee Gateway & Parent App',
    domain: 'School Management',
    category: 'Education',
    industryId: 'school-management',
    serviceType: ['Web SaaS', 'Mobile App'],
    description: 'EduSphere is an all-in-one educational ERP supporting multi-campus schools. Unifies student admissions, RFID biometric classroom attendance, online fee collections with zero reconciliation errors, and parent bus tracking.',
    heroImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Automated recurring fee collection with instant receipt PDF & payment reminders',
      'Live school bus GPS tracking with parent push notification 500m before the stop',
      'Teacher gradebook generator adhering to CBSE, ICSE, and IB board grading standards',
      'Digital student attendance synced with smart RFID turnstiles at school gates',
      'Interactive Learning Management System (LMS) with homework submission and grading'
    ],
    techStack: ['Flutter', 'Next.js', 'Python', 'PostgreSQL', 'Redis', 'Twilio'],
    clientImpact: [
      { metric: '99.5%', label: 'Fee Collection On-Time' },
      { metric: '12 hrs', label: 'Admin Time Saved Per Teacher Every Week' },
      { metric: '96%', label: 'Parent Engagement Mobile Adoption' }
    ],
    architecture: {
      client: 'Flutter cross-platform apps for parents & teachers + Next.js web portal for administration',
      backend: 'Python FastAPI with background celery tasks for automated grade report calculations',
      database: 'PostgreSQL with strict data privacy isolation between academic years',
      aiCloud: 'Google Cloud Platform with high availability multi-zone failover'
    },
    isFlagship: false
  },

  // 17. ENTERPRISE AI SERVICES
  {
    id: 'nistta-cogagent',
    title: 'Nistta CogAgent AI Foundry',
    tagline: 'Autonomous AI Agents, Document Intelligence & Domain RAG Systems',
    domain: 'AI Services',
    category: 'AI Tools',
    industryId: 'hospital-management',
    serviceType: ['AI Automation', 'Web SaaS'],
    description: 'CogAgent is Nistta\'s specialized enterprise AI platform. It deploys autonomous tool-calling agents that integrate directly into existing customer CRMs, parses complex multi-page financial and medical PDFs, and executes automated customer workflows.',
    heroImage: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Multi-Agent orchestration framework capable of multi-step database and API tool execution',
      'Enterprise Document Intelligence parsing unstructured PDFs, blueprints, and scanned bills',
      'Retrieval-Augmented Generation (RAG) with hybrid dense-sparse semantic search',
      'Strict hallucination guardrails and source attribution citations for zero-error answers',
      'On-premise air-gapped deployment option for sensitive healthcare and defense data'
    ],
    techStack: ['PyTorch', 'LangChain', 'FastAPI', 'ChromaDB / Pinecone', 'Ollama / OpenAI', 'Docker'],
    clientImpact: [
      { metric: '80%', label: 'Repetitive Workflow Automation' },
      { metric: '99.4%', label: 'Document Extraction Precision' },
      { metric: '<450ms', label: 'Semantic Query Response Latency' }
    ],
    architecture: {
      client: 'React 19 conversational interface + embedded chat widget SDK for external apps',
      backend: 'FastAPI microservices orchestrating agentic tool calls with stateful memory',
      database: 'Pinecone / Qdrant vector database paired with PostgreSQL metadata store',
      aiCloud: 'Private GPU cluster with Nvidia TensorRT-LLM inference acceleration'
    },
    isFlagship: true
  }
];
