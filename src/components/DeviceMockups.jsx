// Realistic CSS phone frame. Screenshots inside are shown untouched at their
// original aspect ratio.

export function PhoneMockup({ screen, className = '', priority = false, children }) {
  return (
    <div className={`relative ${className}`}>
      {/* side buttons */}
      <span className="absolute -left-[3px] top-[18%] h-10 w-[3px] rounded-l bg-zinc-700" aria-hidden="true" />
      <span className="absolute -left-[3px] top-[28%] h-14 w-[3px] rounded-l bg-zinc-700" aria-hidden="true" />
      <span className="absolute -right-[3px] top-[24%] h-16 w-[3px] rounded-r bg-zinc-700" aria-hidden="true" />
      <div className="rounded-[2.6rem] bg-zinc-900 p-[9px] shadow-device ring-1 ring-zinc-800">
        <div className="relative overflow-hidden rounded-[2.05rem] bg-white" style={{ aspectRatio: '9 / 20' }}>
          {children ?? (
            <img
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              className="absolute inset-0 size-full object-cover object-top"
            />
          )}
          <span
            className="absolute left-1/2 top-2 h-[18px] w-[34%] -translate-x-1/2 rounded-full bg-zinc-900"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}
