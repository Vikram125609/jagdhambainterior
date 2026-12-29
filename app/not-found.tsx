import Link from "next/link";

export default function NotFound() {
  return (
    <section className="missing">
      <h1>This page is not here.</h1>
      <p>The project may have been renamed or removed.</p>
      <Link className="pill" href="/#projects">See all projects</Link>
    </section>
  );
}
