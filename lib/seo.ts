export const SITE_URL = "https://kenreibman.com";
export const SITE_TITLE = "Ken Reibman | Founder of Kenstera";
export const SITE_DESCRIPTION =
  "Ken Reibman is the founder of Kenstera, a studio helping businesses grow through user experience design, custom websites and software automation.";

export const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Ken Reibman, founder of Kenstera",
};

export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
