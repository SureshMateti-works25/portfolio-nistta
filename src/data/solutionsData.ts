import type { Solution } from '../types';

export const solutionsData: Solution[] = [
  {
    id: 'healthsync-suite',
    name: 'Nistta HealthSync Enterprise',
    tagline: 'End-to-End Hospital, Clinical & Patient Engagement Ecosystem',
    description: 'An integrated healthcare suite uniting Electronic Health Records (EHR), OPD token queue systems, diagnostic laboratory feeds, telemedicine, and intelligent patient engagement.',
    category: 'Healthcare & Life Sciences',
    iconName: 'Activity',
    features: [
      'Multi-department EHR & EMR with FHIR / HL7 compliance',
      'Smart OPD queue management with live token SMS & WhatsApp',
      'AI-assisted clinical note summarization and ICD-10 coding',
      'Unified Patient Engagement portal & digital prescription vault',
      'Integrated Pathology & Radiology PACS viewer'
    ],
    supportedPlatforms: ['Web', 'iOS', 'Android', 'Cloud', 'AI Engine'],
    impactMetric: '65% Reduction in Patient Wait Time',
    accentColor: 'from-cyan-500 to-blue-600',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-carematrix'
  },
  {
    id: 'propnex-livingsuite',
    name: 'Nistta PropNex & LivingSuite',
    tagline: 'Comprehensive Real Estate, Brokerage & Housing Society OS',
    description: 'All-inclusive proptech stack uniting property dealer brokerage CRM, 3D interactive virtual property tours, civil construction stage tracking, and housing society gate security.',
    category: 'Real Estate & Living',
    iconName: 'Building2',
    features: [
      'Automated broker lead distribution & property matchmaker',
      'Society visitor gate pass, QR invite & intercom calling',
      'Automated maintenance billing, UPI gateway & penalty calc',
      'Construction civil BOQ tracking & contractor milestone approvals',
      'Interactive 3D floor plan explorer & document vault'
    ],
    supportedPlatforms: ['Web', 'iOS', 'Android', 'Cloud'],
    impactMetric: '$140M+ In Managed Real Estate Assets',
    accentColor: 'from-amber-500 to-orange-600',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-propnex'
  },
  {
    id: 'fleetflow-gasconnect',
    name: 'Nistta FleetFlow & GasConnect',
    tagline: 'Intelligent Transport Logistics & Gas Cylinder Distribution Engine',
    description: 'Smart supply chain platform for freight transit agencies, regional distributors, and LPG/Industrial gas cylinder tracking with GPS route optimization.',
    category: 'Logistics & Supply Chain',
    iconName: 'Truck',
    features: [
      'Barcoded gas cylinder RFID tracking & leakage safety logs',
      'Consignment e-Way bill generator & automated dispatch scheduling',
      'Driver turn-by-turn mobile app with offline signature capture',
      'Dynamic multi-stop route optimization cutting fuel cost by 22%',
      'Customer refill booking app with real-time ETA tracking'
    ],
    supportedPlatforms: ['Web', 'Android', 'iOS', 'Cloud', 'AI Engine'],
    impactMetric: '22% Lower Fleet Fuel Expenditure',
    accentColor: 'from-emerald-500 to-teal-600',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'transflow-enterprise'
  },
  {
    id: 'lifestyle-salonos',
    name: 'Nistta GlowCraft & StudioOS',
    tagline: 'Modern Salons, Nail Boutiques & Fitness Club Management',
    description: 'High-touch lifestyle booking, stylist chair management, dynamic nail art catalog, and gym access turnstile integration with recurring membership billing.',
    category: 'Lifestyle & Wellness',
    iconName: 'Sparkles',
    features: [
      'Real-time stylist & nail artist slot reservation engine',
      'Custom nail art gallery with AR shade visualizer',
      'Gym biometric/RFID turnstile check-in & locker sync',
      'Automated SMS/WhatsApp re-booking & loyalty club points',
      'Inventory depletion tracking for cosmetic & salon chemicals'
    ],
    supportedPlatforms: ['Web', 'iOS', 'Android', 'Cloud'],
    impactMetric: '3.8x Repeat Customer Booking Rate',
    accentColor: 'from-pink-500 to-rose-600',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-glowcraft'
  },
  {
    id: 'retailbreeze-cafepos',
    name: 'Nistta RetailBreeze & CafePOS',
    tagline: 'Smart QR Dining, Kitchen Display & Hyperlocal Grocery Commerce',
    description: 'Next-generation point-of-sale, contactless QR table ordering, multi-station Kitchen Display Systems (KDS), and hyperlocal grocery delivery with warehouse picking app.',
    category: 'Retail & Food Tech',
    iconName: 'ShoppingBag',
    features: [
      'Table QR contactless order & instant split-bill payment',
      'Kitchen Display System (KDS) synchronized with chef prep timers',
      'Hyperlocal grocery picker app with barcode barcode scanning',
      'Real-time inventory sync across online storefront & physical POS',
      'Dynamic surge pricing & automated restock purchase orders'
    ],
    supportedPlatforms: ['Web', 'iOS', 'Android', 'Cloud'],
    impactMetric: '35% Faster Table Turnover & 99.4% Order Accuracy',
    accentColor: 'from-violet-500 to-purple-600',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-aromacraft'
  },
  {
    id: 'edusphere-cloud',
    name: 'Nistta EduSphere Cloud',
    tagline: 'Next-Gen School & Multi-Campus Educational ERP',
    description: 'Comprehensive academic lifecycle platform covering student admissions, AI-proctored online exams, automated biometric attendance, fee collection, and parent-teacher communication.',
    category: 'Education Technology',
    iconName: 'GraduationCap',
    features: [
      'Automated fee collection with instant receipts and SMS alerts',
      'Teacher lesson plan manager & interactive digital homework hub',
      'RFID school bus tracking with parent real-time geolocation alerts',
      'Gradebook calculation supporting CBSE, ICSE, IB & State boards',
      'Integrated Learning Management System (LMS) with video lectures'
    ],
    supportedPlatforms: ['Web', 'iOS', 'Android', 'Cloud'],
    impactMetric: '100% On-Time Fee Reconciliation',
    accentColor: 'from-indigo-500 to-blue-700',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-edusphere'
  },
  {
    id: 'enterprise-ai-foundry',
    name: 'Nistta Enterprise AI Foundry',
    tagline: 'Custom Agentic AI, Autonomous Workflows & Domain LLMs',
    description: 'Bespoke artificial intelligence solutions engineered for enterprise workflows, including autonomous customer support agents, document parsing, computer vision quality inspection, and predictive demand analytics.',
    category: 'Artificial Intelligence',
    iconName: 'Cpu',
    features: [
      'Autonomous Multi-Agent customer care with CRM tool execution',
      'Medical & legal PDF document parsing with verified grounding',
      'Real-time computer vision for retail theft & construction site safety',
      'Proprietary predictive demand & inventory forecasting models',
      'On-premise or Private Cloud air-gapped LLM deployments'
    ],
    supportedPlatforms: ['Cloud', 'AI Engine', 'Web'],
    impactMetric: '80% Automation of Repetitive Operations',
    accentColor: 'from-fuchsia-500 to-indigo-600',
    image: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&w=1200&q=80',
    featuredApp: 'nistta-cogagent'
  }
];
