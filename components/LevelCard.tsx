import Link from 'next/link'
import { Level } from '@/types'
import DifficultyBadge from '@/components/DifficultyBadge'
import { getMetafieldValue } from '@/lib/cosmic'

interface LevelCardProps {
  level: Level
}

export default function LevelCard({ level }: LevelCardProps) {
  const thumbnail = level.metadata?.thumbnail
  const difficulty = getMetafieldValue(level.metadata?.difficulty)

  return (
    <Link
      href={`/levels/${level.slug}`}
      className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-cyan-400 transition"
    >
      <div className="relative">
        {thumbnail ? (
          <img
            src={`${thumbnail.imgix_url}?w=1000&h=600&fit=crop&auto=format,compress`}
            alt={level.title}
            width={500}
            height={300}
            className="w-full h-44 object-cover"
          />
        ) : (
          <div className="h-44 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center text-slate-500">
            No Image
          </div>
        )}
      </div>
      <div className="p-5 space-y-3">
        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300">
          {level.title}
        </h3>
        <DifficultyBadge difficulty={difficulty} />
      </div>
    </Link>
  )
}