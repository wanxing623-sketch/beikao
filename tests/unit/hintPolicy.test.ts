import { describe, expect, it } from 'vitest'
import { applyHintPenalty, hintCostFor } from '../../src/utils/hintPolicy'

describe('hint support policy', () => {
  it.each([
    [1, 0],
    [2, 0],
    [3, 0],
  ])('keeps hints free at difficulty %i', (difficulty, expected) => {
    expect(hintCostFor(difficulty)).toBe(expected)
  })

  it('keeps a completed score unchanged when hints are used', () => {
    expect(applyHintPenalty(82, 2, 2)).toBe(82)
    expect(applyHintPenalty(10, 2, 3)).toBe(10)
  })

  it('keeps scores inside the display range', () => {
    expect(applyHintPenalty(120, 0, 1)).toBe(100)
    expect(applyHintPenalty(-5, 0, 1)).toBe(1)
  })
})
