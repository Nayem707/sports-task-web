import { useState, type FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../../app/providers/AuthProvider'
import { useLocale } from '../../../app/providers/LocaleProvider'
import { paths } from '../../../app/router/paths'
import { normalizeError } from '../../../shared/api/errors'
import { required } from '../../../shared/lib/validation'

export function useLoginForm() {
  const { login } = useAuth()
  const { locale, tx } = useLocale()
  const navigate = useNavigate()
  const location = useLocation()
  const [userId, setUserId] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ userId?: string; password?: string }>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const next = {
      userId: required(userId, tx('required')),
      password: required(password, tx('required')),
    }
    setErrors(next)
    if (next.userId || next.password) return
    setSubmitting(true)
    setSubmitError(null)
    try {
      await login(userId.trim(), password)
      const from = (location.state as { from?: string } | null)?.from
      navigate(from || paths.dashboard, { replace: true })
    } catch (error) {
      setSubmitError(normalizeError(error).message)
    } finally {
      setSubmitting(false)
    }
  }

  return {
    userId,
    password,
    errors,
    submitError,
    submitting,
    setUserId,
    setPassword,
    onSubmit,
    locale,
  }
}
