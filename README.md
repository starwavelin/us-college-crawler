# us-college-crawler

## Description

Input: The top 100 US college names, stored in src/data/universities.json  
Output: universities.csv file, including college names, official site and admission URL

## Prerequirement

1. As of Feb 27, 2026, the GOV_COLLEGE_SCORECARD_API_BASE is `https://api.data.gov/ed/collegescorecard/v1/schools`.
2. Go to https://api.data.gov/signup/ to register and get an data.gov API key for `COLLEGE_SCORECARD_API_KEY` environment variable. The registration is free.
