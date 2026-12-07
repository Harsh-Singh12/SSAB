import { Intro } from '../components';
import { company } from '../content';
export const metadata = { title: 'Contact' };

const email = process.env.SSAB_ENQUIRY_EMAIL?.trim();
const phone = process.env.SSAB_ENQUIRY_PHONE?.trim();
const dial = phone?.replace(/[\s().-]/g, '');
const emailHref = email && /^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(email)
  ? 'mailto:' + encodeURIComponent(email).replace('%40', '@') : null;
const phoneHref = dial && /^\+[1-9][0-9]{6,14}$/.test(dial) ? 'tel:' + dial : null;

export default function Contact() {
  return <>
    <Intro label="Contact" title="Let’s discuss your sourcing plans">For private-label enquiries, have your product categories, expected volumes, target market and launch timeline ready.</Intro>
    <section className="wrap section contact-grid" aria-label="Contact details">
      <div className="contact-card">
        <h2>Business enquiries</h2>
        {emailHref && <p><a className="text-link" href={emailHref}>{email}</a></p>}
        {phoneHref && <p><a className="text-link" href={phoneHref}>{phone}</a></p>}
        {!emailHref && !phoneHref && <p>Direct enquiry details will be added here once confirmed.</p>}
      </div>
      <div className="contact-card">
        <h2>Registered office</h2>
        <address>{company}<br />Unit No. 1012, Tower 1, Assotech Business Creste<br />Chhaprauli Bengar, Dadri, Gautam Buddha Nagar<br />Uttar Pradesh 201304, India</address>
      </div>
    </section>
  </>;
}
