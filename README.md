# surprise.me

A small one-time Christmas gift that plays like a motion graphics video:
a snowy chat screen, a scripted reply, then a Christmas scene.

Built with React and Vite. Static site: no backend, no tracking, no AI calls.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

## Other commands

| Command           | What it does      |
| ----------------- | ----------------- |
| `npm run lint`    | Lint              |
| `npm test`        | Unit tests        |
| `npm run build`   | Production build  |
| `npm run preview` | Serve the build   |

## Deploy on Vercel

Configured via `vercel.json` as a static Vite build (`dist/`), with SPA rewrites and `X-Robots-Tag: noindex, nofollow`. Import the repository in Vercel or run `npx vercel --prod` from this folder.

`PLAN.md` holds the spec and phases. `AGENTS.md` holds the working rules.
