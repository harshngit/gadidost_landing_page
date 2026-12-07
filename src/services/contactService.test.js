import test, { beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { enquiryTypes, submitContactEnquiry, validateContactEnquiry } from './contactService.js'

const sample = {
  fullName: ' Demo Customer ', email: 'demo@example.com', phone: '+91 98765 43210',
  companyName: '', enquiryType: 'General Enquiry', message: 'This is a fictional enquiry for testing the demo.',
}
let calls
beforeEach(() => {
  calls = []
  globalThis.fetch = async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) })
    return {
      ok: true,
      json: async () => ({
        success: true,
        data: { enquiry: { id: 'enquiry-1', ...JSON.parse(options.body), status: 'open', createdAt: new Date().toISOString() } },
      }),
    }
  }
})

test('required fields, email, phone, enquiry type and message limits are validated', () => {
  assert.deepEqual(Object.keys(validateContactEnquiry({})), ['fullName', 'email', 'phone', 'enquiryType', 'message'])
  assert.deepEqual(validateContactEnquiry(sample), {})
  for (const [field, value] of [['email', 'bad@'], ['phone', '123'], ['phone', 'abcdefghij'], ['message', 'short'], ['message', 'x'.repeat(2001)], ['enquiryType', 'Unknown']]) {
    assert.ok(validateContactEnquiry({ ...sample, [field]: value })[field])
  }
  for (const enquiryType of enquiryTypes) assert.deepEqual(validateContactEnquiry({ ...sample, enquiryType }), {})
})

test('invalid submissions never call the API', async () => {
  await assert.rejects(submitContactEnquiry({ ...sample, email: 'invalid' }), /correct/)
  assert.equal(calls.length, 0)
})

test('successful submissions post the trimmed, snake_cased payload and return the backend\'s enquiry', async () => {
  const result = await submitContactEnquiry(sample)
  assert.equal(calls.length, 1)
  assert.equal(calls[0].url, `${process.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`)
  assert.deepEqual(calls[0].body, {
    full_name: 'Demo Customer', email: 'demo@example.com', phone: '+91 98765 43210',
    enquiry_type: 'General Enquiry', message: 'This is a fictional enquiry for testing the demo.',
  })
  assert.equal(result.id, 'enquiry-1')
})

test('simultaneous submissions are rejected to avoid duplicate posts', async () => {
  const pending = submitContactEnquiry(sample)
  await assert.rejects(submitContactEnquiry(sample), /already being submitted/)
  await pending
  assert.equal(calls.length, 1)
})

test('a non-success API response surfaces its message', async () => {
  globalThis.fetch = async () => ({ ok: false, json: async () => ({ success: false, message: 'phone is required' }) })
  await assert.rejects(submitContactEnquiry(sample), /phone is required/)
})

test('a network failure surfaces a friendly error instead of throwing raw', async () => {
  globalThis.fetch = async () => { throw new TypeError('Failed to fetch') }
  await assert.rejects(submitContactEnquiry(sample), /couldn.t reach the server/)
})
