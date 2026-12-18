// The live domain, set in one place. Leave NEXT_PUBLIC_SITE_URL unset until the domain is confirmed;
// then set it (e.g. in .env.production) to "https://www.example.com" with no trailing slash.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "").replace(/\/+$/, "");
