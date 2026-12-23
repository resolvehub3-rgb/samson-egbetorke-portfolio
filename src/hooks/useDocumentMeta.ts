import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface DocumentMetaOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function useDocumentMeta({
  title,
  description,
  canonicalPath,
  structuredData,
}: DocumentMetaOptions): void {
  useEffect(() => {
    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    const origin = siteConfig.siteUrl || window.location.origin;
    const path = canonicalPath ?? window.location.pathname;
    const canonicalUrl = `${origin.replace(/\/$/, '')}${path}`;

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    upsertMeta('property', 'og:url', canonicalUrl);

    const existingJsonLd = document.getElementById('page-structured-data');
    if (existingJsonLd) existingJsonLd.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'page-structured-data';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const currentScript = document.getElementById('page-structured-data');
      if (currentScript && structuredData) {
        currentScript.remove();
      }
    };
  }, [title, description, canonicalPath, structuredData]);
}
