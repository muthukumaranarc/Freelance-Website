import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import App from '../src/App'
import { sendMessage } from '../src/api/client'
import '../src/index.css'

export function TestRouter({ children }) {
  return <MemoryRouter initialEntries={['/?category=Custom#services']}>{children}</MemoryRouter>
}

async function mockRequest(url, options) {
  const { name, email, message } = JSON.parse(options.body)
  if (url !== '/api/messages' || options.method !== 'POST' || !name || !email.endsWith('@example.invalid') ||
      !message.startsWith('Website enquiry') || message.length > 3000) return new Response(null, { status: 400 })
  if (email === 'fail@example.invalid') return new Response(null, { status: 503 })
  if (email === 'empty@example.invalid') return Response.json({}, { status: 201 })
  await new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, email === 'slow@example.invalid' ? 15000 : 850)
    options.signal.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(options.signal.reason)
    }, { once: true })
  })
  return Response.json({ id: 'local-test-only' }, { status: 201 })
}

function submit(payload, signal) {
  return sendMessage(payload, signal, '/api/messages', mockRequest)
}

createRoot(document.getElementById('root')).render(
  <>
    <div style={{ position: 'fixed', bottom: 0, right: 0, zIndex: 200, background: 'black', color: 'white', pointerEvents: 'none' }}>
      Local test only · No network
    </div>
    <App router={TestRouter} submitEnquiry={submit} />
  </>
)
