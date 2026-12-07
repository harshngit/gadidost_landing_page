export function Logo({ invert = false, compact = false, className = '' }) {
  return (
    <span className={`inline-flex items-center ${invert ? 'rounded-xl bg-white px-3 py-1' : ''} ${className}`}>
      <img
        src="/gadidost-logo.webp"
        alt="Gadi Dost"
        width="420"
        height="120"
        className={`h-auto ${compact ? 'w-[133px] sm:w-[147px]' : 'w-[154px] sm:w-[175px]'}`}
      />
    </span>
  )
}
