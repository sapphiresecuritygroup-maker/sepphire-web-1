/**
 * E3 /low-voltage transition band. The single sanctioned join between the
 * dark engineering chapter (hero + 3 services + GC dossier) and the light
 * field chapter (closeout proof tiles). A 200px Ink to Paper gradient with a
 * thin centered drop-line — identical mechanics to /security's transition
 * band, kept consistent on purpose so the two service pages share rhythm.
 */
export function LowVoltageTransitionBand() {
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
