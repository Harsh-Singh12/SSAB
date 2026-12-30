import { products } from './content';

export function Intro({ label, title, children }) {
  return <section className="intro"><div className="wrap"><p className="label">{label}</p><h1>{title}</h1><p className="lead">{children}</p></div></section>;
}

export function ProductLinks() {
  return <div className="product-grid">{[...products, { id: "upcoming", name: "Upcoming Products", icon: "＋" }].map(({ id, name, icon }) =>
    <a key={id} className="product-card" href={'/products/#' + id}>
      <span className="product-icon" aria-hidden="true">{icon}</span>
      <strong>{name}</strong><span className="arrow" aria-hidden="true">↗</span>
    </a>
  )}</div>;
}

export function ContactBanner() {
  return <section className="wrap"><div className="banner"><div><h2>Planning a private-label range?</h2><p>Bring your product brief, volume estimates and target launch date.</p></div><a className="button" href="/contact/#business-enquiries">Contact SSAB <span aria-hidden="true">↗</span></a></div></section>;
}
