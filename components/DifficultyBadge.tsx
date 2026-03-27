interface DifficultyBadgeProps {
  difficulty: string
}

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const label = difficulty || 'Normal'

  const color =
    label.toLowerCase() === 'hard'
      ? 'bg-rose-500/20 text-rose-200 border-rose-500/40'
      : label.toLowerCase() === 'easy'
      ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40'
      : 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40'

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-semibold ${color}`}
    >
      {label}
    </span>
  )
}