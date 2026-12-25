import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { paths } from '../../../app/router/paths'
import type { EventDetails } from '../../../entities/event/types'
import { useLocale } from '../../../i18n/hooks/useLocale'
import { submitApplication } from '../../../shared/api/applications'
import { normalizeError } from '../../../shared/api/errors'
import { hasErrors, type FieldErrors } from '../../../shared/lib/validation'
import {
  emptyApplication,
  validateApplication,
  type ApplicationErrorKey,
  type ApplicationFormValues,
} from '../schemas/applicationSchema'

function translateError(
  key: ApplicationErrorKey | undefined,
  t: ReturnType<typeof useLocale>['t'],
): string | undefined {
  if (!key) return undefined
  if (key === 'errors.sport' || key === 'errors.declaration') return t(key)
  return t(key, { ns: 'common' })
}

export function useApplicationForm(event: EventDetails) {
  const navigate = useNavigate()
  const { t } = useLocale(['admission', 'common'])
  const [values, setValues] = useState<ApplicationFormValues>(emptyApplication)
  const [errorKeys, setErrorKeys] = useState<ReturnType<typeof validateApplication>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const errors = useMemo<FieldErrors<keyof ApplicationFormValues>>(() => {
    const next: FieldErrors<keyof ApplicationFormValues> = {}
    for (const [id, key] of Object.entries(errorKeys) as Array<[keyof ApplicationFormValues, ApplicationErrorKey | undefined]>) {
      const message = translateError(key, t)
      if (message) next[id] = message
    }
    return next
  }, [errorKeys, t])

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
    const nextErrors = validateApplication(values, event.sports.length > 0)
    setErrorKeys(nextErrors)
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
