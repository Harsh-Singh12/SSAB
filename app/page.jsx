import { ContactBanner, ProductLinks } from './components';

export default function Home() {
  return <>
    <section className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="label"><span className="dot" /> Private-label appliance sourcing</p>
          <h1>Build your<br />own brand<span>.</span></h1>
          <p className="lead">SSAB connects brands with manufacturers and coordinates sourcing, production planning and after-sales readiness.</p>
          <div className="actions"><a className="button" href="/products/">Explore products <span aria-hidden="true">↗</span></a><a className="text-link" href="/how-we-work/">How we work <span aria-hidden="true">→</span></a></div>
        </div>
        <img className="hero-visual" src="/appliance-collection.webp" alt="Illustrative collection of unbranded appliances" width="1440" height="960" fetchPriority="high" />
      </div>
    </section>
    <section className="wrap section" aria-labelledby="portfolio">
      <div className="section-heading"><div><p className="label">Product portfolio</p><h2 id="portfolio">Explore our core categories</h2></div><a className="text-link" href="/products/">View all products <span aria-hidden="true">↗</span></a></div>
      <ProductLinks />
    </section>
    <ContactBanner />
  </>;
}
