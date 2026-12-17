export interface Player {
  id: string
  nickname: string
  avatar: number
}

export interface Room {
  code: string
  hostId: string
  players: Player[]
  status: 'lobby' | 'playing' | 'result' | 'finished'
}

export interface RoundTrack {
  trackId: number
  trackName: string
  artistName: string
}

export interface PublicRound {
  round: number
  totalRounds: number
  roundEndsAt: number
  previewUrl?: string
  options: RoundTrack[]
}

export interface ScoreRow {
  id: string
  nickname: string
  avatar: number
  score: number
  streak: number
  correct: number
}

export interface RoundResult {
  round: number
  correct: RoundTrack
  answers: Record<string, number | null>
  roundPoints: Record<string, number>
  scores: ScoreRow[]
}

export type RoomStatus = Room['status']

export interface GameFinished {
  scores: ScoreRow[]
}

export const MAX_PLAYERS = 4
