import type { Locale } from "./site";

export type ImpactMetric = {
  value: number;
  suffix?: string;
  label: string;
};

export type ExplorerRegion = {
  id: string;
  index: string;
  tab: string;
  title: string;
  focus: string;
  procedures: string[];
  philosophy: string;
  href: string;
  linkLabel: string;
};

export type TimelineItem = {
  year: string;
  title: string;
};

export type ShelfItem = {
  year: string;
  title: string;
  meta: string;
};

export type HonorVisual = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

export type EditorialCopy = {
  impact: ImpactMetric[];
  marquee: string[];
  marqueePause: string;
  marqueePlay: string;
  marqueePauseAria: string;
  marqueePlayAria: string;
  explorerTitle: string;
  explorerSummary: string;
  regions: ExplorerRegion[];
  careerTitle: string;
  careerSummary: string;
  timeline: TimelineItem[];
  badges: string[];
  textbooksTitle: string;
  textbooks: ShelfItem[];
  papersTitle: string;
  papersIntro: string;
  papers: ShelfItem[];
  fullRecordLabel: string;
  honorsTitle: string;
  honors: string[];
  honorVisuals: HonorVisual[];
};

const pubmedUrl = "https://pubmed.ncbi.nlm.nih.gov/?term=Junseok+Bae&sort=date";

export const editorialCopy: Record<Locale, EditorialCopy> = {
  en: {
    impact: [
      { value: 72, label: "Peer-reviewed journal articles" },
      { value: 5, label: "Edited Springer textbooks, 2020–2026" },
      { value: 16, label: "Book chapters" },
      { value: 2022, label: "Parviz Kambin Award" },
    ],
    marquee: [
      "Wooridul Spine Hospital",
      "Neurospine",
      "European Spine Journal",
      "Scoliosis Research Society (SRS)",
      "AO Spine",
      "SMISS",
      "KOMISS",
      "KOSESS",
      "UCSF Visiting Scholar",
      "University of Ulsan",
    ],
    marqueePause: "Pause affiliation ticker",
    marqueePlay: "Play affiliation ticker",
    marqueePauseAria: "Pause affiliation ticker",
    marqueePlayAria: "Play affiliation ticker",
    explorerTitle: "Endoscopic spine surgery specialties",
    explorerSummary:
      "Dr. Junseok Bae specializes in endoscopic lumbar, thoracic, and cervical decompression, minimally invasive spine surgery, and adult spinal deformity surgery.",
    regions: [
      {
        id: "lumbar",
        index: "01",
        tab: "Lumbar",
        title: "Lumbar endoscopy",
        focus:
          "Lumbar care focuses on endoscopic discectomy, stenosis decompression, and recurrent disc herniation while limiting tissue disruption.",
        procedures: [
          "Endoscopic lumbar discectomy, including TELD",
          "Endoscopic lumbar decompression for spinal stenosis",
          "Management of recurrent lumbar disc herniation",
          "Transforaminal endoscopic lumbar approaches, including TELF where fusion is indicated",
        ],
        philosophy:
          "The aim is targeted removal of the compressive pathology while preserving stabilizing structures whenever the anatomy allows.",
        href: "/endoscopic-lumbar-spine-surgery/",
        linkLabel: "Endoscopic lumbar spine surgery overview",
      },
      {
        id: "thoracic",
        index: "02",
        tab: "Thoracic",
        title: "Thoracic endoscopy",
        focus:
          "Thoracic endoscopy with navigation (TETD) is used for selected thoracic disc herniation and decompression, including myelopathy.",
        procedures: [
          "Full-endoscopic thoracic discectomy",
          "Thoracic endoscopy with navigation (TETD)",
          "Endoscopic thoracic decompression for myelopathy",
          "Trans-superior articular process approach for selected thoracic discs",
        ],
        philosophy:
          "Thoracic work is planned to reach the disc or canal while limiting the tissue disruption of traditional open thoracic approaches.",
        href: "/endoscopic-thoracic-spine-surgery/",
        linkLabel: "Endoscopic thoracic spine surgery overview",
      },
      {
        id: "cervical",
        index: "03",
        tab: "Cervical",
        title: "Cervical endoscopy",
        focus:
          "Anterior and posterior endoscopic cervical decompression are used for selected disc and foraminal pathology when motion preservation is appropriate.",
        procedures: [
          "Anterior endoscopic cervical decompression",
          "Posterior endoscopic cervical foraminotomy and decompression",
          "Motion-preserving cervical decompression for radiculopathy",
        ],
        philosophy:
          "The approach is chosen from the location of compression, alignment, and the goal of preserving motion in selected patients.",
        href: "/endoscopic-cervical-spine-surgery/",
        linkLabel: "Endoscopic cervical spine surgery overview",
      },
      {
        id: "deformity",
        index: "04",
        tab: "Adult deformity",
        title: "Adult spinal deformity",
        focus:
          "Adult spinal deformity care includes minimally invasive and hybrid constructs for selected coronal and sagittal imbalance, with risk-stratified PJK/PJF planning.",
        procedures: [
          "Minimally invasive deformity surgery",
          "Hybrid constructs for moderate sagittal imbalance",
          "OLIF / DLIF in selected minimally invasive reconstructions",
          "Ligament reconstruction as part of selected spinal reconstruction",
        ],
        philosophy:
          "Planning uses SRS-based alignment goals and clinical assessment of proximal junctional kyphosis and failure.",
        href: "/adult-spinal-deformity-surgery/",
        linkLabel: "Adult spinal deformity surgery overview",
      },
    ],
    careerTitle: "Career and editorial timeline",
    careerSummary:
      "Hospital leadership, fellowship education, visiting scholarship, and journal editorships are listed in chronological order.",
    timeline: [
      { year: "2014", title: "Co-Director, Wooridul MISS Fellowship Program" },
      { year: "2015", title: "Visiting Scholar (Research Fellowship), UCSF" },
      { year: "2015–", title: "Adjunct Professor, University of Ulsan College of Medicine" },
      { year: "2016", title: "Best Paper Award, SMISS, Las Vegas" },
      {
        year: "2017–2023",
        title: "President, Wooridul Spine Hospital (Cheongdam, Seoul)",
      },
      { year: "2020–", title: "Executive Editor, Neurospine" },
      {
        year: "2022",
        title: "Chair, AO Spine Davos Course · The Parviz Kambin Award",
      },
      {
        year: "2023–",
        title:
          "Honorary President, Wooridul Spine Hospital · Shinbi Academic Award (KSNS)",
      },
      { year: "2026–", title: "Associate Editor, European Spine Journal" },
      {
        year: "2026",
        title:
          "WSC Best Paper Award · 1st World Spinoscopy Congress & 25th KOMISS Symposium",
      },
    ],
    badges: [
      "Active Fellow, Scoliosis Research Society (SRS)",
      "ORCID 0000-0003-0042-7242",
    ],
    textbooksTitle: "Edited Springer textbooks",
    textbooks: [
      {
        year: "2026",
        title: "Ligament Reconstruction for Spine",
        meta: "Springer Singapore",
      },
      {
        year: "2023",
        title: "Transforaminal Endoscopy for Lumbar Spine",
        meta: "Springer",
      },
      {
        year: "2023",
        title: "Endoscopic Procedures on the Spine, 2nd ed.",
        meta: "Springer",
      },
      { year: "2021", title: "Laser Spine Surgery", meta: "Springer" },
      {
        year: "2020",
        title: "Minimally Invasive Thoracic Spine Surgery",
        meta: "Springer",
      },
    ],
    papersTitle: "Featured recent papers",
    papersIntro:
      "A curated selection of 2025–2026 peer-reviewed papers. The October 2026 CV records 72 journal articles in total.",
    papers: [
      {
        year: "2026",
        title:
          "Comparable outcomes for full-endoscopic thoracic discectomy and open thoracotomy for myelopathic thoracic disc herniations regardless of radiological severity",
        meta: "Neurosurg Focus, Oct 2026; 61(4):E15",
      },
      {
        year: "2026",
        title:
          "The orphaned innovation: Cost, structural barriers, and global system shifts prompting reimbursement reform in endoscopic spine surgery—Insights from 1.2 million cases",
        meta: "Int J Spine Surg, Jul 2026",
      },
      {
        year: "2025",
        title:
          "Long-term outcomes of multilevel anterior cervical osteotomy and posterior instrumentation for OPLL-induced myelopathy with cervical kyphosis",
        meta: "Neurospine, 2025; 22(3):623–630",
      },
      {
        year: "2025",
        title:
          "To fuse or not to fuse: Surgical strategies for recurrent lumbar disc herniation from a 16-nation study",
        meta: "J Neurosurg Spine, Sep 2025",
      },
      {
        year: "2025",
        title:
          "Transforaminal endoscopic thoracic discectomy is more cost-effective than microdiscectomy for symptomatic disc herniations",
        meta: "Neurospine, 2025; 22(1):118–127",
      },
      {
        year: "2025",
        title:
          "Technique and outcomes of trans-superior articular process approach for endoscopic thoracic discectomy",
        meta: "J Neurosurg Spine, Mar 2025",
      },
    ],
    fullRecordLabel: "Full publication record on PubMed",
    honorsTitle: "Selected honors",
    honors: [
      "The Parviz Kambin Award (PASMISS, 2022)",
      "WSC Best Paper Award (1st World Spinoscopy Congress & 25th KOMISS Symposium, 2026)",
      "5,000+ Full Endoscopic Spine Surgeries Milestone Recognition (joimax)",
      "Shinbi Academic Award (KSNS, 2023)",
      "SMISS Best Paper Award (2016)",
      "Doctor of the Year, Wooridul Spine Hospital (2018, 2019, 2020, 2022)",
    ],
    honorVisuals: [
      {
        src: "/images/parviz-kambin-award-2022.webp",
        width: 1152,
        height: 864,
        title: "Parviz Kambin Award (2022)",
        caption:
          "Trophy and certificate from PASMISS 2022 / ESPINEA (Singapore), inaugurated and sponsored by joimax® in recognition of scientific and educational dedication to endoscopic spinal surgery.",
        alt: "Parviz Kambin Award 2022 trophy and certificate awarded to Junseok Bae, MD at PASMISS 2022 in Singapore",
      },
      {
        src: "/images/endoscopic-5000-cases-trophy.webp",
        width: 1152,
        height: 864,
        title: "5,000+ Full Endoscopic Spine Surgeries",
        caption:
          "Golden endoscope milestone trophy and congratulatory card from joimax® recognizing over 5,000 full-endoscopic spine procedures (following the 1,000-case milestone).",
        alt: "joimax golden endoscope milestone trophy recognizing 5,000+ full endoscopic spine surgeries",
      },
      {
        src: "/images/wsc-best-paper-award-2026.webp",
        width: 1152,
        height: 864,
        title: "WSC Best Paper Award (2026)",
        caption:
          "Certificate presented at the 1st World Spinoscopy Congress & 25th KOMISS Symposium (November 27–28, 2026, Songdo ConvensiA, Incheon, Korea).",
        alt: "WSC Best Paper Award 2026 certificate presented to Junseok Bae at the 1st World Spinoscopy Congress and 25th KOMISS Symposium",
      },
    ],
  },
  ko: {
    impact: [
      { value: 72, label: "국제 학술 논문" },
      { value: 5, label: "Springer 영문 교과서 편저, 2020–2026" },
      { value: 16, label: "교과서 장 집필" },
      { value: 2022, label: "파비즈 캄빈상" },
    ],
    marquee: [
      "우리들병원",
      "Neurospine",
      "European Spine Journal",
      "Scoliosis Research Society (SRS)",
      "AO Spine",
      "SMISS",
      "KOMISS",
      "KOSESS",
      "UCSF Visiting Scholar",
      "울산대학교",
    ],
    marqueePause: "일시정지",
    marqueePlay: "재생",
    marqueePauseAria: "소속 목록 자동 스크롤 일시정지",
    marqueePlayAria: "소속 목록 자동 스크롤 재생",
    explorerTitle: "내시경 척추수술 전문 분야",
    explorerSummary:
      "요추·흉추·경추 내시경 감압술, 최소침습 척추수술, 성인 척추변형 수술을 주력 분야로 다룹니다.",
    regions: [
      {
        id: "lumbar",
        index: "01",
        tab: "요추",
        title: "요추 내시경",
        focus:
          "요추 진료는 내시경 추간판절제술, 협착 감압, 재발성 추간판 탈출증을 조직 손상을 줄이는 방향으로 다룹니다.",
        procedures: [
          "내시경 요추 추간판절제술(TELD 포함)",
          "척추관 협착증에 대한 내시경 요추 감압술",
          "재발성 요추 추간판 탈출증 치료",
          "유합이 필요한 경우의 경추간공 내시경 요추 접근(TELF 포함)",
        ],
        philosophy:
          "해부학적으로 가능한 범위에서 압박 병변을 표적 제거하면서 안정 구조를 보존하는 것을 목표로 합니다.",
        href: "/ko/endoscopic-lumbar-spine-surgery/",
        linkLabel: "내시경 요추 수술 안내",
      },
      {
        id: "thoracic",
        index: "02",
        tab: "흉추",
        title: "흉추 내시경",
        focus:
          "내비게이션 보조 흉추 내시경(TETD)은 적응증에 해당하는 흉추 추간판 탈출증과 척수증 감압에 사용합니다.",
        procedures: [
          "완전 내시경 흉추 추간판절제술",
          "내비게이션 보조 흉추 내시경(TETD)",
          "척수증에 대한 내시경 흉추 감압술",
          "적응증에 해당하는 흉추 병변의 상관절돌기 경유 접근",
        ],
        philosophy:
          "전통적 개방 흉추 접근의 조직 손상을 줄이면서 추간판 또는 척추관에 도달하도록 계획합니다.",
        href: "/ko/endoscopic-thoracic-spine-surgery/",
        linkLabel: "내시경 흉추 수술 안내",
      },
      {
        id: "cervical",
        index: "03",
        tab: "경추",
        title: "경추 내시경",
        focus:
          "운동 분절 보존이 적절한 적응증의 추간판·추간공 병변에 전방 및 후방 내시경 경추 감압술을 적용합니다.",
        procedures: [
          "전방 내시경 경추 감압술",
          "후방 내시경 경추 추간공 확장술 및 감압술",
          "신경근병증에 대한 운동 보존 경추 감압",
        ],
        philosophy:
          "압박 위치, 정렬, 적응증 환자에서의 운동 보존 목표에 따라 접근을 정합니다.",
        href: "/ko/endoscopic-cervical-spine-surgery/",
        linkLabel: "내시경 경추 수술 안내",
      },
      {
        id: "deformity",
        index: "04",
        tab: "성인 척추변형",
        title: "성인 척추변형",
        focus:
          "성인 척추변형에서는 병변 특성에 맞춘 관상면·시상면 불균형에 최소침습·하이브리드 고정을 적용하고, PJK/PJF 위험을 층화해 계획합니다.",
        procedures: [
          "최소침습 척추변형 수술",
          "중등도 시상면 불균형의 하이브리드 고정",
          "병변 특성에 맞춘 최소침습 재건의 OLIF / DLIF",
          "병변 특성에 맞춘 척추 재건에서의 인대 재건",
        ],
        philosophy:
          "SRS 기준 정렬 목표와 근위부 이행부 후만·실패에 대한 임상 평가를 바탕으로 계획합니다.",
        href: "/ko/adult-spinal-deformity-surgery/",
        linkLabel: "성인 척추변형 수술 안내",
      },
    ],
    careerTitle: "주요 경력 및 학술 활동",
    careerSummary:
      "병원 보직, 팰로우십 교육, 방문 연구, 학술지 편집 이력을 시간 순으로 정리했습니다.",
    timeline: [
      { year: "2014", title: "국제팰로우십 공동디렉터, 우리들병원" },
      { year: "2015", title: "UCSF 방문학자(연구 팰로우십)" },
      { year: "2015–", title: "울산대학교 의과대학 겸임교수" },
      { year: "2016", title: "SMISS 최우수 논문상, 라스베이거스" },
      { year: "2017–2023", title: "전 병원장, 서울 청담우리들병원" },
      { year: "2020–", title: "Neurospine 편집위원" },
      { year: "2022", title: "AO Spine Davos Course 좌장 · 파비즈 캄빈상" },
      {
        year: "2023–",
        title:
          "명예원장, 서울 청담우리들병원 · 신비학술상 (대한척추신경외과학회)",
      },
      { year: "2026–", title: "European Spine Journal 부편집위원" },
      {
        year: "2026",
        title:
          "WSC 최우수 논문상 · 제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄",
      },
    ],
    badges: [
      "국제척추측만증연구학회(SRS) 정회원",
      "ORCID 0000-0003-0042-7242",
    ],
    textbooksTitle: "Springer 편저 교과서",
    textbooks: [
      {
        year: "2026",
        title: "Ligament Reconstruction for Spine",
        meta: "Springer Singapore",
      },
      {
        year: "2023",
        title: "Transforaminal Endoscopy for Lumbar Spine",
        meta: "Springer",
      },
      {
        year: "2023",
        title: "Endoscopic Procedures on the Spine, 2nd ed.",
        meta: "Springer",
      },
      { year: "2021", title: "Laser Spine Surgery", meta: "Springer" },
      {
        year: "2020",
        title: "Minimally Invasive Thoracic Spine Surgery",
        meta: "Springer",
      },
    ],
    papersTitle: "최근 주요 논문",
    papersIntro:
      "2025–2026년 국제 학술지 게재 논문 중 대표 연구를 선별했습니다. 국제 동료심사 논문 총 72편을 발표했습니다.",
    papers: [
      {
        year: "2026",
        title:
          "Comparable outcomes for full-endoscopic thoracic discectomy and open thoracotomy for myelopathic thoracic disc herniations regardless of radiological severity",
        meta: "Neurosurg Focus, Oct 2026; 61(4):E15",
      },
      {
        year: "2026",
        title:
          "The orphaned innovation: Cost, structural barriers, and global system shifts prompting reimbursement reform in endoscopic spine surgery—Insights from 1.2 million cases",
        meta: "Int J Spine Surg, Jul 2026",
      },
      {
        year: "2025",
        title:
          "Long-term outcomes of multilevel anterior cervical osteotomy and posterior instrumentation for OPLL-induced myelopathy with cervical kyphosis",
        meta: "Neurospine, 2025; 22(3):623–630",
      },
      {
        year: "2025",
        title:
          "To fuse or not to fuse: Surgical strategies for recurrent lumbar disc herniation from a 16-nation study",
        meta: "J Neurosurg Spine, Sep 2025",
      },
      {
        year: "2025",
        title:
          "Transforaminal endoscopic thoracic discectomy is more cost-effective than microdiscectomy for symptomatic disc herniations",
        meta: "Neurospine, 2025; 22(1):118–127",
      },
      {
        year: "2025",
        title:
          "Technique and outcomes of trans-superior articular process approach for endoscopic thoracic discectomy",
        meta: "J Neurosurg Spine, Mar 2025",
      },
    ],
    fullRecordLabel: "PubMed에서 전체 논문 기록 보기",
    honorsTitle: "주요 수상",
    honors: [
      "파비즈 캄빈상(PASMISS, 2022)",
      "WSC 최우수 논문상 (제1회 World Spinoscopy Congress · 제25회 KOMISS 심포지엄, 2026)",
      "전내시경 척추수술 5,000례 이상 달성 기념 트로피 (joimax)",
      "신비학술상 (대한척추신경외과학회, 2023)",
      "SMISS 최우수 논문상(2016)",
      "우리들병원 올해의 의사상(2018, 2019, 2020, 2022)",
    ],
    honorVisuals: [
      {
        src: "/images/parviz-kambin-award-2022.webp",
        width: 1152,
        height: 864,
        title: "파비즈 캄빈상 (2022)",
        caption:
          "내시경 척추수술 분야의 학술·교육적 공로를 인정받아 싱가포르 PASMISS 2022(ESPINEA·joimax®)에서 수상한 트로피와 상장입니다.",
        alt: "2022년 싱가포르 PASMISS에서 배준석 원장이 수상한 파비즈 캄빈상 트로피와 상장",
      },
      {
        src: "/images/endoscopic-5000-cases-trophy.webp",
        width: 1152,
        height: 864,
        title: "내시경 척추수술 5,000례 이상 달성",
        caption:
          "1,000례에 이어 5,000례 이상의 전내시경 척추수술 임상 성과를 기념해 joimax®에서 수여한 황금 내시경 트로피와 축하카드입니다.",
        alt: "전내시경 척추수술 5,000례 이상 달성 기념 joimax 황금 내시경 트로피와 축하카드",
      },
      {
        src: "/images/wsc-best-paper-award-2026.webp",
        width: 1152,
        height: 864,
        title: "WSC 최우수 논문상 (2026)",
        caption:
          "2026년 11월 27–28일 인천 송도컨벤시아에서 열린 제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄에서 수상한 Best Paper Award 상장입니다.",
        alt: "제1회 World Spinoscopy Congress 및 제25회 KOMISS 심포지엄에서 배준석 원장이 수상한 WSC Best Paper Award 2026 상장",
      },
    ],
  },
};

export const pubmedRecordUrl = pubmedUrl;
