"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Photo } from "@/lib/projects";

type Slide = { slug: string; client: string; location: string; cover: Photo };

export default function Hero({ slides, headline }: { slides: Slide[]; headline: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const many = slides.length > 1;

  useEffect(() => {
    if (!many || !auto || hold) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((i) => (i + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [active, auto, hold, many, slides.length]);

  // Once a visitor uses the arrows, the slides stop moving on their own.
  const step = (by: number) => {
    setAuto(false);
    setActive((i) => (i + by + slides.length) % slides.length);
  };

  const slide = slides[active];

  return (
    <section
      className="hero"
      aria-label="Featured projects"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      {slides.map((s, i) => (
        <div key={s.slug} className={i === active ? "slide on" : "slide"} aria-hidden={i !== active}>
          <Image src={s.cover.src} alt={s.cover.alt} fill sizes="100vw" preload={i === 0} />
        </div>
      ))}
      <div className="hero-text">
        <h1>{headline}</h1>
        {slide && (
          <>
            <Link className="pill" href={`/projects/${slide.slug}`}>View {slide.client}</Link>
            <p>{slide.location}</p>
          </>
        )}
      </div>
      {many && (
        <>
          <button className="arrow prev" type="button" onClick={() => step(-1)} aria-label="Previous project">
            <Arrow />
          </button>
          <button className="arrow" type="button" onClick={() => step(1)} aria-label="Next project">
            <Arrow />
          </button>
        </>
      )}
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}
