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
    <section className="wrap board" aria-labelledby="board-title">
      <h2 id="board-title">Board of Directors</h2>
      <div className="board-grid">
        {['Kavita Kumarri', 'Shubhita Khandelwal'].map(name => (
          <article className="board-member" key={name}>
            <span aria-hidden="true">{name.split(' ').map(word => word[0]).join('')}</span>
            <div>
              <h3>Ms. {name}</h3>
              <p className="label">Director</p>
            </div>
          </article>
        ))}
      </div>
    </section>
    <section className="wrap executives" aria-labelledby="executive-title">
      <h2 id="executive-title">Executive Directors</h2>
      <section className="leadership" aria-labelledby="nandkishor">
        <img src="/nandkishor.jpeg" alt="Mr. Nandkishor Khandelwal" width="738" height="1600" loading="lazy" style={{ objectPosition: 'center 60%' }} />
        <div>
          <p className="label">Executive Director</p>
          <h3 id="nandkishor">Mr. Nandkishor Khandelwal</h3>
          <p>Mr. Khandelwal brings 40 years of experience in purchasing and sourcing to SSAB. He spent 30 years at Videocon and five years at EPACK Durable, holding senior roles at both companies.</p>
          <p>He works with manufacturers and customers to resolve procurement challenges, from finding suitable suppliers to matching production capabilities with customer requirements.</p>
        </div>
      </section>
      <section className="leadership" aria-labelledby="vippan">
        <img src="/mr-vippan.webp" alt="Mr. Vippan" width="800" height="809" loading="lazy" />
        <div>
          <p className="label">Executive Director</p>
          <h3 id="vippan">Mr. Vippan</h3>
          <p>Mr. Vippan has more than 25 years of experience in heating, ventilation and air conditioning (HVAC). He has led teams across product marketing, sales, supply chain management, operations, sourcing and vendor management.</p>
          <p>His work spans room air conditioners, cassette and ducted units, and VRF/VRV systems. He helped popularise the one-way cassette in India, where it became a preferred option for VRF/VRV installations.</p>
          <p>His knowledge of appliance features and installation helps him match systems to customer needs and identify opportunities in a changing market.</p>
        </div>
      </section>
    </section>
    <ContactBanner />
  </>;
}
