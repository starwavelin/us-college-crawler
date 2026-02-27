import { createObjectCsvWriter } from 'csv-writer';
import * as fs from 'fs';
import * as path from 'path';
import { UniversityResult } from '../types';

export async function exportCsv(results: UniversityResult[], outputPath: string): Promise<void> {
  const dir = path.dirname(outputPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const csvWriter = createObjectCsvWriter({
    path: outputPath,
    header: [
      { id: 'name', title: 'name' },
      { id: 'official_website', title: 'official_website' },
      { id: 'admissions_url', title: 'admissions_url' },
    ],
  });

  const records = results.map((r) => ({
    name: r.name,
    official_website: r.official_website ?? '',
    admissions_url: r.admissions_url ?? '',
  }));

  await csvWriter.writeRecords(records);
}
