'use client'

export default function Error({ error }: { error: Error }) {
  return (
    <div className="px-6 py-16 text-center text-red-300">
      <p className="text-lg font-semibold">Something went wrong</p>
      <p className="mt-2 text-sm">{error.message}</p>
    </div>
  )
}