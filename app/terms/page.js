import { PageShell } from "../components/SiteChrome.js";

export const metadata = {
  title: "Terms, Privacy & Data Retention — Santos Automation",
  description: "Plain-language terms, privacy, acceptable-use, payment, and data-retention information for Santos Website Intelligence services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell>
    <article className="legal-page">
      <a className="legal-back" href="/">← Santos Website Intelligence</a>
      <h1>Terms, privacy, and data retention.</h1>
      <p>
        Effective July 18, 2026. This page explains the public operating rules for
        Santos Website Intelligence API and its Quick Intelligence, Deep Website
        Intelligence, and Agent Readiness services.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Audit only public targets you are authorized to assess. Do not use the service
        to evade access controls, overload a target, probe private networks, collect
        credentials, or perform unlawful or abusive activity. Private, loopback,
        reserved, metadata, credential-bearing, and disallowed-port targets are blocked.
      </p>

      <h2>What the audits do</h2>
      <p>
        Reports are automated technical observations, not legal, compliance,
        accessibility-certification, financial, or security guarantees. Quick and Agent
        Readiness audits use bounded public requests. Deep Website Intelligence uses an isolated
        browser and remains a single-page laboratory assessment, not a penetration test.
      </p>

      <h2 id="privacy">Privacy and collected data</h2>
      <p>
        Our <a href="/privacy-policy#website">privacy policy</a> explains how we use
        URLs, website content, contact and payment information, and how to request deletion.
        For the game, see <a href="/privacy-policy#take-care">Take Care privacy</a>.
      </p>
      <p>
        Agent Readiness does not sign in, make payments, create accounts, submit forms
        or invoke business tools on the audited site. We redact query strings, fragments,
        credentials and sensitive headers from audit evidence where applicable.
      </p>

      <h2 id="cookies">Cookies and on-site analytics</h2>
      <p>
        Use Cookie settings in the footer to change your choice.
        See <a href="/privacy-policy#cookies">cookies and analytics</a> for details
        about optional events, browser information and hashed IP addresses.
      </p>

      <h2>Retention</h2>
      <p>
        Save any reports you need. Report links and artifacts expire.
        Our <a href="/privacy-policy#website">privacy policy</a> explains retention
        for monitoring, support, security and payment records.
      </p>

      <h2>Payments and retries</h2>
      <p>
        Enforced prices and billing units appear in the live x402 challenge. Safe Fetch, Content Extraction,
        Structured Extraction, Quick Intelligence, Screenshot &amp; PDF Render, Feed Parser, Link Map,
        Summarizer, and the $0.075 USDC Agent
        Readiness Audit settle only on a successful response.
        Deep Website Intelligence payment purchases one bounded compute reservation and settles when the
        job is accepted. Use an Idempotency-Key for Deep job retries. Never rely on a price
        that is not enforced by the live route.
      </p>
      <p>
        Card purchases: human reports are a one-time charge by tier — $9 USD Quick
        (Agent Readiness, fetch-based evidence) or $29 USD Deep (Website
        Intelligence, browser-rendered) — processed by Stripe (no account is
        created by Santos). Prices are fixed server-side. After payment you receive
        a private, tokened link to your report by email. Refunds for card purchases
        are handled manually — email{" "}
        <a href="mailto:info@santosautomation.com">info@santosautomation.com</a> with your
        purchase email and we will review the request.
      </p>
      <p>
        Santos Monitoring is a $9 USD/month card subscription, processed by Stripe,
        that re-audits one URL weekly with the same engine. It renews monthly until
        canceled; you can cancel anytime via the manage link included in every
        monitoring email, and cancellation stops future charges and weekly re-audits
        immediately. Score-change alerts and the monthly digest are informational
        notifications, not an SLA or a guarantee of detection or delivery timing.
      </p>

      <h2>Availability and support</h2>
      <p>
        Services are provided as available and may change through versioned contracts.
        Report problems, replacement-run requests caused by Santos infrastructure, or
        privacy questions to <a href="mailto:info@santosautomation.com">info@santosautomation.com</a>.
        These plain-language terms should be reviewed by qualified counsel as the service grows.
      </p>
    </article>
    </PageShell>
  );
}
