import { getMetafieldValue } from '@/lib/cosmic'

interface GameHUDProps {
  score: number
  best: number
  speed: number
  difficulty?: unknown
}

export default function GameHUD({ score, best, speed, difficulty }: GameHUDProps) {
  return (
    <div className="flex flex-wrap gap-4 text-sm text-slate-300">
      <div className="bg-slate-800 px-3 py-2 rounded-lg">
        Score: <span className="text-white font-semibold">{score}</span>
      </div>
      <div className="bg-slate-800 px-3 py-2 rounded-lg">
        Best: <span className="text-white font-semibold">{best}</span>
      </div>
      <div className="bg-slate-800 px-3 py-2 rounded-lg">
        Speed: <span className="text-white font-semibold">{speed}</span>
      </div>
      <div className="bg-slate-800 px-3 py-2 rounded-lg">
        Difficulty:{' '}
        <span className="text-white font-semibold">
          {getMetafieldValue(difficulty) || 'Normal'}
        </span>
      </div>
    </div>
  )
}