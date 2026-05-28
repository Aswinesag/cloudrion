export const serviceData = {
  "cloud-solutions": {
    metric: "99.9% Uptime",
    pillTag: "SCALE",
    title: "Cloud Solutions & DevOps",
    subtitle: "Scalable, Secure & High-Performance Cloud Infrastructure",
    description:
      "We design, deploy, and manage cloud environments that keep critical business systems fast, secure, and resilient.",
    heroImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: [
      "Cloud Infrastructure Setup",
      "CI/CD Automation Pipelines",
      "High Availability Systems",
      "Optimized Cloud Architectures",
    ],
    services: [
      {
        title: "Cloud Migration",
        description: "Structured migration plans for AWS, Azure, and Google Cloud environments.",
      },
      {
        title: "Server Management",
        description: "Provisioning, observability, patching, and ongoing infrastructure control.",
      },
      {
        title: "CI/CD Pipelines",
        description: "Automated build, test, and deployment workflows for faster releases.",
      },
      {
        title: "Performance Optimization",
        description: "Infrastructure tuning for speed, reliability, and cost control.",
      },
    ],
    process: [
      { step: "01", title: "Infrastructure Audit", description: "Assess workloads, risk, cost, and deployment constraints.", duration: "1 week" },
      { step: "02", title: "Cloud Architecture", description: "Design the target environment and operating model.", duration: "1-2 weeks" },
      { step: "03", title: "Migration & Automation", description: "Move systems and automate delivery workflows.", duration: "2-5 weeks" },
      { step: "04", title: "Monitoring & Support", description: "Set up alerts, dashboards, backups, and operating support.", duration: "Ongoing" },
    ],
    technologies: ["AWS", "Azure", "Docker", "Kubernetes", "Terraform"],
    projectTypes: [
      { type: "Cloud Setup", features: "Infrastructure, deployment, SSL, monitoring", timeline: "2-6 weeks" },
      { type: "Enterprise Cloud", features: "Multi-region availability, CI/CD, compliance controls", timeline: "6-10 weeks" },
    ],
  },
  "custom-software": {
    metric: "Zero Overhead",
    pillTag: "ENTERPRISE",
    title: "Custom Software Development",
    subtitle: "Tailored Solutions Built for Your Business Needs",
    description:
      "We develop custom software applications aligned with your workflows, operating model, and scalability requirements.",
    heroImage:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Web Applications", "Mobile Applications", "SaaS Platforms", "Enterprise Software"],
    services: [
      { title: "Web Platforms", description: "Modern web applications with secure APIs and clear user workflows." },
      { title: "Mobile Apps", description: "iOS, Android, and cross-platform products for business teams." },
      { title: "SaaS Products", description: "Subscription-ready products with roles, billing, dashboards, and analytics." },
      { title: "Legacy Modernization", description: "Upgrade old systems without losing operational continuity." },
    ],
    process: [
      { step: "01", title: "Discovery", description: "Define requirements, constraints, users, and success metrics.", duration: "1-2 weeks" },
      { step: "02", title: "Architecture", description: "Plan the product structure, data model, and integrations.", duration: "1-2 weeks" },
      { step: "03", title: "Delivery", description: "Build iteratively with reviews, testing, and release planning.", duration: "4-12 weeks" },
      { step: "04", title: "Iteration", description: "Improve the product through data, support, and roadmap cycles.", duration: "Ongoing" },
    ],
    technologies: ["React", "Node.js", "MongoDB", "TypeScript", "PostgreSQL"],
    projectTypes: [
      { type: "Custom Application", features: "Full-stack solution with secure user flows", timeline: "4-12 weeks" },
      { type: "SaaS Platform", features: "Billing, roles, dashboards, and admin controls", timeline: "8-16 weeks" },
    ],
  },
  "product-suite": {
    metric: "4x Workflow Gain",
    pillTag: "OPERATIONS",
    title: "CloudRion Product Suite",
    subtitle: "Smart Business Platforms for Streamlined Operations",
    description:
      "We develop and implement CloudRion platforms that automate business processes and centralize operational visibility.",
    heroImage:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["CRM Systems", "HRMS Platforms", "Billing Software", "ERP Systems"],
    services: [
      { title: "CRM System", description: "Sales, pipeline, contacts, and customer history in one operational layer." },
      { title: "HRMS", description: "Employee records, payroll workflows, attendance, and approvals." },
      { title: "Billing Software", description: "Invoices, payment tracking, finance workflows, and reports." },
      { title: "ERP Modules", description: "Inventory, operations, finance, and business process control." },
    ],
    process: [
      { step: "01", title: "Process Mapping", description: "Model current business operations and system gaps.", duration: "1 week" },
      { step: "02", title: "Module Planning", description: "Select, configure, and scope required product modules.", duration: "1-2 weeks" },
      { step: "03", title: "Implementation", description: "Deploy modules, migrate records, and configure workflows.", duration: "4-10 weeks" },
      { step: "04", title: "Enablement", description: "Train teams and monitor adoption after launch.", duration: "Ongoing" },
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
    projectTypes: [
      { type: "Business Suite", features: "CRM, HRMS, billing, and reporting", timeline: "6-16 weeks" },
    ],
  },
  "crm-erp": {
    metric: "360° Visibility",
    pillTag: "CONTROL",
    title: "CRM & ERP Solutions",
    subtitle: "Enterprise Systems for Better Business Control",
    description:
      "We implement and customize CRM and ERP systems to improve visibility, automation, accountability, and decision speed.",
    heroImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["CRM Systems", "ERP Platforms", "Automation Workflows", "Business Dashboards"],
    services: [
      { title: "CRM Setup", description: "Customer, sales, and service workflows configured around your team." },
      { title: "ERP Implementation", description: "Operational modules for finance, inventory, HR, and procurement." },
      { title: "Workflow Automation", description: "Approvals, triggers, alerts, and repeatable operating procedures." },
      { title: "Business Dashboards", description: "Role-based dashboards for performance, pipeline, and operations." },
    ],
    process: [
      { step: "01", title: "System Audit", description: "Review data, processes, and reporting pain points.", duration: "1 week" },
      { step: "02", title: "Configuration", description: "Customize modules, roles, permissions, and workflows.", duration: "2-6 weeks" },
      { step: "03", title: "Integration", description: "Connect existing tools and clean business data flows.", duration: "2-4 weeks" },
      { step: "04", title: "Training", description: "Onboard teams and refine operations after go-live.", duration: "Ongoing" },
    ],
    technologies: ["Odoo", "Zoho", "SAP", "PostgreSQL"],
    projectTypes: [
      { type: "Enterprise Integration", features: "CRM + ERP setup with dashboards", timeline: "4-10 weeks" },
    ],
  },
  "digital-marketing": {
    metric: "2.8x Lead Lift",
    pillTag: "GROWTH",
    title: "Digital Marketing Services",
    subtitle: "Grow Your Brand & Generate Quality Leads",
    description:
      "We help businesses build a sharper online presence and drive conversions through measurable digital marketing programs.",
    heroImage:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Brand Awareness Campaigns", "Lead Funnels", "Social Media Presence", "Ad Campaign Systems"],
    services: [
      { title: "Social Media Marketing", description: "Content and channel management for consistent audience engagement." },
      { title: "Paid Advertising", description: "Google and social campaigns optimized for quality leads and ROI." },
      { title: "Lead Generation", description: "Landing pages, funnels, and campaigns built around conversion." },
      { title: "Analytics Reporting", description: "Performance dashboards with clear insights and next actions." },
    ],
    process: [
      { step: "01", title: "Marketing Audit", description: "Review channels, audience, message, and conversion gaps.", duration: "1 week" },
      { step: "02", title: "Campaign Strategy", description: "Define offers, budgets, content, and measurement model.", duration: "1 week" },
      { step: "03", title: "Launch", description: "Build assets, tracking, audiences, and campaign workflows.", duration: "1-2 weeks" },
      { step: "04", title: "Optimization", description: "Improve performance through reporting and experiments.", duration: "Ongoing" },
    ],
    technologies: ["Google Ads", "Google Analytics", "SEMrush", "Mailchimp", "Canva"],
    projectTypes: [
      { type: "Marketing Campaign", features: "Multi-channel campaign and analytics", timeline: "2-8 weeks" },
    ],
  },
  "email-marketing": {
    metric: "42% Open Rate",
    pillTag: "RETENTION",
    title: "Email Marketing Automation",
    subtitle: "Convert Leads with Smart Email Campaigns",
    description:
      "We design automated email systems that nurture leads, reactivate customers, and keep communication consistent.",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Email Campaigns", "Automation Funnels", "Newsletters", "CRM Integrations"],
    services: [
      { title: "Campaign Setup", description: "Lifecycle campaigns for onboarding, retention, and conversion." },
      { title: "Automation", description: "Behavior-based journeys that reduce manual follow-up." },
      { title: "Newsletter Systems", description: "Clean templates, audience segmentation, and content cadence." },
      { title: "CRM Sync", description: "Connect campaigns to CRM records, tags, and customer status." },
    ],
    process: [
      { step: "01", title: "Audience Mapping", description: "Define segments, triggers, and message intent.", duration: "1 week" },
      { step: "02", title: "Flow Design", description: "Write sequence logic, timing, and conversion paths.", duration: "1 week" },
      { step: "03", title: "Build & QA", description: "Create templates, automations, forms, and tracking.", duration: "1-3 weeks" },
      { step: "04", title: "Optimize", description: "Improve open rates, clicks, and conversion quality.", duration: "Ongoing" },
    ],
    technologies: ["Mailchimp", "HubSpot", "Google Analytics"],
    projectTypes: [
      { type: "Automation Setup", features: "Email workflows and CRM integration", timeline: "1-4 weeks" },
    ],
  },
  "it-consulting": {
    metric: "30% Faster Roadmaps",
    pillTag: "STRATEGY",
    title: "IT Consulting & Digital Strategy",
    subtitle: "Smart Technology Decisions for Growth",
    description:
      "We guide businesses with pragmatic technology strategy, scalable architecture, and implementation planning.",
    heroImage:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Technology Roadmaps", "System Architectures", "Scalable Platforms", "Digital Strategies"],
    services: [
      { title: "Technology Consulting", description: "Decision support for systems, vendors, platforms, and architecture." },
      { title: "Digital Strategy", description: "Practical roadmap planning aligned with business priorities." },
      { title: "Architecture Design", description: "System diagrams, data flow, integration planning, and security posture." },
      { title: "Product Planning", description: "Feature sequencing, delivery planning, and operating model design." },
    ],
    process: [
      { step: "01", title: "Executive Discovery", description: "Clarify goals, budgets, constraints, and operating risks.", duration: "1 week" },
      { step: "02", title: "Architecture Review", description: "Evaluate systems and identify improvement paths.", duration: "1 week" },
      { step: "03", title: "Roadmap", description: "Create a phased plan for execution and measurement.", duration: "1-2 weeks" },
      { step: "04", title: "Advisory", description: "Support vendor selection, delivery governance, and iteration.", duration: "Ongoing" },
    ],
    technologies: ["AWS", "Microservices", "PostgreSQL", "React"],
    projectTypes: [
      { type: "Consulting Project", features: "Strategy, architecture, and delivery planning", timeline: "1-3 weeks" },
    ],
  },
  security: {
    metric: "24/7 Protection",
    pillTag: "RESILIENCE",
    title: "Security & Infrastructure",
    subtitle: "Protect, Monitor & Secure Your Systems",
    description:
      "We harden infrastructure, improve recovery readiness, and protect systems with security-first engineering practices.",
    heroImage:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Secure Systems", "Backup Solutions", "Disaster Recovery", "Compliance Systems"],
    services: [
      { title: "Application Security", description: "Authentication, authorization, encryption, and secure API practices." },
      { title: "Data Protection", description: "Backup, access controls, retention, and recovery policies." },
      { title: "Server Hardening", description: "Infrastructure security, patching, firewalls, and monitoring." },
      { title: "Disaster Recovery", description: "Recovery plans, restore testing, and operational continuity." },
    ],
    process: [
      { step: "01", title: "Security Audit", description: "Review systems, access, exposure, and operational risk.", duration: "1 week" },
      { step: "02", title: "Hardening", description: "Patch, configure, secure, and monitor critical layers.", duration: "2-4 weeks" },
      { step: "03", title: "Recovery Planning", description: "Design backups, failover, and restore procedures.", duration: "1-2 weeks" },
      { step: "04", title: "Monitoring", description: "Set alerts, reviews, and continuous improvement rhythms.", duration: "Ongoing" },
    ],
    technologies: ["Firewall", "Encryption", "AWS", "Docker"],
    projectTypes: [
      { type: "Security Setup", features: "Protection, backup, recovery, and monitoring", timeline: "2-5 weeks" },
    ],
  },
  maintenance: {
    metric: "24h SLA",
    pillTag: "OPTIMIZATION",
    title: "Maintenance & Support",
    subtitle: "Reliable Ongoing Support for Your Systems",
    description:
      "We provide continuous monitoring, updates, support, and improvements to keep your systems stable and current.",
    heroImage:
      "https://images.unsplash.com/photo-1581090700227-4c4bcb0b0d7a?auto=format&fit=crop&w=1800&q=80",
    whatWeBuild: ["Bug Fixing & Updates", "Performance Monitoring", "Feature Upgrades", "System Maintenance"],
    services: [
      { title: "Bug Fixing", description: "Prioritized fixes for production issues and user-impacting defects." },
      { title: "Monitoring", description: "Performance tracking, uptime checks, and alert response." },
      { title: "Feature Upgrades", description: "Incremental product improvements and compatibility updates." },
      { title: "Technical Support", description: "Ongoing support plans for business-critical systems." },
    ],
    process: [
      { step: "01", title: "System Intake", description: "Review architecture, access, backlog, and support needs.", duration: "1 week" },
      { step: "02", title: "Stabilization", description: "Resolve urgent issues and set monitoring baselines.", duration: "1-3 weeks" },
      { step: "03", title: "Maintenance Rhythm", description: "Run updates, reviews, fixes, and performance checks.", duration: "Monthly" },
      { step: "04", title: "Roadmap Support", description: "Plan upgrades and incremental product enhancements.", duration: "Ongoing" },
    ],
    technologies: ["Monitoring Tools", "Support Systems", "GitHub Actions", "Docker"],
    projectTypes: [
      { type: "Support Plan", features: "Ongoing maintenance, monitoring, and updates", timeline: "Monthly" },
    ],
  },
};

export const serviceCatalog = Object.entries(serviceData).map(([slug, service]) => ({
  slug,
  ...service,
}));

export const techLogos = {
  React: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  TypeScript: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  PostgreSQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  AWS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg",
  Azure: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
  Docker: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  Kubernetes: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
  Terraform: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
  "Google Analytics": "https://developers.google.com/identity/images/g-logo.png",
  "Google Ads": "https://developers.google.com/identity/images/g-logo.png",
  SEMrush: "https://www.semrush.com/lp/sem-1/icon-semrush.svg",
  Mailchimp: "https://eep.io/mc-cdn-images/icons/freddie-app-icon.png",
  HubSpot: "https://www.hubspot.com/hubfs/HubSpot_Logos/HubSpot-Inversed-Favicon.png",
};
