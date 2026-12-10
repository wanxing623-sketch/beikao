import type { ReactNode } from 'react'
import { useSettingsStore } from '../store/settingsStore'

interface Props {
  backLabel: string
  onBack: () => void
  title?: string
  action?: ReactNode
}

/**
 * Shared chrome for secondary pages. Keeping the route, language switch, and
 * optional action in one place makes the practice loop easier to navigate on
 * both a phone and a keyboard.
 */
export default function PageHeader({ backLabel, onBack, title, action }: Props) {
  const locale = useSettingsStore((state) => state.locale)
  const setLocale = useSettingsStore((state) => state.setLocale)

  return (
    <>
      <a className="skip-link" href="#main-content">
        {locale === 'zh' ? '跳到主要内容' : 'Skip to main content'}
      </a>
      <header className="sticky top-0 z-30 border-b border-line/80 bg-abyss/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-3xl items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={onBack}
          className="shrink-0 rounded-lg border border-line bg-white/40 px-3 py-2 text-sm text-slate-600 transition hover:border-amber-500/50 hover:bg-panel-2 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <span aria-hidden="true">←</span> {backLabel}
        </button>

        {title && (
          <span className="min-w-0 flex-1 truncate text-center text-xs font-semibold tracking-wide text-slate-600 sm:text-sm">
            {title}
          </span>
        )}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {action}
          <button
            type="button"
            onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
            aria-label={locale === 'zh' ? 'Switch to English' : '切换为中文'}
            className="rounded-lg border border-line bg-white/40 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-amber-500/50 hover:bg-panel-2 hover:text-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
          >
            {locale === 'zh' ? 'EN' : '中文'}
          </button>
        </div>
      </div>
      </header>
    </>
  )
}
