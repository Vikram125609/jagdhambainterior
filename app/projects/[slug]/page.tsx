import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { getProjects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getProjects()).find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.client}, ${p.location}`,
    description: p.summary,
    openGraph: { title: p.client, description: p.summary, images: p.cover ? [p.cover.src] : [] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const projects = await getProjects();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  // The cover is already at the top, so the gallery starts with the other photos.
  const gallery = [...p.photos.slice(1), ...p.photos.slice(0, 1)];

  return (
    <article>
      <header className="hero short">
        {p.cover && (
          <div className="slide on">
            <Image src={p.cover.src} alt="" fill preload sizes="100vw" />
          </div>
        )}
        <div className="hero-text">
          <h1>{p.client}</h1>
          <p>{p.location}</p>
        </div>
      </header>
      <div className="intro">
        {p.type && <h2>{p.type}</h2>}
        <p>{p.summary}</p>
      </div>
      {gallery.length ? (
        <Gallery photos={gallery} title={p.client} />
      ) : (
        <p className="intro">Photos coming soon</p>
      )}
      <nav className="next" aria-label="More projects">
        <Link className="pill line" href="/#projects">All projects</Link>
        {next.slug !== p.slug && (
          <Link className="pill dark" href={`/projects/${next.slug}`}>Next: {next.client}</Link>
        )}
      </nav>
    </article>
  );
}
