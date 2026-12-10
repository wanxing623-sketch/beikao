import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { RadarDimension } from '../schema/levelTypes'

export interface CompletionRecord {
  score: number
  completedAt: string
}

interface ProgressState {
  /** levelId → 最好成绩记录 */
  completed: Record<string, CompletionRecord>
  /** 六个练习主题的累计覆盖（0-100），不是能力诊断。 */
  radar: Record<RadarDimension, number>
  markLevelComplete: (levelId: string, score: number, rewardTags: RadarDimension[]) => void
  resetAll: () => void
}

const emptyRadar: Record<RadarDimension, number> = {
  structure: 0,
  evidence: 0,
  assumption: 0,
  fallacy: 0,
  data: 0,
  emotion: 0,
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completed: {},
      radar: { ...emptyRadar },
      markLevelComplete: (levelId, score, rewardTags) =>
        set((state) => {
          const previous = state.completed[levelId]
          const nextScore = previous ? Math.max(previous.score, score) : score
          // 重玩同一关不应重复增加主题进度；只有刷新个人最好成绩时才补上差额。
          const scoreGain = previous ? Math.max(0, nextScore - previous.score) : nextScore
          const radar = { ...state.radar }
          for (const tag of rewardTags) {
            radar[tag] = Math.min(100, radar[tag] + Math.round(scoreGain / 2))
          }

          return {
            completed: {
              ...state.completed,
              [levelId]: previous && nextScore === previous.score
                ? previous
                : { score: nextScore, completedAt: new Date().toISOString() },
            },
            radar,
          }
        }),
      resetAll: () => set({ completed: {}, radar: { ...emptyRadar } }),
    }),
    { name: 'atrq-progress-v1' },
  ),
)
