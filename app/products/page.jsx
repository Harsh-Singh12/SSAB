import { ContactBanner, Intro, ProductLinks } from '../components';
import { products } from '../content';
import { contacts, enquiryLink } from '../enquiries';

export const metadata = {
  title: 'Products',
  description: 'Explore SSAB’s private-label refrigerators, washing machines, air conditioners and speakers, and discuss requirements for your range.',
};

export default function Products() {
  return <>
    <Intro label="Product portfolio" title="Appliances for your own brand">Choose a category and tell us what you need for your market.</Intro>
    <section className="wrap section" aria-label="Product categories">
      <ProductLinks />
      <div className="details">{products.map(({ id, name, description, brief }) =>
        <article id={id} className="detail split" key={id}>
          <h2>{name}</h2>
          <div>
            <p>{description}</p>
            <p><strong>Include in your brief:</strong> {brief}</p>
            <details className="enquiry-options">
              <summary>Enquire about {name.toLowerCase()}</summary>
              {contacts.map(({ name: contactName, email }) => (
                <a key={email} className="text-link" href={enquiryLink(email, name)}>
                  Email {contactName} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </details>
          </div>
        </article>
      )}</div>
    </section>
    <ContactBanner />
  </>;
}
