import axios from "axios";

export async function getOfficialWebsite(
  universityName: string,
): Promise<string | null> {
  const apiBase = process.env.GOV_COLLEGE_SCORECARD_API_BASE;
  const apiKey = process.env.COLLEGE_SCORECARD_API_KEY;
  if (!apiBase) throw new Error("GOV_COLLEGE_SCORECARD_API_BASE is not set");
  if (!apiKey) throw new Error("COLLEGE_SCORECARD_API_KEY is not set");

  try {
    const response = await axios.get(apiBase, {
      params: {
        "school.name": universityName,
        fields: "school.name,school.school_url",
        api_key: apiKey,
        per_page: 1,
      },
      timeout: 10000,
    });

    const results = response.data?.results;
    if (!results || results.length === 0) {
      console.warn(
        `  [collegeScorecard - WARN] No College Scorecard result for: ${universityName}`,
      );
      return null;
    }

    const url: string | undefined = results[0]["school.school_url"];
    if (!url) {
      console.warn(
        `  [collegeScorecard - WARN] No school_url in College Scorecard for: ${universityName}`,
      );
      return null;
    }

    return url.startsWith("http") ? url : `https://${url}`;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      `  [collegeScorecard - ERROR] College Scorecard API failed for "${universityName}": ${message}`,
    );
    return null;
  }
}
