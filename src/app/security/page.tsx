import type { Metadata } from "next";
import { PageStub } from "@/components/primitives/page-stub";

export const metadata: Metadata = {
  title: "Security & Surveillance — Cameras, Intercoms, Access Control",
  description:
    "4K IP surveillance, Akuvox smart intercoms, intrusion detection, and access control across Connecticut.",
};

export default function SecurityPage() {
  return (
    <PageStub
      eyebrow="Service 01 — Security & Surveillance"
      title="Smart cameras. Real coverage."
      intro="Modern IP video, smart intercoms, intrusion detection, and access control. Engineered for visibility, not just installed."
      note="Phase 2 placeholder — full page content arrives in Phase 3."
    />
  );
}
