import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { Work } from "@/data/comskil";
import { withBase } from "@/lib/site";

// Build-time only (server components): the export is static, so files are checked when `npm run build` runs.
const publicDir = path.join(process.cwd(), "public");

export const assetExists = (href: string) => existsSync(path.join(publicDir, href));

export function listImages(prefix: string): string[] {
  const dir = path.join(publicDir, "assets");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.startsWith(prefix) && /\.(png|jpe?g|webp)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true })) // page-2 before page-10
    .map((f) => `/assets/${f}`);
}

// Card thumbnail: first gallery image, else the video still, else the first PDF page rendered to /assets/covers/<id>.jpg.
export function coverOf(work: Work): string | null {
  for (const m of work.media) {
    if (m.kind === "images") {
      const [first] = listImages(m.prefix);
      if (first) return withBase(first);
    }
    if (m.kind === "youtube") return `https://i.ytimg.com/vi/${m.id}/hqdefault.jpg`;
  }
  const own = `/assets/covers/${work.id}.jpg`;
  return assetExists(own) ? withBase(own) : null;
}
