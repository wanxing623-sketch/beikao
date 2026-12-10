import type { RadarDimension } from '../schema/levelTypes'

/**
 * 练习主题，而非人格或能力标签。
 * 空 icon 让图表把注意力放在文字上，也避免用视觉符号暗示“强弱等级”。
 */
export const RADAR_DIMENSIONS: {
  key: RadarDimension
  zh: string
  en: string
  icon: string
}[] = [
  { key: 'structure', zh: '结构', en: 'Structure', icon: '' },
  { key: 'evidence', zh: '证据', en: 'Evidence', icon: '' },
  { key: 'assumption', zh: '假设', en: 'Assumptions', icon: '' },
  { key: 'fallacy', zh: '推理漏洞', en: 'Reasoning', icon: '' },
  { key: 'data', zh: '数据', en: 'Data', icon: '' },
  { key: 'emotion', zh: '暂停', en: 'Pause', icon: '' },
]
