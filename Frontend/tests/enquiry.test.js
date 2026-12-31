import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { allProjects } from '../src/data/projectsData.js'
import { servicesData } from '../src/data/servicesData.js'
import { categories, createMessage, emailAddress, emailDraft, optionalFields, planURL, readSelection, validateBrief } from '../src/data/enquiry.js'
import { endpoint, messageEndpoint, sendMessage } from '../src/api/client.js'

const fields = { name: ' Example ', email: 'test@example.invalid', message: 'React + API & SEO? #1\nதமிழ்' }
const expected = {
  Business: [['Starter', '₹1999', 8], ['Professional', '₹2999', 9], ['Premium', '₹3999', 10]],
  Personal: [['Starter', '₹999', 8], ['Professional', '₹1499', 8], ['Premium', '₹1999', 8]],
  Custom: [['Landing Page', 'Custom pricing', 4], ['Portfolio', 'Custom pricing', 4]],
}
for (const category of categories) {
  test(category + ' plans preserve prices, inclusions and details across links', () => {
    const plans = servicesData[category]
    assert.deepEqual(plans.map(p => [p.title, p.price, p.features.length]), expected[category])
    for (const plan of plans) {
      const search = new URL(planURL(category, plan), 'http://localhost').search
      const selection = readSelection(search + '&price=1')
      assert.equal(plan.buttonText, 'Proceed')
      assert.equal(selection.plan, plan)
      assert.equal(selection.category, category)
      assert.equal(plan.subtext, category === 'Custom' ? '' : '+ Domain charges')
      assert.equal(readSelection('', { category, plan: { title: plan.title, price: 0 } }).plan, plan)
      const payload = createMessage({ ...fields, phone: '+44 20 7946 0100' }, selection)
      for (const part of [category, plan.title, plan.price, plan.subtext, '+44 20 7946 0100']) {
        assert.ok(payload.message.includes(part))
      }
    }
  })
}

test('invalid selection never defaults to a purchase', () => {
  for (const value of ['', '?category=toString&plan=Starter', '?category=Custom&plan=Premium', '?category=Personal']) {
    assert.equal(readSelection(value), null)
  }
})

test('blank, oversized and malformed fields are rejected, and a plan needs only name and email', () => {
  assert.deepEqual(validateBrief({ ...fields, message: '' }, true), {})
  for (const [key, value] of [['email', 'a@'], ['email', 'x@y..com'], ['name', ' \t'], ['message', ' '], ['message', 'x'.repeat(1201)]]) {
    assert.ok(validateBrief({ ...fields, [key]: value })[key])
  }
  for (const phone of ['+1 (202) 555-0100', '+91 98765-43210', '020 7946 0100', '']) {
    assert.deepEqual(validateBrief({ ...fields, phone }, true), {})
  }
  for (const phone of ['++12345678', '+012345678', '555tesT12', '1234', '1234567890123456']) {
    assert.ok(validateBrief({ ...fields, phone }, true).phone)
  }
})

test('contact drafts encode the whole body and never reuse hidden plan fields', () => {
  const payload = createMessage({ ...fields, phone: 'secret', budget: 'private' })
  assert.deepEqual(payload, { ...fields, name: 'Example' })
  const { href, body } = emailDraft(payload)
  const draft = new URL(href)
  assert.equal(draft.pathname, emailAddress)
  assert.deepEqual([...draft.searchParams.keys()], ['subject', 'body'])
  assert.equal(draft.searchParams.get('body'), body)
  assert.ok(body.startsWith(fields.message.replace('\n', '\r\n')))
})

test('long drafts keep a complete copy under the backend limit', () => {
  const extras = Object.fromEntries(Object.keys(optionalFields).map(k => [k, 'a'.repeat(120)]))
  const message = 'அ'.repeat(1200)
  const payload = createMessage({ ...fields, ...extras, message }, readSelection('?category=Personal&plan=Professional'))
  assert.ok(payload.message.length <= 3000)
  assert.equal(emailDraft(payload).href, null)
  assert.ok(emailDraft(payload).body.includes(message))
})

test('no automatic connection or insecure live destination', async () => {
  assert.equal(endpoint, null)
  await assert.rejects(sendMessage(fields))
  for (const url of ['http://example.invalid', 'http://localhost:8080', 'https://test:pw@example.invalid', 'bad']) {
    assert.equal(messageEndpoint(url, false), null)
  }
  assert.equal(messageEndpoint('http://localhost:5188/', true), 'http://localhost:5188/api/messages')
  assert.equal(messageEndpoint('https://example.invalid/', false), 'https://example.invalid/api/messages')
})

test('submission sends only controller fields and requires an explicit created receipt', async () => {
  const payload = createMessage(fields)
  const url = 'http://localhost:5188/api/messages'
  const signal = new AbortController().signal
  const id = await sendMessage(payload, signal, url, async (path, options) => {
    assert.equal(path, url)
    assert.equal(options.method, 'POST')
    assert.equal(options.signal, signal)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.redirect, 'error')
    assert.deepEqual(JSON.parse(options.body), payload)
    return Response.json({ id: 'test-0001' }, { status: 201 })
  })
  assert.equal(id, 'test-0001')
  for (const response of [Response.json({ id }, { status: 200 }), Response.json({}, { status: 201 }),
    Response.json({ id: ' ' }, { status: 201 }), new Response('<html>', { status: 201 }), new Response('', { status: 400 }),
    new Response('', { status: 503 }), new Error('offline'), new DOMException('timeout', 'AbortError')]) {
    await assert.rejects(sendMessage(payload, signal, url, async () => {
      if (response instanceof Error) throw response
      return response
    }))
  }
})

test('project previews have local assets and links use HTTPS', () => {
  assert.ok(allProjects.length)
  for (const item of allProjects) {
    assert.ok(existsSync(new URL('../public' + item.image, import.meta.url)))
    assert.ok(item.type && item.description)
    for (const href of [item.siteUrl, item.codeUrl].filter(Boolean)) assert.equal(new URL(href).protocol, 'https:')
  }
})
