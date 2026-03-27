import Link from 'next/link'

export default function Header() {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold text-cyan-400">
          Geometry Dash Arena
        </Link>
        <nav className="flex items-center gap-6 text-slate-300">
          <Link href="/levels" className="hover:text-white">
            Levels
          </Link>
          <a
            href="https://www.cosmicjs.com"
            className="hover:text-white"
            target="_blank"
            rel="noopener noreferrer"
          >
            Cosmic
          </a>
        </nav>
      </div>
    </header>
  )
}