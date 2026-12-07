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
    <ContactBanner />
  </>;
}
