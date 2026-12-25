import type { ApplicationRecord } from '@/shared/types/application.types'
import type { FeeInvoice } from '@/shared/types/student.types'
import { mockStudent } from '@/shared/api/mocks/data'

type PaymentRecord = {
  id: string
  purpose: 'application' | 'college-fee'
  referenceId: string
  amount: number
  provider: PaymentProvider
  operator: PaymentOperator
  status: 'initiated' | 'paid' | 'cancelled'
  redirectUrl: string
  createdAt: string
}

export type PaymentProvider = 'ekpay'
export type PaymentOperator = 'bkash' | 'nagad' | 'other'

const applications = new Map<string, ApplicationRecord>()
const payments = new Map<string, PaymentRecord>()
const invoices: FeeInvoice[] = mockStudent.invoices.map((invoice) => ({ ...invoice }))

let applicationSeq = 1001

export const mockStore = {
  listApplications(): ApplicationRecord[] {
    return [...applications.values()]
  },
  getApplication(id: string): ApplicationRecord | undefined {
    return applications.get(id)
  },
  saveApplication(record: ApplicationRecord): ApplicationRecord {
    applications.set(record.id, record)
    return record
  },
  nextApplicationId(): string {
    const id = `ADP-2027-${String(applicationSeq).padStart(4, '0')}`
    applicationSeq += 1
    return id
  },
  savePayment(record: PaymentRecord): PaymentRecord {
    payments.set(record.id, record)
    return record
  },
  getPayment(id: string): PaymentRecord | undefined {
    return payments.get(id)
  },
  listInvoices(): FeeInvoice[] {
    return invoices.map((invoice) => ({ ...invoice }))
  },
  markInvoicePaid(id: string): FeeInvoice | undefined {
    const invoice = invoices.find((item) => item.id === id)
    if (!invoice) return undefined
    invoice.status = 'paid'
    return { ...invoice }
  },
  reset(): void {
    applications.clear()
    payments.clear()
    invoices.splice(0, invoices.length, ...mockStudent.invoices.map((invoice) => ({ ...invoice })))
    applicationSeq = 1001
  },
}

export type { PaymentRecord }
