// 关卡页：加载关卡 JSON + 当前语言文本，组装运行时数据，按 engine 分发到对应引擎。
import { lazy, Suspense, useMemo } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getLevelById, getLevelsByChapter } from '../content/levelIndex'
import { CHAPTERS } from '../content/chapters'
import { useSettingsStore } from '../store/settingsStore'
import PageHeader from '../components/PageHeader'
import XrayEngine from '../engines/xray/XrayEngine'
import type {
  CourtroomLevelData,
  CourtroomRuntimeLevel,
  CourtroomTexts,
  DefusalLevelData,
  DefusalRuntimeLevel,
  DefusalTexts,
  ScaleLevelData,
  ScaleRuntimeLevel,
  ScaleTexts,
  TamerLevelData,
  TamerRuntimeLevel,
  TamerTexts,
  XrayAnchor,
  XrayLevelData,
  XrayRuntimeLevel,
  XrayTexts,
} from '../schema/levelTypes'

// 引擎B/C/D/E 懒加载：避免首屏引入全部引擎代码
const CourtroomEngine = lazy(() => import('../engines/courtroom/CourtroomEngine'))
const ScaleEngine = lazy(() => import('../engines/scale/ScaleEngine'))
const DefusalEngine = lazy(() => import('../engines/defusal/DefusalEngine'))
const TamerEngine = lazy(() => import('../engines/tamer/TamerEngine'))

export default function LevelPage() {
  const { levelId } = useParams<{ levelId: string }>()
  const navigate = useNavigate()
  const locale = useSettingsStore((s) => s.locale)

  const def = levelId ? getLevelById(levelId) : undefined

  const runtime = useMemo<
    XrayRuntimeLevel | CourtroomRuntimeLevel | ScaleRuntimeLevel | DefusalRuntimeLevel | TamerRuntimeLevel | null
  >(() => {
    if (!def) return null

    // —— 引擎E 心智驯兽场 ——
    if (def.meta.engine === 'tamer') {
      const data = def.data as TamerLevelData
      const texts = (def.texts as { zh: TamerTexts; en: TamerTexts })[locale]
      const events = data.impulseEvents.map((ev) => ({
        eventId: ev.eventId,
        biasType: ev.biasType,
        biasLabel: texts.eventMeta[ev.eventId]?.biasLabel ?? ev.biasType,
        impulsePrompt: texts.impulsePrompts[ev.eventId] ?? '',
        options: ev.optionRefs.map((ref) => ({ key: ref, text: texts.options[ref] ?? ref })),
        correctKey: ev.correctOptionRef,
        nearMissKeys: ev.nearMissOptionRefs ?? [],
        nearMissFeedback: texts.nearMissFeedback ?? {},
        calm: texts.eventMeta[ev.eventId]?.calm ?? '',
      }))
      const result: TamerRuntimeLevel = {
        meta: def.meta,
        mode: data.mode ?? 'tutorial',
        scenario: texts.scenario,
        events,
        initialRage: data.initialRage ?? 20,
        ragePerMiss: data.ragePerMiss ?? 20,
        hints: texts.hints,
        explanation: texts.explanation,
      }
      return result
    }
    // —— 引擎B 逻辑法庭 ——
    if (def.meta.engine === 'courtroom') {
      const data = def.data as CourtroomLevelData
      const texts = (def.texts as { zh: CourtroomTexts; en: CourtroomTexts })[locale]
      const weakSpots = data.weakSpots.map((s) => ({
        spotId: s.spotId,
        anchorText: texts.textRefs[s.anchorTextRef],
        issueType: s.issueType,
        debunkText: texts.textRefs[s.debunkRef],
        sharpness: s.sharpness,
      }))
      const questions = data.questionBank.map((q) => ({
        questionId: q.questionId,
        text: texts.textRefs[q.textRef],
        sharpness: q.sharpness,
        targetIssue: q.targetIssue,
        isRelevant: q.isRelevant,
        nearMissFeedback: texts.nearMissFeedback?.[q.questionId],
      }))
      const result: CourtroomRuntimeLevel = {
        meta: def.meta,
        mode: data.mode ?? 'trial',
        caseTitle: texts.caseTitle,
        witnessName: texts.witnessName,
        testimony: texts.testimony,
        credibility: data.credibility,
        weakSpots,
        questions,
        hints: texts.hints,
        explanation: texts.explanation,
      }
      return result
    }

    // —— 引擎C 天平校准站 ——
    if (def.meta.engine === 'scale') {
      const data = def.data as ScaleLevelData
      const texts = (def.texts as { zh: ScaleTexts; en: ScaleTexts })[locale]
      const result: ScaleRuntimeLevel = {
        meta: def.meta,
        mode: data.mode ?? 'spectrum',
        prompt: texts.prompt,
        spectrumLabels: texts.spectrumLabels,
        idealRange: data.idealRange,
        idealPoint: data.idealPoint,
        hints: texts.hints,
        explanation: texts.explanation,
      }
      return result
    }

    // —— 引擎D 数据拆弹 ——
    if (def.meta.engine === 'defusal') {
      const data = def.data as DefusalLevelData
      const texts = (def.texts as { zh: DefusalTexts; en: DefusalTexts })[locale]
      const chartData = data.chartData.map((d, i) => ({
        label: texts.labels[i] ?? d.labelRef,
        value: d.value,
      }))
      const spots = data.suspectSpots.map((s) => ({
        spotId: s.spotId,
        target: s.target,
        isTrap: s.isTrap,
        debunkText: s.debunkRef ? texts.textRefs[s.debunkRef] : undefined,
      }))
      const result: DefusalRuntimeLevel = {
        meta: def.meta,
        chartTitle: texts.chartTitle,
        chartData,
        yAxis: data.yAxis,
        spots,
        manual: texts.manual,
        hints: texts.hints,
        explanation: texts.explanation,
      }
      return result
    }

    // —— 引擎A 论证透视镜 ——
    const data = def.data as XrayLevelData
    const texts = (def.texts as { zh: XrayTexts; en: XrayTexts })[locale]
    const visible = [...data.nodes, ...data.distractors].filter((n) => !n.hidden)
    const hidden = [...data.nodes].filter((n) => n.hidden)
    const anchors: XrayAnchor[] = [
      ...visible.map((n) => ({
        nodeId: n.nodeId,
        type: n.type,
        anchorText: texts.textRefs[n.textRef],
        isCorrect: data.nodes.some((c) => c.nodeId === n.nodeId),
      })),
    ]
    const hiddenNodes: XrayAnchor[] = hidden.map((n) => ({
      nodeId: n.nodeId,
      type: n.type,
      anchorText: texts.textRefs[n.textRef],
      isCorrect: true,
    }))
    const gaps = (data.gaps ?? []).map((g) => ({
      gapId: g.gapId,
      correctText: texts.textRefs[g.correctTextRef],
      candidates: texts.gapRefs?.[g.gapId] ?? [],
    }))
    // 步骤序列：缺省时所有正确目标合并为单步
    const allCorrectIds = [
      ...data.nodes.map((n) => n.nodeId),
      ...(data.gaps ?? []).map((g) => `gap:${g.gapId}`),
    ]
    const steps =
      data.steps && data.steps.length > 0
        ? data.steps
        : [{ stepId: 's1', targets: allCorrectIds }]
    const result: XrayRuntimeLevel = {
      meta: def.meta,
      mode: data.mode ?? 'scan',
      sourceText: texts.sourceText,
      anchors,
      hiddenNodes,
      gaps,
      steps,
      hints: texts.hints,
      explanation: texts.explanation,
      correctChain: data.correctChain,
    }
    return result
  }, [def, locale])

  if (!def || !runtime) {
    return (
      <div className="min-h-screen bg-abyss">
        <PageHeader
          backLabel={locale === 'zh' ? '练习路线' : 'Practice route'}
          onBack={() => navigate('/')}
        />
        <main id="main-content" className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-amber-400/50 bg-amber-50 text-xl text-amber-700" aria-hidden="true">?</span>
          <h1 className="mt-5 text-xl font-bold text-slate-900">{locale === 'zh' ? '找不到这个练习' : 'This exercise could not be found'}</h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            {locale === 'zh' ? '练习链接可能已经失效。回到路线，选择一个可用的练习。' : 'This exercise link may have expired. Return to the route and choose an available exercise.'}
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

  const chapter = CHAPTERS.find((c) => c.id === def.meta.chapter)
  const chapterTitle = chapter ? chapter.title[locale] : def.meta.levelId
  const chapterLevels = getLevelsByChapter(def.meta.chapter)
  const currentIdx = chapterLevels.findIndex((l) => l.meta.levelId === def.meta.levelId)
  const next = chapterLevels[currentIdx + 1]

  const sharedProps = {
    chapterTitle,
    onHome: () => navigate('/'),
    nextLevelId: next?.meta.levelId,
    onNext: () => next && navigate(`/level/${next.meta.levelId}`),
    onReplay: () => {
      /* 引擎内部已重置状态，无需额外操作 */
    },
  }

  const engineKey = `${def.meta.levelId}-${locale}`

  const fallbackText: Record<string, string> = {
    courtroom: locale === 'zh' ? '正在准备证据检查…' : 'Preparing the evidence check…',
    scale: locale === 'zh' ? '正在准备范围检查…' : 'Preparing the range check…',
    defusal: locale === 'zh' ? '正在准备数据图表…' : 'Preparing the data chart…',
    tamer: locale === 'zh' ? '正在准备暂停练习…' : 'Preparing the pause exercise…',
  }
  const fallback = fallbackText[def.meta.engine] ?? 'Loading…'

  return (
    <div className="min-h-screen bg-abyss">
      {/* 顶栏：保留路线位置和语言切换，避免进入练习后迷路。 */}
      <PageHeader
        backLabel={locale === 'zh' ? '本章练习' : 'Chapter exercises'}
        onBack={() => navigate(`/chapter/${def.meta.chapter}`)}
        title={chapterTitle}
      />

      <main id="main-content" className="pt-5" aria-label={locale === 'zh' ? '练习内容' : 'Practice content'}>
        {def.meta.engine === 'courtroom' ? (
        <Suspense fallback={<LoadingFallback text={fallback} />}>
          <CourtroomEngine key={engineKey} level={runtime as CourtroomRuntimeLevel} {...sharedProps} />
        </Suspense>
      ) : def.meta.engine === 'scale' ? (
        <Suspense fallback={<LoadingFallback text={fallback} />}>
          <ScaleEngine key={engineKey} level={runtime as ScaleRuntimeLevel} {...sharedProps} />
        </Suspense>
      ) : def.meta.engine === 'defusal' ? (
        <Suspense fallback={<LoadingFallback text={fallback} />}>
          <DefusalEngine key={engineKey} level={runtime as DefusalRuntimeLevel} {...sharedProps} />
        </Suspense>
      ) : def.meta.engine === 'tamer' ? (
        <Suspense fallback={<LoadingFallback text={fallback} />}>
          <TamerEngine key={engineKey} level={runtime as TamerRuntimeLevel} {...sharedProps} />
        </Suspense>
      ) : (
        <XrayEngine key={engineKey} level={runtime as XrayRuntimeLevel} {...sharedProps} />
      )}
      </main>
    </div>
  )
}

function LoadingFallback({ text }: { text: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3 px-4 text-center text-sm text-slate-500" role="status" aria-live="polite">
      <span className="h-7 w-7 animate-spin rounded-full border-2 border-amber-200 border-t-amber-700" aria-hidden="true" />
      <span>{text}</span>
    </div>
  )
}
