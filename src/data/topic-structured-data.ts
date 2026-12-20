import { PERSON_ID } from "./structured-data";
import { SITE_URL, topicCanonicalUrl, type Locale } from "./site";
import type { TopicCopy } from "./topics";

const WEBSITE_ID = `${SITE_URL}/#website`;

export function getTopicJsonLd(copy: TopicCopy) {
  const pageUrl = topicCanonicalUrl(copy.locale, copy.slug);
  const webpageId = `${pageUrl}#webpage`;
  const faqId = `${pageUrl}#faq`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const homeUrl = copy.locale === "ko" ? `${SITE_URL}/ko/` : `${SITE_URL}/`;
  const isKo = copy.locale === "ko";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Physician", "Person"],
        "@id": PERSON_ID,
        name: "Junseok Bae, MD",
        alternateName: ["배준석", "배준석 원장"],
        url: `${SITE_URL}/`,
      },
      {
        "@type": "MedicalWebPage",
        "@id": webpageId,
        url: pageUrl,
        name: copy.pageTitle,
        description: copy.pageDescription,
        inLanguage: copy.locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: copy.procedures.map((procedure) => ({
          "@id": `${SITE_URL}/#${procedure.id}`,
        })),
        author: { "@id": PERSON_ID },
        reviewedBy: { "@id": PERSON_ID },
        breadcrumb: { "@id": breadcrumbId },
      },
      ...copy.procedures.map((procedure) => ({
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#${procedure.id}`,
        name: procedure.name,
        bodyLocation: procedure.bodyLocation,
        howPerformed: procedure.howPerformed,
        procedureType: procedure.procedureType,
      })),
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${pageUrl}#faq`,
        inLanguage: copy.locale,
        isPartOf: { "@id": webpageId },
        mainEntity: copy.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isKo ? "홈" : "Home",
            item: homeUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: copy.breadcrumbCurrent,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}

export function topicLocaleUrls(slug: TopicCopy["slug"], locale: Locale) {
  return {
    canonical: topicCanonicalUrl(locale, slug),
    enUrl: topicCanonicalUrl("en", slug),
    koUrl: topicCanonicalUrl("ko", slug),
  };
}
