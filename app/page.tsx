import Link from 'next/link'
import { getLevels } from '@/lib/cosmic'
import LevelList from '@/components/LevelList'
import GameCanvas from '@/components/GameCanvas'

export default async function HomePage() {
  const levels = await getLevels()
  const featuredLevel = levels[0]

  return (
    <div className="px-6 py-10 md:px-10 max-w-6xl mx-auto">
      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <p className="text-cyan-400 font-semibold mb-3">Arcade Runner</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Geometry Dash Arena
          </h1>
          <p className="mt-4 text-slate-300">
            Jump, dodge, and survive. Choose a level powered by Cosmic and race for the highest score.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/levels"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-5 py-3 rounded-lg transition"
            >
              Browse Levels
            </Link>
            <Link
              href={featuredLevel ? `/levels/${featuredLevel.slug}` : '/levels'}
              className="border border-slate-700 hover:border-cyan-400 px-5 py-3 rounded-lg transition"
            >
              Play Featured
            </Link>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          {featuredLevel ? (
            <GameCanvas level={featuredLevel} compact />
          ) : (
            <div className="text-center text-slate-400 py-16">
              No levels available yet. Add levels in Cosmic to start playing.
            </div>
          )}
        </div>
      </section>

      <section className="mt-14">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Levels</h2>
          <Link href="/levels" className="text-cyan-400 hover:text-cyan-300">
            View all
          </Link>
        </div>
        <LevelList levels={levels} />
      </section>
    </div>
  )
}