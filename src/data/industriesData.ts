import type { Industry } from '../types';

export const industriesData: Industry[] = [
  // HEALTHCARE & CLINICAL
  {
    id: 'hospital-management',
    name: 'Hospital Management',
    group: 'Healthcare & Clinical',
    tagline: 'Enterprise Multi-Specialty Hospital ERP & Clinical Operations',
    description: 'Mission-critical digital hospital platform streamlining IPD/OPD admissions, bed allocation, emergency triage, ICU telemetry, OT scheduling, and central billing.',
    painPoints: [
      'Disjointed legacy software slowing emergency room admissions',
      'Inaccurate bed occupancy tracking leading to patient delays',
      'Complex multi-tier insurance TPA claim reconciliation'
    ],
    nisttaSolutions: [
      'Real-time bed management matrix with floor-wise graphical views',
      'Automated NABH/JCI compliant clinical workflows & doctor orders',
      'Integrated cashless insurance pre-authorization and claim tracker'
    ],
    keyApplications: ['Nistta CareMatrix Enterprise', 'Nistta OT-Sync Scheduler', 'Nistta BedFlow Live'],
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Building',
    colorScheme: {
      from: 'from-blue-600',
      to: 'to-cyan-600',
      badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30'
    },
    metrics: [
      { label: 'Bed Turnover Speed', value: '+45%' },
      { label: 'Billing Error Drop', value: '-92%' },
      { label: 'Daily OPD Capacity', value: '4,000+' }
    ]
  },
  {
    id: 'clinic-management',
    name: 'Clinic Management',
    group: 'Healthcare & Clinical',
    tagline: 'Agile Practice Management for Doctors, Polyclinics & Daycare',
    description: 'Lightweight, rapid cloud software for single doctors and polyclinics. Featuring instant token display, electronic prescription generator with drug interaction warnings, and WhatsApp reminders.',
    painPoints: [
      'Crowded waiting rooms causing high patient drop-off rates',
      'Illegible handwritten paper prescriptions prone to pharmacy errors',
      'No structured patient visit history or follow-up retention'
    ],
    nisttaSolutions: [
      'Digital token queue screen with live wait-time alerts on WhatsApp',
      '1-click smart prescription pad with generic drug database & dosage suggestions',
      'Automated vaccine schedule and follow-up consultation reminders'
    ],
    keyApplications: ['Nistta OmniClinic MedDesk', 'Nistta RxFast Doctor Pad'],
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Stethoscope',
    colorScheme: {
      from: 'from-teal-600',
      to: 'to-emerald-600',
      badge: 'bg-teal-500/10 text-teal-400 border-teal-500/30'
    },
    metrics: [
      { label: 'Patient Wait Times', value: '-60%' },
      { label: 'Prescription Speed', value: '45 sec' },
      { label: 'Follow-up Retention', value: '+38%' }
    ]
  },
  {
    id: 'clinical-applications',
    name: 'Clinical Applications & Labs',
    group: 'Healthcare & Clinical',
    tagline: 'High-Precision Pathology Labs, Radiology PACS & Diagnostic Workflows',
    description: 'Specialized medical software connecting automated hematology/biochemistry analyzers with bidirectional HL7 interfaces, barcoded specimen tracking, and cloud DICOM imaging.',
    painPoints: [
      'Manual report typing resulting in critical diagnostic transcription errors',
      'Slow report turnaround times delaying treatment initiation',
      'Storage and remote viewing challenges for heavy CT/MRI DICOM scans'
    ],
    nisttaSolutions: [
      'Bidirectional analyzer interfacing with automatic test result capture',
      'Web-based zero-footprint DICOM viewer with multi-planar reconstruction',
      'QR-coded diagnostic reports with secure instant download via SMS'
    ],
    keyApplications: ['Nistta LabPulse LIMS', 'Nistta RadView DICOM Cloud'],
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Microscope',
    colorScheme: {
      from: 'from-cyan-600',
      to: 'to-blue-700',
      badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
    },
    metrics: [
      { label: 'Report Turnaround', value: '3x Faster' },
      { label: 'Sample Barcode Match', value: '99.99%' },
      { label: 'Remote Radiologist Uptime', value: '24/7' }
    ]
  },
  {
    id: 'patient-engagement',
    name: 'Patient Engagement & Telehealth',
    group: 'Healthcare & Clinical',
    tagline: 'Interactive Health Portals, Remote Monitoring & Teleconsultation',
    description: 'Patient-centric mobile apps and web portals enabling HD video consultations, smartwatch biometric syncing, medication adherence gamification, and AI symptom triage.',
    painPoints: [
      'Poor treatment adherence after hospital discharge leading to readmissions',
      'Friction in booking teleconsultations and sharing historical medical records',
      'Inability for doctors to monitor chronic patients remotely'
    ],
    nisttaSolutions: [
      'One-tap HD encrypted video consults with in-call prescription creation',
      'Bluetooth IoT integration with blood pressure, glucose & pulse monitors',
      'Gamified pill reminders and AI symptom assessment chatbot'
    ],
    keyApplications: ['Nistta VitalLink Patient Portal', 'Nistta TeleCare Connect'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    iconName: 'HeartPulse',
    colorScheme: {
      from: 'from-rose-600',
      to: 'to-pink-600',
      badge: 'bg-rose-500/10 text-rose-400 border-rose-500/30'
    },
    metrics: [
      { label: 'Treatment Adherence', value: '+74%' },
      { label: 'Readmission Reduction', value: '-31%' },
      { label: 'Patient App Rating', value: '4.9 ★' }
    ]
  },

  // PROPERTY & LIVING
  {
    id: 'real-estate',
    name: 'Real Estate & Builders',
    group: 'Property & Living',
    tagline: 'Interactive Property Portals, MLS Integration & Virtual Tours',
    description: 'Cutting-edge web & mobile real estate portals with interactive 3D floor plans, drone footage integration, loan EMI calculators, and builder inventory management.',
    painPoints: [
      'Flat listing pages with low engagement and poor conversion',
      'Double-booking units across different sales agencies',
      'Cumbersome paperwork for buyer KYC and payment milestones'
    ],
    nisttaSolutions: [
      'Interactive 3D unit walkthroughs with live price calculator',
      'Centralized unit inventory lock preventing duplicate sales',
      'Digital allotment letter generation & automated installment schedule'
    ],
    keyApplications: ['Nistta PropNex Pro', 'Nistta 3D Walkthrough Engine'],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Home',
    colorScheme: {
      from: 'from-amber-600',
      to: 'to-orange-600',
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/30'
    },
    metrics: [
      { label: 'Inquiry Conversion', value: '+52%' },
      { label: 'Average Time on Site', value: '4.2 min' },
      { label: 'Unit Inventory Sync', value: 'Real-time' }
    ]
  },
  {
    id: 'property-dealers',
    name: 'Property Dealers & Brokers',
    group: 'Property & Living',
    tagline: 'Brokerage CRM, Client Matching & Multi-Channel Listing Sync',
    description: 'Specialized mobile-first CRM for real estate brokers and property dealers. Auto-matches buyer budgets with verified seller inventory and automates WhatsApp brochures.',
    painPoints: [
      'Lost client leads written on paper notebooks or scattered WhatsApp chats',
      'Inability to instantly find matches between buyers and available properties',
      'Unorganized follow-ups resulting in missed commission deals'
    ],
    nisttaSolutions: [
      'Intelligent matching algorithm connecting buyer budgets to active listings',
      '1-click branded PDF brochure and property video generation for WhatsApp',
      'Automated deal pipeline tracking with commission split calculator'
    ],
    keyApplications: ['Nistta BrokerDesk CRM', 'Nistta FastBrochure Engine'],
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Briefcase',
    colorScheme: {
      from: 'from-orange-600',
      to: 'to-amber-500',
      badge: 'bg-orange-500/10 text-orange-400 border-orange-500/30'
    },
    metrics: [
      { label: 'Deal Close Velocity', value: '2.4x' },
      { label: 'Lead Follow-up Rate', value: '98%' },
      { label: 'Brochure Generation', value: 'Instant' }
    ]
  },
  {
    id: 'constructions',
    name: 'Constructions & Civil Contracting',
    group: 'Property & Living',
    tagline: 'Site Progress Tracking, BOQ Material Management & Contractor Audits',
    description: 'Rugged mobile and web construction software for site supervisors, project managers, and civil contractors. Tracks daily labor reports (DPR), material cement/steel consumption, and milestone billing.',
    painPoints: [
      'Unmonitored site material theft and wastage exceeding budget limits',
      'Disconnected field site supervisors and head office engineering teams',
      'Delayed contractor approvals causing massive project penalty costs'
    ],
    nisttaSolutions: [
      'Daily Progress Reporting (DPR) app with GPS-tagged site photos',
      'Bill of Quantities (BOQ) variance tracking against actual consumption',
      'Digital sub-contractor measurement book (MB) approval flow'
    ],
    keyApplications: ['Nistta CivicBuild SiteOS', 'Nistta BOQ Master'],
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb18f15f6?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Hammer',
    colorScheme: {
      from: 'from-yellow-600',
      to: 'to-orange-700',
      badge: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
    },
    metrics: [
      { label: 'Material Wastage Drop', value: '-24%' },
      { label: 'Site Report Speed', value: 'End-of-Day' },
      { label: 'Contractor Audit Speed', value: '5x' }
    ]
  },
  {
    id: 'housing-society-management',
    name: 'Housing Society Management',
    group: 'Property & Living',
    tagline: 'Gated Community Gate Security, Maintenance Billing & Amenities',
    description: 'Comprehensive resident and security guard mobile ecosystem. Covers visitor passcode verification, domestic help attendance, automated maintenance invoices with UPI payment, and facility clubhouse booking.',
    painPoints: [
      'Unverified visitor entries compromising gated community security',
      'Delinquent maintenance dues requiring awkward manual reminders',
      'Disputes over clubhouse, tennis court, and banquet hall reservations'
    ],
    nisttaSolutions: [
      'Guard tablet app with instant resident approval notifications',
      'Automated maintenance billing with integrated payment link & zero reconciliation lag',
      'Resident amenity slot booking with rules, refundable deposits & passes'
    ],
    keyApplications: ['Nistta MySociety GatePass', 'Nistta ResidentClub App'],
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    iconName: 'ShieldCheck',
    colorScheme: {
      from: 'from-emerald-600',
      to: 'to-teal-600',
      badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
    },
    metrics: [
      { label: 'Dues Collection Rate', value: '99.2%' },
      { label: 'Visitor Verification Time', value: '8 sec' },
      { label: 'Communities Onboarded', value: '250+' }
    ]
  },

  // LIFESTYLE & WELLNESS
  {
    id: 'saloon',
    name: 'Saloon & Hair Studios',
    group: 'Lifestyle & Wellness',
    tagline: 'Smart Stylist Booking, Chair Utilization & Client Care CRM',
    description: 'Luxury salon management software handling stylist chair schedules, package combos, client hair history notes, commission calculations, and automated WhatsApp rebooking.',
    painPoints: [
      'Double-booked stylist chairs on weekend peak hours',
      'Loss of repeat clients when senior stylists leave the salon',
      'Uncontrolled inventory usage of high-cost hair coloring chemicals'
    ],
    nisttaSolutions: [
      'Visual timeline calendar showing chair and stylist availability',
      'Client hair profile tracking color formulas, allergies, and style preferences',
      'Automated loyalty cash-back points and 30-day root touch-up reminders'
    ],
    keyApplications: ['Nistta GlowCraft Salon OS', 'Nistta ChairMaster Mobile'],
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Scissors',
    colorScheme: {
      from: 'from-pink-600',
      to: 'to-rose-600',
      badge: 'bg-pink-500/10 text-pink-400 border-pink-500/30'
    },
    metrics: [
      { label: 'Weekend Chair Occupancy', value: '96%' },
      { label: 'Client Retention Lift', value: '+42%' },
      { label: 'Chemical Wastage Cut', value: '-18%' }
    ]
  },
  {
    id: 'nail-studio',
    name: 'Nail Studios & Aesthetic Lounges',
    group: 'Lifestyle & Wellness',
    tagline: 'Artistic Nail Portfolio, Custom Art Pricing & Tech Scheduling',
    description: 'Boutique application crafted for nail art studios, gel extensions, and aesthetic bars. Features visual nail art menu pricing, technician portfolio showcase, and appointment deposits.',
    painPoints: [
      'Clients bringing complex Instagram nail designs without price predictability',
      'High no-show rates on 2-hour long intricate nail extension appointments',
      'Difficulty in calculating tier-based technician skill pay'
    ],
    nisttaSolutions: [
      'Interactive visual nail art catalog with tier pricing & add-on calculation',
      'Mandatory upfront appointment deposit with automatic rescheduling policy',
      'Technician portfolio gallery allowing clients to pick their favorite nail artist'
    ],
    keyApplications: ['Nistta NailVogue Studio App', 'Nistta Artistry Book'],
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Sparkles',
    colorScheme: {
      from: 'from-purple-600',
      to: 'to-pink-600',
      badge: 'bg-purple-500/10 text-purple-400 border-purple-500/30'
    },
    metrics: [
      { label: 'No-Show Rate Drop', value: '-85%' },
      { label: 'Average Ticket Size', value: '+34%' },
      { label: 'Artist Schedule Filled', value: '94%' }
    ]
  },
  {
    id: 'gym',
    name: 'Gym & Fitness Centers',
    group: 'Lifestyle & Wellness',
    tagline: 'Member Subscriptions, Turnstile Access & Personal Trainer App',
    description: 'High-energy fitness club management system integrated with biometric facial recognition turnstiles, recurring auto-debit memberships, class slot booking, and trainer diet charts.',
    painPoints: [
      'Non-paying members slipping past front desk into gym floors',
      'Lapsed memberships requiring awkward manual phone calling',
      'Crowded group fitness classes without attendee limit controls'
    ],
    nisttaSolutions: [
      'IoT turnstile integration that unlocks only for active financial status',
      'Automated recurring UPI / Card auto-debit membership renewal engine',
      'Member mobile app for Zumba, CrossFit, and spinning class reservations'
    ],
    keyApplications: ['Nistta PulseFit Club OS', 'Nistta MemberPulse App'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Dumbbell',
    colorScheme: {
      from: 'from-red-600',
      to: 'to-orange-600',
      badge: 'bg-red-500/10 text-red-400 border-red-500/30'
    },
    metrics: [
      { label: 'Renewal Auto-Debit Rate', value: '88%' },
      { label: 'Zero Unauthorized Entry', value: '100%' },
      { label: 'Class Booking Fill Rate', value: '98%' }
    ]
  },

  // RETAIL & FOOD
  {
    id: 'cafe',
    name: 'Cafe & Specialty Bistros',
    group: 'Retail & F&B',
    tagline: 'Contactless QR Table Ordering, Kitchen KDS & Loyalty Rewards',
    description: 'Fast-paced cafe POS & guest ordering system. Includes QR table menus, real-time baristas Kitchen Display System (KDS), modifier choices (milk type, roast), and coffee loyalty stamp cards.',
    painPoints: [
      'Long cashier queues during morning coffee rush hours',
      'Wrong modifier preparation (oat milk vs regular) spoiling guest experience',
      'Aggregator commissions (30%) wiping out slim food margins'
    ],
    nisttaSolutions: [
      'Instant QR code on tables for ordering, customization, and splitting the bill',
      'Multi-screen KDS routing cold drinks to barista and hot food to the chef',
      'Direct order web app with built-in digital stamp card loyalty program'
    ],
    keyApplications: ['Nistta AromaFlow Cafe POS', 'Nistta KDS BaristaScreen'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Coffee',
    colorScheme: {
      from: 'from-amber-700',
      to: 'to-yellow-600',
      badge: 'bg-amber-600/10 text-amber-300 border-amber-500/30'
    },
    metrics: [
      { label: 'Table Turnover Increase', value: '+35%' },
      { label: 'Modifier Error Rate', value: '0.1%' },
      { label: 'Direct Orders Share', value: '64%' }
    ]
  },
  {
    id: 'grocery',
    name: 'Grocery & Quick Commerce',
    group: 'Retail & F&B',
    tagline: 'Hyperlocal Supermart App, Fast Warehouse Picking & Delivery App',
    description: 'End-to-end quick commerce and retail grocery platform. Features real-time stock sync, barcode scanner batch picking, route-optimized delivery boy mobile app, and perishable expiry alerts.',
    painPoints: [
      'Stock mismatches between physical supermarket aisles and mobile app',
      'Slow warehouse picker operations causing delivery time breaches',
      'Losses from expired dairy and fresh produce unsold on shelves'
    ],
    nisttaSolutions: [
      'Real-time POS and online inventory sync with millisecond updates',
      'Warehouse picker mobile app with optimal aisle route sorting',
      'FIFO batch expiry tracker offering automated discount flash sales'
    ],
    keyApplications: ['Nistta FreshCart Supermart', 'Nistta QuickPicker OS'],
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80',
    iconName: 'ShoppingBag',
    colorScheme: {
      from: 'from-green-600',
      to: 'to-emerald-600',
      badge: 'bg-green-500/10 text-green-400 border-green-500/30'
    },
    metrics: [
      { label: 'Picking Speed Per Order', value: '3.5 min' },
      { label: 'Inventory Match Accuracy', value: '99.8%' },
      { label: 'Fresh Spoilage Cut', value: '-30%' }
    ]
  },

  // LOGISTICS & UTILITIES
  {
    id: 'gas-distribution',
    name: 'Gas Distribution & Utilities',
    group: 'Logistics & Utilities',
    tagline: 'LPG Cylinder Barcoding, Delivery Vehicle Tracking & Safety Audits',
    description: 'Specialized enterprise software for LPG, CNG, and industrial medical gas distributors. Manages barcoded cylinder return cycles, safety inspection logs, dynamic van loading, and regulatory compliance.',
    painPoints: [
      'Loss of expensive steel cylinders in customer rotation',
      'Inefficient manual delivery routes consuming excessive diesel',
      'Regulatory penalties for missed mandatory pressure testing and safety inspections'
    ],
    nisttaSolutions: [
      'Unique QR/RFID tagging on each cylinder tracking tare weight and life cycle',
      'AI algorithm clustering cylinder deliveries by geography to reduce vehicle miles',
      'Automated alert engine for mandatory statutory cylinder pressure hydro-tests'
    ],
    keyApplications: ['Nistta VayuGas Distribution OS', 'Nistta CylinderTrack Mobile'],
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Flame',
    colorScheme: {
      from: 'from-sky-600',
      to: 'to-indigo-600',
      badge: 'bg-sky-500/10 text-sky-400 border-sky-500/30'
    },
    metrics: [
      { label: 'Cylinder Loss Rate', value: '0%' },
      { label: 'Delivery Cost Per Unit', value: '-26%' },
      { label: 'Safety Compliance', value: '100%' }
    ]
  },
  {
    id: 'transport-agency',
    name: 'Transport Agency & Cargo Freight',
    group: 'Logistics & Utilities',
    tagline: 'Consignment Bilty (LR) Generation, Fleet Telematics & Trip Profitability',
    description: 'Comprehensive transport management system (TMS) for cargo operators, fleet owners, and multi-branch booking agencies. Features digital Lorry Receipts (LR), diesel expense audit, and GPS trip tracking.',
    painPoints: [
      'Delayed payments due to lost physical proof-of-delivery (POD) papers',
      'Unchecked driver diesel theft and inflated highway toll expenses',
      'Manual dispatch scheduling resulting in idle vehicle return trips (deadhead)'
    ],
    nisttaSolutions: [
      'Digital POD capture with driver mobile app uploading stamped receiver copy',
      'Fastag & fuel card API integration automatically auditing trip expenses',
      'Return load marketplace matching idle return trucks with verified cargo'
    ],
    keyApplications: ['Nistta FleetTransit 360', 'Nistta FastLR Bilty Generator'],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    iconName: 'Truck',
    colorScheme: {
      from: 'from-blue-700',
      to: 'to-indigo-800',
      badge: 'bg-blue-600/10 text-blue-400 border-blue-600/30'
    },
    metrics: [
      { label: 'Freight Billing Cycle', value: 'Same Day' },
      { label: 'Fuel Leakage Prevention', value: '-19%' },
      { label: 'Empty Return Miles', value: '-33%' }
    ]
  },

  // EDUCATION
  {
    id: 'school-management',
    name: 'School Management & K-12 ERP',
    group: 'Education',
    tagline: 'Complete Campus Administration, Digital Fee Gateway & Parent App',
    description: 'Modern campus operating system connecting principals, teachers, students, and parents. Features automated biometric attendance, live bus tracking on GPS, online exam evaluation, and digital report cards.',
    painPoints: [
      'Stressful cash and check fee collections leading to accounting delays',
      'Anxious parents calling school helplines during bus transit delays',
      'Teachers spending 30% of their working hours on manual clerical registers'
    ],
    nisttaSolutions: [
      'Automated recurring fee payment link with instant digital receipts',
      'Real-time school bus GPS tracking with speed and safe drop notification',
      'One-tap digital attendance, automated report card generator and lesson planner'
    ],
    keyApplications: ['Nistta EduSphere Campus OS', 'Nistta ParentBridge Mobile'],
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
    iconName: 'GraduationCap',
    colorScheme: {
      from: 'from-indigo-600',
      to: 'to-violet-700',
      badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30'
    },
    metrics: [
      { label: 'Fee Collection On-Time', value: '99.5%' },
      { label: 'Teacher Admin Hours Saved', value: '12 hrs/wk' },
      { label: 'Parent Engagement Rate', value: '96%' }
    ]
  }
];
