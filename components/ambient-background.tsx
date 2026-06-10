export function AmbientBackground() {
  // Decorative, app-wide. Fixed behind everything, never interactive.
  // Built from CSS only so it can render in a server component.
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Faint grid that dissolves toward the edges — structure without noise. */}
      <div
        className="absolute inset-0 opacity-60 dark:opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(to right, hsl(var(--foreground) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground) / 0.045) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 100% 65% at 50% 0%, #000 10%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 100% 65% at 50% 0%, #000 10%, transparent 75%)",
        }}
      />

      {/* Soft brand halo, top-center. */}
      <div
        className="absolute -top-48 left-1/2 h-[40rem] w-[68rem] -translate-x-1/2 rounded-full blur-3xl opacity-70 dark:opacity-45"
        style={{
          background:
            "radial-gradient(closest-side, hsl(var(--brand) / 0.22), transparent)",
        }}
      />

      {/* Warm halo, offset right — keeps it from feeling cold/clinical. */}
      <div
        className="absolute top-[16%] -right-40 h-[30rem] w-[30rem] rounded-full blur-3xl opacity-50 dark:opacity-30"
        style={{
          background:
            "radial-gradient(closest-side, hsl(28 92% 62% / 0.16), transparent)",
        }}
      />
    </div>
  )
}
