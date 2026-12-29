import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <li>
      <Link href={`/projects/${p.slug}`}>
        <div className="frame">
          {p.cover ? (
            <Image src={p.cover.src} alt="" fill sizes="(max-width: 720px) 100vw, (max-width: 1280px) 60vw, 800px" />
          ) : (
            <span className="empty">Photos coming soon</span>
          )}
          <h3 className="pill">{p.client}</h3>
        </div>
        <p>{p.type && <b>{p.type}</b>}{p.location}</p>
      </Link>
    </li>
  );
}
