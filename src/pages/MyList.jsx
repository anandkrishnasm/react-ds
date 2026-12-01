import CatalogPage from "../components/CatalogPage";

function MyList() {
  return (
    <CatalogPage
      activeNav="watchlist"
      kicker="Saved Collection"
      title="My List"
      subtitle="Your personal queue of saved films and series ready whenever you are."
      filterFn={(movie, watchlist) => watchlist.includes(movie.id)}
      showGenreFilters={false}
      emptyTitle="Your My List queue is empty"
      emptyDescription="Tap the + button on any poster across Home, Movies, Series, or Search to save it here."
    />
  );
}

export default MyList;
