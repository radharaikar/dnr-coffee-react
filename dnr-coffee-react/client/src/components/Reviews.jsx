function ReviewCard({ review }) {
  return (
    <div className="review-card">
      <div className="review-header">
        <span className="reviewer-name">{review.name}</span>
        <span className="review-stars">{'★'.repeat(review.rating)}</span>
      </div>
      <p className="review-text">"{review.text}"</p>
    </div>
  );
}

export default function Reviews({ reviews, status }) {
  return (
    <section className="reviews-section" id="reviews">
      <h2 className="section-title">What Our Customers Say</h2>

      {status === 'loading' && <p className="state-message">Loading reviews…</p>}

      {status === 'error' && (
        <p className="state-message error">Couldn't load reviews right now.</p>
      )}

      {status === 'success' && (
        <div className="reviews-grid">
          {reviews.map((review) => (
            <ReviewCard review={review} key={review.name} />
          ))}
        </div>
      )}
    </section>
  );
}
