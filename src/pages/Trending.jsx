import CatalogPage from "../components/CatalogPage";

function Trending() {
  return (
    <CatalogPage
      activeNav="trending"
      kicker="Top Charts"
      title="Trending Now"
      subtitle="The most-streamed movies and breakout series audiences are watching right now."
      filterFn={(movie) => movie.trending !== false}
      showRank
      emptyTitle="No trending titles in this genre"
      emptyDescription="Switch back to All to see the complete trending chart."
    />
  );
}

export default Trending;
