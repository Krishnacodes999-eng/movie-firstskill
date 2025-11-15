import Image from 'next/image'
import type { Movie } from '../types/movie'

export default function HeroBanner({ movie }: { movie: Movie }) {
  return (
    <section className="relative h-72 md:h-96 rounded-lg overflow-hidden shadow">
      <Image
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path ?? movie.poster_path}`}
        alt={movie.title}
        fill
        priority
        style={{ objectFit: 'cover' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-6 left-6 text-white max-w-xl">
        <h2 className="text-2xl font-bold">{movie.title}</h2>
        <p className="hidden md:block mt-2 text-sm">{movie.overview}</p>
      </div>
    </section>
  )
}
