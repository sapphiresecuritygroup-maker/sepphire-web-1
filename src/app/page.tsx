import { PageStub } from "@/components/primitives/page-stub";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <PageStub
      eyebrow={`Section 01 — Connecticut, since ${site.established}`}
      title={
        <>
          Security wired into <br className="hidden md:block" />
          the building.
        </>
      }
      intro={site.taglines.home}
      note="Phase 2 — empty hero only. The full home page builds in Phase 3."
    />
  );
}
