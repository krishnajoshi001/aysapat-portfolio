// Set NEXT_PUBLIC_SITE_URL (for example in your host's settings) once you own a domain.
const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = raw ? new URL(raw).origin : undefined;
export const siteName = "AYSAPAT";
export const title = "AYSAPAT | Web Design & Development Studio";
export const description =
  "AYSAPAT designs and builds professional, responsive websites that help small businesses earn trust online and turn visitors into enquiries.";