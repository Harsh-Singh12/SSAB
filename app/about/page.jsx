import { ContactBanner, Intro } from '../components';

export const metadata = {
  title: 'About',
  description: 'Learn how SSAB connects private-label appliance brands with manufacturers through consolidated demand and shared production planning.',
};

export default function About() {
  return <>
    <Intro label="About SSAB" title="A sourcing partner for appliance brands">SSAB Appliances works with brand owners, manufacturers and project teams to develop private-label appliance ranges.</Intro>
    <section className="wrap section">
      <div className="split">
        <div><h2>For brands</h2><p>Individual brands often order in smaller quantities. SSAB combines forecast volumes to support pricing discussions and helps brands plan production, quality checks and spare-parts requirements.</p></div>
        <div><h2>For manufacturers</h2><p>A consolidated forecast gives factories earlier visibility into order volumes, raw materials and parts requirements. SSAB coordinates the information needed to plan production across brands.</p></div>
      </div>
      <div className="actions"><a className="text-link" href="/how-we-work/">See how we work <span aria-hidden="true">→</span></a></div>
    </section>
    <section className="wrap leadership" aria-labelledby="vippan">
      <img src="/mr-vippan.webp" alt="Mr. Vippan" width="800" height="809" loading="lazy" />
      <div>
        <p className="label">Leadership</p>
        <h2 id="vippan">Mr. Vippan</h2>
        <p>Mr. Vippan has more than 25 years of experience in heating, ventilation and air conditioning (HVAC). He has led teams across product marketing, sales, supply chain management, operations, sourcing and vendor management.</p>
        <p>His work spans room air conditioners, cassette and ducted units, and VRF/VRV systems. He helped popularise the one-way cassette in India, where it became a preferred option for VRF/VRV installations.</p>
        <p>His knowledge of appliance features and installation helps him match systems to customer needs and identify opportunities in a changing market.</p>
      </div>
    </section>
    <ContactBanner />
  </>;
}
