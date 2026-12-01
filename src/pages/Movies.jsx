import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import MainTitle from "../assets/khailfa-title.png";
import LikeIcon from "../assets/thumb-up-line.svg";
import Sidebar from "../components/Sidebar";
import MovieCard from "../components/MovieCard";
import TrailerModal from "../components/TrailerModal";
import { FEATURED_MOVIE } from "../data/fallbackMovies";
import { useCatalog } from "../hooks/useCatalog";
import "./movies.css";

function Movies() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { movies: catalog, watchlist, toggleWatchlist } = useCatalog(location.state?.catalog);
  const movie =
    location.state?.movie ||
    catalog.find((item) => item.id === id) ||
    FEATURED_MOVIE;

  const [liked, setLiked] = useState(false);
  const [modalState, setModalState] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [movie.id]);

  const isSaved = watchlist.includes(movie.id);
  const related = catalog.filter((item) => item.id !== movie.id);
  const genres = (movie.genre || "Action, Drama").split(",").map((g) => g.trim()).filter(Boolean);
  const cast = (movie.cast || "").split(",").map((c) => c.trim()).filter(Boolean);

  return (
    <div className="app-layout">
      <Sidebar activeNav="movies" watchlistCount={watchlist.length} />

      <main className="detail-main">
        <section className="detail-hero" style={{ backgroundImage: `url(${movie.cover || movie.poster})` }}>
          <div className="detail-topbar">
            <button type="button" className="detail-back" onClick={() => navigate("/home")}>
              ← Back to Browse
            </button>
          </div>

          <div className="detail-hero__body">
            {movie.id === FEATURED_MOVIE.id ? (
              <img src={MainTitle} alt={movie.name} className="detail-title-logo" />
            ) : (
              <h1 className="detail-title-text">{movie.name}</h1>
            )}

            <div className="detail-badges">
              {movie.rating && <span className="detail-badge detail-badge--gold">★ {movie.rating}/10</span>}
              {movie.year && <span className="detail-badge">{movie.year}</span>}
              {movie.duration && <span className="detail-badge">{movie.duration}</span>}
              {movie.quality && <span className="detail-badge">{movie.quality}</span>}
            </div>

            <div className="detail-actions">
              <button type="button" className="btn-primary" onClick={() => setModalState({ movie, mode: "play" })}>
                ▶ Play Movie
              </button>
              <button type="button" className="btn-glass" onClick={() => setModalState({ movie, mode: "trailer" })}>
                Watch Trailer
              </button>
              <button
                type="button"
                className={`detail-icon-btn ${isSaved ? "detail-icon-btn--active" : ""}`}
                onClick={() => toggleWatchlist(movie.id)}
                aria-label={isSaved ? "Remove from My List" : "Add to My List"}
              >
                {isSaved ? "✓" : "+"}
              </button>
              <button
                type="button"
                className={`detail-icon-btn ${liked ? "detail-icon-btn--active" : ""}`}
                onClick={() => setLiked((prev) => !prev)}
                aria-label="Like title"
              >
                <img src={LikeIcon} alt="" />
              </button>
            </div>
          </div>
        </section>

        <div className="detail-body">
          <div className="detail-grid">
            <article className="detail-panel">
              <h2 className="detail-section-label">Storyline</h2>
              <p className="detail-synopsis">{movie.desc}</p>
            </article>

            <aside className="detail-panel detail-meta-stack">
              <div>
                <h2 className="detail-section-label">Genres</h2>
                <div className="detail-chip-list">
                  {genres.map((g) => (
                    <span key={g} className="detail-chip">{g}</span>
                  ))}
                </div>
              </div>

              {cast.length > 0 && (
                <div>
                  <h2 className="detail-section-label">Starring</h2>
                  <div className="detail-chip-list">
                    {cast.map((actor) => (
                      <span key={actor} className="detail-chip">{actor}</span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>

          <MovieCard
            title="More Like This"
            movies={related}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            onPlayMovie={(item) => setModalState({ movie: item, mode: "play" })}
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

export default Movies;
