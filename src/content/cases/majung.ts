// 마중 케이스 상세. 구조·문장은 사용자가 준 레퍼런스 이미지, 결과 숫자는 brand.md.
// 설계: docs/superpowers/specs/2026-12-23-majung-case-design.md
import type { CaseStudy } from "./types";

export const majungCase: CaseStudy = {
  eyebrow: "1차 프로젝트",
  summary:
    "항공편 도착 시각과 내 이동 시간을 연결해, 마중 나가는 사람에게 \"지금 언제 나가야 하는지\" 알려 주는 모바일 웹 서비스",
  cover: {
    src: "/projects/majung/cover.png",
    alt: "마중 홈 화면과 항공편 상세 화면",
    width: 1920,
    height: 1440,
  },

  problem: {
    quote: "\"비행기 도착 시간은 늦어지기도, 빨라지기도 한다. 마중객은 그때마다 직접 계산해야 했다.\"",
    context: [
      { label: "누가", text: "가족·지인을 공항에 마중 나가는 사람이" },
      { label: "어떤 상황에서", text: "항공 앱으로 도착 시각을, 지도 앱으로 이동 시간을 따로 확인하고" },
      { label: "왜 불편했나", text: "출발 시각을 직접 계산해야 하고, 도착 시간이 바뀌면 처음부터 다시 해야 했어요." },
    ],
    story: "동생을 두 번 마중 나갔다가 한 번은 1시간을 기다리고, 한 번은 동생을 기다리게 한 경험에서 시작했어요.",
    stats: [
      { value: "66.7%", label: "도착 시간 변경을 공항에 도착한 뒤에 알게 됨" },
      { value: "54.5%", label: "마중 타이밍이 너무 일찍 (적절했다는 응답은 18.2%)" },
      { value: "54.5%", label: "가장 예측하기 어려운 것으로 \"비행기 실제 도착 시간\"을 꼽음" },
    ],
    source: "마중 경험자 설문 결과 · 겪은 불편: 시간 낭비, 주차비, 피로, 다른 일정 차질, 탑승객에게 미안함",
  },

  role: {
    line: "역할: 기획 · 디자인 · 개발 · 개인 프로젝트",
    decisions: [
      {
        title: "앱 대신 모바일 웹",
        text: "마중은 특정 날짜에 집중해서 쓰는 서비스라, 설치 없이 링크로 바로 시작하게 했어요.",
      },
      {
        title: "푸시 알림은 2차로",
        text: "핵심 흐름(항공편 → 출발지 → 추천 출발 시각)을 먼저 완성하려고, 알림은 화면 안 안내로 대신했어요.",
      },
      {
        title: "빨간 경고 대신 차분한 Dusk Blue",
        text: "도착 시간이 바뀌어도 불안을 키우지 않도록, 바뀐 내용을 취소선 + 화살표 + 문구로 먼저 보여줬어요. 추천은 항상 '예상'으로 표시해요.",
      },
      {
        title: "보딩패스 모양 + 시간 순서 블록",
        text: "정보는 그대로 두고 모양만 항공권으로 바꿔 시그니처를 만들고, 추천 출발과 예상 만남 시각을 같은 크기로 맨 위에 두었어요.",
      },
    ],
  },

  process: {
    intro:
      "AI에게 규칙 문서를 먼저 주고 만들었어요. 인천공항 오픈 API와 카카오 REST API를 연결해 항공편·장소 검색을 구현했어요.",
    ai: {
      title: "AI가 한 것",
      items: [
        "CLAUDE.md(기능·데이터 규칙)와 DesignGuide.md(색·글자·문구·상태)를 기준으로 화면과 기능 구현",
        "/frontend-design 스킬로 디자인 수정",
        "prompt.md로 새 대화에 맥락 인수인계",
      ],
    },
    mine: {
      title: "내가 결정한 것",
      items: [
        "규칙 문서 작성과 우선순위: 충돌하면 디자인은 가이드, 기능은 CLAUDE.md",
        "출발 시각 계산 공식: 도착 + 입국 후 만남까지 − 도착 후 대기 − 이동 시간",
        "AI가 두 여유 시간을 같은 방향으로 빼던 오류를 찾아, 계산 방향이 반대라는 점을 알려 주고 고치게 함",
      ],
    },
  },

  result: {
    stats: [
      { value: "100%", label: "과업 성공률 (11명 중 11명)" },
      { value: "79초 → 42초", label: "항공편 검색부터 출발 시각 확인까지 (기존 방식 → 마중)" },
      { value: "4.32", unit: "/ 5", label: "필요성 및 사용 의향" },
    ],
    compare: [
      { label: "필요한 서비스", value: "항공 앱 + 지도 앱 2개 → 마중 1개" },
      { label: "직접 계산", value: "2단계 → 0단계" },
      { label: "도착 시간 변경 시 재작업", value: "4단계 → 새로고침 1번" },
      { label: "계산·변환 로직 단위 테스트", value: "532건 통과 (11/2 기준)" },
    ],
    images: [
      {
        src: "/projects/majung/result.png",
        alt: "마중 항공편 상세 화면: 출발 시각 14:20과 바뀐 도착 시각(14:20 → 15:05) 안내, 보딩패스 모양 항공편 정보",
        width: 375,
        height: 715,
      },
    ],
  },

  learned: {
    headline: "계산이 맞아도, 사용자가 언제 확인한 값인지 알 수 있어야 해요.",
    paragraphs: [
      {
        label: "실패에서 고친 것",
        text: "새로고침해도 확인 시각이 안 바뀐 문제는 항공편과 이동 시간의 출처가 달라서였고, 둘을 합치지 않고 따로 확인하게 바꿨어요.",
      },
      {
        label: "다음에 할 것",
        text: "화면을 닫아도 오는 출발 알림, 출발지 → 공항 경로 표시, 터미널·출구 정보(API 제공 여부 확인 후), 항공편을 담은 공유 링크",
      },
    ],
  },

  links: [
    { label: "GitHub ↗", href: "https://github.com/kebin-523/majung-project" },
    { label: "배포 사이트 ↗", href: "https://majung-project.netlify.app/", primary: true },
    { label: "시연 영상 · 준비 중" },
  ],

  pager: {
    left: { href: "/", label: "← 홈으로" },
    right: { href: "/projects/kokkok", label: "다음 프로젝트: 콕콕 →" },
  },
};
