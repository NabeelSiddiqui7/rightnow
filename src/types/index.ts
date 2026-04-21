export type NowPlaying = {
  is_playing: boolean
  track: string
  artist: string
  album: string
  album_art?: string
  url: string
  played_at?: string
}

export type Job = {
  title: string
  company: string
  location: string
  period: string
  bullets: string[]
}

export type SkillCategory = {
  name: string
  skills: string[]
}