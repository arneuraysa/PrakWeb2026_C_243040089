"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Movies", href: "/movies" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        <span className="logo-star">✦</span> DisneyVerse
      </Link>

      <div className="nav-links">
        {links.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(link.href));

          return (
            <Link
              key={link.href}
              href={link.href}
              className={isActive ? "active" : ""}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
