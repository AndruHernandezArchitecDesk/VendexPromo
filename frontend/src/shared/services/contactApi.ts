import type { ContactInterest } from '../../modules/landing/content'

export interface ContactPayload {
  fullName: string
  companyName: string
  email: string
  phone?: string
  interest: ContactInterest
  message: string
}

export interface ContactSuccess {
  id: string
  message: string
}

export class ContactApiError extends Error {
  readonly status: number
  readonly fieldErrors: Record<string, string[]>

  constructor(message: string, status: number, fieldErrors: Record<string, string[]> = {}) {
    super(message)
    this.name = 'ContactApiError'
    this.status = status
    this.fieldErrors = fieldErrors
  }
}

interface ValidationProblem {
  title?: string
  errors?: Record<string, string[]>
}

function isValidationProblem(value: unknown): value is ValidationProblem {
  return typeof value === 'object' && value !== null && 'errors' in value
}

export async function submitContactRequest(
  payload: ContactPayload,
  signal?: AbortSignal,
): Promise<ContactSuccess> {
  let response: Response

  try {
    response = await fetch('/api/public/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal,
    })
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error
    }
    throw new ContactApiError(
      'No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.',
      0,
    )
  }

  if (response.ok) {
    return (await response.json()) as ContactSuccess
  }

  if (response.status === 429) {
    throw new ContactApiError(
      'Recibimos muchas solicitudes desde esta conexión. Espera un minuto e intenta nuevamente.',
      429,
    )
  }

  let problem: unknown = null
  try {
    problem = await response.json()
  } catch {
    // The response may not contain JSON; fall back to the generic message below.
  }

  if (response.status === 400 && isValidationProblem(problem) && problem.errors) {
    throw new ContactApiError(
      'Revisa los campos marcados e intenta nuevamente.',
      400,
      problem.errors,
    )
  }

  throw new ContactApiError(
    'No pudimos enviar tu solicitud. Intenta nuevamente en unos minutos.',
    response.status,
  )
}
