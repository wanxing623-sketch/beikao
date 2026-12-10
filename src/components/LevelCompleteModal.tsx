// 通关结算弹窗：所有引擎共用。展示深度解析 + 雷达维度奖励 + 操作按钮。
import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Locale, RadarDimension } from '../schema/levelTypes'
import type { ScoreBreakdown } from '../utils/hintPolicy'
import type { StepReviewItem } from '../schema/stepReview'
import StepReviewPanel from './StepReviewPanel'

const TAG_LABELS: Record<RadarDimension, { zh: string; en: string }> = {
  structure: { zh: '结构', en: 'Structure' },
  evidence: { zh: '证据', en: 'Evidence' },
  assumption: { zh: '假设', en: 'Assumptions' },
  fallacy: { zh: '推理', en: 'Reasoning' },
  data: { zh: '数据', en: 'Data' },
  emotion: { zh: '暂停', en: 'Pause' },
}

interface Props {
  open: boolean
  levelTitle: string
  score: number
  rewardTags: RadarDimension[]
  explanation: string
  contributor?: string
  hasNext: boolean
  onNext: () => void
  onHome: () => void
  onReplay: () => void
  locale: Locale
  /** 引擎自定义通关标题/副标题（缺省用透视镜文案） */
  completionTitle?: string
  completionSub?: string
  /** 得分构成（用于展示「基础分 − 提示扣分 = 总分」），不传则不渲染 */
  scoreDetail?: ScoreBreakdown | null
  /** 每步判定复盘（5 引擎统一数据契约，不传则不渲染） */
  stepsReview?: StepReviewItem | null
}

const LABELS = {
  zh: {
    complete: '这关完成了',
    sub: '花一点时间看看：刚才哪一步改变了你的判断？',
    scoreLabel: '本关成绩',
    baseLabel: '本次成绩',
    hintLabel: '看过的提示',
    finalLabel: '最后成绩',
    explain: '为什么这样判断',
    next: '下一关 →',
    home: '返回路线',
    replay: '再试一次',
    badge: '练习主题',
    contributor: '内容贡献者',
    close: '关闭总结',
  },
  en: {
    complete: 'This exercise is complete',
    sub: 'Take a moment to notice which step changed your judgment.',
    scoreLabel: 'Exercise score',
    baseLabel: 'Score this time',
    hintLabel: 'Hints viewed',
    finalLabel: 'Final score',
    explain: 'Why this judgment works',
    next: 'Next exercise →',
    home: 'Back to route',
    replay: 'Try again',
    badge: 'Practice topic',
    contributor: 'Content by',
    close: 'Close summary',
  },
}

export default function LevelCompleteModal({
  open,
  levelTitle,
  score,
  rewardTags,
  explanation,
  contributor,
  hasNext,
  onNext,
  onHome,
  onReplay,
  locale,
  completionTitle,
  completionSub,
  scoreDetail,
  stepsReview,
}: Props) {
  const t = LABELS[locale]
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return undefined
    const root = document.documentElement
    const previousRootOverflow = root.style.overflow
    const previousBodyOverflow = document.body.style.overflow
    root.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => {
      root.style.overflow = previousRootOverflow
      document.body.style.overflow = previousBodyOverflow
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onHome()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onHome])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden bg-slate-900/30 p-2 backdrop-blur-sm sm:p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="level-complete-title"
        aria-describedby="level-complete-subtitle"
        className="relative flex max-h-[calc(100dvh-1rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-gold/50 bg-white shadow-[0_18px_50px_rgba(120,95,45,0.22)] sm:max-h-[calc(100dvh-2rem)]"
      >
        {/* 轻量的颜色提示，不依赖闪烁或庆祝动画。 */}
        <div className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-amber-100/60 blur-3xl" />

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onHome}
          aria-label={t.close}
          title={t.close}
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white/95 text-lg font-semibold text-slate-500 shadow-sm transition hover:border-amber-400 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          ×
        </button>

        <div
          data-testid="completion-scroll"
          className="relative min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain p-5 pb-6 sm:p-7 sm:pb-7"
        >
          <div className="flex items-center gap-2 text-amber-800">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/50 text-sm font-bold" aria-hidden="true">✓</span>
            <h2 id="level-complete-title" className="pr-10 text-xl font-bold tracking-wide">
              {completionTitle ?? t.complete}
            </h2>
          </div>
          <p id="level-complete-subtitle" className="mt-1 text-sm text-slate-500">{completionSub ?? t.sub}</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
            {levelTitle}
          </p>

          {/* 分数 + 雷达维度 */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-cyan-600/40 bg-cyan-50 px-4 py-2">
              <span className="text-xs text-cyan-700">{t.scoreLabel}</span>
              <span className="font-mono text-2xl font-bold text-cyan-700">{score}</span>
              <span className="text-xs text-cyan-600">/100</span>
            </div>
            {rewardTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-amber-500/40 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700"
              >
                {t.badge} {TAG_LABELS[tag][locale]}
              </span>
            ))}
          </div>

          {/* 提示是学习支架，不把求助变成一次保分选择。 */}
          {scoreDetail && scoreDetail.hintsUsed > 0 && (
            <div className="mt-3 rounded-lg border border-line bg-slate-50 px-4 py-2.5 text-xs leading-6 text-slate-600">
              <div className="flex items-center justify-between">
                <span>{t.hintLabel}</span>
                <span className="font-mono font-semibold">{scoreDetail.hintsUsed}</span>
              </div>
              <p className="mt-1 border-t border-line pt-1 text-slate-600">
                {locale === 'zh' ? '提示不会影响成绩，重点是理解判断依据。' : 'Hints do not affect your score; the goal is to understand the reasoning.'}
              </p>
            </div>
          )}

          {/* 深度解析 */}
          <div className="mt-4 rounded-xl border border-line bg-panel-2 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              {t.explain}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{explanation}</p>
          </div>

          {/* 每步判定复盘（默认折叠） */}
          {stepsReview && <StepReviewPanel review={stepsReview} locale={locale} />}

          {contributor && (
            <p className="mt-3 text-right text-xs text-slate-600">
              {t.contributor} · {contributor}
            </p>
          )}
        </div>

        {/* 操作区固定在弹窗底部，正文和展开后的复盘独立滚动 */}
        <div
          data-testid="completion-actions"
          className="relative shrink-0 border-t border-line bg-white/95 p-3.5 shadow-[0_-8px_24px_rgba(120,95,45,0.08)] sm:p-4"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {hasNext ? (
              <button
                type="button"
                onClick={onNext}
                className="rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-white transition hover:brightness-105"
              >
                {locale === 'zh' ? '下一关 →' : 'Next Level →'}
              </button>
            ) : (
              <button
                type="button"
                onClick={onHome}
                className="rounded-xl bg-gold px-4 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(217,154,30,0.35)] transition hover:brightness-110"
              >
                {locale === 'zh' ? '回到练习路线' : 'Back to route'}
              </button>
            )}
            <button
              type="button"
              onClick={onReplay}
              className="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-panel-2"
            >
              {t.replay}
            </button>
            {hasNext && (
              <button
                type="button"
                onClick={onHome}
                className="rounded-xl border border-line px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-panel-2"
              >
                {t.home}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
