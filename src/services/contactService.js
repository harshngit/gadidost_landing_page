// import.meta.env is a Vite-only feature — undefined when this file runs under plain Node (the
// node:test suite below), so fall through to process.env there instead of throwing on load.
const API_URL = import.meta.env?.VITE_API_URL || (typeof process !== 'undefined' && process.env?.VITE_API_URL) || 'http://localhost:5000'

export const enquiryTypes = [
  'General Enquiry', 'Truck Booking Support', 'Shipment Tracking',
  'Business Partnership', 'Technical Support', 'Other',
]

export function validateContactEnquiry(data) {
  const errors = {}
  if (!data.fullName?.trim()) errors.fullName = 'Please enter your full name.'
  else if (data.fullName.trim().length > 100) errors.fullName = 'Use 100 characters or fewer.'
  if (!data.email?.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) errors.email = 'Enter a valid email address.'
  const phone = data.phone?.trim() || ''
  const digits = phone.replace(/\D/g, '')
  if (!phone) errors.phone = 'Please enter your phone number.'
  else if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Enter a valid phone number with 10–15 digits.'
  }
  if ((data.companyName?.trim().length || 0) > 150) errors.companyName = 'Use 150 characters or fewer.'
  if (!enquiryTypes.includes(data.enquiryType)) errors.enquiryType = 'Please choose an enquiry type.'
  if (!data.message?.trim()) errors.message = 'Please enter your message.'
  else if (data.message.trim().length < 20) errors.message = 'Please write at least 20 characters.'
  else if (data.message.trim().length > 2000) errors.message = 'Use 2,000 characters or fewer.'
  return errors
}

// Posts to the real backend (gadidosti-backend's POST /api/contact) — admin sees every
// submission in the dashboard's Enquiries page, and the visitor gets a confirmation email.
// The form only depends on this interface and never calls fetch directly.
let submitting = false
export async function submitContactEnquiry(data) {
  const errors = validateContactEnquiry(data)
  if (Object.keys(errors).length) throw new Error('Please correct the highlighted fields.')
  if (submitting) throw new Error('An enquiry is already being submitted. Please wait.')
  submitting = true
  try {
    let response
    try {
      response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: data.fullName.trim(),
          email: data.email.trim(),
          phone: data.phone.trim(),
          company_name: data.companyName?.trim() || undefined,
          enquiry_type: data.enquiryType,
          message: data.message.trim(),
        }),
      })
    } catch {
      throw new Error('We couldn’t reach the server. Check your connection and try again.')
    }
    const body = await response.json().catch(() => null)
    if (!response.ok || !body?.success) {
      throw new Error(body?.message || 'Something went wrong. Please try again.')
    }
    return body.data.enquiry
  } finally {
    submitting = false
  }
}
