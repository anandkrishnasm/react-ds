import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import TitleLogo from "../assets/khailfa-title.png";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import TrailerModal from "../components/TrailerModal";
import { FEATURED_MOVIE } from "../data/fallbackMovies";
import { useCatalog } from "../hooks/useCatalog";
import "./home.css";

function Home() {
  const navigate = useNavigate();
  const { movies, loading, watchlist, toggleWatchlist } = useCatalog();
  const [searchQuery, setSearchQuery] = useState("");
  const [modalState, setModalState] = useState(null);

  const trendingMovies = movies.filter((m) => m.trending !== false);
  const isFeaturedSaved = watchlist.includes(FEATURED_MOVIE.id);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <div className="app-layout">
      <Sidebar activeNav="all" watchlistCount={watchlist.length} />

      <main className="home-main">
        <header className="home-topbar">
          <div className="home-filter-pills">
            <Link to="/movies" className="filter-pill" style={{ textDecoration: "none" }}>
              Movies
            </Link>
            <Link to="/series" className="filter-pill" style={{ textDecoration: "none" }}>
              Series
            </Link>
            <Link to="/trending" className="filter-pill" style={{ textDecoration: "none" }}>
              Trending
            </Link>
            <Link to="/mylist" className="filter-pill" style={{ textDecoration: "none" }}>
              My List{watchlist.length > 0 ? ` (${watchlist.length})` : ""}
            </Link>
          </div>

          <div className="home-topbar-right">
            <form className="search-box" onSubmit={handleSearchSubmit}>
              <button
                type="submit"
                aria-label="Search"
                style={{ background: "none", border: "none", padding: 0, display: "grid", cursor: "pointer" }}
              >
                <svg className="search-box__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>
              <input
                type="search"
                className="search-box__input"
                placeholder="Search titles, press Enter..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            <Link to="/login" className="btn-glass topbar-auth-btn">
              Sign In
            </Link>
          </div>
        </header>

        <section className="hero">
          <div className="hero-content">
            <span className="hero-kicker">Featured Original</span>
            <img src={TitleLogo} alt={FEATURED_MOVIE.name} className="hero-title-logo" />

            <div className="hero-meta">
              <span className="hero-badge hero-badge--rating">★ {FEATURED_MOVIE.rating}/10</span>
              <span className="hero-badge">{FEATURED_MOVIE.streams}</span>
              <span className="hero-badge">{FEATURED_MOVIE.year}</span>
              <span className="hero-badge">{FEATURED_MOVIE.quality}</span>
            </div>

            <p className="hero-desc">
              A quiet Kerala textile merchant is pulled into an international gold
              smuggling syndicate, transforming into a calculated kingpin fighting for
              heritage, survival, and retribution.
            </p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setModalState({ movie: FEATURED_MOVIE, mode: "play" })}
              >
                ▶ Play Now
              </button>
              <button
                type="button"
                className="btn-glass"
                onClick={() => setModalState({ movie: FEATURED_MOVIE, mode: "trailer" })}
              >
                Watch Trailer
              </button>
              <button
                type="button"
                className="btn-glass"
                onClick={() =>
                  navigate(`/title/${encodeURIComponent(FEATURED_MOVIE.id)}`, {
                    state: { movie: FEATURED_MOVIE, catalog: movies },
                  })
                }
              >
                More Info
              </button>
              <button
                type="button"
                className="btn-glass"
                onClick={() => toggleWatchlist(FEATURED_MOVIE.id)}
              >
                {isFeaturedSaved ? "✓ In My List" : "+ My List"}
              </button>
            </div>
          </div>
        </section>

        <div className="catalog-area">
          <MovieCard
            title="Trending Now"
            movies={trendingMovies}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onPlayMovie={(movie) => setModalState({ movie, mode: "play" })}
          />
          <MovieCard
            title="All Titles"
            movies={movies}
            loading={loading}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onPlayMovie={(movie) => setModalState({ movie, mode: "play" })}
          />
        </div>
      </main>

      <TrailerModal
        movie={modalState?.movie}
        mode={modalState?.mode}
        onClose={() => setModalState(null)}
      />
    </div>
  );
}

export default Home;
