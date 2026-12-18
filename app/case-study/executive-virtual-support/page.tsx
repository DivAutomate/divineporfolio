import type { Metadata } from 'next'
import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'
import { ZoomableFigure } from '@/components/zoomable-figure'

export const metadata: Metadata = {
  title: 'Executive Support Case Study',
  description: 'How I supported a General Manager at Prima Corporation Ltd across five business units, with briefing templates that cut preparation time by 30%.',
  alternates: { canonical: '/case-study/executive-virtual-support' },
}

export default function ExecutiveVirtualSupportCaseStudy() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'overview', label: 'At a glance' },
          { id: 'situation', label: 'Situation' },
          { id: 'friction', label: 'Friction' },
          { id: 'framework', label: 'Framework' },
          { id: 'results', label: 'Outcome' },
          { id: 'tools', label: 'Skills' },
          { id: 'sample-work', label: 'Sample work' },
        ]}
      />
      <main id="main-content" className="ai-case-study support-case-study">

      <header className="ai-case-hero">
        <p className="ai-kicker">Case study · executive and personal support</p>
        <h1>Executive support that keeps <em>the business moving.</em></h1>
        <p className="ai-lead">A general manager at Prima Corporation Ltd carried five business units, vendor contracts, board meetings and 200+ key partner relationships at the same time. I built the support system that kept all of it moving.</p>
      </header>

      <section id="overview" className="ai-summary ai-section">
        <p className="ai-label">At a glance</p>
        <div>
          <p><strong>My role:</strong> Executive and personal assistant to the General Manager and Business Head. I handled the information, the coordination and the follow-through behind their decisions.</p>
          <p><strong>The goal:</strong> Keep their attention on decisions, not on sorting.</p>
          <p><strong>The work:</strong> Cross-departmental communications, confidential document management, vendor negotiations and contract renewals, corporate events and board meetings, a key partner contact database, and standardized executive briefings.</p>
        </div>
      </section>

      <section id="situation" className="ai-section">
        <p className="ai-label">The situation</p>
        <div className="ai-copy">
          <p>They ran a busy manufacturing operation across five business units. Project updates, vendor contracts, board meetings and stakeholder requests all landed on the same desk, often with the clock running.</p>
          <p>Everything needed a clear owner. Documents had to stay retrievable and compliant with corporate data policies, vendor terms needed attention, and every board or event detail had to stay confidential.</p>
        </div>
      </section>

      <section id="friction" className="ai-friction ai-section">
        <p className="ai-label">What was getting in the way</p>
        <div className="ai-friction-grid is-pair">
          <article><b>01</b><h2>Siloed updates</h2><p>Project updates came from five business units in different formats, making it hard for the executive to see the full picture.</p></article>
          <article><b>02</b><h2>Scattered documents</h2><p>Confidential records were slow to retrieve and needed a system that kept them compliant with corporate data policies.</p></article>
          <article><b>03</b><h2>Slow briefing prep</h2><p>Pulling the right information for each meeting took too long, and format changed from briefing to briefing.</p></article>
          <article><b>04</b><h2>Events and vendor admin</h2><p>Board meetings, corporate events for up to 100 attendees, vendor renewals and 200+ partner contacts all needed careful tracking.</p></article>
        </div>
      </section>

      <section id="framework" className="ai-highlights ai-section">
        <p className="ai-label">How I supported the work</p>
        <div className="ai-copy"><p>I built a support system that covered five areas of the executive office:</p></div>
        <div className="ai-highlight-list">
          <article><span>01</span><div><h2>Cross-departmental communications</h2><p>Project updates moved through five business units, so the executive needed one clear line of sight across all of them.</p><div className="action-list"><strong>What I did:</strong><ul><li>Coordinated communications across departments to streamline project updates.</li><li>Kept request owners, deadlines and open decisions in one place so progress was easy to follow.</li><li>Enhanced executive visibility by giving the General Manager a consistent view of what each unit was working on.</li></ul></div></div></article>
          <article><span>02</span><div><h2>Confidential document management</h2><p>Executive records were sensitive and needed to be easy to retrieve without risking compliance.</p><div className="action-list"><strong>What I did:</strong><ul><li>Implemented a confidential document management system with clear naming and retrieval rules.</li><li>Improved retrieval efficiency, so the right document surfaced when it was needed.</li><li>Kept the system compliant with corporate data policies and confidentiality requirements.</li></ul></div></div></article>
          <article><span>03</span><div><h2>Vendor negotiations and contract renewals</h2><p>The executive office relied on a set of vendors whose terms and renewals needed active ownership.</p><div className="action-list"><strong>What I did:</strong><ul><li>Facilitated vendor negotiations and contract renewals on behalf of the executive office.</li><li>Tracked contract terms and renewal dates so nothing lapsed or slipped through.</li><li>Contributed to cost savings and improved service terms for the business.</li></ul></div></div></article>
          <article><span>04</span><div><h2>Events and board meetings</h2><p>High-profile corporate events and board meetings carried strict logistics and confidentiality requirements.</p><div className="action-list"><strong>What I did:</strong><ul><li>Organized high-profile corporate events and board meetings from planning through to execution.</li><li>Managed logistics for up to 100 attendees, including scheduling, materials and vendor coordination.</li><li>Maintained strict confidentiality throughout, with clear briefing notes and controlled distribution.</li></ul></div></div></article>
          <article><span>05</span><div><h2>Stakeholder contacts and executive briefings</h2><p>With more than 200 key partners, the executive needed fast access to contacts and consistent meeting preparation.</p><div className="action-list"><strong>What I did:</strong><ul><li>Designed and maintained a comprehensive contact database of over 200 key partners, accelerating communication workflows.</li><li>Developed standardized briefing templates for executive meetings, improving clarity for decision-making.</li><li>Reduced preparation time by 30%, so the executive walked into each meeting with the right information.</li></ul></div></div></article>
        </div>
      </section>

      <section id="results" className="ai-results ai-section">
        <p className="ai-label">The outcome</p>
        <div className="ai-copy">
          <p>The executive got time back for decisions, and the office ran on clear records. These are the numbers behind that change.</p>
          <div className="ai-metrics-grid">
            <article><strong>5</strong><h2>Business units coordinated</h2><p>Project updates streamlined with one consistent line of sight.</p></article>
            <article><strong>100</strong><h2>Event and board attendees</h2><p>Logistics managed for corporate events and board meetings, with strict confidentiality.</p></article>
            <article><strong>200+</strong><h2>Key partner contacts</h2><p>Maintained in one database that accelerated communication workflows.</p></article>
            <article><strong>30%</strong><h2>Faster briefing preparation</h2><p>Standardized templates improved information clarity for decision-making.</p></article>
          </div>
        </div>
      </section>

      <section className="ai-section">
        <p className="ai-label">The takeaway</p>
        <div className="ai-copy">
          <p>Executive support works best when it covers the whole office, not one task at a time. Communication, documents, vendors, events and briefings were all competing for the same attention. Connecting them gave the General Manager and Business Head one dependable layer underneath every decision.</p>
          <p>The judgment, the relationships and the final call stayed with a person. The structure behind them was what made it hold.</p>
        </div>
      </section>

      <section id="tools" className="ai-section">
        <div className="ai-stack"><p className="ai-label">Skills used</p><ul>
          <li><strong>Communication</strong><span>Cross-departmental coordination · Executive visibility</span></li>
          <li><strong>Document management</strong><span>Confidential records · Policy compliance · Retrieval systems</span></li>
          <li><strong>Vendor management</strong><span>Negotiations · Contract renewals · Service terms</span></li>
          <li><strong>Events and board meetings</strong><span>Logistics for up to 100 attendees · Confidentiality</span></li>
          <li><strong>Stakeholder database</strong><span>200+ key partner contacts</span></li>
          <li><strong>Executive briefings</strong><span>Notion agendas · Google Sheets · Standardized templates</span></li>
        </ul></div>
      </section>

      <section id="sample-work" className="ai-section support-sample-work">
        <p className="ai-label">Sample work</p>
        <div className="ai-workflow-gallery support-samples">
          <ZoomableFigure
            src="/images/sample-work/calendar-control.webp"
            alt="Google Calendar week view with daily briefings, deep work blocks, meeting preparation, reviews, and protected personal time"
            width={1400}
            height={787}
            caption="Daily briefings, meeting prep and protected focus time on one week view."
          />
          <ZoomableFigure
            src="/images/sample-work/executive-brief.webp"
            alt="Three-panel workflow: an email asking for a good summary, an excerpt from the source article, and the finished one-page executive summary"
            width={800}
            height={1000}
            caption="A long read turned into a one page brief. The source goes in, the summary comes back with the points that matter."
          />
          <ZoomableFigure
            src="/images/sample-work/kpi-master-ytd.webp"
            alt="Google Sheets KPI report for the full year: net profit 765,741.05, marketing cost 189,743.62, 25 closed deals, 516 leads and 403.57% ROI, with a sales-by-source table, bar chart and lead source pie"
            width={1600}
            height={1000}
            caption="A full year of sales, leads and ROI on one sheet. Profit, marketing cost, closed deals and lead source in one report."
          />
          <ZoomableFigure
            src="/images/sample-work/travel-itinerary.webp"
            alt="Google Sheets travel plan for a four day Singapore conference trip, with time blocks for work, kids activities, dinners, and meetings"
            width={1312}
            height={640}
            caption="A four day conference trip, planned hour by hour. Work blocks, kids activities, dinners and meetings on one sheet."
          />
          <ZoomableFigure
            src="/images/sample-work/travel-checklist.webp"
            alt="Google Sheets trip checklist with ten items covering intake, flights, hotel requests, transfers, shared calendar, contingency plans, and final confirmations"
            width={756}
            height={647}
            caption="A checklist that closes every loop before takeoff. Ten items from intake to the final confirmation."
          />
        </div>
      </section>

      <CtaSection kicker="Need dependable support?" title={<>Let&apos;s make room for<br /><em>the work that matters.</em></>} />
    </main>
      <SiteFooter />
    </>
  )
}
