import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronDown, Handshake, LoaderCircle, MapPinned, Truck } from 'lucide-react'
import { Container } from '../components/Container'
import { Button } from '../components/Button'
import { enquiryTypes, submitContactEnquiry, validateContactEnquiry } from '../services/contactService'

const initialValues = { fullName: '', email: '', phone: '', companyName: '', enquiryType: '', message: '' }
const assistance = [
  { icon: Truck, title: 'Truck Booking Assistance', text: 'Get guidance on choosing a truck and planning your next booking.' },
  { icon: MapPinned, title: 'Shipment Enquiries', text: 'Ask about shipment tracking, booking details and transportation updates.' },
  { icon: Handshake, title: 'Business Partnerships', text: 'Explore how Gadi Dost can support your business transportation needs.' },
]
const fields = [
  { name: 'fullName', label: 'Full Name', autoComplete: 'name', placeholder: 'Your full name', maxLength: 100 },
  { name: 'email', label: 'Email Address', type: 'email', autoComplete: 'email', placeholder: 'you@example.com', maxLength: 254 },
  { name: 'phone', label: 'Phone Number', type: 'tel', autoComplete: 'tel', placeholder: 'Your phone number', maxLength: 30 },
  { name: 'companyName', label: 'Company Name', autoComplete: 'organization', placeholder: 'Your company', maxLength: 150 },
]

function EnquirySelect({ id, name, value, options, placeholder, invalid, describedBy, onChange, onBlur }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const listRef = useRef(null)

  useEffect(() => {
    if (open && active >= 0) listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [open, active])

  const show = () => { setActive(Math.max(options.indexOf(value), 0)); setOpen(true) }
  const pick = (option) => { onChange({ target: { name, value: option } }); setOpen(false) }

  const keyDown = (event) => {
    const { key } = event
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(key)) { event.preventDefault(); show() }
      return
    }
    if (key === 'ArrowDown') { event.preventDefault(); setActive((i) => Math.min(i + 1, options.length - 1)) }
    else if (key === 'ArrowUp') { event.preventDefault(); setActive((i) => Math.max(i - 1, 0)) }
    else if (key === 'Home') { event.preventDefault(); setActive(0) }
    else if (key === 'End') { event.preventDefault(); setActive(options.length - 1) }
    else if (key === 'Enter' || key === ' ') { event.preventDefault(); if (active >= 0) pick(options[active]) }
    else if (key === 'Escape' || key === 'Tab') setOpen(false)
  }

  return (
    <div className="relative">
      <button
        type="button" id={id} name={name} role="combobox" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={`${id}-list`} aria-activedescendant={open && active >= 0 ? `${id}-opt-${active}` : undefined}
        aria-invalid={invalid} aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())} onKeyDown={keyDown}
        onBlur={() => { setOpen(false); onBlur({ target: { name } }) }}
        className={`flex w-full items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left text-sm transition-colors focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 disabled:cursor-not-allowed disabled:opacity-60 ${invalid ? 'border-red-400' : 'border-line hover:border-brand/30'} ${value ? 'text-ink' : 'text-slate-400'}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <ChevronDown className={`size-4 shrink-0 text-muted transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <ul
          ref={listRef} id={`${id}-list`} role="listbox" aria-labelledby={id}
          className="absolute z-20 mt-2 max-h-64 w-full overflow-auto rounded-xl border border-line bg-white p-1.5 shadow-card"
        >
          {options.map((option, index) => (
            <li
              key={option} id={`${id}-opt-${index}`} role="option" aria-selected={option === value}
              onMouseDown={(event) => event.preventDefault()} onMouseEnter={() => setActive(index)} onClick={() => pick(option)}
              className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${index === active ? 'bg-mint text-brand' : 'text-ink'} ${option === value ? 'font-semibold' : ''}`}
            >
              {option}
              {option === value && <Check className="size-4 shrink-0 text-brand" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export function ContactPage() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [processing, setProcessing] = useState(false)
  const [failure, setFailure] = useState('')
  const [saved, setSaved] = useState(null)
  const formRef = useRef(null)
  const resultRef = useRef(null)
  const failureRef = useRef(null)
  const pendingRef = useRef(false)
  const focusFormRef = useRef(false)

  useEffect(() => {
    const previous = document.title
    document.title = 'Contact Us | Gadi Dost'
    return () => { document.title = previous }
  }, [])

  useEffect(() => {
    if (saved) resultRef.current?.focus()
    else if (focusFormRef.current) {
      formRef.current?.elements.namedItem('fullName')?.focus()
      focusFormRef.current = false
    }
  }, [saved])

  useEffect(() => { if (failure) failureRef.current?.focus() }, [failure])

  const change = (event) => {
    const { name, value } = event.target
    const next = { ...values, [name]: value }
    setValues(next)
    setFailure('')
    if (touched[name] || errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: validateContactEnquiry(next)[name] }))
    }
  }

  const blur = (event) => {
    const { name } = event.target
    setTouched((previous) => ({ ...previous, [name]: true }))
    setErrors((previous) => ({ ...previous, [name]: validateContactEnquiry(values)[name] }))
  }

  const submit = async (event) => {
    event.preventDefault()
    if (pendingRef.current) return
    const nextErrors = validateContactEnquiry(values)
    setErrors(nextErrors)
    setFailure('')
    if (Object.keys(nextErrors).length) {
      formRef.current?.elements.namedItem(Object.keys(nextErrors)[0])?.focus()
      return
    }
    pendingRef.current = true
    setProcessing(true)
    try {
      const enquiry = await submitContactEnquiry(values)
      setValues(initialValues)
      setTouched({})
      setErrors({})
      setSaved(enquiry)
    } catch (error) {
      setFailure(error.message || 'Something went wrong. Please try again.')
    } finally {
      pendingRef.current = false
      setProcessing(false)
    }
  }

  const controlProps = (name) => ({
    id: `contact-${name}`, name, value: values[name], onChange: change, onBlur: blur,
    required: name !== 'companyName', 'aria-invalid': Boolean(errors[name]),
    'aria-describedby': [errors[name] && `error-${name}`, name === 'message' && 'message-hint'].filter(Boolean).join(' ') || undefined,
    className: `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink transition-colors placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10 ${errors[name] ? 'border-red-400' : 'border-line hover:border-brand/30'}`,
  })
  const errorMessage = (name) => errors[name] && <p id={`error-${name}`} className="mt-1.5 text-xs text-red-700">{errors[name]}</p>

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-mint pb-20 pt-10 sm:pb-28 sm:pt-14" >
      <Container>
        {/* <a href="/" className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-muted transition-colors hover:text-brand">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to Home
        </a> */}
        <div className="mt-8 grid min-w-0 items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:pt-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">Contact us</p>
            <h1 id="contact-title" className="mt-4 max-w-lg text-4xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-5xl">
              Let’s Get Your Transportation Questions Answered.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Have questions about truck bookings, shipments, or our services? We’re here to help.
            </p>
            <div className="mt-9 space-y-6 sm:mt-12">
              {assistance.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-pale/80 text-brand"><Icon className="size-5" aria-hidden="true" /></span>
                  <div><h2 className="text-base font-bold text-ink">{title}</h2><p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{text}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-[1.75rem] border border-line bg-white p-6 shadow-card sm:p-8">
            {saved ? (
              <div className="py-8" role="status">
                <span className="grid size-14 place-items-center rounded-2xl bg-pale text-brand"><CheckCircle2 className="size-7" aria-hidden="true" /></span>
                <h2 ref={resultRef} tabIndex={-1} className="mt-6 text-2xl font-bold tracking-tight text-ink">Enquiry Sent Successfully!</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">Thanks for reaching out — our team has received your enquiry and you'll get a confirmation email shortly.</p>
                <div className="mt-6 rounded-xl border border-brand/15 bg-mint p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand">Enquiry Reference ID</p>
                  <p className="mt-2 break-all font-mono text-sm text-ink">{saved.id}</p>
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/" variant="secondary">Back to Home</Button>
                  <Button onClick={() => { focusFormRef.current = true; setSaved(null) }}>Send Another Enquiry</Button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-2xl font-bold tracking-tight text-ink">Send an enquiry</h2>
                </div>
                <form ref={formRef} onSubmit={submit} noValidate aria-busy={processing}>
                  <fieldset disabled={processing} className="min-w-0">
                    <legend className="sr-only">Your enquiry details</legend>
                    <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
                      {fields.map(({ name, label, ...props }) => (
                        <div key={name} className="min-w-0">
                          <label htmlFor={`contact-${name}`} className="mb-2 block text-sm font-semibold text-ink">{label} {name === 'companyName' ? <span className="font-normal text-muted">(optional)</span> : <span className="text-red-500" aria-hidden="true">*</span>}</label>
                          <input {...props} {...controlProps(name)} />
                          {errorMessage(name)}
                        </div>
                      ))}
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-enquiryType" className="mb-2 block text-sm font-semibold text-ink">Enquiry Type <span className="text-red-500" aria-hidden="true">*</span></label>
                        <EnquirySelect
                          id="contact-enquiryType" name="enquiryType" value={values.enquiryType} options={enquiryTypes}
                          placeholder="Select an enquiry type" invalid={Boolean(errors.enquiryType)}
                          describedBy={errors.enquiryType ? 'error-enquiryType' : undefined} onChange={change} onBlur={blur}
                        />
                        {errorMessage('enquiryType')}
                      </div>
                      <div className="sm:col-span-2">
                        <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-ink">Message <span className="text-red-500" aria-hidden="true">*</span></label>
                        <textarea {...controlProps('message')} rows={5} maxLength={2000} placeholder="Tell us how we can help…" style={{ resize: 'vertical' }} />
                        <p id="message-hint" className="mt-1.5 text-xs text-muted">20–2,000 characters · {values.message.length}/2,000</p>
                        {errorMessage('message')}
                      </div>
                    </div>
                  </fieldset>
                  {failure && <p ref={failureRef} tabIndex={-1} role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">{failure}</p>}
                  <Button type="submit" disabled={processing} className="mt-6 w-full">
                    {processing ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending enquiry…</> : <>Send Enquiry <ArrowRight className="size-4" aria-hidden="true" /></>}
                  </Button>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted" role="status">{processing ? 'Sending your enquiry…' : <><Check className="size-3.5" aria-hidden="true" /> Delivered to our team · you'll get a confirmation email</>}</p>
                </form>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
