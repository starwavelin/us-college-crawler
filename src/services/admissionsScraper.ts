import axios from "axios";
import * as cheerio from "cheerio";

const ADMISSIONS_PATTERNS = [
  /\/admissions/i,
  /\/apply/i,
  /\/undergraduate.*admission/i,
  /\/admission/i,
];

const LINK_TEXT_PATTERNS = [
  /undergraduate admissions?/i,
  /admissions?/i,
  /apply/i,
];

function normalizeUrl(href: string, baseUrl: string): string {
  if (href.startsWith("http://") || href.startsWith("https://")) {
    return href;
  }
  const base = new URL(baseUrl);
  if (href.startsWith("/")) {
    return `${base.origin}${href}`;
  }
  return `${base.origin}/${href}`;
}

export async function scrapeAdmissionsUrl(
  websiteUrl: string,
): Promise<string | null> {
  try {
    const response = await axios.get(websiteUrl, {
      timeout: 15000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (compatible; CollegeCrawler/1.0; research purposes)",
      },
      maxRedirects: 5,
    });

    const $ = cheerio.load(response.data as string);
    const links: Array<{ href: string; text: string }> = [];

    $("a[href]").each((_, el) => {
      const href = $(el).attr("href") ?? "";
      const text = $(el).text().trim();
      if (href && !href.startsWith("#") && !href.startsWith("mailto:")) {
        links.push({ href, text });
      }
    });

    // Priority 1: href matches admissions URL patterns
    for (const pattern of ADMISSIONS_PATTERNS) {
      const match = links.find((l) => pattern.test(l.href));
      if (match) return normalizeUrl(match.href, websiteUrl);
    }

    // Priority 2: link text matches
    for (const pattern of LINK_TEXT_PATTERNS) {
      const match = links.find((l) => pattern.test(l.text));
      if (match) return normalizeUrl(match.href, websiteUrl);
    }

    console.warn(
      `  [admissionsScraper - WARN] No admissions link found at: ${websiteUrl}`,
    );
    return null;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      `  [admissionsScraper - ERROR] Failed to scrape ${websiteUrl}: ${message}`,
    );
    return null;
  }
}
