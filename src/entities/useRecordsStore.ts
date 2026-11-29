import { create } from "zustand"
import { persist, createJSONStorage } from 'zustand/middleware';

export interface GameRecord {
  id: string
  label: string
  rounds: number
  correctCount: number
  bestStreak: number
  score: number
  date: number
}

export interface RecordsState {
  records: GameRecord[]
  addRecord: (record: GameRecord) => void
}

export const useRecordsStore = create<RecordsState>()(
  persist(
    (set) => ({
      records: [],
      addRecord: (record) =>
        set((state) => ({
          records: [...state.records, record]
            .sort((a, b) => b.score - a.score)
            .slice(0, 10),
        })),
    }),
    {
      name: 'records-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)