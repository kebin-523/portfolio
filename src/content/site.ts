// 화면 문구. 출처는 brand.md 8장과 설계 문서(docs/superpowers/specs/2026-12-23-portfolio-skeleton-design.md)

export const site = {
  name: "김은빈",
  role: "프로덕트 디자이너",
  navTitle: "kebin's digging note", // 상단 메뉴 왼쪽
  oneLiner:
    "근거로 문제를 정하고, 결정마다 이유를 남기며, AI와 함께 실제로 작동하는 서비스까지 만드는 프로덕트 디자이너",
};

export const hero = {
  lines: [
    ["근거로", "문제를", "정하고,"],
    ["결정마다", "이유를", "남기며,"],
    ["실제로", "작동하는", "서비스까지", "만듭니다."],
  ],
  hint: "스크롤해서 대표 역량 보기",
};

export type Capability = {
  name: string;
  sentence: string;
  evidence: string;
  tone: "pink" | "mint" | "lime";
};

export const capabilities: Capability[] = [
  {
    name: "흐름과 정보 구조 설계",
    sentence: "사용자가 궁금해하는 순서대로 화면을 짜요.",
    evidence: "기존 4단계 흐름을 입력 2단계로 줄임",
    tone: "pink",
  },
  {
    name: "이유가 분명한 디자인 결정",
    sentence: "대안을 비교하고, 고른 이유를 설명할 수 있어요.",
    evidence: "히트맵 대신 추천 카드를 먼저 보여 줌",
    tone: "mint",
  },
  {
    name: "디자인 기준의 문서화와 시스템화",
    sentence: "기준을 문서와 토큰으로 만들어 끝까지 지켜요.",
    evidence: "입력칸 테두리 문제를 토큰 단위로 고쳐 모든 입력칸에 반영",
    tone: "lime",
  },
];

export const sectionTitles = {
  projects: { muted: "프로젝트.", main: "흩어진 정보를 다음 행동 하나로" },
  about: { muted: "소개.", main: "기준을 만들고 끝까지 지킵니다" },
  contact: { muted: "연락.", main: "다음 이야기를 기다립니다" },
};

export const about = {
  paragraphs: [
    "흩어진 정보를 사용자의 다음 행동 하나로 정리하는 일을 좋아합니다. 공항 마중 시각을 알려 주는 「마중」과, 약속을 당일 코스로 이어 주는 「콕콕」을 기획부터 배포까지 만들었습니다.",
    "결정할 때는 대안을 비교하고 그 이유를 기록합니다. 색·글자·문구의 기준은 문서와 디자인 토큰으로 만들어 끝까지 지킵니다. AI와 일할 때도 같은 기준으로 일하도록 규칙과 기록 장치를 직접 설계하고, 디자인 판단은 제가 내립니다.",
    "지금은 검증한 뒤 다시 고치는 반복과, AI 기능의 경험을 설계하는 일을 다음 목표로 두고 있습니다.",
  ],
  toolsTitle: "쓸 줄 아는 도구",
  tools: ["Claude Code", "Claude Design", "Vercel", "Figma"],
  aiTitle: "AI를 이렇게 써요",
  aiSteps: [
    {
      step: "화면 설계",
      tools: "Claude Design, Figma",
      text: "Claude Design으로 만든 시안에서 시작해, 사용자가 궁금해하는 순서에 맞게 흐름과 정보 구조를 직접 고칩니다. Figma로 최종 화면 시안을 정리합니다.",
    },
    {
      step: "기준 문서화",
      tools: "Claude Code",
      text: "기능 규칙과 화면 규칙을 문서로 나눠 AI에게 주고, 두 문서가 부딪치면 어느 쪽을 따를지 미리 정해 둡니다. 색·글자 기준은 디자인 토큰으로 만들어 모든 화면에 같은 값이 쓰이게 합니다.",
    },
    {
      step: "구현과 기록",
      tools: "Claude Code",
      text: "만드는 동안 프롬프트와 바뀐 파일이 자동으로 기록되게 하고, 기록이 빠지면 알림을 받습니다. 디자인 결정과 AI 작업 회고는 정해 둔 명령으로 남깁니다.",
    },
    {
      step: "검토와 배포",
      tools: "Claude Code, Vercel",
      text: "AI가 짚은 문제는 제가 검토한 뒤 고치고, 375px 휴대폰 화면으로 테스트한 뒤 Vercel로 배포합니다.",
    },
  ],
};

export const contact = {
  email: { label: "이메일", value: "kev00@naver.com", href: "mailto:kev00@naver.com" },
  github: { label: "GitHub", value: "kebin-523", href: "https://github.com/kebin-523" },
};
