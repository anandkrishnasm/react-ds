import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import MovieCard from "./MovieCard";
import TrailerModal from "./TrailerModal";
import { useCatalog } from "../hooks/useCatalog";
import "./catalogPage.css";

const GENRES = ["All", "Action", "Crime", "Thriller", "Drama", "Sci-Fi", "Comedy"];

function CatalogPage({
  activeNav,
  kicker,
  title,
  subtitle,
  filterFn,
  showRank = false,
  showGenreFilters = true,
  emptyTitle = "No titles available",
  emptyDescription = "Try switching filters or exploring another category.",
}) {
  const navigate = useNavigate();
  const { movies, loading, watchlist, toggleWatchlist } = useCatalog();
  const [genre, setGenre] = useState("All");
  const [modalState, setModalState] = useState(null);

  const visibleMovies = useMemo(
    () =>
      movies.filter((movie) => {
        if (filterFn && !filterFn(movie, watchlist)) return false;
        if (!showGenreFilters || genre === "All") return true;
        return movie.genre?.toLowerCase().includes(genre.toLowerCase());
      }),
    [movies, filterFn, watchlist, showGenreFilters, genre]
  );

  return (
    <div className="app-layout">
      <Sidebar activeNav={activeNav} watchlistCount={watchlist.length} />

      <main className="catalog-page-main">
        <header className="catalog-page-header">
          <div className="catalog-page-top">
            <div>
              {kicker && <span className="catalog-page-kicker">{kicker}</span>}
              <h1 className="catalog-page-title">{title}</h1>
              {subtitle && <p className="catalog-page-subtitle">{subtitle}</p>}
            </div>

            <button type="button" className="btn-glass" onClick={() => navigate("/search")}>
              Search Catalog →
            </button>
          </div>

          <div className="catalog-page-controls">
            {showGenreFilters ? (
              <div className="catalog-genre-pills">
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
            ) : (
              <div />
            )}

            {!loading && <span className="catalog-count">{visibleMovies.length} titles</span>}
          </div>
        </header>

        {!loading && visibleMovies.length === 0 ? (
          <div className="catalog-empty">
            <h2 className="catalog-empty__title">{emptyTitle}</h2>
            <p className="catalog-empty__desc">{emptyDescription}</p>
            <button type="button" className="btn-primary" onClick={() => navigate("/home")}>
              Browse Home
            </button>
          </div>
        ) : (
          <MovieCard
            layout="grid"
            showRank={showRank}
            movies={visibleMovies}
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

export default CatalogPage;
