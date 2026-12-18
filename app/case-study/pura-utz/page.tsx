import type { Metadata } from 'next'
import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'

export const metadata: Metadata = {
  title: 'E-Commerce Case Study',
  description: 'How A/B testing, a new payment gateway and ERP integration raised average order value by 12%, cut cart abandonment by 22% and reduced support tickets by 30% for a small jewelry brand.',
  alternates: { canonical: '/case-study/pura-utz' },
}

const frameworks = [
  {
    number: '01',
    title: 'Make the product and pricing work harder',
    eyebrow: 'Storefront testing and analytics',
    items: [
      ['A/B tests on product pages', 'I implemented A/B testing protocols for product descriptions and pricing. The tests improved user engagement and increased average order value by 12%.'],
      ['Customer journey analytics', 'I integrated third-party analytics tools to track customer journey metrics, so marketing adjustments were based on how shoppers actually moved through the store.'],
      ['Site speed', 'I monitored site speed with Google PageSpeed Insights and optimized performance, improving the user experience and lowering bounce rates.'],
    ],
  },
  {
    number: '02',
    title: 'Take friction out of checkout and support',
    eyebrow: 'Payments and customer service',
    items: [
      ['A new payment gateway', 'I spearheaded the integration of a new payment gateway, reducing checkout friction and decreasing cart abandonment rates by 22%.'],
      ['Chatbot support', 'I implemented chatbot support on the e-commerce platform to speed up customer service responses and reduce support tickets by 30%.'],
      ['Clearer buying experience', 'The combination made it easier for first-time buyers to complete an order and get answers without waiting.'],
    ],
  },
  {
    number: '03',
    title: 'Connect inventory and fulfilment',
    eyebrow: 'Supply chain and ERP integration',
    items: [
      ['Inventory sync', 'I collaborated with supply chain teams to synchronize inventory updates with the e-commerce platform, reducing stockouts and improving customer satisfaction.'],
      ['ERP integration', 'I streamlined order fulfillment workflows through ERP integration, cutting processing time by 25% and improving delivery accuracy.'],
      ['One flow from order to delivery', 'Inventory, orders and fulfilment updates moved together instead of being reconciled by hand.'],
    ],
  },
]

export default function PuraUtzCaseStudy() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'overview', label: 'Brand' },
          { id: 'challenge', label: 'Challenge' },
          { id: 'strategy', label: 'Strategy' },
          { id: 'results', label: 'Results' },
          { id: 'takeaways', label: 'Takeaways' },
        ]}
      />
      <main id="main-content" className="ai-case-study support-case-study pura-case-study">

      <header className="ai-case-hero">
        <p className="ai-kicker">Case study · e-commerce operations</p>
        <h1>A small jewelry brand, built to sell <em>and fulfil smoothly.</em></h1>
        <p className="ai-lead">Pura Utz makes hand-beaded glass jewelry with a collective of Mayan artisans in Guatemala. A small team handled design, production and community work, so the store always came last. As E-commerce Specialist, I tested product pages, fixed checkout and fulfilment, connected inventory and added support tools that took the pressure off the team.</p>
      </header>

      <section id="overview" className="ai-summary ai-section">
        <p className="ai-label">Brand profile</p>
        <div>
          <p><strong>Brand:</strong> Pura Utz</p>
          <p><strong>Platform:</strong> Shopify</p>
          <p><strong>Niche:</strong> Hand-beaded glass jewelry and accessories</p>
          <p>I worked across the storefront, checkout, supply chain and customer service. Average order value rose 12%, cart abandonment fell 22%, order processing time dropped 25% and support tickets fell 30%.</p>
        </div>
      </section>

      <section id="challenge" className="ai-section pura-longform">
        <p className="ai-label">The challenge</p>
        <div className="ai-copy">
          <p>With a team this small, the store was always the last thing on the list. Orders came in, but several leaks sat between a visitor landing on the site and a package leaving the door.</p>
          <ul>
            <li><strong>On the storefront:</strong> Product descriptions and pricing had never been tested, and customer journey data was not being tracked in one place.</li>
            <li><strong>At checkout:</strong> Payment friction was pushing buyers away, and common questions piled up as support tickets.</li>
            <li><strong>Behind the scenes:</strong> Inventory updates were not reliably synced, order processing was slow and the site could be faster on mobile.</li>
          </ul>
        </div>
      </section>

      <section id="strategy" className="ai-highlights ai-section">
        <p className="ai-label">The strategy &amp; execution</p>
        <div className="ai-highlight-list">
          {frameworks.map((framework) => (
            <article key={framework.title}><span>{framework.number}</span><div><h2>{framework.title}</h2><p className="pura-eyebrow">{framework.eyebrow}</p>{framework.items.map(([label, text]) => <p key={label}><strong>{label}:</strong> {text}</p>)}</div></article>
          ))}
        </div>
      </section>

      <section id="results" className="ai-results ai-section"><p className="ai-label">The results &amp; performance metrics</p><div className="pura-table-wrap"><table><thead><tr><th>Metric</th><th>Result</th><th>What drove it</th></tr></thead><tbody><tr><td>Average order value</td><td>+12%</td><td>A/B testing on product descriptions and pricing</td></tr><tr><td>Cart abandonment rate</td><td>-22%</td><td>A new payment gateway that reduced checkout friction</td></tr><tr><td>Order processing time</td><td>-25%</td><td>ERP integration that streamlined fulfilment workflows</td></tr><tr><td>Support tickets</td><td>-30%</td><td>Chatbot support on the e-commerce platform</td></tr><tr><td>Stockouts</td><td>Reduced</td><td>Inventory updates synced with the e-commerce platform</td></tr><tr><td>Site speed</td><td>Improved</td><td>Monitoring and optimization with Google PageSpeed Insights</td></tr></tbody></table></div></section>

      <section id="takeaways" className="ai-section pura-longform"><p className="ai-label">Key takeaways</p><div className="ai-copy"><ol><li><strong>Test before you redesign.</strong> A/B testing product descriptions and pricing lifted average order value by 12% without needing a full store rebuild.</li><li><strong>Checkout friction is measurable.</strong> A new payment gateway cut cart abandonment by 22%. Small changes at the point of payment paid off immediately.</li><li><strong>Connect the back office.</strong> Syncing inventory and integrating ERP systems reduced stockouts and cut processing time by 25%.</li><li><strong>Take repeat questions off the team.</strong> Chatbot support reduced support tickets by 30% and sped up response times.</li></ol></div></section>

      <section className="ai-section pura-tools"><p className="ai-label">Areas worked on</p><div className="ai-copy"><ul><li><strong>E-commerce platform:</strong> Shopify storefront and product pages</li><li><strong>Payments:</strong> New payment gateway integration</li><li><strong>Supply chain and fulfilment:</strong> Inventory sync, ERP integration</li><li><strong>Customer support:</strong> Chatbot support</li><li><strong>Analytics and performance:</strong> Third-party analytics, customer journey metrics, Google PageSpeed Insights</li></ul></div></section>

      <CtaSection kicker="Need clearer growth operations?" title={<>Let&apos;s improve<br /><em>the path to purchase.</em></>} />
    </main>
      <SiteFooter />
    </>
  )
}
