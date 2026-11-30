'use client'

import { useRef, useState } from 'react'

import { profile } from '@/data/profile'
import { services } from '@/data/services'
import { ArrowRightIcon } from '@/components/ui/icons'

type FieldName = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FieldName, string>>

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'error'; message: string }

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const serviceOptions = [
  'General enquiry',
  ...services.map((service) => service.title),
  'Something else',
]

function validate(data: FormData): FieldErrors {
  const errors: FieldErrors = {}
  const name = String(data.get('name') ?? '').trim()
  const email = String(data.get('email') ?? '').trim()
  const subject = String(data.get('subject') ?? '').trim()
  const message = String(data.get('message') ?? '').trim()

  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Please enter a valid email address.'
  if (subject.length < 3) errors.subject = 'Please add a short subject.'
  if (message.length < 10) {
    errors.message = 'Please write at least a sentence or two.'
  }

  return errors
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const formRef = useRef<HTMLFormElement>(null)

  function clearError(name: FieldName) {
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status.kind === 'sending') return

    const form = event.currentTarget
    const data = new FormData(form)
    const found = validate(data)
    setErrors(found)

    const firstError = (
      ['name', 'email', 'subject', 'message'] as FieldName[]
    ).find((field) => found[field])

    if (firstError) {
      const element = form.elements.namedItem(firstError)
      if (element instanceof HTMLElement) element.focus()
      return
    }

    setStatus({ kind: 'sending' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      const json: unknown = await response.json().catch(() => null)
      const payload =
        json && typeof json === 'object'
          ? (json as Record<string, unknown>)
          : null

      const succeeded =
        response.ok &&
        payload !== null &&
        (payload.success === 'true' || payload.success === true)

      if (!succeeded) {
        const message =
          payload && typeof payload.message === 'string'
            ? payload.message
            : 'The form service did not accept the message.'
        setStatus({
          kind: 'error',
          message: `${message} You can also email me directly at ${profile.email}.`,
        })
        return
      }

      setStatus({ kind: 'sent' })
    } catch {
      setStatus({
        kind: 'error',
        message: `Could not reach the form service. Please email me directly at ${profile.email}.`,
      })
    }
  }

  function reset() {
    formRef.current?.reset()
    setErrors({})
    setStatus({ kind: 'idle' })
  }

  if (status.kind === 'sent') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex h-full flex-col justify-center py-6"
      >
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-paper text-ink"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="m4 12.5 5 5L20 6.5" />
          </svg>
        </span>
        <h3 className="mt-4 font-serif text-[1.375rem] text-ink">
          Message sent.
        </h3>
        <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-secondary">
          Thank you for writing. I will reply to the email address you left when
          I can.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-5 inline-flex w-fit items-center text-[0.8125rem] font-medium text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-link"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      action="/api/contact"
      method="POST"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
    >
      <input
        type="text"
        name="_honeypot"
        autoComplete="off"
        tabIndex={-1}
        aria-hidden="true"
        className="absolute -z-20 h-0 w-0 overflow-hidden border-0 p-0"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          name="name"
          label="Name"
          type="text"
          placeholder="Your name"
          autoComplete="name"
          error={errors.name}
          onClear={() => clearError('name')}
        />
        <Field
          name="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          error={errors.email}
          onClear={() => clearError('email')}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="service"
            className="block text-[0.8125rem] font-medium text-ink"
          >
            Service <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <select
            id="service"
            name="service"
            defaultValue=""
            className="mt-1.5 block w-full rounded-lg border border-rule bg-paper px-3 py-2.5 text-[0.9375rem] text-ink focus:border-link focus:outline-none focus:ring-2 focus:ring-accent-soft"
          >
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
        <Field
          name="subject"
          label="Subject"
          type="text"
          placeholder="What is this about?"
          error={errors.subject}
          onClear={() => clearError('subject')}
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[0.8125rem] font-medium text-ink"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell me what you are working on, or what you would like to discuss."
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'message-error' : undefined}
          onInput={() => clearError('message')}
          className={`mt-1.5 block min-h-[8.5rem] w-full resize-y rounded-lg border bg-paper px-3 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent-soft ${
            errors.message ? 'border-ink' : 'border-rule focus:border-link'
          }`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs font-medium text-ink">
            {errors.message}
          </p>
        ) : null}
      </div>

      {status.kind === 'error' ? (
        <p
          role="alert"
          className="rounded-lg border border-ink-muted bg-surface px-3.5 py-3 text-[0.8125rem] leading-relaxed text-ink-secondary"
        >
          {status.message}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status.kind === 'sending'}
          className="btn btn-primary group min-w-[9rem] w-full justify-center sm:w-auto"
        >
          {status.kind === 'sending' ? (
            <>
              <span
                aria-hidden="true"
                className="mr-0.5 inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-paper/30 border-t-paper motion-reduce:animate-none"
              />
              Sending
            </>
          ) : (
            <>
              Message
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function Field({
  name,
  label,
  type,
  placeholder,
  autoComplete,
  error,
  onClear,
}: {
  name: FieldName
  label: string
  type: 'text' | 'email'
  placeholder: string
  autoComplete?: string
  error?: string
  onClear: () => void
}) {
  const errorId = `${name}-error`

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[0.8125rem] font-medium text-ink"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onInput={onClear}
        className={`mt-1.5 block w-full rounded-lg border bg-paper px-3 py-2.5 text-[0.9375rem] text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-accent-soft ${
          error ? 'border-ink' : 'border-rule focus:border-link'
        }`}
      />
      {error ? (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-ink">
          {error}
        </p>
      ) : null}
    </div>
  )
}
