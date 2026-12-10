// 分级提示面板：先自己想，需要时再展开下一条。
// 提示是学习支架，不扣分，也不因为关卡更难而隐藏；这样求助不会变成
// 一次“冒险保分”的选择。difficulty 属性保留给关卡数据兼容使用。
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Locale } from '../schema/levelTypes'

interface Props {
  hints: string[]
  locale: Locale
  /** 保留难度参数，避免旧关卡/外部贡献者的调用失效。提示不受它影响。 */
  difficulty?: number
  onUsedChange?: (used: number) => void
}

const LABELS = {
  zh: {
    hint: '需要一点提示？',
    used: '已看',
    exhausted: '提示看完了，试着用自己的话说说理由',
    note: '提示不会影响成绩',
  },
  en: {
    hint: 'Need a nudge?',
    used: 'shown',
    exhausted: 'That is all the guidance. Try explaining the reason in your own words.',
    note: 'Hints do not affect your score',
  },
}

export default function HintPanel({ hints, locale, difficulty: _difficulty, onUsedChange }: Props) {
  const [shown, setShown] = useState(0)
  const label = LABELS[locale]
  const cap = hints.length
  const exhausted = shown >= cap

  const reveal = () => {
    const next = Math.min(cap, shown + 1)
    if (next === shown) return
    setShown(next)
    onUsedChange?.(next)
  }

  return (
    <div className="mt-5 rounded-xl border border-line/80 bg-white/60 px-3.5 py-3">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
        <button
          type="button"
          disabled={exhausted}
          onClick={reveal}
          className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
            exhausted
              ? 'cursor-not-allowed border-line text-slate-400'
              : 'border-amber-500/50 bg-amber-50 text-amber-800 hover:bg-amber-100'
          }`}
        >
          {label.hint}
        </button>
        <span className="text-xs text-slate-500">{label.note}</span>
        {shown > 0 && (
          <span className="text-xs text-slate-500">
            {label.used} {shown}/{cap}
          </span>
        )}
        {exhausted && <span className="basis-full text-xs text-slate-500">{label.exhausted}</span>}
      </div>

      <div aria-live="polite">
        <AnimatePresence initial={false}>
          {hints.slice(0, shown).map((hint, i) => (
            <motion.div
              key={`${shown}-${i}`}
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <p className="mt-2 rounded-lg border border-line bg-panel-2 px-3.5 py-2.5 text-sm leading-6 text-slate-700">
                <span className="mr-2 font-mono text-xs text-amber-700">{i + 1}.</span>
                {hint}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
