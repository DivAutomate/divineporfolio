import type { Metadata } from 'next'
import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'AI Automation Engineering Case Study',
  description: 'How machine learning route models, IoT data pipelines and containerized deployments cut manual data entry by 30% and downtime by 20% at Mahoney Environmental.',
  alternates: { canonical: '/case-study/mahoney-environmental' },
}

export default function MahoneyEnvironmentalCaseStudy() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'scale', label: 'The scale' },
          { id: 'challenge', label: 'Challenge' },
          { id: 'build', label: 'What I built' },
          { id: 'implementation', label: 'How I did it' },
          { id: 'decisions', label: 'Decisions' },
          { id: 'results', label: 'Results' },
        ]}
      />
      <main id="main-content" className="mahoney-case-study">

      <header className="mahoney-editorial-hero">
        <p className="mahoney-meta">Case Study</p>
        <h1>Bringing Machine Learning and IoT Automation to Field Operations</h1>
        <p className="mahoney-intro">Mahoney Environmental collects used cooking oil and cleans grease traps for commercial kitchens across multiple U.S. metro areas. As AI Automation Engineer, I worked on the data and systems behind field operations, building models and pipelines that made daily collection more efficient.</p>
        <p className="mahoney-intro">Here is how I used historical dispatch data, IoT sensor inputs and containerized deployments to reduce manual work and system downtime.</p>
      </header>

      <section className="mahoney-quote">
        <blockquote>&ldquo;I was impressed with his ability to step into our field workflows and completely remove our scheduling bottlenecks. Building an automated system that handles complex dispatch logistics from scratch is an incredible feat. I would recommend his development expertise to any scaling logistics company that wants to eliminate manual overhead.&rdquo;</blockquote>
        <p>— Operations manager, Mahoney Environmental</p>
      </section>

      <section id="scale" className="mahoney-scale mahoney-content-section">
        <p className="mahoney-section-label">The scale</p>
        <ul><li>Historical dispatch data feeding route models</li><li>IoT sensor data ingested across multiple sites</li><li>Legacy systems connected to modern AI platforms</li><li>Containerized deployments on Docker and Kubernetes</li></ul>
      </section>

      <section id="challenge" className="mahoney-content-section mahoney-two-column">
        <div><p className="mahoney-section-label">The challenge</p></div>
        <div>
          <p>Field operations generated a constant stream of dispatch records and environmental data. Route adjustments were made reactively, and discrepancies in data collection were often found late.</p>
          <p>The systems around that data were split between legacy tools and newer platforms. Manual data entry filled the gaps, and scaling or updating the stack carried downtime risk. The business needed automation that could connect the pieces and grow with the operation.</p>
        </div>
      </section>

      <section id="build" className="mahoney-content-section mahoney-two-column">
        <div><p className="mahoney-section-label">What I built</p></div>
        <div>
          <p>I engineered machine learning models that predict optimal route adjustments from historical dispatch data, and integrated AI-driven anomaly detection to surface discrepancies in environmental data collection before they became bigger problems.</p>
          <p>Alongside the models, I helped design scalable automation frameworks that ingest data from IoT sensors across multiple sites, and built custom APIs that let legacy systems talk to modern AI platforms. Containerized Docker and Kubernetes pipelines kept deployments reliable and cut downtime by 20%.</p>
        </div>
      </section>

      <section id="implementation" className="mahoney-implementation mahoney-content-section">
        <p className="mahoney-section-label">How I did it</p>
        <ol>
          <li><h2>Train route models on historical dispatch data</h2><p>I analyzed historical dispatch records to engineer machine learning models that predict optimal route adjustments, improving daily collection efficiency.</p></li>
          <li><h2>Streamline IoT data ingestion</h2><p>Working with cross-functional teams, I helped design scalable automation frameworks that ingest sensor data from multiple sites into one reliable flow.</p></li>
          <li><h2>Add proactive anomaly detection</h2><p>I integrated AI-driven anomaly detection so discrepancies in environmental data collection were flagged and resolved early instead of being discovered later.</p></li>
          <li><h2>Connect legacy systems and modernize deployment</h2><p>I developed custom APIs between legacy systems and modern AI platforms to improve data synchronization reliability, and implemented Docker and Kubernetes pipelines that reduced system downtime by 20%. I also led cross-departmental workshops that identified automation opportunities, cutting manual data entry tasks by 30%.</p></li>
        </ol>
      </section>

      <section id="tools" className="mahoney-tools mahoney-content-section">
        <p className="mahoney-section-label">Stack</p>
        <div className="ai-stack"><ul>
          <li><strong>Route optimization</strong><span>Machine learning on historical dispatch data</span></li>
          <li><strong>Data quality</strong><span>AI-driven anomaly detection</span></li>
          <li><strong>Data ingestion</strong><span>IoT sensors across multiple sites</span></li>
          <li><strong>Integration</strong><span>Custom APIs between legacy systems and AI platforms</span></li>
          <li><strong>Deployment</strong><span>Docker · Kubernetes</span></li>
          <li><strong>Process improvement</strong><span>Cross-departmental automation workshops</span></li>
        </ul></div>
      </section>

      <section id="decisions" className="mahoney-highlights mahoney-content-section">
        <p className="mahoney-section-label">Key decisions</p>
        <div className="ai-highlight-list">
          <article><span>01</span><div><h2>Predict route adjustments, don&apos;t just schedule them</h2><p>The models use historical dispatch data to recommend optimal route adjustments. That improved daily collection efficiency instead of leaving every change to manual judgment.</p></div></article>
          <article><span>02</span><div><h2>Surface data discrepancies early</h2><p>Anomaly detection watches environmental data collection and flags inconsistencies proactively. The team can resolve them before downstream reporting or compliance is affected.</p></div></article>
          <article><span>03</span><div><h2>Connect the legacy stack, then containerize it</h2><p>Custom APIs removed the friction between legacy systems and modern AI platforms, improving data synchronization reliability. Containerized Docker and Kubernetes deployments made the stack easier to scale and reduced system downtime by 20%.</p></div></article>
        </div>
      </section>

      <section id="results" className="mahoney-results mahoney-content-section">
        <p className="mahoney-section-label">The results</p>
        <p>Mahoney left the engagement with automation foundations it could build on: route models that make daily collection more efficient, anomaly detection that catches environmental data issues early, and APIs that keep legacy and modern systems in sync.</p>
        <p>The numbers that matter: <strong>30% less manual data entry</strong> from the automation opportunities identified in cross-departmental workshops, and <strong>20% less system downtime</strong> from containerized deployment pipelines. Just as importantly, the team had a repeatable way to find and ship the next automation win.</p>
      </section>

      <CtaSection kicker="Need to digitize a legacy operation?" title={<>Let&apos;s<br /><em>connect.</em></>} />
    </main>
      <SiteFooter />
    </>
  )
}
