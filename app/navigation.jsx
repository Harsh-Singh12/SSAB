'use client';

import { usePathname } from 'next/navigation';
import { navigation } from './content';

export function ContactButton() {
  const pathname = usePathname();
  return (
    <a className="button header-cta" href="/contact/" aria-current={pathname?.replace(/\/$/, '') === '/contact' ? 'page' : undefined}>
      Get in touch <span aria-hidden="true">↗</span>
    </a>
  );
}

export function MainNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation">
      {navigation.map(([label, href]) => (
        <a key={href} href={href} aria-current={(pathname ?? '').replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined}>{label}</a>
      ))}
    </nav>
  );
}
