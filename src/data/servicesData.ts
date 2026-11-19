import type { Service } from '../types';

export const servicesData: Service[] = [
  {
    id: 'website-development',
    title: 'Website Development & Modern Web Portals',
    category: 'Website Development',
    badge: 'Blazing Fast & SEO Optimized',
    shortDesc: 'Ultra-fast, high-converting digital storefronts, corporate web applications, and customer portals built with Next.js, React, and modern Jamstack architectures.',
    fullDesc: 'We craft bespoke web experiences designed for maximum business impact. From interactive 3D web applications and multi-language portals to high-traffic consumer websites, our engineering adheres to the highest Core Web Vitals performance benchmarks, accessibility (WCAG AA), and modern responsive design standards.',
    iconName: 'Globe',
    technologies: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS', 'Three.js / WebGL', 'GraphQL', 'Edge Runtime', 'Vercel / AWS'],
    deliverables: [
      'Pixel-perfect, mobile-first responsive interfaces',
      'Sub-second page load times with 98+ Lighthouse scores',
      'Custom Headless CMS integration (Sanity, Strapi, Contentful)',
      'Built-in Technical SEO, OpenGraph, and JSON-LD Schema markup',
      'Interactive 3D product visualizers and micro-animations'
    ],
    caseStudyHighlight: 'Delivered an interactive real estate portal with 3D virtual tours that boosted client lead conversion by 52% and maintained 100/100 Core Web Vitals.',
    color: 'from-blue-500 to-indigo-600'
  },
  {
    id: 'application-development',
    title: 'Application Development & Enterprise Cloud SaaS',
    category: 'Application Development',
    badge: 'Scalable & High Concurrency',
    shortDesc: 'Resilient multi-tenant SaaS platforms, robust ERP systems, and business process automation engines engineered on microservices architectures.',
    fullDesc: 'We build enterprise-grade software applications tailored to intricate domain workflows. Whether engineering a hospital information system, real-time logistics tracking engine, or society billing SaaS, our systems feature rock-solid multi-tenant security, horizontal autoscaling, event-driven pipelines, and comprehensive REST / gRPC API backbones.',
    iconName: 'Layers',
    technologies: ['Node.js / Bun', 'Python / FastAPI', 'Go', 'PostgreSQL / Prisma', 'Redis', 'Docker & Kubernetes', 'Kafka / RabbitMQ', 'GraphQL'],
    deliverables: [
      'Multi-tenant architecture with tenant-level data isolation',
      'Role-based access control (RBAC) and granular permission matrix',
      'Real-time WebSocket data synchronization & live dashboards',
      'Automated CI/CD pipelines with automated regression testing',
      'Comprehensive OpenAPI / Swagger API documentation'
    ],
    caseStudyHighlight: 'Architected a multi-hospital bed and OPD management platform processing over 4,000 patient transactions daily with 99.99% uptime.',
    color: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'mobile-application-development',
    title: 'Mobile Application Development (iOS & Android)',
    category: 'Mobile Application Development',
    badge: 'Native Performance & Offline-First',
    shortDesc: 'Polished, high-performance mobile apps built with Flutter, React Native, and native Swift/Kotlin with offline synchronization and hardware integrations.',
    fullDesc: 'We deliver intuitive, fluid consumer and enterprise mobile applications. From on-demand grocery picker apps and patient telehealth portals to security guard gate-pass scanners and stylist booking apps, we integrate biometric authentication, camera barcoding, BLE peripherals, push notifications, and seamless offline data replication.',
    iconName: 'Smartphone',
    technologies: ['Flutter', 'React Native', 'Swift (iOS)', 'Kotlin (Android)', 'SQLite / WatermelonDB', 'Firebase / Supabase', 'BLE / IoT', 'WebRTC'],
    deliverables: [
      'Single codebase cross-platform deployments with 60fps animations',
      'Offline-first architecture with automatic background sync',
      'Hardware peripheral integration (Barcode, Bluetooth, Biometric)',
      'Interactive push notifications with deep-linking support',
      'Full App Store & Google Play Store submission & review compliance'
    ],
    caseStudyHighlight: 'Engineered a housing society gate-security mobile app with instant resident approval push notifications and sub-second QR code visitor verification.',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'ai-services',
    title: 'AI Services & Intelligent Agentic Automation',
    category: 'AI Services',
    badge: 'LLMs, Computer Vision & RAG',
    shortDesc: 'Custom AI agents, private enterprise Large Language Models (LLMs), automated document intelligence, computer vision, and predictive analytics pipelines.',
    fullDesc: 'We empower companies with practical, high-ROI artificial intelligence capabilities. We develop autonomous agentic workflows that execute actions within your CRM or ERP, retrieval-augmented generation (RAG) knowledge systems over internal documentation, predictive inventory algorithms, and computer vision models for automated quality control.',
    iconName: 'Cpu',
    technologies: ['PyTorch', 'OpenAI / Anthropic APIs', 'LangChain / LlamaIndex', 'Ollama / Local LLMs', 'ChromaDB / Pinecone', 'FastAPI', 'OpenCV', 'Hugging Face'],
    deliverables: [
      'Bespoke RAG engines with semantic search over enterprise documents',
      'Autonomous multi-step AI agents with tool-calling capabilities',
      'AI-powered clinical transcription & medical record extraction',
      'Computer vision models for site safety and retail shelf monitoring',
      'Continuous evaluation, guardrails, and hallucination prevention filters'
    ],
    caseStudyHighlight: 'Deployed a custom clinic prescription assistant that parses doctor voice notes into structured HL7 diagnostic prescriptions with 99.4% clinical terminology accuracy.',
    color: 'from-amber-500 to-rose-600'
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Architecture, DevOps & Cyber Security',
    category: 'Cloud & Architecture',
    badge: 'Zero-Downtime & Security Hardened',
    shortDesc: 'Enterprise cloud infrastructure, Kubernetes orchestration, zero-downtime CI/CD automation, and rigorous regulatory compliance (HIPAA, GDPR, SOC-2).',
    fullDesc: 'Our certified cloud engineers design secure, self-healing cloud topologies across AWS, Google Cloud, and Azure. We implement Infrastructure as Code (Terraform), automated canary deployments, observability stacks (Prometheus, Grafana), and rigorous end-to-end data encryption to safeguard mission-critical data.',
    iconName: 'Cloud',
    technologies: ['AWS', 'Google Cloud', 'Terraform', 'Kubernetes', 'Docker', 'GitHub Actions', 'Datadog', 'Cloudflare'],
    deliverables: [
      'Infrastructure as Code (IaC) with reproducible Terraform scripts',
      'Automated autoscaling policies responding to traffic spikes',
      'HIPAA and GDPR data compliance hardening and audit logs',
      'Zero-downtime blue/green deployment pipelines',
      '24/7 proactive monitoring and anomaly alerting setup'
    ],
    caseStudyHighlight: 'Migrated a regional logistics platform to serverless Kubernetes, reducing monthly cloud infrastructure spend by 38% while doubling peak throughput capacity.',
    color: 'from-cyan-500 to-blue-600'
  }
];
