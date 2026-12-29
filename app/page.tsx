import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import site from "@/content/site.json";
import { getProjects } from "@/lib/projects";

export default async function Home() {
  const projects = await getProjects();
  const slides = projects
    .flatMap(({ slug, client, location, cover }) => (cover ? [{ slug, client, location, cover }] : []))
    .slice(0, 4);

  // The spotlight shows the second project, using a photo that is not its cover.
  const spot = projects[1] ?? projects[0];
  const spotPhoto = spot?.photos[1] ?? spot?.cover;

  return (
    <>
      <Hero slides={slides} headline={site.headline} />

      <section className="block" id="projects">
        <h2>Our projects</h2>
        <ul className={projects.length >= 3 ? "grid mosaic" : "grid"}>
          {projects.map((p) => <ProjectCard key={p.slug} project={p} />)}
        </ul>
      </section>

      {spot && spotPhoto && (
        <section className="spot">
          <div className="spot-photo">
            <Image src={spotPhoto.src} alt={spotPhoto.alt} fill sizes="(max-width: 860px) 100vw, 55vw" />
          </div>
          <div className="spot-text">
            <h2>{spot.client}</h2>
            <p>{spot.summary}</p>
            <Link className="pill" href={`/projects/${spot.slug}`}>See this project</Link>
          </div>
        </section>
      )}

      <section className="block" id="services">
        <h2>What we make</h2>
        <p className="lead">{site.intro}</p>
        <dl className="cells">
          {site.services.map((s) => (
            <div key={s.name}>
              <dt>{s.name}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="panel" id="process">
        <h2>How a project runs</h2>
        <ol>
          {site.steps.map((s) => (
            <li key={s.name}>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
