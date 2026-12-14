"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWatchlist } from "./WatchlistProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Browse" },
  { href: "/watchlist", label: "Watchlist" },
];

export default function Navbar() {
  const pathname = usePathname(); // the current URL path, e.g. "/movies"
  const { ids } = useWatchlist();

  return (
    <header className="navbar">
      <Link href="/" className="logo">Marquee</Link>
      <nav>
        {links.map((link) => (
          <Link key={link.href} href={link.href}
            aria-current={pathname === link.href ? "page" : undefined}>
            {link.label}
            {link.href === "/watchlist" && ids.length > 0 && (
              <span className="badge">{ids.length}</span>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
}
