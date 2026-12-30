import { useEffect, useRef } from 'react'

const GLYPHS = ['0', '1', '{', '}', ';', '<', '>', '/', '*', '+', 'A', 'C', 'O', 'N', '#', '$']

export function AlgorithmCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = 0
    let height = 0
    let columns = 0
    let drops: number[] = []
    let speeds: number[] = []
    const fontSize = 14
    const colWidth = 26

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      columns = Math.max(8, Math.floor(width / colWidth))
      drops = Array.from({ length: columns }, () => Math.random() * -40)
      speeds = Array.from({ length: columns }, () => 0.14 + Math.random() * 0.22)
    }

    resize()
    window.addEventListener('resize', resize)

    let lastTime = 0
    const render = (time: number) => {
      if (time - lastTime > 48) {
        lastTime = time
        // Fade trail cleanly to pure black
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
        ctx.fillRect(0, 0, width, height)

        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`

        for (let i = 0; i < columns; i++) {
          const x = i * colWidth + 6
          const y = drops[i] * fontSize

          if (y > 0 && y < height + fontSize) {
            const ch = GLYPHS[(Math.floor(drops[i] * 7 + i * 13) & 15) % GLYPHS.length]
            const isLead = i % 5 === 0
            ctx.fillStyle = isLead ? 'rgba(34, 197, 94, 0.22)' : 'rgba(255, 255, 255, 0.09)'
            ctx.fillText(ch, x, y)
          }

          drops[i] += speeds[i]
          if (y > height && Math.random() > 0.96) {
            drops[i] = Math.random() * -16
          }
        }
      }

      animationId = requestAnimationFrame(render)
    }

    animationId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="algorithm-canvas" aria-hidden="true" />
}
