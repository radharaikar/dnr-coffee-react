function MenuCard({ item }) {
  return (
    <div className="menu-card">
      <h4>{item.name}</h4>
      <p>{item.description}</p>
      <span className="price">₹{item.price}</span>
    </div>
  );
}

function CategoryBlock({ title, items }) {
  return (
    <div className="menu-category">
      <h3>{title}</h3>
      <div className="menu-grid">
        {items.map((item) => (
          <MenuCard item={item} key={item.name} />
        ))}
      </div>
    </div>
  );
}

const CATEGORY_LABELS = {
  coffee: 'Coffee & Cold Beverages',
  tea: 'Tea & Milk Beverages',
  water: 'Water-Based & Herbal Beverages'
};

export default function Menu({ menu, status }) {
  return (
    <section className="section menu-section" id="menu">
      <h2 className="section-title">Our Menu</h2>

      {status === 'loading' && (
        <div className="menu-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div className="menu-skeleton" key={i} />
          ))}
        </div>
      )}

      {status === 'error' && (
        <p className="state-message error">
          Couldn't load the menu right now. Please refresh the page or check back shortly.
        </p>
      )}

      {status === 'success' &&
        Object.entries(menu).map(([key, items]) => (
          <CategoryBlock title={CATEGORY_LABELS[key] || key} items={items} key={key} />
        ))}
    </section>
  );
}
