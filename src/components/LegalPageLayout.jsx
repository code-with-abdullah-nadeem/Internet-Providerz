import { MapPin, Phone } from 'lucide-react';
import {
  BRAND_NAME,
  LEGAL_PHONE,
  LEGAL_PHONE_HREF,
  OFFICE_ADDRESS,
} from '../data/siteContent';
import { PageMeta } from './PageMeta';
import { SiteHeader } from './SiteHeader';

/**
 * Shared legal document layout for Terms & Conditions and Privacy Policy pages.
 */
export function LegalPageLayout({
  metaTitle,
  metaDescription,
  ogDescription,
  heading,
  lastUpdated = 'Last Updated: August 2026',
  intro,
  sections,
  contactSection,
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageMeta
        title={metaTitle}
        description={metaDescription}
        ogDescription={ogDescription}
        siteName={BRAND_NAME}
      />

      <SiteHeader
        phone={LEGAL_PHONE}
        phoneHref={LEGAL_PHONE_HREF}
        compactCta
        logoHref="/"
      />

      <article className="mx-auto max-w-[48rem] px-5 py-16 md:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--secondary))]/30 bg-[hsl(var(--secondary))]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--secondary))]">
          Legal
        </span>

        <h1 className="font-display mt-6 text-4xl font-extrabold leading-tight tracking-[-0.02em] sm:text-5xl">
          {heading}
        </h1>

        <p className="mt-4 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {lastUpdated}
        </p>

        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{intro}</p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.h}>
              <h2 className="font-display text-xl font-extrabold tracking-tight">
                {section.h}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{section.p}</p>
              {section.list && (
                <ul className="mt-4 space-y-2">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section>
            <h2 className="font-display text-xl font-extrabold tracking-tight">
              {contactSection.heading}
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {contactSection.lead}
            </p>
            <div className="mt-5 space-y-3 text-sm">
              {contactSection.showBrandName && (
                <p className="font-display text-base font-bold text-foreground">
                  {BRAND_NAME}
                </p>
              )}
              <p className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" strokeWidth={2.2} />
                <a href={LEGAL_PHONE_HREF} className="hover:text-foreground">
                  {LEGAL_PHONE}
                </a>
              </p>
              <p className="flex items-start gap-2 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" strokeWidth={2.2} />
                <span>{OFFICE_ADDRESS}</span>
              </p>
            </div>
          </section>
        </div>

        <hr className="my-12 border-border" />

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.
        </p>
      </article>
    </div>
  );
}
