// 프로젝트 데이터: 카드와 상세 페이지가 함께 쓴다. 문구는 brand.md 8장, 성과는 DESIGN.md 5장과 설계 문서.

export type Project = {
  slug: "kokkok" | "majung";
  name: string;
  oneLine: string;
  color: string; // CSS 변수
  result: { value: string; source: string };
  tags: string[];
  images: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "kokkok",
    name: "콕콕",
    oneLine: "정한 약속이 당일 코스로 자동으로 이어지게 했습니다.",
    color: "var(--kokkok)",
    result: { value: "2개 → 1개", source: "약속을 정할 때 쓰는 서비스: 단톡방 + 지도앱 → 링크 하나" },
    tags: ["사용자 흐름", "디자인 토큰", "AI 워크플로우"],
    images: [
      { src: "/projects/kokkok/1.png", alt: "콕콕 시간 정하기 화면: 추천 시간과 참여자별 가능 시간표" },
      { src: "/projects/kokkok/2.png", alt: "콕콕 장소 정하기 화면: 지도와 카테고리별 장소 후보" },
      { src: "/projects/kokkok/3.png", alt: "콕콕 당일 코스 화면: 지금 갈 곳이 강조된 시간순 코스" },
    ],
  },
  {
    slug: "majung",
    name: "마중",
    oneLine: "항공편 도착과 내 이동 시간을 연결해, 언제 나가면 되는지 알려 줍니다.",
    color: "var(--majung)",
    result: {
      value: "79초 → 42초",
      source: "항공편 검색부터 출발 시각 확인까지 걸린 시간(기존 방식 → 마중) · 과업 성공률 100%(11명)",
    },
    tags: ["문제 정의", "사용성 테스트", "정보 구조"],
    images: [
      { src: "/projects/majung/1.png", alt: "마중 홈 화면: 집에서 출발할 시간과 탑승객 항공편 정보" },
      { src: "/projects/majung/2.png", alt: "마중 항공편 상세 화면: 출발 시각과 바뀐 도착 시각" },
      { src: "/projects/majung/3.png", alt: "마중 항공편 고르기 화면: 검색된 항공편 4개" },
    ],
  },
];

export const comingSoon = { name: "Coming soon", oneLine: "다음 프로젝트를 준비하고 있습니다." };

export const caseSteps = ["문제", "근거", "가설", "결정과 이유", "결과", "회고와 다음 단계"];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
