export const SITE_URL = "https://junspine.com";
export const OG_IMAGE_PATH = "/og-image.png";
export const OG_IMAGE_URL = `${SITE_URL}${OG_IMAGE_PATH}`;

export type Locale = "en" | "ko";

export const localePath: Record<Locale, string> = {
  en: "/",
  ko: "/ko/",
};

export function canonicalUrl(locale: Locale): string {
  return `${SITE_URL}${localePath[locale]}`;
}

export function topicPath(locale: Locale, slug: string): string {
  return locale === "ko" ? `/ko/${slug}/` : `/${slug}/`;
}

export function topicCanonicalUrl(locale: Locale, slug: string): string {
  return `${SITE_URL}${topicPath(locale, slug)}`;
}
