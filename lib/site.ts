export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://divinejude.vercel.app'

export const site = {
  name: 'Divine Jude',
  email: 'judedivine9@gmail.com',
  formspreeId: 'xrpqgawk',
  booking: 'https://calendly.com/divinejude/30min',
  location: 'Nigeria · Working remotely worldwide',
  portrait: '/images/portrait.webp',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/divinejude/' },
    { label: 'X', href: 'https://x.com/divautomation' },
  ],
}

export type Project = {
  slug: string
  title: string
  category: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  href: string
}

export const projects: Project[] = [
  {
    slug: 'executive-support',
    title: 'Executive Support',
    category: 'Executive assistance · Personal administration',
    description: 'Executive support across five business units, with briefing templates that cut preparation time by 30% and a contact base of 200+ key partners.',
    tags: ['Executive support', 'Briefings', 'Confidential documents'],
    image: '/images/covers/executive-support.webp',
    imageAlt: 'Illustration of a weekly calendar, envelope, travel ticket, and checklist',
    href: '/case-study/executive-virtual-support',
  },
  {
    slug: 'project-management',
    title: 'Operations Support',
    category: 'Operations support · Localization delivery',
    description: 'A centralized project dashboard, tighter vendor protocols and QA checks that kept localization work accurate and visible across regions.',
    tags: ['Vendor management', 'Compliance', 'QA'],
    image: '/images/covers/project-management.webp',
    imageAlt: 'Illustration of a task board with clocks showing different timezones',
    href: '/case-study/transperfect',
  },
  {
    slug: 'lead-generation',
    title: 'Lead Generation',
    category: 'Outbound email · CRM & lead scoring',
    description: 'A testable outbound system that raised email open rates 22%, improved conversion efficiency 18%, saved 10 hours a week and grew the prospect database 25%.',
    tags: ['A/B testing', 'Lead scoring', 'CRM enrichment'],
    image: '/images/covers/lead-generation.webp',
    imageAlt: 'Illustration of contact cards narrowing through a funnel into one qualified lead',
    href: '/case-study/windwire',
  },
  {
    slug: 'ecommerce-growth',
    title: 'E-Commerce Growth',
    category: 'Shopify storefront · E-commerce operations',
    description: 'Store tests, a new payment gateway and ERP integration that raised average order value 12%, cut cart abandonment 22% and reduced order processing time 25%.',
    tags: ['A/B testing', 'Payments', 'ERP integration'],
    image: '/images/covers/ecommerce-growth.webp',
    imageAlt: 'Illustration of an online store window with a rising sales chart',
    href: '/case-study/pura-utz',
  },
  {
    slug: 'field-operations',
    title: 'AI & Automation Engineering',
    category: 'Field operations · AI automation',
    description: 'Machine learning route models, IoT data pipelines and Docker deployments that cut manual data entry 30% and reduced system downtime 20%.',
    tags: ['Machine learning', 'IoT', 'Docker & Kubernetes'],
    image: '/images/covers/field-operations.webp',
    imageAlt: 'Illustration of a route schedule and map with connected location pins',
    href: '/case-study/mahoney-environmental',
  },
  {
    slug: 'ai-implementation',
    title: 'AI Implementation',
    category: 'Deal screening · Document review',
    description: 'Two connected workflows that screen property deals, contact brokers, and check title documents, cutting review time by 80%.',
    tags: ['n8n', 'LangChain', 'Airtable'],
    image: '/images/covers/ai-implementation.webp',
    imageAlt: 'Illustration of a property document connected to two review steps',
    href: '/case-study/ai-implementation',
  },
  {
    slug: 'invoice-automation',
    title: 'Invoice Processing',
    category: 'Accounts payable · Back office',
    description: 'An invoice workflow that cut processing from 40 minutes to under 10, with seven in ten invoices handled hands-free.',
    tags: ['n8n', 'Vision OCR', 'Zoho Books'],
    image: '/images/invoice-automation-cover.webp',
    imageAlt: 'Illustration of an approved invoice moving through a workflow',
    href: '/case-study/invoice-automation',
  },
  {
    slug: 'lead-follow-up-recovery',
    title: 'Lead Follow-Up Recovery',
    category: 'Sample build · n8n, GoHighLevel & Claude',
    description: 'A self-directed sample build from an Upwork brief: lead intake, CRM updates, AI-drafted replies, guardrails, timed follow-ups and failure handoffs in one n8n workflow.',
    tags: ['n8n', 'GoHighLevel', 'Claude', 'Webhooks'],
    image: '/images/covers/lead-followup-recovery.jpg',
    imageAlt: 'Illustration of a lead card moving through a CRM, an email, a clock and a guardrail check',
    href: '/case-study/lead-follow-up-recovery',
  },
]

export const services = [
  { title: 'Executive support', text: 'Inbox, calendar, travel, research and the follow-ups that decide whether things move, with AI drafting and summarising the repeatable work and a person checking every send.' },
  { title: 'AI & workflow automation', text: 'Practical n8n and AI pipelines for repetitive admin: routing, extraction, reporting and the handoffs in between, reviewed before anything touches live records.' },
  { title: 'Operations & project coordination', text: 'Clear timelines, task boards, vendor handoffs, compliance checks, and status updates that keep delivery on track.' },
  { title: 'Lead generation', text: 'A/B-tested outbound, lead scoring models and automated CRM enrichment that fill your pipeline with better-fit prospects.' },
  { title: 'E-commerce growth', text: 'Product and pricing tests, checkout fixes, inventory sync and ERP integration that help a store sell and fulfil smoothly.' },
  { title: 'Data & reporting', text: 'Data entry and clean-up for spreadsheets, CRM records, invoices and receipts, plus simple dashboards, so decisions start from accurate numbers.' },
]

export const stats = [
  { value: '22%', label: 'Higher email open rates', source: 'WindWire Studio' },
  { value: '30%', label: 'Faster briefing preparation', source: 'Prima Corporation' },
  { value: '30%', label: 'Less manual data entry', source: 'Mahoney Environmental' },
  { value: '22%', label: 'Lower cart abandonment', source: 'Pura Utz' },
]
