export const homeSportGroups = [
  {
    key: 'teamSports' as const,
    image: '/images/gallery/camp-football.jpg',
    ids: ['cricket', 'football', 'hockey', 'basketball', 'volleyball', 'kabaddi'],
  },
  {
    key: 'individualSports' as const,
    image: '/images/gallery/admission-tennis.jpg',
    ids: ['archery', 'athletics', 'badminton', 'chess', 'shooting', 'squash', 'table-tennis', 'tennis', 'gymnastics', 'weightlifting'],
  },
  {
    key: 'combatSports' as const,
    image: '/images/gallery/defence-judo.jpg',
    ids: ['boxing', 'judo', 'karate', 'taekwondo', 'wushu'],
  },
  {
    key: 'aquaticSports' as const,
    image: '/images/hero-bg.png',
    ids: ['swimming'],
  },
] as const
