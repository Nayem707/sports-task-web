export type FieldErrors<T extends string = string> = Partial<Record<T, string>>

const BD_MOBILE = /^01[3-9]\d{8}$/
const BIRTH_REG = /^\d{17}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function required(value: string, message: string): string | undefined {
  return value.trim() ? undefined : message
}

export function isBdMobile(value: string): boolean {
  return BD_MOBILE.test(value.trim())
}

export function isBirthRegistration(value: string): boolean {
  return BIRTH_REG.test(value.trim())
}

export function isEmail(value: string): boolean {
  return EMAIL.test(value.trim())
}

export function firstError(errors: FieldErrors): string | undefined {
  return Object.values(errors).find(Boolean)
}

export function hasErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean)
}
