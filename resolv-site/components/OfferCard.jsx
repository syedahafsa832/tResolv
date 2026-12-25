export default function OfferCard({ offer }) {
  return (
    <div className="offer-tag">
      <span className="offer-tag-label">Employment offer · Luna</span>
      <p className="offer-tag-pay">
        <strong>${offer.price_usd}</strong>/month
      </p>
      <ul>
        <li>{offer.conversations} AI-assisted conversations a month</li>
        <li>No automatic overage charges</li>
      </ul>
      <a href="https://app.tresolv.online/upgrade">Join the holiday offer →</a>
    </div>
  );
}
