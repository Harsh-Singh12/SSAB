import { ContactBanner, Intro } from '../components';
export const metadata = { title: 'About' };

export default function About() {
  return <>
    <Intro label="About SSAB" title="A sourcing partner for appliance brands">SSAB Appliances works with brand owners, manufacturers and project teams to develop private-label appliance ranges.</Intro>
    <section className="wrap section split">
      <h2>Connecting brands and manufacturers</h2>
      <div><p>Individual brands often order in smaller quantities, while manufacturers need visibility into demand to plan materials and keep production lines running. SSAB consolidates brand forecasts into a shared plan that helps manufacturers prepare and gives brands a stronger basis for pricing discussions.</p><p>We coordinate production planning, quality oversight, and spare-parts planning to support the range through launch and after-sales service.</p><a className="text-link" href="/how-we-work/">See how we work →</a></div>
    </section>
    <ContactBanner />
  </>;
}
