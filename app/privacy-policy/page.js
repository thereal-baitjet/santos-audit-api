import { PageShell } from "../components/SiteChrome.js";
import styles from "./policy.module.css";

const title = "Privacy Policy | Baitjet’s Take Care and Santos Automation";
const description = "Learn where Take Care saves your pet, how Santos Automation handles website and audit data, and how to request deletion.";

export const metadata = {
  title, description,
  alternates: { canonical: "/privacy-policy" },
  openGraph: { title, description, url: "/privacy-policy", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function PrivacyPolicy() {
  return (
    <PageShell>
      <article className={`legal-page ${styles.policy}`}>
        <h1>Privacy policy</h1>
        <p>Juan Santos · Santos Automation · Updated December 20, 2026</p>
        <nav aria-label="Privacy policy sections">
          <a href="#take-care">Take Care</a>
          <a href="#website">Website and services</a>
          <a href="#choices">Privacy requests</a>
          <a href="/santos-recorder/privacy">Santos Recorder</a>
        </nav>

        <h2 id="take-care">Baitjet’s Take Care</h2>
        <p className={styles.summary}><strong>Your pet stays on your device.</strong> You can play the iPhone and iPad game without an account. The game saves progress locally so you can pick up where you left off.</p>
        <p><strong>What the game saves.</strong> Your pet’s name, appearance, care history, journal, coins, items and progress are stored in the app’s local data. We do not receive a copy of your game save on our servers.</p>
        <p><strong>Ads and tracking.</strong> Rewarded ads are off in the 3.3 App Store release. The game does not use your play history to target ads or track you across other companies’ apps and websites. We will update this notice before introducing advertising or changing these practices.</p>
        <p><strong>Children and families.</strong> Children can play without giving us their real name, email or contact information. Pick a nickname for your pet. A parent or guardian should handle support requests and avoid sending personal details about a child. If you believe a child sent us personal information, contact us below so we can locate and delete it.</p>
        <p><strong>Deleting a save.</strong> On your iPhone or iPad, choose Delete App to erase the local save. Offloading the app keeps its data. Deletion can permanently erase your progress. Copies in device backups are managed through your Apple backup settings. We cannot recover or erase a save remotely.</p>
        <p><strong>Outside the game.</strong> Apple handles App Store purchases and device backups under <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>. If you share content, the recipient or app you choose receives it. If you visit our website or email us, the sections below apply.</p>
        <a href="/take-care">Visit the Take Care game page</a>

        <h2 id="website">Santos Automation website and services</h2>
        <p>This section covers santosautomation.com, our website audits, developer APIs, reports, monitoring and support. Playing Take Care does not sign you up for any of these services.</p>
        <h3>What we use and why</h3>
        <ul>
          <li><strong>Website visits.</strong> Our hosting and security systems process network and request details such as IP address, browser, requested path, time and response status to deliver pages, diagnose failures and limit abuse.</li>
          <li><strong>Requests and reports.</strong> We use submitted URLs, options, request identifiers and public website content to run checks and return results. Reports can contain page text, images, screenshots and technical findings. Only submit public pages you are authorized to assess. Keep credentials, private links and personal information out of requests.</li>
          <li><strong>Contact and monitoring.</strong> We use your email, messages, submitted domains and relevant order details to answer questions, verify requests, deliver reports and send requested monitoring alerts. Use the manage link in a monitoring email to stop a subscription.</li>
          <li><strong>Payments.</strong> Stripe processes card details. We use purchase references, contact information, amounts and payment status to fulfill orders, manage subscriptions and handle refunds. Wallet payments may expose wallet addresses and transaction details on a public blockchain. We cannot erase public blockchain records.</li>
        </ul>
        <h3 id="cookies">Cookies and analytics</h3>
        <p>We remember your choice in a first-party cookie called <code>santos_consent</code> for one year and store a copy in your browser’s local storage. Admin sign-in uses session cookies. Payment providers may use their own cookies at checkout.</p>
        <p>If you accept analytics, our website sends events such as starting an audit or viewing pricing. Records may include event details, time, a hashed IP address and browser information. We use these to understand how people use the site. Choose Essential only to decline or stop future optional analytics. This does not stop operational records needed for payments, security or delivery.</p>
        <button type="button" className="btn small" data-cookie-settings>Cookie settings</button>
        <h3>Who receives information</h3>
        <p>We use service providers for hosting, databases, authentication, email and payment processing, including Vercel, Supabase, Resend and Stripe. When an audit uses the optional AI summary, we may send audit findings to Anthropic to generate it. Sites being audited receive requests from our systems. We may disclose records to comply with law or protect people and our services.</p>
        <p>Keep private report links confidential. Anyone with the link may be able to read the report. If you choose public listing, the domain and report findings can appear in our public directory and search results.</p>
        <h3>How long we keep information</h3>
        <p>Report links and files can expire. We retain audit and monitoring records as needed to deliver reports, compare results and resolve issues. We keep support, analytics and security records for as long as needed to respond, evaluate use or investigate abuse. Payment and dispute records may be kept longer for accounting and legal obligations. Backup copies may remain until they rotate out.</p>

        <h2 id="choices">Privacy requests</h2>
        <p>Email <a href="mailto:info@santosautomation.com?subject=Privacy%20request">info@santosautomation.com</a> to request access, correction, deletion, removal of a public report or withdrawal of consent. Tell us which product you used and provide only the details needed to find the record. Never send passwords, recovery phrases or full card numbers.</p>
        <p>We may need to verify your request. We will explain if we need to retain any information. Depending on where you live, you may also have rights to a copy of your data, to object to or restrict processing, or to contact a local privacy authority.</p>
        <p>We’ll post changes here with a revised date. See our <a href="/terms">service terms</a> for details about audits and payments.</p>
      </article>
    </PageShell>
  );
}
