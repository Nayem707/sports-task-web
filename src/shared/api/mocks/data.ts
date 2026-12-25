import type { EventDetails } from '@/shared/types/event.types'
import type { LocalizedText } from '@/shared/types/common.types'

const sports: EventDetails['sports'] = [
  { id: 'archery', name: { bn: 'আর্চারি', en: 'Archery' } },
  { id: 'athletics', name: { bn: 'অ্যাথলেটিক্স', en: 'Athletics' } },
  { id: 'badminton', name: { bn: 'ব্যাডমিন্টন', en: 'Badminton' } },
  { id: 'basketball', name: { bn: 'বাস্কেটবল', en: 'Basketball' } },
  { id: 'boxing', name: { bn: 'বক্সিং', en: 'Boxing' } },
  { id: 'chess', name: { bn: 'দাবা', en: 'Chess' } },
  { id: 'cricket', name: { bn: 'ক্রিকেট', en: 'Cricket' } },
  { id: 'football', name: { bn: 'ফুটবল', en: 'Football' } },
  { id: 'gymnastics', name: { bn: 'জিমন্যাস্টিক্স', en: 'Gymnastics' } },
  { id: 'hockey', name: { bn: 'হকি', en: 'Hockey' } },
  { id: 'judo', name: { bn: 'জুডো', en: 'Judo' } },
  { id: 'kabaddi', name: { bn: 'কাবাডি', en: 'Kabaddi' } },
  { id: 'karate', name: { bn: 'কারাতে', en: 'Karate' } },
  { id: 'shooting', name: { bn: 'শুটিং', en: 'Shooting' } },
  { id: 'squash', name: { bn: 'স্কোয়াশ', en: 'Squash' } },
  { id: 'swimming', name: { bn: 'সাঁতার', en: 'Swimming' } },
  { id: 'table-tennis', name: { bn: 'টেবিল টেনিস', en: 'Table Tennis' } },
  { id: 'taekwondo', name: { bn: 'তায়কোয়ানডো', en: 'Taekwondo' } },
  { id: 'tennis', name: { bn: 'টেনিস', en: 'Tennis' } },
  { id: 'volleyball', name: { bn: 'ভলিবল', en: 'Volleyball' } },
  { id: 'weightlifting', name: { bn: 'ভারোত্তোলন', en: 'Weightlifting' } },
  { id: 'wushu', name: { bn: 'উশু', en: 'Wushu' } },
]

const centers: EventDetails['centers'] = [
  { id: 'dhaka', name: { bn: 'ঢাকা বিকেএসপি (সদর দপ্তর)', en: 'Dhaka BKSP (Head Office)' } },
  { id: 'chattogram', name: { bn: 'চট্টগ্রাম আরটিসি', en: 'Chattogram RTC' } },
  { id: 'rajshahi', name: { bn: 'রাজশাহী আরটিসি', en: 'Rajshahi RTC' } },
  { id: 'khulna', name: { bn: 'খুলনা আরটিসি', en: 'Khulna RTC' } },
  { id: 'barishal', name: { bn: 'বরিশাল আরটিসি', en: 'Barishal RTC' } },
  { id: 'sylhet', name: { bn: 'সিলেট আরটিসি', en: 'Sylhet RTC' } },
  { id: 'mymensingh', name: { bn: 'ময়মনসিংহ', en: 'Mymensingh' } },
]

export const mockEvents: EventDetails[] = [
  {
    id: 'admission-2027',
    slug: 'admission-2027',
    title: { bn: 'দীর্ঘমেয়াদি ভর্তি-২০২৭', en: 'Admission-2027 (long-term)' },
    category: 'admission',
    status: 'running',
    startDate: '2026-11-19',
    endDate: '2027-01-08',
    feePerSport: 200,
    admissionYear: 2027,
    summary: {
      bn: '২য় থেকে ৯ম শ্রেণি পর্যন্ত নিয়মিত প্রশিক্ষণার্থী ভর্তি। প্রতিটি ক্রীড়া বিভাগের আবেদন ফি ২০০ টাকা।',
      en: 'Regular trainee admission for classes 2–9. Application fee is BDT 200 per sport.',
    },
    eligibility: [
      {
        bn: 'বয়স, উচ্চতা ও শ্রেণি খেলাভেদে ভিন্ন; সার্কুলার অনুযায়ী যাচাই করুন।',
        en: 'Age, height, and class vary by sport; verify against the circular.',
      },
      {
        bn: 'জন্মনিবন্ধন সনদ অনুযায়ী তথ্য দিতে হবে।',
        en: 'Applicant details must match the birth registration certificate.',
      },
      {
        bn: 'একই খেলায় একাধিকবার আবেদন করা যাবে না।',
        en: 'A candidate may apply for the same sport only once.',
      },
    ],
    sports,
    centers,
    enrollmentStart: '2027-01-10',
    enrollmentEnd: '2027-02-01',
    circularUrl: '/media/circulars/admission-2027.txt',
    canApply: true,
  },
  {
    id: 'youth-self-defence-2026',
    slug: 'youth-self-defence-2026',
    title: {
      bn: 'যুবদের আত্মরক্ষামূলক মৌলিক প্রশিক্ষণ - ২০২৬-২৭',
      en: 'Youth self-defence basic training 2026-27',
    },
    category: 'course',
    status: 'running',
    startDate: '2025-10-16',
    endDate: '2026-12-31',
    feePerSport: 0,
    summary: {
      bn: 'জুডো, কারাতে, তায়কোয়ানডো ও শুটিংয়ে যুবদের মৌলিক আত্মরক্ষা প্রশিক্ষণ।',
      en: 'Basic youth self-defence training in judo, karate, taekwondo, and shooting.',
    },
    eligibility: [
      { bn: 'নির্ধারিত বয়সসীমা ও জেলা কোটা প্রযোজ্য।', en: 'Age limits and district quotas apply.' },
    ],
    sports: sports.filter((sport) =>
      ['judo', 'karate', 'taekwondo', 'shooting'].includes(sport.id),
    ),
    centers,
    canApply: true,
  },
  {
    id: 'coaches-course-2026',
    slug: 'coaches-course-2026',
    title: {
      bn: 'কোচেস কোর্স - ২০২৬ (বাস্কেটবল, ক্রিকেট, ফুটবল)',
      en: 'Coaches Course - 2026 (Basketball, Cricket, Football)',
    },
    category: 'course',
    status: 'closed',
    startDate: '2026-11-11',
    endDate: '2026-11-15',
    feePerSport: 500,
    summary: {
      bn: 'নির্বাচিত ক্রীড়া বিভাগে কোচিং সনদ কোর্স।',
      en: 'Coaching certificate course in selected sports.',
    },
    eligibility: [{ bn: 'সার্কুলারে উল্লিখিত শিক্ষাগত যোগ্যতা প্রযোজ্য।', en: 'Academic criteria in the circular apply.' }],
    sports: sports.filter((sport) => ['basketball', 'cricket', 'football'].includes(sport.id)),
    centers: centers.filter((center) => center.id === 'dhaka'),
    canApply: false,
  },
  {
    id: 'notun-kuri-camp-2026',
    slug: 'notun-kuri-camp-2026',
    title: {
      bn: 'নতুন কুঁড়ি স্পোর্টস-২০২৬ হতে নির্বাচিতদের ৪০ দিনের প্রশিক্ষণ ক্যাম্প',
      en: '40-day training camp for Notun Kuri Sports-2026 selectees',
    },
    category: 'camp',
    status: 'closed',
    startDate: '2026-09-08',
    endDate: '2026-10-06',
    feePerSport: 0,
    summary: {
      bn: 'প্রাথমিকভাবে নির্বাচিত প্রার্থীদের আবাসিক প্রশিক্ষণ ক্যাম্প।',
      en: 'Residential training camp for provisionally selected athletes.',
    },
    eligibility: [{ bn: 'শুধু নির্বাচিত তালিকার প্রার্থীরা আবেদন করতে পারবেন।', en: 'Only listed selectees may register.' }],
    sports: sports.slice(0, 8),
    centers: centers.filter((center) => center.id === 'dhaka'),
    canApply: false,
  },
  {
    id: 'bsports-pass-2025',
    slug: 'bsports-pass-2025',
    title: {
      bn: 'বি. স্পোর্টস (পাস) অধিভুক্তি এনইউ-২০২৫-২৬',
      en: 'Admission on B. Sports (Pass) under NU-2025-26',
    },
    category: 'academic',
    status: 'closed',
    startDate: '2026-08-27',
    endDate: '2026-09-28',
    feePerSport: 300,
    summary: {
      bn: 'জাতীয় বিশ্ববিদ্যালয় অধিভুক্ত বি. স্পোর্টস (পাস) ভর্তি।',
      en: 'National University affiliated B. Sports (Pass) admission.',
    },
    eligibility: [{ bn: 'এইচএসসি বা সমমান পাস।', en: 'HSC or equivalent required.' }],
    sports: [],
    centers: centers.filter((center) => center.id === 'dhaka'),
    canApply: false,
  },
  {
    id: 'bss-honours-2026',
    slug: 'bss-honours-2026',
    title: {
      bn: 'ব্যাচেলর অব স্পোর্টস স্টাডিজ (সম্মান) ২০২৫-২৬',
      en: 'Bachelor of Sports Studies (Honours) 2025-26',
    },
    category: 'academic',
    status: 'upcoming',
    startDate: '2027-02-01',
    endDate: '2027-02-28',
    feePerSport: 400,
    summary: {
      bn: 'স্নাতক সম্মান কোর্সে ভর্তি কার্যক্রম শিগগিরই শুরু হবে।',
      en: 'Honours admission window will open shortly.',
    },
    eligibility: [{ bn: 'সার্কুলার প্রকাশের পর যোগ্যতা নিশ্চিত করা হবে।', en: 'Eligibility will be confirmed with the circular.' }],
    sports: [],
    centers: centers.filter((center) => center.id === 'dhaka'),
    canApply: false,
  },
]

export const mockNotices = [
  {
    id: 'n-1',
    date: '2026-12-25',
    title: {
      bn: 'পরিচালক (প্রশিক্ষণ)-এর সরকারি সফর আদেশ',
      en: 'Official visit order of the Director (Training)',
    } satisfies LocalizedText,
    body: {
      bn: 'প্রশাসনিক নোটিশ। বিস্তারিত অফিসিয়াল নোটিশ বোর্ডে প্রকাশিত।',
      en: 'Administrative notice. Full text is published on the official notice board.',
    } satisfies LocalizedText,
    href: 'https://bksp.gov.bd',
  },
  {
    id: 'n-2',
    date: '2026-12-21',
    title: {
      bn: 'যুব আত্মরক্ষা প্রশিক্ষণে মনোনীত তালিকা (দিনাজপুর ও কক্সবাজার)',
      en: 'Selected list for youth self-defence training (Dinajpur and Cox’s Bazar)',
    } satisfies LocalizedText,
    body: {
      bn: 'মনোনীত প্রার্থীদের নির্ধারিত তারিখে রিপোর্ট করতে হবে।',
      en: 'Selected candidates must report on the scheduled date.',
    } satisfies LocalizedText,
  },
  {
    id: 'n-3',
    date: '2026-12-04',
    title: {
      bn: 'দীর্ঘমেয়াদি ভর্তি-২০২৭ আবেদন চলমান',
      en: 'Admission-2027 applications are open',
    } satisfies LocalizedText,
    body: {
      bn: 'আবেদন, পেমেন্ট ও প্রিন্ট কপি ডাউনলোড এই পোর্টাল থেকে সম্পন্ন করুন।',
      en: 'Complete application, payment, and printed copy download from this portal.',
    } satisfies LocalizedText,
  },
]

export const mockResults = [
  {
    id: 'r-admission-2025-football',
    eventId: 'admission-2027',
    eventTitle: { bn: 'ভর্তি ফলাফল (নমুনা)', en: 'Admission result (sample)' },
    sport: { bn: 'ফুটবল', en: 'Football' },
    publishedAt: '2025-01-03',
    documentUrl: '/media/results/football-sample.txt',
    candidates: [
      { registrationNo: 'ADO-20241210911', name: 'Sample Candidate A', center: 'Dhaka BKSP (Head Office)' },
      { registrationNo: 'ADA-2024114472', name: 'Sample Candidate B', center: 'Dhaka BKSP (Head Office)' },
    ],
  },
  {
    id: 'r-bsports-2025',
    eventId: 'bsports-pass-2025',
    eventTitle: { bn: 'বি. স্পোর্টস (পাস) ভর্তি ফলাফল', en: 'B. Sports (Pass) admission result' },
    publishedAt: '2026-10-13',
    documentUrl: '/media/results/bsports-sample.txt',
    candidates: [{ registrationNo: 'BSP-2025-014', name: 'Sample Student', center: 'Dhaka BKSP (Head Office)' }],
  },
]

export const mockMedia = [
  {
    id: 'm-1',
    title: { bn: 'ভর্তি-২০২৭ সার্কুলার (নমুনা)', en: 'Admission-2027 circular (sample)' },
    category: 'guideline' as const,
    publishedAt: '2026-11-19',
    fileUrl: '/media/circulars/admission-2027.txt',
    fileType: 'TXT',
  },
  {
    id: 'm-2',
    title: { bn: 'ফুটবল প্রাথমিক ফলাফল নমুনা', en: 'Football preliminary result sample' },
    category: 'result' as const,
    publishedAt: '2025-01-03',
    fileUrl: '/media/results/football-sample.txt',
    fileType: 'TXT',
  },
  {
    id: 'm-3',
    title: { bn: 'কলেজ ফি পরিশোধ নির্দেশিকা', en: 'College fee payment guideline' },
    category: 'guideline' as const,
    publishedAt: '2026-08-01',
    fileUrl: '/media/guidelines/college-fee.txt',
    fileType: 'TXT',
  },
]

export const mockStudent = {
  userId: 'ADP-2025-0142',
  password: 'bksp-demo',
  name: 'Nusrat Jahan',
  program: 'Class 8 · Athletics',
  invoices: [
    {
      id: 'INV-2026-11',
      title: 'November 2026 college fee',
      amount: 2500,
      dueDate: '2026-11-15',
      status: 'overdue' as const,
    },
    {
      id: 'INV-2026-12',
      title: 'December 2026 college fee',
      amount: 2500,
      dueDate: '2026-12-15',
      status: 'unpaid' as const,
    },
  ],
}

export { sports as mockSports, centers as mockCenters }
