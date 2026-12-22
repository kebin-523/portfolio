// 콕콕 케이스 상세. 구조·문장은 사용자가 준 레퍼런스 이미지, 비교표 첫 줄은 brand.md·메인 카드 숫자.
// 설계: docs/superpowers/specs/2026-12-23-kokkok-case-design.md
import type { CaseStudy } from "./types";

export const kokkokCase: CaseStudy = {
  eyebrow: "2차 프로젝트 · 개인 프로젝트",
  summary:
    "콕콕 찍으면, 그날의 코스가 완성돼요. 약속을 정하는 순간부터 당일 코스까지 한 흐름으로 잇는 모바일 웹 서비스",
  cover: {
    src: "/projects/kokkok/cover.png",
    alt: "콕콕 장소 정하기 화면과 시간 정하기 화면",
    width: 1920,
    height: 1440,
  },

  problem: {
    quote: "\"단톡방과 지도앱을 오가며 열심히 정한 약속, 당일이 되면 다시 찾고 있었다.\"",
    context: [
      { label: "누가", text: "친구들과 약속을 잡는 사람들이" },
      { label: "어떤 상황에서", text: "날짜와 장소 후보를 단톡방 대화 속에 쌓아가며 정하다 보니" },
      {
        label: "왜 불편했나",
        text: "무엇이 정해졌는지 알기 어렵고, 공유한 장소 링크는 대화에 묻히고, 당일엔 정한 장소를 지도앱에서 순서대로 다시 검색해야 했어요.",
      },
    ],
    callout: {
      title: "기존 서비스는 정하는 데서 끝나요",
      text: "넛지 · 후잇 · 캘링 모두 날짜·장소 결정까지는 돕지만, 결정 이후 당일 실행 흐름이나 코스 구조는 없었어요.",
    },
  },

  role: {
    line: "역할: 기획 · 디자인 · 개발 · 개인 프로젝트",
    decisions: [
      {
        title: "설치·가입 없이 링크로 참여",
        text: "참여자는 가볍게 들어와 의견만 내고 싶어 해서, 익명 로그인과 방 링크로 바로 들어오게 했어요.",
      },
      {
        title: "히트맵 대신 추천 카드부터",
        text: "안내 문구가 있어도 처음 들어온 사람은 다음 행동을 헷갈려 했어요. 추천 후보 카드를 먼저 보여주고, 추천 순서는 되는 인원 많은 순 → 하루 종일 > 오후 > 저녁 > 오전 → 날짜 빠른 순으로 정했어요.",
      },
      {
        title: "코스를 지도와 타임라인으로",
        text: "주소만으로는 코스가 그려지지 않아서, 지도를 위에 고정하고 카드와 핀이 서로 연결되게 했어요. 칸 종류는 색과 아이콘을 함께 써서 색만으로 구분하지 않아요.",
      },
    ],
  },

  process: {
    intro:
      "Next.js · Supabase · 카카오맵 API로 만들고 Vercel에 배포했어요. 방 만들기 → 시간 정하기 → 장소 제안 → 콕 투표 → 당일 코스, 다섯 단계 흐름이에요.",
    ai: {
      title: "AI가 한 것",
      items: [
        "Claude Design으로 화면 시안과 디자인 기준(DESIGN.md)",
        "서브에이전트로 카카오 문서 조사, 훅으로 작업 자동 기록",
        "Playwright로 375px 화면 테스트와 단계별 스크린샷",
        "동점인데 첫 후보가 미리 선택되는 문제를 짚어줌",
      ],
    },
    mine: {
      title: "내가 결정한 것",
      items: [
        "바로 만들게 하지 않고 추천 방향만 받은 뒤, 추천 카드 · 표 · 빈 화면 안내 조합을 직접 고름",
        "추천 후보 정렬 규칙",
        "CLAUDE.md 규칙: 화면은 1개씩 만들고 멈추기, [확인 필요]는 추측하지 않기, 색·간격은 토큰만 쓰기",
        "오류 문구 규칙: 무엇이 문제 + 어떻게 하면 되는지, 기술 코드는 숨기기",
      ],
    },
  },

  result: {
    compare: [
      { label: "약속을 정할 때 쓰는 서비스", value: "단톡방 + 지도앱 2개 → 콕콕 링크 1개" },
      { label: "첫 화면", value: "히트맵만 → 추천 카드부터" },
      { label: "미리 막아둔 경우", value: "이상 입력 · 민감정보 · 빈 화면 · 로그인" },
      { label: "실패에서 고친 것", value: "4건 (세션 무효, 동점 선택, 포커스 두 줄, 범례)" },
    ],
    images: [
      {
        src: "/projects/kokkok/time.png",
        alt: "콕콕 시간 정하기 화면: 추천 시간 카드와 참여자별 가능 시간표",
        width: 354,
        height: 908,
        caption: "시간 확정 화면",
      },
      {
        src: "/projects/kokkok/place.png",
        alt: "콕콕 장소 정하기 화면: 지도와 카테고리별 장소 후보",
        width: 354,
        height: 767,
        caption: "장소 후보 + 지도",
      },
      {
        src: "/projects/kokkok/course.png",
        alt: "콕콕 당일 코스 화면: 지금 갈 곳이 강조된 시간순 코스",
        width: 373,
        height: 867,
        caption: "당일 코스",
      },
    ],
  },

  learned: {
    headline: "링크 하나로 들어오는 서비스는, 기기가 바뀌어도 이어져야 해요.",
    paragraphs: [
      {
        label: "한계",
        text: "제안자가 다른 기기로 들어오면 확정 권한이 없고, 링크로 추가한 후보는 지도 핀이 없고, 이동 시간을 계산하지 않아 일정이 밀리면 '지금 갈 곳'이 어긋나요.",
      },
      {
        label: "다음에 할 것",
        text: "완료율·소요 시간 같은 평가 지표를 정해 측정하기, 주변 사용자에게 흐름 확인받기, 실시간 반영 여부 결정하기, 기기를 바꿔도 권한 이어가기",
      },
    ],
  },

  links: [
    { label: "GitHub ↗", href: "https://github.com/kebin-523/kokkok-project" },
    { label: "배포 사이트 ↗", href: "https://kokkok-nine.vercel.app/", primary: true },
    {
      label: "시연 영상 ↗",
      href: "https://drive.google.com/file/d/1ilXahapXhKeFbjczpWUFqu_eGuJx7Xoq/view?usp=drive_link",
    },
  ],

  pager: {
    left: { href: "/projects/majung", label: "← 이전 프로젝트: 마중" },
    right: { href: "/", label: "홈으로" },
  },
};
