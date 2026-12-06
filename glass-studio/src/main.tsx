import {
  Aperture, ArrowLeft, Bookmark, Download, Focus, Image, Layers3, Maximize, Orbit, Trash2,
} from 'lucide-react'
import { createElement as glassH, useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import {
  GlassActionButton, GlassBadge, GlassButton, GlassCard, GlassSlideToConfirm, GlassTabs,
} from './components/liquid-glass'
import { GlassSearch, type GlassSearchLayer } from './components/liquid-glass/glass-search'
import { sweepFrom, sweepPage } from './components/liquid-glass/glass-sweep'
import { GlassToaster, toast } from './components/liquid-glass/glass-toast'
import { CompositionGuide, ScenePager, SceneSettings, ShotActions, ViewMenu } from './StudioControls'
import {
  captionGradient, chooseScene, exportShot, exposure, initialFrame, isScene, ratios, readShots,
  sceneIds, scenes, storageKey, tones, type Frame, type SceneId, type Shot,
} from './studio'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'
import { Switch } from './components/liquid-glass/controls/Switch'
import { Checkbox } from './components/liquid-glass/controls/Checkbox'
import './studio.css'

type WorkspaceTab = 'scene' | 'saved'

const workspaceTabs = [
  { value: 'scene', label: '场景', icon: <Layers3 /> },
  { value: 'saved', label: '镜头', icon: <Bookmark /> },
] as const

const sweepColors = ['#064951', '#279f9a', '#96eedb', '#e9fff5']

function Stage({ frame, presenting, children }: { frame: Frame; presenting: boolean; children?: ReactNode }) {
  const scene = scenes[frame.scene]
  const ratio = ratios[frame.ratio]
  const style = {
    '--frame-ratio': ratio.width / ratio.height,
    '--scene-color': scene.color,
    '--scene-background': scene.background,
  } as CSSProperties

  return (
    <div className={`stage${presenting ? ' stage--presentation' : ''}`} style={style} aria-label="镜头预览">
      <div className="stage-art">
        <img className="stage-image" src={scene.src} alt={scene.alt} fetchPriority="high" />
        <div className="stage-overlay" style={{ backgroundColor: tones[frame.tone].overlay }} aria-hidden="true" />
        <div className="stage-overlay" style={{ backgroundColor: exposure(frame.brightness) }} aria-hidden="true" />
        {frame.caption && <div className="stage-overlay" style={{ backgroundImage: captionGradient }} aria-hidden="true" />}
        {!presenting && frame.grid && <div className="stage-overlay stage-grid" aria-hidden="true">
          <i /><i /><i /><i />
        </div>}
        {!presenting && frame.crosshair && <div className="stage-overlay stage-crosshair" aria-hidden="true"><i /><i /></div>}
      </div>
      {!presenting && <>
        <span className="preview-label"><Focus /> 实时预览</span>
        <GlassCard className="exposure-card" tint={.15} blur={1.6} aria-label={`画幅 ${ratio.label}，亮度 ${frame.brightness}%`}>
          <span><Aperture /> {ratio.label}</span>
          <strong>{frame.brightness}<small>%</small></strong>
          <span className="exposure-label">亮度</span>
        </GlassCard>
      </>}
      {frame.caption && <div className="stage-caption">
        <h2>{frame.title}</h2>
        <p>{scene.location}</p>
      </div>}
      {children}
    </div>
  )
}

function Filmstrip({ active, onScene }: { active: SceneId; onScene: (id: SceneId) => void }) {
  return (
    <div className="filmstrip" aria-label="底图库">
      {sceneIds.map((id) => {
        const scene = scenes[id]
        return <button key={id} type="button" aria-pressed={active === id} onClick={() => onScene(id)}>
          <img src={scene.src} alt="" loading="lazy" />
          <span>{scene.name}</span>
        </button>
      })}
    </div>
  )
}

function SavedShots({ shots, activeId, onLoad, onRemove, onClear }: {
  shots: Shot[]
  activeId: string | null
  onLoad: (id: string) => void
  onRemove: (id: string) => void
  onClear: () => void
}) {
  return (
    <div className="saved-shots">
      <p className="saved-count">{shots.length} 个镜头</p>
      {shots.length === 0 && <p className="saved-empty">保存当前构图，它就会出现在这里。</p>}
      <ul className="shot-list">
        {shots.map(({ id, frame }) => (
          <li key={id} className="shot-item" data-active={id === activeId}>
            <button className="load-shot" type="button" aria-pressed={id === activeId} onClick={() => onLoad(id)}>
              <img src={scenes[frame.scene].src} alt="" loading="lazy" />
              <span><strong>{frame.title}</strong><small>{scenes[frame.scene].name} · {frame.brightness}%</small></span>
            </button>
            <GlassButton size="sm" className="!w-8 !px-0" aria-label={`移除 ${frame.title}`} onClick={() => onRemove(id)}>
              <Trash2 />
            </GlassButton>
          </li>
        ))}
      </ul>
      <div className="clear-shots">
        <GlassSlideToConfirm
          size="sm" disabled={shots.length === 0} mirror={false}
          onConfirm={onClear} onConfirmError={() => toast.error('清空失败')}
          successLabel="已清空" resetAfter={800}
          fillClassName="bg-[#bd6a66] text-white"
        >滑动清空镜头</GlassSlideToConfirm>
      </div>
    </div>
  )
}

function GlassLab({ frame, onChange, onReset, onExport, onPresent }: { frame: Frame; onChange: (patch: Partial<Frame>) => void; onReset: () => void; onExport: () => Promise<void>; onPresent: () => void }) {

  const [material, setMaterial] = useState('clear')
  const [tint, setTint] = useState(18)
  const [blur, setBlur] = useState(1)
  const [refraction, setRefraction] = useState(37)
  const [live, setLive] = useState(false)
  const [pull, setPull] = useState(true)
  const [frost, setFrost] = useState(false)
  const scene = scenes[frame.scene]
  const h = glassH
  const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }
  const stack: CSSProperties = { display: 'grid', gap: 18, minWidth: 0 }
  return h('section', { 'aria-labelledby': 'glass-lab-title', style: { margin: '32px 0', ...stack } },
    h('div', null, h('h2', { id: 'glass-lab-title', style: { fontSize: 22, fontWeight: 650 } }, '玻璃实验台'),
      h('p', { style: { opacity: .72, marginTop: 6 } }, '在当前底图上调整真实折射、材质和交互；所有控制均可操作。')),
    h('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))', gap: 24, alignItems: 'start' } },
      h('div', { style: { ...stack, position: 'relative', isolation: 'isolate', borderRadius: 28, padding: 22, minHeight: 310, backgroundColor: scene.background } },
        h('img', { src: scene.src, alt: '', 'aria-hidden': true, style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit', zIndex: -1 } }),
        h(GlassCard, { material: material === 'tinted' ? 'tinted' : 'clear', tint: tint / 100, blur, live, className: material === 'tinted' ? 'bg-[#314b49] text-white' : '', style: { padding: 22 } },
          h('p', { style: { fontSize: 12, fontWeight: 600 } }, material === 'clear' ? 'CLEAR · 透明玻璃' : 'TINTED · 染色玻璃'),
          h('h3', { style: { fontSize: 26, fontWeight: 650, marginTop: 8 } }, frame.title),
          h('p', { style: { marginTop: 8 } }, '染色 ' + tint + '% · 模糊 ' + blur + ' px'),
          h('div', { style: { ...row, marginTop: 18 } },
            h(GlassButton, { material: material === 'tinted' ? 'tinted' : 'clear', className: material === 'tinted' ? 'bg-[#a5ede5] !text-[#102523]' : '', pull, tempo: 'quick', size: 'lg', onClick: onPresent }, '放映镜头'),
            h(GlassButton, { pull, size: 'sm', onClick: onReset }, '重置光效'))),
        h('div', { style: row },
          h(GlassButton, { size: 'sm', pull, 'aria-label': '降低亮度', onClick: () => onChange({ brightness: Math.max(0, frame.brightness - 10) }) }, '−10'),
          h(GlassButton, { size: 'md', pull, onClick: () => onChange({ brightness: Math.min(100, frame.brightness + 10) }) }, '+10'),
          h(GlassButton, { size: 'xl', pull, material: 'tinted', className: 'bg-[#a5ede5] !text-[#102523]', onClick: onExport }, '导出 JPG'))),
      h('div', { style: { ...stack, padding: '8px 4px' } },
        h(GlassTabs, { 'aria-label': '玻璃材质', options: [{value: 'clear', label: '透明'}, {value: 'tinted', label: '染色'}], value: material, onValueChange: setMaterial, size: 'lg', highlightClassName: 'bg-[#314b49]' }),
        h(RangeSlider, { label: '玻璃染色', value: tint, onChange: setTint, color: scene.color, theme: 'dark', size: 'sm' }),
        h(RangeSlider, { label: '模糊半径', value: blur, onChange: setBlur, min: 0, max: 16, step: 1, theme: 'dark', color: scene.color, size: 'md' }),
        h(RangeSlider, { label: '镜片折射强度', value: refraction, onChange: setRefraction, min: 0, max: 70, step: 1, refraction, restFrost: frost ? 1 : 0, color: scene.color, theme: 'dark', size: 'lg' }),
        h(RangeSlider, { label: '镜头亮度', value: frame.brightness, onChange: (brightness: number) => onChange({ brightness }), refraction, restFrost: frost ? 1 : 0, color: scene.color, theme: 'dark', size: 'xl' }),
        h(Switch, { label: '实时玻璃背景', description: '连续刷新卡片折射', checked: live, onChange: setLive, size: 'lg', theme: 'dark', color: scene.color }),
        h('div', { style: row },
          h(Checkbox, { label: '按钮拖拽回弹', shape: 'circle', checked: pull, onChange: setPull, size: 'md', theme: 'dark', color: scene.color }),
          h(Checkbox, { label: '镜片静止磨砂', checked: frost, onChange: setFrost, size: 'lg', theme: 'dark', color: scene.color })),
        h(GlassSlideToConfirm, { children: '滑动导出镜头', size: 'lg', fill: false, mirror: true, resetAfter: 1000, pendingLabel: '正在生成 JPG', successLabel: '已导出', errorLabel: '重试导出', onConfirm: async () => { await exportShot(frame); toast.success('JPG 已生成') }, onConfirmError: () => toast.error('导出失败') }))))

}

function App() {
  const [frame, setFrame] = useState<Frame>(initialFrame)
  const [shots, setShots] = useState<Shot[]>(readShots)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [tab, setTab] = useState<WorkspaceTab>('scene')
  const [presenting, setPresenting] = useState(false)
  const turning = useRef(false)
  const focusAfterTurn = useRef(false)

  const changeFrame = (part: Partial<Frame>) => setFrame((current) => ({ ...current, ...part }))

  const selectScene = useCallback((id: SceneId) => {
    setFrame((current) => current.scene === id ? current : chooseScene(current, id))
    setTab('scene')
    if (id !== frame.scene) setActiveId(null)
  }, [frame.scene])

  const stepScene = useCallback((step: -1 | 1) => {
    const index = (sceneIds.indexOf(frame.scene) + step + sceneIds.length) % sceneIds.length
    selectScene(sceneIds[index])
  }, [frame.scene, selectScene])

  const loadShot = (id: string) => {
    const shot = shots.find((item) => item.id === id)
    if (!shot) return
    setFrame(shot.frame)
    setActiveId(id)
    setTab('saved')
    toast.info('已载入镜头', { description: shot.frame.title })
  }

  const persistShots = (next: Shot[]) => {
    localStorage.setItem(storageKey, JSON.stringify(next))
    setShots(next)
  }

  const saveShot = () => {
    const stored = readShots()
    const existing = stored.find((shot) => shot.id === activeId)
    const id = existing?.id ?? crypto.randomUUID()
    persistShots([{ id, frame }, ...stored.filter((shot) => shot.id !== id)])
    setActiveId(id)
    toast.success('镜头已保存', { description: frame.title })
  }

  const removeShots = (id?: string) => {
    const stored = readShots()
    const removed = id === undefined ? stored : stored.filter((shot) => shot.id === id)
    if (!removed.length) return
    persistShots(id === undefined ? [] : stored.filter((shot) => shot.id !== id))
    toast.info(id === undefined ? '已清空镜头' : '已移除镜头', {
      action: {
        label: '撤销',
        onAction: () => {
          try {
            const updated = readShots()
            const currentIds = new Set(updated.map((shot) => shot.id))
            persistShots([...updated, ...removed.filter((shot) => !currentIds.has(shot.id))])
            toast.success('镜头已恢复')
          } catch {
            toast.error('恢复失败')
          }
        },
      },
    })
  }

  const runExport = async () => {
    try {
      await exportShot(frame)
      const { width, height } = ratios[frame.ratio]
      toast.success('JPG 已生成', { description: `${width} × ${height}` })
    } catch {
      toast.error('导出失败', { description: '请稍后重试。' })
    }
  }

  const resetLight = () => {
    const preset = scenes[frame.scene]
    changeFrame({ brightness: preset.brightness, tone: preset.tone })
    toast.info('已恢复底图的默认光效')
  }

  const changePresentation = useCallback((next: boolean) => {
    if (turning.current || next === presenting) return
    turning.current = true
    const change = () => {
      focusAfterTurn.current = true
      flushSync(() => setPresenting(next))
      turning.current = false
    }
    const trigger = document.getElementById(next ? 'enter-presentation' : 'exit-presentation')
    if (!trigger || !sweepPage({
      ...sweepFrom(trigger, 'center'),
      under: null,
      colors: sweepColors,
      tune: { gather: 180 },
      work: Promise.resolve(),
      change,
    })) change()
  }, [presenting])

  useEffect(() => {
    if (!focusAfterTurn.current) return
    focusAfterTurn.current = false
    document.getElementById(presenting ? 'exit-presentation' : 'enter-presentation')?.focus({ preventScroll: true })
  }, [presenting])

  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setShots(readShots())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return
      if (presenting && event.key === 'Escape') changePresentation(false)
      if (event.target instanceof Element
        && event.target.closest('input, textarea, select, [contenteditable], [role="dialog"], [role="menu"], [role="listbox"], [role="toolbar"]')) return
      if (event.key.toLowerCase() === 'f') changePresentation(!presenting)
      if (!presenting && event.key === '/') {
        event.preventDefault()
        document.querySelector<HTMLInputElement>('#studio-search input')?.focus()
      }
      if (presenting && event.key === 'ArrowLeft') stepScene(-1)
      if (presenting && event.key === 'ArrowRight') stepScene(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [changePresentation, presenting, stepScene])

  const scene = scenes[frame.scene]
  const stored = shots.find((shot) => shot.id === activeId)
  const frameKey = JSON.stringify(frame)
  const saved = stored !== undefined && JSON.stringify(stored.frame) === frameKey
  const searchLayers: GlassSearchLayer[] = [
    {
      value: 'scenes', label: '底图', icon: <Image />,
      items: sceneIds.map((id) => ({
        value: id, label: scenes[id].name, description: scenes[id].location, keywords: [...scenes[id].keywords],
      })),
    },
    {
      value: 'shots', label: '镜头', icon: <Bookmark />,
      items: shots.map(({ id, frame }) => ({ value: id, label: frame.title, description: scenes[frame.scene].name })),
    },
    {
      value: 'actions', label: '操作', icon: <Aperture />,
      items: [
        { value: 'present', label: '进入放映', keywords: ['全屏', '预览', 'preview'], icon: <Maximize /> },
        { value: 'export', label: '导出 JPG', keywords: ['下载', '图片', 'export'], icon: <Download /> },
      ],
    },
  ]

  return (
    <>
      {presenting ? (
        <main className="presentation" aria-label="镜头放映">
          <header className="presentation-header">
            <GlassButton id="exit-presentation" aria-keyshortcuts="Escape" icon={<ArrowLeft />} iconPosition="start" onClick={() => changePresentation(false)}>退出放映</GlassButton>
            <span>{frame.title}</span>
            <ScenePager onStep={stepScene} />
          </header>
          <Stage frame={frame} presenting />
          <p className="presentation-credit">照片 <a href={scene.credit} target="_blank" rel="noreferrer">{scene.photographer}</a></p>
        </main>
      ) : (
        <>
          <a className="skip-link" href="#studio">跳到工作台</a>
          <header className="site-top">
            <div className="studio-wrap top-inner">
              <a className="studio-brand" href="../index.html" aria-label="EpochTX 主页">
                <span className="brand-mark"><Orbit /></span>
                <span>EpochTX</span>
              </a>
              <span className="top-divider" aria-hidden="true" />
              <span className="top-section">实验室</span>
              <GlassButton asChild size="sm" className="tools-link">
                <a href="../tools.html">工具目录</a>
              </GlassButton>
            </div>
          </header>
          <main className="studio-wrap" id="studio">
            <div className="studio-intro">
              <div>
                <h1>流光工作台</h1>
                <p>调光、构图，把喜欢的风景留成一个镜头。</p>
              </div>
              <div id="studio-search" className="studio-search">
                <GlassSearch
                  label="搜索底图、镜头和操作" placeholder="搜索底图、镜头和操作" layers={searchLayers}
                  className="w-full" layersAfter={950} empty="没有匹配的结果"
                  onAction={(item, layer) => {
                    if (layer.value === 'scenes' && isScene(item.value)) selectScene(item.value)
                    if (layer.value === 'shots') loadShot(item.value)
                    if (item.value === 'present' && layer.value === 'actions') changePresentation(true)
                    if (item.value === 'export' && layer.value === 'actions') return runExport()
                  }}
                />
              </div>
            </div>

            <div className="workspace">
              <section className="preview" aria-label="取景与底图库">
                <Stage frame={frame} presenting={false}>
                  <div className="stage-toolbar">
                    <ScenePager onStep={stepScene} />
                    <div className="stage-toolbar-actions">
                      <ShotActions onReset={resetLight} onExport={runExport} />
                      <GlassButton id="enter-presentation" aria-keyshortcuts="F" tint={.14} icon={<Maximize />} iconPosition="start" onClick={() => changePresentation(true)}>放映</GlassButton>
                    </div>
                  </div>
                </Stage>
                <Filmstrip active={frame.scene} onScene={selectScene} />
              </section>
              <aside className="inspector" aria-labelledby="inspector-title">
                <div className="inspector-header">
                  <h2 id="inspector-title">镜头设置</h2>
                  <GlassBadge tint={.35} speed={.2} className={saved ? 'studio-badge studio-badge--saved' : 'studio-badge'}>{saved ? '已存' : '草稿'}</GlassBadge>
                  <ViewMenu frame={frame} onChange={changeFrame} onPresent={() => changePresentation(true)} />
                </div>
                <GlassTabs
                  aria-label="工作台面板" className="studio-tabs w-full" size="md"
                  options={workspaceTabs} value={tab} onValueChange={setTab}
                  highlightClassName="bg-[#314b49]"
                />
                <div className="inspector-content">
                  {tab === 'scene' ? (
                    <SceneSettings frame={frame} onChange={changeFrame} onScene={selectScene} />
                  ) : (
                    <SavedShots
                      shots={shots} activeId={activeId} onLoad={loadShot}
                      onRemove={(id) => {
                        try { removeShots(id) } catch { toast.error('移除失败') }
                      }}
                      onClear={() => removeShots()}
                    />
                  )}
                </div>
                <div className="inspector-footer">
                  <GlassActionButton
                    icon={<Bookmark />} material="tinted" size="lg" resetKey={frameKey} resetAfter={1450}
                    className="save-shot bg-[#a5ede5] !text-[#102523] data-[state=success]:bg-[#c4eaa7]"
                    pendingLabel="正在保存" successLabel="已保存" errorLabel="重试保存"
                    onAction={saveShot}
                    onActionError={() => toast.error('保存失败', { description: '请检查此浏览器是否允许本地存储。' })}
                  >保存镜头</GlassActionButton>
                  <p>镜头保存在当前浏览器</p>
                </div>
              </aside>
            </div>

            <GlassLab frame={frame} onChange={changeFrame} onReset={resetLight} onExport={runExport} onPresent={() => changePresentation(true)} />
            <CompositionGuide frame={frame} onChange={changeFrame} />
            <footer className="studio-footer">
              <p>底图摄影 <a href={scene.credit} target="_blank" rel="noreferrer">{scene.photographer}</a></p>
              <a href="https://liquidglass.onemorethink.dev/docs/" target="_blank" rel="noreferrer">Liquid Glass UI</a>
            </footer>
          </main>
        </>
      )}
      <GlassToaster side="bottom" align="end" maxVisible={3} title="工作台通知"
        aria-label="工作台通知" labels={{ less: '收起', clear: '清空' }} />
    </>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
