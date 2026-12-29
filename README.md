# Pakistan AI Lab website

The website of Pakistan Artificial Intelligence Lab, Narowal: https://pakailab.pk

Built with Next.js, TypeScript and Tailwind CSS. It is exported as plain files, so any web host can serve it.

## Run it

```bash
npm install
npm run dev      # work on it at http://localhost:3000
npm run build    # make the finished site in /out
npm start        # look at the finished site
```

To put a new version online, run `npm run build` and upload everything inside `/out`.

## Change the content

| To change | Edit |
| --- | --- |
| Courses, durations, topics | `src/data/courses.ts` |
| Phone, email, address, social links, moving strip | `src/data/site.ts` |
| Questions and answers | `src/data/faqs.ts` |
| Trainers | `src/data/trainers.ts` |
| Google reviews (real ones only) | `src/data/reviews.ts` |
| News and course guides (each gets its own page) | `src/data/news.ts` |
| Course page text, outlines and search phrases | `src/data/course-pages.ts` |
| Software services and their pages | `src/data/services.ts` |
| Pictures | add the original to `assets/images`, then run `npm run images` |

The course cards, the footer, the structured data, the sitemap and `/llms.txt` all read these files, so each fact is written once.

- **Course blogs:** the "Read more" button is in `src/components/CourseCard.tsx`. It opens the course on the Services page until its blog exists.
- **Trainer profiles:** "View profile" in `src/components/Trainers.tsx` is not a link yet, on purpose.
- **Effects:** scroll and mouse effects are in `src/components/Effects.tsx`. They switch off for visitors who ask for less movement.

## Check it

```bash
npm run lint
npm run typecheck
npm run build && npm test
```

The first time, run `npx playwright install chromium`. The tests open every page on a computer and a phone size, check accessibility with axe, check every internal link and picture, and try the menu, cards, carousel, map and contact form. They find things by their visible names or by `data-testid`, so people and AI tools can add tests the same way.
