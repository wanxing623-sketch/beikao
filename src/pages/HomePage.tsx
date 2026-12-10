// 首页：把练习入口、进度和路线放在同一页，减少营销式文案和无关装饰。
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CHAPTERS, ENGINE_BADGES } from '../content/chapters'
import { LEVELS } from '../content/levelIndex'
import { useSettingsStore } from '../store/settingsStore'
import { useProgressStore } from '../store/progressStore'
import FirstRunOnboarding, { ONBOARDING_STORAGE_KEY } from '../components/FirstRunOnboarding'
import GitHubLink from '../components/GitHubLink'
import ThinkingMoveModal from '../components/ThinkingMoveModal'
import type { EngineType } from '../schema/levelTypes'

const COPY = {
  zh: {
    tag: (total: number) => `${total} 个练习 · 中英双语 · 自动保存在本机`,
    heroTitle: '先停一下，再判断',
    heroDesc: '这里不测你的“聪明程度”。每次只练一个动作：看清主张、检查证据，或者找出还缺的那条信息。',
    start: '从第一关开始',
    continue: '继续上次练习',
    report: '查看练习记录',
    progressEmpty: '不需要注册，进度只保存在这台设备上',
    progress: (done: number, total: number) => `已完成 ${done}/${total} 个练习`,
    next: '接着练',
    nextEmpty: '从第一个练习开始',
    nextAll: '所有练习都完成了',
    open: '打开',
    completed: '已完成',
    roadmap: '练习路线',
    roadmapDesc: '从看清一段话在说什么，到检查自己的第一反应。你可以按顺序来，也可以挑感兴趣的主题。',
    methods: '五种检查方法',
    methodsDesc: '遇到一条说法时，可以拿来用的五个问题方向。',
    learn: '先了解方法',
    footer: '根据《学会提问》改编 · 欢迎提出修改建议或贡献练习',
    profile: '练习记录',
    language: '中文',
    switchLanguage: 'EN',
    chapter: (id: number) => `第 ${id} 章`,
  },
  en: {
    tag: (total: number) => `${total} exercises · bilingual · saved on this device`,
    heroTitle: 'Pause, then judge',
    heroDesc: 'This is not a test of how smart you are. Each exercise practises one move: clarify a claim, check evidence, or notice what is missing.',
    start: 'Start at Level One',
    continue: 'Continue where you left off',
    report: 'View practice record',
    progressEmpty: 'No sign-up. Your progress stays on this device.',
    progress: (done: number, total: number) => `${done}/${total} exercises complete`,
    next: 'Continue practice',
    nextEmpty: 'Start the first exercise',
    nextAll: 'All exercises complete',
    open: 'Open',
    completed: 'Completed',
    roadmap: 'Practice route',
    roadmapDesc: 'Start by seeing what a claim is doing, then learn to check evidence and your own first reaction. Follow the order or choose a topic.',
    methods: 'Five ways to check a claim',
    methodsDesc: 'Five practical directions to try when you meet a confident-sounding statement.',
    learn: 'Read about the method',
    footer: 'Inspired by Asking the Right Questions · suggestions and exercise contributions welcome',
    profile: 'Practice record',
    language: 'EN',
    switchLanguage: '中文',
    chapter: (id: number) => `Chapter ${id}`,
  },
} as const

const METHOD_ORDER: Array<[EngineType, string]> = [
  ['xray', 'A'],
  ['courtroom', 'B'],
  ['scale', 'C'],
  ['defusal', 'D'],
  ['tamer', 'E'],
]

const METHOD_ACTIONS = {
  zh: {
    xray: '拆出主张、理由和假设',
    courtroom: '检查证据和替代解释',
    scale: '把模糊词和结论说具体',
    defusal: '补回数字背后的参照系',
    tamer: '在第一反应后留一点时间',
  },
  en: {
    xray: 'Separate claims, reasons, and assumptions',
    courtroom: 'Check evidence and rival explanations',
    scale: 'Make vague words and claims precise',
    defusal: 'Restore the frame behind a number',
    tamer: 'Leave room after the first reaction',
  },
} as const

export default function HomePage() {
  const locale = useSettingsStore((s) => s.locale)
  const setLocale = useSettingsStore((s) => s.setLocale)
  const completed = useProgressStore((s) => s.completed)
  const navigate = useNavigate()
  const [selectedEngine, setSelectedEngine] = useState<EngineType | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(
    () => typeof window !== 'undefined' && window.localStorage.getItem(ONBOARDING_STORAGE_KEY) === null,
  )

  const t = COPY[locale]
  const playableChapterIds = new Set(LEVELS.map((level) => level.meta.chapter))
  const totalLevels = LEVELS.length
  const doneLevels = LEVELS.filter((level) => completed[level.meta.levelId]).length
  const nextLevel = LEVELS.find((level) => !completed[level.meta.levelId])
  const allDone = doneLevels === totalLevels && totalLevels > 0
  const progressPercent = totalLevels === 0 ? 0 : Math.round((doneLevels / totalLevels) * 100)

  const finishOnboarding = (destination: 'level' | 'roadmap') => {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, 'complete')
    setShowOnboarding(false)
    if (destination === 'level') {
      navigate('/level/ch01-level01')
      return
    }
    window.setTimeout(() => document.getElementById('roadmap')?.scrollIntoView({ behavior: 'smooth' }), 0)
  }

  const skipOnboarding = () => {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, 'skipped')
    setShowOnboarding(false)
  }

  const openNext = () => {
    if (nextLevel) navigate(`/level/${nextLevel.meta.levelId}`)
    else navigate('/profile')
  }

  return (
    <div className="min-h-screen bg-abyss">
      {showOnboarding && doneLevels === 0 && (
        <FirstRunOnboarding
          locale={locale}
          onToggleLocale={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
          onFinish={finishOnboarding}
          onSkip={skipOnboarding}
        />
      )}

      <a className="skip-link" href="#main-content">
        {locale === 'zh' ? '跳到主要内容' : 'Skip to main content'}
      </a>

      <header className="sticky top-0 z-30 border-b border-line/80 bg-abyss/95 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Primary">
          <a href="#/" className="flex items-center gap-2 text-sm font-bold tracking-wide text-slate-800">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/50 text-xs font-bold text-amber-700" aria-hidden="true">
              ?
            </span>
            <span>{locale === 'zh' ? '学会提问' : 'Asking the Right Questions'}</span>
          </a>
          <div className="flex items-center gap-2">
            <GitHubLink locale={locale} placement="nav" />
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="rounded-lg border border-line px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-amber-600/50 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              {t.profile}
            </button>
            <button
              type="button"
              onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
              className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-amber-600/50 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
              aria-label={locale === 'zh' ? 'Switch to English' : '切换为中文'}
            >
              {t.switchLanguage}
            </button>
          </div>
        </nav>
      </header>

      <main id="main-content">
        <section className="relative overflow-hidden border-b border-line/70">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-14 pt-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:pb-20 lg:pt-20">
            <div>
              <p className="inline-flex rounded-full border border-amber-500/40 bg-amber-50 px-3 py-1 text-xs font-medium tracking-wide text-amber-800">
                {t.tag(totalLevels)}
              </p>
              <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">{t.heroDesc}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={openNext}
                  className="rounded-xl bg-gold px-6 py-3 text-sm font-bold text-white shadow-[0_6px_18px_rgba(217,154,30,0.24)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  {allDone ? t.report : doneLevels > 0 ? t.continue : t.start} →
                </button>
                <span className="text-xs text-slate-500">
                  {doneLevels > 0 ? t.progress(doneLevels, totalLevels) : t.progressEmpty}
                </span>
              </div>
            </div>

            <section className="rounded-2xl border border-line bg-white/85 p-5 shadow-[0_4px_18px_rgba(120,95,45,0.08)]" aria-label={t.next}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{t.next}</p>
                  <h2 className="mt-2 text-lg font-bold text-slate-900">
                    {allDone
                      ? t.nextAll
                      : nextLevel
                        ? (() => {
                            const chapter = CHAPTERS.find((item) => item.id === nextLevel.meta.chapter)
                            return chapter ? `${t.chapter(chapter.id)} · ${chapter.title[locale]}` : nextLevel.meta.levelId
                          })()
                        : t.nextEmpty}
                  </h2>
                </div>
                <span className="font-mono text-sm text-amber-700">{progressPercent}%</span>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-panel-2" aria-hidden="true">
                <div className="h-full rounded-full bg-gold transition-[width] duration-500" style={{ width: `${progressPercent}%` }} />
              </div>
              <button
                type="button"
                onClick={openNext}
                className="mt-5 w-full rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-amber-500/60 hover:bg-amber-50 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-amber-500"
              >
                {allDone ? t.report : t.open} →
              </button>
            </section>
          </div>
        </section>

        <section id="roadmap" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12" aria-labelledby="roadmap-title">
          <div className="max-w-2xl">
            <h2 id="roadmap-title" className="text-2xl font-bold text-slate-900">{t.roadmap}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{t.roadmapDesc}</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CHAPTERS.map((chapter) => {
              const levels = LEVELS.filter((level) => level.meta.chapter === chapter.id)
              const isPlayable = playableChapterIds.has(chapter.id)
              const doneCount = levels.filter((level) => completed[level.meta.levelId]).length
              const badge = chapter.engine ? ENGINE_BADGES[chapter.engine] : null
              return (
                <button
                  key={chapter.id}
                  type="button"
                  disabled={!isPlayable}
                  onClick={() => navigate(`/chapter/${chapter.id}`)}
                  className={`group rounded-xl border p-4 text-left transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                    isPlayable
                      ? 'border-line bg-white hover:-translate-y-0.5 hover:border-amber-500/60 hover:shadow-[0_5px_16px_rgba(120,95,45,0.09)]'
                      : 'cursor-not-allowed border-line/70 bg-white/45 opacity-60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-lg font-bold text-amber-700">{String(chapter.id).padStart(2, '0')}</span>
                    <span className="text-xs text-slate-500">
                      {isPlayable ? `${doneCount}/${levels.length}` : '—'}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold leading-6 text-slate-900">{chapter.title[locale]}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{chapter.focus[locale]}</p>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-slate-500">{badge?.[locale] ?? ''}</span>
                    {isPlayable && <span className="font-semibold text-amber-800 group-hover:translate-x-0.5">{doneCount === levels.length && levels.length > 0 ? t.completed : t.open} →</span>}
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        <section className="border-y border-line/70 bg-panel-2/45" aria-labelledby="methods-title">
          <div className="mx-auto max-w-6xl px-4 py-12">
            <h2 id="methods-title" className="text-2xl font-bold text-slate-900">{t.methods}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{t.methodsDesc}</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {METHOD_ORDER.map(([engine, letter]) => {
                const badge = ENGINE_BADGES[engine]
                return (
                  <button
                    key={engine}
                    data-testid={`thinking-move-${engine}`}
                    type="button"
                    aria-haspopup="dialog"
                    aria-controls="thinking-move-dialog"
                    onClick={() => setSelectedEngine(engine)}
                    className="group rounded-xl border border-line bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-amber-500/55 hover:shadow-[0_5px_16px_rgba(120,95,45,0.09)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/40 bg-amber-50 text-xs font-bold text-amber-800">{letter}</span>
                    <h3 className="mt-4 text-sm font-bold text-slate-900">{badge[locale]}</h3>
                    <p className="mt-1 text-xs leading-5 text-slate-600">{METHOD_ACTIONS[locale][engine]}</p>
                    <p className="mt-4 text-xs font-semibold text-amber-800">{t.learn} →</p>
                  </button>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <ThinkingMoveModal
        engine={selectedEngine}
        locale={locale}
        onClose={() => setSelectedEngine(null)}
        onPractice={(chapterId) => {
          setSelectedEngine(null)
          navigate(`/chapter/${chapterId}`)
        }}
      />

      <footer className="border-t border-line/70 px-4 py-7 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-3">
          <span>{t.footer}</span>
          <span aria-hidden="true" className="hidden text-line sm:inline">·</span>
          <GitHubLink locale={locale} placement="footer" />
        </div>
      </footer>
    </div>
  )
}
