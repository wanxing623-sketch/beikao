// 提示是学习支架，而不是惩罚项。
// 需要帮助时直接求助，能让学习者把注意力放在理解理由上，而不是
// 在“要不要保住分数”和“要不要看提示”之间做不必要的取舍。

/**
 * 保留这个函数是为了让关卡结算保持统一的数据契约。
 * 现在所有难度的提示都免费；difficulty 仍由关卡本身用于内容和交互难度。
 */
export function hintCostFor(_difficulty: number): number {
  return 0
}

/** 提示不会降低成绩，只把成绩限制在 1–100 的可读范围内。 */
export function applyHintPenalty(baseScore: number, _hintsUsed: number, _difficulty: number): number {
  return Math.max(1, Math.min(100, Math.round(baseScore)))
}

export interface ScoreBreakdown {
  base: number
  hintsUsed: number
  cost: number
}
