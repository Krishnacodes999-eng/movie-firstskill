'use client'
import Link from 'next/link'
import Image from 'next/image'
import type { Movie } from '../types/movie'

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[], categoryTitle: string }) {
  if (!movies || movies.length === 0) return null
  return (
    <section>
      <h3 className="text-lg font-semibold mb-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto py-2 snap-x snap-mandatory">
        {movies.map(m => (
          <Link key={m.id} href={`/movie/${m.id}`} className="min-w-[150px] snap-start block">
            <div className="relative w-[150px] h-[225px] rounded overflow-hidden shadow-sm">
              {m.poster_path ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w342${m.poster_path}`}
                  alt={m.title}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <div className="bg-slate-200 w-full h-full" />
              )}
            </div>
            <p className="text-sm mt-2 w-[150px] truncate">{m.title}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
