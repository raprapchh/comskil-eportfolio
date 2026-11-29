// GitHub Pages serves the site at https://raprapchh.github.io/comskil-eportfolio
export const basePath = "/comskil-eportfolio";

// Files in public/ are not prefixed automatically (only next/link and static imports are).
export const withBase = (path: string) => `${basePath}${path}`;

// Dates are stored as ISO yyyy-mm-dd; format in UTC so the build machine's timezone can't shift the day.
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
