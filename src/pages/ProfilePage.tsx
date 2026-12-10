// 练习记录：展示完成情况和主题覆盖，不把有限的答题数据包装成性格诊断。
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toPng } from 'html-to-image'
import { useSettingsStore } from '../store/settingsStore'
import { useProgressStore } from '../store/progressStore'
import { LEVELS } from '../content/levelIndex'
import { CHAPTERS } from '../content/chapters'
import RadarChart from '../components/RadarChart'
import { RADAR_DIMENSIONS } from '../components/radarDimensions'
import ShareCard from '../components/ShareCard'
import PageHeader from '../components/PageHeader'
import { useUiStore } from '../store/uiStore'
import type { RadarDimension } from '../schema/levelTypes'

export default function ProfilePage() {
  const navigate = useNavigate()
  const locale = useSettingsStore((state) => state.locale)
  const showToast = useUiStore((state) => state.showToast)
  const { completed, radar, resetAll } = useProgressStore()
  const completedIds = LEVELS.filter((level) => completed[level.meta.levelId]).map((level) => level.meta.levelId)
  const doneCount = completedIds.length
  const total = LEVELS.length
  const [exporting, setExporting] = useState(false)
  const shareRef = useRef<HTMLDivElement>(null)

  const scores = LEVELS.map((level) => completed[level.meta.levelId]?.score).filter(
    (score): score is number => typeof score === 'number',
  )
  const avgScore = scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0
  const entries = RADAR_DIMENSIONS.map((dimension) => [dimension.key, radar[dimension.key] ?? 0] as [RadarDimension, number])
  const maxDim = entries.reduce((a, b) => (a[1] >= b[1] ? a : b))[0]
  const minDim = entries.reduce((a, b) => (a[1] <= b[1] ? a : b))[0]

  const handleShare = async () => {
    if (!shareRef.current || exporting) return
    setExporting(true)
    try {
      const dataUrl = await toPng(shareRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: '#241f17',
      })
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `asking-right-questions-practice-${Date.now()}.png`
      link.click()
      showToast(locale === 'zh' ? '练习记录图片已下载。' : 'Your practice record image is ready.', 'success')
    } catch (error) {
      console.error('练习记录生成失败:', error)
      showToast(locale === 'zh' ? '图片生成失败，请稍后再试。' : 'The image could not be generated. Please try again.', 'error')
    } finally {
      setExporting(false)
    }
  }

  const handleReset = () => {
    const message = locale === 'zh'
      ? '确定要清除这台设备上的练习记录吗？这个操作不能撤销。'
      : 'Clear the practice record on this device? This cannot be undone.'
    if (window.confirm(message)) resetAll()
  }

  return (
    <div className="min-h-screen bg-abyss">
      <PageHeader
        backLabel={locale === 'zh' ? '练习路线' : 'Practice route'}
        onBack={() => navigate('/')}
        title={locale === 'zh' ? '练习记录' : 'Practice record'}
        action={(
          <button
            type="button"
            onClick={() => navigate('/')}
            className="hidden rounded-lg border border-line bg-white/40 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-amber-500/50 hover:bg-panel-2 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:inline-flex"
          >
            {locale === 'zh' ? '继续练习' : 'Keep practising'}
          </button>
        )}
      />

      <main id="main-content" className="mx-auto max-w-3xl px-4 pb-16 pt-8">
        <section className="rounded-2xl border border-line bg-panel p-5 shadow-[0_1px_8px_rgba(190,172,132,0.14)]" aria-labelledby="coverage-title">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <h1 id="coverage-title" className="text-lg font-bold text-slate-900">
                {locale === 'zh' ? '我练过哪些主题' : 'What I have practised'}
              </h1>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {locale === 'zh' ? '这些数字只记录练习覆盖，不是对能力或性格的诊断。' : 'These numbers show practice coverage, not a diagnosis of ability or personality.'}
              </p>
            </div>
            <span className="font-mono text-xs text-gold">{doneCount}/{total}</span>
          </div>
          <div className="mt-4" aria-label={locale === 'zh' ? `已完成 ${doneCount}/${total} 个练习` : `${doneCount} of ${total} exercises complete`}>
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
              <span>{locale === 'zh' ? '总体进度' : 'Overall progress'}</span>
              <span className="font-mono">{doneCount}/{total}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-panel-2" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={doneCount}>
              <div className="h-full rounded-full bg-gold transition-[width] duration-500" style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }} />
            </div>
          </div>
          <div className="mt-3">
            <RadarChart values={radar} locale={locale} />
          </div>
        </section>

        {doneCount > 0 && (
          <section className="mt-4 rounded-2xl border border-line bg-panel p-5" aria-labelledby="share-title">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 id="share-title" className="text-sm font-semibold text-slate-900">
                  {locale === 'zh' ? '保存这份练习记录' : 'Save this practice record'}
                </h2>
                <p className="mt-1.5 text-xs leading-5 text-slate-500">
                  {locale === 'zh' ? '生成一张只包含练习进度的图片，不给你贴标签。' : 'Generate an image of your practice progress, without assigning a label.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleShare}
                disabled={exporting}
                aria-busy={exporting}
                className="rounded-xl bg-gold px-4 py-2.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(217,154,30,0.22)] transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-amber-500"
              >
                {exporting
                  ? locale === 'zh' ? '生成中…' : 'Preparing…'
                  : locale === 'zh' ? '下载图片' : 'Download image'}
              </button>
            </div>
            <div className="mt-4 flex justify-center overflow-x-auto">
              <div ref={shareRef}>
                <ShareCard
                  values={radar}
                  doneCount={doneCount}
                  total={total}
                  avgScore={avgScore}
                  maxDim={maxDim}
                  minDim={minDim}
                  locale={locale}
                />
              </div>
            </div>
          </section>
        )}

        <section className="mt-4 rounded-2xl border border-line bg-panel p-5" aria-labelledby="completed-title">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="completed-title" className="text-sm font-semibold text-slate-900">
              {locale === 'zh' ? '练习清单' : 'Exercise list'}
            </h2>
            <span className="font-mono text-xs text-gold">{doneCount}/{total}</span>
          </div>
          <div className="mt-4 space-y-2">
            {LEVELS.map((level) => {
              const record = completed[level.meta.levelId]
              const chapter = CHAPTERS.find((item) => item.id === level.meta.chapter)
              return (
                <button
                  key={level.meta.levelId}
                  type="button"
                  onClick={() => navigate(`/level/${level.meta.levelId}`)}
                  className="flex w-full items-center gap-3 rounded-xl border border-line bg-panel-2 px-3.5 py-3 text-left transition hover:border-amber-600/40 focus-visible:outline-2 focus-visible:outline-amber-500"
                >
                  <span className={record ? 'text-emerald-700' : 'text-slate-400'} aria-hidden="true">
                    {record ? '✓' : '○'}
                  </span>
                  <span className="flex-1 truncate text-sm text-slate-700">
                    {locale === 'zh' ? `第 ${level.meta.chapter} 章 · ${chapter?.title[locale] ?? ''}` : `Chapter ${level.meta.chapter} · ${chapter?.title[locale] ?? ''}`}
                  </span>
                  {record && <span className="font-mono text-xs text-cyan-700">{record.score}</span>}
                </button>
              )
            })}
          </div>
        </section>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={handleReset}
            className="text-xs text-slate-500 underline decoration-slate-300 underline-offset-4 transition hover:text-rose-700 hover:decoration-rose-300 focus-visible:outline-2 focus-visible:outline-rose-500"
          >
            {locale === 'zh' ? '清除本机练习记录' : 'Clear local practice record'}
          </button>
        </div>
      </main>
    </div>
  )
}
