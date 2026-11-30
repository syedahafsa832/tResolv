import PageShell from '@/components/seo/PageShell';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Security | tResolv',
  description: 'How tResolv protects merchant and customer data: credential encryption, HTTPS, authentication, tenant isolation, and service providers.',
  path: '/security',
});

export default function SecurityPage() {
  return (
    <PageShell>
      <div className="privacy-hero">
        <h1>Security</h1>
        <p>How we protect your data</p>
      </div>

      <div className="privacy-body">
        <div className="privacy-content">
          <p>tResolv handles integration credentials, support messages, and customer order details. This page describes safeguards implemented in the product today. tResolv does not currently claim SOC 2 or ISO 27001 certification.</p>

          <hr className="privacy-divider" />

          <h2>Encryption</h2>
          <p>Google OAuth tokens and Shopify access tokens are encrypted by the backend using <strong>AES-256-GCM</strong> before they are stored in the application database. The encryption key is held in server-side environment configuration and is not sent to the browser. Each new encryption operation uses a fresh random nonce.</p>
          <p>Support-ticket and account data stored in the managed Supabase database, including its backups, is encrypted at rest by Supabase using <strong>AES-256</strong>. This platform-level encryption is separate from the application-level encryption applied to integration credentials.</p>
          <p>Traffic between the browser, dashboard, backend, Cloudflare inbound-email Worker, and database APIs is transmitted over HTTPS/TLS. Supabase project APIs support TLS 1.2 and TLS 1.3.</p>

          <hr className="privacy-divider" />

          <h2>Authentication and access control</h2>
          <p>Dashboard and API requests require authentication. Brand-scoped API routes verify that the authenticated tenant owns the requested brand before returning or changing brand data. Secret integration-token fields are excluded from normal dashboard brand responses.</p>

          <hr className="privacy-divider" />

          <h2>Tenant isolation</h2>
          <p>tResolv is a multi-tenant service. Tickets, orders, knowledge-base records, and support settings are scoped to the owning brand. Server-side authorization checks are applied to brand-scoped operations so one merchant cannot use their account to retrieve another merchant&apos;s records.</p>

          <hr className="privacy-divider" />

          <h2>Audit and operational controls</h2>
          <p>Financial actions such as refunds and cancellations are recorded with their action history and outcome. The service also uses authentication, permission checks, rate limits, and operational logs to help detect and investigate errors or misuse.</p>

          <hr className="privacy-divider" />

          <h2>Google integration permissions</h2>
          <p>The current Gmail API connection requests <code>gmail.send</code> only. It sends support replies and does not provide inbox-reading or message-modification permission. Incoming support messages arrive through a merchant-configured forwarding address; the previous inbox-sync integration has been retired. See the <a href="/privacy">Privacy Policy</a> for the full description of these flows and our Google Workspace Limited Use commitment.</p>

          <hr className="privacy-divider" />

          <h2>Data storage and retention</h2>
          <p>Support messages and ticket history are stored in the application database so merchants can review customer conversations. Once an email-support case is actually resolved or closed, its ticket content and related AI conversation records are scheduled for deletion no later than 90 days after resolution; open, escalated, and human-review cases remain until resolved. Minimal action and financial audit metadata may be retained separately after ticket content is deleted. Customer and order details, message content, AI reasoning, detailed results and error messages, approver contact details, and IP addresses are scrubbed from those records. The production Supabase project is hosted in Singapore (ap-southeast-1), and the current Render backend service is hosted in Ohio, United States. See the <a href="/privacy">Privacy Policy</a> for the full retention and deletion process.</p>

          <hr className="privacy-divider" />

          <h2>Service providers</h2>
          <p>tResolv relies on Google, Cloudflare, Supabase, Render, Vercel, Shopify, and configured AI inference providers. For email and Google Workspace-derived content, the current providers are Cloudflare Workers AI, Mistral AI, and Groq. DeepSeek is restricted to certain non-email chat fallback traffic; OpenRouter is not used. See the <a href="/privacy">Privacy Policy</a> for the categories of information each service receives.</p>

          <hr className="privacy-divider" />

          <h2>Reporting a concern</h2>
          <p>If you believe you have found a security issue or unauthorised access to tResolv data, please contact <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>.</p>

          <div className="privacy-contact">
            <strong>Security and privacy questions</strong> Email <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>.
          </div>
        </div>
      </div>
    </PageShell>
  );
}
