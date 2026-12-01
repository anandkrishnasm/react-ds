import { useEffect, useState } from "react";
import axios from "axios";
import { FALLBACK_MOVIES, normalizeMovie } from "../data/fallbackMovies";

export function useCatalog(initialCatalog = null) {
  const [movies, setMovies] = useState(
    initialCatalog?.length ? initialCatalog : []
  );
  const [loading, setLoading] = useState(!initialCatalog?.length);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem("netfilx_watchlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialCatalog?.length) return;
    let active = true;
    axios
      .get("http://localhost:5000/movies")
      .then((response) => {
        if (!active) return;
        if (Array.isArray(response.data) && response.data.length > 0) {
          setMovies(response.data.map(normalizeMovie));
        } else {
          setMovies(FALLBACK_MOVIES);
        }
      })
      .catch(() => {
        if (!active) return;
        setMovies(FALLBACK_MOVIES);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialCatalog]);

  useEffect(() => {
    try {
      localStorage.setItem("netfilx_watchlist", JSON.stringify(watchlist));
    } catch {
      // ignore storage quota errors
    }
  }, [watchlist]);

  function toggleWatchlist(id) {
    setWatchlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return { movies, loading, watchlist, toggleWatchlist };
}
