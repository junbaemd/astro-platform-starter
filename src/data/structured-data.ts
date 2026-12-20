import { profileCopy } from "./profile";
import { SITE_URL, canonicalUrl, type Locale } from "./site";

const PERSON_ID = `${SITE_URL}/#junseok-bae`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const HOSPITAL_ID = `${SITE_URL}/#wooridul-spine-hospital`;

const personRef = {
  "@id": PERSON_ID,
  "@type": ["Physician", "Person"],
  name: "Junseok Bae, MD",
};

function pageIds(locale: Locale) {
  const pageUrl = canonicalUrl(locale);
  return {
    pageUrl,
    profileId: `${pageUrl}#profile`,
    faqId: `${pageUrl}#faq`,
  };
}

export function getJsonLd(locale: Locale) {
  const copy = profileCopy[locale];
  const { pageUrl, profileId, faqId } = pageIds(locale);
  const isKo = locale === "ko";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: "Junseok Bae, MD",
        alternateName: ["junspine.com", "배준석", "배준석 원장"],
        description: isKo
          ? "배준석 원장(Junseok Bae, MD)의 공식 학술·임상 소개 사이트. 서울 우리들병원 내시경·최소침습 척추외과."
          : "Official academic and clinical profile of Junseok Bae, MD (배준석), endoscopic and minimally invasive spine surgeon at Wooridul Spine Hospital, Seoul.",
        inLanguage: ["en", "ko"],
        publisher: { "@id": PERSON_ID },
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ProfilePage",
        "@id": profileId,
        url: pageUrl,
        name: copy.pageTitle,
        description: copy.pageDescription,
        inLanguage: locale,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": PERSON_ID },
        mainEntity: { "@id": PERSON_ID },
      },
      {
        "@type": ["Physician", "Person"],
        "@id": PERSON_ID,
        name: "Junseok Bae, MD",
        alternateName: ["Junseok Bae", "Bae Junseok", "Jun Bae", "배준석", "배준석 원장"],
        givenName: "Junseok",
        familyName: "Bae",
        additionalName: "배준석",
        honorificSuffix: "MD, PhD",
        jobTitle: isKo
          ? [
              "우리들병원 명예원장",
              "우리들병원 연구소장",
              "내시경·최소침습 척추외과 전문의",
            ]
          : [
              "Honorary President, Wooridul Spine Hospital, Seoul",
              "Director of the Research Center, Wooridul Spine Hospital, Seoul",
              "Spine Surgeon, Endoscopic & Minimally Invasive Spine Specialist",
            ],
        url: pageUrl,
        image: `${SITE_URL}/images/profile.jpg`,
        description: isKo
          ? "배준석 원장(Junseok Bae, MD)은 서울에서 요추·흉추·경추(전방 및 후방) 내시경 감압술, 최소침습 척추수술, SRS 기준 정렬 목표를 적용하는 성인 척추변형 수술을 하는 척추외과 의사입니다. 우리들병원 명예원장 겸 연구소장이며, 2017년부터 7년간 우리들병원 병원장을 지냈습니다. Neurospine 편집장이며 2026년 11월부터 European Spine Journal 내시경·최소침습 척추 분야 부편집장입니다."
          : "Dr. Junseok Bae (배준석) is a spine surgeon based in Seoul, Republic of Korea, specializing in endoscopic lumbar, thoracic, and cervical (anterior and posterior) decompression, minimally invasive spine surgery, and adult spinal deformity surgery with SRS-based alignment goals. He is Honorary President and Director of the Research Center at Wooridul Spine Hospital, Seoul, and previously served as President of Wooridul Spine Hospital, Seoul for 7 years starting in 2017. He is Executive Editor of Neurospine and Associate Editor of European Spine Journal (Endoscopy / Minimally Invasive Spine section, since November 2026).",
        nationality: "Republic of Korea",
        knowsLanguage: ["ko", "en"],
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "ORCID",
            value: "0000-0003-0042-7242",
            url: "https://orcid.org/0000-0003-0042-7242",
          },
        ],
        medicalSpecialty: [
          {
            "@type": "MedicalSpecialty",
            name: isKo ? "내시경 척추수술" : "Endoscopic spine surgery",
          },
          {
            "@type": "MedicalSpecialty",
            name: isKo ? "최소침습 척추수술" : "Minimally invasive spine surgery",
          },
          {
            "@type": "MedicalSpecialty",
            name: isKo ? "성인 척추변형 수술" : "Adult spinal deformity surgery",
          },
        ],
        hospitalAffiliation: { "@id": HOSPITAL_ID },
        affiliation: [
          { "@id": HOSPITAL_ID },
          {
            "@type": "MedicalOrganization",
            name: isKo ? "청담우리들병원" : "Cheongdam Wooridul Spine Hospital",
            url: "https://www.wooridul.com",
            address: {
              "@type": "PostalAddress",
              addressCountry: "KR",
              addressLocality: "Seoul",
              streetAddress: "Cheongdam-dong, Gangnam-gu",
            },
          },
        ],
        memberOf: [
          {
            "@type": "Organization",
            name: "SRS (Scoliosis Research Society)",
          },
          {
            "@type": "Organization",
            name: "KOMISS (Korean Minimally Invasive Spine Surgery Society)",
          },
          {
            "@type": "Organization",
            name: "KOSESS (Korean Society of Endoscopic Spine Surgery)",
          },
          {
            "@type": "Organization",
            name: "SMISS Asia-Pacific",
          },
          {
            "@type": "Organization",
            name: "ESPINEA",
          },
          {
            "@type": "Organization",
            name: "NSpine",
          },
          {
            "@type": "OrganizationRole",
            roleName: isKo ? "편집장" : "Executive Editor",
            memberOf: {
              "@type": "Periodical",
              name: "Neurospine",
            },
          },
          {
            "@type": "OrganizationRole",
            roleName: isKo
              ? "부편집장, 내시경·최소침습 척추"
              : "Associate Editor, Endoscopy / Minimally Invasive Spine section",
            startDate: "2026-11",
            memberOf: {
              "@type": "Periodical",
              name: "European Spine Journal",
            },
          },
        ],
        worksFor: { "@id": HOSPITAL_ID },
        award: ["Parviz Kambin Award (2022)"],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: isKo ? "척추외과 의사" : "Spine Surgeon",
            occupationLocation: {
              "@type": "Country",
              name: "Republic of Korea",
            },
          },
          {
            "@type": "Role",
            roleName: isKo ? "명예원장" : "Honorary President",
            description: isKo
              ? "우리들병원 명예원장. 2017년부터 7년간 우리들병원 병원장."
              : "Honorary President (명예원장) of Wooridul Spine Hospital, Seoul. Served as President (병원장) of Wooridul Spine Hospital, Seoul for 7 years starting in 2017.",
          },
          {
            "@type": "Role",
            roleName: isKo ? "연구소장" : "Director of the Research Center",
            description: isKo
              ? "우리들병원 연구소장."
              : "Director of the Research Center, Wooridul Spine Hospital, Seoul.",
          },
        ],
        knowsAbout: isKo
          ? [
              "내시경 요추 추간판절제술",
              "내시경 요추 감압술",
              "내시경 흉추 감압술",
              "전방 내시경 경추 감압술",
              "후방 내시경 경추 감압술",
              "항법 보조 흉추 내시경(TETD)",
              "최소침습 척추수술",
              "성인 척추변형 수술",
              "시상면 균형과 정렬 목표",
              "근위부 이행부 후만(PJK)과 근위부 이행부 실패(PJF)",
              "척추수술 기계학습 위험 예측",
              "내시경 척추수술의 경제성",
            ]
          : [
              "Endoscopic lumbar discectomy",
              "Endoscopic lumbar decompression",
              "Endoscopic thoracic decompression",
              "Anterior endoscopic cervical decompression",
              "Posterior endoscopic cervical decompression",
              "Thoracic endoscopy with navigation (TETD)",
              "Minimally invasive spine surgery",
              "Adult spinal deformity surgery",
              "Sagittal balance and alignment goals",
              "Proximal junctional kyphosis (PJK) and proximal junctional failure (PJF)",
              "Machine learning risk prediction in spine surgery",
              "Economics of endoscopic spine surgery",
            ],
        sameAs: [
          "https://orcid.org/0000-0003-0042-7242",
          "https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko",
          "https://www.linkedin.com/in/junseok-bae-23aa7331/",
        ],
        mainEntityOfPage: { "@id": profileId },
      },
      {
        "@type": ["MedicalOrganization", "Hospital"],
        "@id": HOSPITAL_ID,
        name: isKo ? "우리들병원" : "Wooridul Spine Hospital",
        alternateName: isKo
          ? "청담우리들병원"
          : "Cheongdam Wooridul Spine Hospital",
        url: "https://www.wooridul.com",
        address: {
          "@type": "PostalAddress",
          addressCountry: "KR",
          addressLocality: "Seoul",
          streetAddress: "Cheongdam-dong, Gangnam-gu",
        },
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#procedure-endoscopic-lumbar-discectomy`,
        name: isKo ? "내시경 요추 추간판절제술" : "Endoscopic Lumbar Discectomy",
        bodyLocation: isKo ? "요추" : "Lumbar spine",
        howPerformed: isKo
          ? "작은 통로를 통해 탈출된 요추 추간판을 제거하는 최소침습 내시경 수술이며, 보통 추간공 또는 추궁간 접근을 사용합니다."
          : "Minimally invasive endoscopic removal of herniated lumbar disc material via small portals, usually through a transforaminal or interlaminar approach.",
        procedureType: isKo ? "내시경 척추수술" : "Endoscopic spine surgery",
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#procedure-endoscopic-thoracic-decompression`,
        name: isKo ? "내시경 흉추 감압술" : "Endoscopic Thoracic Decompression",
        bodyLocation: isKo ? "흉추" : "Thoracic spine",
        howPerformed: isKo
          ? "단일문 또는 양방향 추간공 접근으로 흉추 척추관 또는 추간공 협착을 감압하며, 항법 장치(TETD)를 함께 쓰는 경우가 많습니다."
          : "Endoscopic decompression of thoracic spinal canal or foraminal stenosis using uniportal or biportal transforaminal approaches, often with navigation (TETD).",
        procedureType: isKo ? "내시경 척추수술" : "Endoscopic spine surgery",
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#procedure-anterior-endoscopic-cervical-decompression`,
        name: isKo
          ? "전방 내시경 경추 감압술"
          : "Anterior Endoscopic Cervical Decompression",
        bodyLocation: isKo ? "경추" : "Cervical spine",
        howPerformed: isKo
          ? "최소침습 전방 경부 통로를 통해 경추 추간판 탈출 또는 추간공 협착을 감압합니다."
          : "Anterior endoscopic decompression of cervical disc herniation or foraminal stenosis through minimally invasive anterior neck portals.",
        procedureType: isKo
          ? "내시경 경추 수술"
          : "Endoscopic cervical spine surgery",
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#procedure-posterior-endoscopic-cervical-decompression`,
        name: isKo
          ? "후방 내시경 경추 감압술"
          : "Posterior Endoscopic Cervical Decompression",
        bodyLocation: isKo ? "경추" : "Cervical spine",
        howPerformed: isKo
          ? "최소침습 후방 접근으로 후방 내시경 경추 추간공 확장술 또는 척추관 감압을 시행해 신경근 압박을 줄입니다."
          : "Posterior endoscopic cervical foraminotomy or canal decompression using a minimally invasive posterior approach to relieve nerve root compression.",
        procedureType: isKo
          ? "내시경 경추 수술"
          : "Endoscopic cervical spine surgery",
      },
      {
        "@type": "MedicalProcedure",
        "@id": `${SITE_URL}/#procedure-mis-hybrid-asd`,
        name: isKo
          ? "최소침습·하이브리드 성인 척추변형 수술"
          : "Minimally Invasive and Hybrid Adult Spinal Deformity Surgery",
        bodyLocation: isKo ? "흉요추" : "Thoracolumbar spine",
        howPerformed: isKo
          ? "선택된 성인 척추변형에서 최소침습 또는 하이브리드 고정을 사용하며, SRS 기준 정렬 목표와 PJK/PJF 위험을 함께 계획합니다."
          : "Selected adult spinal deformity is treated with minimally invasive or hybrid constructs, planned against SRS-based alignment goals and PJK/PJF risk.",
        procedureType: isKo
          ? "최소침습 척추수술"
          : "Minimally invasive spine surgery",
      },
      scholarlyArticle({
        id: "article-petd-upper-midthoracic-2019",
        name: "Percutaneous Endoscopic Thoracic Discectomy in the Upper and Midthoracic Spine: A Technical Note",
        year: "2019",
        periodical: "Neurospine",
        about: [
          "Percutaneous endoscopic thoracic discectomy",
          "Upper thoracic spine",
          "Midthoracic spine",
          "Thoracic disc herniation",
          "Endoscopic spine surgery",
        ],
      }),
      scholarlyArticle({
        id: "article-tetd-foraminoplasty-2020",
        name: "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
        year: "2020",
        periodical: "Journal of Spine Surgery",
        about: [
          "Transforaminal endoscopic thoracic discectomy",
          "Foraminoplasty",
          "Thoracic disc herniation",
          "Minimally invasive surgery",
        ],
      }),
      scholarlyArticle({
        id: "article-ptelif-2017",
        name: "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
        year: "2017",
        periodical: "BioMed Research International",
        about: [
          "Percutaneous transforaminal endoscopic lumbar interbody fusion",
          "Lumbar fusion",
          "Degenerative lumbar disease",
          "Long-term clinical and radiological outcomes",
        ],
      }),
      scholarlyArticle({
        id: "article-miss-asd-2018",
        name: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
        year: "2018",
        periodical: "Neurospine",
        about: [
          "Adult spinal deformity",
          "Minimally invasive spine surgery",
          "Hybrid and staged constructs",
          "Radiographic alignment",
        ],
      }),
      scholarlyArticle({
        id: "article-acf-vs-pcf-2019",
        name: "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
        year: "2019",
        periodical: "Spine",
        about: [
          "Anterior cervical foraminotomy",
          "Posterior cervical foraminotomy",
          "Cervical radiculopathy",
          "Motion-preserving cervical surgery",
        ],
      }),
      {
        "@type": "ScholarlyArticle",
        "@id": `${SITE_URL}/#article-pjk-calculator-2023`,
        name: "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
        author: [{ "@type": "Person", name: "Chang-Hyun Lee" }, personRef],
        datePublished: "2023",
        isPartOf: { "@type": "Periodical", name: "Neurospine" },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "DOI",
          value: "10.14245/ns.2342434.217",
        },
        sameAs: [
          "https://doi.org/10.14245/ns.2342434.217",
          "https://pubmed.ncbi.nlm.nih.gov/38171294/",
        ],
        about: [
          "Adult spinal deformity",
          "Proximal junctional kyphosis",
          "PJK",
          "PJF risk",
          "Machine learning",
          "Random forest",
          "Risk prediction calculator",
          "SRS alignment targets",
        ],
      },
      scholarlyArticle({
        id: "article-tetd-cost-effectiveness-2025",
        name: "Transforaminal Endoscopic Thoracic Discectomy Is More Cost-Effective Than Microdiscectomy for Symptomatic Disc Herniations",
        year: "2025",
        periodical: "Neurospine",
        about: [
          "Transforaminal endoscopic thoracic discectomy",
          "Microdiscectomy",
          "Thoracic disc herniation",
          "Cost-effectiveness",
          "Endoscopic spine surgery",
        ],
      }),
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: `${pageUrl}#faq`,
        inLanguage: locale,
        isPartOf: { "@id": profileId },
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
        "@type": "SiteNavigationElement",
        name: copy.nav.map((item) => item.label),
        url: copy.nav.map((item) => `${pageUrl}${item.href}`),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: isKo ? "홈" : "Home",
            item: pageUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: isKo ? "전문 분야" : "Specialties",
            item: `${pageUrl}#specialties`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: isKo ? "자주 묻는 질문" : "FAQ",
            item: `${pageUrl}#faq`,
          },
        ],
      },
    ],
  };
}

function scholarlyArticle(input: {
  id: string;
  name: string;
  year: string;
  periodical: string;
  about: string[];
}) {
  return {
    "@type": "ScholarlyArticle",
    "@id": `${SITE_URL}/#${input.id}`,
    name: input.name,
    author: [personRef],
    datePublished: input.year,
    isPartOf: { "@type": "Periodical", name: input.periodical },
    about: input.about,
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
