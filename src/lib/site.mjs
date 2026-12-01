// Site-wide identity, shared by pages, the RSS feed and scripts/atproto-sync.mjs.
export const SITE_URL = "https://1tsu.net";
export const SITE_DESCRIPTION =
  "Thoughts and experiments with AI, from a software engineer in Seattle. All content is human-generated.";

export const AUTHOR = {
  "@type": "Person",
  name: "Scott Tsuchiyama",
  url: `${SITE_URL}/about/`,
  sameAs: [
    "https://github.com/scottty881",
    "https://bsky.app/profile/scottty.bsky.social",
  ],
};
