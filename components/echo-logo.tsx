import { cn } from "@/lib/utils"

// A small, self-contained mark: a violet disc with concentric "ripple" rings
// radiating from a center dot — a quiet visual for the name "Echo".
// The gradient is fixed (not theme-bound) so it reads the same in light/dark.
export function EchoLogo({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        className="h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient
            id="echo-mark"
            x1="5"
            y1="4"
            x2="27"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#7C83FD" />
            <stop offset="1" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="16" fill="url(#echo-mark)" />
        <circle cx="16" cy="16" r="2.6" fill="white" />
        <circle
          cx="16"
          cy="16"
          r="6.2"
          stroke="white"
          strokeOpacity="0.9"
          strokeWidth="1.4"
        />
        <circle
          cx="16"
          cy="16"
          r="10.4"
          stroke="white"
          strokeOpacity="0.45"
          strokeWidth="1.4"
        />
      </svg>
    </span>
  )
}
