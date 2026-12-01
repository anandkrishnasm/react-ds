import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./moviecard.css";

function MovieCard({
  movies = [],
  title,
  loading = false,
  layout = "row",
  showRank = false,
  watchlist = [],
  onToggleWatchlist,
  onPlayMovie,
  emptyMessage = "No titles found.",
}) {
  const railRef = useRef(null);
  const navigate = useNavigate();

  function openMovie(movie) {
    const id = movie.id || movie._id || "featured";
    navigate(`/title/${encodeURIComponent(id)}`, { state: { movie, catalog: movies } });
  }

  function scrollRail(offset) {
    railRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  const isGrid = layout === "grid";

  return (
    <section className="row-section">
      {title && (
        <div className="row-header">
          <div className="row-title-wrap">
            <h2 className="row-title">{title}</h2>
            {!loading && <span className="row-count">{movies.length} titles</span>}
          </div>

          {!isGrid && movies.length > 3 && !loading && (
            <div className="row-controls">
              <button type="button" className="row-arrow" onClick={() => scrollRail(-460)} aria-label="Scroll left">
                ‹
              </button>
              <button type="button" className="row-arrow" onClick={() => scrollRail(460)} aria-label="Scroll right">
                ›
              </button>
            </div>
          )}
        </div>
      )}

      {loading ? (
        <div className={isGrid ? "catalog-grid" : "card-rail"}>
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="movie-card movie-card--skeleton" />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="row-empty">{emptyMessage}</div>
      ) : (
        <div className={isGrid ? "catalog-grid" : "card-rail"} ref={isGrid ? null : railRef}>
          {movies.map((item, idx) => {
            const id = item.id || item._id || `item-${idx}`;
            const saved = watchlist.includes(id);

            return (
              <article key={id} className="movie-card" onClick={() => openMovie(item)}>
                <img src={item.poster} alt={item.name} className="movie-card__img" loading="lazy" />

                {item.rating && <span className="movie-card__badge">★ {item.rating}</span>}
                {showRank && <span className="movie-card__rank">#{idx + 1}</span>}

                <div className="movie-card__overlay">
                  <h3 className="movie-card__title">{item.name}</h3>
                  <p className="movie-card__meta">
                    {[item.year, item.genre].filter(Boolean).join(" • ")}
                  </p>

                  <div className="movie-card__actions">
                    <button
                      type="button"
                      className="movie-card__play"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onPlayMovie) onPlayMovie(item);
                        else openMovie(item);
                      }}
                    >
                      ▶ Watch
                    </button>

                    {onToggleWatchlist && (
                      <button
                        type="button"
                        className={`movie-card__save ${saved ? "movie-card__save--saved" : ""}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWatchlist(id);
                        }}
                        aria-label={saved ? "Remove from My List" : "Add to My List"}
                      >
                        {saved ? "✓" : "+"}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default MovieCard;
