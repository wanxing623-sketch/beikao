// 练习记录分享卡：只展示进度和练习主题，不把结果包装成诊断或头衔。
// 纯静态 SVG，方便 html-to-image 稳定导出。
import { RADAR_DIMENSIONS } from './radarDimensions'
import type { Locale, RadarDimension } from '../schema/levelTypes'

function StaticRadar({ values, locale }: { values: Record<RadarDimension, number>; locale: Locale }) {
  const count = RADAR_DIMENSIONS.length
  const cx = 180
  const cy = 148
  const radius = 100
  const labelRadius = 128
  const point = (index: number, ratio: number): [number, number] => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2
    return [cx + Math.cos(angle) * radius * ratio, cy + Math.sin(angle) * radius * ratio]
  }
  const labelPoint = (index: number): [number, number] => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2
    return [cx + Math.cos(angle) * labelRadius, cy + Math.sin(angle) * labelRadius]
  }
  const anchors = ['middle', 'start', 'start', 'middle', 'end', 'end'] as const
  const dys = [-7, -8, 15, 17, 15, -8]
  const pointsFor = (ratio: number) =>
    RADAR_DIMENSIONS.map((_, index) => {
      const [x, y] = point(index, ratio)
      return `${x.toFixed(1)},${y.toFixed(1)}`
    }).join(' ')
  const valuesPoints = RADAR_DIMENSIONS.map((dimension, index) => {
    const [x, y] = point(index, values[dimension.key] / 100)
    return `${x.toFixed(1)},${y.toFixed(1)}`
  }).join(' ')

  return (
    <svg viewBox="0 0 360 330" style={{ width: '100%', display: 'block' }} role="img" aria-label={locale === 'zh' ? '练习主题覆盖图' : 'Practice topic coverage'}>
      {[0.25, 0.5, 0.75, 1].map((ratio) => (
        <polygon key={ratio} points={pointsFor(ratio)} fill="none" stroke="#4a443b" strokeWidth={ratio === 1 ? 1.4 : 1} />
      ))}
      {RADAR_DIMENSIONS.map((_, index) => {
        const [x, y] = point(index, 1)
        return <line key={index} x1={cx} y1={cy} x2={x} y2={y} stroke="#4a443b" strokeWidth={1} />
      })}
      {RADAR_DIMENSIONS.map((dimension, index) => {
        const [x, y] = labelPoint(index)
        const active = values[dimension.key] > 0
        return (
          <text key={dimension.key} x={x} y={y} textAnchor={anchors[index]} dy={dys[index]} fontSize={11} fontWeight={active ? 700 : 400} fill={active ? '#f0b429' : '#6b6357'}>
            {dimension[locale]}
          </text>
        )
      })}
      <polygon points={valuesPoints} fill="rgba(240,180,41,0.18)" stroke="#f0b429" strokeWidth={2.5} strokeLinejoin="round" />
      {RADAR_DIMENSIONS.map((dimension, index) => {
        const [x, y] = point(index, values[dimension.key] / 100)
        return <circle key={dimension.key} cx={x} cy={y} r={3.4} fill="#f0b429" />
      })}
    </svg>
  )
}

interface ShareCardProps {
  values: Record<RadarDimension, number>
  doneCount: number
  total: number
  avgScore: number
  maxDim: RadarDimension
  minDim: RadarDimension
  locale: Locale
}

export default function ShareCard({ values, doneCount, total, avgScore, maxDim, minDim, locale }: ShareCardProps) {
  const maxLabel = RADAR_DIMENSIONS.find((dimension) => dimension.key === maxDim)
  const minLabel = RADAR_DIMENSIONS.find((dimension) => dimension.key === minDim)

  return (
    <div
      className="relative flex flex-col overflow-hidden rounded-3xl"
      style={{
        width: 360,
        height: 480,
        background: 'linear-gradient(160deg, #241f17 0%, #171310 100%)',
        padding: 26,
        boxSizing: 'border-box',
        fontFamily: "'Segoe UI','PingFang SC','Microsoft YaHei',system-ui,sans-serif",
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 14, fontWeight: 800, color: '#f0b429' }}>学会提问</span>
        <span style={{ fontSize: 9, letterSpacing: 2, color: '#8b8377', fontWeight: 700 }}>PRACTICE RECORD</span>
      </div>

      <div style={{ marginTop: 18, textAlign: 'center' }}>
        <div style={{ fontSize: 11, letterSpacing: 3, color: '#8b8377', fontWeight: 700 }}>
          {locale === 'zh' ? '练习记录' : 'PRACTICE RECORD'}
        </div>
        <div style={{ marginTop: 6, fontSize: 36, fontWeight: 800, color: '#f5f1e8' }}>
          {locale === 'zh' ? `${doneCount}/${total} 个练习` : `${doneCount}/${total} exercises`}
        </div>
      </div>

      <div style={{ marginTop: 8, flex: 1, display: 'flex', alignItems: 'center' }}>
        <StaticRadar values={values} locale={locale} />
      </div>

      <div style={{ textAlign: 'center' }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: '#f5f1e8' }}>
          {locale === 'zh' ? `平均成绩 ${avgScore}` : `average score ${avgScore}`}
        </span>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center' }}>
        {maxLabel && (
          <span style={{ fontSize: 11, fontWeight: 700, color: '#241f17', background: '#f0b429', borderRadius: 999, padding: '5px 12px' }}>
            {locale === 'zh' ? '练习较多' : 'More practice'} · {maxLabel[locale]}
          </span>
        )}
        {minLabel && (
          <span style={{ fontSize: 11, fontWeight: 700, color: '#f5f1e8', background: '#3a342b', borderRadius: 999, padding: '5px 12px' }}>
            {locale === 'zh' ? '下一项' : 'Next to try'} · {minLabel[locale]}
          </span>
        )}
      </div>

      <div style={{ marginTop: 16, borderTop: '1px solid #3a342b', paddingTop: 12, textAlign: 'center' }}>
        <span style={{ fontSize: 12, color: '#a89f92', fontWeight: 600 }}>
          {locale === 'zh' ? '记录练习，不给自己贴标签' : 'Practise the process, not a label'}
        </span>
      </div>
    </div>
  )
}
