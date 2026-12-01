import { useNavigate } from "react-router-dom";
import "./sidebar.css";

const NAV_ITEMS = [
  {
    id: "search",
    label: "Search",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    ),
  },
  {
    id: "all",
    label: "Home",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "movies",
    label: "Movies",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M7 3v18M17 3v18M3 7.5h4M3 12h18M3 16.5h4M17 7.5h4M17 16.5h4" />
      </svg>
    ),
  },
  {
    id: "series",
    label: "Series",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="3" rx="2" />
        <line x1="8" x2="16" y1="21" y2="21" />
        <line x1="12" x2="12" y1="17" y2="21" />
      </svg>
    ),
  },
  {
    id: "trending",
    label: "Trending",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    id: "watchlist",
    label: "My List",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    ),
  },
];

const ICON_ROUTES = {
  search: "/search",
  all: "/home",
  movies: "/movies",
  series: "/series",
  trending: "/trending",
  watchlist: "/mylist",
};

function Sidebar({ activeNav = "all", watchlistCount = 0 }) {
  const navigate = useNavigate();

  function handleNavClick(id) {
    navigate(ICON_ROUTES[id] || "/home");
  }

  return (
    <aside className="rail" aria-label="Primary Navigation">
      <button
        type="button"
        className="rail-brand"
        onClick={() => handleNavClick("all")}
        aria-label="netfilx Home"
      >
        N
      </button>

      <nav className="rail-nav">
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`rail-item ${isActive ? "rail-item--active" : ""}`}
              onClick={() => handleNavClick(item.id)}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {item.icon}
              {item.id === "watchlist" && watchlistCount > 0 && (
                <span className="rail-badge">{watchlistCount}</span>
              )}
              <span className="rail-tooltip">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="rail-footer">
        <button
          type="button"
          className="rail-item"
          onClick={() => navigate("/login")}
          aria-label="Account & Sign In"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span className="rail-tooltip">Account</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
