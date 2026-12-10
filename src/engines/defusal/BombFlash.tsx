// 误触提示保持局部、短暂，不用全屏闪烁惊吓学习者。
import { motion } from 'framer-motion'
import type { Locale } from '../../schema/levelTypes'

export default function BombFlash({ flashKey, locale }: { flashKey: number; locale: Locale }) {
  if (flashKey === 0) return null
  return (
    <motion.div
      key={flashKey}
      className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: [0, 1, 1, 0], y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      aria-hidden
    >
      <span className="rounded-lg border border-amber-400/60 bg-amber-50/95 px-4 py-2 text-xs font-medium text-amber-900 shadow-sm">
        {locale === 'zh' ? '这处不是问题所在' : 'This is not where the problem lives.'}
      </span>
    </motion.div>
  )
}
