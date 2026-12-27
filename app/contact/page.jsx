import { Intro } from '../components';
import { company } from '../content';
import { contacts, enquiryLink } from '../enquiries';

export const metadata = {
  title: 'Contact',
  description: 'Contact SSAB Appliances about private-label sourcing and find out what to include in your product brief.',
};

export default function Contact() {
  return <>
    <Intro label="Contact" title="Let’s discuss your sourcing plans">Tell us what you want to source, which market you’re targeting and when you plan to launch.</Intro>
    <section className="wrap section contact-grid" aria-label="Contact details">
      <div className="contact-card" id="business-enquiries">
        <h2>Business enquiries</h2>
        {contacts.map(({ name, email, phone }) => (
          <div className="contact-person" key={email}>
            <h3>{name}</h3>
            <a className="text-link" href={enquiryLink(email)}>{email}</a>
            <a className="text-link" href={'tel:' + phone.replaceAll(' ', '')}>{phone}</a>
          </div>
        ))}
        <h3>What to include in your brief</h3>
        <ul>
          <li>Company name and target market</li>
          <li>Product category, specifications and branding requirements</li>
          <li>Expected order volume and target launch date</li>
        </ul>
      </div>
      <div className="contact-card">
        <h2>Registered office</h2>
        <address>{company}<br />Unit No. 1012, Tower 1, Assotech Business Creste<br />Chhaprauli Bengar, Dadri, Gautam Buddha Nagar<br />Uttar Pradesh 201304, India</address>
      </div>
    </section>
  </>;
}
