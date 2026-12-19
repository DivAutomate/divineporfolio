import type { Metadata } from 'next'
import { CaseStudyHeader } from '@/components/case-study-header'
import { CaseStudyNav } from '@/components/case-study-nav'
import { CtaSection } from '@/components/cta-section'
import { SiteFooter } from '@/components/site-footer'
import { ZoomableFigure } from '@/components/zoomable-figure'

export const metadata: Metadata = {
  title: 'Lead Follow-Up Recovery Sample Build',
  description: 'A sample n8n, GoHighLevel and Claude workflow built from an Upwork brief to repair lead follow-up: validation, dedupe, AI drafting, guardrails, timed follow-ups and reply stop logic.',
  alternates: { canonical: '/case-study/lead-follow-up-recovery' },
}

const testChecks = [
  { check: 'Form and payload checks', scenario: 'Missing email or phone, empty message', result: 'Rejected with 422 before any external call' },
  { check: 'Valid lead, full sequence', scenario: 'Email, phone and message from a website form', result: '202 response, CRM upsert, three emails and a nurture task' },
  { check: 'Duplicate delivery', scenario: 'Same event ID delivered twice', result: '200 duplicate_ignored, no second contact or email' },
  { check: 'Pricing question', scenario: 'Lead asks for budget range and timeline', result: 'Review task created, no auto-send' },
  { check: 'Risky AI draft', scenario: 'Draft includes guarantee, 100% and free of charge', result: 'Blocked by risky_claim guardrail' },
  { check: 'Broken model output', scenario: 'Claude returns text that is not JSON', result: 'Flagged invalid_json and routed to review' },
  { check: 'Claude API outage', scenario: 'Claude endpoint returns 500 after retries', result: 'Fallback review task with ai_error reason' },
  { check: 'Reply stops sequence', scenario: 'Reply webhook arrives before follow-up send', result: 'Replied tag added, both follow-ups skipped' },
  { check: 'Broken reply payload', scenario: 'Reply webhook missing contact_id', result: 'Rejected with 422 and nothing tagged' },
  { check: 'Send failure', scenario: 'GHL message endpoint returns 500', result: 'Three attempts, then a manual follow-up task' },
  { check: 'Phone-only lead', scenario: 'Phone number present, no email address', result: 'Contact created, routed to human review' },
]

export default function LeadFollowUpRecoveryCaseStudy() {
  return (
    <>
      <CaseStudyHeader />
      <CaseStudyNav
        sections={[
          { id: 'overview', label: 'Summary' },
          { id: 'brief', label: 'The brief' },
          { id: 'build', label: 'How it works' },
          { id: 'decisions', label: 'Key decisions' },
          { id: 'results', label: 'Test results' },
          { id: 'sample-work', label: 'Sample work' },
        ]}
      />
      <main id="main-content" className="ai-case-study lead-recovery-case-study">

        <header className="ai-case-hero">
          <p className="ai-kicker">Sample build · From an Upwork brief</p>
          <h1>Lead Follow-Up Recovery <em>&amp; CRM Repair</em></h1>
          <p className="ai-lead">A sample n8n, GoHighLevel and Claude workflow built from a real Upwork job post. It catches new leads, updates the CRM, drafts the first reply, runs two timed follow-ups and stops when someone replies.</p>
          <p className="lead-sample-note"><strong>Sample work:</strong> a self-directed build based on a public job brief. No client data, trade secrets or client results are used.</p>
        </header>

        <section id="overview" className="ai-summary ai-section">
          <p className="ai-label">Summary</p>
          <div>
            <p>This is a sample project, not a paid client engagement. The brief was an Upwork post looking for an AI automation expert to troubleshoot a lead follow-up system that was supposed to respond to new leads, send follow-ups, update the CRM and keep prospects engaged, but had parts that were not working.</p>
            <p>I built the fix as one importable n8n workflow. GoHighLevel is the system of record and the sender; Claude drafts the qualification and first reply; fixed rules in Code nodes decide whether that draft is safe to send. I tested the workflow logic locally against a mock GoHighLevel and Claude service: 11 checks, 11 passes.</p>
            <p>The workflow file is on this page. It uses n8n&apos;s native GoHighLevel nodes for contacts and tasks, the native Anthropic node for Claude, and HTTP Request nodes for two GoHighLevel endpoints the native node does not expose yet: conversation messages and contact tags. Account-specific IDs are kept as clear placeholders. The native-node version was imported into n8n and checked in the editor, not rerun against the mock or live accounts.</p>
          </div>
        </section>

        <section id="brief" className="ai-friction ai-section">
          <p className="ai-label">The brief</p>
          <div className="ai-friction-grid">
            <article><b>01</b><h2>Broken handoffs</h2><p>New leads were meant to get a reply, get follow-ups and update the CRM. When one step breaks, the lead goes quiet and nobody sees where it stopped.</p></article>
            <article><b>02</b><h2>Untimely follow-ups</h2><p>A follow-up only works if it happens on time and stops when the person replies, books or opts out.</p></article>
            <article><b>03</b><h2>No safe failure path</h2><p>AI drafts and third-party APIs fail. Without a fallback, the failure looks the same as a lead nobody followed up.</p></article>
          </div>
        </section>

        <section id="build" className="ai-architecture ai-section">
          <div className="ai-section-intro">
            <p className="ai-label">How it&apos;s built</p>
            <p>One n8n workflow handles the lead lifecycle in four connected parts. Contacts and tasks use the native GoHighLevel node, qualification uses the native Anthropic node, and the two GoHighLevel endpoints the native node does not expose yet (conversation messages and contact tags) use HTTP Request nodes on the same GoHighLevel OAuth2 credential.</p>
          </div>
          <div className="ai-stack">
            <p className="ai-label">Tools used</p>
            <ul>
              <li><strong>Workflow engine</strong><span>n8n · Webhook, Wait, Code, IF, Merge</span></li>
              <li><strong>CRM &amp; email</strong><span>GoHighLevel native node · Contacts, Tasks + HTTP Request for messages and tags</span></li>
              <li><strong>Lead qualification</strong><span>Anthropic Claude native node · strict JSON output</span></li>
              <li><strong>Guardrails</strong><span>n8n Code nodes · deterministic send rules</span></li>
              <li><strong>Testing</strong><span>Local mock of GoHighLevel and Claude · native-node editor check</span></li>
            </ul>
          </div>
          <ol className="lead-flow">
            <li>
              <h2>Intake, validate, dedupe</h2>
              <p>The webhook accepts JSON, normalises email and phone, and rejects incomplete or opted-out leads with a 422. A valid lead gets a 202 once the duplicate check passes, then the contact is created or updated in GoHighLevel while the AI and email work runs behind the response. A repeated event stops early with a 200.</p>
            </li>
            <li>
              <h2>Claude qualification and first reply</h2>
              <p>Claude returns strict JSON with a fit score, confidence, intent, reason, subject and draft reply. A Code node validates the output and applies the send rules, then either sends the first email through GoHighLevel or creates a review task and marks the contact <code>needs_review</code>.</p>
            </li>
            <li>
              <h2>Two durable follow-ups</h2>
              <p>If the first reply sends, the workflow waits two days, re-reads the contact, sends follow-up one and tags it, then waits three days and repeats for follow-up two. Before each send it stops on a replied, opt-out or closed tag, or email DND.</p>
            </li>
            <li>
              <h2>Reply loop and handoffs</h2>
              <p>A second webhook receives replies, validates the contact ID and adds the <code>replied</code> tag in GoHighLevel. The next follow-up checkpoint sees the tag and exits. A send that still fails after three attempts creates a manual task with the lead details and draft.</p>
            </li>
          </ol>
        </section>

        <section id="decisions" className="ai-highlights ai-section">
          <p className="ai-label">Key decisions</p>
          <div className="ai-highlight-list">
            <article><span>01</span><div><h2>Accept first, process after</h2><p>The intake webhook answers 202 as soon as the lead is validated and checked for duplicates, instead of holding the form request open through CRM writes, Claude and email. In the local run the 202 came back in about 42 ms while the rest of the pipeline finished behind it.</p></div></article>
            <article><span>02</span><div><h2>Duplicate deliveries stop early</h2><p>Forms and webhook providers retry. Each lead carries an event ID stored in a GoHighLevel custom field. Before any write, the workflow looks up the contact by email or phone and compares the stored <code>lead_intake_event_id</code>. A repeat delivery returns 200 <code>duplicate_ignored</code> with no second contact, email or follow-up.</p></div></article>
            <article><span>03</span><div><h2>Claude drafts; fixed rules decide</h2><p>The model never sends directly and never writes to the CRM. It returns strict JSON, and a Code node enforces the send rules: no auto-send when confidence is below 0.75, fit score is below 3, the draft is shorter than 40 characters, the output is not valid JSON, there is no email address, or the draft contains risky wording such as guarantees, refunds or free-of-charge claims. Every failed check becomes a GoHighLevel task.</p></div></article>
            <article><span>04</span><div><h2>Follow-ups re-check state before every send</h2><p>A Wait node alone cannot know someone replied. Before follow-up one and two, the workflow fetches the contact again and checks tags and DND. The blocked tags include <code>replied</code>, <code>unsubscribed</code>, <code>do-not-contact</code>, <code>booked</code>, <code>customer</code>, <code>won</code>, <code>lost</code> and <code>nurture-complete</code>. If any is present, the sequence stops without sending.</p></div></article>
            <article><span>05</span><div><h2>Failures create tasks, not silence</h2><p>GoHighLevel sends and Claude calls retry up to three times. If a send still fails, the workflow creates a <code>Manual follow-up needed</code> task in GoHighLevel with the lead and draft. If Claude fails, the lead goes to review with an <code>ai_error</code> reason instead of disappearing. A phone-only lead is also routed to review because the sample only sends email.</p></div></article>
          </div>
        </section>

        <section id="results" className="ai-results ai-section">
          <p className="ai-label">Test results</p>
          <p className="ai-copy">These are local results for the workflow logic tested against a mock GoHighLevel v3 and Claude service, not client performance numbers. The goal was to prove the branches work before connecting real accounts. The native-node version shown below was imported and checked in the n8n editor but not rerun against the mock.</p>
          <div className="ai-metrics">
            <div><strong>11/11</strong><span>Checks passed</span><p>Local runs covered the happy path, validation, duplicates, replies, AI guardrails and API failures.</p></div>
            <div><strong>42 ms</strong><span>Local 202 response</span><p>The intake webhook returned 202 once a lead was accepted, before the slow AI and email work.</p></div>
            <div><strong>0</strong><span>Silent losses</span><p>Every rejected, duplicate, failed or uncertain lead ended in a response or a GoHighLevel task.</p></div>
          </div>
          <div className="pura-table-wrap lead-test-table">
            <table>
              <thead>
                <tr><th>Check</th><th>Scenario</th><th>Result</th></tr>
              </thead>
              <tbody>
                {testChecks.map((item) => (
                  <tr key={item.check}>
                    <td>{item.check}</td>
                    <td>{item.scenario}</td>
                    <td>Passed</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="sample-work" className="ai-section">
          <p className="ai-label">Sample work</p>
          <p className="ai-copy">Real screenshots from the local n8n instance, plus the importable workflow file with setup notes.</p>
          <ZoomableFigure
            className="lead-workflow"
            src="/images/sample-work/lead-followup-workflow.png"
            alt="n8n canvas showing the AI Lead Follow-Up Recovery workflow with native GoHighLevel and Anthropic nodes, split into four colour-coded sections: intake and CRM, Claude qualification, follow-ups and handoffs, and the reply loop"
            width={1680}
            height={1100}
            priority
            caption="The workflow in n8n. Green: intake, validation and CRM upsert. Blue: Claude qualification and first reply. Red: durable follow-ups and handoffs. Purple: the reply loop."
          />
          <ZoomableFigure
            className="lead-workflow"
            src="/images/sample-work/lead-followup-ghl-node.png"
            alt="n8n node panel for GoHighLevel: Upsert Contact showing Resource Contact, Operation Create or Update, email and phone expressions and custom field mappings"
            width={1680}
            height={1100}
            caption="Native GoHighLevel node: Create or Update contact, using the lead's email, phone and custom field IDs. The field IDs are placeholders for the account being connected."
          />
          <ZoomableFigure
            className="lead-workflow"
            src="/images/sample-work/lead-followup-claude-node.png"
            alt="n8n node panel for Anthropic Claude: Qualify and Draft showing Resource Text, Operation Message a Model, model claude-sonnet-4-5-20250929, prompt, system message and automatic retry"
            width={1680}
            height={1100}
            caption="Native Anthropic Claude node: Message a Model with claude-sonnet-4-5-20250929, prompt and system message from the previous Code node, simplify output on and retry enabled. Credentials are left unset in the shared workflow file."
          />
          <div className="lead-download">
            <a className="lead-download-link" href="/workflows/lead-follow-up-recovery.n8n.json" download>Download sample workflow (.json)</a>
            <p>Import into n8n with <strong>Import from File</strong>. Sample file with native GoHighLevel and Anthropic nodes; credentials and account IDs are placeholders. Editor-checked, not run against live accounts.</p>
          </div>
          <div className="lead-setup">
            <p className="ai-label">Setup notes</p>
            <ul>
              <li>Create three credentials in n8n: <code>Lead Webhook Secret</code> (Header Auth, used by both webhooks), <code>GoHighLevel OAuth2</code> (connect the target GoHighLevel account; used by the native GoHighLevel nodes and the HTTP Request send and tag steps) and <code>Anthropic API</code> (API key; used by the native Anthropic node).</li>
              <li>The native GoHighLevel node covers contact lookup, upsert, update, get and task creation. Set <code>REPLACE_WITH_GHL_LOCATION_ID</code> in <code>Validate &amp; Normalize</code> to your location ID, or send <code>location_id</code> in every payload; the native nodes also pick up the location from the connected OAuth2 credential. The <code>Version: v3</code> header is already on the six HTTP Request nodes that send messages and add tags.</li>
              <li>Create the GoHighLevel custom fields <code>lead_intake_event_id</code>, <code>lead_status</code>, <code>ai_fit_score</code>, <code>ai_qualification_summary</code>, <code>ai_reply_draft</code> and <code>last_ai_reply_at</code>, then replace the matching placeholders with their field IDs: <code>REPLACE_WITH_GHL_EVENT_FIELD_ID</code> in <code>Check Duplicate &amp; Build Upsert</code> and <code>GoHighLevel: Upsert Contact</code>, plus <code>REPLACE_WITH_GHL_STATUS_FIELD_ID</code>, <code>REPLACE_WITH_GHL_FIT_SCORE_FIELD_ID</code>, <code>REPLACE_WITH_GHL_SUMMARY_FIELD_ID</code>, <code>REPLACE_WITH_GHL_DRAFT_FIELD_ID</code> and <code>REPLACE_WITH_GHL_LAST_REPLY_FIELD_ID</code> in the GoHighLevel contact update nodes.</li>
              <li>Send lead payloads to <code>/webhook/lead-followup-intake</code> and reply events to <code>/webhook/lead-followup-reply</code>. Both expect the webhook secret header. Adjust the two-day and three-day waits to match the follow-up cadence you want.</li>
            </ul>
          </div>
        </section>

        <CtaSection kicker="Have a follow-up system that keeps missing leads?" title={<>Let&apos;s find the step<br /><em>that drops.</em></>} secondary={{ label: 'View more work', href: '/work' }} />
      </main>
      <SiteFooter />
    </>
  )
}
