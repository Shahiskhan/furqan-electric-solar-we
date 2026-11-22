import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/config/site";

interface SeoProps {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

/**
 * Page-level SEO: sets title, description, canonical, Open Graph and Twitter
 * tags imperatively on route change (no extra runtime dependency required).
 */
export function Seo({
  title,
  description = site.description,
  path,
  image = "/images/og-cover.svg",
  type = "website",
  noIndex = false,
}: SeoProps) {
  const { pathname } = useLocation();
  const pageTitle = title
    ? `${title} | ${site.shortName}`
    : `${site.shortName} — Solar Inverters, VFD Drives & Electrical Products`;
  const url = `${site.url}${path ?? pathname}`;
  const absoluteImage = image.startsWith("http") ? image : `${site.url}${image}`;

  useEffect(() => {
    document.title = pageTitle;
    upsertMeta("name", "description", description);
    upsertMeta(
      "name",
      "robots",
      noIndex ? "noindex,nofollow" : "index,follow,max-image-preview:large",
    );
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", site.legalName);
    upsertMeta("property", "og:title", pageTitle);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("property", "og:locale", "en_PK");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", pageTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absoluteImage);
    upsertLink("canonical", url);
  }, [pageTitle, description, noIndex, type, url, absoluteImage]);

  return null;
}

/** Scrolls to the top on route change (unless a hash target is present). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
}
