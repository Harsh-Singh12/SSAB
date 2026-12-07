import { ContactBanner, Intro, ProductLinks } from '../components';
import { products } from '../content';
export const metadata = { title: 'Products' };

export default function Products() {
  return <>
    <Intro label="Product portfolio" title="Appliances for your own brand">Explore our core private-label categories and share the specifications, volumes and markets you’re planning for.</Intro>
    <section className="wrap section" aria-label="Product categories">
      <ProductLinks />
      <div className="details">{products.map(({ id, name, description }) =>
        <article id={id} className="detail split" key={id}><h2>{name}</h2><p>{description}</p></article>
      )}</div>
    </section>
    <ContactBanner />
  </>;
}
