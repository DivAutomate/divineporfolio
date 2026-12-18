import type { Metadata } from 'next'
import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'
import { ZoomableFigure } from '@/components/zoomable-figure'

export const metadata: Metadata = {
  title: 'Operations Case Study',
  description: 'How I coordinated vendors, built a centralized project dashboard and kept quality consistent across regions at TransPerfect.',
  alternates: { canonical: '/case-study/transperfect' },
}

export default function TransPerfectCaseStudy() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'overview', label: 'At a glance' },
          { id: 'situation', label: 'Situation' },
          { id: 'friction', label: 'Friction' },
          { id: 'system', label: 'The system' },
          { id: 'routine', label: 'Routine' },
          { id: 'results', label: 'Results' },
          { id: 'sample-work', label: 'Sample work' },
        ]}
      />
      <main id="main-content" className="ai-case-study transperfect-case-study">

      <header className="ai-case-hero">
        <p className="ai-kicker">Case study · localization operations</p>
        <h1>Bringing Structure to <em>Global Localization Operations</em></h1>
        <p className="ai-lead">At TransPerfect, I worked as an Operations Assistant across vendor communications, project data and quality checks, keeping translation work accurate and visible across multiple regions.</p>
      </header>

      <section id="overview" className="ai-summary ai-section">
        <p className="ai-label">Project at a glance</p>
        <div>
          <p><strong>My role</strong> — Operations Assistant supporting translation and localization delivery, from vendor escalations and documentation to project reporting and QA.</p>
          <p><strong>The goal</strong> — Keep vendors, project data and quality checks aligned across regions and timezones.</p>
          <p><strong>The work</strong> — Vendor communications and escalations, data entry protocols, a centralized project dashboard, vendor database and contract documentation, compliance audits, and quality assurance monitoring.</p>
        </div>
      </section>

      <section id="situation" className="ai-section">
        <p className="ai-label">The situation</p>
        <div className="ai-copy">
          <p>TransPerfect is a global language services company. Translation projects move between project managers, vendors and QA teams across multiple regions, and each handoff has to stay accurate.</p>
          <p>Vendors worked in different timezones. Project statuses lived across different tools, translation discrepancies came in through busy email threads, and vendor records had to stay current and compliant. Without one shared view, small issues could sit unnoticed or turn into rework.</p>
        </div>
      </section>

      <section id="friction" className="ai-friction ai-section">
        <p className="ai-label">What was slowing us down</p>
        <div className="ai-copy">
          <p>Working across regions created the same operational problems every week:</p>
          <ul>
            <li><strong>Discrepancies took too long to resolve:</strong> Translation issues moved through long email chains before reaching the right vendor or owner.</li>
            <li><strong>Vendor records drifted:</strong> Database updates and contract documentation needed consistent ownership to stay accurate and policy-compliant.</li>
            <li><strong>No single view of project status:</strong> Status updates and resource allocation were hard to see in real time across tools.</li>
            <li><strong>Inconsistent data entry and QA:</strong> Without clear protocols, reporting accuracy and deliverable consistency suffered.</li>
          </ul>
        </div>
      </section>

      <section id="system" className="ai-highlights ai-section">
        <p className="ai-label">How I brought it together</p>
        <div className="ai-copy"><p>I built a support system around four areas of the operation.</p></div>
        <div className="ai-highlight-list">
          <article><span>01</span><div><h2>Vendor communications and escalations</h2><p><strong>What I did:</strong> Coordinated vendor communications and escalations to resolve translation discrepancies across multiple regions.</p><p><strong>What changed:</strong> Vendors and internal teams had a clear path for issues to be resolved, which improved client satisfaction.</p></div></article>
          <article><span>02</span><div><h2>Data entry protocols and reporting</h2><p><strong>What I did:</strong> Implemented data entry protocols inside project management tools so records followed a consistent standard.</p><p><strong>What changed:</strong> Improved accuracy and streamlined reporting for ongoing localization efforts.</p></div></article>
          <article><span>03</span><div><h2>A centralized project dashboard</h2><p><strong>What I did:</strong> Designed and implemented a centralized dashboard using project management software to visualize real-time project statuses and resource allocation.</p><p><strong>What changed:</strong> Project status and resourcing became visible in one place instead of being pieced together from scattered updates.</p></div></article>
          <article><span>04</span><div><h2>Vendor compliance and quality assurance</h2><p><strong>What I did:</strong> Managed vendor database updates and contract documentation for accuracy and policy compliance, monitored contractual obligations through regular audits, and checked QA standards during document production.</p><p><strong>What changed:</strong> Improved service quality and risk mitigation, fewer rework cycles, and more consistent final deliverables.</p></div></article>
        </div>
      </section>

      <section id="routine" className="ai-section">
        <p className="ai-label">How I kept it running</p>
        <div className="ai-copy">
          <p>A shared system only works if someone maintains it. I kept a regular operating rhythm.</p>
          <h2>The routine</h2>
          <h3>Daily</h3>
          <ul><li>Triage vendor escalations and translation discrepancies so each one reached the right owner.</li><li>Check the centralized dashboard for project risks and resource gaps.</li></ul>
          <h3>Weekly</h3>
          <ul><li>Update vendor database records and contract documentation.</li><li>Review project statuses and reporting with the delivery teams.</li></ul>
          <h3>As needed</h3>
          <ul><li>Adjust dashboard views, data protocols and vendor assignments when project scope or deadlines changed.</li></ul>
          <h3>Regularly</h3>
          <ul><li>Audit vendor compliance against contractual obligations and review QA standards during document production.</li></ul>
        </div>
      </section>

      <section id="results" className="ai-results ai-section">
        <p className="ai-label">The results</p>
        <div className="ai-copy">
          <p>The outcome was operational: cleaner records, clearer visibility and fewer surprises across regions.</p>
          <div className="ai-metrics-grid">
            <article><strong>Clear</strong><h2>Escalation path</h2><p>Translation discrepancies were coordinated with vendors and resolved across multiple regions.</p></article>
            <article><strong>Clean</strong><h2>Vendor records</h2><p>Database updates and contract documentation stayed accurate and aligned with company policy.</p></article>
            <article><strong>Visible</strong><h2>Project status</h2><p>One centralized dashboard showed real-time project statuses and resource allocation.</p></article>
            <article><strong>Consistent</strong><h2>Deliverables</h2><p>QA monitoring and data entry protocols reduced rework cycles and improved consistency.</p></article>
          </div>
        </div>
      </section>

      <section className="ai-section">
        <p className="ai-label">What I learned</p>
        <div className="ai-copy">
          <ul>
            <li><strong>Give every handoff an owner:</strong> Across regions, a clear escalation path matters more than another meeting.</li>
            <li><strong>Clean data is operational quality:</strong> Vendor records, contract documents and project statuses only help if they can be trusted.</li>
          </ul>
        </div>
      </section>

      <section className="ai-section transperfect-client">
        <p className="ai-label">Colleague feedback</p>
        <div className="ai-copy">
          <blockquote>“Divine is an outstanding Operations Assistant who consistently delivers excellence. During our time working together at TransPerfect, I was continually impressed by his organizational skills and his ability to handle complex operational challenges with ease. He acts as a central pillar for the team, keeping communication fluid and workflows running smoothly. I highly recommend Divine for any fast-paced operations role.”</blockquote>
          <cite>Colleague at TransPerfect</cite>
        </div>
      </section>

      <section id="sample-work" className="ai-section">
        <p className="ai-label">Sample work</p>
        <ZoomableFigure
          className="transperfect-board"
          src="/transperfect-trello-board.png"
          alt="Trello board titled Global Localization Pipeline and Timezone Sync, with columns for intake, production, a four-stage QA pipeline, timezone handoffs, and escalations"
          width={2419}
          height={1512}
          caption="One board for intake, production, QA and regional handoffs, built in project management software to keep status visible."
        />
      </section>

      <CtaSection kicker="Running global projects?" title={<>Let&apos;s improve<br /><em>your operations.</em></>} />
    </main>
      <SiteFooter />
    </>
  )
}
