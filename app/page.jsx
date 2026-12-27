import { ContactBanner, ProductLinks } from './components';

const benefits = [
  ['Pricing', 'We combine forecast volumes across brands and use the total in manufacturer negotiations.'],
  ['Delivery planning', 'An earlier demand forecast helps factories plan materials and production schedules.'],
  ['Quality oversight', 'We coordinate quality checks across production runs.'],
  ['Spare-parts planning', 'Parts requirements can be planned alongside production so brands can prepare for service after launch.'],
];

export default function Home() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="label"><span className="dot" /> Private-label appliance sourcing</p>
          <h1>Build your<br />own brand<span>.</span></h1>
          <p className="lead">SSAB combines forecasts from multiple brands to negotiate with manufacturers and plan production, quality checks and spare parts in advance.</p>
          <div className="actions">
            <a className="button" href="/contact/#business-enquiries">Discuss your sourcing needs <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="/products/">Explore products <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <img className="hero-visual" src="/appliance-collection.webp" alt="Illustrative collection of appliances including a refrigerator, washers, an air conditioner, speakers and kitchen appliances" width="1440" height="960" fetchPriority="high" />
      </div>
    </section>
    <section className="wrap section" aria-labelledby="portfolio">
      <div className="section-heading"><h2 id="portfolio">Explore our core categories</h2><a className="text-link" href="/products/">View all products <span aria-hidden="true">↗</span></a></div>
      <ProductLinks />
    </section>
    <section className="benefits section" aria-labelledby="benefits">
      <div className="wrap">
        <div className="section-heading"><h2 id="benefits">What pooled demand helps us plan</h2><a className="text-link" href="/how-we-work/">See how we work <span aria-hidden="true">→</span></a></div>
        <div className="benefit-grid">{benefits.map(([title, description]) => (
          <div key={title}><h3>{title}</h3><p>{description}</p></div>
        ))}</div>
      </div>
    </section>
    <ContactBanner />
  </>;
}
