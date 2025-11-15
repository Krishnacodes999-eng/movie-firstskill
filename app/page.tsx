import HeroBanner from '../components/HeroBanner'
import MovieRow from '../components/MovieRow'
import { fetchPopular, fetchTopRated, fetchNowPlaying } from '../lib/tmdb'
import type { Movie } from '../types/movie'

export default async function Home() {
  const [popularRes, topRes, nowRes] = await Promise.all([
    fetchPopular(),
    fetchTopRated(),
    fetchNowPlaying(),
  ])

  const popular: Movie[] = popularRes.results || []
  const topRated: Movie[] = topRes.results || []
  const nowPlaying: Movie[] = nowRes.results || []

  const hero = popular[0] ?? popular[1] ?? null

  return (
    <div className="space-y-8">
      {hero && <HeroBanner movie={hero} />}
      <MovieRow movies={popular} categoryTitle="Popular" />
      <MovieRow movies={topRated} categoryTitle="Top Rated" />
      <MovieRow movies={nowPlaying} categoryTitle="Now Playing" />
    </div>
  )
}
