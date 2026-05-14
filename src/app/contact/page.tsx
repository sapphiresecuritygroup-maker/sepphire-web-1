import type { Metadata } from "next";
import { PageStub } from "@/components/primitives/page-stub";

export const metadata: Metadata = {
  title: "Contact — Call, Text, or Email",
  description:
    "Reach Sapphire Security directly. No forms, no funnel. 24/7 emergency response across Connecticut.",
};

export default function ContactPage() {
  return (
    <PageStub
      eyebrow="Get in touch"
      title="Call, text, or email."
      intro="No forms. No call center. You reach Sol and the Sapphire team directly. 24/7 emergency response across Connecticut."
      note="Phase 2 placeholder — full page content arrives in Phase 3."
    />
  );
}
