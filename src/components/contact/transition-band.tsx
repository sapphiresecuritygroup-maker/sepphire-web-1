/**
 * E3 /contact transition band. The single sanctioned join between the dark
 * engineering chapter (hero + "01 How to reach us") and the light field
 * chapter (Service Area map + What to Expect). A 200px Ink to Paper gradient
 * with a thin centered drop-line — identical mechanics to the other five
 * pages, kept consistent on purpose so the whole site shares one rhythm.
 */
export function ContactTransitionBand() {
  return (
    <div
      aria-hidden
      className="relative h-[130px] md:h-50"
      style={{
        background: "linear-gradient(180deg, #080B14 0%, #F6F7F9 100%)",
      }}
    >
      <span
        className="absolute bottom-14 left-1/2 h-16 w-px -translate-x-1/2"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(10,14,26,0.25))",
        }}
      />
    </div>
  );
}
