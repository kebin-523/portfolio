import type { CaseStudy } from "./types";
import { majungCase } from "./majung";

const cases: Partial<Record<string, CaseStudy>> = {
  majung: majungCase,
};

export function getCase(slug: string): CaseStudy | undefined {
  return cases[slug];
}
