import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'
import { ZoomableFigure } from '@/components/zoomable-figure'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Lead Generation Case Study',
  description: 'How A/B testing, lead scoring and cleaner CRM data raised email open rates by 22% and saved 10 hours a week at WindWire Studio.',
  alternates: { canonical: '/case-study/windwire' },
}

const metrics = [
  ['22%', 'Higher email open rates'],
  ['18%', 'Better conversion efficiency'],
  ['10 hrs', 'Saved every week'],
  ['25%', 'Larger prospect database'],
]

export default function CaseStudyPage() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'overview', label: 'At a glance' },
          { id: 'challenge', label: 'Challenge' },
          { id: 'strategy', label: 'Approach' },
          { id: 'campaign-1', label: 'Results' },
          { id: 'playbook', label: 'Playbook' },
          { id: 'sample-work', label: 'Sample work' },
        ]}
      />
      <main id="main-content" className="case-study-page windwire-case-study">

      <header className="windwire-hero">
        <div className="windwire-brand-mark" aria-hidden="true">W</div>
        <p className="windwire-eyebrow">WindWire Studio · Outbound Growth &amp; Revenue Operations Case Study</p>
        <h1>How <em>A/B Testing</em> and Lead Scoring Raised Open Rates by 22%</h1>
        <div className="windwire-hero-meta"><p><span>Client</span>Founder of WindWire Studio</p><p><span>Timeline</span>Jan 2026 – Present</p></div>
        <p className="windwire-dek">WindWire Studio designs and builds digital products. Its clients are early-stage founders, fast-growing startups, AI companies, digital health teams, and agencies that need a reliable design and development partner.</p>
      </header>

      <section className="windwire-testimonial section-shell">
        <p className="windwire-label">Client partner</p>
        <blockquote>&ldquo;Divine didn&apos;t just send more outreach. He gave us a reliable way to find the right companies, start relevant conversations, and turn our lead expectations into a real sales pipeline.&rdquo;</blockquote>
        <p className="windwire-attribution">— Founder of WindWire Studio</p>
      </section>

      <section className="windwire-section section-shell" id="overview">
        <div className="windwire-section-intro"><p className="windwire-label">At a glance</p><h2>From sending outreach to <em>knowing what works.</em></h2></div>
        <div className="windwire-copy">
          <p><strong>The problem:</strong> WindWire&apos;s outbound had no reliable feedback loop. Subject lines, messaging and prospect segments went out without a clear read on what moved opens and replies.</p>
          <p><strong>What stood in the way:</strong> Outreach was prioritized by guesswork, CRM records needed manual entry and enrichment, and messaging wasn&apos;t always matched to the customer&apos;s pain point.</p>
          <p><strong>Who we targeted:</strong> Founders and product teams at startups, AI companies, and digital health firms who need design and MVP work. We also targeted agencies and consultants who could send WindWire repeat referrals.</p>
          <p><strong>What I did:</strong> I designed A/B tests for subject lines and messaging, built custom lead scoring models in the CRM, automated enrichment, integrated AI sentiment analysis and piloted conversational AI chatbots for initial qualification.</p>
        </div>
      </section>

      <section className="windwire-section windwire-challenge section-shell" id="challenge">
        <div className="windwire-section-intro"><p className="windwire-label">01. The challenge</p><h2>Good outreach, <em>no feedback loop.</em></h2></div>
        <div className="windwire-copy">
          <p>WindWire needed a way to tell which messages deserved more volume and which prospects deserved more attention. Without that, every send depended on the same guesswork.</p>
          <p>The first problem was the data underneath it. CRM records were maintained by hand, so the team lost hours each week to entry and enrichment instead of outreach. The second was targeting: without scoring, high-value prospects sat in the same queue as cold ones.</p>
        </div>
      </section>

      <section className="windwire-section windwire-strategy section-shell" id="strategy">
        <div className="windwire-section-intro"><p className="windwire-label">02. How I built it</p><h2>A testable, scored system for <em>every send.</em></h2></div>
        <div className="windwire-copy">
          <p>I built the system in three parts, each aimed at a different leak in the pipeline.</p>
          <h3>Part A: Test subject lines and messaging</h3>
          <p>I designed and implemented A/B testing strategies for email subject lines and messaging, which increased open rates by <strong>22%</strong>. I worked with marketing and product teams to align outbound messaging with evolving brand positioning and customer pain points.</p>
          <h3>Part B: Score leads with CRM data</h3>
          <p>I developed custom lead scoring models using CRM data to prioritize outreach efforts, improving conversion efficiency by <strong>18%</strong>.</p>
          <h3>Part C: Clean the data and sharpen targeting</h3>
          <p>I streamlined CRM data workflows with automated enrichment, reducing manual entry errors and saving <strong>10 hours weekly</strong>. I also integrated AI-driven sentiment analysis to tailor outreach messaging, piloted conversational AI chatbots for initial lead qualification, and ran competitive market analysis that expanded the prospect database by <strong>25%</strong>.</p>
        </div>
      </section>

      <section className="windwire-metrics section-shell" aria-label="Campaign results">
        <div className="windwire-section-heading"><p className="windwire-label">Results</p><p>Jan 2026 – Present · Outbound and CRM</p></div>
        <div className="windwire-metric-grid">{metrics.map(([value, label]) => <div className="windwire-metric" key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      </section>

      <section className="windwire-breakdown section-shell" id="campaign-1"><p className="windwire-label">03. What changed</p><ul>
        <li><strong>A/B testing for subject lines and messaging</strong> Open rates rose <span className="ww-hl"><strong>22%</strong></span>, and outbound matched WindWire&apos;s current positioning.</li>
        <li><strong>Custom lead scoring models</strong> Built on CRM data to prioritize outreach, improving conversion efficiency by <span className="ww-hl"><strong>18%</strong></span>.</li>
        <li><strong>Automated CRM enrichment</strong> Reduced manual entry errors and saved <span className="ww-hl"><strong>10 hours weekly</strong></span>.</li>
        <li><strong>AI sentiment analysis</strong> Tailored outreach messaging and improved engagement quality and response relevance.</li>
        <li><strong>Conversational AI chatbot pilot</strong> Handled initial lead qualification, accelerating response times and freeing sales resources for high-value prospects.</li>
        <li><strong>Competitive market analysis</strong> Identified untapped lead segments and expanded the prospect database by <span className="ww-hl"><strong>25%</strong></span>.</li>
      </ul></section>

      <section className="windwire-playbook section-shell" id="playbook">
        <div className="windwire-section-intro"><p className="windwire-label">The playbook</p><h2>Three habits that made outbound <em>measurable.</em></h2></div>
        <div className="windwire-steps">
          <article><span>01</span><h3>Test one variable at a time</h3><p>Subject lines and messaging were tested separately, so we could see what caused a lift instead of guessing. Open rates rose 22%.</p></article>
          <article><span>02</span><h3>Score before you send</h3><p>Lead scoring models on CRM data put the most promising accounts in front of sales first. Conversion efficiency improved by 18%.</p></article>
          <article><span>03</span><h3>Let AI take the first pass</h3><p>Sentiment analysis tailored messaging to what prospects cared about, and a chatbot pilot handled initial qualification, freeing sales time for high-value conversations.</p></article>
        </div>
      </section>

      <section className="windwire-bottom-line section-shell"><p className="windwire-label">04. The bottom line</p><h2>The system didn&apos;t just send more email. It showed WindWire <em>what was working.</em></h2><p>A/B testing raised open rates by 22%. Lead scoring improved conversion efficiency by 18%. Automated enrichment cut manual entry errors and saved 10 hours a week. Sentiment analysis and a chatbot pilot sharpened replies and qualification, while market analysis grew the prospect database by 25%.</p></section>

      <section className="windwire-media section-shell" id="sample-work">
        <p className="windwire-label">Sample work</p>
        <div className="windwire-media-gallery">
          <ZoomableFigure
            src="/images/sample-work/instantly-sending.webp"
            alt="Instantly sending view: 600 first emails sent and 99.5% delivered across seven segments"
            width={1624}
            height={536}
            caption="What 600 first emails across seven segments look like. One daily cap per segment, 99.5% delivered."
          />
          <ZoomableFigure
            src="/images/sample-work/instantly-leads.webp"
            alt="Instantly lead list showing 20,410 people across 16,893 companies, with country, company size, domain, city, phone and email columns"
            width={1600}
            height={1000}
            caption="What the pool behind one campaign looks like. Company names stay visible, contact names, emails and phone numbers are masked."
          />
        </div>
      </section>

      <CtaSection kicker="Need more qualified leads?" title={<>Let&apos;s build your <em>next pipeline.</em></>} />
    </main>
      <SiteFooter />
    </>
  )
}
