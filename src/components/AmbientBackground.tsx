/**
 * Pure midnight #05060A canvas layered with ultra-soft radial ambient glows
 * and a faint architectural 24px dot matrix.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05060A]"
    >
      {/* Top-left cyan/teal ambient glow rgba(34,211,238,0.06) */}
      <div
        className="absolute -left-[15%] -top-[18%] h-[78vh] w-[72vw] rounded-full blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.06) 0%, rgba(34,211,238,0.025) 45%, transparent 72%)',
        }}
      />

      {/* Center-right deep emerald ambient glow rgba(16,185,129,0.04) */}
      <div
        className="absolute -right-[14%] top-[24%] h-[76vh] w-[66vw] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.04) 0%, rgba(16,185,129,0.015) 48%, transparent 74%)',
        }}
      />

      {/* Subtle architectural dot matrix fading cleanly at viewport edges */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%)',
        }}
      />

      {/* Ultra-fine horizon sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent" />
    </div>
  );
}
