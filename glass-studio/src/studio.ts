import coast from './scenes/coast.webp'
import dusk from './scenes/dusk.webp'
import forest from './scenes/forest.webp'

export const sceneIds = ['coast', 'dusk', 'forest'] as const
export type SceneId = typeof sceneIds[number]
export type Tone = 'natural' | 'cool' | 'warm'
export type Ratio = 'wide' | 'square'

export type Frame = {
  scene: SceneId
  title: string
  brightness: number
  tone: Tone
  ratio: Ratio
  grid: boolean
  crosshair: boolean
  caption: boolean
}

export type Shot = { id: string; frame: Frame }
export const storageKey = 'epochtx-glass-studio-shots-v1'

export const scenes = {
  coast: {
    name: '潮汐海岸',
    location: 'BIG SUR · CALIFORNIA',
    src: coast,
    alt: '白色浪花在加州大苏尔的礁石之间翻涌',
    photographer: 'Rodrigo Kammer',
    credit: 'https://unsplash.com/photos/tw3kRlSKmHs',
    color: '#95ede5',
    background: '#244742',
    brightness: 50,
    tone: 'natural',
    keywords: ['海浪', '礁石', '海边', '加州', 'coast', 'ocean'],
    tip: '海浪和礁石之间的反差很强。保留中等亮度，让浪花的边缘清楚地穿过玻璃。',
  },
  dusk: {
    name: '雪峰暮色',
    location: 'RAKAPOSHI · PAKISTAN',
    src: dusk,
    alt: '金橙色暮云下的拉卡波希雪山',
    photographer: 'The Hunzai Lad',
    credit: 'https://unsplash.com/photos/CBzNmAhOvVE',
    color: '#ffd1a5',
    background: '#652f28',
    brightness: 46,
    tone: 'warm',
    keywords: ['雪山', '日落', '晚霞', '山峰', 'dusk', 'mountains'],
    tip: '用暖调和稍低的亮度保留云层的层次。试试方形裁切，把注意力收回雪峰。',
  },
  forest: {
    name: '松林薄雾',
    location: 'MISTY PINES',
    src: forest,
    alt: '浅雾沿着山坡上的针叶林铺开',
    photographer: 'Oleksii Rozanov',
    credit: 'https://unsplash.com/photos/_bN1UXyRSj0',
    color: '#c5e3a9',
    background: '#344948',
    brightness: 56,
    tone: 'cool',
    keywords: ['森林', '松树', '迷雾', 'forest', 'pine', 'fog'],
    tip: '略微提亮雾气，用冷调拉开雾面和树影。预览时关闭三分网格，看看层层树梢的轮廓。',
  },
} as const satisfies Record<SceneId, {
  name: string; location: string; src: string; alt: string; photographer: string; credit: string;
  color: string; background: string; brightness: number; tone: Tone; keywords: readonly string[]; tip: string;
}>

export const tones = {
  natural: { name: '原色', swatch: '#dbe8de', overlay: 'transparent' },
  cool: { name: '冷调', swatch: '#91c5f5', overlay: 'rgba(72, 147, 222, .18)' },
  warm: { name: '暖调', swatch: '#f5be90', overlay: 'rgba(239, 123, 52, .17)' },
} as const

export const ratios = {
  wide: { label: '16:10', width: 1600, height: 1000 },
  square: { label: '1:1', width: 1600, height: 1600 },
} as const

export function chooseScene(frame: Frame, scene: SceneId): Frame {
  const preset = scenes[scene]
  return { ...frame, scene, title: preset.name, brightness: preset.brightness, tone: preset.tone }
}

export const initialFrame: Frame = {
  scene: 'coast',
  title: scenes.coast.name,
  brightness: scenes.coast.brightness,
  tone: scenes.coast.tone,
  ratio: 'wide',
  grid: true,
  crosshair: false,
  caption: true,
}

export function isScene(value: string): value is SceneId {
  return sceneIds.some((id) => id === value)
}

export function readShots(): Shot[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter((item): item is Shot => {
      const frame = item?.frame
      return typeof item?.id === 'string'
        && typeof frame?.scene === 'string' && isScene(frame.scene)
        && typeof frame.title === 'string' && frame.title.trim().length > 0 && frame.title.length <= 24
        && typeof frame.brightness === 'number' && frame.brightness >= 0 && frame.brightness <= 100
        && Object.hasOwn(tones, frame.tone) && Object.hasOwn(ratios, frame.ratio)
        && typeof frame.grid === 'boolean' && typeof frame.crosshair === 'boolean' && typeof frame.caption === 'boolean'
    })
  } catch {
    return []
  }
}

export function exposure(brightness: number) {
  const amount = (brightness - 50) / 50
  return amount < 0 ? `rgba(3, 11, 18, ${-amount * .67})` : `rgba(228, 246, 255, ${amount * .38})`
}

export const captionGradient = 'linear-gradient(0deg, rgba(5, 15, 19, .74), rgba(5, 15, 19, .24) 44%, transparent 70%)'

export async function exportShot(frame: Frame) {
  const scene = scenes[frame.scene]
  const photo = new Image()
  photo.src = scene.src
  await photo.decode()

  const { width, height } = ratios[frame.ratio]
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) throw new Error('Canvas unavailable')

  const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight)
  const imageWidth = photo.naturalWidth * scale
  const imageHeight = photo.naturalHeight * scale
  context.drawImage(photo, (width - imageWidth) / 2, (height - imageHeight) / 2, imageWidth, imageHeight)

  for (const overlay of [tones[frame.tone].overlay, exposure(frame.brightness)]) {
    context.fillStyle = overlay
    context.fillRect(0, 0, width, height)
  }

  if (frame.caption) {
    const shade = context.createLinearGradient(0, height, 0, 0)
    shade.addColorStop(0, 'rgba(5, 15, 19, .74)')
    shade.addColorStop(.44, 'rgba(5, 15, 19, .24)')
    shade.addColorStop(.7, 'transparent')
    context.fillStyle = shade
    context.fillRect(0, 0, width, height)
    context.fillStyle = '#fff'
    context.font = '700 120px system-ui, sans-serif'
    context.fillText(frame.title, 80, height - 124, width - 160)
    context.font = '600 26px system-ui, sans-serif'
    context.fillStyle = scene.color
    context.fillText(scene.location, 84, height - 69, width - 160)
  }

  const file = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob)
      else reject(new Error('Image export failed'))
    }, 'image/jpeg', .93)
  })
  const url = URL.createObjectURL(file)
  const link = document.createElement('a')
  link.href = url
  const filename = frame.title.replace(/[<>:"/\\|?*\u0000-\u001f]/g, '_')
  link.download = `${filename}.jpg`
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 30_000)
}
