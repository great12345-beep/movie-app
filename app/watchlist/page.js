import WatchlistView from "@/components/WatchlistView";

export const metadata = { title: "My watchlist" };

export default function WatchlistPage() {
  return (
    <section className="page">
      <h1>My watchlist</h1>
      <WatchlistView />
    </section>
  );
}
