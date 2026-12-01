import CatalogPage from "../components/CatalogPage";

function MoviesCatalog() {
  return (
    <CatalogPage
      activeNav="movies"
      kicker="Feature Films"
      title="Movies"
      subtitle="Explore blockbuster cinema, crime thrillers, and critically acclaimed feature films."
      filterFn={(movie) => movie.category !== "series"}
      emptyTitle="No movies found for this genre"
      emptyDescription="Select All or pick another genre to explore more films."
    />
  );
}

export default MoviesCatalog;
