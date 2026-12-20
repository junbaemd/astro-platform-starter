const SITE_URL = "https://junspine.com";
const PERSON_ID = `${SITE_URL}/#junseok-bae`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const PROFILE_ID = `${SITE_URL}/#profile`;
const HOSPITAL_ID = `${SITE_URL}/#wooridul-spine-hospital`;
const FAQ_ID = `${SITE_URL}/#faq`;

const personRef = {
  "@id": PERSON_ID,
  "@type": ["Physician", "Person"],
  name: "Junseok Bae, MD",
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: "Junseok Bae, MD",
      alternateName: ["junspine.com", "배준석"],
      description:
        "Official academic and clinical profile of Junseok Bae, MD (배준석), endoscopic and minimally invasive spine surgeon at Wooridul Spine Hospital, Seoul.",
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
      about: { "@id": PERSON_ID },
    },
    {
      "@type": "ProfilePage",
      "@id": PROFILE_ID,
      url: `${SITE_URL}/`,
      name: "Junseok Bae, MD – Endoscopic & Minimally Invasive Spine Surgeon",
      description:
        "Profile page for Junseok Bae, MD (배준석), Honorary President and Director of the Research Center at Wooridul Spine Hospital, Seoul.",
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": ["Physician", "Person"],
      "@id": PERSON_ID,
      name: "Junseok Bae, MD",
      alternateName: ["Junseok Bae", "Bae Junseok", "Jun Bae", "배준석"],
      givenName: "Junseok",
      familyName: "Bae",
      additionalName: "배준석",
      honorificSuffix: "MD, PhD",
      jobTitle: [
        "Honorary President, Wooridul Spine Hospital, Seoul",
        "Director of the Research Center, Wooridul Spine Hospital, Seoul",
        "Spine Surgeon, Endoscopic & Minimally Invasive Spine Specialist",
      ],
      url: `${SITE_URL}/`,
      description:
        "Dr. Junseok Bae (배준석) is a spine surgeon based in Seoul, Republic of Korea, specializing in endoscopic lumbar, thoracic, and cervical (anterior and posterior) decompression, minimally invasive spine surgery, and adult spinal deformity surgery with SRS-based alignment goals. He is Honorary President and Director of the Research Center at Wooridul Spine Hospital, Seoul, and previously served as President of Wooridul Spine Hospital, Seoul for 7 years starting in 2017. He is Executive Editor of Neurospine and Associate Editor of European Spine Journal (Endoscopy / Minimally Invasive Spine section, since November 2026).",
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
          name: "Endoscopic spine surgery",
        },
        {
          "@type": "MedicalSpecialty",
          name: "Minimally invasive spine surgery",
        },
        {
          "@type": "MedicalSpecialty",
          name: "Adult spinal deformity surgery",
        },
      ],
      hospitalAffiliation: { "@id": HOSPITAL_ID },
      affiliation: [
        { "@id": HOSPITAL_ID },
        {
          "@type": "MedicalOrganization",
          name: "Cheongdam Wooridul Spine Hospital",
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
          roleName: "Executive Editor",
          memberOf: {
            "@type": "Periodical",
            name: "Neurospine",
          },
        },
        {
          "@type": "OrganizationRole",
          roleName:
            "Associate Editor, Endoscopy / Minimally Invasive Spine section",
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
          name: "Spine Surgeon",
          occupationLocation: {
            "@type": "Country",
            name: "Republic of Korea",
          },
        },
        {
          "@type": "Role",
          roleName: "Honorary President",
          description:
            "Honorary President (명예원장) of Wooridul Spine Hospital, Seoul. Served as President (병원장) of Wooridul Spine Hospital, Seoul for 7 years starting in 2017.",
        },
        {
          "@type": "Role",
          roleName: "Director of the Research Center",
          description:
            "Director of the Research Center, Wooridul Spine Hospital, Seoul.",
        },
      ],
      knowsAbout: [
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
      mainEntityOfPage: { "@id": PROFILE_ID },
    },
    {
      "@type": ["MedicalOrganization", "Hospital"],
      "@id": HOSPITAL_ID,
      name: "Wooridul Spine Hospital",
      alternateName: "Cheongdam Wooridul Spine Hospital",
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
      name: "Endoscopic Lumbar Discectomy",
      bodyLocation: "Lumbar spine",
      howPerformed:
        "Minimally invasive endoscopic removal of herniated lumbar disc material via small portals, usually through a transforaminal or interlaminar approach.",
      procedureType: "Endoscopic spine surgery",
    },
    {
      "@type": "MedicalProcedure",
      "@id": `${SITE_URL}/#procedure-endoscopic-thoracic-decompression`,
      name: "Endoscopic Thoracic Decompression",
      bodyLocation: "Thoracic spine",
      howPerformed:
        "Endoscopic decompression of thoracic spinal canal or foraminal stenosis using uniportal or biportal transforaminal approaches, often with navigation (TETD).",
      procedureType: "Endoscopic spine surgery",
    },
    {
      "@type": "MedicalProcedure",
      "@id": `${SITE_URL}/#procedure-anterior-endoscopic-cervical-decompression`,
      name: "Anterior Endoscopic Cervical Decompression",
      bodyLocation: "Cervical spine",
      howPerformed:
        "Anterior endoscopic decompression of cervical disc herniation or foraminal stenosis through minimally invasive anterior neck portals.",
      procedureType: "Endoscopic cervical spine surgery",
    },
    {
      "@type": "MedicalProcedure",
      "@id": `${SITE_URL}/#procedure-posterior-endoscopic-cervical-decompression`,
      name: "Posterior Endoscopic Cervical Decompression",
      bodyLocation: "Cervical spine",
      howPerformed:
        "Posterior endoscopic cervical foraminotomy or canal decompression using a minimally invasive posterior approach to relieve nerve root compression.",
      procedureType: "Endoscopic cervical spine surgery",
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-petd-upper-midthoracic-2019`,
      name: "Percutaneous Endoscopic Thoracic Discectomy in the Upper and Midthoracic Spine: A Technical Note",
      author: [personRef],
      datePublished: "2019",
      isPartOf: { "@type": "Periodical", name: "Neurospine" },
      about: [
        "Percutaneous endoscopic thoracic discectomy",
        "Upper thoracic spine",
        "Midthoracic spine",
        "Thoracic disc herniation",
        "Endoscopic spine surgery",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-tetd-foraminoplasty-2020`,
      name: "Transforaminal Endoscopic Thoracic Discectomy with Foraminoplasty for the Treatment of Thoracic Disc Herniation",
      author: [personRef],
      datePublished: "2020",
      isPartOf: { "@type": "Periodical", name: "Journal of Spine Surgery" },
      about: [
        "Transforaminal endoscopic thoracic discectomy",
        "Foraminoplasty",
        "Thoracic disc herniation",
        "Minimally invasive surgery",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-ptelif-2017`,
      name: "Percutaneous Transforaminal Endoscopic Lumbar Interbody Fusion: Clinical and Radiological Results of Mean 46-Month Follow-Up",
      author: [personRef],
      datePublished: "2017",
      isPartOf: {
        "@type": "Periodical",
        name: "BioMed Research International",
      },
      about: [
        "Percutaneous transforaminal endoscopic lumbar interbody fusion",
        "Lumbar fusion",
        "Degenerative lumbar disease",
        "Long-term clinical and radiological outcomes",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-miss-asd-2018`,
      name: "Minimally Invasive Spinal Surgery for Adult Spinal Deformity",
      author: [personRef],
      datePublished: "2018",
      isPartOf: { "@type": "Periodical", name: "Neurospine" },
      about: [
        "Adult spinal deformity",
        "Minimally invasive spine surgery",
        "Hybrid and staged constructs",
        "Radiographic alignment",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-acf-vs-pcf-2019`,
      name: "Comparison of Anterior Cervical Foraminotomy and Posterior Cervical Foraminotomy for Treating Single Level Unilateral Cervical Radiculopathy",
      author: [personRef],
      datePublished: "2019",
      isPartOf: { "@type": "Periodical", name: "Spine" },
      about: [
        "Anterior cervical foraminotomy",
        "Posterior cervical foraminotomy",
        "Cervical radiculopathy",
        "Motion-preserving cervical surgery",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-pjk-calculator-2023`,
      name: "Development and Validation of an Online Calculator to Predict Proximal Junctional Kyphosis After Adult Spinal Deformity Surgery Using Machine Learning",
      author: [
        { "@type": "Person", name: "Chang-Hyun Lee" },
        personRef,
      ],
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
    {
      "@type": "ScholarlyArticle",
      "@id": `${SITE_URL}/#article-tetd-cost-effectiveness-2025`,
      name: "Transforaminal Endoscopic Thoracic Discectomy Is More Cost-Effective Than Microdiscectomy for Symptomatic Disc Herniations",
      author: [personRef],
      datePublished: "2025",
      isPartOf: { "@type": "Periodical", name: "Neurospine" },
      about: [
        "Transforaminal endoscopic thoracic discectomy",
        "Microdiscectomy",
        "Thoracic disc herniation",
        "Cost-effectiveness",
        "Endoscopic spine surgery",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      url: `${SITE_URL}/#faq`,
      isPartOf: { "@id": PROFILE_ID },
      mainEntity: [
        {
          "@type": "Question",
          name: "Which patients are candidates for anterior endoscopic cervical decompression?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Typical candidates are patients with cervical disc herniation or foraminal stenosis causing radiculopathy who have persistent symptoms despite conservative treatment, with pathology localized to a single or limited number of levels and without significant instability or deformity.",
          },
        },
        {
          "@type": "Question",
          name: "When is posterior endoscopic cervical foraminotomy preferred over anterior approaches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Posterior endoscopic cervical foraminotomy is often preferred for lateral or foraminal stenosis in patients with preserved cervical alignment when motion preservation is desired and anterior pathology such as central disc herniation is limited.",
          },
        },
        {
          "@type": "Question",
          name: "What are the advantages of endoscopic thoracic decompression compared with open surgery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Endoscopic thoracic decompression minimizes soft tissue disruption, preserves paraspinal musculature and thoracic structures, reduces postoperative pain, shortens hospital stay, and avoids many thoracotomy-related complications seen with traditional open approaches.",
          },
        },
        {
          "@type": "Question",
          name: "Is endoscopic lumbar discectomy effective for recurrent disc herniation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Endoscopic lumbar discectomy is an effective option for recurrent disc herniation, allowing targeted removal of recurrent fragments while minimizing scar tissue disruption and preserving stabilizing structures compared with repeat open surgery.",
          },
        },
        {
          "@type": "Question",
          name: "What is the expected recovery timeline after endoscopic cervical or thoracic surgery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most patients are able to ambulate on the day of surgery or the next day, return to light daily activities within several days, and resume normal function within a few weeks, depending on the level treated, underlying pathology, and overall health status.",
          },
        },
        {
          "@type": "Question",
          name: "Are there patients who should not undergo endoscopic spine surgery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Contraindications include marked spinal instability, significant deformity requiring realignment, spinal infection, tumors requiring en bloc resection, or situations where endoscopy cannot provide adequate decompression or stabilization.",
          },
        },
        {
          "@type": "Question",
          name: "How does endoscopic spine surgery compare to fusion surgery in terms of motion preservation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Endoscopic spine surgery focuses on removing the offending pathology while preserving native motion segments, avoiding the stiffness and adjacent segment degeneration associated with fusion procedures in appropriately selected patients.",
          },
        },
      ],
    },
    {
      "@type": "SiteNavigationElement",
      name: [
        "Home",
        "Clinical Expertise",
        "Research",
        "Lectures",
        "Patients",
        "FAQ",
      ],
      url: [
        `${SITE_URL}/`,
        `${SITE_URL}/#clinical-expertise`,
        `${SITE_URL}/#research`,
        `${SITE_URL}/#lectures`,
        `${SITE_URL}/#patients`,
        `${SITE_URL}/#faq`,
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Patients",
          item: `${SITE_URL}/#patients`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Endoscopic Spine Surgery FAQ",
          item: `${SITE_URL}/#faq`,
        },
      ],
    },
  ],
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
