import { Reveal } from './Reveal'

export function SectionHeading({ eyebrow, title, description, align = 'center', invert = false, id }) {
  const centered = align === 'center'
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-2xl`}>
      {eyebrow && (
        <p className={`text-xs font-bold uppercase tracking-[0.18em] ${invert ? 'text-pale' : 'text-brand'}`}>{eyebrow}</p>
      )}
      <h2
        id={id}
        className={`mt-3 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${invert ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${invert ? 'text-white/80' : 'text-muted'}`}>{description}</p>
      )}
    </Reveal>
  )
}
