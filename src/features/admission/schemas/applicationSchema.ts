import type { ApplicantProfile } from '../../../entities/application/types'
import type { Locale } from '../../../shared/types/common'
import {
  isBdMobile,
  isBirthRegistration,
  isEmail,
  required,
  type FieldErrors,
} from '../../../shared/lib/validation'
import { t } from '../../../shared/i18n/messages'

export type ApplicationFormValues = ApplicantProfile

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
  locale: Locale,
  requireSports: boolean,
): FieldErrors<keyof ApplicationFormValues> {
  const errors: FieldErrors<keyof ApplicationFormValues> = {}
  const req = t(locale, 'required')
  errors.nameEn = required(values.nameEn, req)
  errors.nameBn = required(values.nameBn, req)
  errors.dateOfBirth = required(values.dateOfBirth, req)
  errors.birthRegistration = required(values.birthRegistration, req)
  if (values.birthRegistration && !isBirthRegistration(values.birthRegistration)) {
    errors.birthRegistration = t(locale, 'invalidBirthReg')
  }
  errors.currentClass = required(values.currentClass, req)
  errors.guardianName = required(values.guardianName, req)
  errors.guardianRelation = required(values.guardianRelation, req)
  errors.guardianPhone = required(values.guardianPhone, req)
  if (values.guardianPhone && !isBdMobile(values.guardianPhone)) {
    errors.guardianPhone = t(locale, 'invalidMobile')
  }
  errors.phone = required(values.phone, req)
  if (values.phone && !isBdMobile(values.phone)) errors.phone = t(locale, 'invalidMobile')
  if (values.email && !isEmail(values.email)) errors.email = t(locale, 'invalidEmail')
  errors.address = required(values.address, req)
  errors.division = required(values.division, req)
  errors.district = required(values.district, req)
  errors.centerId = required(values.centerId, req)
  if (requireSports && values.sportIds.length === 0) {
    errors.sportIds = locale === 'bn' ? 'অন্তত একটি খেলা নির্বাচন করুন' : 'Select at least one sport'
  }
  if (!values.declaration) {
    errors.declaration =
      locale === 'bn' ? 'ঘোষণা নিশ্চিত করতে হবে' : 'You must confirm the declaration'
  }
  return Object.fromEntries(Object.entries(errors).filter(([, value]) => Boolean(value)))
}
