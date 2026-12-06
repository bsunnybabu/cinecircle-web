"use client";

import { useMemo, useState } from "react";
import Navbar from "@/app/components/Navbar";
import Hero from "@/app/components/Hero";
import MovieSection from "@/app/components/MovieSection";
import { movies } from "@/app/data/movies";

const genres = ["All", "Action", "Drama", "Sci-Fi", "Romance"];

export default function Home() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [watchlist, setWatchlist] = useState<number[]>([]);

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesGenre =
        genre === "All" || movie.genre === genre;

      return matchesSearch && matchesGenre;
    });
  }, [search, genre]);

  function toggleWatchlist(id: number) {
    setWatchlist((current) =>
      current.includes(id)
        ? current.filter((movieId) => movieId !== id)
        : [...current, id]
    );
  }

  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <section className="discover section" id="discover">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR CINEMA UNIVERSE</span>
              <h2>Discover <span>movies.</span></h2>
              <p>Find your next favourite story.</p>
            </div>

            <div className="search-box">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-row">
            <div className="genre-filters">
              {genres.map((item) => (
                <button
                  key={item}
                  onClick={() => setGenre(item)}
                  className={`filter-btn ${
                    genre === item ? "active" : ""
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <span className="result-count">
              {filteredMovies.length} movies
            </span>
          </div>

          {filteredMovies.length > 0 ? (
            <MovieSection
              movies={filteredMovies}
              watchlist={watchlist}
              onToggleSave={toggleWatchlist}
            />
          ) : (
            <div className="empty-state">
              <span>🎬</span>
              <h3>No movies found</h3>
              <p>Try another title or genre.</p>
            </div>
          )}
        </section>

        <section className="community section" id="community">
          <span className="eyebrow">MORE THAN JUST MOVIES</span>
          <h2>Movies are better <span>together.</span></h2>
          <p>
            Discover opinions, share your thoughts and
            connect with people who see cinema differently.
          </p>
          <a href="#discover" className="primary-btn">
            Start Exploring →
          </a>
        </section>

        <section className="watchlist section" id="watchlist">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SAVED FOR LATER</span>
              <h2>Your <span>watchlist.</span></h2>
              <p>{watchlist.length} movies saved</p>
            </div>
          </div>

          {watchlist.length > 0 ? (
            <MovieSection
              movies={movies.filter((movie) =>
                watchlist.includes(movie.id)
              )}
              watchlist={watchlist}
              onToggleSave={toggleWatchlist}
            />
          ) : (
            <div className="empty-state">
              <span>♡</span>
              <h3>Your watchlist is waiting</h3>
              <p>Save movies you want to watch later.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        <a href="/" className="brand">
          CINE<span>CIRCLE</span>
        </a>
        <p>Made for people who feel cinema.</p>
        <span>© 2026 CineCircle</span>
      </footer>
    </>
  );
}
