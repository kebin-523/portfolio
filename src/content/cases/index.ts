import type { CaseStudy } from "./types";
import { kokkokCase } from "./kokkok";
import { majungCase } from "./majung";

const cases: Record<"kokkok" | "majung", CaseStudy> = {
  kokkok: kokkokCase,
  majung: majungCase,
};

export function getCase(slug: "kokkok" | "majung"): CaseStudy {
  return cases[slug];
}
