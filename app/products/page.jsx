import { products, upcomingProducts } from '../content';
import ProductEnquiry from './ProductEnquiry';

export const metadata = {
  title: 'Products',
  description: 'Explore private-label appliances and speakers. Ask about upcoming ice makers, coffee makers and washing machines.',
};

export default function Products() {
  return <section className="wrap catalogue" aria-labelledby="catalogue-title">
    <p className="label">Private-label sourcing</p>
    <h1 id="catalogue-title">Products for your brand</h1>
    <Gallery items={products} />
    <section id="upcoming" aria-labelledby="upcoming-title">
      <h2 id="upcoming-title">Upcoming Products</h2>
      <Gallery items={upcomingProducts} upcoming />
    </section>
    <p className="catalogue-contact">Planning a range across multiple categories? <a className="text-link" href="/contact/#business-enquiries">Contact our team →</a></p>
  </section>;
}

function Gallery({ items, upcoming = false }) {
  return <div className="product-gallery">
    {items.map(product => (
      <article className="product-scene" id={product.id} key={product.id}>
        <img src={'/' + product.id + '.webp'} alt="" width="623" height="623" />
        <h2>{product.name}</h2>
        <ProductEnquiry product={product} upcoming={upcoming} />
      </article>
    ))}
  </div>;
}
