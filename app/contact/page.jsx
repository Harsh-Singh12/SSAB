import { Intro } from '../components';
import { company } from '../content';
import { enquiryEmail, enquiryLink, enquiryPhone } from '../enquiries';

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
        {enquiryEmail && <p><a className="button" href={enquiryLink()}>Email your sourcing brief <span aria-hidden="true">↗</span></a></p>}
        {enquiryEmail && <p><a className="text-link" href={enquiryEmail.href}>{enquiryEmail.label}</a></p>}
        {enquiryPhone && <p><a className="text-link" href={enquiryPhone.href}>{enquiryPhone.label}</a></p>}
        {!enquiryEmail && !enquiryPhone && <p>Direct enquiry details will be added here once confirmed.</p>}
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
