import type { Locale } from "./site";
import { topicPath } from "./site";

export type TopicSlug =
  | "endoscopic-cervical-spine-surgery"
  | "endoscopic-thoracic-spine-surgery"
  | "endoscopic-lumbar-spine-surgery"
  | "adult-spinal-deformity-surgery";

export type TopicFaq = {
  question: string;
  answer: string;
};

export type TopicCitation = {
  title: string;
  meta: string;
};

export type TopicProcedure = {
  id: string;
  name: string;
  bodyLocation: string;
  howPerformed: string;
  procedureType: string;
};

export type TopicCopy = {
  slug: TopicSlug;
  locale: Locale;
  htmlLang: string;
  ogLocale: string;
  pageTitle: string;
  pageDescription: string;
  skipToContent: string;
  brandName: string;
  brandRole: string;
  navAria: string;
  languageAria: string;
  homeLabel: string;
  homeHref: string;
  languageSwitchEnHref: string;
  languageSwitchKoHref: string;
  breadcrumbAria: string;
  breadcrumbHome: string;
  breadcrumbCurrent: string;
  eyebrow: string;
  heading: string;
  headingAlt: string;
  lead: string;
  overviewTitle: string;
  overview: string[];
  scopeTitle: string;
  scope: string[];
  principlesTitle: string;
  principles: string[];
  focusTitle: string;
  focus: string[];
  citationsTitle: string;
  citations: TopicCitation[];
  faqTitle: string;
  faqDisclaimer: string;
  faqs: TopicFaq[];
  relatedTitle: string;
  related: { href: string; label: string }[];
  footerNote: string;
  footerContact: string;
  procedures: TopicProcedure[];
};

export const TOPIC_SLUGS: TopicSlug[] = [
  "endoscopic-cervical-spine-surgery",
  "endoscopic-thoracic-spine-surgery",
  "endoscopic-lumbar-spine-surgery",
  "adult-spinal-deformity-surgery",
];

const relatedEn: Record<TopicSlug, { href: string; label: string }[]> = {
  "endoscopic-cervical-spine-surgery": [
    {
      href: "/endoscopic-thoracic-spine-surgery/",
      label: "Endoscopic thoracic spine surgery",
    },
    {
      href: "/endoscopic-lumbar-spine-surgery/",
      label: "Endoscopic lumbar spine surgery",
    },
    {
      href: "/adult-spinal-deformity-surgery/",
      label: "Adult spinal deformity surgery",
    },
  ],
  "endoscopic-thoracic-spine-surgery": [
    {
      href: "/endoscopic-cervical-spine-surgery/",
      label: "Endoscopic cervical spine surgery",
    },
    {
      href: "/endoscopic-lumbar-spine-surgery/",
      label: "Endoscopic lumbar spine surgery",
    },
    {
      href: "/adult-spinal-deformity-surgery/",
      label: "Adult spinal deformity surgery",
    },
  ],
  "endoscopic-lumbar-spine-surgery": [
    {
      href: "/endoscopic-cervical-spine-surgery/",
      label: "Endoscopic cervical spine surgery",
    },
    {
      href: "/endoscopic-thoracic-spine-surgery/",
      label: "Endoscopic thoracic spine surgery",
    },
    {
      href: "/adult-spinal-deformity-surgery/",
      label: "Adult spinal deformity surgery",
    },
  ],
  "adult-spinal-deformity-surgery": [
    {
      href: "/endoscopic-cervical-spine-surgery/",
      label: "Endoscopic cervical spine surgery",
    },
    {
      href: "/endoscopic-thoracic-spine-surgery/",
      label: "Endoscopic thoracic spine surgery",
    },
    {
      href: "/endoscopic-lumbar-spine-surgery/",
      label: "Endoscopic lumbar spine surgery",
    },
  ],
};

const relatedKo: Record<TopicSlug, { href: string; label: string }[]> = {
  "endoscopic-cervical-spine-surgery": [
    {
      href: "/ko/endoscopic-thoracic-spine-surgery/",
      label: "내시경 흉추 수술",
    },
    {
      href: "/ko/endoscopic-lumbar-spine-surgery/",
      label: "내시경 요추 수술",
    },
    {
      href: "/ko/adult-spinal-deformity-surgery/",
      label: "성인 척추변형 수술",
    },
  ],
  "endoscopic-thoracic-spine-surgery": [
    {
      href: "/ko/endoscopic-cervical-spine-surgery/",
      label: "내시경 경추 수술",
    },
    {
      href: "/ko/endoscopic-lumbar-spine-surgery/",
      label: "내시경 요추 수술",
    },
    {
      href: "/ko/adult-spinal-deformity-surgery/",
      label: "성인 척추변형 수술",
    },
  ],
  "endoscopic-lumbar-spine-surgery": [
    {
      href: "/ko/endoscopic-cervical-spine-surgery/",
      label: "내시경 경추 수술",
    },
    {
      href: "/ko/endoscopic-thoracic-spine-surgery/",
      label: "내시경 흉추 수술",
    },
    {
      href: "/ko/adult-spinal-deformity-surgery/",
      label: "성인 척추변형 수술",
    },
  ],
  "adult-spinal-deformity-surgery": [
    {
      href: "/ko/endoscopic-cervical-spine-surgery/",
      label: "내시경 경추 수술",
    },
    {
      href: "/ko/endoscopic-thoracic-spine-surgery/",
      label: "내시경 흉추 수술",
    },
    {
      href: "/ko/endoscopic-lumbar-spine-surgery/",
      label: "내시경 요추 수술",
    },
  ],
};

function shared(locale: Locale, slug: TopicSlug) {
  const isKo = locale === "ko";
  return {
    slug,
    locale,
    htmlLang: locale,
    ogLocale: isKo ? "ko_KR" : "en_US",
    skipToContent: isKo ? "본문으로 건너뛰기" : "Skip to content",
    brandName: isKo ? "배준석 원장" : "Junseok Bae, MD",
    brandRole: isKo ? "내시경 척추수술" : "Endoscopic spine surgery",
    navAria: isKo ? "주요 메뉴" : "Primary",
    languageAria: isKo ? "언어" : "Language",
    homeLabel: isKo ? "홈" : "Home",
    homeHref: isKo ? "/ko/" : "/",
    languageSwitchEnHref: topicPath("en", slug),
    languageSwitchKoHref: topicPath("ko", slug),
    breadcrumbAria: isKo ? "현재 위치" : "Breadcrumb",
    breadcrumbHome: isKo ? "홈" : "Home",
    relatedTitle: isKo ? "다른 전문 분야" : "Related clinical topics",
    related: isKo ? relatedKo[slug] : relatedEn[slug],
    footerNote: isKo
      ? "배준석 원장(Junseok Bae, MD)의 공식 학술·임상 소개 페이지입니다. 서울."
      : "Official academic and clinical profile of Junseok Bae, MD (배준석). Based in Seoul, Republic of Korea.",
    footerContact: isKo
      ? "학술 협력이나 초청은 병원 또는 학회 등 공식 경로로 받습니다."
      : "For academic collaboration or invitations, contact through professional channels such as the hospital or society network.",
    faqDisclaimer: isKo
      ? "임상 관련 답변은 일반적인 의학 정보이며, 대면 진료나 개인별 의학적 판단을 대체하지 않습니다."
      : "Clinical answers are general information and do not replace an in-person consultation or individualized medical advice.",
  };
}

export const topicCopy: Record<Locale, Record<TopicSlug, TopicCopy>> = {
  en: {
    "endoscopic-cervical-spine-surgery": {
      ...shared("en", "endoscopic-cervical-spine-surgery"),
      pageTitle:
        "Endoscopic Cervical Spine Surgery (AECD & PECD) | Junseok Bae, MD",
      pageDescription:
        "Anterior and posterior endoscopic cervical decompression (AECD and PECD) with Dr. Junseok Bae, Honorary President of Wooridul Spine Hospital, Seoul.",
      breadcrumbCurrent: "Endoscopic cervical spine surgery",
      eyebrow: "Clinical topic · Cervical spine",
      heading: "Endoscopic cervical spine surgery",
      headingAlt: "Anterior and posterior endoscopic cervical decompression",
      lead: "Endoscopic cervical spine surgery uses anterior endoscopic cervical decompression (AECD) or posterior endoscopic cervical decompression (PECD) to treat selected disc and foraminal compression while aiming to preserve motion.",
      overviewTitle: "What this procedure covers",
      overview: [
        "AECD decompresses cervical disc herniation or foraminal stenosis through minimally invasive anterior neck portals. PECD uses a minimally invasive posterior approach for cervical foraminotomy or canal decompression to relieve nerve-root compression.",
        "The approach is chosen from the location of compression, cervical alignment, and whether motion preservation is appropriate. Anterior work is used when disc or foraminal pathology is suited to an anterior corridor. Posterior endoscopic foraminotomy is used for lateral or foraminal stenosis when alignment is preserved and anterior central compression is limited.",
      ],
      scopeTitle: "Typical clinical scope",
      scope: [
        "Cervical disc herniation or foraminal stenosis causing radiculopathy that persists despite conservative treatment, when pathology is localized and there is no significant instability or deformity.",
        "Motion-preserving anterior cervical foraminotomy and selective disc and foraminal decompression.",
        "Posterior endoscopic cervical foraminotomy and decompression for selected radiculopathy.",
        "Marked instability, deformity requiring realignment, infection, or pathology that endoscopy cannot adequately decompress are outside this endoscopic scope.",
      ],
      principlesTitle: "Minimally invasive principles",
      principles: [
        "Work through small portals rather than a wide open exposure.",
        "Remove the compressive disc or foraminal pathology while preserving native motion segments when fusion is not required.",
        "Match the corridor—anterior or posterior—to the site of compression rather than applying one approach to every cervical case.",
      ],
      focusTitle: "Academic and clinical focus",
      focus: [
        "Dr. Junseok Bae (배준석) specializes in anterior and posterior endoscopic cervical decompression at Wooridul Spine Hospital (Cheongdam, Seoul). He is Honorary President of that hospital since 2023 and served as President from 2017 to 2023.",
        "He is Co-Director of the Wooridul MISS Fellowship Program, Executive Editor of Neurospine, and Associate Editor of European Spine Journal for the Endoscopy / Minimally Invasive Spine section since November 2026. He contributed textbook material on anterior endoscopic cervical discectomy and endoscopic approaches to the cervical spine in Benzel's Spine Surgery, 5th edition, and edited Springer textbooks including Endoscopic Procedures on the Spine, 2nd edition.",
      ],
      citationsTitle: "Verified publications and textbooks",
      citations: [
        {
          title:
            "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
          meta: "Spine, 2019",
        },
        {
          title:
            "Long-term outcomes of multilevel anterior cervical osteotomy and posterior instrumentation for OPLL-induced myelopathy with cervical kyphosis",
          meta: "Neurospine, 2025",
        },
        {
          title: "Endoscopic Procedures on the Spine, 2nd ed.",
          meta: "Springer, 2023 · edited textbook",
        },
        {
          title: "Benzel's Spine Surgery, 5th edition",
          meta: "Chapter contribution on anterior endoscopic cervical approaches",
        },
      ],
      faqTitle: "Questions about endoscopic cervical surgery",
      faqs: [
        {
          question:
            "What is the difference between AECD and PECD?",
          answer:
            "AECD is anterior endoscopic cervical decompression through minimally invasive anterior neck portals for selected disc herniation or foraminal stenosis. PECD is posterior endoscopic cervical foraminotomy or canal decompression through a minimally invasive posterior approach to relieve nerve-root compression.",
        },
        {
          question:
            "Who is typically considered for anterior endoscopic cervical decompression?",
          answer:
            "Typical candidates have cervical disc herniation or foraminal stenosis causing radiculopathy that persists despite conservative treatment, with pathology localized to a single or limited number of levels and without significant instability or deformity.",
        },
        {
          question:
            "When is posterior endoscopic cervical foraminotomy preferred?",
          answer:
            "Posterior endoscopic cervical foraminotomy is often preferred for lateral or foraminal stenosis when cervical alignment is preserved, motion preservation is desired, and anterior pathology such as central disc herniation is limited.",
        },
        {
          question:
            "Does endoscopic cervical surgery aim to preserve motion?",
          answer:
            "Yes. In appropriately selected patients, endoscopic cervical decompression focuses on removing the compressive pathology while preserving native motion segments, rather than performing fusion.",
        },
        {
          question:
            "Where can Dr. Junseok Bae’s cervical endoscopy work be verified?",
          answer:
            "His cervical work is documented in the 2019 Spine comparison of anterior and posterior cervical foraminotomy, the 2025 Neurospine paper on multilevel anterior cervical osteotomy for OPLL with kyphosis, Benzel's Spine Surgery chapter contributions, and the edited Springer textbook Endoscopic Procedures on the Spine, 2nd edition.",
        },
      ],
      procedures: [
        {
          id: "procedure-anterior-endoscopic-cervical-decompression",
          name: "Anterior Endoscopic Cervical Decompression",
          bodyLocation: "Cervical spine",
          howPerformed:
            "Anterior endoscopic decompression of cervical disc herniation or foraminal stenosis through minimally invasive anterior neck portals.",
          procedureType: "Endoscopic cervical spine surgery",
        },
        {
          id: "procedure-posterior-endoscopic-cervical-decompression",
          name: "Posterior Endoscopic Cervical Decompression",
          bodyLocation: "Cervical spine",
          howPerformed:
            "Posterior endoscopic cervical foraminotomy or canal decompression using a minimally invasive posterior approach to relieve nerve root compression.",
          procedureType: "Endoscopic cervical spine surgery",
        },
      ],
    },
    "endoscopic-thoracic-spine-surgery": {
      ...shared("en", "endoscopic-thoracic-spine-surgery"),
      pageTitle:
        "Endoscopic Thoracic Spine Surgery | Junseok Bae, MD",
      pageDescription:
        "Endoscopic thoracic decompression and thoracic discectomy, including navigation-assisted TETD, with Dr. Junseok Bae at Wooridul Spine Hospital, Seoul.",
      breadcrumbCurrent: "Endoscopic thoracic spine surgery",
      eyebrow: "Clinical topic · Thoracic spine",
      heading: "Endoscopic thoracic spine surgery",
      headingAlt: "Endoscopic thoracic decompression and thoracic discectomy",
      lead: "Endoscopic thoracic spine surgery decompresses selected thoracic disc herniation, canal stenosis, or foraminal stenosis through uniportal or biportal transforaminal approaches, often with navigation (TETD).",
      overviewTitle: "What this procedure covers",
      overview: [
        "Thoracic endoscopy is used for selected thoracic disc herniation and decompression, including myelopathy. Full-endoscopic thoracic discectomy and transforaminal endoscopic thoracic discectomy (TETD) reach the disc or canal while limiting the tissue disruption of traditional open thoracic approaches.",
        "Published work from this practice includes percutaneous endoscopic thoracic discectomy in the upper and midthoracic spine, TETD with foraminoplasty, a trans-superior articular process approach, and a comparison of full-endoscopic thoracic discectomy with open thoracotomy for myelopathic thoracic disc herniations.",
      ],
      scopeTitle: "Typical clinical scope",
      scope: [
        "Selected symptomatic thoracic disc herniation, including cases with myelopathy, when an endoscopic corridor can reach the compressive pathology.",
        "Endoscopic thoracic decompression of canal or foraminal stenosis.",
        "Trans-superior articular process approach for selected thoracic discs.",
        "Open reconstruction remains relevant when endoscopy cannot provide adequate decompression or when instability, infection, or tumor resection requires a different strategy.",
      ],
      principlesTitle: "Minimally invasive principles",
      principles: [
        "Reach the thoracic disc or canal through endoscopic portals rather than a traditional thoracotomy when the anatomy allows.",
        "Preserve paraspinal musculature and thoracic structures while removing the compressive lesion.",
        "Use navigation (TETD) when it helps localize upper, mid, or otherwise constrained thoracic levels.",
      ],
      focusTitle: "Academic and clinical focus",
      focus: [
        "Dr. Junseok Bae’s thoracic practice includes thoracic endoscopy with navigation (TETD), full-endoscopic thoracic discectomy, and endoscopic thoracic decompression for myelopathy. He edited the Springer textbook Minimally Invasive Thoracic Spine Surgery (2020) and contributed thoracic chapters to Laser Spine Surgery (Springer, 2021) and Benzel's Spine Surgery, 5th edition.",
        "He is Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul), Co-Director of the Wooridul MISS Fellowship Program, Executive Editor of Neurospine, and Associate Editor of European Spine Journal.",
      ],
      citationsTitle: "Verified publications and textbooks",
      citations: [
        {
          title:
            "Comparable outcomes for full-endoscopic thoracic discectomy and open thoracotomy for myelopathic thoracic disc herniations regardless of radiological severity",
          meta: "Neurosurgical Focus, 2026",
        },
        {
          title:
            "Transforaminal endoscopic thoracic discectomy is more cost-effective than microdiscectomy for symptomatic disc herniations",
          meta: "Neurospine, 2025",
        },
        {
          title:
            "Technique and outcomes of trans-superior articular process approach for endoscopic thoracic discectomy",
          meta: "Journal of Neurosurgery: Spine, 2025",
        },
        {
          title:
            "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
          meta: "Journal of Spine Surgery, 2020",
        },
        {
          title: "Minimally Invasive Thoracic Spine Surgery",
          meta: "Springer, 2020 · edited textbook",
        },
      ],
      faqTitle: "Questions about endoscopic thoracic surgery",
      faqs: [
        {
          question: "What is TETD?",
          answer:
            "TETD is transforaminal endoscopic thoracic discectomy. In this practice it is used for selected thoracic disc herniation and decompression, often with navigation, through uniportal or biportal transforaminal approaches.",
        },
        {
          question:
            "Is endoscopic thoracic decompression used for myelopathy?",
          answer:
            "Yes. Endoscopic thoracic decompression is used for selected thoracic disc herniation and decompression, including myelopathy, when the compressive lesion can be reached through an endoscopic corridor.",
        },
        {
          question:
            "How does endoscopic thoracic surgery differ from open thoracotomy?",
          answer:
            "Endoscopic thoracic decompression is planned to reach the disc or canal while limiting the tissue disruption of traditional open thoracic approaches. A 2026 Neurosurgical Focus paper from this group compared full-endoscopic thoracic discectomy with open thoracotomy for myelopathic thoracic disc herniations.",
        },
        {
          question:
            "What published thoracic techniques are associated with Dr. Junseok Bae?",
          answer:
            "Verified papers include percutaneous endoscopic thoracic discectomy in the upper and midthoracic spine (Neurospine, 2019), TETD with foraminoplasty (Journal of Spine Surgery, 2020), the trans-superior articular process approach (Journal of Neurosurgery: Spine, 2025), and TETD cost-effectiveness versus microdiscectomy (Neurospine, 2025).",
        },
        {
          question:
            "Which Springer textbook covers minimally invasive thoracic spine surgery?",
          answer:
            "Dr. Junseok Bae edited Minimally Invasive Thoracic Spine Surgery (Springer, 2020). He also contributed thoracic material to Laser Spine Surgery (Springer, 2021).",
        },
      ],
      procedures: [
        {
          id: "procedure-endoscopic-thoracic-decompression",
          name: "Endoscopic Thoracic Decompression",
          bodyLocation: "Thoracic spine",
          howPerformed:
            "Endoscopic decompression of thoracic spinal canal or foraminal stenosis using uniportal or biportal transforaminal approaches, often with navigation (TETD).",
          procedureType: "Endoscopic spine surgery",
        },
      ],
    },
    "endoscopic-lumbar-spine-surgery": {
      ...shared("en", "endoscopic-lumbar-spine-surgery"),
      pageTitle:
        "Endoscopic Lumbar Spine Surgery | Junseok Bae, MD",
      pageDescription:
        "Endoscopic lumbar discectomy and decompression, including recurrent disc herniation, with Dr. Junseok Bae at Wooridul Spine Hospital, Seoul.",
      breadcrumbCurrent: "Endoscopic lumbar spine surgery",
      eyebrow: "Clinical topic · Lumbar spine",
      heading: "Endoscopic lumbar spine surgery",
      headingAlt: "Endoscopic lumbar discectomy and decompression",
      lead: "Endoscopic lumbar spine surgery removes herniated lumbar disc material or decompresses stenosis through small portals, usually by a transforaminal or interlaminar approach, while limiting tissue disruption.",
      overviewTitle: "What this procedure covers",
      overview: [
        "Lumbar endoscopic care focuses on discectomy, stenosis decompression, and recurrent disc herniation. Endoscopic lumbar discectomy may be uniportal or biportal. Transforaminal endoscopic lumbar approaches, including TELD, are used for disc herniation; TELF is considered where fusion is indicated.",
        "The aim is targeted removal of the compressive pathology while preserving stabilizing structures whenever the anatomy allows. Recurrent fragments can be addressed endoscopically when that corridor can reach the lesion with less scar disruption than repeat open surgery.",
      ],
      scopeTitle: "Typical clinical scope",
      scope: [
        "Endoscopic lumbar discectomy for herniated lumbar disc material, including selected recurrent disc herniation.",
        "Endoscopic lumbar decompression for spinal stenosis.",
        "Transforaminal endoscopic lumbar interbody fusion (TELF) where fusion is indicated.",
        "Marked instability, deformity requiring realignment, infection, or lesions that endoscopy cannot adequately decompress or stabilize are outside this endoscopic scope.",
      ],
      principlesTitle: "Minimally invasive principles",
      principles: [
        "Use small portals and a transforaminal or interlaminar corridor rather than a wide open exposure.",
        "Remove the offending disc or stenotic compression while preserving stabilizing structures when fusion is not required.",
        "Choose fusion, including TELF, only when the clinical and radiographic picture indicates that decompression alone is not sufficient.",
      ],
      focusTitle: "Academic and clinical focus",
      focus: [
        "Dr. Junseok Bae specializes in endoscopic lumbar discectomy and decompression, including recurrent lumbar disc herniation, at Wooridul Spine Hospital (Cheongdam, Seoul). He edited the Springer textbook Transforaminal Endoscopy for Lumbar Spine (2023).",
        "He is Honorary President of Wooridul Spine Hospital since 2023, Former President from 2017 to 2023, Co-Director of the Wooridul MISS Fellowship Program, Executive Editor of Neurospine, and Associate Editor of European Spine Journal.",
      ],
      citationsTitle: "Verified publications and textbooks",
      citations: [
        {
          title:
            "To fuse or not to fuse: Surgical strategies for recurrent lumbar disc herniation from a 16-nation study",
          meta: "Journal of Neurosurgery: Spine, 2025",
        },
        {
          title:
            "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
          meta: "BioMed Research International, 2017",
        },
        {
          title: "Transforaminal Endoscopy for Lumbar Spine",
          meta: "Springer, 2023 · edited textbook",
        },
        {
          title: "Endoscopic Procedures on the Spine, 2nd ed.",
          meta: "Springer, 2023 · edited textbook",
        },
      ],
      faqTitle: "Questions about endoscopic lumbar surgery",
      faqs: [
        {
          question: "What is endoscopic lumbar discectomy?",
          answer:
            "It is minimally invasive endoscopic removal of herniated lumbar disc material through small portals, usually by a transforaminal or interlaminar approach.",
        },
        {
          question:
            "Is endoscopic lumbar discectomy used for recurrent disc herniation?",
          answer:
            "Yes. Endoscopic lumbar discectomy is used for recurrent disc herniation when recurrent fragments can be removed while limiting scar disruption and preserving stabilizing structures. A 2025 Journal of Neurosurgery: Spine paper from a 16-nation study examined fusion strategies for recurrent lumbar disc herniation.",
        },
        {
          question:
            "When is endoscopic lumbar decompression used instead of discectomy alone?",
          answer:
            "Endoscopic lumbar decompression is used for spinal stenosis, when the clinical problem is canal or foraminal compression rather than a contained disc fragment alone.",
        },
        {
          question: "When is TELF considered?",
          answer:
            "Transforaminal endoscopic lumbar approaches include TELF where fusion is indicated. A 2017 BioMed Research International paper reported clinical and radiological results of percutaneous transforaminal endoscopic lumbar interbody fusion.",
        },
        {
          question:
            "Which Springer textbook covers transforaminal lumbar endoscopy?",
          answer:
            "Dr. Junseok Bae edited Transforaminal Endoscopy for Lumbar Spine (Springer, 2023) and Endoscopic Procedures on the Spine, 2nd edition (Springer, 2023).",
        },
      ],
      procedures: [
        {
          id: "procedure-endoscopic-lumbar-discectomy",
          name: "Endoscopic Lumbar Discectomy",
          bodyLocation: "Lumbar spine",
          howPerformed:
            "Minimally invasive endoscopic removal of herniated lumbar disc material via small portals, usually through a transforaminal or interlaminar approach.",
          procedureType: "Endoscopic spine surgery",
        },
      ],
    },
    "adult-spinal-deformity-surgery": {
      ...shared("en", "adult-spinal-deformity-surgery"),
      pageTitle:
        "Adult Spinal Deformity Surgery | Junseok Bae, MD",
      pageDescription:
        "Minimally invasive and hybrid adult spinal deformity surgery with SRS-based alignment goals, with Dr. Junseok Bae at Wooridul Spine Hospital, Seoul.",
      breadcrumbCurrent: "Adult spinal deformity surgery",
      eyebrow: "Clinical topic · Adult spinal deformity",
      heading: "Adult spinal deformity surgery",
      headingAlt: "Minimally invasive and hybrid reconstruction",
      lead: "Adult spinal deformity surgery in this practice uses minimally invasive or hybrid constructs for selected coronal and sagittal imbalance, planned against SRS-based alignment goals and PJK/PJF risk.",
      overviewTitle: "What this focus covers",
      overview: [
        "Adult spinal deformity care addresses coronal and sagittal imbalance. For selected moderate sagittal imbalance, minimally invasive and hybrid constructs may be used to pursue alignment goals while limiting morbidity. Planning includes radiographic measures such as PI–LL, PT, and SVA, and risk-stratified assessment of proximal junctional kyphosis (PJK) and proximal junctional failure (PJF).",
        "Selected reconstructions may include OLIF or DLIF, and ligament reconstruction as part of spinal reconstruction. Deformity requiring realignment is a different problem from endoscopic decompression of a single compressive lesion.",
      ],
      scopeTitle: "Typical clinical scope",
      scope: [
        "Adult spinal deformity with coronal or sagittal imbalance.",
        "Minimally invasive and hybrid constructs for selected moderate sagittal imbalance.",
        "OLIF / DLIF in selected minimally invasive reconstructions.",
        "Risk-stratified planning for PJK and PJF using clinical assessment and published machine-learning work.",
      ],
      principlesTitle: "Minimally invasive and hybrid principles",
      principles: [
        "Match the construct—minimally invasive, hybrid, or more extensive reconstruction—to the magnitude of imbalance and the alignment goal.",
        "Plan against SRS-based alignment goals rather than treating deformity as an isolated decompression problem.",
        "Assess PJK and PJF risk before and during planning, including published calculator work from adult spinal deformity data.",
      ],
      focusTitle: "Academic and clinical focus",
      focus: [
        "Dr. Junseok Bae performs adult spinal deformity surgery with minimally invasive and hybrid constructs and SRS-based alignment goals. He is an Active Fellow of the Scoliosis Research Society and Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul).",
        "He edited the Springer textbook Ligament Reconstruction for Spine (2026). Verified papers include Minimally Invasive Spinal Surgery for Adult Spinal Deformity (Neurospine, 2018) and Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning (Neurospine, 2023).",
      ],
      citationsTitle: "Verified publications and textbooks",
      citations: [
        {
          title: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
          meta: "Neurospine, 2018",
        },
        {
          title:
            "Comparative Analysis of Surgical Strategies for Adult Spinal Deformity with Moderate Sagittal Imbalance",
          meta: "Multi-center ASD cohort",
        },
        {
          title:
            "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
          meta: "Neurospine, 2023",
        },
        {
          title: "Ligament Reconstruction for Spine",
          meta: "Springer Singapore, 2026 · edited textbook",
        },
      ],
      faqTitle: "Questions about adult spinal deformity surgery",
      faqs: [
        {
          question:
            "What does minimally invasive or hybrid adult spinal deformity surgery involve?",
          answer:
            "In selected adults with coronal or sagittal imbalance, minimally invasive and hybrid constructs may be used to pursue SRS-based alignment goals while limiting morbidity. Planning includes PI–LL, PT, and SVA, and risk-stratified assessment of PJK and PJF.",
        },
        {
          question: "How is alignment planned?",
          answer:
            "Planning uses SRS-based alignment goals and clinical assessment of proximal junctional kyphosis and failure. Radiographic measures discussed in this practice include PI–LL, PT, and SVA.",
        },
        {
          question: "What is PJK risk assessment in this practice?",
          answer:
            "Proximal junctional kyphosis and proximal junctional failure are planned for with risk stratification. A 2023 Neurospine paper described development and validation of an online calculator to predict PJK after adult spinal deformity surgery using machine learning.",
        },
        {
          question:
            "Are OLIF or DLIF used in deformity reconstruction?",
          answer:
            "OLIF and DLIF are used in selected minimally invasive reconstructions. Ligament reconstruction may also form part of selected spinal reconstruction, as reflected in the edited Springer textbook Ligament Reconstruction for Spine (2026).",
        },
        {
          question:
            "Where can Dr. Junseok Bae’s deformity work be verified?",
          answer:
            "Verified sources include the 2018 Neurospine review of minimally invasive spinal surgery for adult spinal deformity, the multi-center analysis of strategies for moderate sagittal imbalance, the 2023 Neurospine PJK calculator paper, and the SRS fellowship listing on this profile.",
        },
      ],
      procedures: [
        {
          id: "procedure-mis-hybrid-asd",
          name: "Minimally Invasive and Hybrid Adult Spinal Deformity Surgery",
          bodyLocation: "Thoracolumbar spine",
          howPerformed:
            "Selected adult spinal deformity is treated with minimally invasive or hybrid constructs, planned against SRS-based alignment goals and PJK/PJF risk.",
          procedureType: "Minimally invasive spine surgery",
        },
      ],
    },
  },
  ko: {
    "endoscopic-cervical-spine-surgery": {
      ...shared("ko", "endoscopic-cervical-spine-surgery"),
      pageTitle:
        "내시경 경추 수술(AECD·PECD) | 배준석 원장",
      pageDescription:
        "배준석 원장(Junseok Bae, MD)의 전방·후방 내시경 경추 감압술(AECD·PECD) 안내입니다. 서울 청담우리들병원 명예원장입니다.",
      breadcrumbCurrent: "내시경 경추 수술",
      eyebrow: "임상 주제 · 경추",
      heading: "내시경 경추 수술",
      headingAlt: "전방 및 후방 내시경 경추 감압술",
      lead: "내시경 경추 수술은 전방 내시경 경추 감압술(AECD) 또는 후방 내시경 경추 감압술(PECD)로, 운동 분절 보존이 적절한 추간판·추간공 압박을 다룹니다.",
      overviewTitle: "수술의 범위",
      overview: [
        "AECD는 최소침습 전방 경부 통로를 통해 경추 추간판 탈출증 또는 추간공 협착을 감압합니다. PECD는 최소침습 후방 접근으로 경추 추간공 확장술 또는 척추관 감압을 시행해 신경근 압박을 줄입니다.",
        "접근은 압박 위치, 경추 정렬, 운동 보존 목표에 따라 정합니다. 전방 통로가 적합한 추간판·추간공 병변에는 전방 내시경 감압을 적용하고, 정렬이 유지되며 중심성 전방 압박이 제한적인 외측·추간공 협착에는 후방 내시경 추간공 확장술을 적용합니다.",
      ],
      scopeTitle: "일반적인 임상 적응",
      scope: [
        "보존 치료에도 신경근병증이 지속되고, 병변이 단일 또는 소수 분절에 국한되며, 뚜렷한 불안정성이나 변형이 없는 경추 추간판 탈출증 또는 추간공 협착입니다.",
        "운동 보존 전방 경추 추간공 확장술과 선택적 추간판·추간공 감압을 다룹니다.",
        "신경근병증에 대한 후방 내시경 경추 추간공 확장술과 감압술을 다룹니다.",
        "뚜렷한 불안정성, 재정렬이 필요한 변형, 감염, 내시경으로 충분히 감압하기 어려운 병변은 이 내시경 범위에 해당하지 않습니다.",
      ],
      principlesTitle: "최소침습 원칙",
      principles: [
        "넓은 개방 노출 대신 작은 통로로 병변에 접근합니다.",
        "유합이 필요하지 않은 경우 압박 병변을 제거하면서 본래의 운동 분절을 보존합니다.",
        "모든 경추 병변에 한 가지 접근을 적용하지 않고, 압박 위치에 맞춰 전방 또는 후방 통로를 정합니다.",
      ],
      focusTitle: "학술·임상 초점",
      focus: [
        "배준석 원장(Junseok Bae, MD)은 서울 청담우리들병원에서 전방 및 후방 내시경 경추 감압술을 주력 분야로 다룹니다. 2023년부터 명예원장이며, 2017년부터 2023년까지 전임 병원장을 역임했습니다.",
        "우리들병원 국제팰로우십 공동디렉터, Neurospine 편집위원, 2026년 11월부터 European Spine Journal 부편집위원입니다. Benzel's Spine Surgery 제5판에서 전방 내시경 경추 접근 관련 내용을 집필했고, Springer 교과서 Endoscopic Procedures on the Spine 제2판을 편저했습니다.",
      ],
      citationsTitle: "확인된 논문과 교과서",
      citations: [
        {
          title:
            "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
          meta: "Spine, 2019",
        },
        {
          title:
            "Long-term outcomes of multilevel anterior cervical osteotomy and posterior instrumentation for OPLL-induced myelopathy with cervical kyphosis",
          meta: "Neurospine, 2025",
        },
        {
          title: "Endoscopic Procedures on the Spine, 2nd ed.",
          meta: "Springer, 2023 · 편저 교과서",
        },
        {
          title: "Benzel's Spine Surgery, 5th edition",
          meta: "전방 내시경 경추 접근 관련 장 집필",
        },
      ],
      faqTitle: "내시경 경추 수술 질문",
      faqs: [
        {
          question: "AECD와 PECD는 어떻게 다릅니까?",
          answer:
            "AECD는 최소침습 전방 경부 통로를 통한 전방 내시경 경추 감압술이며, 추간판 탈출증이나 추간공 협착을 다룹니다. PECD는 최소침습 후방 접근으로 후방 내시경 경추 추간공 확장술 또는 척추관 감압을 시행해 신경근 압박을 줄입니다.",
        },
        {
          question: "전방 내시경 경추 감압술의 적응증은 무엇입니까?",
          answer:
            "보존 치료에도 신경근병증이 지속되고, 병변이 단일 또는 소수 분절에 국한되며, 뚜렷한 불안정성이나 변형이 없는 경추 추간판 탈출증 또는 추간공 협착이 전형적인 대상입니다.",
        },
        {
          question: "후방 내시경 경추 추간공 확장술을 우선하는 경우는 무엇입니까?",
          answer:
            "경추 정렬이 유지되고 운동 분절 보존이 중요하며, 중심성 추간판 탈출증 같은 전방 병변이 제한적인 외측·추간공 협착에서 후방 내시경 경추 추간공 확장술을 우선 적용합니다.",
        },
        {
          question: "내시경 경추 수술은 운동 분절 보존을 목표로 합니까?",
          answer:
            "그렇습니다. 적응증 환자에서 내시경 경추 감압술은 압박 병변을 제거하면서 본래의 운동 분절을 보존하는 데 초점을 두며, 유합술을 기본으로 하지 않습니다.",
        },
        {
          question: "배준석 원장의 경추 내시경 관련 근거는 어디에서 확인합니까?",
          answer:
            "2019년 Spine의 전방·후방 경추 추간공 확장술 비교 논문, 2025년 Neurospine의 경추 후만과 후종인대골화증 관련 논문, Benzel's Spine Surgery 장 집필, Springer 편저 교과서 Endoscopic Procedures on the Spine 제2판에서 확인할 수 있습니다.",
        },
      ],
      procedures: [
        {
          id: "procedure-anterior-endoscopic-cervical-decompression",
          name: "전방 내시경 경추 감압술",
          bodyLocation: "경추",
          howPerformed:
            "최소침습 전방 경부 통로를 통해 경추 추간판 탈출증 또는 추간공 협착을 감압합니다.",
          procedureType: "내시경 경추 수술",
        },
        {
          id: "procedure-posterior-endoscopic-cervical-decompression",
          name: "후방 내시경 경추 감압술",
          bodyLocation: "경추",
          howPerformed:
            "최소침습 후방 접근으로 후방 내시경 경추 추간공 확장술 또는 척추관 감압을 시행해 신경근 압박을 줄입니다.",
          procedureType: "내시경 경추 수술",
        },
      ],
    },
    "endoscopic-thoracic-spine-surgery": {
      ...shared("ko", "endoscopic-thoracic-spine-surgery"),
      pageTitle: "내시경 흉추 수술 | 배준석 원장",
      pageDescription:
        "배준석 원장(Junseok Bae, MD)의 내시경 흉추 감압술과 흉추 추간판절제술 안내입니다. 내비게이션 보조 TETD를 포함합니다.",
      breadcrumbCurrent: "내시경 흉추 수술",
      eyebrow: "임상 주제 · 흉추",
      heading: "내시경 흉추 수술",
      headingAlt: "내시경 흉추 감압술 및 흉추 추간판절제술",
      lead: "내시경 흉추 수술은 단일문 또는 양방향 추간공 접근으로 흉추 추간판 탈출증, 척추관 협착, 추간공 협착을 감압하며, 내비게이션(TETD)을 함께 쓰는 경우가 많습니다.",
      overviewTitle: "수술의 범위",
      overview: [
        "흉추 내시경은 적응증에 해당하는 흉추 추간판 탈출증과 척수증 감압에 사용합니다. 완전 내시경 흉추 추간판절제술과 경추간공 내시경 흉추 추간판절제술(TETD)은 전통적 개방 흉추 접근의 조직 손상을 줄이면서 추간판 또는 척추관에 도달하도록 계획합니다.",
        "이 진료와 관련된 발표 논문에는 상부·중부 흉추 경피적 내시경 흉추 추간판절제술, 추간공 성형술을 동반한 TETD, 상관절돌기 경유 접근, 척수증성 흉추 추간판 탈출증에서 완전 내시경 수술과 개흉술 비교가 포함됩니다.",
      ],
      scopeTitle: "일반적인 임상 적응",
      scope: [
        "내시경 통로로 압박 병변에 도달할 수 있는 흉추 추간판 탈출증이며, 척수증을 동반한 경우를 포함합니다.",
        "흉추 척추관 또는 추간공 협착에 대한 내시경 흉추 감압술입니다.",
        "적응증에 해당하는 흉추 병변의 상관절돌기 경유 접근입니다.",
        "내시경으로 충분한 감압이 어렵거나, 불안정성·감염·종양 절제가 필요한 경우에는 다른 전략이 필요합니다.",
      ],
      principlesTitle: "최소침습 원칙",
      principles: [
        "해부학적으로 가능한 범위에서 전통적 개흉 대신 내시경 통로로 흉추 추간판 또는 척추관에 도달합니다.",
        "압박 병변을 제거하면서 척추주위 근육과 흉곽 구조를 보존합니다.",
        "상부·중부 흉추처럼 위치 확인이 중요한 분절에서는 내비게이션(TETD)을 활용합니다.",
      ],
      focusTitle: "학술·임상 초점",
      focus: [
        "배준석 원장의 흉추 진료는 내비게이션 보조 흉추 내시경(TETD), 완전 내시경 흉추 추간판절제술, 척수증에 대한 내시경 흉추 감압술을 포함합니다. Springer 교과서 Minimally Invasive Thoracic Spine Surgery(2020)를 편저했고, Laser Spine Surgery(Springer, 2021)와 Benzel's Spine Surgery 제5판에 흉추 관련 내용을 집필했습니다.",
        "서울 청담우리들병원 명예원장, 우리들병원 국제팰로우십 공동디렉터, Neurospine 편집위원, European Spine Journal 부편집위원입니다.",
      ],
      citationsTitle: "확인된 논문과 교과서",
      citations: [
        {
          title:
            "Comparable outcomes for full-endoscopic thoracic discectomy and open thoracotomy for myelopathic thoracic disc herniations regardless of radiological severity",
          meta: "Neurosurgical Focus, 2026",
        },
        {
          title:
            "Transforaminal endoscopic thoracic discectomy is more cost-effective than microdiscectomy for symptomatic disc herniations",
          meta: "Neurospine, 2025",
        },
        {
          title:
            "Technique and outcomes of trans-superior articular process approach for endoscopic thoracic discectomy",
          meta: "Journal of Neurosurgery: Spine, 2025",
        },
        {
          title:
            "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
          meta: "Journal of Spine Surgery, 2020",
        },
        {
          title: "Minimally Invasive Thoracic Spine Surgery",
          meta: "Springer, 2020 · 편저 교과서",
        },
      ],
      faqTitle: "내시경 흉추 수술 질문",
      faqs: [
        {
          question: "TETD란 무엇입니까?",
          answer:
            "TETD는 경추간공 내시경 흉추 추간판절제술입니다. 이 진료에서는 적응증에 해당하는 흉추 추간판 탈출증과 감압에 사용하며, 단일문 또는 양방향 추간공 접근과 내비게이션을 함께 쓰는 경우가 많습니다.",
        },
        {
          question: "척수증에도 내시경 흉추 감압술을 적용합니까?",
          answer:
            "그렇습니다. 내시경 통로로 압박 병변에 도달할 수 있으면, 척수증을 포함한 흉추 추간판 탈출증과 감압에 내시경 흉추 수술을 적용합니다.",
        },
        {
          question: "내시경 흉추 수술은 개흉술과 어떻게 다릅니까?",
          answer:
            "내시경 흉추 감압술은 전통적 개방 흉추 접근의 조직 손상을 줄이면서 추간판 또는 척추관에 도달하도록 계획합니다. 2026년 Neurosurgical Focus 논문은 척수증성 흉추 추간판 탈출증에서 완전 내시경 흉추 추간판절제술과 개흉술을 비교했습니다.",
        },
        {
          question: "배준석 원장과 관련된 흉추 술기 논문은 무엇입니까?",
          answer:
            "확인된 논문으로는 상부·중부 흉추 경피적 내시경 흉추 추간판절제술(Neurospine, 2019), 추간공 성형술을 동반한 TETD(Journal of Spine Surgery, 2020), 상관절돌기 경유 접근(Journal of Neurosurgery: Spine, 2025), TETD와 현미경 추간판절제술의 비용-효과 비교(Neurospine, 2025)가 있습니다.",
        },
        {
          question: "최소침습 흉추 수술을 다룬 Springer 교과서는 무엇입니까?",
          answer:
            "배준석 원장은 Minimally Invasive Thoracic Spine Surgery(Springer, 2020)를 편저했습니다. Laser Spine Surgery(Springer, 2021)에도 흉추 관련 내용을 집필했습니다.",
        },
      ],
      procedures: [
        {
          id: "procedure-endoscopic-thoracic-decompression",
          name: "내시경 흉추 감압술",
          bodyLocation: "흉추",
          howPerformed:
            "단일문 또는 양방향 추간공 접근으로 흉추 척추관 또는 추간공 협착을 감압하며, 내비게이션(TETD)을 함께 쓰는 경우가 많습니다.",
          procedureType: "내시경 척추수술",
        },
      ],
    },
    "endoscopic-lumbar-spine-surgery": {
      ...shared("ko", "endoscopic-lumbar-spine-surgery"),
      pageTitle: "내시경 요추 수술 | 배준석 원장",
      pageDescription:
        "배준석 원장(Junseok Bae, MD)의 내시경 요추 추간판절제술과 감압술 안내입니다. 재발성 요추 추간판 탈출증을 포함합니다.",
      breadcrumbCurrent: "내시경 요추 수술",
      eyebrow: "임상 주제 · 요추",
      heading: "내시경 요추 수술",
      headingAlt: "내시경 요추 추간판절제술 및 감압술",
      lead: "내시경 요추 수술은 작은 통로를 통해 탈출된 요추 추간판을 제거하거나 협착을 감압하는 최소침습 수술이며, 보통 추간공 또는 추궁간 접근을 사용합니다.",
      overviewTitle: "수술의 범위",
      overview: [
        "요추 내시경 진료는 추간판절제술, 협착 감압, 재발성 추간판 탈출증을 조직 손상을 줄이는 방향으로 다룹니다. 내시경 요추 추간판절제술은 단일문 또는 양방향으로 시행할 수 있습니다. 추간판 탈출증에는 TELD를 포함한 경추간공 내시경 요추 접근을 사용하고, 유합이 필요한 경우에는 TELF를 검토합니다.",
        "해부학적으로 가능한 범위에서 압박 병변을 표적 제거하면서 안정 구조를 보존하는 것을 목표로 합니다. 재발 조각은 해당 통로로 도달할 수 있을 때, 재개방 수술보다 반흔 박리를 줄이는 방향으로 내시경 치료를 검토합니다.",
      ],
      scopeTitle: "일반적인 임상 적응",
      scope: [
        "탈출된 요추 추간판에 대한 내시경 요추 추간판절제술이며, 재발성 추간판 탈출증을 포함합니다.",
        "척추관 협착증에 대한 내시경 요추 감압술입니다.",
        "유합이 필요한 경우의 경피적 추간공 내시경 요추 추체간 유합술(TELF)입니다.",
        "뚜렷한 불안정성, 재정렬이 필요한 변형, 감염, 내시경으로 충분한 감압이나 안정화를 얻기 어려운 병변은 이 내시경 범위에 해당하지 않습니다.",
      ],
      principlesTitle: "최소침습 원칙",
      principles: [
        "넓은 개방 노출 대신 작은 통로와 추간공 또는 추궁간 접근을 사용합니다.",
        "유합이 필요하지 않으면 원인 추간판 또는 협착 압박을 제거하면서 안정 구조를 보존합니다.",
        "감압만으로 충분하지 않다는 임상·영상 소견이 있을 때에만 TELF를 포함한 유합을 검토합니다.",
      ],
      focusTitle: "학술·임상 초점",
      focus: [
        "배준석 원장(Junseok Bae, MD)은 서울 청담우리들병원에서 내시경 요추 추간판절제술과 감압술, 재발성 요추 추간판 탈출증을 주력 분야로 다룹니다. Springer 교과서 Transforaminal Endoscopy for Lumbar Spine(2023)를 편저했습니다.",
        "2023년부터 서울 청담우리들병원 명예원장이며, 2017년부터 2023년까지 전임 병원장을 역임했습니다. 우리들병원 국제팰로우십 공동디렉터, Neurospine 편집위원, European Spine Journal 부편집위원입니다.",
      ],
      citationsTitle: "확인된 논문과 교과서",
      citations: [
        {
          title:
            "To fuse or not to fuse: Surgical strategies for recurrent lumbar disc herniation from a 16-nation study",
          meta: "Journal of Neurosurgery: Spine, 2025",
        },
        {
          title:
            "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
          meta: "BioMed Research International, 2017",
        },
        {
          title: "Transforaminal Endoscopy for Lumbar Spine",
          meta: "Springer, 2023 · 편저 교과서",
        },
        {
          title: "Endoscopic Procedures on the Spine, 2nd ed.",
          meta: "Springer, 2023 · 편저 교과서",
        },
      ],
      faqTitle: "내시경 요추 수술 질문",
      faqs: [
        {
          question: "내시경 요추 추간판절제술이란 무엇입니까?",
          answer:
            "작은 통로를 통해 탈출된 요추 추간판을 제거하는 최소침습 내시경 수술이며, 보통 추간공 또는 추궁간 접근을 사용합니다.",
        },
        {
          question: "재발성 요추 추간판 탈출증에도 내시경 추간판절제술을 적용합니까?",
          answer:
            "그렇습니다. 재발 조각을 표적 제거하면서 반흔 박리를 줄이고 안정 구조를 보존할 수 있을 때 내시경 요추 추간판절제술을 적용합니다. 2025년 Journal of Neurosurgery: Spine의 16개국 연구는 재발성 요추 추간판 탈출증의 유합 전략을 다뤘습니다.",
        },
        {
          question: "추간판절제술 대신 내시경 요추 감압술을 하는 경우는 언제입니까?",
          answer:
            "임상 문제가 국소 추간판 조각만이 아니라 척추관 또는 추간공 협착일 때 내시경 요추 감압술을 적용합니다.",
        },
        {
          question: "TELF는 언제 검토합니까?",
          answer:
            "유합이 필요한 경우 경추간공 내시경 요추 접근에 TELF를 포함합니다. 2017년 BioMed Research International 논문은 경피적 추간공 내시경 요추 추체간 유합술의 임상·방사선 결과를 보고했습니다.",
        },
        {
          question: "경추간공 요추 내시경을 다룬 Springer 교과서는 무엇입니까?",
          answer:
            "배준석 원장은 Transforaminal Endoscopy for Lumbar Spine(Springer, 2023)와 Endoscopic Procedures on the Spine 제2판(Springer, 2023)을 편저했습니다.",
        },
      ],
      procedures: [
        {
          id: "procedure-endoscopic-lumbar-discectomy",
          name: "내시경 요추 추간판절제술",
          bodyLocation: "요추",
          howPerformed:
            "작은 통로를 통해 탈출된 요추 추간판을 제거하는 최소침습 내시경 수술이며, 보통 추간공 또는 추궁간 접근을 사용합니다.",
          procedureType: "내시경 척추수술",
        },
      ],
    },
    "adult-spinal-deformity-surgery": {
      ...shared("ko", "adult-spinal-deformity-surgery"),
      pageTitle: "성인 척추변형 수술 | 배준석 원장",
      pageDescription:
        "배준석 원장(Junseok Bae, MD)의 최소침습·하이브리드 성인 척추변형 수술 안내입니다. SRS 기준 정렬 목표를 적용합니다.",
      breadcrumbCurrent: "성인 척추변형 수술",
      eyebrow: "임상 주제 · 성인 척추변형",
      heading: "성인 척추변형 수술",
      headingAlt: "최소침습 및 하이브리드 재건",
      lead: "이 진료의 성인 척추변형 수술은 병변 특성에 맞춘 관상면·시상면 불균형에 최소침습 또는 하이브리드 고정을 사용하며, SRS 기준 정렬 목표와 PJK/PJF 위험을 함께 계획합니다.",
      overviewTitle: "진료의 범위",
      overview: [
        "성인 척추변형 진료는 관상면 및 시상면 불균형을 다룹니다. 중등도 시상면 불균형에서는 이환율을 줄이면서 정렬 목표를 추구하기 위해 최소침습·하이브리드 고정을 사용할 수 있습니다. 계획에는 PI–LL, PT, SVA 같은 방사선 지표와 근위부 이행부 후만(PJK) 및 근위부 이행부 실패(PJF)의 위험 층화가 포함됩니다.",
        "일부 재건에서는 OLIF 또는 DLIF를 사용하고, 척추 재건의 일부로 인대 재건을 포함합니다. 재정렬이 필요한 변형은 단일 압박 병변의 내시경 감압과 다른 문제입니다.",
      ],
      scopeTitle: "일반적인 임상 적응",
      scope: [
        "관상면 또는 시상면 불균형이 있는 성인 척추변형입니다.",
        "중등도 시상면 불균형에 대한 최소침습·하이브리드 고정입니다.",
        "최소침습 재건에서의 OLIF / DLIF입니다.",
        "임상 평가와 발표된 기계학습 연구를 활용한 PJK·PJF 위험 층화 계획입니다.",
      ],
      principlesTitle: "최소침습·하이브리드 원칙",
      principles: [
        "불균형의 정도와 정렬 목표에 맞춰 최소침습, 하이브리드, 또는 보다 광범위한 재건을 정합니다.",
        "변형을 단일 감압 문제로 보지 않고 SRS 기준 정렬 목표에 맞춰 계획합니다.",
        "계획 단계에서 PJK와 PJF 위험을 평가하며, 성인 척추변형 자료로 발표된 계산기 연구를 참고합니다.",
      ],
      focusTitle: "학술·임상 초점",
      focus: [
        "배준석 원장은 최소침습·하이브리드 고정과 SRS 기준 정렬 목표를 적용하는 성인 척추변형 수술을 다룹니다. 국제척추측만증연구학회(SRS) 정회원이며, 서울 청담우리들병원 명예원장입니다.",
        "Springer 교과서 Ligament Reconstruction for Spine(2026)를 편저했습니다. 확인된 논문으로는 Minimally Invasive Spinal Surgery for Adult Spinal Deformity(Neurospine, 2018)와 성인 척추변형 수술 후 근위부 이행부 후만을 예측하는 기계학습 계산기 연구(Neurospine, 2023)가 있습니다.",
      ],
      citationsTitle: "확인된 논문과 교과서",
      citations: [
        {
          title: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
          meta: "Neurospine, 2018",
        },
        {
          title:
            "Comparative Analysis of Surgical Strategies for Adult Spinal Deformity with Moderate Sagittal Imbalance",
          meta: "다기관 성인 척추변형 코호트",
        },
        {
          title:
            "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
          meta: "Neurospine, 2023",
        },
        {
          title: "Ligament Reconstruction for Spine",
          meta: "Springer Singapore, 2026 · 편저 교과서",
        },
      ],
      faqTitle: "성인 척추변형 수술 질문",
      faqs: [
        {
          question: "최소침습·하이브리드 성인 척추변형 수술은 어떻게 계획합니까?",
          answer:
            "관상면 또는 시상면 불균형이 있는 적응증 환자에서, 이환율을 줄이면서 SRS 기준 정렬 목표를 추구하기 위해 최소침습·하이브리드 고정을 사용할 수 있습니다. 계획에는 PI–LL, PT, SVA와 PJK 및 PJF의 위험 층화가 포함됩니다.",
        },
        {
          question: "정렬은 어떤 기준으로 계획합니까?",
          answer:
            "SRS 기준 정렬 목표와 근위부 이행부 후만·실패에 대한 임상 평가를 바탕으로 계획합니다. 이 진료에서 다루는 방사선 지표에는 PI–LL, PT, SVA가 포함됩니다.",
        },
        {
          question: "PJK 위험 평가는 어떻게 합니까?",
          answer:
            "근위부 이행부 후만과 근위부 이행부 실패는 위험 층화로 계획합니다. 2023년 Neurospine 논문은 기계학습을 이용해 성인 척추변형 수술 후 PJK를 예측하는 온라인 계산기의 개발과 검증을 기술했습니다.",
        },
        {
          question: "변형 재건에 OLIF 또는 DLIF를 사용합니까?",
          answer:
            "OLIF와 DLIF는 최소침습 재건에 사용합니다. 인대 재건도 척추 재건의 일부가 될 수 있으며, 편저 교과서 Ligament Reconstruction for Spine(Springer, 2026)에 반영되어 있습니다.",
        },
        {
          question: "배준석 원장의 변형 수술 근거는 어디에서 확인합니까?",
          answer:
            "2018년 Neurospine의 성인 척추변형 최소침습 수술 종설, 중등도 시상면 불균형 전략에 대한 다기관 분석, 2023년 Neurospine PJK 계산기 논문, 이 소개의 SRS 정회원 기록에서 확인할 수 있습니다.",
        },
      ],
      procedures: [
        {
          id: "procedure-mis-hybrid-asd",
          name: "최소침습·하이브리드 성인 척추변형 수술",
          bodyLocation: "흉요추",
          howPerformed:
            "적응증에 해당하는 성인 척추변형에서 최소침습 또는 하이브리드 고정을 사용하며, SRS 기준 정렬 목표와 PJK/PJF 위험을 함께 계획합니다.",
          procedureType: "최소침습 척추수술",
        },
      ],
    },
  },
};

export function getTopicCopy(locale: Locale, slug: TopicSlug): TopicCopy {
  return topicCopy[locale][slug];
}

export function isTopicSlug(value: string): value is TopicSlug {
  return TOPIC_SLUGS.includes(value as TopicSlug);
}
