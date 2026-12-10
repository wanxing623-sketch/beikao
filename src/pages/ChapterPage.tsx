// 章节页：先说明本章要练什么，再列出可选择的练习。
import { useNavigate, useParams } from 'react-router-dom'
import { CHAPTERS, ENGINE_BADGES } from '../content/chapters'
import { getLevelsByChapter } from '../content/levelIndex'
import { useSettingsStore } from '../store/settingsStore'
import { useProgressStore } from '../store/progressStore'
import PageHeader from '../components/PageHeader'

const DIFFICULTY_LABEL = {
  zh: ['', '基础', '进阶', '挑战'],
  en: ['', 'Intro', 'Practice', 'Challenge'],
} as const

export default function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>()
  const navigate = useNavigate()
  const locale = useSettingsStore((s) => s.locale)
  const completed = useProgressStore((s) => s.completed)

  const chapter = CHAPTERS.find((item) => item.id === Number(chapterId))
  if (!chapter) {
    return (
      <div className="min-h-screen bg-abyss">
        <PageHeader
          backLabel={locale === 'zh' ? '练习路线' : 'Practice route'}
          onBack={() => navigate('/')}
        />
        <main id="main-content" className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-50 text-xl text-amber-700" aria-hidden="true">?</span>
          <h1 className="mt-5 text-xl font-bold text-slate-900">{locale === 'zh' ? '找不到这一章' : 'This chapter could not be found'}</h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            {locale === 'zh' ? '链接可能已经失效。回到练习路线，选择一个可用的主题。' : 'This link may have expired. Return to the practice route and choose an available topic.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mt-6 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-white shadow-[0_5px_16px_rgba(217,154,30,0.2)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            {locale === 'zh' ? '回到练习路线' : 'Back to practice route'} →
          </button>
        </main>
      </div>
    )
  }

  const levels = getLevelsByChapter(chapter.id)
  const badge = chapter.engine ? ENGINE_BADGES[chapter.engine] : null
  const doneCount = levels.filter((level) => completed[level.meta.levelId]).length
  const isComplete = levels.length > 0 && doneCount === levels.length

  return (
    <div className="min-h-screen bg-abyss">
      <PageHeader
        backLabel={locale === 'zh' ? '练习路线' : 'Practice route'}
        onBack={() => navigate('/')}
        title={chapter.title[locale]}
        action={(
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="hidden rounded-lg border border-line bg-white/40 px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-amber-500/50 hover:bg-panel-2 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:inline-flex"
          >
            {locale === 'zh' ? '练习记录' : 'Practice record'}
          </button>
        )}
      />

      <main id="main-content" className="mx-auto max-w-3xl px-4 pb-16 pt-8">
        <section className="rounded-2xl border border-line bg-panel p-6 shadow-[0_1px_8px_rgba(190,172,132,0.12)]">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-500/40 bg-amber-50 font-mono text-lg font-bold text-amber-800">
              {chapter.id}
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                {locale === 'zh' ? `第 ${chapter.id} 章` : `Chapter ${chapter.id}`}
              </p>
              <h1 className="mt-1 text-xl font-bold leading-8 text-slate-900">{chapter.title[locale]}</h1>
              <p className="mt-1 text-sm text-slate-600">{chapter.focus[locale]}</p>
            </div>
          </div>
          {badge && (
            <span className="mt-5 inline-flex items-center rounded-full border border-cyan-600/30 bg-cyan-50 px-3 py-1 text-xs font-medium text-cyan-800">
              {badge[locale]}
            </span>
          )}
          <div className="mt-5" aria-label={locale === 'zh' ? `本章已完成 ${doneCount}/${levels.length} 个练习` : `${doneCount} of ${levels.length} exercises complete`}>
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500">
              <span>{locale === 'zh' ? '本章进度' : 'Chapter progress'}</span>
              <span className="font-mono">{doneCount}/{levels.length}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-panel-2" role="progressbar" aria-valuemin={0} aria-valuemax={levels.length} aria-valuenow={doneCount}>
              <div className="h-full rounded-full bg-gold transition-[width] duration-500" style={{ width: `${levels.length ? (doneCount / levels.length) * 100 : 0}%` }} />
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-line bg-panel-2 p-5" aria-labelledby="chapter-note">
          <p id="chapter-note" className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
            {locale === 'zh' ? '本章要点' : 'What this chapter practises'}
          </p>
          <p className="text-sm leading-7 text-slate-700">{chapter.teaching[locale]}</p>
        </section>

        <section className="mt-7" aria-labelledby="levels-title">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 id="levels-title" className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-600">
              {locale === 'zh' ? '练习' : 'Exercises'}
            </h2>
            <span className="font-mono text-xs text-slate-500">{doneCount}/{levels.length}</span>
          </div>
          {levels.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-slate-500">
              {locale === 'zh' ? '本章内容还在准备中。' : 'Exercises for this chapter are being prepared.'}
            </div>
          ) : (
            <div className="space-y-3">
              {levels.map((level, index) => {
                const record = completed[level.meta.levelId]
                return (
                  <button
                    key={level.meta.levelId}
                    type="button"
                    onClick={() => navigate(`/level/${level.meta.levelId}`)}
                    className="group flex w-full items-center gap-4 rounded-2xl border border-line bg-panel p-4 text-left transition hover:border-amber-600/50 hover:shadow-[0_5px_16px_rgba(120,95,45,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold ${
                        record ? 'bg-gold text-white' : 'border border-line bg-panel-2 text-slate-500 group-hover:text-amber-700'
                      }`}
                    >
                      {record ? '✓' : index + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-semibold text-slate-900">
                        {locale === 'zh' ? `练习 ${index + 1}` : `Exercise ${index + 1}`}
                        <span className="ml-2 text-xs font-normal text-slate-500">
                          {DIFFICULTY_LABEL[locale][level.meta.difficulty] ?? ''}
                        </span>
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {record
                          ? locale === 'zh'
                            ? `已完成 · 最好成绩 ${record.score}`
                            : `Completed · best score ${record.score}`
                          : locale === 'zh'
                            ? '尚未开始'
                            : 'Not started'}
                      </span>
                    </span>
                    <span className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-amber-700" aria-hidden="true">→</span>
                  </button>
                )
              })}
            </div>
          )}
        </section>

        {isComplete && (() => {
          const currentIndex = CHAPTERS.findIndex((item) => item.id === chapter.id)
          const nextChapter = CHAPTERS[currentIndex + 1]
          return (
            <section className="mt-7 rounded-2xl border border-gold/40 bg-gold/10 p-5" aria-label={locale === 'zh' ? '完成提示' : 'Completion note'}>
              <p className="text-sm font-bold text-gold-deep">
                {locale === 'zh' ? '本章练习完成。' : 'This chapter is complete.'}
              </p>
              {nextChapter ? (
                <>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {locale === 'zh' ? '如果你愿意，可以继续下一章；也可以回到路线挑选其他主题。' : 'Continue to the next chapter, or return to the route and choose another topic.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/chapter/${nextChapter.id}`)}
                    className="mt-4 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-white shadow-[0_5px_16px_rgba(217,154,30,0.22)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-amber-500"
                  >
                    {locale === 'zh' ? `下一章：第 ${nextChapter.id} 章` : `Next: Chapter ${nextChapter.id}`} →
                  </button>
                </>
              ) : (
                <>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    {locale === 'zh' ? '你已经完成全部练习，可以查看自己的练习记录。' : 'You have finished every exercise. You can review your practice record.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate('/profile')}
                    className="mt-4 rounded-xl bg-gold px-5 py-2.5 text-sm font-bold text-white shadow-[0_5px_16px_rgba(217,154,30,0.22)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-amber-500"
                  >
                    {locale === 'zh' ? '查看练习记录' : 'View practice record'} →
                  </button>
                </>
              )}
            </section>
          )
        })()}
      </main>
    </div>
  )
}
