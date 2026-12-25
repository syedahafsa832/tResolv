// The $9 employment offer. Until Shopify billing is approved there is no
// purchase button: the action is an early-access application.
export default function OfferCard({ offer }) {
  const href = offer?.available ? 'https://app.tresolv.online/upgrade' : '/early-access';
  return (
    <div className="salary-tag">
      <span className="salary-ribbon" aria-hidden="true" />
      <div className="salary-pay">
        <span className="salary-label">Salary expectation</span>
        <p><strong>$9</strong> a month</p>
      </div>
      <div className="salary-terms">
        <p>50 AI-assisted conversations. No overage charges.</p>
        <a href={href}>{offer?.available ? 'Join the holiday offer' : 'Apply for early access'} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
