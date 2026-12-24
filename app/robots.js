// Lets every search engine and AI search tool read the public site, and points them to the sitemap.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: "https://www.solomonhomeservices.com/sitemap.xml",
    host: "https://www.solomonhomeservices.com",
  };
}
