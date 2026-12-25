import { beforeEach, describe, expect, it } from 'vitest'
import { addApplicationSports, emptyApplication, submitApplication } from '@/pages/admission'
import { confirmPayment, initiatePayment } from '@/pages/payment'
import { mockStore } from '@/shared/api/mocks/store'

const applicant = {
  ...emptyApplication(),
  nameEn: 'Rahim Uddin',
  nameBn: 'রহিম উদ্দিন',
  dateOfBirth: '2013-05-01',
  birthRegistration: '12345678901234567',
  currentClass: '6',
  guardianName: 'Karim',
  guardianRelation: 'Father',
  guardianPhone: '01712345678',
  phone: '01812345678',
  address: 'Savar',
  division: 'Dhaka',
  district: 'Dhaka',
  centerId: 'dhaka',
  sportIds: ['football', 'cricket'],
  declaration: true,
}

describe('admission and payment happy path', () => {
  beforeEach(() => {
    mockStore.reset()
  })

  it('submits an application and initiates Ekpay payment', async () => {
    const application = await submitApplication('admission-2027', applicant)
    expect(application.status).toBe('payment_pending')
    expect(application.feeAmount).toBe(400)

    const payment = await initiatePayment({
      purpose: 'application',
      referenceId: application.id,
      provider: 'ekpay',
      operator: 'bkash',
    })
    expect(payment.redirectUrl).toContain('/payment/gateway/')

    const confirmed = await confirmPayment(payment.id, 'paid')
    expect(confirmed.status).toBe('paid')
    expect(mockStore.getApplication(application.id)?.status).toBe('paid')
  })

  it('adds a new sport and updates the application fee', async () => {
    const application = await submitApplication('admission-2027', applicant)
    const updated = await addApplicationSports(application.id, applicant.birthRegistration, ['swimming'])
    expect(updated.applicant.sportIds).toEqual(['football', 'cricket', 'swimming'])
    expect(updated.feeAmount).toBe(600)
    expect(updated.status).toBe('payment_pending')
  })
})
