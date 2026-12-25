import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'
import type { PaymentOperator, PaymentProvider, PaymentRecord } from '@/shared/api/mocks/store'
import type { FeeInvoice } from '@/shared/types/student.types'

export type InitiatePaymentInput = {
  purpose: 'application' | 'college-fee'
  referenceId: string
  provider: PaymentProvider
  operator: PaymentOperator
}

export function initiatePayment(input: InitiatePaymentInput): Promise<PaymentRecord> {
  return apiRequest(endpoints.payments, { method: 'POST', body: input })
}

export function listFees(): Promise<{ items: FeeInvoice[] }> {
  return apiRequest(endpoints.fees)
}

export function getPayment(paymentId: string): Promise<PaymentRecord> {
  return apiRequest(endpoints.payment(paymentId), { auth: false })
}

export function confirmPayment(
  paymentId: string,
  outcome: 'paid' | 'cancel',
): Promise<PaymentRecord> {
  return apiRequest(endpoints.paymentConfirm(paymentId), {
    method: 'POST',
    body: { outcome },
    auth: false,
  })
}

/** Adapter boundary for gateway redirects. UI must not construct provider URLs. */
export function resolveGatewayRedirect(payment: PaymentRecord): string {
  if (payment.provider === 'ekpay') {
    return payment.redirectUrl
  }
  return payment.redirectUrl
}
