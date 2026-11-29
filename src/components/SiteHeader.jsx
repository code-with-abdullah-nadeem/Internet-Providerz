import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BRAND_NAME, LOGO_SRC } from '../data/siteContent';
import { CallButton } from './CallButton';

/**
 * Sticky top navigation bar shared by home and legal pages.
 */
export function SiteHeader({
  phone,
  phoneHref,
  showNav = false,
  compactCta = false,
  logoHref = '#top',
}) {
  const brandInner = (
    <>
      <img
        src={LOGO_SRC}
        alt={`${BRAND_NAME} logo`}
        className="h-12 w-12 rounded-xl object-cover"
      />
      <span className="font-display text-lg font-extrabold leading-none tracking-tight">
        {BRAND_NAME}
        <span className="text-primary">.</span>
      </span>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-[80rem] items-center justify-between gap-4 px-5 py-4">
        {logoHref.startsWith('#') ? (
          <a href={logoHref} className="flex items-center gap-3">
            {brandInner}
          </a>
        ) : (
          <Link to={logoHref} className="flex items-center gap-3">
            {brandInner}
          </Link>
        )}

        {showNav && (
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
            <a href="#options" className="transition-colors hover:text-foreground">
              Services
            </a>
            <a href="#plans" className="transition-colors hover:text-foreground">
              Plans
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>
        )}

        {compactCta ? (
          <a
            href={phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform duration-200 ease-out active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            <span className="hidden sm:inline">{phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        ) : (
          <CallButton
            href={phoneHref}
            className="bg-primary text-primary-foreground shadow-[0_10px_24px_-12px_hsl(var(--ink)/0.7)]"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            <span className="hidden sm:inline">{phone}</span>
            <span className="sm:hidden">Call</span>
          </CallButton>
        )}
      </div>
    </header>
  );
}
