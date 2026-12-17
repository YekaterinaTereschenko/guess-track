import type { ScoreRow } from '../model/room.types'

export type PlacedScore = ScoreRow & { place: number }

export function getPlaces(scores: ScoreRow[]): PlacedScore[] {
    const sorted = [...scores].sort((a, b) => b.score - a.score)

    return sorted.map((row) => ({
        ...row,
        place: sorted.findIndex((other) => other.score === row.score) + 1,
    }))
}