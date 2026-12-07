import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export function AccordionItem({ id, question, answer, open, onToggle }) {
  return (
    <div
      className={`rounded-2xl border transition-colors duration-200 ${open ? 'border-brand/30 bg-mint/70' : 'border-line bg-white hover:border-brand/25'}`}
    >
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-answer`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 rounded-2xl px-5 py-5 text-left sm:px-6"
        >
          <span className="text-base font-semibold text-ink sm:text-[17px]">{question}</span>
          <span
            className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-brand text-white' : 'bg-pale text-brand'}`}
            aria-hidden="true"
          >
            <Plus className="size-4" strokeWidth={2.5} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-answer`}
            role="region"
            aria-labelledby={`${id}-button`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted sm:px-6">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
