/**
 * Real-DOM Ambient Backdrop for WebGL2 Liquid Glass Refraction.
 *
 * The Liquid Glass engine samples real DOM elements (background colors, linear/radial
 * gradients, images, text, inline SVG) and cannot see `::before`/`::after` pseudo-elements,
 * shadows, or CSS filters. Rendering the ambient mesh orbs and fine grid as real DOM nodes
 * gives every clear/hybrid glass control rich color and geometry to refract in real time.
 */
export default function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#edf3fc] dark:bg-[#050b18] transition-colors duration-500"
    >
      {/* Base directional gradient wash */}
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(145deg, #f8fbff 0%, #e4effc 45%, #e8e9fb 78%, #f6e7ef 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(160deg, #040914 0%, #07142b 38%, #091124 72%, #111834 100%)",
        }}
      />

      {/* Luminous radial color orbs (real DOM spans — directly visible to WebGL2 refraction) */}
      <span
        className="absolute -top-32 -left-24 w-[460px] h-[460px] sm:w-[640px] sm:h-[640px] rounded-full opacity-75 dark:opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.55) 0%, rgba(125, 211, 252, 0.22) 48%, transparent 72%)",
        }}
      />
      <span
        className="absolute -top-24 -right-28 w-[440px] h-[440px] sm:w-[620px] sm:h-[620px] rounded-full opacity-80 dark:opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(99, 102, 241, 0.48) 0%, rgba(139, 92, 246, 0.22) 50%, transparent 72%)",
        }}
      />
      <span
        className="absolute top-[38%] left-[12%] w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full opacity-55 dark:opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.36) 0%, rgba(34, 211, 238, 0.14) 52%, transparent 72%)",
        }}
      />
      <span
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[540px] h-[420px] sm:w-[760px] sm:h-[540px] rounded-full opacity-65 dark:opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(244, 114, 182, 0.42) 0%, rgba(168, 85, 247, 0.18) 52%, transparent 74%)",
        }}
      />
      <span
        className="absolute bottom-[18%] -right-20 w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full opacity-50 dark:opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.34) 0%, rgba(56, 189, 248, 0.14) 50%, transparent 72%)",
        }}
      />

      {/* Subtle architectural grid lines (gives clear/hybrid glass crisp edges to bend) */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.22) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
    </div>
  );
}
