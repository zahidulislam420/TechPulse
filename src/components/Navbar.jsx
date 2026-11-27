"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { authClient } from "../lib/auth-client";
import { useRouter } from "next/navigation";

export default function Navbar({ categories = [] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const { data: session } = authClient.useSession();

  useEffect(() => {
    const savedTheme = localStorage.getItem("techpulse-theme");
    const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const nextTheme = savedTheme || preferredTheme;
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("techpulse-theme", nextTheme);
  }

  async function handleSignOut() {
    await authClient.signOut({ fetchOptions: { onSuccess: () => router.push("/sign-in") } });
  }

  const closeMenu = () => setIsMenuOpen(false);
  return <nav className="site-nav">
    <div className="nav-inner">
      <Link href="/" className="brand-mark" onClick={closeMenu}><span className="brand-icon">T</span>tech<span>pulse</span></Link>
      <div className="desktop-nav-links"><Link href="/">Home</Link>{categories.slice(0, 4).map((category, index) => <Link key={category?._id || category?.slug || index} href={`/category/${category?.slug}`}>{category?.name}</Link>)}</div>
      <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle color theme">&#9790;</button>
      <div className="nav-actions">{session?.user ? <><Link href="/profile" className="nav-profile">Profile</Link><button className="nav-login" onClick={handleSignOut}>Sign out</button></> : <><Link href="/sign-in" className="nav-login">Log in</Link><Link href="/sign-up" className="nav-signup">Get started <span>↗</span></Link></>}</div>
      <button className="mobile-menu-button" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close menu" : "Open menu"} aria-expanded={isMenuOpen}><span /><span /></button>
    </div>
    {isMenuOpen && <div className="mobile-menu"><Link href="/" onClick={closeMenu}>Home</Link>{categories.map((category, index) => <Link key={category?._id || category?.slug || index} href={`/category/${category?.slug}`} onClick={closeMenu}>{category?.icon || "✳"} {category?.name}</Link>)}{session?.user ? <><Link href="/profile" onClick={closeMenu}>Profile</Link><button onClick={handleSignOut}>Sign out</button></> : <><Link href="/sign-in" onClick={closeMenu}>Log in</Link><Link href="/sign-up" onClick={closeMenu}>Create account</Link></>}</div>}
  </nav>;
}
