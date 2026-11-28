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
        <p>Last updated: 28 November 2026</p>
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
          <p><strong>Legacy inbox connection:</strong> some existing accounts may still use the older Gmail inbox-sync integration, which requests <code>https://www.googleapis.com/auth/gmail.modify</code>. That scope is broader: it permits reading messages and modifying message labels. The legacy integration uses it to retrieve support messages from the connected support inbox and to mark processed messages as read. It does not use that integration to delete or trash messages. New forwarding setups use the separate send-only connection described above.</p>
          <p>Merchants can disconnect a Google integration from tResolv and can also revoke the application&apos;s access from their Google Account security settings. Disconnecting an integration stops future access through that connection; it does not automatically delete support-ticket history already stored in tResolv. See <strong>Retention and deletion</strong> below to request deletion of stored information.</p>

          <hr className="privacy-divider" />

          <h2>Google Workspace Limited Use commitment</h2>
          <p><strong>tResolv&apos;s use of information received from Google Workspace APIs will adhere to the Google Workspace API User Data and Developer Policy, including the Limited Use requirements.</strong></p>
          <p>We use Google Workspace API data only to provide the user-facing email-support features the merchant has chosen to connect. We do not sell Google Workspace data, use it for advertising, or use raw or derived Google Workspace API data to create, train, or improve generalized or foundational AI/ML models. Where message content is processed by an AI service to generate a support reply, that processing is for the specific support feature requested by the merchant, not for model training.</p>
          <p>We do not allow employees or contractors to inspect message content as a routine part of service delivery. Access to customer content is limited to what is necessary to operate, secure, troubleshoot, or support the service, or to respond to a merchant&apos;s specific support request or legal obligation.</p>

          <hr className="privacy-divider" />

          <h2>How we protect sensitive information</h2>
          <p><strong>Encryption of integration credentials:</strong> Google OAuth tokens and Shopify access tokens are encrypted by the backend using <strong>AES-256-GCM</strong> before they are stored in the database. The encryption key is held in server-side environment configuration and is not sent to the browser. New credential writes use a fresh random nonce for each encryption operation.</p>
          <p><strong>Database encryption at rest:</strong> tResolv stores account records and support-ticket history in a managed Supabase database. Supabase encrypts stored database data and backups at rest using <strong>AES-256</strong>. This is platform-level storage encryption; it is distinct from the application-level AES-256-GCM encryption used for integration credentials.</p>
          <p><strong>Encryption in transit:</strong> connections between users&apos; browsers, tResolv services, Cloudflare, and our database APIs use HTTPS/TLS. Supabase project APIs use TLS 1.2 or TLS 1.3.</p>
          <p><strong>Authentication and tenant access controls:</strong> dashboard and API requests require authentication. Brand-scoped API operations verify that the requesting account belongs to the requested store. Tickets, knowledge-base records, and Shopify data are queried within the owning brand&apos;s scope to prevent one merchant from accessing another merchant&apos;s records.</p>
          <p><strong>Credential separation:</strong> Gmail send-only credentials are stored separately from legacy inbox-sync credentials. Integration tokens and other secret fields are excluded from normal brand data returned to the dashboard.</p>
          <p>These application-level safeguards specifically protect integration credentials and access to merchant records. They are not a claim that support-message content is end-to-end encrypted or that no service operator can ever access it.</p>

          <hr className="privacy-divider" />

          <h2>AI processing and service providers</h2>
          <p>To generate a customer-support reply, tResolv may send the relevant support message and the minimum Shopify or store-policy context needed for that reply to the AI inference provider configured for the service. Depending on deployment configuration and provider availability, supported inference providers include <strong>Mistral AI, OpenRouter, Groq, Cloudflare Workers AI, and DeepSeek</strong>. These services process the submitted content to return a model response for the tResolv support feature.</p>
          <p>Other service providers help operate tResolv:</p>
          <ul className="provider-list">
            <li><strong>Google</strong> — account authentication and Gmail API sending (and legacy inbox sync for accounts that still use it)</li>
            <li><strong>Cloudflare</strong> — inbound email routing and the Worker that securely passes forwarded messages to tResolv</li>
            <li><strong>Supabase</strong> — account authentication and the application database; our production project is hosted in the Singapore region (ap-southeast-1)</li>
            <li><strong>Render</strong> — backend hosting; our current backend service is hosted in Ohio, United States</li>
            <li><strong>Vercel</strong> — website and dashboard hosting and delivery</li>
            <li><strong>Shopify</strong> — the merchant&apos;s store platform and source of the order information used for support</li>
          </ul>
          <p>Because these providers operate in different countries and regions, information may be processed outside the merchant&apos;s country. We use these services to provide, secure, and support tResolv, not to sell merchant or customer information.</p>

          <hr className="privacy-divider" />

          <h2>Retention and deletion</h2>
          <p>Support messages and ticket history are retained while the merchant account is active so the merchant can review and manage customer-support conversations. tResolv does not currently run an automatic 90-day deletion of ticket content. A merchant can request access, correction, or deletion by contacting <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>. After verifying the request and the merchant&apos;s authority, we aim to complete deletion from active production systems within 30 days, subject to legal, security, and billing record requirements. Residual copies in provider backups or security logs may remain until their normal retention cycles expire.</p>
          <p>Disconnecting Gmail or Shopify stops future access through that integration but does not by itself erase previously received ticket or account data. Please contact us to request that stored information be deleted.</p>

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
