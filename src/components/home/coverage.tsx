import { CoverageBlock } from "@/components/shared/coverage-block";
import { coverage } from "@/lib/home-content";

/**
 * Home page coverage section. Thin wrapper around the shared CoverageBlock
 * primitive. /contact consumes the same primitive with its own eyebrow + copy.
 */
export function Coverage() {
  return (
    <CoverageBlock
      eyebrow="06 — Coverage"
      title={coverage.title}
      subtext={coverage.subtext}
      ctaLabel={coverage.ctaLabel}
      counties={coverage.counties}
      bg="paper"
    />
  );
}
