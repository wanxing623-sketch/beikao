// 结论阶段的轻量状态提示。完成时给反馈，但不再用全屏爆裂动画打断阅读。
import { motion } from 'framer-motion'
import type { Locale } from '../../schema/levelTypes'
import { COURT_UI } from './courtI18n'

interface Props {
  open: boolean
  locale: Locale
}

export default function CourtroomBurst({ open, locale }: Props) {
  if (!open) return null
  const t = COURT_UI[locale]
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      aria-hidden="true"
    >
      <div className="rounded-xl border border-court/30 bg-white/95 px-5 py-3 text-center shadow-[0_8px_28px_rgba(90,40,40,0.16)]">
        <p className="text-sm font-bold text-court">{t.burstTitle}</p>
        <p className="mt-0.5 text-xs text-slate-600">{t.burstSub}</p>
      </div>
    </motion.div>
  )
}
