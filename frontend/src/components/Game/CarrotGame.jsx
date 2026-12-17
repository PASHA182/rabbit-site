import { useEffect, useRef, useState } from 'react'
import './CarrotGame.css'

const WIDTH = 480
const HEIGHT = 320
const ROUND_SECONDS = 30
const PLAYER_Y = HEIGHT - 34

export default function CarrotGame() {
  const canvasRef = useRef(null)
  const playerXRef = useRef(WIDTH / 2)
  const keysRef = useRef({ left: false, right: false })
  const scoreRef = useRef(0)
  const [status, setStatus] = useState('idle')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    let frameId = 0
    let lastTimestamp = 0

    function drawBackground() {
      context.fillStyle = '#08152e'
      context.fillRect(0, 0, WIDTH, HEIGHT)
      context.strokeStyle = 'rgba(86, 230, 255, 0.07)'
      context.lineWidth = 1
      for (let x = 0; x <= WIDTH; x += 32) {
        context.beginPath()
        context.moveTo(x, 0)
        context.lineTo(x, HEIGHT)
        context.stroke()
      }
      for (let y = 0; y <= HEIGHT; y += 32) {
        context.beginPath()
        context.moveTo(0, y)
        context.lineTo(WIDTH, y)
        context.stroke()
      }
    }

    function drawPlayer() {
      context.font = '42px serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText('🐰', playerXRef.current, PLAYER_Y)
    }

    function drawCarrots(carrots) {
      context.font = '26px serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      carrots.forEach((carrot) => context.fillText('🥕', carrot.x, carrot.y))
    }

    function drawEnding() {
      context.fillStyle = 'rgba(4, 10, 26, 0.78)'
      context.fillRect(0, 0, WIDTH, HEIGHT)
    }

    drawBackground()
    drawPlayer()
    if (status === 'over') drawEnding()

    if (status !== 'running') return undefined

    const game = { carrots: [], score: 0, elapsed: 0, spawnTimer: 0 }
    scoreRef.current = 0
    keysRef.current = { left: false, right: false }
    setScore(0)
    setTimeLeft(ROUND_SECONDS)

    function moveToPointer(event) {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width) return
      const x = ((event.clientX - rect.left) / rect.width) * WIDTH
      playerXRef.current = Math.max(24, Math.min(WIDTH - 24, x))
    }

    function onPointerMove(event) {
      // Пальцем ведём по канвасу без прокрутки страницы.
      event.preventDefault()
      moveToPointer(event)
    }

    function onPointerDown(event) {
      event.preventDefault()
      if (canvas.setPointerCapture) canvas.setPointerCapture(event.pointerId)
      moveToPointer(event)
    }

    function onKeyDown(event) {
      if (event.key === 'ArrowLeft') {
        keysRef.current.left = true
        event.preventDefault()
      }
      if (event.key === 'ArrowRight') {
        keysRef.current.right = true
        event.preventDefault()
      }
    }

    function onKeyUp(event) {
      if (event.key === 'ArrowLeft') keysRef.current.left = false
      if (event.key === 'ArrowRight') keysRef.current.right = false
    }

    canvas.addEventListener('pointermove', onPointerMove, { passive: false })
    canvas.addEventListener('pointerdown', onPointerDown, { passive: false })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    function frame(timestamp) {
      if (!lastTimestamp) lastTimestamp = timestamp
      const delta = Math.min((timestamp - lastTimestamp) / 1000, 0.05)
      lastTimestamp = timestamp
      game.elapsed += delta

      const direction = Number(keysRef.current.right) - Number(keysRef.current.left)
      if (direction) {
        playerXRef.current = Math.max(
          24,
          Math.min(WIDTH - 24, playerXRef.current + direction * 240 * delta),
        )
      }

      game.spawnTimer += delta
      if (game.spawnTimer >= 0.55) {
        game.spawnTimer = 0
        game.carrots.push({
          x: 22 + Math.random() * (WIDTH - 44),
          y: -18,
          speed: 85 + Math.random() * 90,
        })
      }

      drawBackground()
      context.font = '26px serif'
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      game.carrots = game.carrots.filter((carrot) => {
        carrot.y += carrot.speed * delta
        if (Math.abs(carrot.x - playerXRef.current) < 32 && Math.abs(carrot.y - PLAYER_Y) < 30) {
          game.score += 1
          scoreRef.current = game.score
          setScore(game.score)
          return false
        }
        return carrot.y < HEIGHT + 20
      })
      drawCarrots(game.carrots)
      drawPlayer()

      const remaining = Math.max(0, ROUND_SECONDS - game.elapsed)
      const rounded = Math.ceil(remaining)
      setTimeLeft((current) => (current === rounded ? current : rounded))

      if (remaining <= 0) {
        setStatus('over')
        drawEnding()
        return
      }
      frameId = requestAnimationFrame(frame)
    }

    frameId = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(frameId)
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [status])

  const buttonLabel = status === 'idle' ? 'Старт' : status === 'running' ? 'Перезапустить' : 'Ещё раз'

  return (
    <div className="carrot-game glass-card">
      <div className="carrot-game-stage">
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-label="Игра: лови морковки" />
        {status === 'over' && (
          <div className="carrot-game-overlay" aria-hidden="true">
            <span>Игра окончена</span>
          </div>
        )}
      </div>

      <div className="carrot-game-bar">
        <span className="carrot-game-stat">Очки: <strong>{score}</strong></span>
        <span className="carrot-game-stat">Время: <strong>{timeLeft} с</strong></span>
        <button className="neon-button" type="button" onClick={() => setStatus('running')}>
          {buttonLabel}
        </button>
      </div>

      <p className="carrot-game-hint">Мышь, стрелки ← → или палец на экране.</p>
    </div>
  )
}
