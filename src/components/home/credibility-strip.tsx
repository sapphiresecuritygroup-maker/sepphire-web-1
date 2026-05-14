import { Container } from "@/components/primitives";
import { credibility } from "@/lib/home-content";

/**
 * Thin horizontal strip between Hero (dark) and Services (white).
 * Monochrome. Single line desktop, wraps on mobile.
 * Uses a · bullet separator (not vertical hairlines) to stay calm.
 */
export function CredibilityStrip() {
  return (
    <aside aria-label="Credentials" className="border-y border-fog bg-paper">
      <Container className="py-6 md:py-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[14px] font-medium text-slate md:gap-x-6">
          {credibility.map((item, i) => (
            <li key={item} className="flex items-center gap-3 md:gap-6">
              {i > 0 ? (
                <span aria-hidden className="text-mist">·</span>
              ) : null}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </aside>
  );
}
