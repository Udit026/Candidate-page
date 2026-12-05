/**
 * Site logo (placeholder mark + wordmark).
 * Apna logo lagana ho to: sirf is file ko badlo (ya <img src=... /> rakh do) —
 * Nav aur Login page dono yahin se logo lete hain.
 */
export const BRAND_NAME = 'Sunil Semwal'

export default function Logo({ className = 'h-10', showName = true }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`} aria-label={BRAND_NAME}>
      <svg viewBox="0 0 40 40" className="h-full w-auto shrink-0 fill-none" aria-hidden="true">
        <circle cx="20" cy="20" r="18" className="stroke-accent/40" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="11.5" className="stroke-accent/70" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="4.5" className="fill-accent" />
      </svg>
      {showName && (
        <span className="text-[.95em] font-extrabold leading-none tracking-[.18em] text-fg" style={{ fontSize: '1.05em' }}>
          {BRAND_NAME}
        </span>
      )}
    </span>
  )
}
