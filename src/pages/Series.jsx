import CatalogPage from "../components/CatalogPage";

function Series() {
  return (
    <CatalogPage
      activeNav="series"
      kicker="Binge-Worthy Shows"
      title="Series"
      subtitle="Original dramas, neo-noir crime sagas, and comedy series curated for marathon nights."
      filterFn={(movie) => movie.category === "series"}
      emptyTitle="No series match this genre"
      emptyDescription="Try switching to All genres to view every available series."
    />
  );
}

export default Series;
