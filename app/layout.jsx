import './globals.css';
import { company, navigation } from './content';
import { ContactButton, MainNavigation } from './navigation';

export const metadata = {
  title: { default: 'SSAB Appliances | Private-label sourcing', template: '%s | SSAB Appliances' },
  description: 'Private-label appliance sourcing and production coordination for brands, manufacturers and project teams.',
};

function Brand() {
  return (
    <a className="brand" href="/" aria-label="SSAB Appliances home">
      <img src="/ssab-logo.webp" alt="" width="128" height="64" />
      <span>Appliances</span>
    </a>
  );
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="wrap header-inner">
            <Brand />
            <MainNavigation />
            <ContactButton />
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer className="footer"><div className="wrap footer-inner">
          <div><Brand /><p>{company}</p></div>
          <nav aria-label="Footer navigation">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
            <a href="/contact/">Contact</a>
          </nav>
        </div></footer>
      </body>
    </html>
  );
}
