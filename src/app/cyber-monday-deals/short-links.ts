/**
 * SiteStripe / Mobile GetLink short URLs (https://link.amazon/…).
 * When an ASIN is present here, amazonUrl() uses the short link so mobile
 * taps can open the Amazon app. Leave unlisted ASINs on the tagged /dp/ URL.
 * Do not invent short-link codes; only add ones created in the Associates account.
 */
export const SHORT_LINKS: Record<string, string> = {
  B0DX2DPJZ5: "https://link.amazon/B0gbSX8yj",
  B0GR6FHGXX: "https://link.amazon/B0hkE8Uu7",
  B0GR19X8DC: "https://link.amazon/B07ZLj0pp",
};
