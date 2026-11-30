import { useEffect } from 'react';
import { SITE_URL } from '../data/siteContent';

function upsertHeadElement(tagName, selector, attributes) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tagName);
    document.head.appendChild(el);
  }
  Object.entries(attributes).forEach(([key, value]) => {
    el.setAttribute(key, value);
  });
}

function upsertMeta(selector, attributes) {
  upsertHeadElement('meta', selector, attributes);
}

/**
 * Updates document title, canonical URL, and Open Graph / Twitter metadata per route.
 */
export function PageMeta({ title, description, ogDescription, siteName }) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${window.location.pathname}`;
    upsertHeadElement('link', 'link[rel="canonical"]', {
      rel: 'canonical',
      href: canonicalUrl,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });

    if (title) {
      document.title = title;
      upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title });
      upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    }
    if (description) {
      upsertMeta('meta[name="description"]', { name: 'description', content: description });
    }
    const shareDescription = ogDescription || description;
    if (shareDescription) {
      upsertMeta('meta[property="og:description"]', {
        property: 'og:description',
        content: shareDescription,
      });
      upsertMeta('meta[name="twitter:description"]', {
        name: 'twitter:description',
        content: shareDescription,
      });
    }
    if (siteName) {
      upsertMeta('meta[property="og:site_name"]', {
        property: 'og:site_name',
        content: siteName,
      });
    }
  }, [title, description, ogDescription, siteName]);

  return null;
}
