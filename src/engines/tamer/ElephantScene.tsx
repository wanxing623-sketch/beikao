// 暂停练习的状态提示：用一个安静的状态圆和进度条代替拟人化角色，
// 让学习者关注“我现在的反应有多快”，而不是完成一场表演。
import { motion } from 'framer-motion'
import type { Locale } from '../../schema/levelTypes'
import { TAMER_UI } from './tamerI18n'

interface Props {
  rage: number
  calmKey: number
  raging: boolean
  locale: Locale
}

export default function ElephantScene({ rage, calmKey, raging, locale }: Props) {
  const t = TAMER_UI[locale]
  const percent = Math.max(0, Math.min(100, rage))
  const label = raging
    ? locale === 'zh' ? '反应太快' : 'Quick reaction'
    : locale === 'zh' ? '先暂停' : 'Pause first'

  return (
    <div className="relative flex flex-col items-center" role="img" aria-label={`${t.rageLabel}: ${Math.round(percent)}%`}>
      <div className="relative flex h-28 w-28 items-center justify-center">
        {calmKey > 0 && (
          <motion.div
            key={calmKey}
            className="absolute inset-0 rounded-full border-2 border-tamer/60"
            initial={{ scale: 0.75, opacity: 0.75 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        )}
        <motion.div
          className={`flex h-24 w-24 items-center justify-center rounded-full border-2 ${
            raging ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-tamer/50 bg-amber-50 text-tamer-deep'
          }`}
          animate={raging ? { scale: [1, 1.05, 1] } : { scale: 1 }}
          transition={raging ? { duration: 0.6, repeat: Infinity } : { type: 'spring', stiffness: 200, damping: 20 }}
        >
          <span className="text-sm font-bold">{label}</span>
        </motion.div>
      </div>

      <div className="mt-1 w-full max-w-xs">
        <div className="mb-1 flex justify-between text-[11px] text-slate-500">
          <span>{t.rageLabel}</span>
          <span className="font-mono">{Math.round(percent)}%</span>
        </div>
        <div
          className="h-2.5 overflow-hidden rounded-full border border-line bg-panel-2"
          role="progressbar"
          aria-label={t.rageLabel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(percent)}
        >
          <motion.div
            className={`h-full rounded-full ${percent >= 70 ? 'bg-rose-500' : 'bg-amber-500'}`}
            animate={{ width: `${percent}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 20 }}
          />
        </div>
      </div>
    </div>
  )
}
