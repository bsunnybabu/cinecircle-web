
import MovieCard from "./MovieCard";
import { Movie } from "../data/movies";

type Props = {
  movies: Movie[];
  watchlist: number[];
  onToggleSave: (id: number) => void;
};

export default function MovieSection({
  movies,
  watchlist,
  onToggleSave
}: Props) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          saved={watchlist.includes(movie.id)}
          onToggleSave={onToggleSave}
        />
      ))}
    </div>
  );
}
