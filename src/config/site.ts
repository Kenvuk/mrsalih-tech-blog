// Site-wide constants for trust signals, verification and optional analytics hooks.
// Nothing here contains a secret. Leave a value empty to disable that feature.
export const SITE = {
  email: 'salihhowto@gmail.com',
  // Paste ONLY the content="" value from the verification meta tag Search Console gives you.
  googleSiteVerification: '',
  // Bing Webmaster Tools -> Settings -> Verification -> meta tag content value.
  bingSiteVerification: '',
  // Optional privacy-friendly analytics script URL (e.g. a self-hosted Umami or Plausible script).
  // Empty = nothing is loaded; Cloudflare Web Analytics (cookieless, edge-injected) still runs.
  analyticsScript: '',
  analyticsSiteId: '',
};
