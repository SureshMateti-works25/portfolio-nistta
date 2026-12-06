import type { Application } from '../types';

export const applicationsData: Application[] = [
  // ============================================================================
  // RECENTLY DELIVERED ENTERPRISE PROJECTS (NOV – DEC 2026)
  // ============================================================================

  // 1. TRANSFLOW ENTERPRISE
  {
    id: 'transflow-enterprise',
    title: 'TransFlow Enterprise (LaaS)',
    tagline: 'Multi-Partner Transportation & Plug-and-Play Logistics-as-a-Service Platform',
    domain: 'Transport Agency & Logistics',
    category: 'Logistics',
    industryId: 'transport-agency',
    serviceType: ['Web SaaS', 'Mobile App', 'AI Automation'],
    description: 'An enterprise Logistics-as-a-Service (LaaS) monorepo supporting multi-tenant partner fleets with drivers, cleaners, vehicles, odometer logs, and automated plug-and-play domain integrations for Saree/Retail, LPG Gas Agencies, and Grocery cargo.',
    heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Multi-tenant partner fleet management (Drivers, Cleaners, Labours, Vehicles & Repairs)',
      'Plug-and-play order ingestion API (/v1/integrations/orders) for Retail, Gas & Grocery',
      'Omnichannel lifecycle alerts (ORDER_REGISTERED -> DRIVER_ASSIGNED -> DELIVERED)',
      'White-labeled live customer consignment tracking portal (/track/[orderId])',
      'Python FastAPI AI ETA & delay risk prediction microservice'
    ],
    techStack: ['TypeScript', 'Next.js', 'Python FastAPI', 'PostgreSQL', 'Redis', 'REST APIs', 'Docker'],
    clientImpact: [
      { metric: '100%', label: 'Real-Time Fleet Visibility' },
      { metric: 'AI ETA', label: 'Delay Risk Prediction' },
      { metric: 'Multi-Domain', label: 'Plug-and-Play LaaS API' }
    ],
    architecture: {
      client: 'Next.js white-labeled live tracking portal & partner fleet dispatch console',
      backend: 'TypeScript API gateway + Python FastAPI AI ETA & delay risk microservice',
      database: 'PostgreSQL multi-tenant fleet ledger with odometer & repair telemetry',
      aiCloud: 'Containerized monorepo with automated webhook & omnichannel notification pipelines'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Dec 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/transflow-enterprise'
  },

  // 2. WACRM (WHATSAPP BUSINESS CRM)
  {
    id: 'nistta-wacrm',
    title: 'WaCRM — WhatsApp Business CRM',
    tagline: 'Enterprise Shared Inbox, Sales Pipelines, Broadcasts & No-Code Automations',
    domain: 'CRM & Omnichannel Automation',
    category: 'CRM & Automation',
    industryId: 'property-dealers',
    serviceType: ['Web SaaS', 'AI Automation'],
    description: 'A self-hostable enterprise CRM built on the official WhatsApp Business API. Unifies multi-agent shared inboxes, contact segmentation, visual sales pipelines, bulk campaign broadcasts, and no-code workflow automations.',
    heroImage: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Multi-agent shared WhatsApp inbox with assignment, tags & internal notes',
      'Visual Kanban sales pipelines synced directly with customer conversations',
      'High-throughput template broadcasts with delivery & read analytics',
      'No-code automation builder for instant lead qualification & drip follow-ups',
      'Official WhatsApp Business API webhook processing with zero vendor lock-in'
    ],
    techStack: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'WhatsApp Cloud API', 'Tailwind CSS'],
    clientImpact: [
      { metric: '3.2x', label: 'Faster Lead Response' },
      { metric: '98%', label: 'Message Open Rate' },
      { metric: '100%', label: 'Self-Hosted Data Ownership' }
    ],
    architecture: {
      client: 'Next.js App Router real-time shared inbox & visual automation flow builder',
      backend: 'Serverless API routes & Supabase Edge Functions for WhatsApp webhooks',
      database: 'Supabase PostgreSQL with Row-Level Security (RLS) & real-time subscriptions',
      aiCloud: 'Vercel / Self-hosted Docker deployment with Meta Cloud API integration'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Dec 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/wacrm'
  },

  // 3. TIGAS (GAS DISTRIBUTION & ENERGY)
  {
    id: 'nistta-tigas',
    title: 'TIGAS Enterprise Gas Platform',
    tagline: 'Modern Gas Distribution, Agency Portal & Cylinder Operations Suite',
    domain: 'Gas Distribution & Energy',
    category: 'Logistics',
    industryId: 'gas-distribution',
    serviceType: ['Website', 'Web SaaS', 'Mobile App'],
    description: 'A high-performance Next.js digital platform and operational suite engineered for TIGAS gas distribution operations—unifying customer refill portals, dealer onboarding, safety compliance, and dispatch workflows.',
    heroImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1508873696983-2df5293cb395?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Digital LPG & industrial gas refill booking and dealer management portal',
      'Barcoded cylinder lifecycle tracking & tare-weight verification logs',
      'Automated route clustering for delivery vans & real-time ETA alerts',
      'Statutory hydro-testing & safety audit compliance dashboard',
      'High-conversion responsive corporate storefront & partner onboarding'
    ],
    techStack: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'PostgreSQL', 'Vercel'],
    clientImpact: [
      { metric: '0%', label: 'Cylinder Asset Loss' },
      { metric: '-26%', label: 'Delivery Fuel Cost' },
      { metric: '100%', label: 'Safety Audit Compliance' }
    ],
    architecture: {
      client: 'Next.js App Router storefront & dealer operational console',
      backend: 'TypeScript API services integrated with dispatch & tracking workflows',
      database: 'Relational ledger tracking cylinder serials, dealers & refill orders',
      aiCloud: 'Cloudflare CDN + Vercel Edge Network for sub-second response times'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Dec 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/tigassite'
  },

  // 4. SAHAYA (AUTISM & CLINICAL CARE)
  {
    id: 'nistta-sahaya',
    title: 'Sahaya — Clinical Autism Support',
    tagline: 'Offline-First, Low-Sensory Clinical Care & Multimodal AI Platform',
    domain: 'Clinical Applications & Patient Care',
    category: 'Healthcare',
    industryId: 'clinical-applications',
    serviceType: ['Web SaaS', 'Mobile App', 'AI Automation'],
    description: 'Sahaya is an independence-first, offline-first, low-sensory autism support platform built for children, parents, caregivers, and therapists—combining structured clinical skill-transfer workflows with multimodal AI & CCTV observation analytics.',
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Low-sensory, distraction-free UI engineered for neurodivergent accessibility',
      'Offline-first architecture ensuring uninterrupted therapy & caregiver logging',
      'Multimodal AI & CCTV behavioral observation pipeline for therapist insights',
      'Real-world skill transfer milestones connecting home caregivers & clinicians',
      'Privacy-first clinical data governance & encrypted session records'
    ],
    techStack: ['TypeScript', 'React', 'Offline-First Sync', 'Multimodal AI', 'Computer Vision', 'Clinical Spec'],
    clientImpact: [
      { metric: 'Offline-First', label: 'Zero-Downtime Therapy' },
      { metric: 'Low-Sensory', label: 'Neuro-Inclusive UX' },
      { metric: 'Multimodal', label: 'AI Therapist Insights' }
    ],
    architecture: {
      client: 'Low-sensory React/TypeScript progressive client with local-first IndexedDB storage',
      backend: 'Clinical telemetry ingestion API & therapist collaboration engine',
      database: 'Encrypted clinical milestone store with offline conflict resolution',
      aiCloud: 'Multimodal AI & computer vision pipeline for behavioral progress analytics'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/sahaya'
  },

  // 5. APARTS360 (AUTONOMOUS HOUSING SOCIETY ERP)
  {
    id: 'nistta-aparts360',
    title: 'Aparts360 — Autonomous Society ERP',
    tagline: 'Multi-Tenant Housing Society OS with Autonomous AI Accounting & Gate Security',
    domain: 'Housing Society Management',
    category: 'Real Estate',
    industryId: 'housing-society-management',
    serviceType: ['Web SaaS', 'Mobile App', 'AI Automation'],
    description: 'Aparts360 is a next-generation multi-tenant apartment & housing society ERP powered by autonomous AI agent pipelines. It reads bank transaction emails, reconciles maintenance dues automatically, tracks critical assets (lifts, pumps, generators), and streamlines community governance.',
    heroImage: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Autonomous AI agent reading bank alert emails & auto-reconciling resident dues',
      'Multi-tenant society isolation with automated monthly invoice & penalty engine',
      'Critical asset lifecycle tracker for lifts, water pumps, DG sets & AMC schedules',
      'Digital gate pass, visitor QR verification & domestic staff attendance logs',
      'Democratic community governance: digital polls, notices, complaints & vendor payouts'
    ],
    techStack: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'AI Agent Pipelines', 'PostgreSQL', 'Supabase'],
    clientImpact: [
      { metric: '99.2%', label: 'Automated Dues Reconciliation' },
      { metric: '85%', label: 'Less Treasurer Manual Work' },
      { metric: 'Multi-Tenant', label: 'Enterprise Society Scale' }
    ],
    architecture: {
      client: 'Next.js 15 resident portal, committee dashboard & security gate kiosk',
      backend: 'Autonomous AI email-parsing & bank reconciliation agent pipeline',
      database: 'Multi-tenant PostgreSQL ledger with strict double-entry accounting audit trails',
      aiCloud: 'LLM-powered transaction matching & predictive asset maintenance alerts'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/Aparts360'
  },

  // 6. AROMACRAFT CAFE & BISTRO
  {
    id: 'nistta-aromacraft',
    title: 'AromaCraft Artisanal Cafe & Bistro',
    tagline: 'Enterprise Cafe OS: Table QR, KDS, Inventory, Wastage, Vendor POs & No-Code CMS',
    domain: 'Cafe & Specialty Bistros',
    category: 'Food & Beverage',
    industryId: 'cafe',
    serviceType: ['Web SaaS', 'Website', 'Mobile App'],
    description: 'A full-featured enterprise web platform for single and multi-location artisanal cafes, roasteries, and bistros. Unifies table management, online QR menu, live queue, booking, Kitchen Display System (KDS), raw ingredient wastage tracking, vendor POs, POS billing, HR/Finance, and a built-in No-Code CMS.',
    heroImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Contactless QR table ordering, live wait-queue & reservation management',
      'Multi-station Kitchen Display System (KDS) & rapid POS counter billing',
      'Recipe-level inventory deduction, wastage tracking & automated vendor POs',
      'Integrated HR shifts, staff payroll & daily P&L finance reconciliation',
      'Built-in No-Code CMS for instant menu, seasonal promo & theme updates'
    ],
    techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'Vite', 'POS & KDS Engine', 'No-Code CMS'],
    clientImpact: [
      { metric: '+35%', label: 'Faster Table Turnover' },
      { metric: '-22%', label: 'Kitchen Ingredient Wastage' },
      { metric: 'All-In-One', label: 'POS + KDS + HR + CMS' }
    ],
    architecture: {
      client: 'Responsive React + TypeScript PWA for guests, barista KDS & manager backoffice',
      backend: 'Real-time order state machine syncing table QR, KDS & POS billing',
      database: 'Relational inventory, recipe BOM, vendor PO & financial ledger store',
      aiCloud: 'Edge-cached storefront & no-code CMS publishing pipeline'
    },
    isFlagship: true,
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/cafe'
  },

  // 7. RR CONSTRUCTIONS & ENGINEERING WORKS
  {
    id: 'nistta-rr-constructions',
    title: 'RR Constructions & Engineering',
    tagline: 'Modern Civil Engineering Web Platform with Interactive Flyer & Cost Estimator',
    domain: 'Constructions & Civil Contracting',
    category: 'Real Estate',
    industryId: 'constructions',
    serviceType: ['Website', 'Web SaaS'],
    description: 'A modern, high-performance engineering web platform and digital flyer showcase built with React 19, TypeScript, and Tailwind CSS for RR Constructions & Engineering Works—featuring interactive service accordions, project showcases, and an instant construction cost estimator.',
    heroImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Interactive civil & structural engineering service accordions',
      'Built-in interactive project cost & material estimator for clients',
      'Shareable digital flyer & company profile generator',
      'High-conversion inquiry & tender consultation pipeline',
      'Blazing-fast React 19 + Vite production bundle'
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    clientImpact: [
      { metric: '99+', label: 'Lighthouse Performance' },
      { metric: '3x', label: 'Faster Client Quote Scoping' },
      { metric: 'Digital Flyer', label: 'Instant Lead Sharing' }
    ],
    architecture: {
      client: 'React 19 + TypeScript + Tailwind CSS responsive web platform',
      backend: 'Stateless estimator engine & automated inquiry webhook dispatcher',
      database: 'Structured construction rate card & specification catalog',
      aiCloud: 'Global CDN edge hosting with instant SSL & SEO schema'
    },
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/rr-constructions-engineering-works'
  },

  // 8. GSR ENGINEERING SOLUTIONS
  {
    id: 'nistta-gsr-engineering',
    title: 'GSR Engineering Solutions',
    tagline: 'Industrial Engineering, Precision Fabrication & Infrastructure Portal',
    domain: 'Industrial Engineering',
    category: 'Engineering',
    industryId: 'constructions',
    serviceType: ['Website', 'Web SaaS'],
    description: 'Enterprise corporate web platform and capability showcase for GSR Engineering Solutions—highlighting industrial fabrication, turnkey plant engineering, quality certifications, and B2B RFQ workflows.',
    heroImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'B2B engineering capability matrix & precision fabrication showcase',
      'Technical specification datasheets & compliance certification vault',
      'Streamlined Request-for-Quote (RFQ) intake for industrial clients',
      'Responsive dark/light industrial aesthetic built for desktop & mobile'
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    clientImpact: [
      { metric: 'B2B RFQ', label: 'Streamlined Tender Intake' },
      { metric: '<1s', label: 'Global Page Load' },
      { metric: '100%', label: 'Mobile Field Readiness' }
    ],
    architecture: {
      client: 'React + TypeScript SPA optimized with Vite',
      backend: 'Automated B2B RFQ & specification routing',
      database: 'Typed engineering portfolio & certification catalog',
      aiCloud: 'Edge-deployed static asset delivery'
    },
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/gsr-engineering-solutions'
  },

  // 9. NUMAISH BAZAAR / EXHIBITION HUB
  {
    id: 'nistta-exhibition-hub',
    title: 'Numaish Bazaar 2027 (Exhibition Hub)',
    tagline: 'Mobile-First Exhibition PWA: Digital Stall Onboarding, Interactive Map & Ordering',
    domain: 'Retail & Large-Scale Events',
    category: 'Retail',
    industryId: 'grocery',
    serviceType: ['Mobile App', 'Web SaaS', 'Website'],
    description: 'A trendy, mobile-first Progressive Web App (PWA) engineered for the All India Industrial Exhibition Society. Replaces legacy PDF stall forms with a digital onboarding pipeline, daily live story drops, an interactive grounds map, and zero-waiting stall pickup or delivery.',
    heroImage: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'End-to-end digital exhibitor stall application & allotment pipeline',
      'Interactive exhibition grounds map with stall navigation & category search',
      'Daily live exhibitor story drops & flash deal broadcasts',
      'Zero-waiting QR stall pickup & hyperlocal home delivery ordering'
    ],
    techStack: ['TypeScript', 'React PWA', 'Tailwind CSS', 'Interactive Maps', 'Vite'],
    clientImpact: [
      { metric: '100%', label: 'Paperless Stall Onboarding' },
      { metric: 'Zero-Wait', label: 'QR Pickup & Delivery' },
      { metric: 'PWA', label: 'App-Like Mobile Experience' }
    ],
    architecture: {
      client: 'Mobile-first Progressive Web App (PWA) with offline map caching',
      backend: 'Stall allotment workflow & live order routing API',
      database: 'Exhibitor directory, stall geo-coordinates & live inventory store',
      aiCloud: 'CDN-backed media & story delivery network'
    },
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/exhibition-hub'
  },

  // 10. EXCELICARE WEBSITE
  {
    id: 'nistta-excelicare',
    title: 'Excelicare Healthcare Platform',
    tagline: 'Enterprise Healthcare Web Presence, WordPress Integration & Lead Workflows',
    domain: 'Hospital & Clinical IT',
    category: 'Healthcare',
    industryId: 'hospital-management',
    serviceType: ['Website', 'Web SaaS'],
    description: 'Production healthcare enterprise website and CMS integration for Excelicare—featuring clean clinical information architecture, WordPress handover workflows, secure form submission handlers, and automated deployment pipelines.',
    heroImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Enterprise healthcare product & clinical solution architecture',
      'Seamless static-to-WordPress CMS handover & theme integration',
      'Hardened form submission handlers & HIPAA-conscious lead capture',
      'Automated CI/CD deployment workflows & SEO optimization'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'WordPress CMS', 'CI/CD Pipelines'],
    clientImpact: [
      { metric: '98+', label: 'Core Web Vitals Score' },
      { metric: 'CMS Ready', label: 'Seamless WordPress Handover' },
      { metric: 'Zero-Downtime', label: 'Automated Deployments' }
    ],
    architecture: {
      client: 'Standards-compliant semantic HTML5/CSS3 & WordPress custom theme',
      backend: 'Hardened form handler endpoints & WordPress REST integration',
      database: 'MySQL / WordPress CMS content repository',
      aiCloud: 'Automated build, minification & deployment workflow'
    },
    isRecent: true,
    releaseDate: 'Nov 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/excelicare-website'
  },

  // 11. WEBKITFX V2 & NS HANDLOOMS
  {
    id: 'nistta-webkitfx',
    title: 'WebkitFx v2 & NS Handlooms',
    tagline: 'JSON-Driven UI Core Engine, React Renderer & Artisanal Saree E-Commerce',
    domain: 'Retail & E-Commerce Engines',
    category: 'Retail',
    industryId: 'grocery',
    serviceType: ['Web SaaS', 'Website'],
    description: 'A proprietary JSON-driven UI core engine and React renderer powering rapid e-commerce storefronts—including the NS Handlooms & Sarees digital commerce platform with dynamic catalog rendering and instant theme composition.',
    heroImage: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Declarative JSON core engine rendering full React storefronts dynamically',
      'High-resolution artisanal saree & handloom catalog with instant filtering',
      'Composable design tokens & multi-brand white-label theming',
      'Lightweight runtime with rapid iteration from JSON spec to live UI'
    ],
    techStack: ['TypeScript', 'React', 'JSON Core Engine', 'Tailwind CSS', 'Vite'],
    clientImpact: [
      { metric: '5x', label: 'Faster Storefront Launches' },
      { metric: 'JSON-Driven', label: 'Dynamic UI Renderer' },
      { metric: 'White-Label', label: 'Multi-Brand Ready' }
    ],
    architecture: {
      client: 'React renderer consuming declarative JSON UI schemas',
      backend: 'Catalog & schema API serving brand-specific storefront configs',
      database: 'Structured product SKU, weave & pricing catalog',
      aiCloud: 'Edge CDN asset optimization for high-res textile photography'
    },
    isRecent: true,
    releaseDate: 'Dec 2026',
    repoUrl: 'https://github.com/SureshMateti-works25/webkitfxv2_May26'
  },

  // ============================================================================
  // CORE DOMAIN FLAGSHIP SUITES
  // ============================================================================

  // 12. HOSPITAL MANAGEMENT
  {
    id: 'nistta-carematrix',
    title: 'Nistta CareMatrix EHR',
    tagline: 'Multi-Specialty Hospital ERP, Bed Occupancy & Clinical Flow Engine',
    domain: 'Hospital Management',
    category: 'Healthcare',
    industryId: 'hospital-management',
    serviceType: ['Web SaaS', 'Mobile App', 'AI Automation'],
    description: 'CareMatrix is an enterprise hospital operating system orchestrating patient IPD/OPD journeys, floor-wise visual bed matrix, intensive care telemetry feeds, emergency triage prioritization, and insurance TPA cashless authorization.',
    heroImage: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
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

  // 13. CLINIC MANAGEMENT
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

  // 14. CLINICAL APPLICATIONS & LABS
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

  // 15. REAL ESTATE & BUILDERS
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

  // 16. SALOON & HAIR STUDIOS
  {
    id: 'nistta-glowcraft',
    title: 'Nistta GlowCraft Salon OS',
    tagline: 'Smart Stylist Chair Calendar, Chemical Inventory & Client Hair History',
    domain: 'Saloon & Nail Studios',
    category: 'Lifestyle',
    industryId: 'saloon',
    serviceType: ['Mobile App', 'Web SaaS'],
    description: 'GlowCraft elevates high-end salons, nail studios, and barbershops with multi-chair visual appointment calendars, customer hair & nail art records, stylist incentive commission calculators, and automated 30-day WhatsApp rebooking.',
    heroImage: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
    ],
    features: [
      'Interactive drag-and-drop chair booking timeline showing stylist availability',
      'Client digital profile: hair color formulas, nail art lookbooks & allergy notes',
      'Automated stylist tiered commission calculation based on daily services completed',
      'Inventory depletion tracking for expensive keratin, gel & color bottles',
      'WhatsApp automated rebooking engine targeting clients 28 days post-visit'
    ],
    techStack: ['React 19', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    clientImpact: [
      { metric: '96%', label: 'Weekend Chair Utilization' },
      { metric: '+42%', label: 'Client Retention Improvement' },
      { metric: '-18%', label: 'Product Wastage' }
    ],
    architecture: {
      client: 'React 19 touch-optimized iPad POS interface and client mobile web booking',
      backend: 'Node.js serverless functions with scheduled cron jobs for rebooking triggers',
      database: 'PostgreSQL with Supabase real-time subscriptions for instant calendar updates',
      aiCloud: 'Vercel Edge Network with Cloudinary for transformation photo storage'
    },
    isFlagship: false
  },

  // 17. GYM & FITNESS CENTERS
  {
    id: 'nistta-pulsefit',
    title: 'Nistta PulseFit Club OS',
    tagline: 'Biometric Turnstile Access, Auto-Debit Memberships & Trainer Workouts',
    domain: 'Gym & Fitness',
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

  // 18. SCHOOL MANAGEMENT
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

  // 19. ENTERPRISE AI SERVICES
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
