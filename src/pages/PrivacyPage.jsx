import { BRAND_NAME, PRIVACY_SECTIONS } from '../data/siteContent';
import { LegalPageLayout } from '../components/LegalPageLayout';

export function PrivacyPage() {
  return (
    <LegalPageLayout
      metaTitle="Privacy Policy | Fiber Bridge Inc"
      metaDescription="Read the Privacy Policy for Fiber Bridge Inc, an independent comparison platform for residential internet, TV and home phone services."
      ogDescription="Privacy Policy for Fiber Bridge Inc, an independent comparison platform for residential internet, TV and home phone services."
      heading="Privacy Policy"
      intro={`${BRAND_NAME} is committed to protecting your privacy when you use our services.`}
      sections={PRIVACY_SECTIONS}
      contactSection={{
        heading: 'Contact Information',
        lead: 'If you have any questions about this Privacy Policy, please contact us:',
        showBrandName: false,
      }}
    />
  );
}
