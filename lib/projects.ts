import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { imageSizeFromFile } from "image-size/fromFile";
import entries from "@/content/projects.json";

export type Photo = { src: string; width: number; height: number; alt: string };

export type Project = {
  slug: string;
  client: string;
  location: string;
  type?: string;
  summary: string;
  cover?: Photo;
  photos: Photo[];
};

type Entry = {
  client: string;
  location: string;
  folder: string;
  summary: string;
  type?: string;
};

const ROOT = path.join(process.cwd(), "public", "projects");
const IS_IMAGE = /\.(jpe?g|png|webp|avif)$/i;
const IS_COVER = /^cover\./i;
const UNSUPPORTED = /\.(heic|heif|tiff?|raw|dng)$/i;

async function readPhotos(entry: Entry): Promise<Photo[]> {
  const dir = path.join(ROOT, entry.folder);
  if (!fs.existsSync(dir)) {
    console.warn(`[projects] "${entry.client}": folder public/projects/${entry.folder} not found.`);
    return [];
  }

  const files = fs.readdirSync(dir);
  for (const f of files.filter((f) => UNSUPPORTED.test(f))) {
    console.warn(`[projects] Skipped ${entry.folder}/${f}: browsers cannot show this format, save it as JPG.`);
  }

  // cover.* comes first, then 1, 2, 3 ... 10, 11.
  const images = files
    .filter((f) => IS_IMAGE.test(f) && !f.startsWith("."))
    .sort(
      (a, b) =>
        Number(IS_COVER.test(b)) - Number(IS_COVER.test(a)) ||
        a.localeCompare(b, "en", { numeric: true }),
    );

  const photos: Photo[] = [];
  for (const file of images) {
    try {
      // The version changes with the file, so a replaced photo never shows an old cached copy.
      const version = createHash("md5").update(fs.readFileSync(path.join(dir, file))).digest("hex").slice(0, 8);
      const size = await imageSizeFromFile(path.join(dir, file));
      // Phone photos are often stored sideways with a rotation flag.
      const sideways = (size.orientation ?? 1) >= 5;
      photos.push({
        src: `/projects/${encodeURIComponent(entry.folder)}/${encodeURIComponent(file)}?v=${version}`,
        width: sideways ? size.height : size.width,
        height: sideways ? size.width : size.height,
        alt: `${entry.client}, ${entry.location}: photo ${photos.length + 1}`,
      });
    } catch {
      console.warn(`[projects] Skipped ${entry.folder}/${file}: the image could not be read.`);
    }
  }
  return photos;
}

function check(list: Entry[]) {
  const seen = new Set<string>();
  list.forEach((e, i) => {
    for (const key of ["client", "location", "folder", "summary"] as const) {
      if (!e[key]) throw new Error(`content/projects.json: project ${i + 1} is missing "${key}".`);
    }
    if (!/^[a-z0-9-]+$/i.test(e.folder)) {
      throw new Error(
        `content/projects.json: folder "${e.folder}" can only use letters, numbers and dashes.`,
      );
    }
    if (seen.has(e.folder)) {
      throw new Error(`content/projects.json: folder "${e.folder}" is used twice.`);
    }
    seen.add(e.folder);
  });
}

export async function getProjects(): Promise<Project[]> {
  const list = entries as Entry[];
  check(list);
  return Promise.all(
    list.map(async (e) => {
      const photos = await readPhotos(e);
      return {
        slug: e.folder,
        client: e.client,
        location: e.location,
        type: e.type,
        summary: e.summary,
        cover: photos[0],
        photos,
      };
    }),
  );
}
