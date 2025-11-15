import { fetchMovieById } from '../../../lib/tmdb'
import Image from 'next/image'
import type { MovieDetail } from '../../../types/movie'

export default async function MoviePage({ params }: { params: { id: string } }) {
  const data: MovieDetail = await fetchMovieById(params.id)

  return (
    <div className="max-w-5xl mx-auto">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          {data.poster_path ? (
            <div className="relative w-full h-[450px]">
              <Image
                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                alt={data.title}
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
          ) : null}
        </div>
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold mb-2">{data.title}</h1>
          <p className="text-sm text-slate-600 mb-4">{data.release_date}</p>
          <p className="mb-4">{data.overview}</p>
          <div className="flex flex-wrap gap-2">
            {data.genres?.map(g => (
              <span key={g.id} className="px-3 py-1 bg-slate-200 rounded-full text-sm">{g.name}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
