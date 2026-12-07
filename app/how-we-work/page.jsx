import { ContactBanner, Intro } from '../components';
import { workflow } from '../content';
export const metadata = { title: 'How We Work' };

export default function HowWeWork() {
  return <>
    <Intro label="How we work" title="From product brief to after-sales planning">SSAB coordinates forecasts, factory requirements and timelines so brands and manufacturers can work from a shared plan.</Intro>
    <section className="wrap section" aria-label="Sourcing process">
      <ol className="workflow">{workflow.map(([title, description]) =>
        <li key={title}><h2>{title}</h2><p>{description}</p></li>
      )}</ol>
    </section>
    <ContactBanner />
  </>;
}
