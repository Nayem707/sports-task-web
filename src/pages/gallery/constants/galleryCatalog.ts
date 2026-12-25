import type { EventCategory } from '@/shared/types/event.types'
import type { LocalizedText } from '@/shared/types/common.types'

export type GalleryItem = {
  id: string
  eventId: string
  category: EventCategory
  src: string
  eventTitle: LocalizedText
  caption: LocalizedText
}

export const galleryCatalog: GalleryItem[] = [
  {
    id: 'admission-campus',
    eventId: 'admission-2027',
    category: 'admission',
    src: '/images/hero-bg.png',
    eventTitle: { bn: 'দীর্ঘমেয়াদি ভর্তি-২০২৭', en: 'Admission-2027 (long-term)' },
    caption: { bn: 'বিকেএসপি ক্যাম্পাসে ক্রীড়া প্রশিক্ষণ', en: 'Sports training on the BKSP campus' },
  },
  {
    id: 'admission-tennis',
    eventId: 'admission-2027',
    category: 'admission',
    src: '/images/gallery/admission-tennis.jpg',
    eventTitle: { bn: 'দীর্ঘমেয়াদি ভর্তি-২০২৭', en: 'Admission-2027 (long-term)' },
    caption: { bn: 'বিকেএসপি কাপ টেনিস টুর্নামেন্ট ২০২৬', en: 'BKSP Cup tennis tournament 2026' },
  },
  {
    id: 'admission-pavilion',
    eventId: 'admission-2027',
    category: 'admission',
    src: '/images/gallery/admission-pavilion.jpg',
    eventTitle: { bn: 'দীর্ঘমেয়াদি ভর্তি-২০২৭', en: 'Admission-2027 (long-term)' },
    caption: { bn: 'ক্রিকেট প্যাভিলিয়ন, ১ নং মাঠ', en: 'Cricket pavilion, ground 1' },
  },
  {
    id: 'defence-judo',
    eventId: 'youth-self-defence-2026',
    category: 'course',
    src: '/images/gallery/defence-judo.jpg',
    eventTitle: {
      bn: 'যুবদের আত্মরক্ষামূলক মৌলিক প্রশিক্ষণ - ২০২৬-২৭',
      en: 'Youth self-defence basic training 2026-27',
    },
    caption: { bn: 'জুডো কাতা চ্যাম্পিয়নশিপ ২০২৬', en: 'Judo kata championship 2026' },
  },
  {
    id: 'defence-taekwondo',
    eventId: 'youth-self-defence-2026',
    category: 'course',
    src: '/images/gallery/defence-taekwondo.jpg',
    eventTitle: {
      bn: 'যুবদের আত্মরক্ষামূলক মৌলিক প্রশিক্ষণ - ২০২৬-২৭',
      en: 'Youth self-defence basic training 2026-27',
    },
    caption: { bn: 'তায়কোয়ানডো প্রদর্শনী', en: 'Taekwondo demonstration' },
  },
  {
    id: 'coaches-football',
    eventId: 'coaches-course-2026',
    category: 'course',
    src: '/images/gallery/coaches-football.jpg',
    eventTitle: {
      bn: 'কোচেস কোর্স - ২০২৬ (বাস্কেটবল, ক্রিকেট, ফুটবল)',
      en: 'Coaches Course - 2026 (Basketball, Cricket, Football)',
    },
    caption: { bn: 'বিকেএসপি ফুটবল দল', en: 'BKSP football team' },
  },
  {
    id: 'coaches-cricket',
    eventId: 'coaches-course-2026',
    category: 'course',
    src: '/images/gallery/coaches-cricket.jpg',
    eventTitle: {
      bn: 'কোচেস কোর্স - ২০২৬ (বাস্কেটবল, ক্রিকেট, ফুটবল)',
      en: 'Coaches Course - 2026 (Basketball, Cricket, Football)',
    },
    caption: { bn: 'ক্রিকেট ইনডোর অনুশীলন', en: 'Indoor cricket practice' },
  },
  {
    id: 'camp-hockey',
    eventId: 'notun-kuri-camp-2026',
    category: 'camp',
    src: '/images/gallery/camp-hockey.jpg',
    eventTitle: {
      bn: 'নতুন কুঁড়ি স্পোর্টস-২০২৬ হতে নির্বাচিতদের ৪০ দিনের প্রশিক্ষণ ক্যাম্প',
      en: '40-day training camp for Notun Kuri Sports-2026 selectees',
    },
    caption: { bn: 'মহিলা হকি দলের চ্যাম্পিয়নশিপ', en: 'Women’s hockey championship team' },
  },
  {
    id: 'camp-ground',
    eventId: 'notun-kuri-camp-2026',
    category: 'camp',
    src: '/images/gallery/camp-ground.jpg',
    eventTitle: {
      bn: 'নতুন কুঁড়ি স্পোর্টস-২০২৬ হতে নির্বাচিতদের ৪০ দিনের প্রশিক্ষণ ক্যাম্প',
      en: '40-day training camp for Notun Kuri Sports-2026 selectees',
    },
    caption: { bn: 'বিকেএসপি ক্রিকেট মাঠ', en: 'BKSP cricket ground' },
  },
  {
    id: 'camp-football',
    eventId: 'notun-kuri-camp-2026',
    category: 'camp',
    src: '/images/gallery/camp-football.jpg',
    eventTitle: {
      bn: 'নতুন কুঁড়ি স্পোর্টস-২০২৬ হতে নির্বাচিতদের ৪০ দিনের প্রশিক্ষণ ক্যাম্প',
      en: '40-day training camp for Notun Kuri Sports-2026 selectees',
    },
    caption: { bn: 'বিকেএসপি মহিলা ফুটবল দল', en: 'BKSP women’s football team' },
  },
  {
    id: 'bsports-award',
    eventId: 'bsports-pass-2025',
    category: 'academic',
    src: '/images/gallery/academic-award.jpg',
    eventTitle: {
      bn: 'বি. স্পোর্টস (পাস) অধিভুক্তি এনইউ-২০২৫-২৬',
      en: 'Admission on B. Sports (Pass) under NU-2025-26',
    },
    caption: { bn: 'বিকেএসপি সম্মাননা অনুষ্ঠান', en: 'BKSP award ceremony' },
  },
  {
    id: 'bsports-course',
    eventId: 'bsports-pass-2025',
    category: 'academic',
    src: '/images/gallery/academic-course.jpg',
    eventTitle: {
      bn: 'বি. স্পোর্টস (পাস) অধিভুক্তি এনইউ-২০২৫-২৬',
      en: 'Admission on B. Sports (Pass) under NU-2025-26',
    },
    caption: { bn: 'ক্রীড়া চিকিৎসা ও পুনর্বাসন কোর্স', en: 'Sports medicine and rehabilitation course' },
  },
  {
    id: 'honours-campus',
    eventId: 'bss-honours-2026',
    category: 'academic',
    src: '/images/hero-bg-01.png',
    eventTitle: {
      bn: 'ব্যাচেলর অব স্পোর্টস স্টাডিজ (সম্মান) ২০২৫-২৬',
      en: 'Bachelor of Sports Studies (Honours) 2025-26',
    },
    caption: { bn: 'ক্যাম্পাসে বহুমাত্রিক ক্রীড়া অনুশীলন', en: 'Multi-sport practice on campus' },
  },
]

export function filterGalleryItems(
  items: GalleryItem[],
  eventId: string,
  category: string,
): GalleryItem[] {
  return items.filter(
    (item) => (eventId === 'all' || item.eventId === eventId) && (category === 'all' || item.category === category),
  )
}

export function splitGalleryEvents<T extends { status: string }>(events: T[]): { latest: T[]; old: T[] } {
  return {
    latest: events.filter((event) => event.status !== 'closed'),
    old: events.filter((event) => event.status === 'closed'),
  }
}
