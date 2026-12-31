export function messageEndpoint(url, development) {
  if (!url) return null
  try {
    const base = new URL(url)
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname)
    if (base.username || base.password || base.search || base.hash) return null
    if (local && !development) return null
    if (base.protocol !== 'https:' && !(development && local && base.protocol === 'http:')) return null
    return base.href.replace(/\/$/, '') + '/api/messages'
  } catch {
    return null
  }
}

export const endpoint = messageEndpoint(import.meta.env?.VITE_API_URL, import.meta.env?.DEV)

export async function sendMessage(payload, signal, url = endpoint, request = fetch) {
  if (!url) throw new Error('Enquiries by email only')
  const response = await request(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
    signal,
    body: JSON.stringify(payload),
  })
  if (response.status !== 201) throw new Error('Enquiry not confirmed')
  const data = await response.json()
  if (typeof data?.id !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(data.id)) {
    throw new Error('No valid reference')
  }
  return data.id
}
