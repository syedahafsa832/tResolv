import PageShell from '@/components/seo/PageShell';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy | tResolv',
  description: 'How tResolv collects, uses, stores, and protects merchant, Google, and customer support data.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="privacy-hero">
        <h1>Privacy Policy</h1>
        <p>Last updated: 25 December 2026</p>
      </div>

      <div className="privacy-body">
        <div className="privacy-content">
          <h2>Who we are</h2>
          <p>tResolv is an AI-powered customer support service for Shopify businesses. Our website is <a href="https://www.tresolv.online">tresolv.online</a>. For privacy or data requests, contact <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>.</p>
          <p>When a merchant connects a store and support channel, tResolv processes customer-support information on that merchant&apos;s instructions to provide the service. Merchants are responsible for ensuring that they are authorised to forward and process the customer information they provide to tResolv.</p>

          <hr className="privacy-divider" />

          <h2>Information we collect</h2>
          <p><strong>Merchant account information:</strong> account email address, organisation or store name, account settings, team roles, and authentication identifiers needed to operate the account.</p>
          <p><strong>Support conversations:</strong> when a merchant enables email support, tResolv receives customer emails and related message information such as sender address, subject, message body, timestamps, and email-thread headers. Conversation content and replies are stored as ticket history so the merchant can review, manage, and continue support conversations in tResolv.</p>
          <p><strong>Shopify information:</strong> when a merchant connects Shopify, tResolv accesses store and order information needed for support, such as order status, items, fulfilments, tracking information, customer details, and the policies the merchant provides.</p>
          <p><strong>Usage and operational information:</strong> we process service activity such as ticket events, integration status, feature usage, and error or security logs to operate, protect, and troubleshoot the service.</p>

          <hr className="privacy-divider" />

          <h2>How Google account data is used</h2>
          <p>tResolv uses separate Google connections for account sign-in and Gmail sending. Connecting one does not automatically grant the other.</p>
          <p><strong>Google sign-in:</strong> the sign-in flow requests the OpenID Connect scopes <code>openid</code>, <code>email</code>, and <code>profile</code> to authenticate the user and identify the tResolv account. This sign-in connection does not read Gmail messages.</p>
          <p><strong>Gmail send-only connection:</strong> the current forwarding setup requests <code>https://www.googleapis.com/auth/gmail.send</code>. tResolv uses this permission to send the support replies that the merchant creates or authorises from the tResolv application. This permission does not allow tResolv to read, search, or modify the merchant&apos;s Gmail inbox. Messages sent through this connection appear in the merchant&apos;s Gmail Sent folder.</p>
          <p><strong>Inbound email forwarding:</strong> for the current setup, the merchant configures Gmail to forward selected support messages to a unique tResolv forwarding address. Cloudflare Email Routing and a Cloudflare Worker deliver those messages to tResolv. This is a merchant-configured forwarding route; tResolv does not use the send-only Gmail API permission to read the mailbox. The message copy is processed and stored in tResolv as support-ticket history. The merchant can keep Gmail&apos;s copy in the original inbox by selecting that option in Gmail.</p>
          <p><strong>Merchant consent:</strong> before email forwarding is activated, an authorised merchant administrator must review and accept an in-product notice explaining that selected forwarded customer emails are stored as support tickets and processed by AI providers to provide email-support features. tResolv records the consent version and timestamp. A merchant can stop future processing by disabling email forwarding; this does not automatically erase ticket history already stored.</p>
          <p><strong>No inbox-reading permission:</strong> tResolv&apos;s current Gmail integration requests send-only permission and does not request Gmail message-reading or message-modification access. The previous inbox-sync connection has been retired. Incoming email is received only through the merchant-configured forwarding route described above.</p>
          <p>Merchants can disconnect a Google integration from tResolv and can also revoke the application&apos;s access from their Google Account security settings. Disconnecting an integration stops future access through that connection; it does not automatically delete support-ticket history already stored in tResolv. See <strong>Retention and deletion</strong> below to request deletion of stored information.</p>

          <hr className="privacy-divider" />

          <h2>Google Workspace Limited Use commitment</h2>
          <p><strong>The use of raw or derived user data received from Workspace APIs will adhere to the Google User Data Policy, including the Limited Use requirements.</strong></p>
          <p>We use Google Workspace API data only to provide the user-facing email-support features the merchant has chosen to connect. We do not sell Google Workspace data, use it for advertising, or use raw or derived Google Workspace API data to create, train, or improve generalized or foundational AI/ML models. Where message content is processed by an AI service to generate a support reply, that processing is for the specific support feature requested by the merchant, not for model training.</p>
          <p>Access to support content is restricted to authenticated, tenant-scoped product workflows and authorised operational access needed to operate, secure, troubleshoot, or support the service, or to respond to a merchant&apos;s specific request or a legal obligation. We do not expose one merchant&apos;s ticket history to another merchant&apos;s account.</p>

          <hr className="privacy-divider" />

          <h2>How we protect sensitive information</h2>
          <p><strong>Encryption of integration credentials:</strong> Google OAuth tokens and Shopify access tokens are encrypted by the backend using <strong>AES-256-GCM</strong> before they are stored in the database. The encryption key is held in server-side environment configuration and is not sent to the browser. New credential writes use a fresh random nonce for each encryption operation.</p>
          <p><strong>Database encryption at rest:</strong> tResolv stores account records and support-ticket history in a managed Supabase database. Supabase encrypts stored database data and backups at rest using <strong>AES-256</strong>. This is platform-level storage encryption; it is distinct from the application-level AES-256-GCM encryption used for integration credentials.</p>
          <p><strong>Encryption in transit:</strong> connections between users&apos; browsers, tResolv services, Cloudflare, and our database APIs use HTTPS/TLS. Supabase project APIs use TLS 1.2 or TLS 1.3.</p>
          <p><strong>Authentication and tenant access controls:</strong> dashboard and API requests require authentication. Brand-scoped API operations verify that the requesting account belongs to the requested store. Tickets, knowledge-base records, and Shopify data are queried within the owning brand&apos;s scope to prevent one merchant from accessing another merchant&apos;s records.</p>
          <p><strong>Credential separation:</strong> Gmail send-only credentials are stored separately from Google sign-in credentials. Integration tokens and other secret fields are excluded from normal brand data returned to the dashboard.</p>
          <p><strong>Operational logging:</strong> application logging is designed to avoid recording email bodies, subject lines, sender addresses, and generated reply text as routine log entries. Logs focus on processing status, timing, and error types.</p>
          <p>These application-level safeguards specifically protect integration credentials and access to merchant records. They are not a claim that support-message content is end-to-end encrypted or that no service operator can ever access it.</p>

          <hr className="privacy-divider" />

          <h2>AI processing and service providers</h2>
          <p>To classify an incoming support email, understand its intent, retrieve relevant knowledge, and generate a reply, tResolv may send the message content and the minimum relevant Shopify or store-policy context to an AI inference provider. For email and Google Workspace-derived content, the configured providers are <strong>Cloudflare Workers AI, Mistral AI, and Groq</strong>. The email processing path is restricted so that this content is not sent to DeepSeek. tResolv does not route support content through OpenRouter.</p>
          <p>DeepSeek may be used only as a tenant-gated emergency fallback for certain <strong>non-email chat</strong> traffic. It is not used for forwarded Gmail messages or other Google Workspace-derived content. DeepSeek&apos;s own privacy policy describes processing prompts and inputs to develop and improve its services, including model training. Merchants should not place Google Workspace-derived data into non-email chat fields or other features unless the specific data source and use have been authorised.</p>
          <p>tResolv does not use raw or derived Google Workspace API data to train, fine-tune, or improve generalized AI models. We have disabled Mistral&apos;s API <em>Anonymous improvement data</em> setting for the Mistral organisations used by tResolv. Mistral&apos;s training opt-out is separate from its optional Zero Data Retention (ZDR) feature. Mistral states that API inputs and outputs may be retained for 30 rolling days for abuse monitoring unless ZDR is activated for eligible stateless API requests. AI providers may also retain limited request data for service operation, security, or abuse prevention according to their own terms and settings. For example, Groq documents that inference inputs and outputs may be retained for up to 30 days for reliability or abuse monitoring unless ZDR is enabled. We do not claim that every AI provider has zero retention.</p>
          <p>Other service providers help operate tResolv:</p>
          <ul className="provider-list">
            <li><strong>Google</strong> — account authentication and Gmail API sending only</li>
            <li><strong>Cloudflare</strong> — inbound email routing and the Worker that securely passes forwarded messages to tResolv</li>
            <li><strong>Supabase</strong> — account authentication and the application database; our production project is hosted in the Singapore region (ap-southeast-1)</li>
            <li><strong>Render</strong> — backend hosting; our current backend service is hosted in Ohio, United States</li>
            <li><strong>Vercel</strong> — website and dashboard hosting and delivery</li>
            <li><strong>Paddle</strong> — Merchant of Record for subscriptions; it collects and processes payment details, which tResolv never receives or stores</li>
            <li><strong>Shopify</strong> — the merchant&apos;s store platform and source of the order information used for support</li>
          </ul>
          <p><strong>Interview Luna preview:</strong> when a visitor enters a store address, tResolv reads a small number of that store&apos;s public pages and sends the visitor&apos;s questions with excerpts from those pages to the AI providers named above (never DeepSeek). The preview needs no account, never touches merchant or customer records, and uses fictional orders. Preview content is deleted after 24 hours. We keep daily request counters, keyed by a one-way hash of the visitor&apos;s IP address, to prevent abuse. Please don&apos;t enter personal information in the preview.</p>
          <p>Because these providers operate in different countries and regions, information may be processed outside the merchant&apos;s country. We use these services to provide, secure, and support tResolv, not to sell merchant or customer information.</p>

          <hr className="privacy-divider" />

          <h2>Retention and deletion</h2>
          <p>Support messages and ticket history are retained while a case is active so the merchant can review and manage the conversation. Once an email-support ticket is actually resolved or closed, its ticket content and associated AI conversation records are scheduled for deletion no later than 90 days after resolution. Tickets that remain open, escalated, or awaiting human review are not deleted merely because the original email is older than 90 days. Related email-filter and quarantine records are also removed under the retention schedule or their earlier expiry settings.</p>
          <p><strong>Minimal action and financial audit records:</strong> deleting a support conversation does not necessarily delete every associated operational record. To preserve a minimal audit trail, tResolv may retain action type and status, confidence or risk classification, creation and approval or execution timestamps, and internal record references after the related ticket content is deleted. Before retaining these records, we remove customer names and email addresses, order identifiers and totals, original messages, AI reasoning, detailed execution results and error messages, approver contact details, and IP addresses. This metadata is kept separately from the conversation for security, fraud prevention, accounting, or legal and operational audit needs; it is not retained as a copy of the support conversation.</p>
          <p>This retention applies to the copy received and stored by tResolv. The original message in the merchant&apos;s own Gmail account remains subject to the merchant&apos;s Gmail settings and retention choices. Disconnecting Gmail stops future sending through that connection but does not by itself delete ticket history already stored in tResolv.</p>
          <p>For access, correction, or deletion requests, contact <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>. We verify the requester&apos;s authority and assess the request under applicable legal, security, and billing requirements. We do not currently promise a fixed 30-day deadline for deleting all account data. Copies held in backups or provider security logs may remain until their applicable retention cycles expire.</p>
          <p>Disconnecting an integration stops future access through that connection but does not by itself erase previously received ticket or account data. Please contact us to request access, correction, or deletion of stored information.</p>

          <hr className="privacy-divider" />

          <h2>Your choices and rights</h2>
          <p>You may disconnect integrations, revoke Google access through your Google Account, and request access to, correction of, or deletion of personal information held by tResolv. Contact <a href="mailto:hello@tresolv.online">hello@tresolv.online</a> and include the store or account email address so we can verify the request. We will respond to verified requests and explain any information we must retain for legal or security reasons.</p>

          <hr className="privacy-divider" />

          <h2>Changes to this policy</h2>
          <p>We may update this policy when our service, integrations, or data practices change. We will update the date above and notify merchants about material changes where appropriate.</p>

          <div className="privacy-contact">
            <strong>Privacy and data requests</strong> Email <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>.
          </div>
        </div>
      </div>
    </PageShell>
  );
}
