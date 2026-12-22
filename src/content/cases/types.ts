// 케이스 상세 페이지 데이터 형식. src/content/cases/*.ts가 채우고 CaseStudy가 그린다.

export type CaseImage = { src: string; alt: string; width: number; height: number; caption?: string };
export type Stat = { value: string; unit?: string; label: string };
export type CaseLink = { label: string; href?: string; primary?: boolean }; // href가 없으면 누를 수 없는 표시
export type PagerLink = { href: string; label: string };

export type CaseStudy = {
  eyebrow: string;
  summary: string;
  cover: CaseImage;
  problem: {
    quote: string;
    context: { label: string; text: string }[];
    story?: string;
    stats?: Stat[]; // 숫자 카드
    source?: string; // 숫자 카드 아래 출처
    callout?: { title: string; text: string }; // 숫자 카드 대신 안내 상자
  };
  role: {
    line: string;
    decisions: { title: string; text: string }[];
  };
  process: {
    intro: string;
    ai: { title: string; items: string[] };
    mine: { title: string; items: string[] };
  };
  result: {
    stats?: Stat[];
    compare: { label: string; value: string }[];
    images: CaseImage[]; // 한 장이면 가운데, 여러 장이면 나란히(캡션 표시)
  };
  learned: {
    headline: string;
    paragraphs: { label: string; text: string }[];
  };
  links: CaseLink[];
  pager: { left: PagerLink; right: PagerLink };
};
