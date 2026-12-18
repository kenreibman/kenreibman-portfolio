export const SITE_URL = "https://kenreibman.com";
export const SITE_TITLE = "Ken Reibman | Founder of Kenstera";
export const SITE_DESCRIPTION =
  "Ken Reibman founded Kenstera to bring beautiful websites, law firm automation, and marketing together under one roof.";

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
