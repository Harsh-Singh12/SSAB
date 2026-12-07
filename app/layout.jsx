import './globals.css';
import { company, navigation } from './content';

export const metadata = {
  title: { default: 'SSAB Appliances | Private-label sourcing', template: '%s | SSAB Appliances' },
  description: 'Private-label appliance sourcing and production coordination for brands, manufacturers and project teams.',
};

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="wrap header-inner">
            <a className="brand" href="/" aria-label="SSAB Appliances home">
              <span className="mark" aria-hidden="true"><i /><i /><i /></span>
              <span>SSAB <small>APPLIANCES</small></span>
            </a>
            <nav aria-label="Main navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
            <a className="button header-cta" href="/contact/">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="footer"><div className="wrap footer-inner">
          <div><a className="footer-brand" href="/">SSAB Appliances</a><p>{company}</p></div>
          <nav aria-label="Footer navigation">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        </div></footer>
      </body>
    </html>
  );
}
