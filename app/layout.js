import "./globals.css";
import Navbar from "@/components/Navbar";
import { WatchlistProvider } from "@/components/WatchlistProvider";

export const metadata = {
  title: { default: "Marquee", template: "%s | Marquee" },
  description: "A front-end movie website built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <WatchlistProvider>
          <Navbar />
          <main>{children}</main>
          <footer>Marquee is a demo. All films and artwork are fictional.</footer>
        </WatchlistProvider>
      </body>
    </html>
  );
}
