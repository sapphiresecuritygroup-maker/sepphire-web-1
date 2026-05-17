/**
 * Film grain — fixed global overlay. DESIGN.md: "Film grain is global."
 * Sits above all content at opacity ~0.035, never scrolls, never intercepts
 * pointer events. Rendered once in the root layout.
 */
export function Grain() {
  return (
    <div
      aria-hidden
      className="e3-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.035]"
    />
  );
}
