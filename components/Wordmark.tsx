import site from "@/content/site.json";

/** "Jagdhamba Interior" is set as a large first part with the last word small below it. */
export default function Wordmark() {
  const words = site.name.split(" ");
  const last = words.length > 1 ? words.pop() : "";
  return (
    <span className="wordmark">
      <span>{words.join(" ")}</span>{" "}
      {last && <small>{last}</small>}
    </span>
  );
}
