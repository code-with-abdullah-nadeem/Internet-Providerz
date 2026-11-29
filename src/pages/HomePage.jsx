import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Cable,
  Check,
  MapPin,
  Phone,
  Radio,
  ShieldCheck,
  Wifi,
  X,
} from 'lucide-react';
import {
  ABOUT_PILLARS,
  BRAND_NAME,
  CONNECTIVITY_OPTIONS,
  MAIN_PHONE,
  MAIN_PHONE_HREF,
  MARQUEE_ITEMS,
  SERVICE_PLANS,
} from '../data/siteContent';
import { CallButton } from '../components/CallButton';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SiteHeader } from '../components/SiteHeader';

const ABOUT_ICONS = {
  independent: ShieldCheck,
  'human-first': Phone,
  'address-level': MapPin,
};

const OPTION_ICONS = {
  fiber: Radio,
  cable: Cable,
  wifi: Wifi,
};

export function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setModalOpen(true), 4500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <PageMeta
        title="Fiber Bridge Inc | Explore High-Speed Internet Options"
        description="Fiber Bridge Inc is an independent comparison platform for residential internet, TV and home phone service. Call to review fiber, cable and equipment options available at your address."
        ogDescription="Independent comparison platform for residential internet, TV and home phone options. Call to check availability at your address."
        siteName={BRAND_NAME}
      />

      <SiteHeader
        phone={MAIN_PHONE}
        phoneHref={MAIN_PHONE_HREF}
        showNav
        logoHref="#top"
      />

      <section id="top" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 grain-overlay opacity-30"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-[80rem] items-center gap-12 px-5 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--secondary))]/30 bg-[hsl(var(--secondary))]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[hsl(var(--secondary))]">
              Independent comparison platform
            </span>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-display mt-6 text-[2.55rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]"
            >
              Explore internet service options in your area
            </motion.h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Compare available internet service providers to find options suitable
              for your home or business. We assist customers in comparing
              residential internet, TV, and home phone services from participating
              providers.
            </p>

            <div className="mt-8 max-w-lg rounded-[1.5rem] border border-border bg-card p-5 shadow-[0_20px_40px_-28px_hsl(var(--ink)/0.45)]">
              <CallButton
                href={MAIN_PHONE_HREF}
                className="w-full bg-primary text-primary-foreground"
              >
                <Phone className="h-4 w-4" strokeWidth={2.4} />
                Call us anytime: {MAIN_PHONE}
              </CallButton>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-foreground/80">
                {[
                  'Direct representative consultation',
                  'Clear plan comparison',
                ].map((label) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    <Check className="h-4 w-4 text-primary" strokeWidth={3} />
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Reveal y={28} delay={0.1}>
            <div className="relative">
              <img
                src="/images/hero.png"
                alt="Customer exploring home internet options on a phone"
                className="relative aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-[0_30px_60px_-30px_hsl(var(--ink)/0.55)]"
                loading="eager"
              />
              <div className="absolute bottom-5 left-5 right-5 flex max-w-sm items-center gap-3 rounded-2xl border border-border bg-[hsl(var(--ink))] p-4 text-primary-foreground shadow-xl sm:right-auto">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Phone className="h-5 w-5" strokeWidth={2.4} />
                </span>
                <p className="text-sm leading-snug">
                  <strong className="font-display block font-bold text-primary">
                    Have questions?
                  </strong>
                  <span className="text-primary-foreground/75">
                    Speak directly with a representative
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-[hsl(var(--ink))] py-3 text-primary-foreground">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              className="flex gap-10"
              aria-hidden={copyIndex === 1}
            >
              {MARQUEE_ITEMS.map((item) => (
                <span
                  key={`${copyIndex}-${item}`}
                  className="flex items-center gap-10 text-xs font-bold uppercase tracking-[0.28em] text-primary-foreground/80"
                >
                  {item}
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="px-5 py-20 md:py-24">
        <Reveal>
          <div className="mx-auto max-w-[48rem] text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-[2.5rem]">
              About {BRAND_NAME}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {BRAND_NAME} is an independent third-party service provider and
              comparison platform. We assist customers in comparing residential
              internet, TV, and home phone services from participating providers. We
              are not affiliated with or endorsed by any provider unless explicitly
              stated.
            </p>
            <div className="mt-12 grid gap-6 text-left sm:grid-cols-3">
              {ABOUT_PILLARS.map(({ id, title, subtitle }) => {
                const Icon = ABOUT_ICONS[id];
                return (
                  <div
                    key={id}
                    className="rounded-2xl border border-border bg-card p-5"
                  >
                    <Icon
                      className="h-5 w-5 text-[hsl(var(--secondary))]"
                      strokeWidth={2.2}
                    />
                    <p className="font-display mt-3 text-base font-bold">{title}</p>
                    <p className="text-sm text-muted-foreground">{subtitle}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="options" className="bg-[hsl(var(--sand))] py-20 md:py-28">
        <div className="mx-auto max-w-[72rem] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-[2.5rem]">
              Connectivity options
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Call our customer line to check fiber, cable, and equipment
              availability in your area.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {CONNECTIVITY_OPTIONS.map(({ id, title, body, image }, idx) => {
              const Icon = OPTION_ICONS[id];
              return (
                <Reveal key={id} delay={0.06 * idx}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-border bg-card shadow-[0_18px_40px_-28px_hsl(var(--ink)/0.4)]">
                    <figure className="overflow-hidden">
                      <img
                        src={image}
                        alt={title}
                        loading="eager"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.04]"
                      />
                    </figure>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display flex items-center gap-2 text-xl font-extrabold tracking-tight">
                        <Icon className="h-5 w-5 text-primary" strokeWidth={2.2} />
                        {title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                        {body}
                      </p>
                      <a
                        href={MAIN_PHONE_HREF}
                        className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-primary-foreground transition-transform active:scale-[0.98]"
                      >
                        <Phone className="h-3.5 w-3.5" strokeWidth={2.4} />
                        Call {MAIN_PHONE}
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="plans"
        className="bg-[hsl(var(--ink))] py-20 text-primary-foreground md:py-28"
      >
        <div className="mx-auto max-w-[72rem] px-5">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] sm:text-[2.5rem]">
              Internet service options
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/65">
              Plans and pricing vary depending on service area. Speak with an agent
              to get accurate details for your location.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {SERVICE_PLANS.map((plan, idx) => (
              <Reveal key={plan.name} delay={0.06 * idx}>
                <div
                  className={`relative flex h-full flex-col rounded-[1.5rem] border p-7 ${
                    plan.featured
                      ? 'border-primary bg-[hsl(268_28%_16%)] shadow-[0_0_0_1px_hsl(var(--primary)/0.35)]'
                      : 'border-primary-foreground/10 bg-[hsl(268_22%_14%)]'
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-primary-foreground">
                      Popular option
                    </span>
                  )}

                  <h3 className="font-display text-2xl font-extrabold tracking-tight">
                    {plan.name}
                  </h3>
                  <p className="mt-2 text-sm text-primary-foreground/65">
                    {plan.blurb}
                  </p>

                  <div className="mt-6 rounded-xl border border-primary-foreground/10 bg-[hsl(var(--ink))]/50 px-4 py-4 text-center">
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-primary-foreground/50">
                      Plan pricing
                    </p>
                    <p className="font-display mt-1 text-xl font-extrabold text-primary">
                      Call for pricing
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          strokeWidth={3}
                        />
                        <span className="text-primary-foreground/85">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <CallButton
                    href={MAIN_PHONE_HREF}
                    className="mt-8 w-full bg-primary text-primary-foreground"
                  >
                    <Phone className="h-4 w-4" strokeWidth={2.4} /> Call now to
                    enquire
                  </CallButton>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[hsl(268_24%_9%)] py-20 text-primary-foreground md:py-28"
      >
        <div className="mx-auto max-w-[72rem] px-5">
          <h2 className="font-display text-center text-3xl font-extrabold tracking-[-0.02em] sm:text-[2.5rem]">
            Contact us
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.25rem] border border-primary-foreground/10 bg-[hsl(268_22%_14%)] p-7">
              <div className="flex items-center gap-2 text-primary">
                <MapPin className="h-5 w-5" strokeWidth={2.2} />
                <p className="font-display text-lg font-bold text-primary-foreground">
                  Office address
                </p>
              </div>
              <p className="mt-4 leading-relaxed text-primary-foreground/70">
                412 Harlow Mill Road, Suite 9
                <br />
                Boulder, CO 80301
              </p>
            </div>

            <div className="rounded-[1.25rem] border border-primary-foreground/10 bg-[hsl(268_22%_14%)] p-7">
              <div className="flex items-center gap-2 text-primary">
                <Phone className="h-5 w-5" strokeWidth={2.2} />
                <p className="font-display text-lg font-bold text-primary-foreground">
                  Call us anytime
                </p>
              </div>
              <p className="mt-4 text-primary-foreground/70">Customer support:</p>
              <a
                href={MAIN_PHONE_HREF}
                className="font-display mt-2 block text-xl font-extrabold text-primary underline-offset-8 hover:underline"
              >
                {MAIN_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-primary-foreground/10 bg-[hsl(var(--ink))] py-10 text-primary-foreground/70">
        <div className="mx-auto flex max-w-[72rem] flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-lg font-extrabold text-primary-foreground">
              {BRAND_NAME}
              <span className="text-primary">.</span>
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed">
              Independent comparison platform. Not affiliated with or endorsed by
              any internet service provider unless explicitly stated. Speeds and
              pricing vary by service area.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm md:items-end">
            <a href={MAIN_PHONE_HREF} className="hover:text-primary-foreground">
              {MAIN_PHONE}
            </a>
            <a href="#about" className="hover:text-primary-foreground">
              About
            </a>
            <a href="#plans" className="hover:text-primary-foreground">
              Plans
            </a>
            <Link to="/terms" className="hover:text-primary-foreground">
              Terms &amp; Conditions
            </Link>
            <Link to="/privacy" className="hover:text-primary-foreground">
              Privacy Policy
            </Link>
            <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-primary/30 bg-[hsl(var(--ink))] px-5 py-3 text-primary-foreground">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em]">
              Call now to check available plans in your area
            </p>
            <p className="mt-0.5 text-[0.7rem] text-primary-foreground/55">
              Independent comparison platform
            </p>
          </div>

          <CallButton
            href={MAIN_PHONE_HREF}
            className="bg-primary py-3 text-primary-foreground"
          >
            <Phone className="h-4 w-4" strokeWidth={2.4} />
            Call now: {MAIN_PHONE}
          </CallButton>
        </div>
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[hsl(var(--ink))]/70 p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Need help choosing a plan"
          onClick={() => setModalOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md rounded-[1.5rem] bg-card p-8 text-center shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex rounded-full border border-[hsl(var(--secondary))]/25 bg-[hsl(var(--secondary))]/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-[hsl(var(--secondary))]">
              Need help choosing a plan?
            </span>

            <h3 className="font-display mt-4 text-2xl font-extrabold leading-tight tracking-tight">
              Speak with a customer support representative
            </h3>

            <p className="mt-3 text-sm text-muted-foreground">
              Get clear answers about available internet service options and
              coverage for your location.
            </p>

            <CallButton
              href={MAIN_PHONE_HREF}
              className="mt-6 w-full bg-primary text-primary-foreground"
            >
              <Phone className="h-4 w-4" strokeWidth={2.4} /> Call {MAIN_PHONE}
            </CallButton>
          </motion.div>
        </div>
      )}
    </div>
  );
}
