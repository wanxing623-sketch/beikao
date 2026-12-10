// 范围检查界面的通用文案。
export const SCALE_UI = {
  zh: {
    objective: '把滑块放到这条陈述真正能支持的范围，不必追求一个绝对答案。',
    submit: '提交这次判断',
    reset: '重新判断',
    recorded: '已记录这次校准尝试；回到陈述检查定义与证据边界',
    submitHint: '先完成一次判断，再提交',
    best: '本次最好成绩',
    modeSpectrum: '检查 · 词义范围',
    modeConclusion: '检查 · 结论范围',
    completeTitle: '范围检查完成',
    completeSub: '你把结论放回了证据真正支持的范围。',
    back: '返回章节',
  },
  en: {
    objective: 'Place the slider within the range the statement can support; there may be no absolute answer.',
    submit: 'Submit this judgment',
    reset: 'Try again',
    recorded: 'Calibration attempt recorded; revisit the claim, definitions, and evidence boundary',
    submitHint: 'Make one judgment before submitting',
    best: 'Best this time',
    modeSpectrum: 'CHECK · MEANING RANGE',
    modeConclusion: 'CHECK · CONCLUSION RANGE',
    completeTitle: 'Range check complete',
    completeSub: 'You brought the conclusion back to what the evidence can support.',
    back: 'Back to chapter',
  },
} as const

export type ScaleUIDict = (typeof SCALE_UI)['zh']
