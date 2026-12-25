import type { SportOption } from '@/shared/types/event.types'

export type SportProfile = SportOption & {
  photo: string
  admissionClasses: number[]
  heightFeet: number
  heightInches: number
  ageFrom: number
  ageTo: number
  weightKg: number
}

const photo = '/images/sports/photo.png'

export const sportsCatalog: SportProfile[] = [
  { id: 'archery', name: { bn: 'আর্চারি', en: 'Archery' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
  { id: 'athletics', name: { bn: 'অ্যাথলেটিক্স', en: 'Athletics' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 15, weightKg: 30 },
  { id: 'badminton', name: { bn: 'ব্যাডমিন্টন', en: 'Badminton' }, photo, admissionClasses: [8, 7, 6, 5], heightFeet: 5, heightInches: 3, ageFrom: 9, ageTo: 13, weightKg: 55 },
  { id: 'basketball', name: { bn: 'বাস্কেটবল', en: 'Basketball' }, photo, admissionClasses: [9, 8, 7, 6], heightFeet: 5, heightInches: 8, ageFrom: 10, ageTo: 15, weightKg: 30 },
  { id: 'boxing', name: { bn: 'বক্সিং', en: 'Boxing' }, photo, admissionClasses: [8, 7, 6, 5, 4], heightFeet: 4, heightInches: 0, ageFrom: 8, ageTo: 13, weightKg: 30 },
  { id: 'chess', name: { bn: 'দাবা', en: 'Chess' }, photo, admissionClasses: [3, 2], heightFeet: 3, heightInches: 8, ageFrom: 7, ageTo: 8, weightKg: 30 },
  { id: 'cricket', name: { bn: 'ক্রিকেট', en: 'Cricket' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
  { id: 'football', name: { bn: 'ফুটবল', en: 'Football' }, photo, admissionClasses: [6, 5, 4, 3], heightFeet: 3, heightInches: 10, ageFrom: 7, ageTo: 11, weightKg: 30 },
  { id: 'gymnastics', name: { bn: 'জিমন্যাস্টিক্স', en: 'Gymnastics' }, photo, admissionClasses: [5, 4, 3], heightFeet: 3, heightInches: 10, ageFrom: 7, ageTo: 10, weightKg: 30 },
  { id: 'hockey', name: { bn: 'হকি', en: 'Hockey' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 80 },
  { id: 'judo', name: { bn: 'জুডো', en: 'Judo' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
  { id: 'kabaddi', name: { bn: 'কাবাডি', en: 'Kabaddi' }, photo, admissionClasses: [9, 8, 7], heightFeet: 4, heightInches: 8, ageFrom: 9, ageTo: 15, weightKg: 30 },
  { id: 'karate', name: { bn: 'কারাতে', en: 'Karate' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
  { id: 'shooting', name: { bn: 'শুটিং', en: 'Shooting' }, photo, admissionClasses: [8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 13, weightKg: 30 },
  { id: 'squash', name: { bn: 'স্কোয়াশ', en: 'Squash' }, photo, admissionClasses: [8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 13, weightKg: 30 },
  { id: 'swimming', name: { bn: 'সাঁতার', en: 'Swimming' }, photo, admissionClasses: [7, 6, 5, 4, 3, 2], heightFeet: 3, heightInches: 8, ageFrom: 6, ageTo: 12, weightKg: 30 },
  { id: 'table-tennis', name: { bn: 'টেবিল টেনিস', en: 'Table Tennis' }, photo, admissionClasses: [7, 6, 5, 4, 3], heightFeet: 4, heightInches: 8, ageFrom: 7, ageTo: 12, weightKg: 30 },
  { id: 'taekwondo', name: { bn: 'তায়কোয়ানডো', en: 'Taekwondo' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
  { id: 'tennis', name: { bn: 'টেনিস', en: 'Tennis' }, photo, admissionClasses: [8, 7, 6, 5, 4, 3], heightFeet: 3, heightInches: 10, ageFrom: 7, ageTo: 13, weightKg: 30 },
  { id: 'volleyball', name: { bn: 'ভলিবল', en: 'Volleyball' }, photo, admissionClasses: [9, 8, 7, 6], heightFeet: 5, heightInches: 8, ageFrom: 10, ageTo: 15, weightKg: 70 },
  { id: 'weightlifting', name: { bn: 'ভারোত্তোলন', en: 'Weightlifting' }, photo, admissionClasses: [9, 8, 7, 6], heightFeet: 4, heightInches: 4, ageFrom: 10, ageTo: 15, weightKg: 30 },
  { id: 'wushu', name: { bn: 'উশু', en: 'Wushu' }, photo, admissionClasses: [9, 8, 7, 6, 5], heightFeet: 4, heightInches: 1, ageFrom: 9, ageTo: 14, weightKg: 30 },
]

export function findSport(id: string) {
  return sportsCatalog.find((sport) => sport.id === id)
}
