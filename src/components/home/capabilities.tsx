import { FeatureGrid } from "@/components/shared/feature-grid";
import { capabilities } from "@/lib/home-content";

/**
 * Home page "Advanced Technology" section. Thin wrapper around the shared
 * FeatureGrid primitive with home-specific copy.
 */
export function Capabilities() {
  return (
    <FeatureGrid
      eyebrow="04 — Capabilities"
      title="Technology that sees what others miss."
      intro="Modern sensor and optics tech turns last decade's blind spots into clear footage. The shortlist of what we put on the wall."
      items={capabilities.map((c) => ({
        number: c.number,
        title: c.title,
        body: c.body,
      }))}
    />
  );
}
