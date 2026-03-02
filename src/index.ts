import * as dotenv from "dotenv";
import * as path from "path";
import { getOfficialWebsite } from "./services/collegeScorecard";
import { scrapeAdmissionsUrl } from "./services/admissionsScraper";
import { exportCsv } from "./services/csvExporter";
import { UniversityResult } from "./types";
import universities from "./data/universities_2025.json";

dotenv.config();

const OUTPUT_PATH = path.join(process.cwd(), "output", "colleges.csv");
const DELAY_MS = 1500;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function main(): Promise<void> {
  if (!process.env.COLLEGE_SCORECARD_API_KEY) {
    console.error(
      "[ERROR] COLLEGE_SCORECARD_API_KEY is not set. Copy .env.example to .env and add your key.",
    );
    process.exit(1);
  }

  console.log(`Starting crawl for ${universities.length} universities...\n`);

  const results: UniversityResult[] = [];

  for (let i = 0; i < universities.length; i++) {
    const name = universities[i];
    console.log(`[${i + 1}/${universities.length}] ${name}`);

    await delay(DELAY_MS);

    const officialWebsite = await getOfficialWebsite(name);
    const admissionsUrl = officialWebsite
      ? await scrapeAdmissionsUrl(officialWebsite)
      : null;

    results.push({
      name,
      official_website: officialWebsite,
      admissions_url: admissionsUrl,
    });
  }

  await exportCsv(results, OUTPUT_PATH);

  const withWebsite = results.filter((r) => r.official_website).length;
  const withAdmissions = results.filter((r) => r.admissions_url).length;

  console.log(`\nDone! Results saved to ${OUTPUT_PATH}`);
  console.log(`  official_website found: ${withWebsite}/${results.length}`);
  console.log(`  admissions_url found:   ${withAdmissions}/${results.length}`);
}

main().catch((err: unknown) => {
  console.error("[FATAL]", err);
  process.exit(1);
});
