'use client'

import { useEffect, useRef, useState } from 'react'
import { Level } from '@/types'
import GameHUD from '@/components/GameHUD'

interface GameCanvasProps {
  level: Level
  compact?: boolean
}

interface Obstacle {
  x: number
  width: number
  height: number
}

interface GameState {
  playerY: number
  velocity: number
  obstacles: Obstacle[]
  score: number
  best: number
}

export default function GameCanvas({ level, compact = false }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const animationRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number>(0)
  const [isRunning, setIsRunning] = useState(true)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(0)

  const speed = typeof level.metadata?.speed === 'number' ? level.metadata.speed : 6
  const gravity = typeof level.metadata?.gravity === 'number' ? level.metadata.gravity : 0.6
  const jumpStrength = typeof level.metadata?.jump_strength === 'number' ? level.metadata.jump_strength : 11
  const obstacleSpacing = typeof level.metadata?.obstacle_spacing === 'number' ? level.metadata.obstacle_spacing : 280

  const stateRef = useRef<GameState>({
    playerY: 0,
    velocity: 0,
    obstacles: [],
    score: 0,
    best: 0
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const width = canvas.width
    const height = canvas.height
    const ground = height - 40
    const playerSize = 28

    stateRef.current.playerY = ground - playerSize
    stateRef.current.velocity = 0
    stateRef.current.obstacles = []

    const addObstacle = () => {
      const lastObstacle = stateRef.current.obstacles[stateRef.current.obstacles.length - 1]
      const startX = lastObstacle ? lastObstacle.x + obstacleSpacing : width + 100
      stateRef.current.obstacles.push({
        x: startX,
        width: 24,
        height: 32 + Math.random() * 30
      })
    }

    for (let i = 0; i < 4; i += 1) {
      addObstacle()
    }

    const handleJump = () => {
      if (!isRunning) return
      if (stateRef.current.playerY >= ground - playerSize - 1) {
        stateRef.current.velocity = -jumpStrength
      }
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault()
        handleJump()
      }
    }

    const onPointerDown = () => {
      handleJump()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointerdown', onPointerDown)

    const draw = (timestamp: number) => {
      if (!isRunning) return
      const delta = timestamp - lastTimeRef.current
      lastTimeRef.current = timestamp

      stateRef.current.playerY += stateRef.current.velocity
      stateRef.current.velocity += gravity

      if (stateRef.current.playerY > ground - playerSize) {
        stateRef.current.playerY = ground - playerSize
        stateRef.current.velocity = 0
      }

      stateRef.current.obstacles = stateRef.current.obstacles.map((obstacle) => ({
        ...obstacle,
        x: obstacle.x - speed
      }))

      const firstObstacle = stateRef.current.obstacles[0]
      if (firstObstacle && firstObstacle.x + firstObstacle.width < 0) {
        stateRef.current.obstacles.shift()
        addObstacle()
        stateRef.current.score += 1
        setScore(stateRef.current.score)
        if (stateRef.current.score > stateRef.current.best) {
          stateRef.current.best = stateRef.current.score
          setBest(stateRef.current.best)
        }
      }

      const playerBox = {
        x: 80,
        y: stateRef.current.playerY,
        width: playerSize,
        height: playerSize
      }

      const collision = stateRef.current.obstacles.some((obstacle) => {
        return (
          playerBox.x < obstacle.x + obstacle.width &&
          playerBox.x + playerBox.width > obstacle.x &&
          playerBox.y < ground - obstacle.height + obstacle.height &&
          playerBox.y + playerBox.height > ground - obstacle.height
        )
      })

      if (collision) {
        setIsRunning(false)
      }

      context.clearRect(0, 0, width, height)

      context.fillStyle = '#0f172a'
      context.fillRect(0, 0, width, height)

      context.fillStyle = '#1e293b'
      context.fillRect(0, ground + 10, width, 30)

      context.fillStyle = '#38bdf8'
      context.fillRect(playerBox.x, playerBox.y, playerBox.width, playerBox.height)

      context.fillStyle = '#f97316'
      stateRef.current.obstacles.forEach((obstacle) => {
        context.fillRect(obstacle.x, ground - obstacle.height, obstacle.width, obstacle.height)
      })

      animationRef.current = requestAnimationFrame(draw)
    }

    animationRef.current = requestAnimationFrame(draw)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointerdown', onPointerDown)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [gravity, isRunning, jumpStrength, obstacleSpacing, speed])

  const handleRestart = () => {
    stateRef.current.score = 0
    setScore(0)
    setIsRunning(true)
    lastTimeRef.current = 0
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current)
    }
  }

  return (
    <div className="space-y-4">
      {!compact && (
        <GameHUD
          score={score}
          best={best}
          speed={speed}
          difficulty={level.metadata?.difficulty}
        />
      )}
      <canvas
        ref={canvasRef}
        width={900}
        height={compact ? 260 : 320}
        className="w-full rounded-xl border border-slate-800 bg-slate-900"
      />
      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
        <span>Press Space or tap to jump.</span>
        {!isRunning && (
          <button
            onClick={handleRestart}
            className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-4 py-2 rounded-lg transition"
          >
            Restart
          </button>
        )}
      </div>
    </div>
  )
}