import { Movie } from "../data/movies";


type Props = {
  movie: Movie;
  saved: boolean;
  onToggleSave: (id: number) => void;
};

export default function MovieCard({
  movie,
  saved,
  onToggleSave
}: Props) {
  return (
    <article className="movie-card">
      <div
        className="movie-poster"
        style={{
          backgroundImage: `url("${movie.image}")`
        }}
      >
        <span className="movie-rating">
          ★ {movie.rating}
        </span>

        <button
          className={`save-btn ${saved ? "saved" : ""}`}
          onClick={() => onToggleSave(movie.id)}
          aria-label={saved ? "Remove from watchlist" : "Add to watchlist"}
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="movie-info">
        <div className="movie-meta">
          {movie.year} <span>•</span> {movie.genre}
        </div>

        <h3>{movie.title}</h3>

        <p>{movie.description}</p>
      </div>
    </article>
  );
}
