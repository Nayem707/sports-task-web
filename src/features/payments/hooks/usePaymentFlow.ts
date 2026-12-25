import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getApplication } from '../../../shared/api/applications'
import { initiatePayment, resolveGatewayRedirect } from '../../../shared/api/payments'
import { normalizeError } from '../../../shared/api/errors'
import type { PaymentOperator } from '../../../shared/api/mocks/store'
import { useAsync } from '../../../shared/hooks/useAsync'

export function useApplicantPayment(applicationId: string) {
  const application = useAsync(() => getApplication(applicationId), [applicationId])
  const navigate = useNavigate()
  const [operator, setOperator] = useState<PaymentOperator>('bkash')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function startPayment() {
    setSubmitting(true)
    setError(null)
    try {
      const payment = await initiatePayment({
        purpose: 'application',
        referenceId: applicationId,
        provider: 'ekpay',
        operator,
      })
      navigate(resolveGatewayRedirect(payment))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setSubmitting(false)
    }
  }

  return { application, operator, setOperator, submitting, error, startPayment }
}
