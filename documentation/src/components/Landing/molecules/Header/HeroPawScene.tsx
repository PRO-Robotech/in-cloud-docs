import React, { useEffect, useRef } from 'react'

type Point = { x: number; y: number }
type Stop = [position: number, color: string]

const sceneWidth = 720
const sceneHeight = 600
const floatDuration = 7800
const waveDuration = 4650
const frameInterval = 1000 / 30
const center = { x: 360, y: 300 }
const logoScale = 1.17
const turn = Math.PI * 2
const violet = '#9776ff'
const cyan = '#77eaff'
const white = '#edecff'

// The central cloud and each of the four toes follow the contours in static/img/paws2.svg.
const pawPaths = [
  'M422.575,414.109c0,31.696-25.693,57.389-57.389,57.389H198.949 c-24.95,0-45.179-20.227-45.179-45.178c0-24.952,20.229-45.179,45.179-45.179c0.205,0,0.409,0.005,0.613,0.008 c3.547-21.412,22.148-37.74,44.565-37.74c2.433,0,4.822,0.195,7.15,0.565c10.791-22.656,33.897-38.315,60.663-38.315 c32.012,0,58.791,22.402,65.522,52.382C403.259,363.664,422.573,386.629,422.575,414.109z',
  'M332.89,294.586 c23.423,4.77,47.931-18.472,54.738-51.91c6.808-33.438-6.662-64.411-30.086-69.18c-23.423-4.769-47.931,18.473-54.738,51.91 C295.996,258.844,309.466,289.817,332.89,294.586z',
  'M254.064,294.585c23.424-4.769,36.894-35.741,30.086-69.18 c-6.808-33.438-31.315-56.679-54.739-51.91c-23.423,4.769-36.893,35.742-30.085,69.18 C206.133,276.113,230.64,299.354,254.064,294.585z',
  'M190.568,350.252c18.032-8.563,22.742-36.371,10.52-62.113 s-36.749-39.669-54.782-31.107c-18.032,8.563-22.742,36.371-10.52,62.113C148.009,344.886,172.535,358.814,190.568,350.252z',
  'M434.957,255.829c-18.935-6.324-41.603,10.46-50.63,37.489c-9.028,27.029-0.997,54.067,17.938,60.392 c18.934,6.324,41.602-10.461,50.63-37.489C461.922,289.191,453.891,262.153,434.957,255.829z',
]

const signal = (seed: number) => {
  const value = Math.sin(seed * 27.912 + 14.163) * 43758.5453
  return value - Math.floor(value)
}

const makeLogo = () => {
  const paw = new Path2D()
  pawPaths.forEach(path => paw.addPath(new Path2D(path)))

  const rows = Array.from({ length: 19 }, (_, row) =>
    Array.from({ length: 23 }, (__, col) => {
      const seed = row * 23 + col
      return {
        x: 108 + (col + (row % 2) * 0.5) * 16.5 + 6 * (signal(seed * 2) - 0.5),
        y: 164 + row * 17.5 + 7 * (signal(seed * 2 + 1) - 0.5),
      }
    }),
  )

  return { paw, rows }
}

const glow = (context: CanvasRenderingContext2D, { x, y }: Point, radius: number, stops: Stop[]) => {
  const light = context.createRadialGradient(x, y, 0, x, y, radius)
  stops.forEach(([position, color]) => light.addColorStop(position, color))
  context.fillStyle = light
  context.fillRect(x - radius, y - radius, radius * 2, radius * 2)
}

const pointLight = (
  context: CanvasRenderingContext2D,
  { x, y }: Point,
  radius: number,
  color: string,
  alpha: number,
) => {
  context.globalAlpha = alpha
  context.fillStyle = color
  context.beginPath()
  context.arc(x, y, radius, 0, turn)
  context.fill()
  context.globalAlpha = 1
}

const paintMesh = (context: CanvasRenderingContext2D, rows: Point[][]) => {
  const stroke = context.createLinearGradient(140, 154, 410, 476)
  stroke.addColorStop(0, 'rgba(162, 240, 255, .50)')
  stroke.addColorStop(0.61, 'rgba(175, 198, 255, .29)')
  stroke.addColorStop(1, 'rgba(195, 172, 255, .42)')
  context.lineWidth = 0.72
  context.strokeStyle = stroke
  context.beginPath()

  rows.forEach((row, rowIndex) => {
    row.forEach(({ x, y }, column) => {
      const neighbors = [
        row[column + 1],
        rows[rowIndex + 1]?.[column],
        rows[rowIndex + 1]?.[column + (rowIndex % 2 ? 1 : -1)],
      ]
      neighbors.forEach(neighbor => {
        if (neighbor) {
          context.moveTo(x, y)
          context.lineTo(neighbor.x, neighbor.y)
        }
      })
    })
  })
  context.stroke()

  rows.forEach((row, rowIndex) => {
    const hue = rowIndex < 7 ? cyan : violet
    row.forEach((point, column) => {
      const brightness = signal(rowIndex * row.length + column + 130)
      if (brightness > 0.28) {
        const color = brightness > 0.86 ? white : hue
        const alpha = 0.18 + brightness * 0.55
        pointLight(context, point, 0.6 + brightness * 1.03, color, alpha)
      }
    })
  })
}

const glints = [
  { x: 227, y: 189 },
  { x: 266, y: 273 },
  { x: 355, y: 208 },
  { x: 306, y: 270 },
  { x: 158, y: 277 },
  { x: 178, y: 334 },
  { x: 429, y: 276 },
  { x: 406, y: 333 },
  { x: 306, y: 322 },
  { x: 212, y: 389 },
  { x: 270, y: 428 },
  { x: 375, y: 452 },
  { x: 404, y: 400 },
]

const positionPaw = (context: CanvasRenderingContext2D) => {
  context.translate(center.x, center.y)
  context.scale(logoScale, logoScale)
  context.translate(-290, -320)
}

const paintPaw = (context: CanvasRenderingContext2D, logo: ReturnType<typeof makeLogo>, showMesh: boolean) => {
  const { paw, rows } = logo
  context.save()
  positionPaw(context)

  const rim = context.createLinearGradient(140, 160, 423, 463)
  rim.addColorStop(0, '#a2f5ff')
  rim.addColorStop(0.33, '#86c9ff')
  rim.addColorStop(0.67, '#b8aaff')
  rim.addColorStop(1, '#a898ff')

  context.save()
  context.translate(5, 10)
  context.fillStyle = 'rgba(24, 49, 133, .49)'
  context.fill(paw)
  context.strokeStyle = 'rgba(125, 113, 255, .48)'
  context.lineWidth = 1.25
  context.stroke(paw)
  context.restore()

  const glass = context.createLinearGradient(142, 164, 413, 482)
  glass.addColorStop(0, 'rgba(73, 176, 236, .72)')
  glass.addColorStop(0.42, 'rgba(39, 93, 197, .57)')
  glass.addColorStop(0.68, 'rgba(76, 80, 196, .56)')
  glass.addColorStop(1, 'rgba(109, 66, 228, .69)')
  context.fillStyle = glass
  context.fill(paw)

  context.save()
  context.clip(paw)
  const reflections = [
    { x: 224, y: 196, radius: 61 },
    { x: 352, y: 190, radius: 64 },
    { x: 148, y: 274, radius: 67 },
    { x: 428, y: 270, radius: 62 },
    { x: 288, y: 328, radius: 124 },
  ]
  reflections.forEach(({ x, y, radius }) => {
    glow(context, { x, y }, radius, [
      [0, 'rgba(112, 230, 255, .37)'],
      [0.42, 'rgba(90, 168, 255, .18)'],
      [1, 'rgba(81, 127, 244, 0)'],
    ])
  })
  if (showMesh) paintMesh(context, rows)

  glints.forEach((point, index) => {
    const hue = index < 9 ? cyan : violet
    const radius = 8.5 + 2 * signal(index + 41)
    glow(context, point, radius, [
      [0, `${hue}c0`],
      [1, `${hue}00`],
    ])
    pointLight(context, point, 1.55, white, 0.91)
  })
  context.restore()

  context.strokeStyle = rim
  context.lineWidth = 1.62
  context.shadowBlur = 12
  context.shadowColor = '#548bf8'
  context.stroke(paw)
  context.shadowBlur = 0
  context.restore()
}

const makeCanvas = () => {
  const canvas = document.createElement('canvas')
  canvas.width = sceneWidth
  canvas.height = sceneHeight
  const context = canvas.getContext('2d')
  return { canvas, context }
}

const waveAxis = { x: 0.62, y: 0.7846 }

const waveCoordinate = ({ x, y }: Point) => x * waveAxis.x + y * waveAxis.y

const swell = (distance: number, reach: number) => Math.exp(-((distance / reach) ** 2))

const paintActivation = (context: CanvasRenderingContext2D, logo: ReturnType<typeof makeLogo>, phase: number) => {
  const { paw, rows } = logo
  const crest = 238 + 430 * phase
  const amplitude = Math.sin(phase * Math.PI) ** 1.35
  const hue = 186 + phase * 87
  const lead = crest - 91
  const trail = crest + 91
  const veil = context.createLinearGradient(
    waveAxis.x * lead,
    waveAxis.y * lead,
    waveAxis.x * trail,
    waveAxis.y * trail,
  )
  veil.addColorStop(0, `hsla(${hue + 12}, 90%, 72%, 0)`)
  veil.addColorStop(0.27, `hsla(${hue + 9}, 92%, 74%, ${0.12 * amplitude})`)
  veil.addColorStop(0.5, `hsla(${hue}, 95%, 80%, ${0.37 * amplitude})`)
  veil.addColorStop(0.69, `hsla(${hue - 8}, 93%, 76%, ${0.15 * amplitude})`)
  veil.addColorStop(1, `hsla(${hue - 13}, 90%, 72%, 0)`)

  context.save()
  positionPaw(context)
  context.clip(paw)
  context.fillStyle = veil
  context.fillRect(100, 145, 385, 340)

  const warpedRows = rows.map(row =>
    row.map(point => {
      const distance = waveCoordinate(point) - crest
      const displacement = Math.sin(distance * 0.14) * swell(distance, 57) * amplitude * 2.45
      return { x: point.x - waveAxis.y * displacement, y: point.y + waveAxis.x * displacement }
    }),
  )
  paintMesh(context, warpedRows)

  warpedRows.forEach((row, rowIndex) => {
    row.forEach((point, column) => {
      const intensity = signal(rowIndex * row.length + column + 130)
      const wake = swell(waveCoordinate(point) - crest, 27) * amplitude
      if (intensity > 0.65 && wake > 0.15) {
        pointLight(context, point, 0.55 + wake * 1.08, `hsl(${hue} 96% 87%)`, wake * 0.75)
      }
    })
  })

  glints.forEach((point, index) => {
    const wake = swell(waveCoordinate(point) - crest - (index % 3) * 5, 28) * amplitude
    if (wake > 0.06) {
      glow(context, point, 8 + wake * 9, [
        [0, `hsla(${hue}, 96%, 83%, ${wake * 0.87})`],
        [0.42, `hsla(${hue}, 94%, 76%, ${wake * 0.35})`],
        [1, `hsla(${hue}, 94%, 76%, 0)`],
      ])
      pointLight(context, point, 1.45 + wake * 1.28, white, wake * 0.91)
    }
  })
  context.restore()
}

const makeScene = () => {
  const backdrop = makeCanvas()
  const paw = makeCanvas()
  const shell = makeCanvas()
  if (!backdrop.context || !paw.context || !shell.context) return undefined

  glow(backdrop.context, { x: 377, y: 315 }, 259, [
    [0, 'rgba(86, 54, 220, .27)'],
    [0.52, 'rgba(74, 37, 199, .17)'],
    [1, 'rgba(46, 22, 126, 0)'],
  ])
  glow(backdrop.context, { x: 331, y: 259 }, 205, [
    [0, 'rgba(52, 141, 241, .25)'],
    [0.56, 'rgba(30, 78, 201, .09)'],
    [1, 'rgba(18, 30, 138, 0)'],
  ])
  const logo = makeLogo()
  paintPaw(paw.context, logo, true)
  paintPaw(shell.context, logo, false)
  return { backdrop: backdrop.canvas, paw: paw.canvas, shell: shell.canvas, logo }
}

const paintScene = (
  context: CanvasRenderingContext2D,
  scene: NonNullable<ReturnType<typeof makeScene>>,
  width: number,
  height: number,
  elapsed: number | null,
) => {
  const zoom = Math.min(width / sceneWidth, height / sceneHeight)

  context.clearRect(0, 0, width, height)
  context.save()
  context.translate((width - sceneWidth * zoom) / 2, (height - sceneHeight * zoom) / 2)
  context.scale(zoom, zoom)
  context.drawImage(scene.backdrop, 0, 0)

  if (elapsed === null) {
    context.drawImage(scene.paw, 0, 0)
  } else {
    const floatPhase = (elapsed / floatDuration) * turn
    context.translate(Math.sin(floatPhase / 1.18) * 2.5, -Math.sin(floatPhase) * 9)
    context.drawImage(scene.shell, 0, 0)
    paintActivation(context, scene.logo, (elapsed % waveDuration) / waveDuration)
  }
  context.restore()
}

export const HeroPawScene = ({ className, paused }: { className: string; paused: boolean }): React.JSX.Element => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  const updatePlaybackRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    pausedRef.current = paused
    updatePlaybackRef.current?.()
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const scene = makeScene()
    if (!canvas || !context || !scene) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame = 0
    let width = 0
    let height = 0
    let elapsed = 0
    let lastPaint: number | undefined

    const render = () => {
      if (width > 0 && height > 0) {
        paintScene(context, scene, width, height, reducedMotion.matches ? null : elapsed)
      }
    }

    const canAnimate = () => visible && !document.hidden && !reducedMotion.matches && !pausedRef.current

    const tick = (now: number) => {
      frame = 0
      if (!canAnimate()) return

      lastPaint ??= now
      const interval = now - lastPaint
      if (interval >= frameInterval - 1) {
        elapsed += Math.min(interval, 100)
        lastPaint = now
        render()
      }
      frame = window.requestAnimationFrame(tick)
    }

    const updatePlayback = () => {
      if (canAnimate()) {
        if (!frame) frame = window.requestAnimationFrame(tick)
        return
      }
      window.cancelAnimationFrame(frame)
      frame = 0
      lastPaint = undefined
    }

    const updateMotionPreference = () => {
      updatePlayback()
      render()
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const density = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * density)
      canvas.height = Math.round(height * density)
      context.setTransform(density, 0, 0, density, 0, 0)
      render()
    }

    const sizeObserver = new ResizeObserver(resize)
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updatePlayback()
    })

    updatePlaybackRef.current = updatePlayback
    resize()
    sizeObserver.observe(canvas)
    visibilityObserver.observe(canvas)
    reducedMotion.addEventListener('change', updateMotionPreference)
    document.addEventListener('visibilitychange', updatePlayback)
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(frame)
      updatePlaybackRef.current = null
      sizeObserver.disconnect()
      visibilityObserver.disconnect()
      reducedMotion.removeEventListener('change', updateMotionPreference)
      document.removeEventListener('visibilitychange', updatePlayback)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas aria-hidden="true" className={className} ref={canvasRef} />
}
