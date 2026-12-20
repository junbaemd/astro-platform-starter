import { profileCopy } from "./profile";
import { SITE_URL, canonicalUrl, type Locale } from "./site";

export const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const HOSPITAL_ID = `${SITE_URL}/#wooridul-spine-hospital`;

export const SAME_AS = [
  "https://orcid.org/0000-0003-0042-7242",
  "https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko",
  "https://www.linkedin.com/in/junseok-bae-23aa7331/",
  "https://cheongdam.wooridul.co.kr/about/doctors?id=2",
  "https://www.youtube.com/@JunSpine",
  "https://blog.naver.com/junspine365",
] as const;

const SPRINGER_BOOKS = [
  {
    id: "book-ligament-reconstruction-for-spine",
    name: "Ligament Reconstruction for Spine",
    datePublished: "2026",
  },
  {
    id: "book-transforaminal-endoscopy-for-lumbar-spine",
    name: "Transforaminal Endoscopy for Lumbar Spine",
    datePublished: "2023",
  },
  {
    id: "book-endoscopic-procedures-on-the-spine-2e",
    name: "Endoscopic Procedures on the Spine, 2nd ed.",
    datePublished: "2023",
  },
  {
    id: "book-laser-spine-surgery",
    name: "Laser Spine Surgery",
    datePublished: "2021",
  },
  {
    id: "book-minimally-invasive-thoracic-spine-surgery",
    name: "Minimally Invasive Thoracic Spine Surgery",
    datePublished: "2020",
  },
] as const;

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
          ? "배준석 원장(Junseok Bae, MD)의 공식 학술·임상 소개 사이트. 서울 우리들병원 내시경·최소침습 척추신경외과."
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
              "명예원장, 서울 청담우리들병원",
              "국제팰로우십 공동디렉터, 우리들병원",
              "내시경·최소침습 척추신경외과 전문의",
            ]
          : [
              "Honorary President, Wooridul Spine Hospital (Cheongdam, Seoul)",
              "Co-Director, Wooridul MISS Fellowship Program",
              "Spine Surgeon, Endoscopic & Minimally Invasive Spine Specialist",
            ],
        url: pageUrl,
        image: `${SITE_URL}/images/profile.jpg`,
        description: isKo
          ? "배준석(Junseok Bae, MD)은 서울에서 요추·흉추·경추(전방 및 후방) 내시경 감압술, 최소침습 척추수술, SRS 기준 정렬 목표를 적용하는 성인 척추변형 수술을 주력 분야로 다루는 척추신경외과 전문의입니다. 2023년부터 서울 청담우리들병원 명예원장이며, 2017년부터 2023년까지 병원장을 역임했습니다. 2014년부터 우리들병원 국제팰로우십 공동디렉터이며, 2020년부터 Neurospine 편집위원이고 2026년 11월부터 European Spine Journal 내시경·최소침습 척추 분야 부편집위원입니다. ORCID 0000-0003-0042-7242."
          : "Dr. Junseok Bae (배준석) is a spine surgeon based in Seoul, Republic of Korea, specializing in endoscopic lumbar, thoracic, and cervical (anterior and posterior) decompression, minimally invasive spine surgery, and adult spinal deformity surgery with SRS-based alignment goals. He is Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul) since 2023 and served as President from 2017 to 2023. He is Co-Director of the Wooridul MISS Fellowship Program, Executive Editor of Neurospine, and Associate Editor of European Spine Journal (Endoscopy / Minimally Invasive Spine section, since November 2026). ORCID 0000-0003-0042-7242.",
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
            roleName: isKo ? "편집위원" : "Executive Editor",
            memberOf: {
              "@type": "Periodical",
              name: "Neurospine",
            },
          },
          {
            "@type": "OrganizationRole",
            roleName: isKo
              ? "부편집위원, 내시경·최소침습 척추"
              : "Associate Editor, Endoscopy / Minimally Invasive Spine section",
            startDate: "2026-11",
            memberOf: {
              "@type": "Periodical",
              name: "European Spine Journal",
            },
          },
        ],
        worksFor: { "@id": HOSPITAL_ID },
        award: [
          "Parviz Kambin Award (2022)",
          isKo
            ? "WSC 최우수 논문상 (제1회 World Spinoscopy Congress · 제25회 KOMISS 심포지엄, 2026)"
            : "WSC Best Paper Award (1st World Spinoscopy Congress & 25th KOMISS Symposium, 2026)",
          isKo
            ? "전내시경 척추수술 5,000례 이상 달성 기념 트로피 (joimax)"
            : "5,000+ Full Endoscopic Spine Surgeries Milestone Recognition (joimax)",
          "Shinbi Academic Award (KSNS, 2023)",
          "SMISS Best Paper Award (2016)",
          "Doctor of the Year, Wooridul Spine Hospital (2018, 2019, 2020, 2022)",
        ],
        subjectOf: [
          { "@id": `${SITE_URL}/#image-parviz-kambin-award-2022` },
          { "@id": `${SITE_URL}/#image-endoscopic-5000-cases-trophy` },
          { "@id": `${SITE_URL}/#image-wsc-best-paper-award-2026` },
        ],
        hasOccupation: [
          {
            "@type": "Occupation",
            name: isKo ? "척추신경외과 전문의" : "Spine Surgeon",
            occupationLocation: {
              "@type": "Country",
              name: "Republic of Korea",
            },
          },
          {
            "@type": "Role",
            roleName: isKo ? "명예원장" : "Honorary President",
            description: isKo
              ? "명예원장, 서울 청담우리들병원, 2023–. 전 병원장, 서울 청담우리들병원, 2017–2023."
              : "Honorary President, Wooridul Spine Hospital (Cheongdam, Seoul), 2023–. Former President, Wooridul Spine Hospital (Cheongdam, Seoul), 2017–2023.",
          },
          {
            "@type": "Role",
            roleName: isKo
              ? "국제팰로우십 공동디렉터"
              : "Co-Director, Wooridul MISS Fellowship Program",
            startDate: "2014",
            description: isKo
              ? "국제팰로우십 공동디렉터, 우리들병원, 2014–."
              : "Co-Director, Wooridul MISS Fellowship Program, 2014–.",
          },
        ],
        knowsAbout: isKo
          ? [
              "내시경 요추 추간판절제술",
              "내시경 요추 감압술",
              "내시경 흉추 감압술",
              "전방 내시경 경추 감압술",
              "후방 내시경 경추 감압술",
              "내비게이션 보조 흉추 내시경(TETD)",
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
        sameAs: [...SAME_AS],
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
          ? "단일문 또는 양방향 추간공 접근으로 흉추 척추관 또는 추간공 협착을 감압하며, 내비게이션(TETD)을 함께 쓰는 경우가 많습니다."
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
          ? "최소침습 전방 경부 통로를 통해 경추 추간판 탈출증 또는 추간공 협착을 감압합니다."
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
          ? "적응증에 해당하는 성인 척추변형에서 최소침습 또는 하이브리드 고정을 사용하며, SRS 기준 정렬 목표와 PJK/PJF 위험을 함께 계획합니다."
          : "Selected adult spinal deformity is treated with minimally invasive or hybrid constructs, planned against SRS-based alignment goals and PJK/PJF risk.",
        procedureType: isKo
          ? "최소침습 척추수술"
          : "Minimally invasive spine surgery",
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#image-parviz-kambin-award-2022`,
        url: `${SITE_URL}/images/parviz-kambin-award-2022.webp`,
        contentUrl: `${SITE_URL}/images/parviz-kambin-award-2022.webp`,
        encodingFormat: "image/webp",
        width: 1152,
        height: 864,
        name: isKo ? "파비즈 캄빈상 (2022)" : "Parviz Kambin Award (2022)",
        caption: isKo
          ? "내시경 척추수술 분야의 학술·교육적 공로를 인정받아 싱가포르 PASMISS 2022(ESPINEA·joimax®)에서 수상한 트로피와 상장입니다."
          : "Trophy and certificate from PASMISS 2022 / ESPINEA (Singapore), inaugurated and sponsored by joimax® in recognition of scientific and educational dedication to endoscopic spinal surgery.",
        representativeOfPage: false,
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#image-endoscopic-5000-cases-trophy`,
        url: `${SITE_URL}/images/endoscopic-5000-cases-trophy.webp`,
        contentUrl: `${SITE_URL}/images/endoscopic-5000-cases-trophy.webp`,
        encodingFormat: "image/webp",
        width: 1152,
        height: 864,
        name: isKo
          ? "내시경 척추수술 5,000례 이상 달성"
          : "5,000+ Full Endoscopic Spine Surgeries",
        caption: isKo
          ? "1,000례에 이어 5,000례 이상의 전내시경 척추수술 임상 성과를 기념해 joimax®에서 수여한 황금 내시경 트로피와 축하카드입니다."
          : "Golden endoscope milestone trophy and congratulatory card from joimax® recognizing over 5,000 full-endoscopic spine procedures (following the 1,000-case milestone).",
        representativeOfPage: false,
        about: { "@id": PERSON_ID },
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#image-wsc-best-paper-award-2026`,
        url: `${SITE_URL}/images/wsc-best-paper-award-2026.webp`,
        contentUrl: `${SITE_URL}/images/wsc-best-paper-award-2026.webp`,
        encodingFormat: "image/webp",
        width: 1152,
        height: 864,
        name: isKo ? "WSC 최우수 논문상 (2026)" : "WSC Best Paper Award (2026)",
        caption: isKo
          ? "2026년 11월 27–28일 인천 송도컨벤시아에서 열린 제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄에서 수상한 Best Paper Award 상장입니다."
          : "Certificate presented at the 1st World Spinoscopy Congress & 25th KOMISS Symposium (November 27–28, 2026, Songdo ConvensiA, Incheon, Korea).",
        representativeOfPage: false,
        about: { "@id": PERSON_ID },
      },
      ...SPRINGER_BOOKS.map((book) => ({
        "@type": "Book",
        "@id": `${SITE_URL}/#${book.id}`,
        name: book.name,
        datePublished: book.datePublished,
        inLanguage: "en",
        publisher: { "@type": "Organization", name: "Springer" },
        editor: { "@id": PERSON_ID },
      })),
      scholarlyArticle({
        id: "article-fetd-thoracotomy-2026",
        name: "Comparable outcomes for full-endoscopic thoracic discectomy and open thoracotomy for myelopathic thoracic disc herniations regardless of radiological severity",
        year: "2026",
        periodical: "Neurosurgical Focus",
        about: [
          "Full-endoscopic thoracic discectomy",
          "Open thoracotomy",
          "Myelopathic thoracic disc herniation",
        ],
      }),
      scholarlyArticle({
        id: "article-orphaned-innovation-2026",
        name: "The orphaned innovation: Cost, structural barriers, and global system shifts prompting reimbursement reform in endoscopic spine surgery—Insights from 1.2 million cases",
        year: "2026",
        periodical: "International Journal of Spine Surgery",
        about: [
          "Endoscopic spine surgery",
          "Reimbursement",
          "Health system barriers",
        ],
      }),
      scholarlyArticle({
        id: "article-opll-kyphosis-2025",
        name: "Long-term outcomes of multilevel anterior cervical osteotomy and posterior instrumentation for OPLL-induced myelopathy with cervical kyphosis",
        year: "2025",
        periodical: "Neurospine",
        about: [
          "OPLL",
          "Cervical kyphosis",
          "Anterior cervical osteotomy",
        ],
      }),
      scholarlyArticle({
        id: "article-fuse-or-not-2025",
        name: "To fuse or not to fuse: Surgical strategies for recurrent lumbar disc herniation from a 16-nation study",
        year: "2025",
        periodical: "Journal of Neurosurgery: Spine",
        about: [
          "Recurrent lumbar disc herniation",
          "Fusion",
          "Surgical strategy",
        ],
      }),
      scholarlyArticle({
        id: "article-tetd-cost-effectiveness-2025",
        name: "Transforaminal endoscopic thoracic discectomy is more cost-effective than microdiscectomy for symptomatic disc herniations",
        year: "2025",
        periodical: "Neurospine",
        about: [
          "Transforaminal endoscopic thoracic discectomy",
          "Microdiscectomy",
          "Cost-effectiveness",
        ],
      }),
      scholarlyArticle({
        id: "article-tsap-2025",
        name: "Technique and outcomes of trans-superior articular process approach for endoscopic thoracic discectomy",
        year: "2025",
        periodical: "Journal of Neurosurgery: Spine",
        about: [
          "Trans-superior articular process approach",
          "Endoscopic thoracic discectomy",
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
