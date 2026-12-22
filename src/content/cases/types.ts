// 케이스 상세 페이지 데이터 형식. 데이터가 있는 slug만 CaseStudy로 그리고, 없으면 뼈대를 보여 준다.

export type CaseImage = { src: string; alt: string; width: number; height: number };
export type Stat = { value: string; unit?: string; label: string };
export type CaseLink = { label: string; href?: string; primary?: boolean }; // href가 없으면 누를 수 없는 표시

export type CaseStudy = {
  eyebrow: string;
  summary: string;
  cover: CaseImage;
  problem: {
    quote: string;
    context: { label: string; text: string }[];
    story: string;
    stats: Stat[];
    source: string;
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
    stats: Stat[];
    compare: { label: string; value: string }[];
    image: CaseImage;
  };
  learned: {
    headline: string;
    paragraphs: { label: string; text: string }[];
  };
  links: CaseLink[];
  next: { slug: string; name: string };
};
