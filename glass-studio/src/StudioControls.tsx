import { Field, FieldLabel } from '@ui-sdk/react/field'
import {
  Aperture, ChevronLeft, ChevronRight, Download, Ellipsis, Grid3X3, Image,
  Maximize, Palette, Pencil, RotateCcw, SlidersHorizontal, Sun,
} from 'lucide-react'
import { useState } from 'react'
import {
  GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator,
} from './components/liquid-glass'
import {
  GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger,
} from './components/liquid-glass/glass-accordion'
import {
  GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter,
  GlassDialogTitle, GlassDialogTrigger,
} from './components/liquid-glass/glass-dialog'
import {
  GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger,
} from './components/liquid-glass/glass-dropdown-menu'
import { GlassInput, GlassInputError } from './components/liquid-glass/glass-input'
import {
  GlassMenu, GlassMenuCheckboxItem, GlassMenuContent, GlassMenuGroup, GlassMenuItem, GlassMenuLabel,
  GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuSeparator, GlassMenuShortcut, GlassMenuTrigger,
} from './components/liquid-glass/glass-menu'
import {
  GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger,
} from './components/liquid-glass/glass-popover'
import { GlassSelect } from './components/liquid-glass/glass-select'
import { RangeSlider } from './components/liquid-glass/controls/RangeSlider'
import { Switch } from './components/liquid-glass/controls/Switch'
import { Checkbox } from './components/liquid-glass/controls/Checkbox'
import { isScene, sceneIds, scenes, tones, type Frame, type SceneId } from './studio'

export function ScenePager({ onStep }: { onStep: (step: -1 | 1) => void }) {
  return (
    <GlassButtonGroup aria-label="切换底图" material="clear" className="scene-pager">
      <GlassButtonGroupItem aria-label="上一张底图" onClick={() => onStep(-1)}><ChevronLeft /></GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem aria-label="下一张底图" onClick={() => onStep(1)}><ChevronRight /></GlassButtonGroupItem>
    </GlassButtonGroup>
  )
}

export function ShotActions({ onReset, onExport }: { onReset: () => void; onExport: () => void }) {
  return (
    <GlassDropdownMenu>
      <GlassDropdownMenuTrigger aria-label="镜头操作" className="!w-10 !px-0"><Ellipsis /></GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent align="end">
        <GlassDropdownMenuItem onSelect={onExport}><Download /> 导出 JPG</GlassDropdownMenuItem>
        <GlassDropdownMenuItem onSelect={onReset}><RotateCcw /> 重置光效</GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  )
}

export function ViewMenu({
  frame, onChange, onPresent,
}: { frame: Frame; onChange: (patch: Partial<Frame>) => void; onPresent: () => void }) {
  return (
    <GlassMenu>
      <GlassMenuTrigger className="!px-3.5"><SlidersHorizontal /> 视图</GlassMenuTrigger>
      <GlassMenuContent align="end">
        <GlassMenuGroup>
          <GlassMenuLabel>画幅</GlassMenuLabel>
          <GlassMenuRadioGroup value={frame.ratio} onValueChange={(ratio) => {
            if (ratio === 'wide' || ratio === 'square') onChange({ ratio })
          }}>
            <GlassMenuRadioItem value="wide">宽幅 16:10</GlassMenuRadioItem>
            <GlassMenuRadioItem value="square">方形 1:1</GlassMenuRadioItem>
          </GlassMenuRadioGroup>
        </GlassMenuGroup>
        <GlassMenuSeparator />
        <GlassMenuGroup>
          <GlassMenuLabel>画面叠加</GlassMenuLabel>
          <GlassMenuCheckboxItem value="grid" checked={frame.grid} onCheckedChange={(grid) => onChange({ grid })}>三分网格</GlassMenuCheckboxItem>
          <GlassMenuCheckboxItem value="crosshair" checked={frame.crosshair} onCheckedChange={(crosshair) => onChange({ crosshair })}>中心参考线</GlassMenuCheckboxItem>
        </GlassMenuGroup>
        <GlassMenuSeparator />
        <GlassMenuItem onSelect={onPresent}>
          <Maximize className="size-4" /> 进入放映 <GlassMenuShortcut>F</GlassMenuShortcut>
        </GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  )
}

function RenameDialog({ title, onRename }: { title: string; onRename: (name: string) => void }) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(title)

  return (
    <GlassDialog open={open} onOpenChange={(next) => {
      if (next) setValue(title)
      setOpen(next)
    }}>
      <GlassDialogTrigger className="!px-3.5" icon={<Pencil />} iconPosition="start">命名</GlassDialogTrigger>
      <GlassDialogContent className="studio-dialog">
        <GlassDialogTitle>命名镜头</GlassDialogTitle>
        <GlassDialogDescription>这个名称会显示在镜头列表和开启标题的照片上。</GlassDialogDescription>
        <form className="rename-form" onSubmit={(event) => {
          event.preventDefault()
          if (!value.trim()) return
          onRename(value.trim())
          setOpen(false)
        }}>
          <Field name="title">
            <FieldLabel className="sr-only">镜头名称</FieldLabel>
            <GlassInput
              size="lg" className="w-full" value={value} onValueChange={setValue}
              required maxLength={24} pattern={'.*\\S.*'} autoComplete="off"
              clearLabel="清空镜头名称" placeholder="输入镜头名称"
            />
            <GlassInputError match="valueMissing">请输入镜头名称。</GlassInputError>
            <GlassInputError match="patternMismatch">名称至少要有一个可见字符。</GlassInputError>
          </Field>
          <GlassDialogFooter>
            <GlassDialogClose>取消</GlassDialogClose>
            <GlassButton type="submit" material="tinted" className="bg-[#a5ede5] !text-[#102523]">应用名称</GlassButton>
          </GlassDialogFooter>
        </form>
      </GlassDialogContent>
    </GlassDialog>
  )
}

const sceneOptions = sceneIds.map((id) => ({ value: id, label: scenes[id].name }))
const toneOptions = ['natural', 'cool', 'warm'] as const

export function SceneSettings({
  frame, onChange, onScene,
}: { frame: Frame; onChange: (patch: Partial<Frame>) => void; onScene: (id: SceneId) => void }) {
  return (
    <div className="scene-settings">
      <GlassSelect
        label="场景底图"
        options={sceneOptions}
        value={frame.scene}
        onValueChange={(value) => { if (value && isScene(value)) onScene(value) }}
        className="!w-full"
      />
      <div className="brightness-setting">
        <RangeSlider
          label="画面亮度" value={frame.brightness} onChange={(brightness) => onChange({ brightness })}
          min={0} max={100} step={1} startIcon="moon" endIcon="sun" color={scenes[frame.scene].color} theme="dark"
        />
      </div>
      <div className="overlay-settings">
        <div className="switch-row">
          <Switch label="三分网格" labelSide="left" checked={frame.grid} onChange={(grid) => onChange({ grid })} size="sm" color="#58bdb2" theme="dark" />
        </div>
        <div className="checkbox-row">
          <Checkbox label="照片标题" checked={frame.caption} onChange={(caption) => onChange({ caption })} size="sm" color="#58bdb2" theme="dark" />
          <Checkbox label="中心参考线" checked={frame.crosshair} onChange={(crosshair) => onChange({ crosshair })} size="sm" color="#58bdb2" theme="dark" />
        </div>
      </div>
      <div className="settings-actions">
        <GlassPopover>
          <GlassPopoverTrigger className="!px-3.5"><Palette /> 光色 · {tones[frame.tone].name}</GlassPopoverTrigger>
          <GlassPopoverContent align="start" className="!w-44">
            <GlassPopoverTitle>选择光色</GlassPopoverTitle>
            <div className="tone-options">
              {toneOptions.map((tone) => (
                <GlassPopoverClose key={tone} className="!justify-start" onClick={() => onChange({ tone })}>
                  <span className="tone-swatch" aria-hidden="true" style={{ backgroundColor: tones[tone].swatch }} />
                  {tones[tone].name}
                  {frame.tone === tone && <span className="tone-selected">已选</span>}
                </GlassPopoverClose>
              ))}
            </div>
          </GlassPopoverContent>
        </GlassPopover>
        <RenameDialog title={frame.title} onRename={(title) => onChange({ title })} />
      </div>
    </div>
  )
}

export function CompositionGuide({ frame, onChange }: { frame: Frame; onChange: (patch: Partial<Frame>) => void }) {
  const preset = scenes[frame.scene]
  return (
    <section className="guide" aria-labelledby="guide-title">
      <div className="guide-intro">
        <h2 id="guide-title"><Aperture /> 构图手记</h2>
        <p>调出想要的画面，再决定如何留下它。</p>
      </div>
      <GlassAccordion variant="tiles" className="guide-items">
        <GlassAccordionItem value="light">
          <GlassAccordionTrigger><span className="guide-question"><Sun /> 怎样保留光线层次？</span></GlassAccordionTrigger>
          <GlassAccordionContent>
            <p>{preset.tip}</p>
            <GlassButton size="sm" onClick={() => onChange({ brightness: preset.brightness, tone: preset.tone })}>应用底图的建议光效</GlassButton>
          </GlassAccordionContent>
        </GlassAccordionItem>
        <GlassAccordionItem value="grid">
          <GlassAccordionTrigger><span className="guide-question"><Grid3X3 /> 怎样用参考线构图？</span></GlassAccordionTrigger>
          <GlassAccordionContent>
            <p>把海面、山脊或雾线放在两条横线附近，再用中心线检查画面的视觉重心。放映和导出时会隐藏辅助线。</p>
            <GlassButton size="sm" onClick={() => onChange({ grid: true, crosshair: true })}>显示全部参考线</GlassButton>
          </GlassAccordionContent>
        </GlassAccordionItem>
        <GlassAccordionItem value="image">
          <GlassAccordionTrigger><span className="guide-question"><Image /> 保存和导出有什么区别？</span></GlassAccordionTrigger>
          <GlassAccordionContent>
            <p>保存会把当前构图留在这个浏览器的「镜头」里，随时可以继续编辑。在预览的「镜头操作」可以下载当前画面为 JPG。</p>
          </GlassAccordionContent>
        </GlassAccordionItem>
      </GlassAccordion>
    </section>
  )
}
