import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import TrailerModal from "../components/TrailerModal";
import { useCatalog } from "../hooks/useCatalog";
import "./search.css";

const GENRES = ["All", "Action", "Crime", "Thriller", "Drama", "Sci-Fi", "Comedy"];
const SUGGESTIONS = ["Khalifa", "Avengers", "Fight Club", "Action", "Comedy"];

function Search() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef(null);

  const query = searchParams.get("q") || "";
  const [genre, setGenre] = useState("All");
  const [modalState, setModalState] = useState(null);
  const { movies, loading, watchlist, toggleWatchlist } = useCatalog();

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function updateQuery(value) {
    setSearchParams(value.trim() ? { q: value } : {}, { replace: true });
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchGenre = genre === "All" || movie.genre?.toLowerCase().includes(genre.toLowerCase());
      if (!matchGenre) return false;
      if (!q) return true;
      return (
        movie.name?.toLowerCase().includes(q) ||
        movie.genre?.toLowerCase().includes(q) ||
        movie.cast?.toLowerCase().includes(q) ||
        movie.desc?.toLowerCase().includes(q)
      );
    });
  }, [movies, query, genre]);

  return (
    <div className="app-layout">
      <Sidebar activeNav="search" watchlistCount={watchlist.length} />

      <main className="search-main">
        <header className="search-header">
          <div className="search-header__top">
            <div>
              <h1 className="search-heading">Search Catalog</h1>
              <p className="search-sub">Find movies, series, cast members, and genres.</p>
            </div>
            <button type="button" className="btn-glass" onClick={() => navigate("/home")}>
              ← Back to Home
            </button>
          </div>

          <div className="search-bar-lg">
            <svg className="search-bar-lg__icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              ref={inputRef}
              type="search"
              className="search-bar-lg__input"
              placeholder="Type a movie title, actor, or genre..."
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
            />
            {query && (
              <button type="button" className="search-bar-lg__clear" onClick={() => updateQuery("")}>
                ×
              </button>
            )}
          </div>

          <div className="search-genres">
            {GENRES.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-pill ${genre === item ? "filter-pill--active" : ""}`}
                onClick={() => setGenre(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </header>

        <div className="search-results-meta">
          <span>
            {loading ? "Loading..." : `${results.length} titles found`}
            {query.trim() ? ` for "${query.trim()}"` : ""}
          </span>
        </div>

        {!loading && results.length === 0 ? (
          <div className="search-empty">
            <h2 className="search-empty__title">No matching titles found</h2>
            <p className="search-empty__text">Try one of these quick searches:</p>
            <div className="search-suggestions">
              {SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  className="filter-pill"
                  onClick={() => {
                    setGenre("All");
                    updateQuery(term);
                  }}
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <MovieCard
            layout="grid"
            movies={results}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onPlayMovie={(movie) => setModalState({ movie, mode: "play" })}
          />
        )}
      </main>

      <TrailerModal
        movie={modalState?.movie}
        mode={modalState?.mode}
        onClose={() => setModalState(null)}
      />
    </div>
  );
}

export default Search;
