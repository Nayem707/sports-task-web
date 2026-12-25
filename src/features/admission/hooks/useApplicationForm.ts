import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { paths } from '../../../app/router/paths'
import { useLocale } from '../../../app/providers/LocaleProvider'
import type { EventDetails } from '../../../entities/event/types'
import { submitApplication } from '../../../shared/api/applications'
import { normalizeError } from '../../../shared/api/errors'
import { hasErrors } from '../../../shared/lib/validation'
import {
  emptyApplication,
  validateApplication,
  type ApplicationFormValues,
} from '../schemas/applicationSchema'

export function useApplicationForm(event: EventDetails) {
  const { locale } = useLocale()
  const navigate = useNavigate()
  const [values, setValues] = useState<ApplicationFormValues>(emptyApplication)
  const [errors, setErrors] = useState<ReturnType<typeof validateApplication>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errorList = useMemo(
    () =>
      Object.entries(errors)
        .filter(([, message]) => Boolean(message))
        .map(([id, message]) => ({ id, message: String(message) })),
    [errors],
  )

  function update<K extends keyof ApplicationFormValues>(key: K, value: ApplicationFormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  async function submit() {
    const nextErrors = validateApplication(values, locale, event.sports.length > 0)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      const record = await submitApplication(event.id, values)
      navigate(record.status === 'payment_pending' ? paths.payment(record.id) : paths.applicationCopy(record.id))
    } catch (error) {
      setSubmitError(normalizeError(error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return { values, errors, errorList, submitting, submitError, update, submit }
}
