"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";

export default function Header() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const update = () => setSolid(window.scrollY > 60);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header className={solid ? "top solid" : "top"}>
      <Link className="brand" href="/"><Wordmark /></Link>
      <nav aria-label="Main">
        <Link href="/#projects">Projects</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#process">Process</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
