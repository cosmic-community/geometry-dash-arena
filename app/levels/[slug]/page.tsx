// app/levels/[slug]/page.tsx
import { notFound } from 'next/navigation'
import { getLevelBySlug, getMetafieldValue } from '@/lib/cosmic'
import GameCanvas from '@/components/GameCanvas'
import DifficultyBadge from '@/components/DifficultyBadge'

export default async function LevelDetailPage({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const level = await getLevelBySlug(slug)

  if (!level) {
    notFound()
  }

  const difficulty = getMetafieldValue(level.metadata?.difficulty)

  return (
    <div className="px-6 py-10 md:px-10 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{level.title}</h1>
          <p className="text-slate-400 mt-2">{level.metadata?.description || 'Dash through the grid and survive.'}</p>
        </div>
        <DifficultyBadge difficulty={difficulty} />
      </div>

      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-2xl p-6">
        <GameCanvas level={level} />
      </div>
    </div>
  )
}