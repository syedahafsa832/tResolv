export const page = {
  path: '/ai-email-customer-support',
  seo: {
    title: 'AI Email Customer Support | tResolv',
    description:
      'tResolv receives forwarded customer support emails, stores ticket history securely, and sends replies through a separate Gmail connection with send-only access.',
    keywords: 'AI email customer support, AI email support, AI email responder',
  },
  hero: {
    eyebrow: 'AI Email Support',
    title: 'AI support that lives',
    titleAccent: 'through email forwarding.',
    descriptor: 'AI email customer support for Shopify stores, using merchant-configured forwarding and a separate Gmail send-only connection.',
    sub: 'No new customer-facing email address is needed. Configure forwarding from your existing support address so tResolv can create tickets and prepare replies for review.',
    secondaryLabel: 'Forwarded email content is securely stored as ticket history.',
  },
  answer: {
    id: 'answer',
    eyebrow: 'Short answer',
    title: 'How does tResolv handle customer support email?',
    paragraphs: [
      'tResolv receives customer support messages through your configured forwarding address, filters and classifies them, matches order-related requests to Shopify data, and prepares a reply based on the live order.',
      'Replies send automatically only in Autopilot mode above your confidence threshold. Refunds, cancellations, and address changes always wait for your approval. Emails are processed inside Google\'s infrastructure and are not stored on tResolv\'s servers.',
    ],
  },
  problem: {
    id: 'problem',
    eyebrow: 'The problem',
    title: 'Email is still where most support happens.',
    paragraphs: [
      'Chat widgets get attention, but for most Shopify brands, email is still the primary support channel, and the one that piles up fastest.',
      'Moving support into a separate helpdesk tool means migrating your inbox, retraining your team, and hoping customers adjust to a new "portal" experience.',
    ],
  },
  solution: {
    id: 'solution',
    alt: true,
    eyebrow: 'The solution',
    title: 'tResolv works with your existing support email address.',
    paragraphs: [
      'Configure your existing support mailbox to forward customer messages to tResolv. Customers continue using the same support email address; a separate Gmail OAuth connection is used only to send replies.',
      'Emails are processed inside Google\'s own infrastructure via the Gmail API, nothing is copied to or stored on tResolv\'s servers.',
    ],
    checks: [
      { label: 'No inbox migration:', detail: 'uses your existing support address through forwarding; Gmail OAuth is used separately for sending replies.' },
      { label: 'Forwarded email intake:', detail: 'emails are never copied to or stored on tResolv\'s servers.' },
      { label: 'Confidence-scored drafts:', detail: 'every reply shows how sure the AI is before it sends.' },
    ],
  },
  steps: {
    title: 'What happens when a customer emails your support address?',
    steps: [
      { num: '01', title: 'Connect Gmail', body: 'Set up a forwarding rule from your existing support mailbox to the unique address provided by tResolv.' },
      { num: '02', title: 'AI classifies and drafts', body: 'Each email is classified, checked against your Shopify order data if relevant, and drafted with a confidence score.' },
      { num: '03', title: 'Send automatically or review', body: 'High-confidence, non-financial replies send on their own. Everything else queues for your review.' },
    ],
  },
  features: {
    title: 'Built around your existing support email',
    features: [
      { icon: 'mail', title: 'Gmail native', body: 'Incoming messages arrive through merchant-configured forwarding. Gmail OAuth is separate and used only to send replies.', note: 'Forwarded messages become ticket history' },
      { icon: 'quarantine', title: 'Smart quarantine', body: 'Promotional email, automated notifications, and loop-risk messages are filtered out before the AI ever sees them.', note: 'Keeps your inbox and metrics clean' },
      { icon: 'gauge', title: 'Confidence scoring', body: 'Every draft carries a visible confidence score, so you always know how sure the AI is before it sends.', note: 'You set the threshold' },
      { icon: 'shield', title: 'Approval-gated actions', body: 'Refunds, cancellations, and address changes are staged in an approval queue, not sent automatically.', note: 'Zero unauthorized financial actions' },
    ],
  },
  useCases: {
    title: 'What gets automated in your inbox',
    items: [
      { title: 'Order status emails', body: 'The most common email type, answered with live Shopify data.' },
      { title: 'Refund and cancellation requests', body: 'Drafted and staged for your approval, never sent as automatic actions.' },
      { title: 'Policy questions', body: 'Answered from your store\'s actual return and shipping policy.' },
      { title: 'Spam and automated mail', body: 'Filtered by quarantine before it reaches the AI or your inbox metrics.' },
      { title: 'Thread continuity', body: 'Replies stay grounded in the full email thread, not just the latest message.' },
      { title: 'Human handoff', body: 'Low-confidence threads are escalated to a person instead of guessed at.' },
    ],
  },
  faqs: [
    { q: 'Do I need to change my support email address?', a: 'No. Customers keep emailing your existing support address; you configure that mailbox to forward messages to tResolv.' },
    { q: 'Are customer emails stored on tResolv\'s servers?', a: "Yes. Forwarded customer messages are stored as ticket history so your team can review conversations. See the Privacy Policy for security controls and retention details." },
    { q: 'What happens to spam or newsletter mail sent to my support address?', a: 'It is filtered out by quarantine before the AI drafts anything, so it never affects your resolution numbers.' },
    { q: 'Can I still see and reply to email manually?', a: 'Yes. You can take over any conversation at any time, and the AI pauses on that thread until you release it back.' },
  ],
  relatedLinks: [
    { href: '/ai-customer-support-employee', label: 'AI Customer Support Employee' },
    { href: '/shopify-ai-customer-support', label: 'Shopify AI Customer Support' },
    { href: '/ai-order-tracking-automation', label: 'AI Order Tracking Automation' },
    { href: '/tresolv-vs-intercom', label: 'tResolv vs Intercom' },
    { href: '/blog/ai-automation-for-shopify-stores', label: 'AI Automation for Shopify Stores' },
    { href: '/ai-refund-automation', label: 'AI Refund Automation' },
  ],
  cta: {
    title: 'Let tResolv handle forwarded support email.',
    sub: 'Start your 14-day free trial. No credit card required.',
  },
};
