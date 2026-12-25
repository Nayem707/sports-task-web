import { createElement } from 'react'
import type { IconType } from 'react-icons'
import { FaChessKnight, FaDumbbell, FaPersonRunning, FaPersonSwimming, FaTableTennisPaddleBall } from 'react-icons/fa6'
import { GiArcheryTarget, GiBoxingGlove, GiCrescentStaff, GiHighKick, GiHighPunch, GiShuttlecock, GiTennisRacket } from 'react-icons/gi'
import {
  MdGpsFixed,
  MdSports,
  MdSportsBasketball,
  MdSportsCricket,
  MdSportsGymnastics,
  MdSportsHockey,
  MdSportsKabaddi,
  MdSportsMartialArts,
  MdSportsSoccer,
  MdSportsTennis,
  MdSportsVolleyball,
} from 'react-icons/md'

const sportIcons: Record<string, IconType> = {
  archery: GiArcheryTarget,
  athletics: FaPersonRunning,
  badminton: GiShuttlecock,
  basketball: MdSportsBasketball,
  boxing: GiBoxingGlove,
  chess: FaChessKnight,
  cricket: MdSportsCricket,
  football: MdSportsSoccer,
  gymnastics: MdSportsGymnastics,
  hockey: MdSportsHockey,
  judo: MdSportsMartialArts,
  kabaddi: MdSportsKabaddi,
  karate: GiHighPunch,
  shooting: MdGpsFixed,
  squash: GiTennisRacket,
  swimming: FaPersonSwimming,
  'table-tennis': FaTableTennisPaddleBall,
  taekwondo: GiHighKick,
  tennis: MdSportsTennis,
  volleyball: MdSportsVolleyball,
  weightlifting: FaDumbbell,
  wushu: GiCrescentStaff,
}

export function sportIcon(id: string): IconType {
  return sportIcons[id] ?? MdSports
}

export function SportMark({ id, className }: { id: string; className?: string }) {
  return createElement(sportIcon(id), { className, 'aria-hidden': true })
}
