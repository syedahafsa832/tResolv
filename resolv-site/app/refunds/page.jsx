import PageShell from '@/components/seo/PageShell';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Cancellation and Refund Policy | tResolv',
  description: 'How to cancel a tResolv subscription and how refunds are handled by Paddle, our Merchant of Record.',
  path: '/refunds',
});

export default function RefundsPage() {
  return (
    <PageShell>
      <div className="privacy-hero">
        <h1>Cancellation and Refund Policy</h1>
        <p>Effective date: 25 December 2026</p>
      </div>

      <div className="privacy-body">
        <div className="privacy-content">
          <h2>Who handles your payment</h2>
          <p>Our order process is conducted by our online reseller Paddle.com. Paddle.com is the Merchant of Record for all our orders. Paddle handles payments, invoices, taxes and refunds, and its <a href="https://www.paddle.com/legal/checkout-buyer-terms">Buyer Terms</a> and <a href="https://www.paddle.com/legal/refund-policy">Refund Policy</a> apply to your purchase.</p>

          <hr className="privacy-divider" />

          <h2>Cancelling</h2>
          <p>You can cancel at any time from <strong>Manage Subscription</strong> on your billing page, which opens Paddle&apos;s customer portal. A cancellation normally takes effect at the end of the billing period you have already paid for, and you keep access until then. You are not charged again.</p>

          <hr className="privacy-divider" />

          <h2>Refunds</h2>
          <p>Payments are non-refundable except where the law requires otherwise or where Paddle grants a refund under its Refund Policy. Nothing here limits any statutory right you have. To ask for a refund, contact Paddle through your receipt or <a href="https://paddle.net">paddle.net</a>, or email <a href="mailto:hello@tresolv.online">hello@tresolv.online</a>.</p>
          <p>If a payment is fully refunded or charged back, paid access ends.</p>

          <hr className="privacy-divider" />

          <h2>Free trial</h2>
          <p>The free trial lasts 14 days and includes 25 AI replies. It needs no credit card and does not charge you when it ends.</p>
        </div>
      </div>
    </PageShell>
  );
}
