import { useEffect } from "react";
import "./trailerModal.css";

function TrailerModal({ movie, mode = "trailer", onClose }) {
  useEffect(() => {
    if (!movie) return;
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [movie, onClose]);

  if (!movie) return null;

  const hasDirectVideo =
    movie.video && (movie.video.endsWith(".mp4") || movie.video.endsWith(".webm"));

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${movie.name} ${mode}`}
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-player">
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close player"
          >
            ×
          </button>

          {hasDirectVideo ? (
            <video className="modal-player__video" src={movie.video} controls autoPlay />
          ) : (
            <>
              <img
                src={movie.cover || movie.poster}
                alt={movie.name}
                className="modal-player__bg"
              />
              <div className="modal-player__center">
                <span className="modal-player__pill">
                  {mode === "play" ? "Now Streaming • 4K HDR" : "Official Preview"}
                </span>
                <h2 className="modal-player__heading">{movie.name}</h2>
                <p className="modal-player__sub">
                  {movie.desc?.slice(0, 140)}
                  {movie.desc?.length > 140 ? "..." : ""}
                </p>
              </div>
            </>
          )}
        </div>

        <div className="modal-info">
          <div className="modal-info__meta">
            {movie.rating && <span className="modal-info__tag">★ {movie.rating}/10</span>}
            {movie.year && <span className="modal-info__tag">{movie.year}</span>}
            {movie.duration && <span className="modal-info__tag">{movie.duration}</span>}
            {movie.genre && <span className="modal-info__tag">{movie.genre}</span>}
          </div>

          <button type="button" className="btn-glass" onClick={onClose}>
            Done Watching
          </button>
        </div>
      </div>
    </div>
  );
}

export default TrailerModal;
