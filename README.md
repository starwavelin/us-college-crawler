# us-college-crawler

## Description

Input: The top 100 US college names, stored in `src/data/universities.json`  
Output: `colleges.csv` file, including college names, official site and admission URL

## Prerequirement

1. As of Feb 27, 2026, the GOV_COLLEGE_SCORECARD_API_BASE is `https://api.data.gov/ed/collegescorecard/v1/schools`.
2. Go to https://api.data.gov/signup/ to register and get an data.gov API key for `COLLEGE_SCORECARD_API_KEY` environment variable. The registration is free.

## How To Run

Do `npm run start` from the root folder, then the output file will be stored in the `output` directory for your further use.

## Resources

1. Can find the ranking of collegs from 2018-2025 from [here](https://publicuniversityhonors.com/us-news-rankings-2025-which-universities-have-gained-or-lost-the-most-since-2018/)
