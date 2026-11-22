import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { site } from "@/config/site";
import { useLanguage, useT } from "@/i18n";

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
  const { language } = useLanguage();
  const t = useT();
  const { pathname } = useLocation();
  const productTitle = title?.match(/^(.+) — Model (.+)$/);
  const translatedTitle = productTitle
    ? `${t(productTitle[1])} — ${t("Model")} ${productTitle[2]}`
    : title ? t(title) : t("Furqan Electric — Solar Inverters, VFD Drives & Electrical Products");
  const translatedDescription = t(description);
  const pageTitle = title ? `${translatedTitle} | ${site.shortName}` : translatedTitle;
  const url = `${site.url}${path ?? pathname}`;
  const absoluteImage = image.startsWith("http") ? image : `${site.url}${image}`;

  useEffect(() => {
    document.title = pageTitle;
    upsertMeta("name", "description", translatedDescription);
    upsertMeta(
      "name",
      "robots",
      noIndex ? "noindex,nofollow" : "index,follow,max-image-preview:large",
    );
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", site.legalName);
    upsertMeta("property", "og:title", pageTitle);
    upsertMeta("property", "og:description", translatedDescription);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("property", "og:locale", language === "ur" ? "ur_PK" : "en_PK");
    upsertMeta("property", "og:locale:alternate", language === "ur" ? "en_PK" : "ur_PK");
    let languageMeta = document.head.querySelector<HTMLMetaElement>('meta[name="content-language"]');
    if (!languageMeta) { languageMeta = document.createElement("meta"); languageMeta.name = "content-language"; document.head.appendChild(languageMeta); }
    languageMeta.content = language === "ur" ? "ur-PK" : "en-PK";
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", pageTitle);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", absoluteImage);
    upsertLink("canonical", url);
  }, [pageTitle, translatedDescription, noIndex, type, url, absoluteImage, language]);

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
