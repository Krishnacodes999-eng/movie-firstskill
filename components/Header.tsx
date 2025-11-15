'use client'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">StoryBit</Link>
        <nav className="hidden md:flex gap-4">
          <a className="text-sm" href="#">Home</a>
          <a className="text-sm" href="#">Browse</a>
        </nav>
      </div>
    </header>
  )
}
