export type ApplicationStatus = 'draft' | 'submitted' | 'payment_pending' | 'paid' | 'rejected'

export type ApplicantProfile = {
  nameEn: string
  nameBn: string
  dateOfBirth: string
  gender: 'male' | 'female' | 'other'
  birthRegistration: string
  currentClass: string
  guardianName: string
  guardianRelation: string
  guardianPhone: string
  phone: string
  email: string
  address: string
  division: string
  district: string
  centerId: string
  sportIds: string[]
  photoName?: string
  declaration: boolean
}

export type ApplicationRecord = {
  id: string
  eventId: string
  status: ApplicationStatus
  applicant: ApplicantProfile
  feeAmount: number
  createdAt: string
  paidAt?: string
}
