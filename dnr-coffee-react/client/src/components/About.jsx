export default function About({ specialties }) {
  return (
    <section className="section about-section" id="about">
      <h2 className="section-title">About Us</h2>
      <div className="about-content">
        <div className="about-text">
          <p>
            Nestled in the heart of Rajajinagar, D N R SIRI MANE COFFEE has been serving the
            community with love and passion since day one. We believe that every cup of beverage
            tells a story of tradition, quality, and warmth.
          </p>
          <p>
            From the classic South Indian filter coffee to innovative tea blends, we offer an
            extensive variety to satisfy every palate. Our commitment to quality ingredients and
            authentic recipes keeps our customers coming back.
          </p>
          <p>
            Whether you're looking for a quick morning boost or a cozy spot to unwind with
            friends, D N R SIRI MANE COFFEE is the perfect destination. Our warm ambiance and
            friendly service make every visit memorable.
          </p>
        </div>
        <div className="specialties">
          {specialties.map((item) => (
            <div className="specialty-item" key={item}>
              <span className="icon">★</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
