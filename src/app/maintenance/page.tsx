import type { Metadata } from "next";
import { PageStub } from "@/components/primitives/page-stub";

export const metadata: Metadata = {
  title: "Maintenance & Support — Repair, Retrofit, Service Plans",
  description:
    "Repair, modernization, and preventative maintenance for security and low voltage systems. Including the ones somebody else installed.",
};

export default function MaintenancePage() {
  return (
    <PageStub
      eyebrow="Service 03 — Maintenance & Support"
      title="Repair, retrofit, keep it running."
      intro="System troubleshooting, analog-to-digital retrofits, and preventative maintenance plans. Including the systems somebody else installed."
      note="Phase 2 placeholder — full page content arrives in Phase 3."
    />
  );
}
