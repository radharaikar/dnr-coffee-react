export default function Hero({ name, tagline, rating }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="home">
      <div className="hero-rating">
        <span className="star">★</span>
        <span>{rating} Google Rating</span>
      </div>
      <h1>{name}</h1>
      <p className="hero-tagline">{tagline}</p>
      <div className="hero-cta">
        <button className="btn btn-primary" onClick={() => scrollTo('menu')}>
          Explore Menu
        </button>
        <button className="btn btn-secondary" onClick={() => scrollTo('contact')}>
          Book a Table
        </button>
      </div>
    </section>
  );
}
