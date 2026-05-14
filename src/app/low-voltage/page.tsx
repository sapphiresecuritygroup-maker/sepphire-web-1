import type { Metadata } from "next";
import { PageStub } from "@/components/primitives/page-stub";

export const metadata: Metadata = {
  title: "Low Voltage & Cabling — Cat6, Fiber, Network Infrastructure",
  description:
    "Structured cabling, network racks, fiber, and audio/video integration for builders and businesses across Connecticut.",
};

export default function LowVoltagePage() {
  return (
    <PageStub
      eyebrow="Service 02 — Low Voltage & Cabling"
      title="Precision wiring for Connecticut builds."
      intro="Cat6, Cat6a, fiber, network racks, and clean AV runs. Pre-wire that GCs trust to land on spec and on time."
      note="Phase 2 placeholder — full page content arrives in Phase 3."
    />
  );
}
