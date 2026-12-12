import Link from 'next/link'
import { ArrowUpRight, Download } from 'lucide-react'
import { CtaSection } from '@/components/cta-section'
import { ProjectCard } from '@/components/project-card'
import { SiteFooter } from '@/components/site-footer'
import { SiteNav } from '@/components/site-nav'
import { projects, services, site, stats } from '@/lib/site'

const clients = ['TransPerfect', 'Mahoney Environmental', 'Pura Utz', 'WindWire Studio', 'Prima Corporation']
const clientGroups = [0, 1]

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main-content">
        <section className="hero container" aria-labelledby="hero-title">
          <div className="hero-eyebrow label">
            <span>AI-powered virtual assistant</span>
            <span>{site.location}</span>
          </div>
          <div className="hero-grid">
            <div>
              <h1 id="hero-title">Your AI-powered <em>virtual assistant.</em></h1>
              <p className="hero-lead">Every new customer, hire or project adds admin, and most of it still lands on the founder. I run the week for founders and small teams: inbox, calendar, travel, projects and research. Then I build the AI and n8n automations behind it, so the admin that repeats gets routed, logged and reported instead of landing back on your desk.</p>
              <div className="btn-row">
                <Link className="btn btn-primary" href="/contact">Start a conversation <ArrowUpRight size={16} aria-hidden="true" /></Link>
                <Link className="btn btn-secondary" href="/work">See my work</Link>
                <a className="btn btn-secondary" href="/divine-jude-cv.pdf" type="application/pdf" target="_blank" rel="noreferrer">
                  Download CV <Download size={16} aria-hidden="true" />
                  <span className="sr-only"> (PDF)</span>
                </a>
              </div>
            </div>
            <img className="hero-portrait" src={site.portrait} alt="Divine Jude in a white shirt, looking to the side" width={260} height={260} fetchPriority="high" />
          </div>
          <div className="hero-clients">
            <span className="label">Worked with</span>
            <div className="clients-marquee">
              <div className="clients-track">
                {clientGroups.map((group) => (
                  <ul className="clients-group" key={group} aria-hidden={group > 0 ? true : undefined}>
                    {clients.map((client) => <li key={client}>{client}</li>)}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="container" aria-label="Results at a glance">
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span><span className="stat-source">{stat.source}</span></li>
            ))}
          </ul>
        </section>

        <section className="section container" aria-labelledby="services-title">
          <div className="section-head">
            <h2 id="services-title">How I can <em>help</em></h2>
            <p className="label">Six ways to get time back</p>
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

        <section className="section container" id="work" aria-labelledby="work-title">
          <div className="section-head">
            <h2 id="work-title">Selected <em>work</em></h2>
            <Link className="text-link" href="/work">View all {projects.length} case studies <ArrowUpRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 4).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
        </section>

        <section className="section container" aria-labelledby="about-title">
          <div className="about-split">
            <div className="portrait-panel">
              <img src={site.portrait} alt="" loading="lazy" decoding="async" width={300} height={300} />
            </div>
            <div className="about-split-copy">
              <p className="label">About me</p>
              <h2 id="about-title">Calm, organized, and <em>easy to work with.</em></h2>
              <p>I work as an AI-powered virtual assistant for founders and small teams. Most of the week is invisible: the inbox stays answered, the calendar holds, travel gets booked, and the follow-ups actually happen.</p>
              <p>Behind that sits a working stack of AI and n8n automations. The admin that repeats gets routed, logged and reported, so it stops landing back on your desk.</p>
              <Link className="text-link" href="/about">More about me <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>

        <section className="section container" aria-labelledby="feedback-title">
          <div className="section-head">
            <h2 id="feedback-title">Reliable when things <em>move fast</em></h2>
            <p className="label">Operations feedback</p>
          </div>
          <figure className="pull-quote">
            <blockquote>&ldquo;Divine didn&apos;t just send more outreach. He gave us a reliable way to find the right companies, start relevant conversations, and turn our lead expectations into a real sales pipeline.&rdquo;</blockquote>
            <figcaption>Stephen, founder of WindWire Studio</figcaption>
          </figure>
        </section>

        <CtaSection kicker="Ready when you are" title={<>Let&apos;s take work<br /><em>off your plate.</em></>} secondary={{ label: 'View portfolio', href: '/work' }} />
      </main>
      <SiteFooter />
    </>
  )
}
