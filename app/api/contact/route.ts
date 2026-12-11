import { profile } from '@/data/profile'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_BODY_BYTES = 32 * 1024

function readField(data: FormData, name: string) {
  return String(data.get(name) ?? '').trim()
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) {
    return Response.json(
      { success: false, message: 'The message is too large.' },
      { status: 413 }
    )
  }

  let data: FormData
  try {
    data = await request.formData()
  } catch {
    return Response.json(
      { success: false, message: 'The form data could not be read.' },
      { status: 400 }
    )
  }

  if (readField(data, '_honeypot')) {
    return Response.json({ success: true })
  }

  const name = readField(data, 'name')
  const email = readField(data, 'email')
  const subject = readField(data, 'subject')
  const message = readField(data, 'message')

  if (
    name.length < 2 ||
    name.length > 120 ||
    !EMAIL_PATTERN.test(email) ||
    email.length > 254 ||
    subject.length < 3 ||
    subject.length > 200 ||
    message.length < 10 ||
    message.length > 5000
  ) {
    return Response.json(
      { success: false, message: 'Please check the form fields and try again.' },
      { status: 400 }
    )
  }

  const outbound = new FormData()
  for (const field of ['name', 'email', 'subject', 'message', 'service']) {
    const value = readField(data, field)
    if (value) outbound.set(field, value)
  }
  outbound.set('_captcha', 'false')
  outbound.set('_template', 'table')
  outbound.set('_subject', 'New message from faizyab.me')

  try {
    const response = await fetch(
      `https://formsubmit.co/ajax/${profile.email}`,
      {
        method: 'POST',
        body: outbound,
        headers: {
          Accept: 'application/json',
          // FormSubmit rejects server-side requests that lack a browser origin
          Origin: 'https://faizyab.me',
          Referer: 'https://faizyab.me/contact',
        },
        cache: 'no-store',
        signal: AbortSignal.timeout(15000),
      }
    )

    const payload: unknown = await response.json().catch(() => null)
    const result =
      payload && typeof payload === 'object'
        ? (payload as Record<string, unknown>)
        : null
    const succeeded =
      response.ok &&
      result !== null &&
      (result.success === 'true' || result.success === true)

    if (!succeeded) {
      return Response.json(
        {
          success: false,
          message: 'The message could not be delivered right now.',
        },
        { status: 502 }
      )
    }

    return Response.json({ success: true })
  } catch {
    return Response.json(
      {
        success: false,
        message: 'The message could not be delivered right now.',
      },
      { status: 502 }
    )
  }
}
