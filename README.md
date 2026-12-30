# Buddy | FDE Lab

Personal, single-user learning tracker. Use Node 24 and npm in this folder.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:4317. Stop with Ctrl+C. `npm run dev` builds and starts the app; repeat after editing. `npm start` starts the last frontend build.

Website: https://buddy-learning-tracker.vercel.app. There is no login page. Open your private link (saved in `.env.access-link`, not committed) once per browser; it keeps you signed in for 30 days. Open it again after that.

Notes, interview answers and progress are stored in the Neon PostgreSQL project `buddy-learning-tracker`. The local app and the website share the same data. Put the pooled Neon URL in `.env` as `DATABASE_URL` (see `.env.example`). Locally the app only answers on 127.0.0.1:4317. Use fictional customer data.

## Deployment

Vercel builds the frontend and bundles `src/app.ts` into `api/_lib` for the function in [api/index.js](./api/index.js). Set `DATABASE_URL` and `APP_PASSWORD` in Vercel. Run `npm run db:setup` once for a new database. With the GitHub repository connected to Vercel, each push to `main` deploys automatically.

## Learning tracks

Choose a track in the sidebar or the pinned picker on small screens. The theme switch saves the light/dark choice in this browser. Each track has independent progress, topic notes, module notes and a study plan. The [imported outline](./src/syllabus.json) includes 22 full-stack tracks, ten study steps, five projects and the final goals. JavaScript has a separate seven-day schedule.

The [catalog](./src/catalog.ts) assigns permanent module ID ranges. Keep existing IDs and topic names stable to retain saved data. Keep [topic explanations](./src/concepts.ts) and [module examples](./src/guides.ts) aligned with the outline. The app checks their counts when loading.

Open the [syllabus](./src/javascript.ts) in Buddy or use the 7-day plan to jump to a module. The schedule is a first pass, not a deadline. Topic checks save immediately. A topic needs both Understood and Practised to count; the main percentage is completed modules divided by 15.

Select a topic title for a lesson, worked example and external reading. Examples are illustrative: some require a browser, Node.js, React or the surrounding application helpers. The notebook icon opens the same topic directly at its editor. Save topic notes or module notes before leaving the browser. The Notes tab searches both by title and text. Repeated topics have separate notes and progress per module.

[Professional skills](./src/professional.ts) covers Communication, Customer interaction and Problem-solving. Each has three modules with workplace examples and self-checks. Write your response in topic notes before opening the suggested answer. The progress percentage for each track is its completed module count divided by its own module count.

Previous weekly notes and progress remain under Archive. TypeScript and Java have no standalone outline in the supplied material.
