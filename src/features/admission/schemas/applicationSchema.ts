import type { ApplicantProfile } from '../../../entities/application/types'
import {
  isBdMobile,
  isBirthRegistration,
  isEmail,
  required,
} from '../../../shared/lib/validation'

export type ApplicationFormValues = ApplicantProfile

export type ApplicationErrorKey =
  | 'form.required'
  | 'form.invalidBirthReg'
  | 'form.invalidMobile'
  | 'form.invalidEmail'
  | 'errors.sport'
  | 'errors.declaration'

export type ApplicationFieldErrors = Partial<Record<keyof ApplicationFormValues, ApplicationErrorKey>>

export const emptyApplication = (): ApplicationFormValues => ({
  nameEn: '',
  nameBn: '',
  dateOfBirth: '',
  gender: 'male',
  birthRegistration: '',
  currentClass: '',
  guardianName: '',
  guardianRelation: '',
  guardianPhone: '',
  phone: '',
  email: '',
  address: '',
  division: '',
  district: '',
  centerId: '',
  sportIds: [],
  photoName: '',
  declaration: false,
})

export function validateApplication(
  values: ApplicationFormValues,
  requireSports: boolean,
): ApplicationFieldErrors {
  const errors: ApplicationFieldErrors = {}
  errors.nameEn = required(values.nameEn, 'form.required')
  errors.nameBn = required(values.nameBn, 'form.required')
  errors.dateOfBirth = required(values.dateOfBirth, 'form.required')
  errors.birthRegistration = required(values.birthRegistration, 'form.required')
  if (values.birthRegistration && !isBirthRegistration(values.birthRegistration)) {
    errors.birthRegistration = 'form.invalidBirthReg'
  }
  errors.currentClass = required(values.currentClass, 'form.required')
  errors.guardianName = required(values.guardianName, 'form.required')
  errors.guardianRelation = required(values.guardianRelation, 'form.required')
  errors.guardianPhone = required(values.guardianPhone, 'form.required')
  if (values.guardianPhone && !isBdMobile(values.guardianPhone)) {
    errors.guardianPhone = 'form.invalidMobile'
  }
  errors.phone = required(values.phone, 'form.required')
  if (values.phone && !isBdMobile(values.phone)) errors.phone = 'form.invalidMobile'
  if (values.email && !isEmail(values.email)) errors.email = 'form.invalidEmail'
  errors.address = required(values.address, 'form.required')
  errors.division = required(values.division, 'form.required')
  errors.district = required(values.district, 'form.required')
  errors.centerId = required(values.centerId, 'form.required')
  if (requireSports && values.sportIds.length === 0) {
    errors.sportIds = 'errors.sport'
  }
  if (!values.declaration) {
    errors.declaration = 'errors.declaration'
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => Boolean(value)))
}
