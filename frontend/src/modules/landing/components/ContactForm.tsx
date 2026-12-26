import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react'
import { CheckIcon } from '../../../shared/components/Icons'
import {
  ContactApiError,
  submitContactRequest,
  type ContactSuccess,
} from '../../../shared/services/contactApi'
import {
  interestLabels,
  type ContactInterest,
  type InterestRequest,
} from '../content'

interface ContactFormProps {
  interestRequest: InterestRequest | null
}

type FieldName =
  | 'fullName'
  | 'companyName'
  | 'email'
  | 'phone'
  | 'interest'
  | 'message'

interface FormValues {
  fullName: string
  companyName: string
  email: string
  phone: string
  interest: ContactInterest
  message: string
}

type FormErrors = Partial<Record<FieldName, string>>

type Status = 'idle' | 'submitting' | 'success'

const interestOptions: ContactInterest[] = ['trial', 'demo', 'info']

const emptyValues: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  interest: 'demo',
  message: '',
}

const fieldOrder: FieldName[] = [
  'fullName',
  'companyName',
  'email',
  'phone',
  'interest',
  'message',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  const fullName = values.fullName.trim()
  if (!fullName) {
    errors.fullName = 'Ingresa tu nombre.'
  } else if (fullName.length > 150) {
    errors.fullName = 'El nombre no puede superar los 150 caracteres.'
  }

  const companyName = values.companyName.trim()
  if (!companyName) {
    errors.companyName = 'Ingresa el nombre de tu empresa.'
  } else if (companyName.length > 200) {
    errors.companyName = 'El nombre de la empresa no puede superar los 200 caracteres.'
  }

  const email = values.email.trim()
  if (!email) {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (email.length > 254 || !emailPattern.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  const phone = values.phone.trim()
  if (phone.length > 30) {
    errors.phone = 'El teléfono no puede superar los 30 caracteres.'
  }

  const message = values.message.trim()
  if (!message) {
    errors.message = 'Cuéntanos brevemente qué necesitas.'
  } else if (message.length < 10) {
    errors.message = 'El mensaje debe tener al menos 10 caracteres.'
  } else if (message.length > 2000) {
    errors.message = 'El mensaje no puede superar los 2000 caracteres.'
  }

  return errors
}

export function ContactForm({ interestRequest }: ContactFormProps) {
  const baseId = useId()
  const [values, setValues] = useState<FormValues>(emptyValues)
  const [errors, setErrors] = useState<FormErrors>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [success, setSuccess] = useState<ContactSuccess | null>(null)

  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({})
  const successRef = useRef<HTMLDivElement | null>(null)

  // Si un CTA pide una demostración o una prueba, aplicamos esa preferencia al
  // formulario en el mismo render en que llega la petición.
  const [handledRequest, setHandledRequest] = useState<InterestRequest | null>(
    null,
  )
  if (interestRequest && interestRequest !== handledRequest) {
    setHandledRequest(interestRequest)
    setValues((previous) => ({ ...previous, interest: interestRequest.value }))
    setErrors((previous) => {
      if (!previous.interest) {
        return previous
      }
      const next = { ...previous }
      delete next.interest
      return next
    })
    setFormError(null)
    setSuccess(null)
    if (status === 'success') {
      setStatus('idle')
    }
  }

  useEffect(() => {
    if (success) {
      successRef.current?.focus()
    }
  }, [success])

  const updateValue = <K extends FieldName>(field: K, value: FormValues[K]) => {
    setValues((previous) => ({ ...previous, [field]: value }))
    setErrors((previous) => {
      if (!previous[field]) {
        return previous
      }
      const next = { ...previous }
      delete next[field]
      return next
    })
  }

  const focusFirstInvalid = (fieldErrors: FormErrors) => {
    const firstField = fieldOrder.find((field) => fieldErrors[field])
    if (firstField) {
      fieldRefs.current[firstField]?.focus()
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (status === 'submitting') {
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    setFormError(null)

    if (Object.keys(nextErrors).length > 0) {
      focusFirstInvalid(nextErrors)
      return
    }

    setStatus('submitting')

    try {
      const result = await submitContactRequest({
        fullName: values.fullName.trim(),
        companyName: values.companyName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim() || undefined,
        interest: values.interest,
        message: values.message.trim(),
      })
      setSuccess(result)
      setStatus('success')
    } catch (error) {
      setStatus('idle')

      if (error instanceof ContactApiError) {
        if (error.status === 400 && Object.keys(error.fieldErrors).length > 0) {
          const mappedErrors: FormErrors = {}
          for (const [field, messages] of Object.entries(error.fieldErrors)) {
            if (fieldOrder.includes(field as FieldName) && messages[0]) {
              mappedErrors[field as FieldName] = messages[0]
            }
          }
          setErrors(mappedErrors)
          setFormError('Revisa los campos marcados e intenta nuevamente.')
          focusFirstInvalid(mappedErrors)
        } else {
          setFormError(error.message)
        }
      } else {
        setFormError(
          'No pudimos enviar tu solicitud. Intenta nuevamente en unos minutos.',
        )
      }
    }
  }

  const resetForm = () => {
    setValues(emptyValues)
    setErrors({})
    setFormError(null)
    setSuccess(null)
    setStatus('idle')
  }

  const handleTextChange =
    (field: Exclude<FieldName, 'interest'>) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateValue(field, event.target.value)
    }

  const describedBy = (field: FieldName, hintId?: string) => {
    const ids = [hintId, errors[field] ? `${baseId}-${field}-error` : null].filter(
      Boolean,
    )
    return ids.length > 0 ? ids.join(' ') : undefined
  }

  if (success) {
    return (
      <div
        ref={successRef}
        className="contact-success"
        role="status"
        tabIndex={-1}
      >
        <span className="contact-success__mark" aria-hidden="true">
          <CheckIcon />
        </span>
        <h3>Solicitud enviada.</h3>
        <p>{success.message}</p>
        <p className="contact-success__ref">
          Referencia <span>{success.id}</span>
        </p>
        <button
          type="button"
          className="button button--outline"
          onClick={resetForm}
        >
          Enviar otra solicitud
        </button>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="contact-form__head">
        <h3>Escríbenos</h3>
        <p>Los campos marcados con * son obligatorios.</p>
      </div>

      {formError ? (
        <div className="contact-form__alert" role="alert">
          {formError}
        </div>
      ) : null}

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor={`${baseId}-fullName`}>Nombre completo *</label>
          <input
            ref={(element) => {
              fieldRefs.current.fullName = element
            }}
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            maxLength={150}
            value={values.fullName}
            onChange={handleTextChange('fullName')}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describedBy('fullName')}
          />
          {errors.fullName ? (
            <p id={`${baseId}-fullName-error`} className="field__error">
              {errors.fullName}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={`${baseId}-companyName`}>Nombre de tu empresa *</label>
          <input
            ref={(element) => {
              fieldRefs.current.companyName = element
            }}
            id={`${baseId}-companyName`}
            name="companyName"
            type="text"
            autoComplete="organization"
            maxLength={200}
            value={values.companyName}
            onChange={handleTextChange('companyName')}
            aria-invalid={errors.companyName ? true : undefined}
            aria-describedby={describedBy('companyName')}
          />
          {errors.companyName ? (
            <p id={`${baseId}-companyName-error`} className="field__error">
              {errors.companyName}
            </p>
          ) : null}
        </div>
      </div>

      <div className="contact-form__row">
        <div className="field">
          <label htmlFor={`${baseId}-email`}>Correo electrónico *</label>
          <input
            ref={(element) => {
              fieldRefs.current.email = element
            }}
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={254}
            value={values.email}
            onChange={handleTextChange('email')}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy('email')}
          />
          {errors.email ? (
            <p id={`${baseId}-email-error`} className="field__error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor={`${baseId}-phone`}>Teléfono (opcional)</label>
          <input
            ref={(element) => {
              fieldRefs.current.phone = element
            }}
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={30}
            value={values.phone}
            onChange={handleTextChange('phone')}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('phone')}
          />
          {errors.phone ? (
            <p id={`${baseId}-phone-error`} className="field__error">
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <fieldset className="field field--choices">
        <legend>¿Qué te interesa? *</legend>
        <div className="choices">
          {interestOptions.map((option) => (
            <label
              key={option}
              className={
                values.interest === option
                  ? 'choice choice--selected'
                  : 'choice'
              }
            >
              <input
                type="radio"
                name="interest"
                value={option}
                checked={values.interest === option}
                onChange={() => updateValue('interest', option)}
              />
              <span>{interestLabels[option]}</span>
            </label>
          ))}
        </div>
        {errors.interest ? (
          <p id={`${baseId}-interest-error`} className="field__error">
            {errors.interest}
          </p>
        ) : null}
      </fieldset>

      <div className="field">
        <div className="field__label-row">
          <label htmlFor={`${baseId}-message`}>Cuéntanos qué necesitas *</label>
          <span className="field__counter" aria-hidden="true">
            {values.message.length} / 2000
          </span>
        </div>
        <textarea
          ref={(element) => {
            fieldRefs.current.message = element
          }}
          id={`${baseId}-message`}
          name="message"
          rows={5}
          maxLength={2000}
          value={values.message}
          onChange={handleTextChange('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('message', `${baseId}-message-hint`)}
        />
        <p id={`${baseId}-message-hint`} className="field__hint">
          Cuéntanos qué tipo de negocio tienes y qué te gustaría resolver.
          Mínimo 10 caracteres.
        </p>
        {errors.message ? (
          <p id={`${baseId}-message-error`} className="field__error">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div className="contact-form__footer">
        <button
          type="submit"
          className="button button--amber"
          disabled={status === 'submitting'}
          aria-busy={status === 'submitting'}
        >
          {status === 'submitting' ? 'Enviando solicitud…' : 'Enviar solicitud'}
        </button>
        <p>
          Usaremos tus datos solo para responder a esta solicitud.
        </p>
      </div>
    </form>
  )
}
