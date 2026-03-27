import { Level } from '@/types'
import LevelCard from '@/components/LevelCard'

interface LevelListProps {
  levels: Level[]
}

export default function LevelList({ levels }: LevelListProps) {
  if (!levels || levels.length === 0) {
    return (
      <div className="text-slate-400">
        No levels available yet. Add some in Cosmic.
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {levels.map((level) => (
        <LevelCard key={level.id} level={level} />
      ))}
    </div>
  )
}