// app/levels/[slug]/not-found.tsx
import Link from 'next/link'

export default function LevelNotFound() {
  return (
    <div className="px-6 py-16 text-center">
      <h2 className="text-2xl font-semibold">Level not found</h2>
      <p className="text-slate-400 mt-2">Try another level from the list.</p>
      <Link
        href="/levels"
        className="inline-block mt-6 text-cyan-400 hover:text-cyan-300"
      >
        Back to levels
      </Link>
    </div>
  )
}