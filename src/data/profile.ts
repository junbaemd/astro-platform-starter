import type { Locale } from "./site";

export type NavItem = {
  href: string;
  label: string;
};

export type FactItem = {
  label: string;
  value: string;
};

export type LinkItem = {
  href: string;
  label: string;
};

export type SpecialtyItem = {
  title: string;
  summary: string;
  items: string[];
};

export type ProcedureItem = {
  name: string;
  bodyLocation: string;
  summary: string;
};

export type PublicationItem = {
  title: string;
  meta: string;
  summary: string;
  href?: string;
  hrefLabel?: string;
};

export type TextbookItem = {
  title: string;
  detail: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ProfileCopy = {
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
  nav: NavItem[];
  heroKicker: string;
  heroName: string;
  heroNameAlt: string;
  heroIdentity: string;
  heroLead: string;
  heroCredentials: string[];
  portraitAlt: string;
  illustrationAlt: string;
  profileLinks: LinkItem[];
  whoTitle: string;
  whoSummary: string;
  whoBody: string[];
  facts: FactItem[];
  specialtiesTitle: string;
  specialtiesSummary: string;
  specialties: SpecialtyItem[];
  proceduresTitle: string;
  proceduresSummary: string;
  procedures: ProcedureItem[];
  authorityTitle: string;
  authoritySummary: string;
  editorialHeading: string;
  editorialRoles: string[];
  societiesHeading: string;
  societies: string[];
  teachingHeading: string;
  teaching: string[];
  awardsHeading: string;
  awards: string[];
  textbooksHeading: string;
  textbooks: TextbookItem[];
  publicationsHeading: string;
  publicationsIntro: string;
  publications: PublicationItem[];
  faqTitle: string;
  faqSummary: string;
  faqDisclaimer: string;
  faqs: FaqItem[];
  footerNote: string;
  footerContact: string;
  languageSwitchLabel: string;
  languageSwitchHref: string;
};

const scholarUrl =
  "https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko";
const orcidUrl = "https://orcid.org/0000-0003-0042-7242";
const linkedinUrl = "https://www.linkedin.com/in/junseok-bae-23aa7331/";
const pjkCalculatorUrl = "https://snuspine.shinyapps.io/PJKafterASD/";
const pjkPubmedUrl = "https://pubmed.ncbi.nlm.nih.gov/38171294/";
const pubmedUrl = "https://pubmed.ncbi.nlm.nih.gov/?term=Junseok+Bae&sort=date";

export const profileCopy: Record<Locale, ProfileCopy> = {
  en: {
    locale: "en",
    htmlLang: "en",
    ogLocale: "en_US",
    pageTitle:
      "Junseok Bae, MD – Endoscopic & Minimally Invasive Spine Surgeon",
    pageDescription:
      "Junseok Bae, MD (배준석) is an endoscopic and minimally invasive spine surgeon in Seoul. He is Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul), Co-Director of the Wooridul MISS Fellowship Program, Executive Editor of Neurospine, and Associate Editor of European Spine Journal.",
    skipToContent: "Skip to content",
    brandName: "Junseok Bae, MD",
    brandRole: "Endoscopic spine surgery",
    navAria: "Primary",
    languageAria: "Language",
    nav: [
      { href: "#who", label: "Profile" },
      { href: "#specialties", label: "Specialties" },
      { href: "#career", label: "Career" },
      { href: "#publications", label: "Publications" },
      { href: "#faq", label: "FAQ" },
    ],
    heroKicker: "Seoul · Wooridul Spine Hospital",
    heroName: "Junseok Bae, MD",
    heroNameAlt: "배준석",
    heroIdentity:
      "Endoscopic and minimally invasive spine surgeon · Adult spinal deformity",
    heroLead:
      "Junseok Bae, MD (배준석) is a spine surgeon in Seoul specializing in endoscopic lumbar, thoracic, and cervical decompression, minimally invasive spine surgery, and adult spinal deformity surgery. He is Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul).",
    heroCredentials: [
      "Honorary President, Wooridul Spine Hospital (Cheongdam, Seoul), 2023–",
      "Co-Director, Wooridul MISS Fellowship Program, 2014–",
      "Executive Editor, Neurospine, 2020–",
      "Associate Editor, European Spine Journal, Nov 2026–",
    ],
    portraitAlt:
      "Studio portrait of Junseok Bae, MD, endoscopic and minimally invasive spine surgeon",
    illustrationAlt:
      "Illustration of Junseok Bae, MD, pointing to a lumbar disc on a spine model",
    profileLinks: [
      { href: orcidUrl, label: "ORCID" },
      { href: pubmedUrl, label: "PubMed" },
      { href: scholarUrl, label: "Google Scholar" },
    ],
    whoTitle: "About Dr. Junseok Bae",
    whoSummary:
      "Dr. Junseok Bae (배준석) is a Seoul-based endoscopic and minimally invasive spine surgeon, Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul), and a journal editor for Neurospine and European Spine Journal.",
    whoBody: [
      "He practices at Wooridul Spine Hospital (Cheongdam, Seoul). He served as President from 2017 to 2023 and has been Honorary President since 2023.",
      "His practice covers endoscopic lumbar, thoracic, and cervical (anterior and posterior) decompression, with additional work in adult spinal deformity surgery using minimally invasive and hybrid constructs and SRS-based alignment goals.",
    ],
    facts: [
      { label: "Name", value: "Junseok Bae, MD (배준석)" },
      {
        label: "Current leadership",
        value:
          "Honorary President, Wooridul Spine Hospital (Cheongdam, Seoul), 2023–",
      },
      {
        label: "Prior hospital leadership",
        value:
          "Former President, Wooridul Spine Hospital (Cheongdam, Seoul), 2017–2023",
      },
      {
        label: "Clinical affiliation",
        value: "Cheongdam Wooridul Spine Hospital, Seoul",
      },
      {
        label: "Journal roles",
        value:
          "Executive Editor, Neurospine; Associate Editor, European Spine Journal",
      },
      {
        label: "Awards",
        value:
          "Parviz Kambin Award (2022); WSC Best Paper Award (2026); 5,000+ full endoscopic spine surgeries (joimax)",
      },
    ],
    specialtiesTitle: "Endoscopic spine surgery specialties",
    specialtiesSummary:
      "Dr. Junseok Bae specializes in endoscopic lumbar, thoracic, and cervical (anterior and posterior) decompression, minimally invasive spine surgery, and adult spinal deformity surgery with SRS-based alignment goals.",
    specialties: [
      {
        title: "Endoscopic lumbar surgery",
        summary:
          "Endoscopic lumbar care focuses on discectomy, stenosis decompression, and recurrent disc herniation while limiting tissue disruption.",
        items: [
          "Endoscopic lumbar discectomy (uniportal / biportal)",
          "Endoscopic lumbar decompression for spinal stenosis",
          "Management of recurrent lumbar disc herniation",
        ],
      },
      {
        title: "Endoscopic thoracic surgery",
        summary:
          "Thoracic endoscopy with navigation (TETD) is used for selected thoracic disc herniation and decompression, including myelopathy.",
        items: [
          "Thoracic endoscopy with navigation (TETD)",
          "Endoscopic thoracic decompression for myelopathy",
          "Minimally invasive strategies for complex thoracic disc herniation",
        ],
      },
      {
        title: "Endoscopic cervical surgery, anterior",
        summary:
          "Anterior endoscopic cervical decompression is used for selected disc and foraminal pathology when motion preservation is appropriate.",
        items: [
          "Anterior endoscopic cervical decompression",
          "Motion-preserving anterior cervical foraminotomy",
          "Selective disc and foraminal decompression",
        ],
      },
      {
        title: "Endoscopic cervical surgery, posterior",
        summary:
          "Posterior endoscopic cervical foraminotomy and decompression address selected radiculopathy through a minimally invasive posterior approach.",
        items: [
          "Posterior endoscopic cervical foraminotomy",
          "Posterior endoscopic cervical decompression",
          "Minimally invasive posterior decompression for radiculopathy",
        ],
      },
      {
        title: "Adult spinal deformity, MIS and hybrid",
        summary:
          "Adult spinal deformity care includes minimally invasive and hybrid constructs for selected coronal and sagittal imbalance, with risk-stratified PJK/PJF planning.",
        items: [
          "Coronal and sagittal imbalance in adult spinal deformity",
          "Minimally invasive and hybrid constructs for moderate sagittal imbalance",
          "Risk-stratified planning for PJK/PJF using clinical and machine learning models",
        ],
      },
    ],
    proceduresTitle: "Key procedures",
    proceduresSummary:
      "Key procedures in Dr. Bae’s practice include endoscopic lumbar discectomy, endoscopic thoracic decompression, anterior and posterior endoscopic cervical decompression, and minimally invasive or hybrid adult spinal deformity surgery.",
    procedures: [
      {
        name: "Endoscopic lumbar discectomy",
        bodyLocation: "Lumbar spine",
        summary:
          "Minimally invasive endoscopic removal of herniated lumbar disc material through small portals, usually by a transforaminal or interlaminar approach.",
      },
      {
        name: "Endoscopic thoracic decompression",
        bodyLocation: "Thoracic spine",
        summary:
          "Endoscopic decompression of thoracic canal or foraminal stenosis using uniportal or biportal transforaminal approaches, often with navigation (TETD).",
      },
      {
        name: "Anterior endoscopic cervical decompression",
        bodyLocation: "Cervical spine",
        summary:
          "Anterior endoscopic decompression of cervical disc herniation or foraminal stenosis through minimally invasive anterior neck portals.",
      },
      {
        name: "Posterior endoscopic cervical decompression",
        bodyLocation: "Cervical spine",
        summary:
          "Posterior endoscopic cervical foraminotomy or canal decompression to relieve nerve-root compression through a minimally invasive posterior approach.",
      },
      {
        name: "Minimally invasive and hybrid adult spinal deformity surgery",
        bodyLocation: "Thoracolumbar spine",
        summary:
          "Selected adult spinal deformity with coronal or sagittal imbalance may be treated with minimally invasive or hybrid constructs, planned against SRS-based alignment goals and PJK/PJF risk.",
      },
    ],
    authorityTitle: "Academic and editorial authority",
    authoritySummary:
      "Dr. Junseok Bae is Executive Editor of Neurospine and Associate Editor of European Spine Journal for the Endoscopy / Minimally Invasive Spine section since November 2026, and he contributes textbook chapters on endoscopic cervical and thoracic spine surgery.",
    editorialHeading: "Journal editorial roles",
    editorialRoles: [
      "Executive Editor, Neurospine",
      "Associate Editor, European Spine Journal (Endoscopy / Minimally Invasive Spine section, since November 2026)",
    ],
    societiesHeading: "Societies and faculty roles",
    societies: [
      "Member, SRS (Scoliosis Research Society)",
      "Member, KOMISS (Korean Minimally Invasive Spine Surgery Society)",
      "Member, KOSESS (Korean Society of Endoscopic Spine Surgery)",
      "Faculty, SMISS Asia-Pacific",
      "Faculty / member, ESPINEA (https://www.espinea.org)",
      "Faculty / member, NSpine (https://www.nspine.com)",
    ],
    teachingHeading: "Teaching",
    teaching: [
      "Faculty at hands-on courses for lumbar, thoracic, and cervical endoscopic surgery.",
      "Lectures on thoracic endoscopy with navigation, MIS deformity strategies, and endoscopic economics.",
      "Engagement in discussions on standards for adult spinal deformity correction and alignment targets.",
    ],
    awardsHeading: "Awards",
    awards: [
      "Parviz Kambin Award (2022) for contributions to endoscopic spine surgery.",
      "WSC Best Paper Award (2026), 1st World Spinoscopy Congress and 25th KOMISS Symposium.",
      "5,000+ Full Endoscopic Spine Surgeries Milestone Recognition (joimax).",
    ],
    textbooksHeading: "Textbook contributions",
    textbooks: [
      {
        title: "Benzel's Spine Surgery, 5th edition",
        detail:
          "Contributor on anterior endoscopic cervical discectomy / endoscopic approaches to the cervical spine, and on thoracic discectomy.",
      },
      {
        title: "Laser Spine Surgery",
        detail:
          "Contributor to Chapter 15 and to chapters on minimally invasive thoracic spine surgery and foraminal decompression.",
      },
    ],
    publicationsHeading: "Selected peer-reviewed publications",
    publicationsIntro:
      "Selected peer-reviewed papers are listed below. The full record can be verified on Google Scholar, ORCID, and, where available, PubMed.",
    publications: [
      {
        title:
          "Percutaneous Endoscopic Thoracic Discectomy in the Upper and Midthoracic Spine: A Technical Note",
        meta: "Neurospine, 2019",
        summary:
          "Technical description and clinical outcomes of percutaneous transforaminal endoscopic thoracic discectomy in the upper and midthoracic spine.",
      },
      {
        title:
          "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
        meta: "Journal of Spine Surgery, 2020",
        summary:
          "Describes transforaminal endoscopic thoracic discectomy (TETD) with foraminoplasty for symptomatic thoracic disc herniation.",
      },
      {
        title:
          "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
        meta: "BioMed Research International, 2017",
        summary:
          "Reports mid-term clinical and radiological results of percutaneous transforaminal endoscopic lumbar interbody fusion.",
      },
      {
        title: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
        meta: "Neurospine, 2018",
        summary:
          "Reviews minimally invasive and hybrid strategies for adult spinal deformity using SRS-Schwab classification.",
      },
      {
        title:
          "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
        meta: "Spine, 2019",
        summary:
          "Compares anterior and posterior cervical foraminotomy for single-level unilateral cervical radiculopathy.",
      },
      {
        title:
          "Comparative Analysis of Surgical Strategies for Adult Spinal Deformity with Moderate Sagittal Imbalance",
        meta: "Multi-center ASD cohort",
        summary:
          "Explores strategies for moderate sagittal imbalance in adult spinal deformity, linking radiographic correction with clinical outcomes and PJK/PJF.",
      },
      {
        title:
          "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
        meta: "Neurospine, 2023 · DOI: 10.14245/ns.2342434.217",
        summary:
          "Builds an individualized PJK risk calculator from adult spinal deformity data, integrating preoperative SRS-Schwab parameters and surgical factors.",
        href: pjkPubmedUrl,
        hrefLabel: "PubMed record",
      },
      {
        title:
          "Transforaminal Endoscopic Thoracic Discectomy Is More Cost-Effective Than Microdiscectomy for Symptomatic Disc Herniations",
        meta: "Neurospine, 2025",
        summary:
          "Compares cost-effectiveness of transforaminal endoscopic thoracic discectomy with conventional microdiscectomy for thoracic disc herniation.",
      },
    ],
    faqTitle: "Frequently asked questions",
    faqSummary:
      "These answers state who Dr. Junseok Bae is, which endoscopic and deformity procedures he specializes in, which editorial roles he holds, and where his published research can be verified.",
    faqDisclaimer:
      "Clinical answers are general information and do not replace an in-person consultation or individualized medical advice.",
    faqs: [
      {
        question: "Who is Dr. Junseok Bae?",
        answer:
          "Junseok Bae, MD (배준석) is an endoscopic and minimally invasive spine surgeon in Seoul. He is Honorary President of Wooridul Spine Hospital (Cheongdam, Seoul) since 2023, served as President of that hospital from 2017 to 2023, and is Co-Director of the Wooridul MISS Fellowship Program.",
      },
      {
        question:
          "What endoscopic spine procedures does Dr. Junseok Bae specialize in?",
        answer:
          "He specializes in endoscopic lumbar discectomy and decompression, including recurrent lumbar disc herniation; endoscopic thoracic decompression, including thoracic endoscopy with navigation (TETD); and anterior and posterior endoscopic cervical decompression and foraminotomy.",
      },
      {
        question:
          "What does minimally invasive or hybrid adult spinal deformity surgery involve in this practice?",
        answer:
          "In selected adults with coronal or sagittal imbalance, minimally invasive and hybrid constructs may be used to pursue SRS-based alignment goals while limiting morbidity. Planning includes radiographic measures such as PI–LL, PT, and SVA, and risk-stratified assessment of proximal junctional kyphosis (PJK) and proximal junctional failure (PJF).",
      },
      {
        question:
          "What academic and journal editorial roles does Dr. Junseok Bae hold?",
        answer:
          "He is Executive Editor of Neurospine since 2020 and Associate Editor of European Spine Journal for the Endoscopy / Minimally Invasive Spine section since November 2026. He is also Co-Director of the Wooridul MISS Fellowship Program, Adjunct Professor at the University of Ulsan College of Medicine, and an Active Fellow of the Scoliosis Research Society. Awards include the Parviz Kambin Award (2022), the Shinbi Academic Award (KSNS, 2023), the WSC Best Paper Award (2026) at the 1st World Spinoscopy Congress and 25th KOMISS Symposium, and joimax recognition for 5,000+ full endoscopic spine surgeries.",
      },
      {
        question: "Where can Dr. Junseok Bae’s published research be verified?",
        answer:
          "The October 2026 CV records 72 peer-reviewed journal articles. Selected recent papers are listed on this profile. The full record can be verified through ORCID (https://orcid.org/0000-0003-0042-7242), Google Scholar (https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko), and PubMed.",
      },
      {
        question:
          "Which patients are candidates for anterior endoscopic cervical decompression?",
        answer:
          "Typical candidates are patients with cervical disc herniation or foraminal stenosis causing radiculopathy who have persistent symptoms despite conservative treatment, with pathology localized to a single or limited number of levels and without significant instability or deformity.",
      },
      {
        question:
          "When is posterior endoscopic cervical foraminotomy preferred over anterior approaches?",
        answer:
          "Posterior endoscopic cervical foraminotomy is often preferred for lateral or foraminal stenosis in patients with preserved cervical alignment when motion preservation is desired and anterior pathology such as central disc herniation is limited.",
      },
      {
        question:
          "What are the advantages of endoscopic thoracic decompression compared with open surgery?",
        answer:
          "Endoscopic thoracic decompression minimizes soft tissue disruption, preserves paraspinal musculature and thoracic structures, reduces postoperative pain, shortens hospital stay, and avoids many thoracotomy-related complications seen with traditional open approaches.",
      },
      {
        question:
          "Is endoscopic lumbar discectomy effective for recurrent disc herniation?",
        answer:
          "Yes. Endoscopic lumbar discectomy is an effective option for recurrent disc herniation, allowing targeted removal of recurrent fragments while minimizing scar tissue disruption and preserving stabilizing structures compared with repeat open surgery.",
      },
      {
        question:
          "What is the expected recovery timeline after endoscopic cervical or thoracic surgery?",
        answer:
          "Most patients are able to ambulate on the day of surgery or the next day, return to light daily activities within several days, and resume normal function within a few weeks, depending on the level treated, underlying pathology, and overall health status.",
      },
      {
        question: "Are there patients who should not undergo endoscopic spine surgery?",
        answer:
          "Contraindications include marked spinal instability, significant deformity requiring realignment, spinal infection, tumors requiring en bloc resection, or situations where endoscopy cannot provide adequate decompression or stabilization.",
      },
      {
        question:
          "How does endoscopic spine surgery compare to fusion surgery in terms of motion preservation?",
        answer:
          "Endoscopic spine surgery focuses on removing the offending pathology while preserving native motion segments, avoiding the stiffness and adjacent segment degeneration associated with fusion procedures in appropriately selected patients.",
      },
    ],
    footerNote:
      "Official academic and clinical profile of Junseok Bae, MD (배준석). Based in Seoul, Republic of Korea.",
    footerContact:
      "For academic collaboration or invitations, contact through professional channels such as the hospital or society network.",
    languageSwitchLabel: "한국어",
    languageSwitchHref: "/ko/",
  },
  ko: {
    locale: "ko",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    pageTitle: "배준석 원장 – 내시경·최소침습 척추신경외과",
    pageDescription:
      "배준석(Junseok Bae, MD)은 서울 청담우리들병원 명예원장이자 척추신경외과 전문의입니다. 요추·흉추·경추 내시경 감압술, 최소침습 척추수술, 성인 척추변형 수술을 주력 분야로 다루며, 우리들병원 국제팰로우십 공동디렉터, Neurospine 편집위원, European Spine Journal 부편집위원을 맡고 있습니다.",
    skipToContent: "본문으로 건너뛰기",
    brandName: "배준석 원장",
    brandRole: "내시경 척추수술",
    navAria: "주요 메뉴",
    languageAria: "언어",
    nav: [
      { href: "#who", label: "소개" },
      { href: "#specialties", label: "전문 분야" },
      { href: "#career", label: "경력" },
      { href: "#publications", label: "논문·교과서" },
      { href: "#faq", label: "FAQ" },
    ],
    heroKicker: "서울 · 우리들병원",
    heroName: "배준석",
    heroNameAlt: "Junseok Bae, MD",
    heroIdentity: "내시경·최소침습 척추수술 · 성인 척추변형",
    heroLead:
      "서울 청담우리들병원 명예원장입니다. 요추·흉추·경추 내시경 감압술, 최소침습 척추수술, 성인 척추변형 수술을 전문으로 하는 척추신경외과 전문의입니다.",
    heroCredentials: [
      "명예원장, 서울 청담우리들병원, 2023–",
      "국제팰로우십 공동디렉터, 우리들병원, 2014–",
      "Neurospine 편집위원(Executive Editor)",
      "European Spine Journal 부편집위원(내시경·최소침습 척추, 2026년 11월부터)",
    ],
    portraitAlt: "내시경·최소침습 척추신경외과 배준석 원장 스튜디오 초상",
    illustrationAlt:
      "척추 모형의 요추 추간판을 가리키는 배준석 원장 일러스트",
    profileLinks: [
      { href: orcidUrl, label: "ORCID" },
      { href: pubmedUrl, label: "PubMed" },
      { href: scholarUrl, label: "Google Scholar" },
    ],
    whoTitle: "배준석 원장 소개",
    whoSummary:
      "배준석(Junseok Bae, MD)은 서울 청담우리들병원 명예원장이자 국제팰로우십 공동디렉터로, 내시경 및 최소침습 척추수술과 성인 척추변형 분야를 진료·연구하는 척추신경외과 전문의입니다.",
    whoBody: [
      "2017년부터 2023년까지 서울 청담우리들병원 병원장을 역임했으며, 2023년부터 명예원장을 맡고 있습니다. 국제 척추 학술지 Neurospine 편집위원(Executive Editor)과 European Spine Journal 부편집위원(내시경·최소침습 척추 분야)으로 활동 중입니다.",
      "주요 진료 범위는 요추·흉추·경추(전방 및 후방) 내시경 감압술이며, 성인 척추변형에서는 최소침습·하이브리드 고정술과 SRS 기준 시상면·관상면 정렬 교정을 다룹니다.",
    ],
    facts: [
      { label: "성명", value: "배준석 (Junseok Bae, MD)" },
      {
        label: "현재 직책",
        value: "명예원장, 서울 청담우리들병원, 2023–",
      },
      {
        label: "전임 보직",
        value: "전 병원장, 서울 청담우리들병원, 2017–2023",
      },
      {
        label: "소속 병원",
        value: "서울 청담우리들병원",
      },
      {
        label: "학술지 편집",
        value: "Neurospine 편집위원, European Spine Journal 부편집위원",
      },
      {
        label: "수상",
        value:
          "파비즈 캄빈상 (2022); WSC 최우수 논문상 (2026); 전내시경 척추수술 5,000례 이상 (joimax)",
      },
    ],
    specialtiesTitle: "내시경 척추수술 전문 분야",
    specialtiesSummary:
      "요추·흉추·경추(전방 및 후방) 내시경 감압술, 최소침습 척추수술, SRS 기준 정렬 목표를 적용하는 성인 척추변형 수술을 주력 분야로 다룹니다.",
    specialties: [
      {
        title: "요추 내시경 수술",
        summary:
          "요추 내시경 진료는 추간판절제술, 협착 감압, 재발성 추간판 탈출증을 조직 손상을 줄이는 방향으로 다룹니다.",
        items: [
          "내시경 요추 추간판절제술(단일문 / 양방향)",
          "척추관 협착증에 대한 내시경 요추 감압술",
          "재발성 요추 추간판 탈출증 치료",
        ],
      },
      {
        title: "흉추 내시경 수술",
        summary:
          "내비게이션 보조 흉추 내시경(TETD)은 적응증에 해당하는 흉추 추간판 탈출증과 척수증 감압에 사용합니다.",
        items: [
          "내비게이션 보조 흉추 내시경(TETD)",
          "척수증에 대한 내시경 흉추 감압술",
          "복잡한 흉추 추간판 탈출증의 최소침습 전략",
        ],
      },
      {
        title: "경추 내시경 수술, 전방",
        summary:
          "전방 내시경 경추 감압술은 운동 분절 보존이 적절한 적응증의 추간판·추간공 병변에 적용합니다.",
        items: [
          "전방 내시경 경추 감압술",
          "운동 보존 전방 경추 추간공 확장술",
          "선택적 추간판 및 추간공 감압",
        ],
      },
      {
        title: "경추 내시경 수술, 후방",
        summary:
          "후방 내시경 경추 추간공 확장술과 감압술은 적응증에 해당하는 신경근병증을 최소침습 후방 접근으로 다룹니다.",
        items: [
          "후방 내시경 경추 추간공 확장술",
          "후방 내시경 경추 감압술",
          "신경근병증에 대한 최소침습 후방 감압",
        ],
      },
      {
        title: "성인 척추변형, 최소침습 및 하이브리드",
        summary:
          "성인 척추변형에서는 병변 특성에 맞춘 관상면·시상면 불균형에 최소침습·하이브리드 고정을 적용하고, PJK/PJF 위험을 층화해 계획합니다.",
        items: [
          "성인 척추변형의 관상면 및 시상면 불균형",
          "중등도 시상면 불균형에 대한 최소침습·하이브리드 고정",
          "임상 및 기계학습 모델을 활용한 PJK/PJF 위험 층화 계획",
        ],
      },
    ],
    proceduresTitle: "주요 수술",
    proceduresSummary:
      "주요 수술은 내시경 요추 추간판절제술, 내시경 흉추 감압술, 전방·후방 내시경 경추 감압술, 최소침습 또는 하이브리드 성인 척추변형 수술입니다.",
    procedures: [
      {
        name: "내시경 요추 추간판절제술",
        bodyLocation: "요추",
        summary:
          "작은 통로를 통해 탈출된 요추 추간판을 제거하는 최소침습 내시경 수술이며, 보통 추간공 또는 추궁간 접근을 사용합니다.",
      },
      {
        name: "내시경 흉추 감압술",
        bodyLocation: "흉추",
        summary:
          "단일문 또는 양방향 추간공 접근으로 흉추 척추관·추간공 협착을 감압하며, 내비게이션(TETD)을 함께 쓰는 경우가 많습니다.",
      },
      {
        name: "전방 내시경 경추 감압술",
        bodyLocation: "경추",
        summary:
          "최소침습 전방 경부 통로를 통해 경추 추간판 탈출증이나 추간공 협착을 감압합니다.",
      },
      {
        name: "후방 내시경 경추 감압술",
        bodyLocation: "경추",
        summary:
          "최소침습 후방 접근으로 후방 내시경 경추 추간공 확장술 또는 척추관 감압을 시행해 신경근 압박을 줄입니다.",
      },
      {
        name: "최소침습·하이브리드 성인 척추변형 수술",
        bodyLocation: "흉요추",
        summary:
          "관상면 또는 시상면 불균형이 있는 적응증의 성인 척추변형에서 최소침습 또는 하이브리드 고정을 사용하며, SRS 기준 정렬 목표와 PJK/PJF 위험을 함께 계획합니다.",
      },
    ],
    authorityTitle: "학술 활동 및 학술지 편집",
    authoritySummary:
      "Neurospine 편집위원이며, 2026년 11월부터 European Spine Journal 내시경·최소침습 척추 분야 부편집위원입니다. 내시경 경추·흉추 수술에 관한 교과서 집필에도 참여했습니다.",
    editorialHeading: "학술지 편집 역할",
    editorialRoles: [
      "Neurospine 편집위원(Executive Editor)",
      "European Spine Journal 부편집위원(내시경·최소침습 척추, 2026년 11월부터)",
    ],
    societiesHeading: "학회 및 교수 역할",
    societies: [
      "SRS(Scoliosis Research Society) 회원",
      "KOMISS(대한최소침습척추수술학회) 회원",
      "KOSESS(대한내시경척추수술학회) 회원",
      "SMISS Asia-Pacific 교수진",
      "ESPINEA 교수진/회원 (https://www.espinea.org)",
      "NSpine 교수진/회원 (https://www.nspine.com)",
    ],
    teachingHeading: "교육",
    teaching: [
      "요추·흉추·경추 내시경 수술 실습 강좌 교수진.",
      "내비게이션 보조 흉추 내시경, 최소침습 변형 전략, 내시경 수술의 경제성에 관한 강의.",
      "성인 척추변형 교정과 정렬 목표의 기준에 관한 논의 참여.",
    ],
    awardsHeading: "수상",
    awards: [
      "내시경 척추수술 기여로 파비즈 캄빈상(2022)을 수상했습니다.",
      "2026년 제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄에서 WSC 최우수 논문상을 수상했습니다.",
      "전내시경 척추수술 5,000례 이상 달성으로 joimax 기념 트로피를 받았습니다.",
    ],
    textbooksHeading: "교과서 집필",
    textbooks: [
      {
        title: "Benzel's Spine Surgery, 제5판",
        detail:
          "전방 내시경 경추 추간판절제술 및 경추 내시경 접근, 흉추 추간판절제술 관련 내용에 기여.",
      },
      {
        title: "Laser Spine Surgery",
        detail:
          "제15장과 최소침습 흉추 수술 및 추간공 감압 관련 장에 기여.",
      },
    ],
    publicationsHeading: "주요 동료심사 논문",
    publicationsIntro:
      "주요 동료심사 논문을 정리했습니다. 전체 연구 기록은 Google Scholar, ORCID, 해당되는 경우 PubMed에서 확인할 수 있습니다.",
    publications: [
      {
        title:
          "Percutaneous Endoscopic Thoracic Discectomy in the Upper and Midthoracic Spine: A Technical Note",
        meta: "Neurospine, 2019",
        summary:
          "상부·중부 흉추에서 경피적 추간공 내시경 흉추 추간판절제술의 술기와 임상 결과를 기술한 논문입니다.",
      },
      {
        title:
          "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
        meta: "Journal of Spine Surgery, 2020",
        summary:
          "증상이 있는 흉추 추간판 탈출증에서 추간공 성형술을 동반한 경추간공 내시경 흉추 추간판절제술(TETD)을 다룹니다.",
      },
      {
        title:
          "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
        meta: "BioMed Research International, 2017",
        summary:
          "경피적 추간공 내시경 요추 추체간 유합술의 중기 임상·방사선 결과를 보고합니다.",
      },
      {
        title: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
        meta: "Neurospine, 2018",
        summary:
          "SRS-Schwab 분류를 바탕으로 성인 척추변형의 최소침습·하이브리드 전략을 정리합니다.",
      },
      {
        title:
          "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
        meta: "Spine, 2019",
        summary:
          "단일 분절 편측 경추 신경근병증에서 전방 및 후방 경추 추간공 확장술을 비교합니다.",
      },
      {
        title:
          "Comparative Analysis of Surgical Strategies for Adult Spinal Deformity with Moderate Sagittal Imbalance",
        meta: "다기관 성인 척추변형 코호트",
        summary:
          "중등도 시상면 불균형의 수술 전략을 검토하고, 방사선 교정과 임상 결과 및 PJK/PJF를 연결합니다.",
      },
      {
        title:
          "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
        meta: "Neurospine, 2023 · DOI: 10.14245/ns.2342434.217",
        summary:
          "성인 척추변형 자료로 개인별 PJK 위험 계산기를 구축하고, 수술 전 SRS-Schwab 지표와 수술 요인을 반영합니다.",
        href: pjkPubmedUrl,
        hrefLabel: "PubMed 기록",
      },
      {
        title:
          "Transforaminal Endoscopic Thoracic Discectomy Is More Cost-Effective Than Microdiscectomy for Symptomatic Disc Herniations",
        meta: "Neurospine, 2025",
        summary:
          "흉추 추간판 탈출증에서 경추간공 내시경 흉추 추간판절제술과 고식적 현미경 추간판절제술의 비용-효과를 비교합니다.",
      },
    ],
    faqTitle: "자주 묻는 질문",
    faqSummary:
      "주요 진료 분야와 경력, 내시경·변형 수술, 편집 직책, 발표 논문 확인 방법을 정리합니다.",
    faqDisclaimer:
      "임상 관련 답변은 일반적인 의학 정보이며, 대면 진료나 개인별 의학적 판단을 대체하지 않습니다.",
    faqs: [
      {
        question: "배준석 원장은 어떤 의사인가요?",
        answer:
          "배준석(Junseok Bae, MD)은 서울 청담우리들병원에서 진료하는 척추신경외과 전문의입니다. 2023년부터 서울 청담우리들병원 명예원장입니다. 2017년부터 2023년까지 병원장을 역임했으며, 2014년부터 우리들병원 국제팰로우십 공동디렉터를 맡고 있습니다.",
      },
      {
        question: "주요 전문 수술 분야는 무엇인가요?",
        answer:
          "내시경 요추 추간판절제술과 감압술(재발성 요추 추간판 탈출증 포함), 내비게이션 보조 흉추 내시경(TETD)을 포함한 내시경 흉추 감압술, 전방 및 후방 내시경 경추 감압술과 추간공 확장술을 주력 분야로 다룹니다.",
      },
      {
        question: "어디에서 진료하나요?",
        answer:
          "서울 청담우리들병원에서 진료합니다. 2023년부터 명예원장이며, 2017년부터 2023년까지 같은 병원 병원장을 역임했습니다.",
      },
      {
        question: "최소침습·하이브리드 성인 척추변형 수술은 어떻게 계획하나요?",
        answer:
          "관상면 또는 시상면 불균형이 있는 적응증 환자에서, 이환율을 줄이면서 SRS 기준 정렬 목표를 추구하기 위해 최소침습·하이브리드 고정을 사용할 수 있습니다. 계획에는 PI–LL, PT, SVA 같은 방사선 지표와 근위부 이행부 후만(PJK) 및 근위부 이행부 실패(PJF)의 위험 층화가 포함됩니다.",
      },
      {
        question: "주요 학술지 편집 및 수상 경력은 무엇인가요?",
        answer:
          "2020년부터 Neurospine 편집위원이며, 2026년 11월부터 European Spine Journal 내시경·최소침습 척추 분야 부편집위원입니다. 2014년부터 우리들병원 국제팰로우십 공동디렉터, 울산대학교 의과대학 겸임교수, 국제척추측만증연구학회(SRS) 정회원입니다. 2022년 파비즈 캄빈상, 2023년 신비학술상(대한척추신경외과학회), 2026년 WSC 최우수 논문상(제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄)을 수상했습니다. 전내시경 척추수술 5,000례 이상 달성으로 joimax 기념 트로피를 받았습니다.",
      },
      {
        question: "발표 논문은 어디에서 확인하나요?",
        answer:
          "국제 동료심사 논문은 총 72편입니다. 최근 주요 논문은 이 소개 페이지에 정리되어 있으며, ORCID(https://orcid.org/0000-0003-0042-7242), Google Scholar(https://scholar.google.co.kr/citations?user=UeAj8f8AAAAJ&hl=ko), PubMed에서 전체 기록을 확인할 수 있습니다.",
      },
      {
        question: "전방 내시경 경추 감압술의 적응증은 무엇인가요?",
        answer:
          "보존 치료에도 신경근병증이 지속되고, 병변이 단일 또는 소수 분절에 국한되며, 뚜렷한 불안정성이나 변형이 없는 경추 추간판 탈출증 또는 추간공 협착 환자가 전형적인 대상입니다.",
      },
      {
        question: "후방 내시경 경추 추간공 확장술을 우선하는 경우는 무엇인가요?",
        answer:
          "경추 정렬이 유지되고 운동 분절 보존이 중요하며, 중심성 추간판 탈출증 같은 전방 병변이 제한적인 외측·추간공 협착에서 후방 내시경 경추 추간공 확장술을 우선 적용합니다.",
      },
      {
        question: "내시경 흉추 감압술의 장점은 무엇인가요?",
        answer:
          "내시경 흉추 감압술은 연부조직 손상을 줄이고 척추주위 근육과 흉곽 구조를 보존하며, 수술 후 통증과 재원 기간을 줄이고 전통적 개흉과 관련된 여러 합병증을 피할 수 있습니다.",
      },
      {
        question: "재발성 요추 추간판 탈출증에도 내시경 추간판절제술이 유효한가요?",
        answer:
          "내시경 요추 추간판절제술은 재발 조각을 표적 제거하면서 반흔 박리를 줄이고 안정 구조를 보존할 수 있어, 재개방 수술과 비교해 적응증 환자에서 유효한 선택입니다.",
      },
      {
        question: "내시경 경추·흉추 수술 후 회복 경과는 어떠한가요?",
        answer:
          "대부분 수술 당일 또는 다음 날 보행이 가능하고, 수일 내 가벼운 일상 활동, 수주 내 일상 기능 회복이 가능합니다. 치료 분절, 기저 질환, 전신 상태에 따라 달라집니다.",
      },
      {
        question: "내시경 척추수술의 금기는 무엇인가요?",
        answer:
          "뚜렷한 척추 불안정성, 재정렬이 필요한 심한 변형, 척추 감염, 일괄 절제가 필요한 종양, 내시경으로 충분한 감압이나 안정화를 얻기 어려운 경우는 금기에 해당합니다.",
      },
      {
        question: "운동 분절 보존 측면에서 내시경 수술과 유합술은 어떻게 다른가요?",
        answer:
          "내시경 척추수술은 원인 병변을 제거하면서 본래의 운동 분절을 보존하는 데 초점을 두며, 적응증 환자에서 유합술과 관련된 강직과 인접 분절 퇴행을 피할 수 있습니다.",
      },
    ],
    footerNote:
      "배준석 원장(Junseok Bae, MD)의 공식 학술·임상 소개 페이지입니다. 서울.",
    footerContact:
      "학술 협력이나 초청은 병원 또는 학회 등 공식 경로로 받습니다.",
    languageSwitchLabel: "EN",
    languageSwitchHref: "/",
  },
};

export const pjkCalculator = {
  href: pjkCalculatorUrl,
  labelEn: "PJKafterASD calculator",
  labelKo: "PJKafterASD 계산기",
};
