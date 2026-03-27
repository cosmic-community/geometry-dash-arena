import { getLevels } from '@/lib/cosmic'
import LevelList from '@/components/LevelList'

export default async function LevelsPage() {
  const levels = await getLevels()

  return (
    <div className="px-6 py-10 md:px-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold">All Levels</h1>
      <p className="text-slate-300 mt-2">
        Select a level and start your run.
      </p>
      <div className="mt-8">
        <LevelList levels={levels} />
      </div>
    </div>
  )
}