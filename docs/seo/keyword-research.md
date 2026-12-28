# Keyword research, 28 December 2026

Method: Google autocomplete for Sri Lanka (33 seed phrases) and a manual look at
the search results for the main ones. Autocomplete shows that people type a
phrase, not how often. No monthly volumes were available; confirm them in
Search Console or Google Keyword Planner before investing further.

## Which page targets what

| Page | Main phrases | Who ranks now |
|---|---|---|
| `/` | Bhathiya Lakshan, full stack software engineer in Sri Lanka | LinkedIn profiles of people with similar names |
| `/services/web-development-sri-lanka` | freelance web developer sri lanka, web development sri lanka, website development sri lanka price | Upwork, Twine, Freelancer, Clutch |
| `/services/lms-system-sri-lanka` | lms system sri lanka, learning management system sri lanka, class management system sri lanka | University papers and a few small LMS products |
| `/services/payroll-system-sri-lanka` | payroll system sri lanka, payroll software sri lanka, payroll system price in sri lanka | Not checked on its own |
| `/services/crm-inventory-system-sri-lanka` | crm system sri lanka, inventory management system sri lanka, stock management system sri lanka | Not checked on its own |

The LMS page looks like the best chance: the results are weak and the work is
proven. "Web design sri lanka" is the hardest, because directories dominate it.

## Phrases left out on purpose

- "software engineer sri lanka", "full stack developer sri lanka": the
  suggestions are mostly salaries, jobs, internships and courses, not buyers.
- "next js developer": jobs and salaries, mostly outside Sri Lanka.
- "pos system sri lanka": clear demand, but no POS project to show.

## Later ideas

- "offline pdf merger" has many suggestions (free download, software, reddit).
  A page for Beez PDF Studio could target it.
- An article answering "how much does a website cost in sri lanka", with real
  prices.

## Technical notes

- Google ignores the keywords meta tag, so it was removed.
- FAQ rich results no longer appear in Google Search. The FAQ markup is harmless
  and stays, but it won't change how results look.
- Each page sets its own canonical URL. Don't put one in `app/layout.tsx`,
  because every page would inherit it.
