import type { Metadata } from 'next'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { services, site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'Divine Jude is an AI-powered executive assistant for founders and small teams, covering inbox, calendar, projects, research and the AI automations behind the work.',
  alternates: { canonical: '/about' },
}

const principles = [
  { title: 'Understand the work first', text: 'Before changing anything, I learn how you already work, what matters most, and where time is being lost.' },
  { title: 'Keep it simple', text: 'Clear routines and familiar tools beat clever setups. If your team can’t use it easily, it isn’t finished.' },
  { title: 'Follow through', text: 'Small tasks closed on time build trust. I keep you updated, flag problems early, and finish what I start.' },
]

const experience = [
  { period: 'Executive support', role: 'Executive & personal assistant', text: 'Managed the inbox, calendar, travel, personal administration, and weekly reporting for a manufacturing General Manager.' },
  { period: 'Automation & outreach', role: 'Lead generation, CRM automation & invoice processing', text: 'Built Sales Navigator and Apollo outreach pipelines that turned 1,975+ prospects into 231 replies and 3 clients, moved a nationwide collector\'s 90,000+ kitchens from manual dispatch onto CRM routing, and cut invoice processing from 40 minutes to under 10.' },
  { period: 'Project management', role: 'Project & operations coordinator', text: 'Ran 100+ multilingual projects at once for a global language services provider, across vendors, teams, and three timezones.' },
  { period: 'E-commerce', role: 'Shopify e-commerce & performance marketing', text: 'Grew a small artisan brand’s online sales and ad returns while handling day-to-day store administration.' },
]

const tools = [
  { name: 'Trello', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/trello.svg' },
  { name: 'Asana', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/asana.svg' },
  { name: 'Airtable', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/airtable.svg' },
  { name: 'Notion', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/notion.svg' },
  { name: 'Monday.com', src: '/images/tools/monday.svg' },
  { name: 'GoHighLevel', src: '/images/gohighlevel.png' },
  { name: 'HubSpot', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/hubspot.svg' },
  { name: 'Zoho CRM', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/zoho.svg' },
  { name: 'Zoho Books', src: '/images/tools/zoho-books.png' },
  { name: 'ClickFunnels', src: '/images/tools/clickfunnels.png' },
  { name: 'Slack', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/slack/default.svg' },
  { name: 'Zoom', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/zoom/default.svg' },
  { name: 'Gmail', src: '/images/tools/gmail.svg' },
  { name: 'Google Calendar', src: '/images/tools/google-calendar.svg' },
  { name: 'Calendly', src: '/images/tools/calendly.svg' },
  { name: 'Superhuman', src: '/images/tools/superhuman.png' },
  { name: 'TripIt', src: '/images/tools/tripit.png' },
  { name: 'Apollo', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/apollodotio/mono.svg' },
  { name: 'Instantly', src: '/images/tools/instantly.png' },
  { name: 'Sales Navigator', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/linkedin/default.svg' },
  { name: 'ZoomInfo', src: '/images/tools/zoominfo.png' },
  { name: 'Clay', src: '/images/tools/clay.png' },
  { name: 'n8n', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/n8n.svg' },
  { name: 'Zapier', src: '/images/tools/zapier.svg' },
  { name: 'Make', src: '/images/tools/make.svg' },
  { name: 'Claude', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/claude.svg' },
  { name: 'ChatGPT', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/openai-chatgpt/mono.svg' },
  { name: 'LangChain', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/langchain.svg' },
  { name: 'Shopify', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/shopify.svg' },
  { name: 'Klaviyo', src: '/images/tools/klaviyo.png' },
  { name: 'Meta Ads', src: '/images/tools/meta.svg' },
  { name: 'Google Analytics', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/googleanalytics.svg' },
  { name: 'Canva', src: 'https://cdn.jsdelivr.net/gh/glincker/thesvg@2e6109e60b391e777833f52b63571542b5446e49/public/icons/canva/default.svg' },
  { name: 'Google Workspace', src: '/images/tools/google-workspace.svg' },
  { name: 'Microsoft 365', src: '/images/tools/microsoft-365.svg' },
  { name: 'Google Sheets', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/googlesheets.svg' },
  { name: 'Odoo', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/odoo.svg' },
  { name: 'ERPNext', src: 'https://cdn.jsdelivr.net/npm/simple-icons@16.37.0/icons/erpnext.svg' },
]

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <header className="page-hero container">
          <p className="label">About me</p>
          <h1>An AI-powered <em>executive assistant.</em></h1>
          <p className="lead">I run the week for founders and small teams: inbox, calendar, travel, projects and research, with AI and n8n systems handling the repeatable admin behind it.</p>
        </header>

        <section className="container" aria-label="Profile">
          <div className="about-split">
            <div className="portrait-panel">
              <img src={site.portrait} alt="Divine Jude in a white shirt, looking to the side" width={300} height={300} />
            </div>
            <div className="about-split-copy">
              <p>I work as an AI-powered executive assistant for founders and small teams. Most of the job is invisible: the inbox stays answered, the calendar holds, the travel works, the notes get written, and the follow-up actually happens.</p>
              <p>The other half is the systems behind it. I map where the admin repeats, then build the AI and n8n pipelines that route it, log it and report it. Five years of that work has covered executive support, global project coordination, outbound research, e-commerce and back-office admin.</p>
              <p>I work remotely from Nigeria, adapt to your tools and timezone, and check the output before anything reaches a client or a live system.</p>
            </div>
          </div>
        </section>

        <section className="section container" aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title">How I <em>work</em></h2>
          </div>
          <ul className="services-grid three">
            {principles.map((item, index) => (
              <li className="service" key={item.title}>
                <span className="label">{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section container" aria-labelledby="services-title">
          <div className="section-head">
            <h2 id="services-title">What I <em>do</em></h2>
          </div>
          <ul className="services-grid">
            {services.map((service, index) => (
              <li className="service" key={service.title}>
                <span className="label">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="section container" aria-labelledby="experience-title">
          <div className="section-head">
            <h2 id="experience-title"><em>Experience</em></h2>
          </div>
          <ol className="timeline">
            {experience.map((item) => (
              <li key={item.role}>
                <span className="label">{item.period}</span>
                <div><h3>{item.role}</h3><p>{item.text}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section container" aria-labelledby="tools-title">
          <div className="section-head">
            <h2 id="tools-title">Tools I <em>use</em></h2>
          </div>
          <ul className="tool-list">
            {tools.map((tool) => (
              <li key={tool.name}><img src={tool.src} alt="" width={24} height={24} loading="lazy" />{tool.name}</li>
            ))}
          </ul>
        </section>

        <CtaSection kicker="Let's work together" title={<>Tell me what&apos;s<br /><em>slowing you down.</em></>} secondary={{ label: 'View portfolio', href: '/work' }} />
      </main>
      <SiteFooter />
    </>
  )
}
