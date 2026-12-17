import { create } from "zustand";
import type { PublicRound, Room, RoundResult, ScoreRow } from "./room.types";

interface MultiplayerData {
    playerId: string | null
    room: Room | null
    round: PublicRound | null
    result: RoundResult | null
    scores: ScoreRow[]
    finalScores: ScoreRow[] | null
    answeredIds: string[]
    myAnswer: number | null
}

interface MultiplayerActions {
    setPlayerId: (playerId: string) => void
    setRoom: (room: Room | null) => void
    startRound: (round: PublicRound) => void
    setResult: (result: RoundResult) => void
    finishGame: (scores: ScoreRow[]) => void
    setAnswered: (ids: string[]) => void
    setMyAnswer: (trackId: number | null) => void
    reset: () => void
}

type MultiplayerState = MultiplayerData & MultiplayerActions

const initialState: MultiplayerData = {
    playerId: null,
    room: null,
    round: null,
    result: null,
    scores: [],
    finalScores: null,
    answeredIds: [],
    myAnswer: null,
}

export const useMultiplayerStore = create<MultiplayerState>()((set, get) => ({
    ...initialState,

    setPlayerId: (playerId) => set({ playerId }),
    setRoom: (room) =>
        set(
            room?.status === 'lobby'
                ? { ...initialState, playerId: get().playerId, room }
                : { room }
        ),
    startRound: (round) => set({ round, result: null, answeredIds: [], myAnswer: null }),
    setResult: (result) => set({ result, scores: result.scores }),
    finishGame: (scores) => set({ finalScores: scores, scores }),
    setAnswered: (ids) => set({ answeredIds: ids }),
    setMyAnswer: (trackId) => set({ myAnswer: trackId }),
    reset: () => set({ ...initialState, playerId: get().playerId }),
}))