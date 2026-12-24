// Lists every real page. Update lastModified only when a page's content really changes.
const BASE = "https://www.solomonhomeservices.com";

export default function sitemap() {
  return [
    { url: `${BASE}/`, lastModified: new Date("2026-12-23"), changeFrequency: "monthly", priority: 1 },
    { url: `${BASE}/parkes-at-stonebridge`, lastModified: new Date("2026-12-23"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/privacy`, lastModified: new Date("2026-12-23"), changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/terms`, lastModified: new Date("2026-12-23"), changeFrequency: "yearly", priority: 0.2 },
  ];
}
