import { BRAND_NAME, TERMS_SECTIONS } from '../data/siteContent';
import { LegalPageLayout } from '../components/LegalPageLayout';

export function TermsPage() {
  return (
    <LegalPageLayout
      metaTitle="Terms & Conditions | Fiber Bridge Inc"
      metaDescription="Read the Terms and Conditions for Fiber Bridge Inc, an independent comparison platform for residential internet, TV and home phone services."
      ogDescription="Terms and Conditions for Fiber Bridge Inc, an independent comparison platform for residential internet, TV and home phone services."
      heading="Terms & Conditions"
      intro={
        <>
          Welcome to <strong className="text-foreground">{BRAND_NAME}</strong>. By
          accessing or using our website and services, you agree to comply with and
          be bound by the following Terms and Conditions. If you do not agree with
          these terms, please do not use our services.
        </>
      }
      sections={TERMS_SECTIONS}
      contactSection={{
        heading: '11. Contact Us',
        lead: 'If you have any questions regarding these Terms and Conditions, please contact us:',
        showBrandName: true,
      }}
    />
  );
}
