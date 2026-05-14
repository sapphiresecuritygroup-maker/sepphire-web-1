import type { Metadata } from "next";
import { PageStub } from "@/components/primitives/page-stub";

export const metadata: Metadata = {
  title: "About — Connecticut, since 2016",
  description:
    "Owner-led, Akuvox certified, Connecticut-based. Ten years installing security and low voltage the way we'd build it for our own home.",
};

export default function AboutPage() {
  return (
    <PageStub
      eyebrow="About — Stamford, Connecticut"
      title="Owner led. Built local."
      intro="Founded in 2016 by Sol Cohen. Akuvox certified, licensed, and insured. You call us, you reach us. Not a ticket. Not a call center."
      note="Phase 2 placeholder — full page content arrives in Phase 3."
    />
  );
}
