import { useState } from 'react';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'contact', label: 'Contact' }
];

export default function Navbar({ phone }) {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="nav">
      <div className="nav-logo">D N R SIRI MANE COFFEE</div>

      <ul className={`nav-links ${open ? 'open' : ''}`}>
        {LINKS.map((link) => (
          <li key={link.id}>
            <button onClick={() => scrollTo(link.id)}>{link.label}</button>
          </li>
        ))}
      </ul>

      <button
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        onClick={() => setOpen((v) => !v)}
      >
        ☰
      </button>

      <a href={`tel:${phone.replace(/\s+/g, '')}`} className="nav-phone">
        {phone}
      </a>
    </nav>
  );
}
