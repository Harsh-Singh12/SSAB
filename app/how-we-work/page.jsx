import { ContactBanner, Intro } from '../components';
import { workflow } from '../content';

export const metadata = {
  title: 'How We Work',
  description: 'See how SSAB pools demand from brands and coordinates manufacturer negotiations, production, quality checks and spare-parts planning.',
};

export default function HowWeWork() {
  return <>
    <Intro label="How we work" title="From product brief to after-sales planning">SSAB coordinates brand forecasts, factory requirements and timelines so both sides can work from a shared plan.</Intro>
    <section className="wrap section" aria-label="Sourcing process">
      <ol className="workflow">{workflow.map(([title, description]) =>
        <li key={title}><h2>{title}</h2><p>{description}</p></li>
      )}</ol>
      <section className="detail split" aria-labelledby="responsibilities">
        <h2 id="responsibilities">What to agree before production</h2>
        <p>Confirm how samples will be approved, which quality checks are needed, who will hold spare parts, and who will handle warranty and service requests. These arrangements depend on the product and the partners involved.</p>
      </section>
    </section>
    <ContactBanner />
  </>;
}
