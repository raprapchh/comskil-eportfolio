import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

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
